/* Liquid glass tab bar: four tabs in a capsule and Settings on its own. Scrolling down shrinks the capsule to the tab you are on */
const TB=['play','cards','store','me'],barMini=v=>{const e=$('tabs');if(e.classList.contains('mini')!==v)e.classList.toggle('mini',v)};
const paintBar=()=>{const v=TB.indexOf(view),c=$('tbC');if(v>=0){c.style.setProperty('--n',v);c.dataset.c=v}c.classList.toggle('off',v<0);
  c.querySelectorAll('a').forEach((a,i)=>a.classList.toggle('cur',i===+(c.dataset.c||0)))};
const showT=show;show=function(){const v=view,h=$('tabs').hidden;showT();if(G||D)return;if(view!==v||h)barMini(false);$('topF').classList.toggle('on',$(view).scrollTop>8);paintBar()};
/* scrolling down tucks the bar away, scrolling up or reaching the top brings it back */
for(const v of[...TB,'setup']){const e=$(v);let y=0,d=0;e.addEventListener('scroll',()=>{const n=e.scrollTop,m=e.scrollHeight-e.clientHeight,k=n-y;y=n;$('topF').classList.toggle('on',n>8);if(e.hidden||document.querySelector('dialog[open]'))return;if(n<24){d=0;barMini(false);return}if(n>m-4||m<160)return;d=k*d<0?k:d+k;if(d>22)barMini(true);else if(d<-26)barMini(false)},{passive:true})}
/* tabs: tap one, or hold and slide along the capsule. A tap on the small button opens the bar again */
{const c=$('tbC'),p=$('tbP');let s=null,skip=0;const over=x=>{const r=c.getBoundingClientRect();return Math.max(0,Math.min(3,Math.floor((x-r.left-4)/(r.width-8)*4)))},end=()=>{c.classList.remove('sl');p.style.transform='';s=null};
  c.addEventListener('click',e=>{if(skip){skip=0;e.preventDefault();e.stopPropagation();return}if($('tabs').classList.contains('mini')){barMini(false);if(e.target.closest('a')?.hash==='#'+view){e.preventDefault()}}else{const a=e.target.closest('a');if(a&&a.hash==='#'+view)$(view).scrollTo({top:0,behavior:still.matches?'auto':'smooth'})}},true);
  c.addEventListener('pointerdown',e=>{skip=0;if(!$('tabs').classList.contains('mini'))s={x:e.clientX,m:0,i:-1}});
  c.addEventListener('pointermove',e=>{if(!s)return;if(!s.m&&Math.abs(e.clientX-s.x)<9)return;if(!s.m){s.m=1;try{c.setPointerCapture(e.pointerId)}catch(x){}c.classList.add('sl')}const r=c.getBoundingClientRect(),w=(r.width-8)/4,x=Math.max(-5,Math.min(r.width-8-w+5,e.clientX-r.left-4-w/2)),i=over(e.clientX);p.style.transform=`translateX(${x}px) scale(1.1,1.16)`;if(i!==s.i){if(s.i>=0)buzz('detent');s.i=i;c.querySelectorAll('a').forEach((a,j)=>a.classList.toggle('hov',j===i))}});
  c.addEventListener('pointerup',()=>{const q=s;end();c.querySelectorAll('.hov').forEach(a=>a.classList.remove('hov'));if(q?.m){skip=1;setTimeout(()=>skip=0,60);const a=c.querySelectorAll('a')[q.i];c.style.setProperty('--n',q.i);if(a.hash!=='#'+view)location.hash=a.hash;else paintBar()}});
  c.addEventListener('pointercancel',()=>{end();c.querySelectorAll('.hov').forEach(a=>a.classList.remove('hov'));paintBar()});c.addEventListener('dragstart',e=>e.preventDefault());
  $('tabs').addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))barMini(false)})}
/* Full screen. An installed iPhone web app reports a height that is short by the clock area, which leaves an empty strip at the bottom.
   Measure how much is missing and let every full-screen layer reach down by that much */
function fillScreen(){const r=document.documentElement;let gap=0;if(navigator.standalone===true&&!NAT&&Math.abs(innerWidth-screen.width)<2){const e=document.createElement('i');e.style.cssText='position:fixed;top:0;bottom:0;left:0;width:0;visibility:hidden;padding-top:env(safe-area-inset-top,0px)';document.body.append(e);const st=parseFloat(getComputedStyle(e).paddingTop)||0,m=screen.height-e.getBoundingClientRect().height;e.remove();if(st>0&&m>0&&m<=st+12)gap=m}
  r.style.setProperty('--gap',gap+'px')}
fillScreen();addEventListener('resize',fillScreen);addEventListener('orientationchange',()=>setTimeout(fillScreen,300));addEventListener('pageshow',()=>setTimeout(fillScreen,200));
