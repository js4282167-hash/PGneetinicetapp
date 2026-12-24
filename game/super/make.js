// Checks every question file in this folder and writes ../../www/super.json (what the apps download) and ../super-data.js (the copy built in).
// Run by build.sh. Stops with a list if anything is wrong. See README.md here for the file format.
const fs=require('fs'),path=require('path'),D=__dirname+'/',rd=f=>fs.existsSync(D+f)?fs.readFileSync(D+f,'utf8').split('\n').filter(x=>x.trim()&&x[0]!=='#').map(x=>x.split('|').map(y=>y.trim())):[];
const G=f=>fs.readFileSync(D+'../'+f,'utf8'),{SRC,FIG}=new Function(['cards','mcq','mcq2','hard','src','src2','fig'].map(f=>G(f+'.js')).join('\n')+';return{SRC,FIG}')();
const SUBJ=['Anaesthesia','Anatomy','Biochemistry','Dermatology','ENT','Forensic Medicine','Medicine','Microbiology','OBG','Ophthalmology','Orthopaedics','PSM','Pathology','Pediatrics','Pharmacology','Physiology','Psychiatry','Radiology','Surgery'];
const src={};for(const r of Object.values(SRC))src[r[0]]=[r[0],r[1],r[3]||'StatPearls',r[2]];for(const[p,t,j,y]of rd('sources.txt'))src[p]=[p,t,j,y];
const pics={};for(const[k,f]of Object.entries(FIG))pics[k]=[k,f[1],f[2],f[3],f[4],f[5],f[6],f[7],f[0]];for(const[k,c,a,j,y,pmc,lic,w,h]of rd('pictures.txt'))pics[k]=[k,a,j,y,pmc,lic,+w,+h,c];
const gone=new Set(rd('retired.txt').map(x=>x[0])),bad=[],q=[],seen=new Map(),ids=new Set();
for(const f of fs.readdirSync(D).filter(f=>/^(img-)?\d{4}-\d\d-\w+\.txt$/.test(f)).sort()){
  const img=f.startsWith('img-'),tag=(img?'i':'s')+f.replace(/^img-|\.txt$|-/g,'');
  fs.readFileSync(D+f,'utf8').split('\n').forEach((line,n)=>{ // the ID is the file and the line number, so lines are only ever added at the end
    if(!line.trim()||line[0]==='#')return;const p=line.split('|').map(x=>x.trim()),pic=img?p.shift():'',id=tag+'.'+(n+1),no=m=>bad.push(`${f}:${n+1} ${m}`);
    if(p.length!==8)return no('needs '+(img?9:8)+' fields, has '+(p.length+(img?1:0)));const[s,t,a,b,c,d,w,pm]=p,o=[a,b,c,d];
    if(!SUBJ.includes(s))no('unknown subject '+s);if(o.some(x=>!x)||new Set(o.map(x=>x.toLowerCase())).size!==4)no('needs four different options');if(t.length<30||w.length<20)no('question or explanation is too short');
    if(/[<>]/.test(line)&&/<\/?\w/.test(line))no('no HTML');if(img&&!pics[pic])no('unknown picture '+pic);if(img&&pics[pic]&&!fs.existsSync(D+`../../www/fig/${pic}.jpg`))no('no file www/fig/'+pic+'.jpg');
    const S=img&&!pm?0:src[pm]||0;if(!S)no('unknown source '+pm+', add it to sources.txt');const k=t.toLowerCase().replace(/\W+/g,' ')+pic;if(seen.has(k))no('same question as '+seen.get(k));seen.set(k,id);
    if(ids.has(id))no('same ID twice');ids.add(id);if(!gone.has(id))q.push([id,s,t,o,w,img&&SRC[pic]?src[SRC[pic][0]]:S,...(img?[pics[pic]]:[])]);
  })}
for(const g of gone)if(!ids.has(g))bad.push('retired.txt: no question '+g);
const news=[];fs.readFileSync(D+'news.txt','utf8').split('\n').forEach((l,n)=>{if(!l.trim()||l[0]==='#')return;const p=l.split('|').map(x=>x.trim()),no=m=>bad.push(`news.txt:${n+1} ${m}`);if(p.length!==8)return no('needs 8 fields, has '+p.length);if(!/^\d{4}-\d\d-\d\d$/.test(p[0])||p[0]>new Date(Date.now()+864e5).toISOString().slice(0,10))no('bad date');if(!SUBJ.includes(p[1]))no('unknown subject '+p[1]);if([2,4,5,6].some(i=>p[i].length<3))no('empty field');if(!/^https:\/\/[\w.-]+\/\S+$/.test(p[7]))no('needs an https link');news.push([n+1,...p])});
if(bad.length){console.error(bad.join('\n'));process.exit(1)}
const log=rd('updates.txt').map(([d,t])=>[d,t]).slice(-8),out=JSON.stringify({v:q.length+'-'+(log.at(-1)?.[0]||'')+'-n'+String(news.length).padStart(4,'0'),log,news,q});
fs.writeFileSync(D+'../../www/super.json',out);fs.writeFileSync(D+'../super-data.js','const SUPER0='+out.replace(/</g,'\\u003c')+';\n');
const n={};q.forEach(x=>{n[x[1]]=(n[x[1]]||0)+1});console.log('super test:',q.length,'questions,',q.filter(x=>x[6]).length,'with pictures',process.argv[2]?JSON.stringify(n):'');
