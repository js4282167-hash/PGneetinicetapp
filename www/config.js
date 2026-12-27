// cap is the public Cloudflare Turnstile site key for new IDs; empty means no CAPTCHA. Its secret key belongs only in the Supabase function secrets.
// home is the new address, with https:// and a / at the end. Once it is set, the copy at any other address saves the player's progress and sends them there.
// rt sends live 1v1 through Supabase Realtime: '' off, 'both' together with the public relays (for the first weeks, so older versions still meet newer ones), 'only' once everybody is up to date.
// Player IDs and leaderboards use this Supabase project. The publishable key is meant to be public. Never put the secret key here.
window.WR = { url: 'https://dzjkyzpxywwbclwmetoy.supabase.co', key: 'sb_publishable_mr4uVUqN6_MCJQSE4F1ZTw_MKSwo84d', cap: '', home: '', rt: 'both' };
