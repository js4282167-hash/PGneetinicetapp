/* More kitten moves. Each breed also has a manner (how it carries every move) and moves of its own */
// e energy, ta how far the tail swings, o how open the eyes rest, sw how much it sways while sitting
const MAN={std:{e:1,ta:1,o:.92,sw:1},c_ging:{e:1.1,ta:1.25,o:1,sw:1.7},c_tux:{e:.92,ta:.6,o:.9,sw:.5},c_siam:{e:1.1,ta:1.3,o:1,sw:1.2},c_brit:{e:.82,ta:.6,o:.82,sw:.6},c_cali:{e:1.04,ta:1.2,o:.88,sw:1.3},c_fold:{e:.9,ta:.8,o:1.04,sw:.9},c_pers:{e:.78,ta:.7,o:.72,sw:.5},c_blue:{e:.88,ta:.75,o:.86,sw:.4},c_coon:{e:.84,ta:1.15,o:.9,sw:.8},c_beng:{e:1.2,ta:1.35,o:1,sw:1.4},c_sphy:{e:1.14,ta:1.1,o:1.02,sw:1.1},c_cosm:{e:.8,ta:1,o:.9,sw:1.8},c_gold:{e:1,ta:.9,o:.95,sw:1},c_red:{e:1.12,ta:1.2,o:.86,sw:.7}};
Object.assign(PR,{
 drum:G_(0,`<path d="M-24 -20V-2Q0 8 24 -2V-20Z" fill="#e0304e" ${OL}/><ellipse cy="-20" rx="24" ry="7" fill="#fff3e2" ${OL}/><path d="M-24 -14L-12 1L0 -13L12 1L24 -14" fill="none" stroke="#ffd23f" stroke-width="2"/>`)+G_(1,'<path d="M0 0L-9 -22" stroke="#8a5a36" stroke-width="4" stroke-linecap="round"/>')+G_(2,'<path d="M0 0L9 -22" stroke="#8a5a36" stroke-width="4" stroke-linecap="round"/>'),
 flw:G_(0,`<path d="M0 2V26" stroke="#3f9b4a" stroke-width="3" stroke-linecap="round"/><g fill="#ff8fb3" ${OL}><circle cy="-9" r="6"/><circle cx="8" cy="-3" r="6"/><circle cx="5" cy="6" r="6"/><circle cx="-5" cy="6" r="6"/><circle cx="-8" cy="-3" r="6"/></g><circle r="5" fill="#ffd23f"/>`),
 clk:G_(0,`<circle r="17" fill="#fff" ${OL}/><path d="M0 -13v3M0 10v3M-13 0h3M10 0h3" stroke="#2a1620" stroke-width="2"/>`)+G_(1,'<path d="M0 0V-10" stroke="#e0304e" stroke-width="3" stroke-linecap="round"/>'),
 card:G_(0,`<rect x="-9" y="-13" width="18" height="26" rx="3" fill="#e0203c" ${OL}/>`),
 spec:G_(0,'<g fill="#cfe8ff44" stroke="#2a1620" stroke-width="3"><circle cx="-18" r="13"/><circle cx="18" r="13"/><path d="M-5 -2q5 -4 10 0M-31 -2l-12 -4M31 -2l12 -4" fill="none"/></g>'),
 plane:G_(0,`<path d="M-20 -8L20 0L-14 12L-10 2Z" fill="#fff" ${OL}/><path d="M-10 2L20 0" stroke="#2a1620" stroke-width="2"/>`),
 bow:G_(0,`<path d="M0 0L-15 -9V9ZM0 0L15 -9V9Z" fill="#e0304e" ${OL}/><circle r="4.500" fill="#ff6b85" ${OL}/>`),
 board:`<g transform="translate(-58 -104)"><rect x="-26" y="-20" width="52" height="40" rx="4" fill="#1f5a45" stroke="#8a5a36" stroke-width="4"/><path d="M-17 -8h8l4 -7 6 16 5 -12 3 3h8M-17 10h20" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>`+G_(0,'<path d="M0 0L-26 -18" stroke="#8a5a36" stroke-width="3.500" stroke-linecap="round"/>'),
 hat:G_(0,`<path d="M-14 0V-24Q0 -29 14 -24V0Z" fill="#23232e" ${OL}/><path d="M-14 -7Q0 -3 14 -7V0H-14Z" fill="#b8324a"/><path d="M-24 0Q0 8 24 0" fill="none" stroke="#23232e" stroke-width="6" stroke-linecap="round"/>`),
 brsh:G_(0,`<path d="M-4 0V22" stroke="#c77dff" stroke-width="7" stroke-linecap="round"/><rect x="-11" y="-18" width="13" height="22" rx="6" fill="#c77dff" ${OL}/><path d="M-12 -14h-5M-12 -8h-5M-12 -2h-5" stroke="#2a1620" stroke-width="2.200" stroke-linecap="round"/>`),
 fan:G_(0,`<path d="M0 12L-22 -10Q0 -32 22 -10Z" fill="#ffb3d1" ${OL}/><path d="M0 12L-12 -18M0 12V-21M0 12L12 -18" stroke="#d2447c" stroke-width="2"/>`),
 mir:G_(0,`<path d="M0 14V32" stroke="#e5b53a" stroke-width="6" stroke-linecap="round"/><ellipse rx="14" ry="17" fill="#cdeaff" stroke="#e5b53a" stroke-width="4"/><path d="M-6 -6l6 -6M-5 3l11 -11" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>`),
 bar:G_(0,`<path d="M-44 0H44" stroke="#aab2c0" stroke-width="5"/><g fill="#33394a" ${OL}><rect x="-52" y="-16" width="10" height="32" rx="3"/><rect x="42" y="-16" width="10" height="32" rx="3"/></g>`),
 scarf:G_(0,`<path d="M-26 -4Q0 10 26 -4V6Q0 20 -26 6Z" fill="#e0304e" ${OL}/><path d="M12 8L18 32L6 33L4 10Z" fill="#e0304e" ${OL}/><path d="M7 18l9 -1M8 25l9 -1" stroke="#fff" stroke-width="2.500"/>`),
 lad:G_(0,`<circle r="8" fill="#f7a531" ${OL}/><g fill="#d9780f"><circle cx="-3" cy="-2" r="1.400"/><circle cx="3" cy="-3" r="1.400"/><circle cx="1" cy="3" r="1.400"/></g>`),
 pln:G_(0,`<circle r="9" fill="#ff8a5c" ${OL}/><ellipse rx="15" ry="4" fill="none" stroke="#ffe0a8" stroke-width="2.500" transform="rotate(-18)"/>`)+G_(1,`<circle r="6" fill="#58c7ff" ${OL}/>`)+G_(2,`<circle r="4.500" fill="#ffd23f" ${OL}/>`),
 pad:G_(0,`<rect x="-9" y="-7" width="18" height="14" rx="4" fill="#ffd23f" ${OL}/>`)+G_(1,`<rect x="-9" y="-7" width="18" height="14" rx="4" fill="#ffd23f" ${OL}/>`)+G_(2,'<path d="M4 -18L-8 3H0L-4 18L9 -4H1Z" fill="#fff36b" stroke="#ff2b45" stroke-width="2"/>'),
 rope:G_(0,'<path data-rope="1" d="M0 0" fill="none" stroke="#e0304e" stroke-width="3.500" stroke-linecap="round"/>')});
