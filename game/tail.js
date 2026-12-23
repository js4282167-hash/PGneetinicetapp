{const n=won.length;award();if(won.length>1)won=won.slice(-1);save()} // progress from before badges existed: celebrate only the top one
connect();dress();
const hot=window.claude?.hot;
const start=d=>{if(d?.q)$('find').value=d.q;roll();show();if(d?.G?.steps?.every(([k,i])=>!i||(k==='q'?QM:CM).has(i))){G=d.G;again=d.again||[];if(G.end&&d.at)G.end+=Date.now()-d.at;draw()}boot(!!d,()=>{setTimeout(ceremony,300);idStart()});if(NAT)$('where').textContent='on this phone'};
hot?.snapshot?.(()=>({G,again,q:$('find').value,at:Date.now()}));
if(hot?.ready)hot.ready(start);else start(hot?.data);
}
</script>
</body></html>
