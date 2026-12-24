/* 1v1. Live play runs on the room's presence: each page publishes its own state, and reads the rival's */
const HURT=8,LIFE=[[60,'Quick'],[100,'Normal'],[200,'Long'],[0,'No knockout']];
const rules=n=>({s:S.dr.s,h:S.dr.h||n*28}); // 28 is the most a player can lose in one question, so nobody is knocked out
const clampR=r=>({s:Math.max(5,Math.min(60,Math.round(+r?.s)||15)),h:Math.max(40,Math.min(600,Math.round(+r?.h)||100))});
let D=null,room=null,roomSt='wait',dc=0;
// Live questions. Your own imported decks stay out, as a rival does not have them. The bank questions (q.k) are used only when the rival sends the same bank fingerprint: an older copy would not know their ids
let BKF='';const bankF=()=>{if(!BKF){let h=5381;for(const q of QS)if(q.k)for(const c of q.id+q.q+q.o.join('|'))h=h*33+c.codePointAt(0)|0;BKF=(h>>>0).toString(36)}return BKF};
const liveBank=p=>{const k=p?.presence.b===bankF(),f=q=>!q.u&&q.o.length===4&&(k||!q.k),b=QS.filter(q=>inT(q,S.topic)&&f(q));return b.length?b:QS.filter(f)};
const esc=s=>String(s??'').replace(/[\u0000-\u001f]/g,'').slice(0,14).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const others=()=>room?room.peers().filter(p=>!p.sameTab&&p.kind==='viewer'):[],mine=()=>room?.peers().find(p=>p.sameTab);
const pub=o=>room?.presence(o).catch(()=>{});
async function connect(){
  if(OWN){room=relay();let t=0; // connected only while the 1v1 screens are open
    room.onConnection(c=>{clearTimeout(t);roomSt=c?'on':'wait';if(!c)t=setTimeout(()=>{if(roomSt==='wait'){roomSt='slow';if(D?.phase==='lobby')crowd()}},9e3);if(D?.phase==='lobby'){const v=$('nick')?.value;dview();if(v!==undefined)$('nick').value=v}});
    room.onPeers(()=>{if(D?.phase==='find')pair();else if(D?.phase==='lobby')crowd()});addEventListener('online',()=>room.wake());document.addEventListener('visibilitychange',()=>{if(!document.hidden)room.wake()});return}
  if(!window.claude?.use){roomSt='off';return}
  try{room=await claude.use('room')}catch(e){}
  const dead=()=>{room=null;roomSt='off';if(D?.phase==='find')D.phase='lobby';if(D?.phase==='lobby')dview()};
  if(!room){dead();return}
  room.onConnection(c=>{const s=c?'on':'wait';if(s!==roomSt){roomSt=s;if(D?.phase==='lobby')dview()}},dead);room.onPeers(()=>{if(D?.phase==='find')pair();else if(D?.phase==='lobby')crowd()},dead);
}
const crowd=()=>{const n=others().length,e=$('crowd');if(e)e.textContent=roomSt==='slow'?"Can't reach live play. Check your internet. Still trying.":roomSt==='off'?'Live play is not available here. It needs both players signed in to Claude, with access given to them by name in Share.':roomSt==='wait'?'Connecting to live play':n?`${n} other ${OWN?n===1?'player is in 1v1 now':'players are in 1v1 now':n===1?'player has the app open':'players have the app open'}`:OWN?'Nobody else is in 1v1 right now':'Nobody else has the app open right now'};
function lobby(){if(OWN)room?.start();G=null;D={phase:'lobby',ban:{}};pub({st:null,vs:null,id:null,q:null,a:null});clearInterval(dc);scene(topicArt());dview()}
function find(){
  nick();D={phase:'find',ban:{},since:Date.now(),t0:Date.now()};pub({b:bankF(),n:S.nick,tt:eq('title'),pf:pfMine(),hk:eq('hit'),wm:holds(S.wear)?S.wear:'',l:level().l,t:Date.now(),st:'look',vs:null,id:null,q:null,a:null});dview();clearInterval(dc);dc=setInterval(()=>{const s=Date.now()-D.t0;if($('wait')&&s>12e3)$('wait').textContent='Nobody is searching yet. Ask a friend to open this app and tap Find a live rival, or warm up against the computer.';pair()},300);
}
const nick=()=>{const v=$('nick')?.value.trim();if(v!==undefined)S.nick=v.slice(0,14)||'Player';save()};
function pair(){
  const me=mine();if(!me||D?.phase!=='find')return;const now=Date.now(),all=others(),by=id=>all.find(p=>p.peer===id);
  const back=()=>{D.host=D.join=null;D.since=now;pub({st:'look',vs:null,id:null,q:null})};
  if(D.host){const g=by(D.host);if(g?.presence.st==='in'&&g.presence.id===D.id){fight(g,D.q);pub({st:'play',a:[]})}else if(now>D.till){D.ban[D.host]=now+15e3;back()}return}
  if(D.join){const h=by(D.join);if(h?.presence.st==='play'&&h.presence.id===D.id){fight(h,D.q);pub({st:'play',a:[]})}else if(now>D.till){D.ban[D.join]=now+15e3;back()}return}
  const h=all.find(p=>{const x=p.presence;return x.st==='host'&&x.vs===me.peer&&typeof x.id==='string'&&Array.isArray(x.q)&&x.q.length>0&&x.q.length<=20&&x.q.every(i=>QM.has(i))&&!(D.ban[p.peer]>now)});
  if(h){Object.assign(D,{join:h.peer,id:h.presence.id,q:[...h.presence.q],r:clampR(h.presence.r),till:now+6e3});pub({st:'in',vs:h.peer,id:D.id});return}
  const L=all.filter(p=>p.presence.st==='look'&&!(D.ban[p.peer]>now)).map(p=>[+p.presence.t||0,p.peer]).sort((a,b)=>a[0]-b[0]||(a[1]<b[1]?-1:1)).map(x=>x[1]);if(!L.length)return;
  const f=by(L[0]).presence.t||0,m=me.presence.t||0; // whoever started searching first hosts, and sets the rules
  if(m<f||m===f&&me.peer<L[0]){Object.assign(D,{host:L[0],id:Math.random().toString(36).slice(2),q:shuf(liveBank(by(L[0]))).slice(0,S.dr.n).map(q=>q.id),till:now+5e3});D.r=rules(D.q.length);pub({st:'host',vs:D.host,id:D.id,q:D.q,r:D.r})}
  else if(now-D.since>7e3){D.ban[L[0]]=now+15e3;D.since=now}
}
function fight(peer,q){
  const live=!!peer;q=q||(live?shuf(liveBank(peer)).slice(0,S.dr.n).map(x=>x.id):choose(999).filter(i=>QM.get(i).o.length===4).slice(0,S.dr.n));const R=D.r&&live?D.r:rules(q.length);if(!live){nick();pub({st:null})}
  played('duel');const rk=live?peer.presence.hk:pick1(['',...ITEMS.filter(i=>i.cat==='hit'&&vis(i)).map(i=>i.id)]);
  D={phase:'vs',live,rk:typeof rk==='string'&&IT.get(rk)?.cat==='hit'?rk:'',id:D.id,peer:peer?.peer,rn:live?esc(peer.presence.n)||'Rival':'Computer',rl:live?Math.max(1,Math.floor(+peer.presence.l)||1):level().l,pay:0,rt:live&&IT.get(peer.presence.tt)?.cat==='title'?peer.presence.tt:'',rp:live?pfSpec(peer.presence.pf)?.id||'':pick1(Object.keys(PFB)),rm:live&&typeof peer.presence.wm==='string'&&medal(peer.presence.wm)?peer.presence.wm:'',q,qt:R.s*1e3,hp:R.h,i:0,me:[],op:[],hm:R.h,ho:R.h,t0:Date.now(),n:4,gone:0,miss:0};
  if(D.rk&&IT.get(D.rk).ev){peek.add(IT.get(D.rk).ev);evCss()}
  D.acc=S.tot.ans>9?Math.max(.45,Math.min(.82,S.tot.ok/S.tot.ans)):.6;sound('slam');buzz('slam');dview();clearInterval(dc);dc=setInterval(beat,100);
}
function ask(){D.phase='q';D.t0=Date.now();D.order=shuf([0,1,2,3]);D.sec=99;D.seen=0;D.bot=D.qt*(.2+Math.random()*.53);D.bo=Math.random()<D.acc?0:1+Math.floor(Math.random()*3);scene(sceneOf(D.q[D.i]));dview()}
const force=t=>12+Math.round(8*Math.max(0,1-t/D.qt));
function strike(o){ // o is the option picked, 0 is always the right one, -1 means time ran out
  if(D?.phase!=='q'||D.me[D.i])return;D.me[D.i]=[o,o===0?force(Date.now()-D.t0):0];if(D.live)pub({a:D.me});
  if(o>=0){buzz('lock');sound('lock')}const rep=mark(D.q[D.i],o===0);if(o===0)D.pay+=rep?2:10;save();dview();
}
function beat(){
  if(!D||document.hidden&&!D.live)return;const t=Date.now()-D.t0;
  if(D.phase==='vs'){const n=4-Math.floor((t-900)/800);if(t>900&&n<D.n){D.n=n;if(n<1){sound('go');buzz('slam');ask();return}$('count').textContent=n;$('count').getAnimations().forEach(a=>{a.cancel();a.play()});sound('count');buzz('beat')}return}
  if(D.live&&D.phase!=='end'){const r=others().find(p=>p.peer===D.peer);
    if(r&&r.presence.id===D.id){D.gone=0;const x=r.presence.a?.[D.i];if(D.phase==='q'&&Array.isArray(x)&&!D.op[D.i]&&Number.isInteger(x[0])&&x[0]>=-1&&x[0]<4)D.op[D.i]=[x[0],x[0]===0?Math.max(12,Math.min(20,Math.round(+x[1])||12)):0]}
    else if(!D.op[D.i]){D.gone=D.gone||Date.now();if(Date.now()-D.gone>(r?1500:7e3)){over('left');return}}}
  if(D.phase==='q'){
    if(!D.live&&t>D.bot&&!D.op[D.i])D.op[D.i]=[D.bo,D.bo===0?force(t):0];
    if(D.op[D.i]&&!D.seen){D.seen=1;$('rv')?.classList.add('lock');if(D.op[D.i][0]>=0)rivalFx(0,$('rv'),1);if(!D.me[D.i]){sound('tick');buzz('beat')}}
    const s=Math.max(0,Math.ceil((D.qt-t)/1e3));if(s!==D.sec){D.sec=s;const e=$('tm');if(e){e.textContent=s;e.classList.toggle('hot',s<=5)}if(s<=5&&s>0&&!D.me[D.i]){sound('heart');buzz('beat')}}
    if(t>=D.qt&&!D.me[D.i])strike(-1);
    if(t>D.qt+4e3&&!D.op[D.i]){D.op[D.i]=[-1,0];if(++D.miss>1){over('left');return}}
    if(D.me[D.i]&&D.op[D.i])reveal();
  }else if(D.phase==='r'&&t>(D.me[D.i][0]===0?2300:3300)){if(D.hm<=0||D.ho<=0||D.i===D.q.length-1)over();else{D.i++;ask()}}
}
function reveal(){
  const m=D.me[D.i],o=D.op[D.i];D.lm=o[1]+(m[0]?HURT:0);D.lo=m[1]+(o[0]?HURT:0);D.hm=Math.max(0,D.hm-D.lm);D.ho=Math.max(0,D.ho-D.lo);D.phase='r';D.t0=Date.now();dview();
  if(m[0]===0){if(!okFx(document.querySelector('.opt.ok'),2)){sound('ok',D.i);buzz('ok')}const af=IT.get(eq('arena'))?.f;setTimeout(()=>{sound('hit');if(af&&D){burst(af,...mid($('rv')),1,.7);sfx(af,.8)}},af?420:120)}else{sound('crash');buzz('crash');jolt()}
  if(o[0]===0&&D.rk){const i=D.i,w=m[0]!==0;setTimeout(()=>{if(!D||D.i!==i||D.phase!=='r'&&D.phase!=='end')return;rivalFx(1,document.querySelector('.fgt.mee'),w?1:.55);if(w){sfx(D.rk,.75);buzz('s_'+D.rk)}},w?450:750)}
}
function jolt(){$('flash').getAnimations().forEach(a=>a.cancel());$('flash').animate([{opacity:.75},{opacity:0}],{duration:450});if(!still.matches)$('ses').animate([0,-14,12,-9,7,-3,0].map((x,i)=>({transform:`translate(${x}px,${i%2*5}px)`})),{duration:420})}
function over(why){
  if(D.phase==='end')return;clearInterval(dc);D.phase='end';const r=D.res=why==='left'?'w':why==='quit'?'l':D.hm>D.ho?'w':D.hm<D.ho?'l':'d',d=S.duel;D.why=why;d[r]++;d.run=r==='w'?d.run+1:0;if(r==='w'&&D.live)d.live++;if(why==='quit'){save();return}
  const ok=D.me.filter(x=>x&&x[0]===0).length;D.xp=D.pay+(r==='w'?D.live?60:30:r==='d'?20:10);S.tot.rounds++;gain(D.xp);arenaPts(r);save();dview();
  if(r==='w'){sound('victory');buzz('badge');confetti();setTimeout(confetti,500)}else if(r==='l'){sound('defeat');buzz('crash')}else sound('win');
  if(why!=='quit')catDuel(r);setTimeout(ceremony,2200);
}
// duel rewards: a win over the computer is 1 point, over a real person 3. Every 3 points is an Arena crate, 2 a day at most
function arenaPts(r){if(S.ad!==today()){S.ad=today();S.an=0}if(r!=='w'||S.an>1)return;S.ap+=D.live?3:1;while(S.ap>=3&&S.an<2){S.ap-=3;S.an++;grant('a','duel reward')}S.ap=Math.min(S.ap,2)}
const arenaTxt=()=>S.ad===today()&&S.an>1?'Both Arena crates won today. More tomorrow.':`${3-S.ap} more ${S.ap===2?'win':'wins'} for an Arena crate. A live win counts as 3.`;
function leave(){if(D&&!['lobby','find','end'].includes(D.phase))over('quit');pub({st:null,vs:null,id:null,q:null,a:null});if(OWN)room?.stop();D=null;clearInterval(dc)}
const rch=()=>D.rk?`<span class="rsk" data-hit="${D.rk}">${IT.get(D.rk).n}</span>`:'';
/* the rival's answer effect, shown on this player's screen next to their own. Full-screen dimming is softened so the question stays readable */
function rivalFx(big,el,m){if(!D?.rk||!el)return;const had=new Set(FXC.ps);burst(D.rk,...mid(el),big,m);for(const p of FXC.ps)if(p.t==='fill'&&!had.has(p))p.a=(p.a??1)*.35}
const ttl=t=>`<em class="ttl" style="--rc:${RCOL[IT.get(t).r]}">${IT.get(t).n}</em>`;
const side=(who,n,hp,l,lost)=>`<div class="fgt ${who}" ${who==='rv'?'id="rv"':''}><div>${who==='rv'?D.rp?pfC(D.rp,'foe'):'':pfC(pfMine())}<b>${n}</b><span>${hp}</span></div><div class="hp ${hp<=D.hp*.3?'low':''}"><u style="width:${hp/D.hp*100}%"></u></div>${lost?`<em>-${lost}</em>`:''}${who==='rv'?rch():''}</div>`;
const dhud=()=>`<div class="fhud"><button data-a="quit" aria-label="Leave the match">${ico(I.x)}</button>${side('mee',esc(S.nick),D.hm,0,D.phase==='r'&&D.lm)}<div class="tm" id="tm">${D.phase==='q'&&D.sec<99?D.sec:D.phase==='r'?'':D.qt/1e3}</div>${side('rv',D.rn,D.ho,0,D.phase==='r'&&D.lo)}</div>`;
function dview(){
  const el=$('ses'),p=D.phase;el.hidden=false;for(const v of['play','cards','news','store','me','setup'])$(v).hidden=true;$('tabs').hidden=true;el.classList.add('dark');el.classList.remove('sup');
  calm_();  $('veil').style.background='var(--arena)';
  el.classList.remove('boss');$('red').classList.remove('on');music();
  if(p==='lobby'){const d=S.duel;el.innerHTML=`<div class="hud" style="background:none"><button class="glass" data-a="close" aria-label="Close">${ico(I.x)}</button></div><div class="glass end"><h2 class="vsT">1v1 duel</h2><p>Same question, same clock. A right answer hits your rival, and faster hits harder. A wrong answer hurts you.</p><div class="line" style="justify-content:center;flex-wrap:wrap"><span class="pill">${d.w} won</span><span class="pill">${d.l} lost</span>${d.run>1?`<span class="pill">${d.run} in a row</span>`:''}</div><p class="mut">${arenaTxt()}</p><label style="text-align:start">Your name in the match<input id="nick" maxlength="14" autocomplete="off" value="${esc(S.nick)}" style="margin-top:6px"></label><button class="go" data-a="find" ${roomSt==='on'?'':'disabled'}>Find a live rival</button><p class="mut" id="crowd" role="status"></p>${OWN?'<p class="mut">Your match name and answers go through a public server, so use a nickname.</p>':''}<button class="soft" data-a="bot">Fight the computer</button><button class="soft line" data-a="rules"><span>Match settings</span><span class="mut" id="rsum">${rsum()}</span></button></div>`;crowd()}
  if(p==='find')el.innerHTML=`<div class="hud" style="background:none"><button class="glass" data-a="duel" aria-label="Stop searching">${ico(I.x)}</button></div><div class="glass end"><div class="radar"><i></i><i></i><b>VS</b></div><h2>Looking for a rival</h2><p id="wait" class="mut" role="status">Keep this screen open.</p><button class="soft" data-a="bot">Fight the computer</button></div>`;
  if(p==='vs')el.innerHTML=`<div class="face0"><div class="big l">${pfC(pfMine(),'vsp')}<small>Level ${level().l}</small>${holds(S.wear)?slot(S.wear):''}${esc(S.nick)}${eq('title')==='std'?'':ttl(eq('title'))}</div><div class="vs">VS</div><div class="big r">${D.rp?pfC(D.rp,'vsp foe'):''}<small>${D.live?'Live, level '+D.rl:'Practice match'}</small>${D.rm?slot(D.rm,1):''}${D.rn}${D.rt?ttl(D.rt):''}${rch()}</div><p class="rul">${D.q.length} questions, ${D.qt/1e3} seconds each, ${D.hp} health</p><div class="cnt" id="count"></div></div>`;if(p==='vs')fill();
  if(p==='q'||p==='r'){const q=QM.get(D.q[D.i]),m=D.me[D.i],o=D.op[D.i],r=p==='r';
    el.innerHTML=dhud()+`<div class="arena"><div class="qq glass" ${m?'style="animation:none"':''}><small>Round ${D.i+1} of ${D.q.length}</small>${q.q}</div>${D.order.map((x,i)=>`<label class="opt ${r?x===0?'ok':x===m[0]?'no':'off':m?m[0]===x?'mine':'off':''}"><input type="checkbox" switch data-o="${x}" ${m?'disabled':''}><i>${r&&x===0?'✓':r&&x===m[0]?'✕':LET[i]}</i><span>${q.o[x]}</span>${r&&o[0]===x?`<em ${D.rk?`data-hit="${D.rk}"`:''}>${D.rn}</em>`:''}</label>`).join('')}</div><div class="call" role="status">${r?m[0]===0?`Hit for ${m[1]}`:m[0]<0?`Too slow. You lose ${HURT}`:`Wrong. You lose ${HURT}`:m?`Locked in. Waiting for ${D.rn}`:''}</div>`;if(D.op[D.i])$('rv').classList.add('lock')}
  if(p==='end'){const bad=D.q.slice(0,D.me.length).filter((x,i)=>D.me[i]&&D.me[i][0]!==0),d=S.duel;
    el.innerHTML=`<div class="glass end ${D.res}"><h2 class="res">${{w:'Victory',l:'Defeated',d:'Draw'}[D.res]}</h2><p>${D.why==='left'?`${D.rn} left the match.`:D.hm<=0||D.ho<=0?`Knockout in round ${D.i+1}.`:`All ${D.q.length} rounds fought.`}</p><div class="line duo"><div><b class="big">${D.hm}</b>${esc(S.nick)}</div><span class="mut">health left</span><div><b class="big">${D.ho}</b>${D.rn}</div></div><div class="line" style="justify-content:center;flex-wrap:wrap"><span class="pill">+${D.xp} XP</span><span class="pill">${D.me.filter(x=>x&&x[0]===0).length} right</span>${d.run>1?`<span class="pill">${d.run} wins in a row</span>`:''}</div>${lootBtn((D.loot||[]).filter(k=>S.cr[k]>0))}${D.res==='w'?`<p class="mut">${arenaTxt()}</p>`:''}<button class="go" data-a="${D.live?'find':'bot'}">${D.live?'Find another rival':'Fight again'}</button><button class="soft" data-a="close">Done</button>${bad.length?`<h3>Learn from the hits</h3><ul>${bad.map(i=>{const q=QM.get(i);return`<li><span class="mut">${q.q}</span><br><b>${q.o[0]}</b><br>${q.w}${source(i)}</li>`}).join('')}</ul>`:''}</div>`}
}
const rsum=()=>`${Math.min(S.dr.n,bank().length)} × ${S.dr.s} s`;
const knobs=()=>`<label class="line">Effects volume<input type="range" data-v="sfx" min="0" max="100" step="5" value="${S.snd?S.sfx*100:0}"></label><label class="line">Music volume<input type="range" data-v="vol" min="0" max="100" step="5" value="${S.mus?S.vol*100:0}"></label><div>Haptics<div id="hsS">${hseg()}</div></div>`;
const ruleSheet=()=>{const row=(k,lab,a)=>`<div>${lab}${seg(a,S.dr[k],v=>`data-r="${k}:${v}"`,lab)}</div>`;nick();
  sheet(`<h2>Match settings</h2>${row('n','Questions',[5,7,10,15,20].map(x=>[x,x]))}${row('s','Seconds for each question',[10,15,20,30,45].map(x=>[x,x]))}${row('h','Health',LIFE)}<label>Questions from<select id="dtop">${topics.map(s=>`<option value="${s}" ${s===S.topic?'selected':''}>${deckName(s)}</option>`).join('')}</select></label><p class="mut">In a live match, the player who started searching first sets these rules. Both of you see them before the first question. A single subject may have only 15 questions.</p><h3>Sound and haptics</h3>${knobs()}<button class="go" data-a="hide">Done</button>`)};
$('sheet').addEventListener('close',()=>{const e=$('rsum');if(e){e.textContent=rsum();scene(topicArt())}});
Object.assign(act,{rules:ruleSheet,duel:lobby,find,bot:()=>fight(),quit:()=>sheet('<h2>Leave the match?</h2><p>Leaving counts as a loss.</p><button class="r0" style="color:#fff;min-height:56px" data-a="flee">Leave</button><button class="soft" data-a="hide">Keep fighting</button><h3>Sound and haptics</h3>'+knobs()),flee(){$('sheet').close();close()}});
let away=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)away=Date.now();else if(D&&away&&D.phase!=='end'&&D.phase!=='lobby'&&D.phase!=='find'){const g=Date.now()-away;if(!D.live)D.t0+=g;else if(g>12e3){close();toast('You were away too long and lost the match')}}});