PR.coin=[0,1,2,3,4,5].map(i=>G_(i,`<circle r="8" fill="#ffd23f" ${OL}/><path d="M-3 -3h6M-3 0h6M0 0l3 4" stroke="#a8690a" stroke-width="1.800" fill="none"/>`)).join('');PR.trio=[['#ff5f8f'],['#58c7ff'],['#7bd66b']].map((c,i)=>G_(i,`<circle r="8.500" fill="${c}" ${OL}/>`)).join('');
const sway=(t,P,k=1)=>{P.hr=sn(t,.17,2.5*k);P.t=14+sn(t,.23,14)};
AN.push(
/* calm: what it does while you are busy */
['Sits quietly','c',9,'','',(t,u,P)=>{sway(t,P)}],
['Looks around','c',8,'','',(t,u,P)=>{const k=hump(u,.12,.2,.36,.44)-hump(u,.5,.6,.78,.88);P.px=5*k;P.hr=5*k;P.hx=3*k;P.t=8+sn(t,.25,12)}],
['Listens','c',7,'','',(t,u,P)=>{const k=hump(u,.2,.26,.45,.55),j=hump(u,.55,.6,.75,.85);P.er=18*k;P.el=-18*j;P.hr=6*k-4*j;P.t=sn(t,.2,10)}],
['Daydreams','c',9,'','',(t,u,P)=>{P.py=-3.5;P.px=sn(t,.09,3);P.hr=-5+sn(t,.12,3);P.o=.75;P.t=24+sn(t,.18,18)}],
['Rests its eyes','c',9,'','',(t,u,P)=>{const k=hump(u,.12,.32,.8,.95);P.o=.92-.86*k;P.hy=5*k+sn(t,.22,1.2);P.sy=1-.05*k+sn(t,.22,.012);P.t=-6+sn(t,.15,8)}],
['Sniffs the air','c',6,'','',(t,u,P)=>{const k=hump(u,.15,.3,.7,.85);P.hy=-5*k+k*sn(t,3,.9);P.hr=-7*k;P.o=.9-.35*k;P.t=12+sn(t,.3,10)}],
['Curls its tail','c',8,'','',(t,u,P)=>{const k=hump(u,.1,.3,.8,.95);P.t=10+30*k+sn(t,.3,8);P.tc=-1.6*k+sn(t,.6,.5);P.hr=3*k}],
/* scolding */
['Checks the time','s',4,'clk','',(t,u,P,q)=>{const k=hump(u,.06,.18,.88,.98);P.ax=-14-k*18;P.ay=-5-k*40;P.py=3*k;P.px=-3*k;P.hr=-7*k;P.br=9*k;P.m=2;P.er=8*k;q(0,-40,-52,k);q(1,-40,-52,k,t*180)}],
['Slow clap','s',4,'','',(t,u,P)=>{const k=ss(Math.abs(Math.sin(t*2.6)),.3,.95);P.ax=-3-k*20;P.bx=3+k*20;P.ay=P.by=-46;P.o=.55;P.br=6;P.m=2;P.hr=4}],
['Rolls its eyes','s',3.5,'','',(t,u,P)=>{const k=hump(u,.1,.2,.75,.85),a=ss(u,.15,.75)*TAU-Math.PI;P.px=5*Math.cos(a)*k;P.py=-Math.abs(Math.sin(a))*7*k;P.hr=6*Math.cos(a)*k;P.m=2;P.o=.85;P.t=sn(t,.8,18)}],
['Taps its paw','s',4,'','',(t,u,P)=>{const k=Math.max(0,Math.sin(t*13));P.bx=20;P.by=-6-k*9;P.br=12;P.m=2;P.px=-4;P.hr=-5;P.t=sn(t,1.1,22)}],
['Red card','s',3.6,'card','',(t,u,P,q)=>{const k=hump(u,.08,.22,.85,.96);P.bx=14+k*18;P.by=-5-k*104;P.br=16*k;P.m=k>.5?5:2;P.r=-3*k;q(0,P.bx+3,P.by-14,k,8)}],
['Peers over its glasses','s',4.2,'spec','',(t,u,P,q)=>{const k=ss(u,.25,.45);P.hr=0;P.hy=4*k;P.br=11*k;P.py=-3*k;P.m=2;P.o=.8;q(0,0,-94+P.hy+k*13,1)}],
['Shakes its fist','s',3,'mad','',(t,u,P,q)=>{const k=hump(u,.06,.16,.85,.96);P.bx=14+k*24+k*sn(t,5,6);P.by=-5-k*92+k*sn(t,5,5);P.br=20*k;P.m=k>.5?4:2;P.el=-20*k;P.er=20*k;q(0,-44,-126,k)}],
['Flops flat','s',4,'','',(t,u,P)=>{const k=hump(u,.1,.28,.85,1);P.sy=1-.42*k;P.sx=1+.2*k;P.hy=20*k;P.ax=-14-22*k;P.bx=14+22*k;P.es=k>.5?2:0;P.m=2;P.t=-24*k+k*sn(t,.6,6)}],
/* praise */
['Moonwalks','p',4,'','',(t,u,P)=>{P.x=26-52*u+0;P.r=4;P.ax=-14-sn(t,2.2,7);P.bx=14+sn(t,2.2,7);P.y=bnc(t,2.2,2);P.o=.7;P.hr=-5+sn(t,2.2,3);P.t=sn(t,1.1,22);P.x*=hump(u,0,.12,.86,1)}],
['Air guitar','p',3.6,'note','',(t,u,P,q)=>{P.ax=-34;P.ay=-56+sn(t,1.4,4);P.bx=8+sn(t,4.5,9);P.by=-28+sn(t,4.5,7);P.hr=sn(t,2.2,13);P.r=-7;P.es=1;P.m=1;P.y=bnc(t,2.2,3);rise(q,3,t,36,-90,14)}],
['Blows a kiss','p',3.4,'hrt','',(t,u,P,q)=>{const k=hump(u,.05,.2,.4,.55),j=ss(u,.36,.95);P.bx=14-k*8;P.by=-5-k*62;P.es=u>.2&&u<.6?1:0;P.m=k>.5?6:0;P.hr=-6*k;for(let i=0;i<5;i++)q(i,0,0,0);q(0,10+j*50,-74-Math.sin(j*2.6)*34,.5+j*.9,j*20,u>.36?1-ss(u,.8,.95):0)}],
['Victory lap','p',4,'dust','',(t,u,P,q)=>{const a=t*TAU*.55;P.x=Math.sin(a)*44;const d=Math.cos(a);P.sx=Math.abs(d)<.18?.18*(d<0?-1:1):d;P.y=bnc(t,4.4,9);P.r=8;P.m=1;P.es=1;P.t=52;P.ax=-14-sn(t,4.4,12);P.bx=14+sn(t,4.4,12);for(let i=0;i<4;i++){const j=(t*1.8+i/4)%1;q(i,P.x-Math.sign(d)*(26+j*20),-j*12,.7*(1-j))}}],
['Takes a bow','p',3.4,'','',(t,u,P)=>{const k=hump(u,.12,.32,.58,.78);P.hy=34*k;P.hr=10*k;P.sy=1-.12*k;P.bx=14-18*k;P.by=-5-36*k;P.ax=-14-24*k;P.ay=-5-20*k;P.es=k>.3?2:0;P.t=40*k;P.m=0}],
['Drum roll','p',3.6,'drum','',(t,u,P,q)=>{const a=Math.abs(Math.sin(t*17)),b=Math.abs(Math.cos(t*17));P.ax=-20;P.bx=20;P.ay=-34-a*9;P.by=-34-b*9;P.m=1;P.es=u>.75?1:0;P.y=bnc(t,4,2);P.hr=sn(t,1,5);q(0,0,2,1);q(1,-18,-34-a*9,1,150-a*10);q(2,18,-34-b*9,1,-150+b*10)}],
['Fireworks','p',3.6,'spk','',(t,u,P,q)=>{P.py=-4;P.hr=sn(t,.5,5);P.m=6;P.ax=-26;P.bx=26;P.ay=P.by=-60;P.y=bnc(t,1.6,3);const n=Math.floor(t/1.2),j=(t/1.2)%1,c=[-34,36,0][n%3];for(let i=0;i<6;i++){const a=i/6*TAU+n;q(i,c+Math.cos(a)*30*ss(j,.1,.6),-126+Math.sin(a)*22*ss(j,.1,.6)+j*j*12,.95*(1-ss(j,.6,1)))}}],
['Fist pump','p',2.8,'','',(t,u,P)=>{const k=Math.abs(Math.sin(t*4.6));P.bx=30;P.by=-52-k*54;P.es=1;P.m=1;P.y=-k*7;P.hr=-6;P.r=-3;P.t=sn(t,1.4,26)}],
['Brings you a flower','p',4,'flw','',(t,u,P,q)=>{const k=ss(u,.1,.35);P.bx=14+k*14;P.by=-5-k*48;P.es=u>.4?1:0;P.m=0;P.hr=-8*k+sn(t,.6,3);P.t=26+sn(t,.7,14);q(0,P.bx+4,P.by-24,k,sn(t,.8,6)+8)}],
['Jumps for joy','p',3,'','',(t,u,P)=>{const j=Math.abs(Math.sin(t*3.6));P.y=-j*40;P.sy=.9+.16*ss(j,0,.4);P.sx=1.07-.1*ss(j,0,.4);P.ax=-18-j*20;P.bx=18+j*20;P.ay=P.by=-14-j*66;P.es=1;P.m=1;P.t=34}],
/* just being a kitten */
['Sneezes','i',3,'dust','',(t,u,P,q)=>{const k=hump(u,.1,.42,.44,.5),j=hump(u,.46,.5,.56,.75);P.hr=-10*k+14*j;P.hy=-7*k+13*j;P.es=k>.4||j>.1?2:0;P.m=k>.5?4:j>.2?1:0;P.sy=1+.05*k-.09*j;for(let i=0;i<4;i++)q(i,14+i*7+ss(u,.48,.75)*22,-70+(i-1.5)*8,u>.48?.6*(1-ss(u,.55,.8)):0)}],
['Scratches its ear','i',3.6,'','',(t,u,P)=>{const k=hump(u,.08,.2,.85,.97);P.bx=14+k*24;P.by=-5-k*96+k*sn(t,6,7);P.hr=k*15;P.er=k*sn(t,6,10);P.es=k>.5?2:0;P.m=k>.5?3:0;P.r=k*3}],
['Shakes itself dry','i',2.8,'swt','',(t,u,P,q)=>{const k=hump(u,.1,.22,.7,.9);P.r=k*sn(t,6,6);P.hr=k*sn(t,6,14,.8);P.sx=1+k*.04;P.es=k>.3?2:0;P.t=k*sn(t,6,30,1.6);q(0,k*sn(t,3,54),-96-k*14,k*.7,40)}],
['Floats on a balloon','i',5,'bal','',(t,u,P,q)=>{const k=hump(u,.1,.35,.72,.95);P.y=-k*34+k*sn(t,.5,3);P.r=k*sn(t,.35,6);P.ax=-14;P.bx=14-k*8;P.by=-5-k*98;P.m=k>.4?6:0;P.py=k*4;P.t=-20*k+sn(t,.5,10);q(0,P.bx+P.y*0+k*sn(t,.35,3),-160+P.y+k*4+(1-k)*30,.62*Math.min(1,k*3),P.r)}],
['Out in the rain','i',4.6,'umb','',(t,u,P,q)=>{P.bx=16;P.by=-46;P.px=sn(t,.3,3);P.py=-2;P.m=2;P.t=-10;P.hr=sn(t,.4,3);q(0,16,-134+sn(t,.6,1.5),1.05,sn(t,.4,3));for(let i=1;i<7;i++){const j=(t*1.5+i*.37)%1,s=i%2?1:-1;q(i,s*(62+i*4),-140+j*132,.8,6,1-ss(j,.85,1))}}],
['Listens to your heart','i',4.5,'steth','',(t,u,P,q)=>{const k=hump(u,.08,.24,.88,1),b=Math.pow(Math.abs(Math.sin(t*3.4)),8);P.bx=14+k*24;P.by=-5-k*42;P.hr=8*k;P.es=k>.6?2:0;P.er=k*12;P.sy=1+b*.015;q(0,P.bx+7,P.by-2,.9+b*.25)}],
['Parachutes in','i',4,'chute','',(t,u,P,q)=>{const k=1-ss(u,0,.6);P.y=-k*58;P.r=k*sn(t,.6,12);P.ax=-14-k*10;P.bx=14+k*10;P.ay=P.by=-5-k*70;P.m=u<.6?6:1;P.pw=.62+.25*k;P.sy=1-.12*hump(u,.6,.64,.68,.8);q(0,P.r*.8,-166+P.y+ss(u,.6,.9)*60,1.05-ss(u,.62,.95)*.4,P.r,1-ss(u,.68,.9))}],
['Reads a textbook','i',6,'book','',(t,u,P,q)=>{P.ax=-26;P.bx=26;P.ay=P.by=-24;P.py=4;P.px=((t*.55)%1)*8-4;P.hy=4;P.hr=sn(t,.2,3);P.m=(t%3)>2.4?6:0;q(0,0,-28,1.05,sn(t,.2,1))}],
['Types an email','i',4.4,'lap','',(t,u,P)=>{P.ax=-15;P.bx=15;P.ay=-6-Math.max(0,sn(t,4,6));P.by=-6-Math.max(0,sn(t,4,6,2.4));P.py=3;P.hy=3;P.br=u>.7?8:0;P.m=u>.8?1:0;P.t=sn(t,.9,18)}],
['Headphones on','i',5,'phones','',(t,u,P,q)=>{P.hr=sn(t,1.1,9);P.y=bnc(t,2.2,2.5);P.es=2;P.m=0;P.t=sn(t,1.1,26);P.ax=-14;P.bx=14;q(0,sn(t,1.1,1.6),-94+P.y,1,P.hr)}],
['Sees a cucumber','i',4,'cuke','',(t,u,P,q)=>{const k=ss(u,.36,.42),j=Math.max(0,Math.sin(Math.min(1,Math.max(0,(u-.38)/.3))*Math.PI));P.px=u<.36?0:5;P.py=3;P.pw=.6-.35*k;P.y=-j*58;P.x=-k*20;P.sy=1+j*.12;P.t=k*62;P.el=-24*k;P.er=24*k;P.m=k>.5?4:0;P.o=1+.06*k;P.ax=-14-j*22;P.bx=14+j*22;P.ay=P.by=-5-j*60;q(0,44,-7,ss(u,.05,.16))}],
['Watches a bubble','i',4.6,'bub','',(t,u,P,q)=>{const x=sn(t,.3,30),y=-40-u*92,pop=u>.72;P.px=x/8;P.py=pop?-3:2-u*8;P.hr=x/6;P.bx=14+hump(u,.6,.7,.74,.85)*18;P.by=-5-hump(u,.6,.7,.74,.85)*100;P.m=pop?6:0;P.pw=.85;q(0,x+10,y,pop?1.5:1+sn(t,.8,.06),0,pop?1-ss(u,.72,.76):1)}],
['Juggles','i',4.2,'trio','',(t,u,P,q)=>{P.py=-4;P.px=sn(t,.9,4);P.hr=sn(t,.9,4);P.m=6;P.ax=-26;P.bx=26;P.ay=-38+sn(t,1.8,6);P.by=-38-sn(t,1.8,6);for(let i=0;i<3;i++){const j=(t*.9+i/3)%1,d=j<.5?1:-1,v=(j%.5)*2;q(i,d*(-28+56*v),-48-Math.sin(v*Math.PI)*78,1,t*200)}}],
['Skips rope','i',4,'rope','',(t,u,P,q)=>{const a=t*1.9*TAU,k=Math.max(0,Math.sin(a-.6));P.y=-k*17;P.ax=-32;P.bx=32;P.ay=P.by=-34;P.m=1;P.es=u>.7?1:0;P.t=20;q(0,0,0,1);q.rope=[a,P.y]}],
['Sips chai','i',4.6,'cup','',(t,u,P,q)=>{const k=hump(u,.12,.3,.7,.88);P.bx=22-k*12;P.by=-24-k*36;P.es=k>.6?2:0;P.m=k>.8?6:0;P.hr=-6*k;P.t=16+sn(t,.4,12);q(0,P.bx-2,P.by+2,.85,-24*k)}],
['Does a push-up','i',4,'swt','',(t,u,P,q)=>{const k=(1-Math.cos(t*4.2))/2;P.sy=.74+.12*k;P.sx=1.12;P.hy=16-10*k;P.ax=-30;P.bx=30;P.br=8;P.m=u>.7?1:5;P.t=30;P.r=sn(t,9,.4);q(0,40,-104+((t*.8)%1)*30,.8)}],
['Meditates','i',6,'spk','',(t,u,P,q)=>{const k=hump(u,.12,.35,.8,.96);P.y=-k*(18+sn(t,.35,3));P.es=2;P.ax=-14-k*18;P.bx=14+k*18;P.ay=P.by=-5-k*18;P.sy=1-.07*k;P.t=-14;P.m=0;for(let i=0;i<6;i++){const a=i/6*TAU+t*.7;q(i,Math.cos(a)*58,-74+Math.sin(a)*52,k*(.4+sn(t,.6,.12,i)))}}],
['Throws a paper plane','i',4,'plane','',(t,u,P,q)=>{const k=hump(u,.05,.2,.3,.42),j=ss(u,.28,1);P.bx=14+k*6+hump(u,.28,.32,.4,.55)*26;P.by=-5-k*70;P.px=6*j;P.py=-3;P.hr=6*j;P.m=j>.05?1:0;q(0,j?18+j*62:P.bx+4,j?-76-Math.sin(j*3)*42:P.by-8,.95-j*.3,-14+j*34,1-ss(u,.8,.97))}],
['Hiccups','i',3.4,'','',(t,u,P)=>{const k=Math.pow(Math.max(0,Math.sin(t*3.7)),14);P.y=-9*k;P.sy=1+.08*k;P.m=k>.2?6:0;P.o=1;P.pw=.5;P.px=sn(t,.3,3);P.er=10*k;P.el=-10*k}],
['Taps the glass','i',3.6,'','',(t,u,P)=>{const k=hump(u,.1,.25,.82,.95),j=Math.max(0,Math.sin(t*8.5));P.bx=14-k*4;P.by=-5-k*(56+j*9);P.hx=-2;P.pw=.8;P.hy=2;P.m=k>.6?6:0;P.t=24+sn(t,.8,14)}],
['Hides behind its tail','i',4.2,'','',(t,u,P)=>{const k=hump(u,.1,.3,.82,.96);P.t=20+48*k;P.tc=-3*k+sn(t,.8,.4);P.hr=9*k;P.o=1-.4*k;P.px=5*k;P.hy=5*k;P.m=0}],
/* moves only one breed has */
['Rolls its shoulders','i',3.6,'','',(t,u,P)=>{P.r=sn(t,.7,5);P.hr=-sn(t,.7,9);P.sy=1+sn(t,1.4,.02);P.o=.62;P.ax=-20-sn(t,.7,6);P.bx=20-sn(t,.7,6);P.t=sn(t,.7,22)},'std'],
['Guards the wall','i',5,'pat','',(t,u,P)=>{const k=hump(u,.1,.2,.42,.5)-hump(u,.55,.65,.85,.94);P.px=6*k;P.hr=8*k;P.hx=4*k;P.o=.68;P.br=6;P.t=-46+sn(t,.6,16)},'std'],
['Runs off with a fish','p',3.6,'fish','',(t,u,P,q)=>{const k=ss(u,.35,.85);P.m=0;P.px=u<.3?sn(t,1,5):5;P.x=u<.35?0:Math.sin(k*Math.PI)*46;P.y=u>.35&&u<.9?bnc(t,5,8):0;P.r=u>.35&&u<.9?9:0;P.t=48;q(0,P.x+4,-66+P.y,.8,P.r)},'std'],
['Forgets why it came','i',4.4,'','',(t,u,P)=>{const k=hump(u,.1,.2,.4,.5);P.px=sn(t,.5,5);P.py=-4*k;P.hr=16*k-12*hump(u,.5,.6,.78,.88);P.m=k>.4?6:3;P.pw=.85;P.bx=14+hump(u,.5,.6,.8,.9)*20;P.by=-5-hump(u,.5,.6,.8,.9)*92},'c_ging'],
['Catches a laddoo','p',3.4,'lad','',(t,u,P,q)=>{const j=ss(u,.08,.55);P.py=-5+8*j;P.hr=sn(t,.5,4)*(1-j);P.m=u<.55?4:(u<.88&&Math.sin(t*16)>0?1:0);P.es=u>.58?1:0;P.y=-10*hump(u,.42,.5,.56,.66);q(0,42-42*j,-76-Math.sin(j*2.5)*62,u<.56?1:0,t*200)},'c_ging'],
['Happy wobble','p',3.4,'','',(t,u,P)=>{P.r=sn(t,1.8,12);P.x=sn(t,1.8,8);P.hr=-sn(t,1.8,8);P.es=1;P.m=3;P.ax=-28;P.bx=28;P.ay=-30+sn(t,3.6,9);P.by=-30-sn(t,3.6,9);P.t=sn(t,3.6,40)},'c_ging'],
['Straightens its bow tie','i',3.8,'bow','',(t,u,P,q)=>{const k=hump(u,.08,.22,.8,.95);P.ax=-14+k*4;P.bx=14-k*4;P.ay=P.by=-5-k*48;P.hy=-3*k;P.o=.7;P.hr=k*sn(t,.9,4);q(0,0,-54,1,k*sn(t,1.8,9))},'c_tux'],
['Points at the board','s',4.4,'board','',(t,u,P,q)=>{const k=Math.max(0,Math.sin(t*7));P.ax=-32;P.ay=-62-k*7;P.br=9;P.m=2+(u>.5&&k>.5?4:0);P.px=sn(t,.4,5);P.hr=-5;q(0,P.ax,P.ay,.8,k*7)},'c_tux'],
['Tips its cap','p',3.4,'cap','',(t,u,P,q)=>{const k=hump(u,.15,.35,.6,.8);P.bx=14+k*16;P.by=-5-k*112;P.hr=-9*k;P.hy=4*k;P.es=k>.4?1:0;q(0,P.hr*.7+k*8,-124-k*14,1,-9-k*22)},'c_tux'],
['Opera solo','p',4.4,'note','',(t,u,P,q)=>{const k=hump(u,.08,.2,.86,.97);P.m=k>.4?4:0;P.es=2;P.hr=-8*k+sn(t,.5,4);P.hy=-4*k+k*sn(t,6,.8);P.bx=14+30*k;P.by=-5-62*k+sn(t,.5,5);P.ax=-6;P.ay=-5-40*k;P.sy=1+.05*k;rise(q,3,t,30,-104,20)},'c_siam'],
['Tells everyone','s',4,'','',(t,u,P)=>{const d=Math.sin(t*2.4)>0?1:-1;P.hr=d*12;P.hx=d*6;P.px=d*5;P.m=Math.sin(t*17)>0?4:6;P.br=10;P.bx=26;P.by=-60+sn(t,4,10);P.t=sn(t,1.8,34)},'c_siam'],
['Demands attention','i',3.6,'','',(t,u,P)=>{const k=Math.max(0,Math.sin(t*5));P.ax=-24;P.bx=24;P.ay=P.by=-64-k*18;P.m=4;P.o=1.04;P.y=-k*6;P.t=50},'c_siam'],
['Afternoon tea','i',5,'cup','',(t,u,P,q)=>{const k=hump(u,.15,.32,.62,.8);P.bx=22-k*11;P.by=-28-k*32;P.es=k>.5?2:0;P.hr=-3*k;P.o=.7;P.ax=-10;P.ay=-30;q(0,P.bx-2,P.by+2,.85,-18*k)},'c_brit'],
['Raises its hat','p',3.6,'hat','',(t,u,P,q)=>{const k=hump(u,.18,.36,.6,.8);P.bx=14+k*14;P.by=-5-k*118;P.hy=5*k;P.es=k>.4?2:0;q(0,k*12,-122-k*22,1,k*22)},'c_brit'],
['Polite disappointment','s',4,'','',(t,u,P)=>{const k=hump(u,.15,.35,.8,.95);P.o=.85-.7*k;P.hr=k*sn(t,.45,5);P.hy=4*k;P.sy=1-.04*k;P.m=2;P.t=-12},'c_brit'],
['Flips its hair','p',3.2,'spk','',(t,u,P,q)=>{const k=hump(u,.12,.3,.42,.6);P.hr=22*k-10*hump(u,.45,.55,.85,.96);P.bx=14+k*20;P.by=-5-k*100;P.es=2;P.m=0;P.t=36;for(let i=0;i<6;i++){const j=ss(u,.35+i*.03,.9);q(i,30+j*34*Math.cos(i),-122+j*30*Math.sin(i),.7*hump(j,0,.2,.5,1))}},'c_cali'],
['Inspects its claws','s',4,'','',(t,u,P)=>{const k=hump(u,.08,.22,.86,.97);P.bx=14+k*10;P.by=-5-k*56+k*sn(t,.6,3);P.py=3*k;P.px=2*k;P.o=1-.45*k;P.br=5*k;P.m=2;P.hr=6*k;P.t=sn(t,.7,26)},'c_cali'],
['Walks the runway','p',4,'','',(t,u,P)=>{const k=hump(u,.05,.2,.8,.98);P.x=k*sn(t,.45,30);P.r=sn(t,1.8,6);P.y=bnc(t,3.6,4);P.hr=-sn(t,1.8,7);P.o=.6;P.bx=24;P.by=-26;P.t=40+sn(t,.9,20)},'c_cali'],
['Buddha sit','i',5,'','',(t,u,P)=>{const k=hump(u,.08,.22,.9,1);P.sy=1-.09*k+sn(t,.3,.012);P.sx=1+.08*k;P.ax=-14+k*5;P.bx=14-k*5;P.ay=P.by=-5-k*22;P.r=k*sn(t,.25,3);P.es=u>.5&&u<.85?2:0},'c_fold'],
['Tiny clap','p',3,'','',(t,u,P)=>{const k=Math.abs(Math.sin(t*15));P.ax=-3-k*9;P.bx=3+k*9;P.ay=P.by=-42;P.es=1;P.m=1;P.hr=sn(t,1.2,7);P.sy=.96},'c_fold'],
['Rolls like a ball','i',3.8,'dust','',(t,u,P,q)=>{const k=ss(u,.12,.5)-ss(u,.54,.9);P.x=-20+k*46;P.x*=hump(u,.02,.12,.9,1);P.r=k*360;P.sy=.9;P.es=k>.05?2:0;P.ax=-10;P.bx=10;P.ay=P.by=-24;P.m=1;for(let i=0;i<4;i++){const j=(t*1.4+i/4)%1;q(i,P.x-24+i*12,-j*8,.5*(1-j)*hump(u,.1,.2,.85,.95))}},'c_fold'],
['Has its fur brushed','i',4.4,'brsh','',(t,u,P,q)=>{const j=(t*.8)%1;P.es=2;P.hr=-6+j*8;P.hy=-2;P.o=.5;P.t=20;q(0,46-j*4,-122+j*46,1,j*20)},'c_pers'],
['Fans itself','s',4,'fan','',(t,u,P,q)=>{P.bx=34;P.by=-58;P.o=.45;P.hr=-9+sn(t,.4,3);P.m=2;P.py=2;q(0,38,-76,1,sn(t,3,17))},'c_pers'],
['Admires the mirror','p',4.4,'mir','',(t,u,P,q)=>{P.ax=-32;P.ay=-46;P.px=-5;P.hr=-9+sn(t,.5,5);P.es=u>.55&&u<.8?1:0;P.o=.7;q(0,-40,-82,1,-8+sn(t,.5,2))},'c_pers'],
['Updates your file','s',4.6,'pen','',(t,u,P,q)=>{P.ax=-6;P.ay=-34;P.bx=22+sn(t,2.4,5);P.by=-40+sn(t,4.8,3);P.o=.62;P.py=u>.6?0:4;P.hr=u>.6?0:-5;P.br=6;q(1,0,-26,1,-4);q(0,P.bx+3,P.by-6,.9,24)},'c_blue'],
['Slips into the shadows','i',4.6,'','',(t,u,P)=>{const k=hump(u,.15,.38,.6,.82);P.al=1-.94*k;P.sx=1-.1*k;P.px=sn(t,.5,4);P.o=.7;P.t=sn(t,.5,26)},'c_blue'],
['Writes with its tail','i',4.6,'','',(t,u,P)=>{P.t=30+sn(t,1.1,28);P.tc=sn(t,2.2,2.4,1);P.es=2;P.hr=sn(t,1.1,-3);P.hy=-2},'c_blue'],
['Mighty roar','s',3.4,'','',(t,u,P)=>{const k=hump(u,.2,.32,.75,.92);P.m=k>.3?4:2;P.es=k>.4?2:0;P.hr=-9*k;P.sy=1+.13*k;P.sx=1+.09*k;P.x=k*sn(t,13,1.4);P.ax=-14-k*12;P.bx=14+k*12;P.t=40*k;P.br=(1-k)*14},'c_coon'],
['Shakes its mane','p',3.2,'spk','',(t,u,P,q)=>{const k=hump(u,.08,.2,.68,.86);P.hr=k*sn(t,3,15);P.hx=k*sn(t,3,5);P.es=2;P.m=0;P.sy=1+.03*k;for(let i=0;i<6;i++){const a=i/6*TAU;q(i,Math.cos(a)*(50+k*16),-92+Math.sin(a)*(40+k*12),.6*k*Math.abs(sn(t,1,1,i)))}},'c_coon'],
['Lifts the bar','p',4,'bar','',(t,u,P,q)=>{const k=hump(u,.2,.42,.72,.86),y=-26-k*108;P.ax=-26-k*4;P.bx=26+k*4;P.ay=P.by=y+3;P.br=k<.9?12*(1-k):0;P.m=k>.9?1:5;P.es=k>.95?1:0;P.x=(k>.1&&k<.95?sn(t,12,.8):0);P.sy=1-.08*hump(u,.12,.2,.24,.36);q(0,P.x,y,.92,k*sn(t,1.3,2))},'c_coon'],
['Stalks low','i',4,'','',(t,u,P)=>{const k=hump(u,.08,.2,.88,1);P.sy=1-.26*k;P.hy=14*k;P.x=k*(-26+52*u);P.r=k*sn(t,1.4,2.5);P.pw=.95;P.br=10*k;P.ax=-20+k*sn(t,1.4,8);P.bx=20+k*sn(t,1.4,8);P.t=-30+k*sn(t,3,14)},'c_beng'],
['Climbs the wall','i',4,'','',(t,u,P)=>{const k=hump(u,.08,.45,.6,.9);P.y=-k*48;P.ax=-20;P.bx=20;P.ay=-62-Math.max(0,sn(t,2,20));P.by=-62-Math.max(0,-sn(t,2,20));P.py=-4;P.m=k>.9?1:0;P.t=-40+sn(t,2,12);P.r=k*sn(t,2,3)},'c_beng'],
['Double swipe','s',2.8,'','',(t,u,P)=>{const a=hump(u,.15,.24,.3,.42),b=hump(u,.45,.54,.6,.74);P.ax=-14+a*46;P.ay=-5-a*62;P.bx=14-b*46;P.by=-5-b*62;P.r=a*7-b*7;P.br=20;P.m=5;P.el=-18;P.er=18;P.t=sn(t,2,44)},'c_beng'],
['Wants a scarf','i',4.4,'scarf','',(t,u,P,q)=>{const k=ss(u,.35,.5);P.x=(1-k)*sn(t,13,1.6);P.sx=.96+.04*k;P.m=k>.5?0:2;P.es=k>.8?1:0;P.ax=-14+(1-k)*8;P.bx=14-(1-k)*8;P.ay=P.by=-5-(1-k)*36;q(0,0,-60-(1-k)*70,Math.min(1,k*3))},'c_sphy'],
['Sunbathes','i',5,'shade','',(t,u,P,q)=>{const k=hump(u,.08,.2,.9,1);P.sy=1-.12*k;P.sx=1+.08*k;P.hr=-7*k;P.ax=-14-k*22;P.bx=14+k*22;P.m=k>.5?0:2;P.t=-20+sn(t,.3,10);q(0,-1.500*k,-94,1,P.hr)},'c_sphy'],
['Yoga pose','i',5,'','',(t,u,P)=>{const k=hump(u,.12,.35,.75,.95);P.r=16*k+k*sn(t,.6,1.4);P.ax=-14-k*34;P.ay=-5-k*56;P.bx=14+k*10;P.by=-5-k*114;P.es=k>.5?2:0;P.sy=1+.08*k;P.t=-30*k},'c_sphy'],
['Moves the planets','p',5,'pln','',(t,u,P,q)=>{P.ax=-30;P.bx=30;P.ay=-50+sn(t,.5,8);P.by=-50-sn(t,.5,8);P.px=sn(t,.4,4);P.py=-2;P.y=-6+sn(t,.35,3);for(let i=0;i<3;i++){const a=t*(1.1+i*.4)+i*2.1;q(i,Math.cos(a)*(64-i*8),-90+Math.sin(a)*24,.85+.25*Math.sin(a),t*20)}},'c_cosm'],
['Zero gravity','i',5.4,'spk','',(t,u,P,q)=>{const k=hump(u,.1,.35,.75,.95);P.y=-k*(40+sn(t,.3,5));P.r=k*sn(t,.2,26);P.ax=-14-k*18+sn(t,.4,4);P.bx=14+k*18+sn(t,.35,4);P.ay=-5-k*34;P.by=-5-k*26;P.m=k>.5?6:0;P.t=40*k+sn(t,.3,20);for(let i=0;i<6;i++)q(i,Math.cos(i*2.4)*72,-70+Math.sin(i*1.9)*62,k*(.3+.3*Math.abs(sn(t,.4,1,i))))},'c_cosm'],
['Reads your fate','s',4.4,'spk','',(t,u,P,q)=>{P.es=u<.55?2:0;P.pw=.3;P.ax=-22;P.bx=22;P.ay=P.by=-44;P.br=u>.55?12:0;P.m=2;P.hr=sn(t,.4,4);for(let i=0;i<6;i++){const a=i/6*TAU+t*1.6;q(i,Math.cos(a)*28,-40+Math.sin(a)*13,.55)}},'c_cosm'],
['Lucky wave','p',4,'coin','',(t,u,P,q)=>{P.bx=30;P.by=-88+sn(t,1.4,15);P.es=1;P.m=1;P.hr=sn(t,1.4,4);for(let i=0;i<6;i++){const j=(t*.5+i/6)%1;q(i,-46+i*18,-150+j*146,.6,0,hump(j,0,.1,.8,1));q.flip?.(i)}},'c_gold'],
['Counts its coins','i',4.4,'coin','',(t,u,P,q)=>{const n=Math.min(5,Math.floor(u*8));P.py=4;P.px=3;P.hr=6;P.bx=30;P.by=-14-n*4-Math.max(0,Math.sin(t*6))*18;P.m=0;P.pw=.8;for(let i=0;i<6;i++)q(i,38,-3-i*5,i<=n?.8:0)},'c_gold'],
['Golden spin','p',3,'spk','',(t,u,P,q)=>{const k=ss(u,.08,.85);P.sx=Math.cos(k*TAU*2);P.sx=Math.abs(P.sx)<.12?.12*Math.sign(P.sx||1):P.sx;P.es=1;P.m=1;P.y=-8*hump(u,.1,.3,.7,.9);for(let i=0;i<6;i++){const a=i/6*TAU-t*2;q(i,Math.cos(a)*56,-66+Math.sin(a)*52,.8*hump(u,.05,.2,.8,1))}},'c_gold'],
['Checks your vitals','i',4.4,'steth','',(t,u,P,q)=>{const k=hump(u,.08,.22,.88,1),b=Math.pow(Math.abs(Math.sin(t*3.8)),8);P.bx=14+k*26;P.by=-5-k*44;P.br=8;P.o=.8;P.px=4*k;P.er=b*9;P.el=-b*9;q(0,P.bx+7,P.by-2,.9+b*.35)},'c_red'],
['Charging, stand clear','s',4,'pad','',(t,u,P,q)=>{const k=hump(u,.08,.25,.86,1),z=hump(u,.5,.53,.56,.66);P.ax=-16-k*8;P.bx=16+k*8;P.ay=P.by=-5-k*48+z*20;P.br=16;P.m=z>.3?4:2;P.y=-z*14;P.pw=.3;P.x=u>.3&&u<.5?sn(t,14,1):0;q(0,P.ax,P.ay+P.y,k);q(1,P.bx,P.by+P.y,k);q(2,0,-28,z*1.7)},'c_red'],
['Siren stare','p',3.8,'','',(t,u,P)=>{const k=Math.sin(t*7);P.hr=k*7;P.px=k*5;P.el=-9*k;P.er=-9*k;P.m=1;P.o=1;P.pw=.4;P.t=sn(t,1.1,36);P.y=bnc(t,2.2,3)},'c_red'],
/* held and bed */
['Dangles','h',4,'','',(t,u,P)=>{P.lf=.9;P.y=-4;P.ax=-19;P.bx=19;P.ay=-14+sn(t,.7,3);P.by=-14-sn(t,.7,3);P.pw=.85;P.o=1.05;P.m=6;P.sy=1.06;P.sx=.96;P.t=-22+sn(t,.5,9);P.el=-6;P.er=6}],
['Climbs into bed','z',3.4,'','',(t,u,P)=>{const a=ss(u,.1,.6)*TAU,c=Math.cos(a),k=ss(u,.62,.95);P.sx=(Math.abs(c)<.16?.16*(c<0?-1:1):c)*(1+.1*k);P.y=u<.62?bnc(t,2.6,3):0;P.x=Math.sin(a)*7;P.sy=1-.26*k;P.hy=18*k;P.o=.8-.6*k;P.t=30-52*k;P.ax=-14+5*k;P.bx=14-5*k;P.m=u>.6&&u<.82?4:0;P.es=u>.6?2:0}],
['Fast asleep','z',5.2,'zzz','',(t,u,P,q)=>{const b=sn(t,.3,1);P.sy=.74+b*.022;P.sx=1.1-b*.008;P.hy=20+b*1.6;P.hr=9;P.es=2;P.t=-22;P.ax=-9;P.bx=9;P.er=(t%3.1)>2.8?9:0;for(let i=0;i<3;i++){const j=(t*.3+i/3)%1;q(i,30+j*22+Math.sin(j*5)*4,-96-j*40,.45+j*.7,Math.sin(j*4)*10,hump(j,0,.15,.6,1))}}],
['Wakes up','z',3.6,'','',(t,u,P)=>{const k=1-ss(u,.1,.4),j=hump(u,.32,.5,.66,.86);P.sy=1-.26*k+.14*j;P.sx=1+.1*k-.05*j;P.hy=20*k;P.hr=9*k-7*j;P.es=u<.72?2:0;P.m=j>.4?4:0;P.ax=-14-26*j;P.bx=14+26*j;P.ay=P.by=-5-98*j;P.o=.7+.25*ss(u,.75,.95);P.t=-20*k+34*j}]);
const dur=(p,i)=>AN[i][2]/(MAN[p.id]||MAN.std).e;
/* one frame. Moves melt into each other, the tail, ears and body follow through a little late, and blinks come when they like */
const follow_=(o,k,to,s,c,dt)=>{const v=o[k+'v']||0,x=o[k]??to;const n=v+((to-x)*s-v*c)*dt;o[k+'v']=n;return o[k]=x+n*dt};
function kdraw(p,i,t,g){const a=AN[i],m=MAN[p.id]||MAN.std,off=still.matches,now=performance.now(),dt=Math.min(.04,Math.max(0,(now-(p.dn||now))/1e3)),T=off?a[2]/2:Math.min(a[2],t*m.e),u=T/a[2],P={...POSE};p.dn=now;
  P.o=m.o;P.t=Math.sin(T*1.7)*9;P.sy=1+Math.sin(T*2.2)*.012;if(a[1]==='c')P.x=sn(T,.11,1.2*m.sw);
  const q=(k,x,y,s,r=0,o=1)=>{const e=p.q?.[k];if(e){e.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${Math.max(0,s).toFixed(3)})`);e.setAttribute('opacity',Math.max(0,Math.min(1,o)).toFixed(2))}};
  a[5](T,u,P,q);if(q.rope){const[A,y]=q.rope,c=Math.cos(A);p.fr.querySelector('[data-rope]')?.setAttribute('d',`M-34 -34C-58 ${(-48+c*-92).toFixed(1)} 58 ${(-48+c*-92).toFixed(1)} 34 -34`)}
  P.t*=m.ta;
  if(!off){
    if(p.fr)p.fr.setAttribute('opacity',Math.max(0,Math.min(1,T/.22,(a[2]-T)/.22+.02)).toFixed(2));
    const F=p.F,w=F?ss(now-p.ft,0,420):1;if(w<1)for(const k in POSE){if(k==='es'||k==='m'||k==='ah'){if(w<.4)P[k]=F[k]}else P[k]=F[k]+(P[k]-F[k])*w}
    if(P.es===0&&P.o>.3){if(!p.nb||now>p.nb+260)p.nb=now+(Math.random()<.18?90:1500+Math.random()*4200);const b=now-p.nb;if(b>0&&b<190)P.o*=Math.max(.06,Math.abs(b-85)/95)}
    if(!p.ne||now>p.ne+400){p.ne=now+2600+Math.random()*6e3;p.es_=Math.random()<.5?'el':'er'}{const b=(now-p.ne)/300;if(b>0&&b<1)P[p.es_]+=Math.sin(b*Math.PI*2)*11}
    if(g?.held){g.vx=(g.vx||0)*Math.exp(-dt*7);const s=follow_(p,'w',Math.max(-26,Math.min(26,g.vx)),70,7,dt);P.r+=s;P.hr-=s*.35;P.t-=s*1.3;P.x-=s*.5}
    if(g?.gx!=null){P.px=g.gx*6;P.py=g.gy*5;P.hr+=g.gx*6;P.hx+=g.gx*3}
    if(dt){const L=p.L||P,vr=(P.hr+P.r-L.hr-L.r)/dt,vy=(P.y+P.hy-L.y-L.hy)/dt,Y=x=>Math.max(-1,Math.min(1,x));p.L={...P};
      P.t=follow_(p,'t',P.t,260,20,dt);const e=follow_(p,'e1',Y(vr/420)*-13,210,17,dt),f=follow_(p,'j',Y(vy/420)*11,210,15,dt);P.el+=e-f;P.er+=e+f;
      const s=follow_(p,'k',Math.min(.07,Math.abs(P.y-L.y)/dt*.00035),260,17,dt);P.sy*=1+s;P.sx*=1-s*.7}else p.L={...P}
  }else if(g?.gx!=null){P.px=g.gx*6;P.py=g.gy*5}
  pose(p,P)}
function kprops(p,i){p.q={};if(p.fr){p.fr.innerHTML=AN[i][3]?AN[i][3].split(',').map(k=>PR[k]).join(''):'';p.fr.querySelectorAll('[data-q]').forEach(e=>p.q[e.dataset.q]??=e)}
  if(p.L){p.F={...p.L,r:((p.L.r+180)%360+360)%360-180};p.ft=performance.now()}}
/* a small player that any part of the app can use */
function puppet(el,id,cls){el.innerHTML=catSvg(id,cls);const p=parts(el.firstElementChild);p.id=id;const o={p,id,i:-1,t0:0,raf:0,end:null,play(i,end){o.i=i;o.t0=performance.now();o.end=end;kprops(p,i);kdraw(p,i,0,o);cancelAnimationFrame(o.raf);const D_=dur(p,i);if(still.matches){clearTimeout(o.st);o.st=setTimeout(()=>o.end?.(),D_*1e3);return}
  let l=0;const gap=AN[i][1]==='c'?30:0,f=n=>{if(!el.isConnected||o.dead)return;const t=Math.max(0,(n-o.t0)/1e3);if(n-l>gap){l=n;kdraw(p,o.i,Math.min(t,D_),o)}if(t>=D_){const e=o.end;o.end=null;e?.();return}o.raf=requestAnimationFrame(f)};o.raf=requestAnimationFrame(f)},stop(){o.dead=1;cancelAnimationFrame(o.raf);clearTimeout(o.st)}};return o}
