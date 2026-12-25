import {createRequire} from 'node:module'; import fs from 'node:fs'
const r=createRequire(process.cwd()+'/'); const satori=(await import(r.resolve('satori'))); const f=satori.default?.default||satori.default
const s=await f({type:'div',props:{style:{display:'flex',fontSize:40},children:'Hello'}},{width:300,height:100,fonts:[{name:'D',data:fs.readFileSync(fs.readFileSync('font.txt','utf8').trim())}]})
fs.writeFileSync('card.svg',s); process.exit(s.includes('<path')?0:1)
