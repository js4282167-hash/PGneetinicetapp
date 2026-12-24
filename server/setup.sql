-- Ward Rush player IDs and leaderboards. Paste all of this into the Supabase SQL editor and press Run. Running it again is safe.
create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.wr_players (
  id uuid primary key default gen_random_uuid(), name text not null, pass text not null,
  fails int not null default 0, locked timestamptz, rev bigint not null default 0, data text,
  saved timestamptz, made timestamptz not null default now());
create unique index if not exists wr_players_name on public.wr_players (lower(name));
create table if not exists public.wr_sessions (
  token bytea primary key, player uuid not null references public.wr_players on delete cascade, seen timestamptz not null default now());
create index if not exists wr_sessions_player on public.wr_sessions (player);

-- Nobody can read or write the tables directly. The app can only call the functions below.
alter table public.wr_players enable row level security;
alter table public.wr_sessions enable row level security;
revoke all on public.wr_players, public.wr_sessions from public;
do $$ begin
  if exists (select from pg_roles where rolname = 'anon') then revoke all on public.wr_players, public.wr_sessions from anon; end if;
  if exists (select from pg_roles where rolname = 'authenticated') then revoke all on public.wr_players, public.wr_sessions from authenticated; end if;
end $$;

create or replace function public.wr_session(p_player uuid) returns text language plpgsql security definer set search_path = '' as $$
declare t text := encode(extensions.gen_random_bytes(32), 'hex');
begin
  delete from public.wr_sessions where seen < now() - interval '400 days';
  insert into public.wr_sessions (token, player) values (extensions.digest(t, 'sha256'), p_player);
  return t;
end $$;

create or replace function public.wr_who(p_token text) returns uuid language sql security definer set search_path = '' as $$
  update public.wr_sessions set seen = now() where token = extensions.digest(coalesce(p_token, ''), 'sha256') returning player;
$$;

create or replace function public.wr_join(p_name text, p_pass text) returns json language plpgsql security definer set search_path = '' as $$
declare i uuid;
begin
  if p_name is null or p_name !~ '^[A-Za-z0-9_]{3,14}$' then return json_build_object('error', 'name'); end if;
  if p_pass is null or length(p_pass) < 8 or octet_length(p_pass) > 72 then return json_build_object('error', 'pass'); end if;
  if (select count(*) from public.wr_players where made > now() - interval '1 hour') >= 300 then return json_build_object('error', 'busy'); end if;
  insert into public.wr_players (name, pass) values (p_name, extensions.crypt(p_pass, extensions.gen_salt('bf', 10)))
    on conflict do nothing returning id into i;
  if i is null then return json_build_object('error', 'taken'); end if;
  return json_build_object('token', public.wr_session(i), 'name', p_name);
end $$;

-- Ten wrong passwords in a row lock an ID for 15 minutes
create or replace function public.wr_login(p_name text, p_pass text) returns json language plpgsql security definer set search_path = '' as $$
declare r public.wr_players;
begin
  select * into r from public.wr_players where lower(name) = lower(p_name) for update;
  if r.id is null then
    perform extensions.crypt(coalesce(p_pass, ''), extensions.gen_salt('bf', 10));
    return json_build_object('error', 'wrong');
  end if;
  if r.locked > now() then return json_build_object('error', 'locked'); end if;
  if octet_length(coalesce(p_pass, '')) > 72 or r.pass is distinct from extensions.crypt(coalesce(p_pass, ''), r.pass) then
    update public.wr_players set fails = case when fails >= 9 then 0 else fails + 1 end,
      locked = case when fails >= 9 then now() + interval '15 minutes' end where id = r.id;
    return json_build_object('error', 'wrong');
  end if;
  update public.wr_players set fails = 0, locked = null where id = r.id;
  return json_build_object('token', public.wr_session(r.id), 'name', r.name);
end $$;

create or replace function public.wr_load(p_token text) returns json language plpgsql security definer set search_path = '' as $$
declare i uuid := public.wr_who(p_token);
begin
  if i is null then return json_build_object('error', 'session'); end if;
  return (select json_build_object('rev', rev, 'data', data) from public.wr_players where id = i);
end $$;

