for(const[s,L]of Object.entries(BROS))for(const[n,lv,f,b,o,w]of L){const id='k'+s.slice(0,4)+n;CARDS.push({id,s,f,b,lv});if(o){const q={id,s,q:f,o,w:w||b,lv,k:1};QS.push(q)}}
// difficulty starts from the rating, then follows your own answers: a miss moves it up, three right in a row move it down
const LV=['Easy','Medium','Hard'],lvOf=q=>{if(q.lv===undefined)return q.id[0]==='H'?2:null;const x=S.q[q.id];return Math.max(0,Math.min(2,q.lv+(!x?0:!x.box?1:x.box>2?-1:0)))};
