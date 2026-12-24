/* Liquid glass tab bar: five tabs in a capsule and Settings on its own. It always stays in full view: it never shrinks, hides or moves for a screen measurement */
const TB=['play','cards','news','store','me'];
const paintBar=()=>{const v=TB.indexOf(view),c=$('tbC');if(v>=0){c.style.setProperty('--n',v);c.dataset.c=v}c.classList.toggle('off',v<0);
  c.querySelectorAll('a').forEach((a,i)=>a.classList.toggle('cur',i===+(c.dataset.c||0)))};
const showT=show;show=function(){const v=view,h=$('tabs').hidden;showT();if(G||D)return;$('topF').classList.toggle('on',$(view).scrollTop>8);paintBar()};
for(const v of[...TB,'setup'])$(v).addEventListener('scroll',()=>$('topF').classList.toggle('on',$(v).scrollTop>8),{passive:true});
/* tabs: tap one, or hold and slide along the capsule */
{const c=$('tbC'),p=$('tbP');let s=null,skip=0;const over=x=>{const r=c.getBoundingClientRect();return Math.max(0,Math.min(4,Math.floor((x-r.left-4)/(r.width-8)*5)))},end=()=>{c.classList.remove('sl');p.style.transform='';s=null};
  c.addEventListener('click',e=>{if(skip){skip=0;e.preventDefault();e.stopPropagation();return}const a=e.target.closest('a');if(a&&a.hash==='#'+view)$(view).scrollTo({top:0,behavior:still.matches?'auto':'smooth'})},true);
  c.addEventListener('pointerdown',e=>{skip=0;s={x:e.clientX,m:0,i:-1}});
  c.addEventListener('pointermove',e=>{if(!s)return;if(!s.m&&Math.abs(e.clientX-s.x)<9)return;if(!s.m){s.m=1;try{c.setPointerCapture(e.pointerId)}catch(x){}c.classList.add('sl')}const r=c.getBoundingClientRect(),w=(r.width-8)/5,x=Math.max(-5,Math.min(r.width-8-w+5,e.clientX-r.left-4-w/2)),i=over(e.clientX);p.style.transform=`translateX(${x}px) scale(1.1,1.16)`;if(i!==s.i){if(s.i>=0)buzz('detent');s.i=i;c.querySelectorAll('a').forEach((a,j)=>a.classList.toggle('hov',j===i))}});
  c.addEventListener('pointerup',()=>{const q=s;end();c.querySelectorAll('.hov').forEach(a=>a.classList.remove('hov'));if(q?.m){skip=1;setTimeout(()=>skip=0,60);const a=c.querySelectorAll('a')[q.i];c.style.setProperty('--n',q.i);if(a.hash!=='#'+view)location.hash=a.hash;else paintBar()}});
  c.addEventListener('pointercancel',()=>{end();c.querySelectorAll('.hov').forEach(a=>a.classList.remove('hov'));paintBar()});c.addEventListener('dragstart',e=>e.preventDefault());}
/* Full screen. iOS gives an installed web app a screen that is short by the clock area until the page itself is as tall as the phone.
   So the page is set to the phone's height once, and everything is placed from the top by that fixed number. Never measure and correct in a loop here: the correction changes the measurement and the bar shakes */
function fillScreen(){const r=document.documentElement,on=navigator.standalone===true&&!NAT&&Math.abs(innerWidth-screen.width)<2&&screen.height>innerWidth&&screen.height-innerHeight<80,h=on?screen.height+'px':'';if(r.style.getPropertyValue('--H')===h&&r.classList.contains('fs')===on)return;if(on)r.style.setProperty('--H',h);else r.style.removeProperty('--H');r.classList.toggle('fs',on)}
fillScreen();addEventListener('orientationchange',()=>setTimeout(fillScreen,300));