-- Saves only if nobody saved in between, so two phones can't overwrite each other
create or replace function public.wr_store(p_token text, p_base bigint, p_data text) returns json language plpgsql security definer set search_path = '' as $$
declare i uuid := public.wr_who(p_token); n bigint;
begin
  if i is null then return json_build_object('error', 'session'); end if;
  if p_data is null or octet_length(p_data) > 2000000 then return json_build_object('error', 'size'); end if;
  update public.wr_players set data = p_data, rev = rev + 1, saved = now() where id = i and rev = p_base returning rev into n;
  if n is null then return (select json_build_object('error', 'behind', 'rev', rev, 'data', data) from public.wr_players where id = i); end if;
  return json_build_object('rev', n);
end $$;

create or replace function public.wr_leave(p_token text) returns json language plpgsql security definer set search_path = '' as $$
begin
  delete from public.wr_sessions where token = extensions.digest(coalesce(p_token, ''), 'sha256');
  return json_build_object('ok', true);
end $$;

create or replace function public.wr_delete(p_token text) returns json language plpgsql security definer set search_path = '' as $$
declare i uuid := public.wr_who(p_token);
begin
  if i is null then return json_build_object('error', 'session'); end if;
  delete from public.wr_players where id = i;
  return json_build_object('ok', true);
end $$;

revoke all on function public.wr_session(uuid), public.wr_who(text), public.wr_join(text, text), public.wr_login(text, text),
  public.wr_load(text), public.wr_store(text, bigint, text), public.wr_leave(text), public.wr_delete(text) from public;
do $$ begin
  if exists (select from pg_roles where rolname = 'authenticated') then
    revoke all on function public.wr_session(uuid), public.wr_who(text) from anon, authenticated;
  end if;
end $$;
revoke all on function public.wr_session(uuid), public.wr_who(text) from anon;
grant execute on function public.wr_join(text, text), public.wr_login(text, text), public.wr_load(text),
  public.wr_store(text, bigint, text), public.wr_leave(text), public.wr_delete(text) to anon;

-- ---------- Leaderboards. Days, weeks (from Monday) and months follow Indian time and reset by themselves ----------
create table if not exists public.wr_scores (
  player uuid not null references public.wr_players on delete cascade, day date not null,
  xp int not null, first timestamptz not null default now(), at timestamptz not null default now(), primary key (day, player));
create index if not exists wr_scores_player on public.wr_scores (player);
alter table public.wr_scores enable row level security;
revoke all on public.wr_scores from public;
do $$ begin
  if exists (select from pg_roles where rolname = 'anon') then revoke all on public.wr_scores from anon; end if;
  if exists (select from pg_roles where rolname = 'authenticated') then revoke all on public.wr_scores from authenticated; end if;
end $$;

-- The profile picture shown beside a player on the boards. The name of one of the app's own drawings, or 'me' for the player's photo in wr_photos
alter table public.wr_players add column if not exists pic text;
create or replace function public.wr_pic(p_token text, p_pic text) returns json language plpgsql security definer set search_path = '' as $$
declare i uuid := public.wr_who(p_token);
begin
  if i is null then return json_build_object('error', 'session'); end if;
  if p_pic is null or p_pic !~ '^[A-Za-z0-9_-]{1,40}$' then return json_build_object('error', 'pic'); end if;
  update public.wr_players set pic = p_pic where id = i and pic is distinct from p_pic;
  return json_build_object('ok', true);
end $$;

-- Players' own photos and GIFs, shown on the boards. The app sends one small JPEG (a GIF becomes a strip of up to 24 frames), never the original file.
-- A picture reported by two players is hidden from everyone but its owner. After three hidden pictures that player can't add more
create table if not exists public.wr_photos (
  player uuid primary key references public.wr_players on delete cascade, id uuid not null unique default gen_random_uuid(),
  d text, n int not null default 1, ms int not null default 0, hidden boolean not null default false,
  strikes int not null default 0, day date not null default current_date, sets int not null default 0, at timestamptz not null default now());
create table if not exists public.wr_flags (
  photo uuid not null references public.wr_photos (id) on update cascade on delete cascade, player uuid not null references public.wr_players on delete cascade,
  at timestamptz not null default now(), primary key (photo, player));
create index if not exists wr_flags_player on public.wr_flags (player);
alter table public.wr_photos enable row level security;
alter table public.wr_flags enable row level security;
revoke all on public.wr_photos, public.wr_flags from public;
do $$ begin
  if exists (select from pg_roles where rolname = 'anon') then revoke all on public.wr_photos, public.wr_flags from anon; end if;
  if exists (select from pg_roles where rolname = 'authenticated') then revoke all on public.wr_photos, public.wr_flags from authenticated; end if;
