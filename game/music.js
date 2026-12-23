/* focus music, made live. [bpm, root note, scale, chord roots, voice, texture, how busy the melody is] */
const SCL={maj:[0,2,4,7,9],min:[0,3,5,7,10],lyd:[0,2,4,6,7,11],dor:[0,2,3,7,9],phr:[0,1,5,7,8]};
const TUNE={
 'All':[66,57,'maj',[0,-3,-7,-5],'soft','',.32],'My bookmarks':[66,57,'maj',[0,-3,-7,-5],'soft','',.32],
 'Anaesthesia':[48,50,'lyd',[0,-5],'glass','breath',.16],           // slow ventilator breaths
 'Anatomy':[72,52,'dor',[0,5,-2,0],'wood','',.4],
 'Biochemistry':[84,55,'lyd',[0,2,-3,0],'pluck','bubble',.38],      // bubbling flask
 'Dermatology':[60,53,'maj',[0,-3,5,0],'soft','rain',.28],
 'ENT':[62,60,'maj',[0,5,-3,-5],'bell','',.26],                     // tuning forks
 'Forensic Medicine':[52,45,'phr',[0,1,0,-2],'glass','clock',.14],  // clock in a quiet room
 'Medicine':[60,50,'dor',[0,-2,5,0],'soft','heart',.26],            // resting heartbeat
 'Microbiology':[88,54,'dor',[0,3,-2,0],'pluck','bubble',.42],
 'OBG':[66,55,'maj',[0,-3,5,-5],'box','fetal',.3],                  // lullaby over a fetal heart
 'Ophthalmology':[56,62,'lyd',[0,2,-3,0],'glass','',.3],
 'Orthopaedics':[80,48,'min',[0,-2,3,0],'wood','knock',.36],
 'PSM':[76,55,'maj',[0,5,-3,0],'flute','',.32],                     // village flute
 'Pathology':[58,49,'min',[0,-4,3,-2],'bell','',.24],
 'Pediatrics':[84,60,'maj',[0,5,-3,-5],'box','',.42],               // music box
 'Pharmacology':[74,53,'dor',[0,5,-2,0],'pluck','drip',.3],         // infusion drip
 'Physiology':[70,50,'maj',[0,-3,-5,0],'soft','heart',.32],
 'Psychiatry':[50,51,'lyd',[0,-3,2,0],'flute','breath',.22],
 'Radiology':[54,47,'min',[0,-4,-2,0],'glass','sonar',.18],
 'Surgery':[60,48,'min',[0,-4,3,-2],'soft','monitor',.22],          // theatre monitor
 lobby:[92,45,'min',[0,0,-4,-2],'pluck','drum',.2],duel:[132,45,'min',[0,-4,3,-2],'pluck','war',.5],sprint:[118,52,'dor',[0,3,-2,5],'pluck','hat',.55],boss:[56,38,'phr',[0,1,0,-1],'glass','dread',.1]};
