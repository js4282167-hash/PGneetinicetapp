/* Look: auto follows the device, or claude.ai's own theme there. Duels, Code Red, crates and medals keep their dark stage in both */
let LOOK='dark';try{const v=localStorage.getItem('wr-look');if(['auto','light','dark'].includes(v))LOOK=v}catch(e){}
const lightMQ=matchMedia('(prefers-color-scheme:light)'),isLight=()=>LOOK==='light'||LOOK==='auto'&&(document.documentElement.dataset.theme?document.documentElement.dataset.theme==='light':lightMQ.matches);
function lookSeg(){const e=$('lookB');if(e)e.innerHTML=seg([['auto','Auto'],['light','Light'],['dark','Dark']],LOOK,v=>`data-lk="${v}"`,'Look')}
function setLook(v){if(v){LOOK=v;try{localStorage.setItem('wr-look',v)}catch(e){}}const l=isLight()?'light':'dark';document.documentElement.dataset.look=l;const m=document.querySelector('meta[name=theme-color]');if(m)m.content=l==='light'?'#4b1a50':'#160c28';lookSeg();if(G&&!D&&!$('ses').hidden)lookSes()}
function lookSes(){const el=$('ses');if(!G||red()||G.mode==='super')return;el.classList.toggle('dark',!isLight()&&at()[0]!=='c');$('veil').style.background='var(--rveil)'}
document.addEventListener('click',e=>{const t=e.target.closest('[data-lk]');if(t)setLook(t.dataset.lk)});
lightMQ.addEventListener?.('change',()=>setLook());new MutationObserver(()=>setLook()).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
const draw2=draw;draw=function(){draw2();lookSes()};const setv0=setv;setv=function(){setv0();lookSeg()};
setLook();