end $$;

create or replace function public.wr_photo_set(p_token text, p_d text, p_n int, p_ms int) returns json language plpgsql security definer set search_path = '' as $$
declare i uuid := public.wr_who(p_token); o public.wr_photos; k uuid := gen_random_uuid();
begin
  if i is null then return json_build_object('error', 'session'); end if;
  if p_d is null or length(p_d) > 90000 or p_d !~ '^/9j/[A-Za-z0-9+/]+=*$' or p_n is null or p_n not between 1 and 24 or p_ms is null or p_ms not between 0 and 5000 then
    return json_build_object('error', 'photo'); end if;
  insert into public.wr_photos (player) values (i) on conflict do nothing;
  select * into o from public.wr_photos where player = i for update;
  if o.strikes >= 3 then return json_build_object('error', 'blocked'); end if;
  if o.day = current_date and o.sets >= 20 then return json_build_object('error', 'limit'); end if;
  delete from public.wr_flags where photo = o.id;
  update public.wr_photos set id = k, d = p_d, n = p_n, ms = p_ms, hidden = false, at = now(), day = current_date,
    sets = case when day = current_date then sets + 1 else 1 end where player = i;
  return json_build_object('id', k);
end $$;

-- the row stays without its picture, so that removing one does not wipe the count of reports
create or replace function public.wr_photo_del(p_token text) returns json language plpgsql security definer set search_path = '' as $$
declare i uuid := public.wr_who(p_token);
begin
  if i is null then return json_build_object('error', 'session'); end if;
  update public.wr_photos set d = null where player = i;
  return json_build_object('ok', true);
end $$;

create or replace function public.wr_photo_get(p_token text, p_ids uuid[]) returns json language plpgsql security definer set search_path = '' as $$
declare i uuid := public.wr_who(p_token);
begin
  if i is null then return json_build_object('error', 'session'); end if;
  if p_ids is null or cardinality(p_ids) > 12 then return json_build_object('error', 'photo'); end if;
  return (select json_build_object('pics', coalesce(json_agg(json_build_object('id', id, 'd', d, 'n', n, 'ms', ms)), '[]'::json))
    from public.wr_photos where id = any (p_ids) and d is not null and (player = i or not hidden));
end $$;

create or replace function public.wr_photo_flag(p_token text, p_id uuid) returns json language plpgsql security definer set search_path = '' as $$
declare i uuid := public.wr_who(p_token); o public.wr_photos;
begin
  if i is null then return json_build_object('error', 'session'); end if;
  select * into o from public.wr_photos where id = p_id for update;
  if o.id is null or o.player = i then return json_build_object('ok', true); end if;
  insert into public.wr_flags (photo, player) values (p_id, i) on conflict do nothing;
  if not o.hidden and (select count(*) from public.wr_flags where photo = p_id) >= 2 then
    update public.wr_photos set hidden = true, strikes = strikes + 1 where id = p_id; end if;
  return json_build_object('ok', true);
end $$;

revoke all on function public.wr_photo_set(text, text, int, int), public.wr_photo_del(text), public.wr_photo_get(text, uuid[]), public.wr_photo_flag(text, uuid) from public, anon;
grant execute on function public.wr_photo_set(text, text, int, int), public.wr_photo_del(text), public.wr_photo_get(text, uuid[]), public.wr_photo_flag(text, uuid) to anon;

create or replace function public.wr_today() returns date language sql stable set search_path = '' as $$
  select (now() at time zone 'Asia/Kolkata')::date;
$$;
-- first day of the period that holds p_day, and the first day after it
create or replace function public.wr_span(p_kind text, p_day date, out a date, out z date) language sql immutable set search_path = '' as $$
  select s, case p_kind when 'd' then s + 1 when 'w' then s + 7 else (s + interval '1 month')::date end
  from (select date_trunc(case p_kind when 'd' then 'day' when 'w' then 'week' else 'month' end, p_day::timestamp)::date as s) x;
$$;