const hz=n=>440*2**((n-69)/12);
let nz=null;
function note(c,out,f,t,len,vol,type,lp){const o=c.createOscillator(),g=c.createGain(),l=c.createBiquadFilter();o.type=type;o.frequency.value=f;l.type='lowpass';l.frequency.value=lp;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(l).connect(g).connect(out);o.start(t);o.stop(t+len+.05)}
function drum(c,out,f,t,len,vol){const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.4,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len+.05)}
function air(c,out,t,len,vol,f,type='lowpass',soft){if(!nz||nz.sampleRate!==c.sampleRate){nz=c.createBuffer(1,c.sampleRate*3,c.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const s=c.createBufferSource(),l=c.createBiquadFilter(),g=c.createGain();s.buffer=nz;s.loop=true;l.type=type;l.frequency.value=f;g.gain.value=0;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+(soft?len*.45:.004));g.gain.linearRampToValueAtTime(.0001,t+len);s.connect(l).connect(g).connect(out);s.start(t,Math.random()*2);s.stop(t+len+.05)}
const VOICE={soft:(c,o,f,t,v)=>note(c,o,f,t,1.5,v,'triangle',1500),glass:(c,o,f,t,v)=>{note(c,o,f*2,t,2.8,v*.55,'sine',4e3);note(c,o,f*4.02,t,1.6,v*.12,'sine',6e3)},bell:(c,o,f,t,v)=>{note(c,o,f,t,2.6,v*.7,'sine',4e3);note(c,o,f*2.76,t,1.2,v*.14,'sine',6e3)},box:(c,o,f,t,v)=>{note(c,o,f*2,t,1.1,v*.6,'sine',5e3);note(c,o,f*6,t,.25,v*.1,'sine',8e3)},wood:(c,o,f,t,v)=>{note(c,o,f,t,.42,v,'sine',2e3);note(c,o,f*3.9,t,.07,v*.25,'sine',4e3)},pluck:(c,o,f,t,v)=>note(c,o,f,t,.5,v*.75,'triangle',1900),flute:(c,o,f,t,v)=>{note(c,o,f*2,t+.03,1.2,v*.5,'sine',2500);air(c,o,t,.5,v*.12,f*2,'bandpass',1)}};
function bar(c,out,k,n,t,dt){ // one eighth note; 16 of them share a chord
  const[,root,sc,pr,v,tx,busy]=TUNE[k],s=n%16,r=root+pr[Math.floor(n/16)%pr.length],S5=SCL[sc],third=S5.includes(3)?3:S5.includes(4)?4:5;
  if(!s){const L=dt*17;for(const[i,x]of[0,third,7,12].entries())for(const w of[-3,3]){const o=c.createOscillator(),g=c.createGain(),l=c.createBiquadFilter();o.type='triangle';o.frequency.value=hz(r+x);o.detune.value=w;l.type='lowpass';l.frequency.value=k==='boss'?420:760;const a=(k==='duel'||k==='sprint'?.009:.016)/(1+i*.25);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+L*.3);g.gain.setValueAtTime(a,t+L*.65);g.gain.linearRampToValueAtTime(0,t+L);o.connect(l).connect(g).connect(out);o.start(t);o.stop(t+L+.05)}}
  if(Math.random()<busy*(s%4?.75:1.35)){const x=S5[Math.floor(Math.random()*S5.length)];VOICE[v](c,out,hz(r+12+x+(Math.random()<.2?12:0)),t,.034*(s%4?.75:1))}
  const T={heart:()=>{if(s%4===0){drum(c,out,62,t,.16,.075);drum(c,out,52,t+.24,.17,.05)}},fetal:()=>{drum(c,out,s%2?78:92,t,.1,.022)},breath:()=>{if(!s)air(c,out,t,dt*7,.02,700,'lowpass',1);if(s===8)air(c,out,t,dt*7,.013,380,'lowpass',1)},rain:()=>{if(!s)air(c,out,t,dt*17,.007,2600,'bandpass',1);if(Math.random()<.3)note(c,out,1400+Math.random()*1600,t,.05,.006,'sine',5e3)},clock:()=>{if(s%2===0)note(c,out,s%4?1500:1900,t,.03,.016,'triangle',4e3)},bubble:()=>{if(Math.random()<.35){const f=260+Math.random()*420;drum(c,out,f,t+Math.random()*dt,.07,.014)}},knock:()=>{if(s%8===0||s%8===5)note(c,out,s%8?410:330,t,.07,.035,'triangle',1500)},drip:()=>{if(s%4===2)note(c,out,1250,t,.09,.013,'sine',4e3)},sonar:()=>{if(!s)for(let i=0;i<3;i++)note(c,out,880,t+i*.55,.7,.017/(1+i*1.4),'sine',3e3)},monitor:()=>{if(s%4===0)note(c,out,740,t,.1,.012,'sine',3e3)},hat:()=>{air(c,out,t,.04,s%2?.007:.012,7e3,'highpass');if(s%4===0)drum(c,out,88,t,.16,.085)},drum:()=>{if(s%8===0||s%8===3)drum(c,out,74,t,.22,.09)},war:()=>{if([0,3,6,8,11,14].includes(s))drum(c,out,s%8?84:66,t,.24,s%8?.075:.12);if(s%4===2)air(c,out,t,.07,.02,2200,'bandpass');if(s%2===0)note(c,out,hz(r-12),t,.17,.04,'sawtooth',300)},dread:()=>{if(s%8===0){drum(c,out,52,t,.24,.13);drum(c,out,46,t+.3,.26,.085)}if(!s)note(c,out,hz(root),t,dt*15,.035,'sawtooth',170);if(s===12)note(c,out,1040,t,.12,.009,'sine',3e3)}};
  Object.assign(T,{lofi:()=>{if(s%8===0||s===6||s===11)drum(c,out,70,t,.2,.085);if(s%8===4)air(c,out,t,.12,.022,1700,'bandpass');if(s%2)air(c,out,t+dt*.12,.03,.005,6500,'highpass');if(Math.random()<.12)air(c,out,t+Math.random()*dt,.012,.012,3200,'bandpass')},
   train:()=>{const q=s%8;if(q===0||q===1||q===4||q===5){drum(c,out,q%4?105:92,t,.07,.045);air(c,out,t,.05,.008,900,'bandpass')}if(!s){air(c,out,t,dt*17,.012,320,'lowpass',1);if(Math.random()<.25){note(c,out,hz(r+7),t,dt*7,.008,'triangle',700);note(c,out,hz(r+third+12),t,dt*7,.008,'triangle',700)}}},
   synth:()=>{note(c,out,hz(r-12+(s%8===6?12:0)),t,dt*.9,.032,'sawtooth',260+90*Math.sin(n/9));if(s%8===0)drum(c,out,80,t,.2,.085);if(s%8===4)air(c,out,t,.16,.013,2300,'bandpass')},
   deep:()=>{if(!s){note(c,out,hz(root-12),t,dt*16,.035,'triangle',240);air(c,out,t,dt*16,.009,480,'lowpass',1)}if(s===10&&Math.random()<.5)for(let i=0;i<4;i++)note(c,out,hz(root+36),t+i*.42,.6,.011/(1+i),'sine',3e3)},
   celest:()=>{if(s%8===0){drum(c,out,54,t,.24,.1);drum(c,out,46,t+.34,.24,.065)}const q=S5[(s*2+Math.floor(n/16))%S5.length];note(c,out,hz(root+24+q),t,.9,.0085*(s%4?1:1.6),'sine',5e3);if(!s)air(c,out,t,dt*17,.006,5200,'bandpass',1)}});
  T[tx]?.();
}
const MU={k:null,bus:null,n:0,t:0,iv:0};
const level_=()=>{if(MU.bus){const g=MU.bus.gain,t=ac.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(S.vol*3,t,.1)}};
let hear=0;
function preview(){clearTimeout(hear);hear=0;music();if(S.mus){hear=setTimeout(()=>{hear=0;music()},6e3);music()}} // a short sample while changing settings
function theme(){if(G?.mode==='super')return null;
  if(document.hidden||!S.mus)return null;const own=eq('track');
  if(demoK)return demoK;if(D)return['vs','q','r'].includes(D.phase)?'duel':'lobby';
  if(!G)return hear&&view==='me'?'All':null;const[k,id]=at();if(red())return'boss';if(k==='r')return MU.k||'All';if(G.mode==='sprint')return k==='q'?'sprint':'All';if(own!=='std')return own;
  if(k==='b')return MU.k||'All';const s=QM.get(id)?.s||CM.get(id)?.s;return TUNE[s]?s:'All';
}
function music(){
  const k=theme();if(k===MU.k)return;
  if(MU.bus){const b=MU.bus,t=ac.currentTime;clearInterval(MU.iv);b.gain.cancelScheduledValues(t);b.gain.setValueAtTime(b.gain.value,t);b.gain.linearRampToValueAtTime(0,t+1);setTimeout(()=>b.disconnect(),1300);MU.bus=null}
  MU.k=null;if(!k)return;
  try{
    ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume();
    const b=ac.createGain(),t=ac.currentTime;b.gain.setValueAtTime(0,t);b.gain.linearRampToValueAtTime(S.vol*3,t+1.6);
    const d=ac.createDelay(1),f=ac.createGain();d.delayTime.value=.33;f.gain.value=.26;b.connect(ac.destination);b.connect(d);d.connect(f).connect(d);f.connect(ac.destination);
    Object.assign(MU,{k,bus:b,n:0,t:t+.1});const dt=30/TUNE[k][0],go=()=>{if(ac.currentTime>MU.t+1)MU.t=ac.currentTime+.05;while(MU.t<ac.currentTime+1.2){bar(ac,b,k,MU.n++,MU.t,dt);MU.t+=dt}};go();MU.iv=setInterval(go,300);
  }catch(e){}
}
document.addEventListener('visibilitychange',music);
