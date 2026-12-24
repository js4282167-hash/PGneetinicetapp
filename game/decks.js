/* Import your own deck. The file is read on this device and never sent anywhere. Cards, questions made from them and their pictures are kept in IndexedDB */
const DK={list:[],busy:0,stop:0,db:null,mem:0};
const idbK=()=>DK.db?Promise.resolve(DK.db):new Promise((y,n)=>{const r=indexedDB.open('wr-decks',1);r.onupgradeneeded=()=>{r.result.createObjectStore('decks');r.result.createObjectStore('media')};r.onsuccess=()=>y(DK.db=r.result);r.onerror=()=>n(r.error)});
const idbDo=async(s,m,f)=>{const d=await idbK();return new Promise((y,n)=>{const t=d.transaction(s,m),r=f(t.objectStore(s));t.oncomplete=()=>y(r?.result);t.onerror=t.onabort=()=>n(t.error)})};
const nap=()=>new Promise(r=>setTimeout(r)),u8=b=>new Uint8Array(b),tdec=new TextDecoder(),escT=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const unzst=b=>fzK.decompress(b),isZst=b=>b.length>3&&b[0]===0x28&&b[1]===0xb5&&b[2]===0x2f&&b[3]===0xfd;
/* ---- zip: only the parts that are needed are read, so a file of many hundred MB is fine ---- */
async function unzip(file){
  const n=file.size,tail=u8(await file.slice(Math.max(0,n-66e3)).arrayBuffer()),v=new DataView(tail.buffer);let e=tail.length-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw Error('zip');
  let size=v.getUint32(e+12,true),off=v.getUint32(e+16,true);
  if(off===0xffffffff||v.getUint16(e+10,true)===0xffff){const l=e-20;if(l>=0&&v.getUint32(l,true)===0x07064b50){const z=new DataView(await file.slice(Number(v.getBigUint64(l+8,true)),Number(v.getBigUint64(l+8,true))+56).arrayBuffer());size=Number(z.getBigUint64(40,true));off=Number(z.getBigUint64(48,true))}}
  const c=await file.slice(off,off+size).arrayBuffer(),d=new DataView(c),b=u8(c),m=new Map();
  for(let p=0;p+46<=c.byteLength&&d.getUint32(p,true)===0x02014b50;){const nl=d.getUint16(p+28,true),xl=d.getUint16(p+30,true),cl=d.getUint16(p+32,true);let cs=d.getUint32(p+20,true),us=d.getUint32(p+24,true),at=d.getUint32(p+42,true);
    for(let x=p+46+nl,end=x+xl;x+4<=end;){const id=d.getUint16(x,true),l=d.getUint16(x+2,true);if(id===1){let q=x+4;if(us===0xffffffff){us=Number(d.getBigUint64(q,true));q+=8}if(cs===0xffffffff){cs=Number(d.getBigUint64(q,true));q+=8}if(at===0xffffffff)at=Number(d.getBigUint64(q,true))}x+=4+l}
    m.set(tdec.decode(b.subarray(p+46,p+46+nl)),{at,cs,m:d.getUint16(p+10,true)});p+=46+nl+xl+cl}
  return{has:k=>m.has(k),async get(k){const f=m.get(k);if(!f)return null;const h=new DataView(await file.slice(f.at,f.at+30).arrayBuffer()),s=f.at+30+h.getUint16(26,true)+h.getUint16(28,true),r=file.slice(s,s+f.cs);
    if(f.m===0)return u8(await r.arrayBuffer());if(f.m!==8)throw Error('zip');return u8(await new Response(r.stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer())}};
}
/* ---- a small read-only SQLite reader: walks table pages, follows overflow pages ---- */
function sqlite(b){
  if(tdec.decode(b.subarray(0,15))!=='SQLite format 3')throw Error('db');const v=new DataView(b.buffer,b.byteOffset,b.byteLength);let ps=v.getUint16(16);if(ps===1)ps=65536;const U=ps-b[20];
  const vi=p=>{let x=0;for(let i=0;i<8;i++){const c=b[p+i];x=x*128+(c&127);if(c<128)return[x,p+i+1]}return[x*256+b[p+8],p+9]};
  const body=(p,len,max,min)=>{if(len<=max)return b.subarray(p,p+len);let k=min+(len-min)%(U-4);if(k>max)k=min;const o=new Uint8Array(len);o.set(b.subarray(p,p+k));let nx=v.getUint32(p+k),at=k;while(nx&&at<len){const s=(nx-1)*ps,t=Math.min(U-4,len-at);o.set(b.subarray(s+4,s+4+t),at);at+=t;nx=v.getUint32(s)}return o};
  const rec=(r,id)=>{const V=p=>{let x=0;for(let i=0;i<9;i++){const c=r[p+i];x=x*128+(c&127);if(c<128)return[x,p+i+1]}return[x,p+9]};let[h,p]=V(0),d=h;const o=[],dv=new DataView(r.buffer,r.byteOffset,r.byteLength);
    while(p<h){let t;[t,p]=V(p);if(t===0)o.push(null);else if(t<7){const l=[0,1,2,3,4,6,8][t];let x=0;if(l===8)x=Number(dv.getBigInt64(d));else{x=dv.getInt8(d);for(let i=1;i<l;i++)x=x*256+r[d+i]}o.push(x);d+=l}else if(t===7){o.push(dv.getFloat64(d));d+=8}else if(t<10)o.push(t-8);else{const l=(t-12-(t&1))/2;const s=r.subarray(d,d+l);o.push(t&1?tdec.decode(s):s);d+=l}}o.id=id;return o};
  const iMax=Math.floor((U-12)*64/255)-23,mn=Math.floor((U-12)*32/255)-23;
  const walk=(pg,f)=>{const s=(pg-1)*ps,h=s+(pg===1?100:0),t=b[h],n=v.getUint16(h+3),c=h+(t<8?12:8);
    for(let i=0;i<n;i++){let p=s+v.getUint16(c+i*2);if(t===5){walk(v.getUint32(p),f);continue}if(t===2){walk(v.getUint32(p),f);p+=4}let len,id=null;[len,p]=vi(p);if(t===13)[id,p]=vi(p);f(rec(body(p,len,t===13?U-35:iMax,mn),id))}
    if(t<8)walk(v.getUint32(h+8),f)};
  const T={};walk(1,r=>{if(r[0]==='table')T[r[1]]=r[3]});return{has:t=>!!T[t],rows(t){const o=[];if(T[t])walk(T[t],r=>o.push(r));return o}};
}
const pbuf=b=>{const o={};let p=0;const V=()=>{let x=0,m=1;for(;;){const c=b[p++];x+=(c&127)*m;if(c<128)return x;m*=128}};while(p<b.length){const k=V(),f=Math.floor(k/8),w=k&7;let x;if(w===0)x=V();else if(w===2){const l=V();x=b.subarray(p,p+=l)}else if(w===5){p+=4;continue}else if(w===1){p+=8;continue}else break;(o[f]=o[f]||[]).push(x)}return o};
/* ---- notes to cards ---- */
const CLZ=/\{\{c(\d+)::([\s\S]*?)(?:::([^{}]*?))?\}\}/g;
function clozeAt(t,n,back){for(let k=0;k<4&&/\{\{c\d+::/.test(t);k++)t=t.replace(/\{\{c([\d,]+)::((?:(?!\{\{c\d)[\s\S])*?)\}\}/g,(m,i,x)=>{const j=x.lastIndexOf('::'),a=j>=0?x.slice(0,j):x,h=j>=0?x.slice(j+2):'';return i.split(',').includes(String(n))?back?`<b>${a}</b>`:`<b>[${h||'...'}]</b>`:a});return t}
function tmpl(t,F,n,back,front){
  for(let k=0;k<6;k++){const u=t.replace(/\{\{([#^])([^}]+)\}\}((?:(?!\{\{[#^])[\s\S])*?)\{\{\/\2\}\}/g,(m,c,f,x)=>{f=f.trim();const on=/^c\d+$/.test(f)?f==='c'+n:!!(F[f]||'').replace(/<(?!img)[^>]*>|&nbsp;|\s/g,'');return(c==='#')===on?x:''});if(u===t)break;t=u}
  return t.replace(/\{\{([^}]*)\}\}/g,(m,x)=>{x=x.trim();if(x==='FrontSide')return front||'';const p=x.split(':'),f=p.pop().trim();if(/^(Tags|Deck|Subdeck|Card|Type|CardFlag)$/.test(f)&&!(f in F)||p.includes('type'))return'';let v=F[f]??'';if(p.some(y=>y.trim()==='cloze'))v=clozeAt(v,n,back);return v});
}
const KEEP=new Set('B STRONG I EM U SUB SUP BR UL OL LI TABLE TBODY THEAD TR TD TH HR'.split(' ')),DROP=new Set('SCRIPT STYLE SVG OBJECT IFRAME AUDIO VIDEO BUTTON INPUT TEXTAREA SELECT TEMPLATE LINK META NOSCRIPT MATH'.split(' '));
/* only plain formatting and the deck's own pictures get through: no scripts, styles, links or outside addresses */
function clean(h){
  const d=new DOMParser().parseFromString(h.replace(/\[sound:[^\]]*\]/g,'').replace(/\[anki:[^\]]*\]/g,''),'text/html');let o='',n=0;
  const w=(e,dp)=>{for(const c of e.childNodes){if(n>9000)return;if(c.nodeType===3){const t=c.data.replace(/\s+/g,' ');n+=t.length;o+=escT(t).replace(/&#39;/g,"'")}else if(c.nodeType===1&&dp<60){const t=c.tagName.toUpperCase();if(DROP.has(t))continue;
    if(t==='IMG'){let s=c.getAttribute('src')||'';if(/^[a-z]+:|^\/\//i.test(s))continue;try{s=decodeURIComponent(s)}catch(x){}if(s)o+=`<img class="dimg" data-m="${escT(s.normalize('NFC'))}" alt="">`;continue}
    const k=t==='STRONG'?'b':t==='EM'?'i':KEEP.has(t)?t.toLowerCase():/^H\d$/.test(t)?'b':'';if(t==='BR'||t==='HR'){o+='<br>';continue}const bl=/^(DIV|P|H\d|SECTION|ARTICLE|BLOCKQUOTE|PRE|CENTER)$/.test(t);if(bl&&o&&!/<br>$/.test(o))o+='<br>';if(k)o+=`<${k}>`;w(c,dp+1);if(k)o+=`</${k}>`;if(bl&&!/<br>$/.test(o))o+='<br>'}}};
  w(d.body,0);return o.replace(/(\s*<br>\s*){3,}/g,'<br><br>').replace(/^(\s|<br>)+|(\s|<br>)+$/g,'').trim();
}
const plain=h=>h.replace(/<\/?(b|i|u|sub|sup)>/g,'').replace(/<br>|<\/(li|tr|p|div)>/g,'\n').replace(/<[^>]+>/g,' ').replace(/&#(\d+);/g,(m,c)=>String.fromCharCode(c)).replace(/&nbsp;|\u00a0/g,' ').replace(/[ \t]+/g,' ').replace(/ ?\n ?/g,'\n').trim();
const hash=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){a=a*33^s.charCodeAt(i);b=b*31^s.charCodeAt(i)}return(a>>>0).toString(36)+(b>>>0).toString(36)};
const SUBJ=[['Forensic Medicine',/forensic|\bfmt\b/i],['Anaesthesia',/an(a)?esth/i],['Biochemistry',/biochem/i],['Pathology',/patho(logy)?\b/i],['Anatomy',/anatom|embryolog|histolog/i],['Physiology',/physio/i],['Pharmacology',/pharma/i],['Microbiology',/micro(bio)?/i],['PSM',/\bpsm\b|\bspm\b|preventive|community med/i],['OBG',/\bobg|\bob.?gyn|\bobs\b|gyna?ec|obstet|\bog\b/i],['Pediatrics',/p(a)?ediatr|\bpeds?\b/i],['Ophthalmology',/ophthal|\beye\b/i],['ENT',/\bent\b|otorhino/i],['Orthopaedics',/ortho/i],['Dermatology',/derma?|\bskin\b/i],['Psychiatry',/psych/i],['Radiology',/radio(logy)?|\bimaging\b/i],['Surgery',/surg/i],['Medicine',/medicine|cardio|neurology/i]];
const pyq=s=>/previous.?year|\bpyqs?\b|\b(ai|in|neet|jipmer|pgi|aiims|fmge)[ _-]?(pg|cet|ss)?[ _:-]*(20[12]\d)|aiims_?prev/i.test(s)?1:0;
const subjOf=(deck,tags)=>{for(const p of[...deck.split('::').reverse(),tags.replace(/_/g,' ')])for(const[n,r]of SUBJ)if(r.test(p.replace(/_/g,' ')))return n;return'Other cards'};
const chOf=(home,tags)=>{if(home.includes('::'))return home;const m=tags.split(/\s+/).flatMap(t=>t.split('::')).find(t=>/^(ch|chap|chapter|unit|lec|lecture|topic|module|sec|section)[ _.-]*\d+/i.test(t));return m?home+'::'+m.replace(/_/g,' '):home};
async function readAnki(file,say){
  const z=await unzip(file),nm=['collection.anki21b','collection.anki21','collection.anki2'].find(z.has);if(!nm)throw Error('deck');say('Opening the deck');let raw=await z.get(nm);if(isZst(raw))raw=unzst(raw);await nap();
  const db=sqlite(raw),NT={},DN={};
  if(db.has('notetypes')){for(const r of db.rows('notetypes')){const c=pbuf(r[4]);NT[r[0]??r.id]={n:r[1],cl:c[1]?.[0]===1,f:[],t:[]}}for(const r of db.rows('fields'))if(NT[r[0]])NT[r[0]].f[r[1]]=r[2];for(const r of db.rows('templates')){const c=pbuf(r[5]),s=x=>x?tdec.decode(x[0]):'';if(NT[r[0]])NT[r[0]].t[r[1]]=[s(c[1]),s(c[2])]}for(const r of db.rows('decks'))DN[r[0]??r.id]=r[1].replace(/\x1f/g,'::')}
  else{const c=db.rows('col')[0];for(const m of Object.values(JSON.parse(c[9])))NT[m.id]={n:m.name,cl:m.type===1,f:m.flds.map(x=>x.name),t:m.tmpls.map(x=>[x.qfmt,x.afmt])};for(const d of Object.values(JSON.parse(c[10])))DN[d.id]=d.name}
  const notes=new Map(db.rows('notes').map(r=>[r.id,r])),C=db.rows('cards'),out=[],used=new Set(),dup=new Set();let n=0,occ=0;
  for(const c of C){if(++n%250===0){say(`Reading cards: ${nf(n)} of ${nf(C.length)}`);await nap();if(DK.stop)throw Error('stop')}
    const r=notes.get(c[1]),t=r&&NT[r[2]];if(!t)continue;const v=r[6].split('\x1f'),F={},home=DN[c[15]||c[2]]||DN[c[2]]||'',top_=home.split('::')[0]||'Deck';t.f.forEach((f,i)=>F[f]=v[i]||'');const T=t.t[t.cl?0:c[3]];if(!T)continue;
    if(/image-occlusion:/.test(r[6])||/occlusion/i.test(t.n)){occ++;const im=v.join(' ').match(/<img[^>]*>/gi)||[],a=clean(im[0]||''),q=clean(im[1]||''),k=clean(im[2]||'');if(a&&q&&/occlusion/i.test(t.n)&&!/image-occlusion:/.test(r[6])){const st=(x,y)=>`<span class="occ">${x}${y}</span>`,base=[a,q,k].find(x=>!/\.svg/i.test(x))||a,m=[a,q,k].filter(x=>/\.svg/i.test(x)),id='u'+hash(r[1]+c[3]);if(m.length){for(const x of[base,...m])used.add(x.match(/data-m="([^"]*)/)[1]);out.push({id,g:id,s:subjOf(home,r[5]||''),d:top_,ch:chOf(home,r[5]||''),f:st(base,m[0])+'<br>What is hidden here?',b:st(base,m[1]||''),k:''})}}continue}
    const o=t.cl?c[3]+1:0,fh=tmpl(T[0],F,o,0),f=clean(fh);let b=clean(tmpl(T[1],F,o,1,t.cl?'':'\u0001').replace(/\u0001/g,'').replace(/^[\s\S]*?<hr[^>]*id=["']?answer["']?[^>]*>/i,''));if(!f||!b||b===f)continue;const id='u'+hash(r[1]+'.'+c[3]);if(dup.has(id))continue;dup.add(id);
    for(const m of(f+b).matchAll(/data-m="([^"]*)"/g))used.add(m[1]);let k='';if(t.cl){const A=[],src=Object.values(F).join(' ');for(const m of src.matchAll(CLZ))if(+m[1]===o)A.push(plain(clean(m[2])));k=[...new Set(A)].join(', ')}
    let hint='';if(t.cl)hint=(plain(f).match(/\[([^\[\]]{3,60}\/[^\[\]]{1,60})\]/)||[])[1]||'';out.push({id,s:subjOf(home,r[5]||''),d:top_,ch:chOf(home,r[5]||''),f,b,k,h:hint,y:pyq(home+' '+(r[5]||'')),cl:t.cl?1:0})}
  /* which numbered file holds which picture */
  const map=new Map();if(used.size&&z.has('media')){let m=await z.get('media');if(isZst(m))m=unzst(m);if(m[0]===0x7b)for(const[i,x]of Object.entries(JSON.parse(tdec.decode(m))))map.set(x.normalize('NFC'),i);else(pbuf(m)[1]||[]).forEach((e,i)=>{const x=pbuf(e)[1];if(x)map.set(tdec.decode(x[0]).normalize('NFC'),String(i))})}
  const un=s=>s.replace(/&#(\d+);/g,(m,c)=>String.fromCharCode(c)),pics=[...used].map(un).filter(x=>map.has(x));
  return{cards:out,pics,pic:async x=>{let b=await z.get(map.get(x));if(b&&isZst(b))b=unzst(b);return b},occ};
}
/* Anki text export, or any tab, semicolon or comma separated file: front, back, tags */
function readText(t){
  let sep='\t',html=true;const L=[];t=t.replace(/^\ufeff/,'');while(t[0]==='#'){const i=t.indexOf('\n'),l=t.slice(0,i<0?t.length:i),m=l.match(/^#separator:(.+)/i);if(m)sep={tab:'\t',comma:',',semicolon:';',pipe:'|',space:' ',colon:':'}[m[1].trim().toLowerCase()]||m[1].trim();if(/^#html:false/i.test(l))html=false;t=i<0?'':t.slice(i+1)}
  if(!t.includes('\t')&&sep==='\t')sep=t.split('\n')[0].includes(';')?';':',';let r=[''],q=0;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){r[r.length-1]+='"';i++}else q=0}else r[r.length-1]+=c}else if(c==='"'&&!r[r.length-1])q=1;else if(c===sep)r.push('');else if(c==='\n'){L.push(r);r=['']}else if(c!=='\r')r[r.length-1]+=c}L.push(r);
  const out=[],dup=new Set();for(const x of L){if(x.length<2||!x[0].trim())continue;const c=y=>clean(html?y:escT(y).replace(/\n/g,'<br>')),cl=/\{\{c\d+::/.test(x[0]),ns=cl?[...new Set([...x[0].matchAll(/\{\{c(\d+)::/g)].map(m=>+m[1]))]:[0];
    for(const n of ns){const f=c(cl?clozeAt(x[0],n,0):x[0]),b=c(cl?clozeAt(x[0],n,1)+'<br>'+x[1]:x[1]),id='u'+hash(x[0]+'.'+n);if(!f||!b||dup.has(id))continue;dup.add(id);out.push({id,s:subjOf('',x.slice(2).join(' ')),ch:(x[2]||'').trim().slice(0,120),f,b,cl:cl?1:0,k:cl?[...x[0].matchAll(CLZ)].filter(m=>+m[1]===n).map(m=>plain(clean(m[2]))).join(', '):''})}}
  return{cards:out,pics:[],occ:0};
}
/* ---- questions made from the cards. The right answer is the card's own; the wrong ones are answers to similar cards ---- */
const CATS=['drug of choice','investigation of choice','most common cause','most common site','antidote','nerve','artery','vein','muscle','ligament','bone','enzyme','vitamin','triad','sign','syndrome','cell','virus','bacteri','parasite','fung','vector','organism','chromosome','gene','stain','hormone','receptor','tumou?r','carcinoma','cancer','antibod','marker','incubation','dose','age','deficiency','drug','test','investigation','treatment','surgery','procedure','fracture','reflex','nucleus','tract','layer','valve','murmur','lesion','disease','cause','site','type','position','view','rate','index','programme','day','week','month','year','colou?r'].map(x=>[x,RegExp('\\b'+x,'i')]);
const STOP=new Set('the and with which what most common for from are does not this that how why when who name commonly following feature features seen caused used main first choice due called known'.split(' '));
const LOOSE=new Set(['sign','most common cause','most common site','cause','site','type','age','rate','index','position','view','day','week','month','year','disease','syndrome','test','investigation','treatment','cell','layer','lesion','tumou?r','cancer','dose']);
const catOf=s=>CATS.find(c=>c[1].test(s))?.[0]||'',toks=s=>new Set(s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(' ').filter(x=>x.length>2)),NUM=/^[~<>≥≤=]*\s*(\d+(?:\.\d+)?)(\s*(?:-|–|to)\s*\d+(?:\.\d+)?)?\s*([a-zA-Z%°/µμ². ]{0,18})$/;
function shortAns(c){
  if(c.k)return c.k.length<=90&&!c.k.includes('\n')&&!/^(true|false|yes|no|both|none|all|neither|normal|other)$/i.test(c.k)?c.k:'';
  const Fl=new Set(plain(c.f).split('\n').map(x=>x.trim()).filter(Boolean)),L=plain(c.b).split('\n').map(x=>x.trim()).filter(x=>x&&!Fl.has(x)&&!/^\[.*\]$/.test(x));if(!L.length||/data-m/.test(c.b)&&!L[0])return'';let a=L[0].replace(/^(ans(wer)?|a)\s*[.:\-–)]\s*/i,'').replace(/^[•\-*→]\s*/,'').trim();
  if((c.f.match(/\?/g)||[]).length>1||/\bvs\b/i.test(plain(c.f)))return'';
  {const k=a.split(/\s+[–—→]\s*|\s*[;→]\s*|\s*\((?=[^)]{4,})|\.\s+(?=[A-Z])/)[0].trim();if(k.length>2&&/[\p{L}\d]/u.test(k)&&(k.match(/\(/g)||[]).length===(k.match(/\)/g)||[]).length)a=k}
  if(/^[^:]{2,24}:\s/.test(a))return'';
  if(/[:,]$/.test(a)||L.length>1&&/^([•\-*→]|\d[.)])/.test(L[1])&&/^([•\-*→]|\d[.)])/.test(L[0]))return'';if(a.length>90)a=a.split(/(?<=[a-z)])[.;]\s|\s[–—-]\s|\s\(/)[0];a=a.replace(/[.;]$/,'').trim();return a.length>90||a.length<1||/^(true|false|yes|no|both|none|all)\b.{0,12}$/i.test(a)?'':a;
}
function either(c){ // "[increased/decreased]": the card names its own choices
  if(!c.h||!c.k)return null;const o=[...new Set(c.h.split('/').map(x=>x.trim()).filter(Boolean))],n=x=>x.toLowerCase().replace(/[^\p{L}\p{N}]/gu,''),i=o.findIndex(x=>n(x)===n(c.k));return o.length>1&&o.length<5&&i>=0?[o[i],...o.filter((x,j)=>j!==i)]:0;
}
function ready(c){ // a card that already is a question with four options
  const L=plain(c.f).split('\n').map(x=>x.trim()).filter(Boolean),o=L.map(x=>x.match(/^[(\[]?([a-dA-D1-4])[)\].:]\s*(.+)/)),ix=o.map((x,i)=>x?i:-1).filter(i=>i>=0);if(ix.length!==4||ix[3]-ix[0]!==3||ix[0]<1)return null;
  const m=plain(c.b).match(/^(?:ans(?:wer)?|correct(?: answer)?|option)?\s*(?:is)?\s*[.:\-–]*\s*[(\[]?([a-dA-D1-4])(?:[)\].:\s]|$)/i);if(!m)return null;const n='abcd1234'.indexOf(m[1].toLowerCase())%4,t=ix.map(i=>o[i][2]);return{q:escT(L.slice(0,ix[0]).join(' ')),a:t[n],o:t.filter((x,i)=>i!==n)};
}
/* cards from mixed decks are sorted into subjects by comparing their words with cards whose subject is known */
function sortCards(C){
  const W=new Map(),N={},T=c=>[...toks(plain(c.f+' '+c.b).slice(0,1200))].filter(t=>!STOP.has(t)),un=C.filter(c=>c.s==='Other cards');if(!un.length)return;let tot=0;
  for(const c of[...C.filter(c=>c.s!=='Other cards'),...CARDS.filter(c=>!c.u)]){N[c.s]=(N[c.s]||0)+1;tot++;for(const t of T(c)){let m=W.get(t);if(!m)W.set(t,m={n:0});m.n++;m[c.s]=(m[c.s]||0)+1}}
  const L=Object.keys(N);for(const c of un){const t=T(c).map(x=>W.get(x)).filter(m=>m&&m.n>1&&m.n<tot*.15);if(t.length<3)continue;const r=L.map(s=>[t.reduce((a,m)=>a+Math.log(((m[s]||0)+2*m.n/tot)/(N[s]+2)*tot/m.n),0),s]).sort((a,b)=>b[0]-a[0]);if(r[0][0]-r[1][0]>1.6)c.s=r[0][1]}
}
async function makeQs(C,say){
  const P=[],have=new Set(C.map(c=>plain(c.f).toLowerCase()));for(const c of[...C,...CARDS.filter(x=>!x.u&&!have.has(plain(x.f).toLowerCase())).map(x=>({s:x.s,f:x.f,b:x.b,lend:1}))]){delete c.q;const r=!c.lend&&ready(c);if(r){c.q=[r.a,...r.o];c.qf=r.q;continue}const ei=!c.lend&&either(c);if(ei){c.q=ei;continue}if(ei===0||c.h)continue;const a=shortAns(c);if(!a)continue;const f=plain(c.f);if(f.replace(/[^\p{L}]/gu,'').length<8&&!/data-m/.test(c.f)||f.length>700)continue;const u=a.match(NUM);
    P.push({c,a,f:toks(f),at:toks(a),ft:f.toLowerCase(),bt:plain(c.b).toLowerCase(),al:a.toLowerCase(),qc:catOf(f.slice(-160)),ac:catOf(a),nu:u?(u[3]||'').trim().toLowerCase()||'#':'',w:a.split(/\s+/).length,sf:a.toLowerCase().replace(/[^a-z]/g,'').slice(-4)})}
  const by=new Map(),add=(k,p)=>{let x=by.get(k);if(!x)by.set(k,x=[]);x.push(p)};for(const p of P){if(p.nu)add('n'+p.nu,p);else{add('s'+p.c.s,p);if(p.qc)add('q'+p.qc,p);if(p.ac)add('a'+p.ac,p)}}
  const tk=new Map();P.forEach(p=>{for(const t of p.f)if(!STOP.has(t)){let x=tk.get(t);if(!x)tk.set(t,x=[]);x.push(p)}});const big=new Map();for(const p of P)big.set(p.c.s,(big.get(p.c.s)||0)+1);
  let k=0;const M=P.filter(p=>!p.c.lend);for(const p of M){if(++k%200===0){say(`Making questions: ${nf(k)} of ${nf(M.length)}`);await nap();if(DK.stop)throw Error('stop')}
    const L=[],pick_=(x,n)=>{if(!x)return;const st=Math.floor(Math.random()*x.length);for(let i=0;i<Math.min(n,x.length);i++)L.push(x[(st+i*(x.length>n*3?7:1))%x.length])};
    if(p.nu)pick_(by.get('n'+p.nu),160);else{if(p.ac)pick_(by.get('a'+p.ac),120);if(p.qc)pick_(by.get('q'+p.qc),160);pick_(by.get('s'+p.c.s),110);[...p.f].map(t=>tk.get(t)).filter(x=>x&&x.length>1&&x.length<400).sort((a,b)=>a.length-b.length).slice(0,6).forEach(x=>pick_(x.filter(y=>!y.nu),28))}
    const S_=[],sn_=new Set([p.al]);for(const x of L){if(x===p||sn_.has(x.al))continue;sn_.add(x.al);if(x.al.includes(p.al)||p.al.includes(x.al)||p.ft.includes(x.al)||[...x.at].some(t=>t.length>4&&p.at.has(t)&&x.w<3&&p.w<3&&x.w!==p.w)||p.bt.includes(x.al)&&x.al.length>2)continue;
      let com=0;for(const t of p.f)if(!STOP.has(t)&&x.f.has(t))com++;if(com/Math.max(1,Math.min(p.f.size,x.f.size))>.75)continue;let ca=0;for(const t of p.at)if(x.at.has(t))ca++;if(p.at.size&&ca===p.at.size)continue;
      const lr=Math.min(x.a.length,p.a.length)/Math.max(x.a.length,p.a.length);const same=p.ac&&p.ac===x.ac||p.qc&&p.qc===x.qc&&p.ac===x.ac&&(!LOOSE.has(p.qc)||p.c.s===x.c.s||com>1);const near=p.c.s===x.c.s&&Math.abs(p.w-x.w)<2&&lr>=.45&&/\d/.test(p.a)===/\d/.test(x.a)&&/[+,]/.test(p.a)===/[+,]/.test(x.a)&&/^\p{Lu}/u.test(p.a)===/^\p{Lu}/u.test(x.a)&&(!p.ac||!x.ac||p.ac===x.ac)&&(!p.qc||!x.qc||p.qc===x.qc||LOOSE.has(p.qc)&&LOOSE.has(x.qc))&&(big.get(p.c.s)<400||com>0||p.sf===x.sf&&p.w===x.w);if(!p.nu&&!same&&!near||!p.nu&&lr<.28&&Math.abs(p.w-x.w)>2)continue;let s=(p.nu?4:0)+(p.ac&&p.ac===x.ac?3:0)+(p.qc&&p.qc===x.qc?3:0)+(p.c.s===x.c.s?1.5:0)+lr*2.5-Math.abs(p.w-x.w)*.35+(same?1.6:0)+(p.sf===x.sf?1:0)+(/[+,\/]/.test(p.a)===/[+,\/]/.test(x.a)?.6:-.6)+Math.min(2.7,com*.8);if(p.c.k&&x.c.k)s+=.4;S_.push([s+Math.random()*.6,x])}
    S_.sort((a,b)=>b[0]-a[0]);const W=[];for(const[s,x]of S_){if(s<3.4||W.length===3)break;if(!W.some(y=>y.toLowerCase().includes(x.al)||x.al.includes(y.toLowerCase())))W.push(x.a)}
    if(W.length<3&&p.nu){const m=p.a.match(NUM);if(!m[2]&&+m[1]>0){const v=+m[1],d=(m[1].split('.')[1]||'').length;for(const g of[.5,2,3,1.5]){const y=(v*g).toFixed(d||(v<4&&g<1?1:0)),t=p.a.replace(m[1],y);if(W.length<3&&+y!==v&&+y>0&&!W.includes(t))W.push(t)}}}
    if(W.length===3)p.c.q=[p.a,...W]}
}
/* ---- into the app ---- */
const deckQ=c=>({id:c.id,s:c.s,q:c.qf||c.f.replace(/<b>\[\.\.\.\]<\/b>/g,'<b>______</b>'),o:c.q.map(escT),w:c.b,u:1,y:c.y});
function plug(){ // put every deck in use into the lists the rest of the app reads
  for(const A of[CARDS,QS])for(let i=A.length-1;i>=0;i--)if(A[i].u){(A===CARDS?CM:QM).delete(A[i].id);A.splice(i,1)}
  const bad=new Set(S.noq||[]);for(const d of DK.list)if(!d.off)for(const c of d.cards){if(CM.has(c.id))continue;const x={id:c.id,s:c.s,f:c.f,b:c.b,u:1,y:c.y};CARDS.push(x);CM.set(c.id,x);if(c.q&&!bad.has(c.id)){const q=deckQ(c);QS.push(q);QM.set(c.id,q)}}
  const any=CARDS.some(c=>c.u),yr=QS.some(q=>q.y),oth=CARDS.some(c=>c.s==='Other cards');
  for(const L of[subs,topics]){L.length=0;L.push('All',...(any?['My decks']:[]),...(yr?[PYQ]:[]),'My bookmarks',...names,...(oth?['Other cards']:[]))}if(!subs.includes(S.sub))S.sub='All';if(!topics.includes(S.topic))S.topic='All';
}
async function loadDecks(){try{const k=await idbDo('decks','readonly',s=>s.getAll());if(k?.length){DK.list=k;plug();if(!G&&!D)show()}}catch(e){DK.mem=1}}
const deckErr=m=>({zip:'That is not an Anki file. In Anki, choose File, then Export, and pick "Anki Deck Package (.apkg)".',deck:'There is no deck in that file. Export it again from Anki as .apkg.',db:'That deck could not be read. Export it again from Anki with "Support older Anki versions" switched on.',none:'No cards with a front and a back were found in that file.',QuotaExceededError:'There is not enough free space on this device for the deck.'}[m]||'That file could not be read. Export it again from Anki with "Support older Anki versions" switched on.');
async function shrink(b,name){ // pictures are made small enough for a phone
  const ext=name.split('.').pop().toLowerCase(),ty={svg:'image/svg+xml',png:'image/png',gif:'image/gif',webp:'image/webp',avif:'image/avif'}[ext]||'image/jpeg',B=new Blob([b],{type:ty});if(ty==='image/svg+xml'||b.length<9e4||ty==='image/gif')return B;
  try{const i=await createImageBitmap(B),k=Math.min(1,1100/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);i.close();const o=await new Promise(r=>c.toBlob(r,'image/jpeg',.8));return o&&o.size<B.size?o:B}catch(e){return B}
}
/* a .colpkg is a whole Anki collection, so ask which decks to bring in */
const pickDecks=T=>new Promise(y=>{const done=v=>{$('sheet').removeEventListener('close',off);DK.pick=null;y(v)},off=()=>done(null);DK.pick=()=>done(new Set([...document.querySelectorAll('[data-pk]')].filter(x=>x.checked).map(x=>T[+x.dataset.pk][0])));
  sheet(`<h2>Which decks?</h2><p>This file has ${T.length} decks. Choose the ones to practise here.</p>${T.map(([n,c],i)=>`<label class="line glass dkr" style="display:flex"><span><b>${escT(n)}</b><small>${c===1?'1 card':nf(c)+' cards'}</small></span><input class="sw" type="checkbox" switch data-pk="${i}" ${c>1||T.length<3?'checked':''}></label>`).join('')}<button class="go" data-dk="use">Add chosen decks</button><button class="soft" data-a="hide">Cancel</button>`);$('sheet').addEventListener('close',off)});
async function addDeck(file){
  if(DK.busy){toast('Another deck is still being added');return}DK.busy=1;DK.stop=0;const name=file.name.replace(/\.(apkg|colpkg|txt|csv|tsv)$/i,'').replace(/[_]+/g,' ').trim().slice(0,60)||'My deck',id='d'+hash(name),say=m=>{const e=$('dkS');if(e)e.textContent=m};
  const prog=m=>sheet(`<h2>Adding your deck</h2><p id="dkS" role="status">${m}</p><div class="trk"><u id="dkP" style="width:4%"></u></div><p class="mut">Keep the app open until this is done.</p><button class="soft" data-dk="stop">Stop</button>`);prog('Opening the file');
  try{const head=u8(await file.slice(0,2).arrayBuffer()),R=head[0]===0x50&&head[1]===0x4b?await readAnki(file,say):/\.(apkg|colpkg)$/i.test(file.name)||head[0]===0?(()=>{throw Error('zip')})():readText(await file.text());if(!R.cards.length)throw Error('none');
    const tops=[...R.cards.reduce((m,c)=>m.set(c.d,(m.get(c.d)||0)+1),new Map())].sort((a,b)=>b[1]-a[1]);
    if(tops.length>1){const ans=await pickDecks(tops);if(!ans)throw Error('stop');R.cards=R.cards.filter(c=>ans.has(c.d));if(!R.cards.length)throw Error('none');const un=x=>x.replace(/&#(\d+);/g,(m,c)=>String.fromCharCode(c)),us=new Set();for(const c of R.cards)for(const m of(c.f+c.b).matchAll(/data-m="([^"]*)"/g))us.add(un(m[1]));R.pics=R.pics.filter(x=>us.has(x));DK.stop=0;prog('Making questions')}
    for(const c of R.cards)delete c.d;sortCards(R.cards);
    if($('dkP'))$('dkP').style.width='30%';await makeQs(R.cards,say);if($('dkP'))$('dkP').style.width='45%';const d={id,name,at:Date.now(),cards:R.cards,off:0,pics:0};let kept=0;
    try{await idbDo('decks','readwrite',s=>s.put(d,id))}catch(e){if(e?.name==='QuotaExceededError')throw Error('QuotaExceededError');DK.mem=1}
    DK.list=[...DK.list.filter(x=>x.id!==id),d];plug();navigator.storage?.persist?.();DK.bg=0;{const b=document.querySelector('[data-dk=stop]');if(b&&R.pics.length>150&&!DK.mem){b.dataset.dk='bg';b.textContent='Start now, add pictures meanwhile'}}if(!G&&!D)show();
    if(!DK.mem)for(let i=0;i<R.pics.length&&!DK.stop;i+=6){const B=await Promise.all(R.pics.slice(i,i+6).map(async n=>{try{const b=await R.pic(n);return b&&[n,await shrink(b,n)]}catch(e){return null}}));
      try{await idbDo('media','readwrite',s=>{for(const x of B)if(x){s.put(x[1],id+'/'+x[0]);kept++}})}catch(e){DK.full=1;break}if(DK.bg)await nap();say(`Saving pictures: ${nf(Math.min(i+6,R.pics.length))} of ${nf(R.pics.length)}`);if($('dkP'))$('dkP').style.width=45+55*i/R.pics.length+'%'}
    d.pics=kept;const nq=d.cards.filter(c=>c.q).length;if(!DK.bg)S.topic='All';save();if(!DK.mem)await idbDo('decks','readwrite',s=>s.put(d,id)).catch(()=>{});
    if(DK.bg)toast(DK.full?'No space left for more pictures':`Pictures added to ${name}`);else sheet(`<h2>${escT(name)} is ready</h2><p><b>${nf(d.cards.length)} cards</b> and <b>${nf(nq)} questions</b> made from them.${kept?` ${kept===1?'1 picture':nf(kept)+' pictures'} saved.`:''}</p>${DK.full?'<p>This device ran out of space, so some pictures are missing.</p>':''}<p class="mut">${nq<d.cards.length?'Cards with long or list answers stay as flashcards only. ':''}${DK.mem?'This browser does not let the app keep files, so the deck stays only until you close it. ':''}Before a review, choose My import, Mixed or App only.</p><button class="go" data-dk="go">Start a round</button><button class="soft" data-a="hide">Done</button>`);if(!DK.bg){sound('win');buzz('badge')}
  }catch(e){const m=e?.message;if(m==='stop'){$('sheet').close();toast('Import stopped')}else sheet(`<h2>That didn't work</h2><p>${deckErr(m)}</p><button class="go" data-dk="pick">Choose another file</button><button class="soft" data-a="hide">Close</button>`)}
  DK.busy=0;DK.full=0;if(!G&&!D)show();
}
const mine1=()=>S.mine!==0;
function deckSheet(){sheet(`<h2>Your decks</h2><p>Add an Anki deck and practise it here. The app makes questions from your cards. Everything stays on this device.</p>${DK.list.map(d=>`<div class="glass dkr"><label class="line"><span><b>${escT(d.name)}</b><small>${nf(d.cards.length)} cards, ${nf(d.cards.filter(c=>c.q).length)} questions</small></span><input class="sw" type="checkbox" switch data-dk1="${d.id}" ${d.off?'':'checked'} aria-label="Use ${escT(d.name)}"></label><button class="soft" data-dkx="${d.id}">Remove</button></div>`).join('')}${DK.list.length?'<h3>Use in rounds and reviews</h3>'+srcSeg(QS,'questions'):''}<button class="go" data-dk="pick">Import a deck</button><p class="mut">Works with .apkg and .colpkg files, and with text files that have a front and a back. Sound clips are left out. Import only decks you are allowed to use.</p><button class="soft" data-a="hide">Close</button>`)}
document.body.insertAdjacentHTML('beforeend','<input type="file" id="dkF" hidden>');
$('dkF').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(f)addDeck(f)});
document.addEventListener('click',async e=>{const t=e.target.closest('[data-dk],[data-dkx],[data-dky],[data-nq]');if(!t)return;const d=t.dataset;
  if(d.dk==='open')deckSheet();else if(d.dk==='pick')$('dkF').click();else if(d.dk==='use'){if(document.querySelector('[data-pk]:checked'))DK.pick?.();else toast('Choose at least one deck')}else if(d.dk==='stop'){DK.stop=1;t.disabled=true}else if(d.dk==='bg'){DK.bg=1;$('sheet').close();toast('Your cards are ready')}else if(d.dk==='go'){$('sheet').close();play('mix')}
  else if(d.dkx){const x=DK.list.find(y=>y.id===d.dkx);sheet(`<h2>Remove ${escT(x.name)}?</h2><p>This deletes the deck and its pictures from this device. Your file is not touched.</p><button class="r0" style="color:#fff;min-height:56px" data-dky="${x.id}">Remove deck</button><button class="soft" data-dk="open">Keep it</button>`)}
  else if(d.dky){DK.list=DK.list.filter(y=>y.id!==d.dky);plug();save();if(!DK.mem)try{await idbDo('decks','readwrite',s=>s.delete(d.dky));await idbDo('media','readwrite',s=>s.delete(IDBKeyRange.bound(d.dky+'/',d.dky+'/\uffff')))}catch(x){}deckSheet();if(!G&&!D)show();toast('Deck removed')}
  else if(d.nq){S.noq=[...new Set([...(S.noq||[]),d.nq])];save();if(d.nq[0]==='k')keepCases();const i=QS.findIndex(q=>q.id===d.nq);if(i>=0)QS.splice(i,1);t.replaceWith(Object.assign(document.createElement('p'),{className:'mut',textContent:'You will not see this question again. The card stays.'}))}});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='mineS'){S.mine=t.checked?1:0;save()}else if(t.dataset.dk1){const x=DK.list.find(y=>y.id===t.dataset.dk1);x.off=t.checked?0:1;plug();save();if(!DK.mem)idbDo('decks','readwrite',s=>s.put(x,x.id)).catch(()=>{});if(!G&&!D)show()}});
/* pictures in cards are fetched from the device when a card shows them */
async function dpics(){for(const i of document.querySelectorAll('img[data-m]:not([src])')){const n=i.dataset.m;i.src='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';let b=null;if(!DK.mem)for(const d of DK.list){try{b=await idbDo('media','readonly',s=>s.get(d.id+'/'+n))}catch(e){}if(b)break}
  if(!b){i.replaceWith(Object.assign(document.createElement('span'),{className:'mut',textContent:DK.busy?'(picture still loading)':'(picture missing)'}));continue}const f=new FileReader();f.onload=()=>{i.src=f.result};f.readAsDataURL(b)}}
let dq=0;new MutationObserver(()=>{if(!dq){dq=1;queueMicrotask(()=>{dq=0;dpics()})}}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{const i=e.target.closest?.('.occ,img.dimg');if(!i||!G||i.closest('#sheet')||i.closest('#fc')&&!G.shown)return;e.stopPropagation();sheet(`<div class="dzoom">${i.outerHTML}</div><button class="soft" data-a="hide">Close</button>`)},true);
loadDecks();