-- XP earned on one day. It can only go up, no faster than a very quick player could earn it, and never past 8000 a day.
-- Yesterday's score can still be handed in during the first 30 minutes of the new day.
create or replace function public.wr_score(p_token text, p_day date, p_xp int) returns json language plpgsql security definer set search_path = '' as $$
declare i uuid := public.wr_who(p_token); t date := public.wr_today(); o public.wr_scores; lim int; n int; s timestamptz := p_day::timestamp at time zone 'Asia/Kolkata';
begin
  if i is null then return json_build_object('error', 'session'); end if;
  if p_day is null or p_xp is null or p_xp < 0 or not (p_day = t or (p_day = t - 1 and now() < (t::timestamp at time zone 'Asia/Kolkata') + interval '30 minutes')) then
    return json_build_object('error', 'day'); end if;
  if p_xp = 0 then return json_build_object('xp', 0); end if;
  insert into public.wr_scores (player, day, xp, first, at) values (i, p_day, 0, now(), s) on conflict do nothing;
  select * into o from public.wr_scores where day = p_day and player = i for update;
  lim := least(8000, o.xp + 300 + floor(240 * extract(epoch from now() - o.at) / 60)::int);
  n := greatest(o.xp, least(p_xp, lim));
  if n > o.xp then update public.wr_scores set xp = n, at = now() where day = p_day and player = i; end if;
  return json_build_object('xp', n);
end $$;

create or replace function public.wr_rank(p_a date, p_z date) returns table (player uuid, xp bigint, r bigint) language sql stable security definer set search_path = '' as $$
  select player, sum(xp), row_number() over (order by sum(xp) desc, max(at), player) from public.wr_scores where day >= p_a and day < p_z group by player;
$$;

-- the top 50 now, and where the caller stands
create or replace function public.wr_board(p_token text, p_kind text) returns json language plpgsql security definer set search_path = '' as $$
declare i uuid := public.wr_who(p_token); a date; z date;
begin
  if i is null then return json_build_object('error', 'session'); end if;
  if p_kind is null or p_kind not in ('d', 'w', 'm') then return json_build_object('error', 'kind'); end if;
  select * into a, z from public.wr_span(p_kind, public.wr_today());
  return (with k as materialized (select * from public.wr_rank(a, z))
    select json_build_object('start', a, 'left', floor(extract(epoch from (z::timestamp at time zone 'Asia/Kolkata') - now())), 'players', (select count(*) from k),
      'rank', (select r from k where player = i), 'xp', coalesce((select xp from k where player = i), 0),
      'top', coalesce((select json_agg(json_build_object('n', p.name, 'p', p.pic, 'h', case when p.pic = 'me' then h.id end, 'x', k.xp, 'me', k.player = i) order by k.r) from k join public.wr_players p on p.id = k.player
        left join public.wr_photos h on h.player = p.id and h.d is not null and not h.hidden where k.r <= 50), '[]'::json)));
end $$;

-- finished periods in which the caller came in the top 50 with enough XP. The app gives each reward once
create or replace function public.wr_prizes(p_token text) returns json language plpgsql security definer set search_path = '' as $$
declare i uuid := public.wr_who(p_token); t date := (now() at time zone 'Asia/Kolkata' - interval '31 minutes')::date;
begin
  if i is null then return json_build_object('error', 'session'); end if;
  return (select json_build_object('won', coalesce(json_agg(json_build_object('k', q.k, 'start', q.a, 'rank', x.r)), '[]'::json))
    from (select v.k, s.a, s.z, v.need from (values ('d', 7, 150), ('w', 4, 600), ('m', 3, 2000)) v(k, n, need)
      cross join lateral generate_series(1, v.n) g
      cross join lateral public.wr_span(v.k, case v.k when 'd' then t - g when 'w' then t - 7 * g else (date_trunc('month', t::timestamp) - g * interval '1 month')::date end) s) q
    cross join lateral (select r, xp from public.wr_rank(q.a, q.z) w where w.player = i) x
    where x.r <= 50 and x.xp >= q.need and exists (select from public.wr_scores c where c.player = i and c.day >= q.a and c.day < q.z));
end $$;

revoke all on function public.wr_today(), public.wr_span(text, date), public.wr_rank(date, date), public.wr_score(text, date, int),
  public.wr_board(text, text), public.wr_prizes(text), public.wr_pic(text, text) from public, anon;
do $$ begin
  if exists (select from pg_roles where rolname = 'authenticated') then
    revoke all on function public.wr_today(), public.wr_span(text, date), public.wr_rank(date, date) from authenticated;
  end if;
end $$;
grant execute on function public.wr_score(text, date, int), public.wr_board(text, text), public.wr_prizes(text), public.wr_pic(text, text) to anon;
