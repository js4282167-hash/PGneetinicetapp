/* the photo studio both kinds of medal stand in: black room, one wide soft light in front, a bright one overhead and a thin strip each side. r is where a surface looks */
const G_STUDIO=`vec3 st(vec3 r){float a=atan(r.x,r.z+1e-4),w=abs(a),y=r.y;
float fl=smoothstep(1.2,.72,w)*smoothstep(-.95,.05,y)*smoothstep(.95,.35,y);float k=fl*(.62+.3*smoothstep(.2,.8,w)+.2*y);
float top=smoothstep(.4,.62,y)*smoothstep(.99,.8,y)*smoothstep(2.3,1.1,w)*1.5;
float side=smoothstep(.1,.03,abs(w-1.62))*smoothstep(-.75,-.35,y)*smoothstep(.8,.5,y)*2.1;
float low=smoothstep(-.55,-.8,y)*smoothstep(-1.,-.86,y)*.3;
return vec3(.055,.055,.066)+vec3(.95,.975,1.04)*k+vec3(1.,.99,.97)*(top+side)+vec3(.9,.95,1.05)*low;}
`;
/* 3D: three ray-marched programs. medal, mythic (energy core, orbiting rings and shards) and crate */
const G_ENV=`precision highp float;uniform vec2 R;uniform mat3 M;uniform sampler2D T;uniform vec4 Q;uniform vec3 A,B,C;uniform vec4 X;
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
vec3 env(vec3 r){float y=r.y*.5+.5;vec3 c=mix(vec3(.05,.04,.1),vec3(.5,.54,.7),smoothstep(.2,1.,y));
vec2 k=r.xy/max(.25,abs(r.z)+.35);float a=smoothstep(.34,.28,abs(k.x+.62))*smoothstep(.62,.5,abs(k.y-.45));float b=smoothstep(.1,.05,abs(k.x-.78))*smoothstep(1.,.8,abs(k.y-.1));float t=smoothstep(.16,.1,abs(k.y-1.05))*smoothstep(1.3,1.,abs(k.x));
c+=vec3(2.1,2.,1.85)*a+vec3(1.1,1.2,1.7)*b+vec3(1.3)*t;c+=vec3(.85,.8,.76)*smoothstep(.2,1.,r.z)*(.75+.5*r.y);c+=vec3(1.,.45,.7)*.3*smoothstep(.4,1.,-r.y);c*=1.-.45*smoothstep(.1,-.25,r.y)*smoothstep(-.7,-.25,r.y);return c;}
vec3 tm(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
${G_STUDIO}float plas(vec2 p,float t){vec2 q=p*3.;for(int i=0;i<4;i++){float k=float(i)+1.;q+=vec2(sin(q.y*1.3+t*.9+k),cos(q.x*1.5-t*.7+k*2.))*.55;}return pow(.5+.5*sin(q.x+q.y),3.);}
`;
const G_SHAPE=`float d2(vec2 p){float a=atan(p.x,p.y),r=length(p);if(Q.x>0.){float k=6.28318/Q.x;return cos(mod(a+k*.5,k)-k*.5)*r-.96*cos(k*.5)*1.04;}return (r-(.96+Q.z*cos(Q.y*a)))*(1.-Q.z*1.6);}
float tx(vec3 p){vec2 u=vec2(p.z>0.?p.x:-p.x,p.y)/1.5+.5;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return 0.;return texture2D(T,vec2(u.x*.5+(p.z>0.?0.:.5),1.-u.y)).r;}
float body(vec3 p){float d=d2(p.xy);float h=.13-.05*smoothstep(-.13,-.17,d)+.075*tx(p)*mix(.25,1.,step(0.,p.z))*smoothstep(-.14,-.2,d);vec2 w=vec2(d+.05,abs(p.z)-h);return min(max(w.x,w.y),0.)+length(max(w,0.))-.05;}
float stud(vec3 p){float N=Q.x>0.?Q.x:12.,k=6.28318/N,a=atan(p.x,p.y)+(Q.x>0.?k*.5:0.);a=mod(a+k*.5,k)-k*.5;float r=length(p.xy);return length(vec3(r*sin(a),r*cos(a)-(Q.x>0.?.86:.865),abs(p.z)-.17))-.052;}
`;
const G_MEDAL=G_ENV+G_SHAPE+`
float plate(vec3 p){float a=atan(p.x,p.y),r=length(p.xy);return max((r-(1.03+.17*abs(cos(a*8.))))*.62,abs(p.z)-.035)-.012;}
float K;
float f(vec3 p){p*=K;float d=body(p),e=d2(p.xy);d+=.012*smoothstep(.017,.006,abs(abs(p.z)-.062))*step(-.09,e);d+=.01*smoothstep(.014,.004,abs(e+.075))*step(.1,abs(p.z));float bd=length(vec2(e+.178,abs(p.z)-.15))-.02;d=min(d,bd);if(Q.w>.5)d=min(d,stud(p));if(Q.w>1.5)d=min(d,plate(p));return d/K;}
void main(){K=Q.w>1.5?1.17:1.;vec2 u=(gl_FragCoord.xy*2.-R)/R.y;vec3 o=M*vec3(0,0,5.2),v=M*normalize(vec3(u*.245,-1.));float t=3.8,m=9.,d;
for(int i=0;i<72;i++){d=f(o+v*t);m=min(m,d/t);if(d<.0008||t>6.6)break;t+=d*.8;}
float px=.49/R.y;float al=1.-smoothstep(0.,px*1.2,m);if(al<=0.){gl_FragColor=vec4(0);return;}
vec3 p=o+v*t;vec2 e=vec2(.004,0);vec3 n=normalize(vec3(f(p+e.xyy)-f(p-e.xyy),f(p+e.yxy)-f(p-e.yxy),f(p+e.yyx)-f(p-e.yyx)));p*=K;
vec3 N=n*M,V=vec3(0,0,1);float flat_=smoothstep(.8,.96,abs(n.z)),e2=d2(p.xy),ins=smoothstep(-.17,-.19,e2)*step(.4,abs(n.z)),bk=step(p.z,0.);
if(ins*bk>.5){n=vec3(0,0,-1);flat_=1.;}vec3 Nd=normalize(n+vec3(p.xy*.46,0.)*flat_)*M;N=mix(N,Nd,flat_);
float nv=max(dot(N,V),0.),fr=pow(1.-nv,4.);vec3 E=st(reflect(-V,N));float ic=tx(p),in_=ins*(1.-smoothstep(.12,.4,ic))*(1.-bk);
vec3 rb=.55+.45*cos(6.283*(nv*1.1+p.x*.35+p.y*.3+vec3(0.,.33,.67)));vec3 mt=mix(A,rb*1.15,X.y*.45),en=mix(B,rb,X.y*.6);
float ao=clamp(.2+f(p/K+n*.05)*10.+f(p/K+n*.12)*3.5,0.,1.);
// satin metal: takes its light only from the studio
float ch=smoothstep(.2,.5,abs(n.z))*smoothstep(.97,.8,abs(n.z));vec3 c=mt*(E*(1.38+ch*.9)+.018)+fr*.4*E+E*E*ch*.22;
// matte enamel: soft shading, darker along its walls, a faint sheen
float df=max(dot(N,normalize(vec3(-.35,.6,.75))),0.),wall=smoothstep(-.17,-.27,e2);vec3 ec=(en*1.12+.03)*(.42+.72*df)*(.6+.4*wall)*(.74+.72*E.g)+E*E*.09+fr*E*.4;c=mix(c,ec,in_);
// the back: dark satin plate with bright lettering
vec3 pl=mix(vec3(.62,.64,.68),mt,.4)*(E*.86+.03);pl=mix(pl,mix(vec3(1.),mt,.25)*(E*1.6+.13),smoothstep(.35,.65,ic));c=mix(c,pl*(.75+.25*wall),ins*bk);
c*=mix(.28,1.,mix(ao,1.,ins*bk));
if(Q.w>.5&&stud(p)<.012)c=en*(.25+.75*df)*(.6+E.g)+E*.35*(.4+fr)+vec3(1.1)*pow(max(dot(N,normalize(vec3(-.3,.6,.74))),0.),60.);
if(X.x>.5){float l=dot(c,vec3(.33));c=vec3(.2,.17,.27)*(.35+l*.9);}
c=pow(min(c/(1.+max(c-.75,0.)*.45),1.),vec3(.95));gl_FragColor=vec4(c*al,al);}`;
const G_MYTH=G_ENV+G_SHAPE+`
const float K=1.5;
float blades(vec3 p){float a=atan(p.x,p.y),r=length(p.xy);float w=abs(cos(a*4.));return max((r-(.98+.46*w*w*w*w*w*w))*.42,abs(p.z)-.05*smoothstep(1.5,.8,r)-.006);}
float rings(vec3 p){vec3 q=p;q.yz*=r2(1.15+.25*sin(X.z*.5));q.xy*=r2(X.z*.9);float g=.5+.5*sin(atan(q.x,q.y)*24.);float a=length(vec2(length(q.xy)-1.3,q.z))-.028-.012*step(.5,g);
q=p;q.xz*=r2(1.2+.2*cos(X.z*.4));q.xy*=r2(-X.z*.7);float b=max(abs(length(q.xy)-1.42)-.022,abs(q.z)-.05);return min(a,b);}
float shard(vec3 p){p.xy*=r2(X.z*.45);float k=6.28318/6.,a=atan(p.x,p.y);float s=mod(a+k*.5,k)-k*.5,r=length(p.xy);vec3 q=vec3(r*sin(s),r*cos(s)-1.24-.04*sin(X.z*2.),p.z-.22);return (abs(q.x)*1.5+abs(q.y)*.62+abs(q.z)*1.5-.11)*.5;}
float f(vec3 p){p*=K;return min(min(body(p),blades(p)),min(rings(p),shard(p)))/K;}
void main(){vec2 u=(gl_FragCoord.xy*2.-R)/R.y;vec3 o=M*vec3(0,0,5.2),v=M*normalize(vec3(u*.245,-1.));float t=3.7,m=9.,d,g=0.;
for(int i=0;i<80;i++){vec3 q=o+v*t;d=f(q);m=min(m,d/t);float h=min(rings(q*K),shard(q*K))/K;g+=.018/(1.+h*h*900.)*step(.0008,d);if(d<.0009||t>6.7)break;t+=min(d*.8,.12);}
float px=.49/R.y;float al=1.-smoothstep(0.,px*1.3,m);vec3 c=vec3(0);float pulse=.8+.2*sin(X.z*2.4);
if(al>0.){vec3 p=o+v*t;vec2 e=vec2(.004,0);vec3 n=normalize(vec3(f(p+e.xyy)-f(p-e.xyy),f(p+e.yxy)-f(p-e.yxy),f(p+e.yyx)-f(p-e.yyx)));p*=K;
vec3 N=n*M,V=vec3(0,0,1);vec3 r=reflect(-V,N);float nv=max(dot(N,V),0.),fr=pow(1.-nv,3.);vec3 E=env(r);
vec3 rb=.5+.5*cos(6.283*(nv*1.2+p.x*.4+p.y*.3+X.z*.08+vec3(0.,.2,.45)));float gt=tx(p);
float in_=smoothstep(-.17,-.19,d2(p.xy))*step(.4,abs(n.z));float P=plas(p.xy,X.z);
vec3 mt=mix(A,rb,.12);vec3 Es=st(reflect(-V,normalize(N+vec3(p.xy*.3,0.)*M*smoothstep(.8,.96,abs(n.z)))));c=mt*(Es*1.45+.03)+fr*C*.6;
vec3 core=B*(.16+1.5*P)+C*pow(P,4.)*1.3+E*.16+fr*C;core*=pulse;vec3 gl=mix(vec3(1.,.96,.86),C,.25)*(.55+E*.8);
c=mix(c,mix(core,gl,smoothstep(.12,.45,gt)),in_);
if(body(p)>.02){if(shard(p)<.012)c=mix(B,C,.5+.5*n.y)*(.9+E*.7)+fr*1.2;else if(rings(p)<.012)c=mix(A,C,.45)*(E*.9+.25)+B*.35*pulse;else{float q=length(p.xy);c=mix(c,B*1.6*pulse+E*.3,smoothstep(.12,.0,abs(abs(cos(atan(p.x,p.y)*4.))-1.)*6.)*.55);}}
if(body(p)<.02&&stud(p)<.02)c=C*1.4+E*.4;}
vec2 w=u*1.0;float hl=exp(-dot(w,w)*2.4)*.34*pulse;float ray=pow(.5+.5*cos(atan(w.x,w.y)*8.+X.z*.3),8.)*exp(-dot(w,w)*2.2)*.3;
vec3 G=B*(g*2.1+hl+ray)+C*g*.9;
if(X.x>.5){float l=dot(c,vec3(.33));c=vec3(.17,.1,.16)*(.3+l*.8);G*=.4;}
c=pow(tm(c*.95),vec3(.86));vec3 o_=min(c,1.)*al+G;float a_=clamp(max(al,max(G.r,max(G.g,G.b))),0.,1.);gl_FragColor=vec4(min(o_,vec3(a_)),a_);}`;
// crate. Q = open, charge, shape (0 armoured, 1 domed chest, 2 gift, 3 drum, 4 tech case), ornament (1 horns, 2 crown, 3 icicles). X = pattern, snow, time. A metal, B panel, C light, W second colour
const G_CRATE=G_ENV+`uniform vec3 W;
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float fr3(vec3 p,vec3 b,float e){p=abs(p)-b;vec3 q=abs(p+e)-e;return min(min(length(max(vec3(p.x,q.y,q.z),0.))+min(max(p.x,max(q.y,q.z)),0.),length(max(vec3(q.x,p.y,q.z),0.))+min(max(q.x,max(p.y,q.z)),0.)),length(max(vec3(q.x,q.y,p.z),0.))+min(max(q.x,max(q.y,p.z)),0.));}
vec3 ld(vec3 p){p-=vec3(0,.2,-.6);p.yz*=r2(Q.x*1.9);return p-vec3(0,.17,.6);}
void U(inout vec2 r,float d,float m){if(d<r.x)r=vec2(d,m);}
float cyl(vec3 p,float r,float h,float e){vec2 w=vec2(length(p.xz)-r,abs(p.y)-h)+e;return min(max(w.x,w.y),0.)+length(max(w,0.))-e;}
vec2 mp(vec3 p){vec3 q=p+vec3(0,.26,0),l=ld(p),c;vec2 r=vec2(9.,0.);float a,S=Q.z;
if(S<1.5){U(r,max(bx(q,vec3(.87,.43,.59),.04),-bx(q-vec3(0,.25,0),vec3(.76,.5,.48),.04)),1.);U(r,fr3(q,vec3(.905,.455,.625),.042)-.033,2.);
 c=abs(q);U(r,bx(c-vec3(.84,.39,.56),vec3(.15,.13,.14),.055),2.);U(r,length(c-vec3(.80,.38,.71))-.034,4.);U(r,length(c-vec3(.99,.38,.52))-.034,4.);U(r,bx(vec3(c.x-.47,q.y,c.z-.60),vec3(.055,.43,.025),.012),2.);
 vec3 h=vec3(c.x-.96,q.y-.02,q.z);U(r,length(vec2(length(h.yz*vec2(1.,.8))-.15,h.x-.02))-.032,2.);
 if(S<.5){U(r,bx(l,vec3(.87,.12,.59),.04),1.);U(r,fr3(l,vec3(.905,.145,.625),.042)-.033,2.);c=abs(l);U(r,bx(c-vec3(.84,.1,.56),vec3(.15,.1,.14),.05),2.);U(r,length(c-vec3(.78,.18,.5))-.034,4.);U(r,bx(vec3(c.x-.47,l.y,l.z),vec3(.055,.165,.655),.012),2.);U(r,bx(l-vec3(0,.16,0),vec3(.27,.045,.27),.03),2.);U(r,(abs(l.x)+abs(l.z)+abs(l.y-.2)*1.6-.19)*.52,3.);}
 else{vec2 w=vec2(length(vec2((l.y+.13)*1.12,l.z))-.59,abs(l.x)-.87);U(r,max(max(w.x,w.y),-(l.y+.13))*.9,1.);float rb=length(vec2((l.y+.13)*1.12,l.z))-.645,e=min(abs(abs(l.x)-.47)-.06,abs(abs(l.x)-.88)-.055);U(r,max(max(max(rb,e),-(l.y+.15)),-(rb+.12))*.9,2.);
  float an=atan(l.z,(l.y+.13)*1.12),k=.42;float am=mod(an+k*.5,k)-k*.5;vec2 pz=vec2(sin(am),cos(am))*length(vec2(l.z,(l.y+.13)*1.12));if(l.y>-.1)U(r,length(vec3(min(abs(abs(l.x)-.47),abs(abs(l.x)-.88)),pz.x,pz.y-.65))-.03,4.);U(r,bx(l+vec3(0,.11,0),vec3(.94,.035,.665),.02),2.);}}
else if(S<2.5){U(r,max(bx(q,vec3(.8,.45,.62),.05),-bx(q-vec3(0,.25,0),vec3(.72,.5,.54),.04)),1.);{float cv=-bx(q-vec3(0,.25,0),vec3(.72,.5,.54),.04);U(r,max(bx(q,vec3(.13,.46,.64),.02),cv),5.);U(r,max(bx(q,vec3(.82,.46,.13),.02),cv),5.);}U(r,bx(l,vec3(.88,.13,.7),.05),1.);U(r,bx(l,vec3(.135,.145,.72),.02),5.);U(r,bx(l,vec3(.9,.145,.135),.02),5.);
 c=l-vec3(0,.2,0);c.x=abs(c.x);U(r,length((c-vec3(0,.05,0))*vec3(1,1.1,1))-.115,5.);c-=vec3(.29,.15,0);c.xy*=r2(.42);U(r,(length(vec2(length(c.xy*vec2(.82,1.35))-.19,c.z*.55))-.055)*.6,5.);c=l-vec3(0,.17,.2);c.x=abs(c.x);c.xz*=r2(-.5);U(r,bx(c-vec3(.12,0.,.2),vec3(.075,.022,.24),.015),5.);U(r,fr3(l,vec3(.885,.13,.705),.01)-.012,2.);}
else if(S<3.5){U(r,max(cyl(q,.68,.47,.03),-cyl(q-vec3(0,.25,0),.58,.5,.02)),1.);for(int i=0;i<3;i++){float y=float(i)*.42-.42;U(r,length(vec2(length(q.xz)-.69,q.y-y))-.05,2.);}U(r,cyl(l+vec3(0,.06,0),.72,.075,.03),2.);U(r,cyl(l-vec3(0,.02,0),.56,.05,.03),1.);U(r,length(vec2(length(l.xz)-.56,l.y-.05))-.03,3.);float an=atan(q.x,q.z),k=.7854,am=mod(an+k*.5,k)-k*.5,R1=length(q.xz);U(r,length(vec3(R1*sin(am),abs(q.y)-.42,R1*cos(am)-.74))-.032,4.);c=l-vec3(0,.12,0);U(r,length(vec2(length(c.xy*vec2(1.,.8))-.17,c.z))-.035,2.);}
else{float ch=(abs(q.y)+abs(q.z)-.86)*.707;U(r,max(max(bx(q,vec3(.92,.43,.6),.03),ch),-bx(q-vec3(0,.25,0),vec3(.8,.5,.46),.04)),1.);float cl=(l.y+abs(l.z)-.56)*.707;U(r,max(bx(l,vec3(.92,.14,.6),.03),cl),1.);
 c=abs(q);U(r,max(max(bx(vec3(c.x-.9,q.y,q.z),vec3(.075,.47,.65),.03),ch-.045),-9.),2.);c=abs(l);U(r,max(bx(vec3(c.x-.9,l.y,l.z),vec3(.075,.18,.65),.03),cl-.045),2.);U(r,max(bx(vec3(c.x-.42,l.y,l.z),vec3(.03,.17,.63),.01),cl-.02),3.);c=abs(q);U(r,max(max(bx(vec3(c.x-.42,q.y,q.z),vec3(.03,.45,.63),.01),ch-.02),-bx(q-vec3(0,.25,0),vec3(.8,.5,.46),.04)),3.);U(r,max(bx(l+vec3(0,.1,0),vec3(.95,.045,.66),.02),-9.),2.);U(r,max(bx(l-vec3(0,.02,0),vec3(.3,.2,.4),.03),cl-.06),2.);}
if(S<1.5||S>2.5){float z=S>2.5&&S<3.5?.78:.7;c=l-vec3(0,-.15,z);a=max(abs(c.x)*.866+abs(c.y)*.5,abs(c.y));U(r,max(max(a-.215,-(a-.15)),abs(c.z)-.075)-.012,2.);U(r,max(a-.135,abs(c.z)-.05)-.02,3.);}
{float zf=S<1.5?.655:S<2.5?.64:S<3.5?.735:.6;vec3 b=q+vec3(0,.075,0);b.z-=zf;float br=length(b.xy);U(r,max(br-.262,abs(b.z)-.03)-.012,8.);U(r,length(vec2(br-.272,b.z-.035))-.027,2.);}
if(Q.x>.03){vec3 h=q+vec3(0,.06,0);vec2 k=h.xz*7.;vec2 ki=floor(k),kf=fract(k)-.5;float hh=hs(ki);h.y-=.08+.07*hh+.24*(1.-dot(h.xz,h.xz)*1.5);float R0=S>2.5&&S<3.5?.52:.7;U(r,max(max(abs(h.y)-.05-.03*hh,abs(p.x)-R0),abs(p.z)-min(.46,R0))*.55,7.);}
if(Q.w>.5&&Q.w<1.5){bool dr=S>2.5&&S<3.5;vec3 s=dr?vec3(abs(l.x)-.42,l.y-.02,abs(l.z)-.42):vec3(abs(l.x)-.88,l.y-.12,abs(l.z)-.56);float h=clamp(s.y/.5,0.,1.);s.x-=h*h*.26;U(r,(length(s-vec3(0,h*.5,0))-mix(.115,.004,h)-.005*sin(h*30.)*(1.-h))*.65,2.);}
if(Q.w>1.5&&Q.w<2.5){float x=clamp(floor(l.x/.3+.5),-2.,2.);vec3 s=S<1.5&&S>.5?vec3(l.x-x*.3,l.y-.4,l.z):vec3(l.x-x*.3,l.y-.16,l.z-.56);float H=.26-.045*abs(x);float h=clamp(s.y/H,0.,1.);U(r,(length(s*vec3(1,1,1.4)-vec3(0,h*H,0))-mix(.09,.012,h))*.6,2.);U(r,length(s-vec3(0,H+.03,0))-.042,3.);}
if(Q.w>2.5){float x=clamp(floor(l.x/.17+.5),-5.,5.);float H=.16+.2*hs(vec2(x,3.));vec3 s=vec3(l.x-x*.17,-(l.y+.12),l.z-.67);float h=clamp(s.y/H,0.,1.);U(r,(length(s-vec3(0,h*H,0))-mix(.05,.003,h))*.7,6.);}
return r;}
vec3 pat(vec3 p,vec3 n,vec2 s,out float g){float P=X.x;g=0.;vec3 c=B;
if(P<.5){float v=plas(s*.8,X.z*.2+3.);g=smoothstep(.6,.96,v);c=B*(.75+.5*ns(s*9.));}
else if(P<1.5){float b=floor(s.y*5.);float w=ns(vec2(s.x*3.+b*7.,s.y*46.));c=B*(.55+.65*w)*(.8+.35*hs(vec2(b,1.)));c*=.35+.65*smoothstep(0.,.08,abs(fract(s.y*5.)-.5)*-1.+.5);}
else if(P<2.5){float k=smoothstep(-.06,.06,sin((s.x+s.y)*10.));float w=smoothstep(.35,.75,ns(s*7.)*.6+ns(s*21.)*.4);c=mix(B,W,k)*(.55+.55*w);}
else if(P<3.5){float k=smoothstep(-.08,.08,sin((s.x*1.1+s.y)*9.));c=mix(B,W,k);}
else if(P<4.5){c=mix(B,W,smoothstep(-.015,.015,p.x+p.y*.35));g=smoothstep(.035,.0,abs(p.x+p.y*.35));}
else if(P<5.5){vec2 q=s*vec2(6.,7.);float o=floor(q.y);q.x+=mod(o,2.)*.5;vec2 f=vec2(fract(q.x)-.5,fract(q.y));float d=length(f-vec2(0.,1.));c=mix(W,B,smoothstep(.35,1.05,d))*(.4+.8*smoothstep(1.,.3,d));}
else if(P<6.5){vec2 q=s*6.;vec2 i=floor(q),f=abs(fract(q)-.5);float h=hs(i);float ln=h<.5?f.x:f.y;g=smoothstep(.07,.02,ln)*step(.35,hs(i+9.))+smoothstep(.17,.1,length(fract(q)-.5))*step(.75,h);g*=.6+.4*sin(X.z*3.+i.x+i.y*2.);c=B*(.8+.3*h);}
else if(P<7.5){vec2 q=s*vec2(3.6,6.);float o=floor(q.y);q.x+=mod(o,2.)*.5;vec2 f=abs(fract(q)-.5);c=mix(B,W,.35*hs(floor(q)))*(.6+.5*ns(s*24.));c*=.3+.7*smoothstep(.5,.43,max(f.x,f.y));}
else if(P<8.5){float a=ns(s*3.+ns(s*5.)*1.5);float e=abs(fract(a*5.)-.5);c=mix(B,W,a)*(.7+.5*ns(s*12.));g=smoothstep(.09,.0,e)*.45;}
else if(P<9.5){vec2 q=s*4.6;q.x+=mod(floor(q.y),2.)*.5;float d=length(fract(q)-.5);c=mix(W,B,smoothstep(.2,.24,d));}
else if(P<10.5){float a=ns(s*5.)*.6+ns(s*17.)*.4;c=mix(B,W,smoothstep(.38,.68,a))*(.5+.8*ns(s*40.));}
else if(P<11.5){float y=(p.y+.7)/1.05;c=y>.62?vec3(1.,.42,.06):y>.32?vec3(.92):vec3(.03,.42,.1);c*=.9+.12*ns(s*30.);}
else{vec2 q=vec2(s.x+s.y,s.x-s.y)*3.6;vec2 f=abs(fract(q)-.5);float e=max(f.x,f.y);c=mix(B,W,smoothstep(.44,.48,e))*(.8+.3*smoothstep(.0,.4,e));g=smoothstep(.12,.07,length(fract(q)-.5))*.6;}
return c;}
void main(){float pl=1.+.3*sin(X.z*2.6);vec2 u=(gl_FragCoord.xy*2.-R)/R.y;vec3 o=M*vec3(0,0,6.4),v=M*normalize(vec3(u*.3,-1.));float t=4.3,m=9.,g=0.;vec2 d;
for(int i=0;i<96;i++){vec3 q=o+v*t;d=mp(q);m=min(m,d.x/t);float w=length(q.xz*vec2(.8,1.1));g+=Q.x*.03*exp(-w*w*3.4)*smoothstep(-.1,.25,q.y)*exp(-max(q.y,0.)*.9);if(d.x<.0008||t>8.4)break;t+=min(d.x*.8,.16);}
float al=1.-smoothstep(0.,.6/R.y*1.2,m);vec3 c=vec3(0);
if(al>0.){vec3 p=o+v*t;vec2 e=vec2(.0022,-.0022);vec3 n=normalize(e.xyy*mp(p+e.xyy).x+e.yyx*mp(p+e.yyx).x+e.yxy*mp(p+e.yxy).x+e.xxx*mp(p+e.xxx).x);
float ao=clamp(.12+mp(p+n*.05).x*8.+mp(p+n*.14).x*3.2,0.,1.);vec2 s=abs(n.x)>.6?p.zy:abs(n.y)>.6?p.xz:p.xy;
// flat faces are bowed very slightly, so light rolls across them as it does on real plate
float ft=smoothstep(.86,.98,max(abs(n.x),max(abs(n.y),abs(n.z))));vec3 n1=normalize(n+(p-n*dot(p,n))*vec3(.3,.42,.3)*ft);
vec3 N=n1*M,V=vec3(0,0,1),L=normalize(vec3(-.42,.78,.5)),Lo=M*L;
float sh=1.,ts=.05;for(int i=0;i<9;i++){float h=mp(p+n*.015+Lo*ts).x;sh=min(sh,.12+h*7./ts*.5);ts+=clamp(h,.035,.16);}sh=mix(.42,1.,clamp(sh,0.,1.));
vec3 rf=reflect(-V,N);float nv=max(dot(N,V),0.),fr=pow(1.-nv,5.),df=max(dot(N,L),0.)*sh,sp=pow(max(dot(N,normalize(L+V)),0.),90.)*sh;vec3 E=st(rf);float ch=1.-ft;
if(d.y<1.5){float pg;vec3 pn=pat(p,n,s,pg);pn=mix(B*(.9+.2*dot(pn,vec3(.33))),pn,.62);
 c=pn*(.24+1.15*df+.2*max(N.y,0.)+.45*E.g)+E*(.045+.85*fr)+E*E*.05+sp*.5;c+=C*pg*(.16+Q.y*1.5)*pl;}
else if(d.y<2.5||(d.y>3.5&&d.y<4.5)){vec3 mt=d.y>3.5?mix(A,vec3(1.),.22):A;c=mt*(E*(1.32+ch*.75)*(1.-.5*Q.x)+.03+.16*df)+fr*E*.4+E*E*ch*.2+sp*mt*.8;}
else if(d.y<3.5){vec3 q=normalize(floor(n*3.2+.5)+n*.4)*M;vec3 G2=st(reflect(-V,normalize(q)));c=C*(.34+.5*pow(nv,2.)*pl+Q.y*.9)+G2*(.35+C*.4)+sp*1.6+pow(max(dot(refract(-V,N,.66),-L),0.),6.)*C*1.2;}
else if(d.y<5.5){float w=.5+.5*sin((s.x+s.y)*150.);c=W*(.14+.95*df+.25*max(N.y,0.))+mix(W,vec3(1.),.35)*E*(.2+.5*pow(1.-nv,2.))*(.8+.2*w);}
else if(d.y<6.5)c=mix(vec3(.55,.8,.95),C,.2)*(.25+.6*df)+E*.8+fr;
else if(d.y<7.5){c=vec3(1.,.66,.2)*(E*1.25+.22+.5*df)+sp+C*Q.x*.25;}
else{vec2 b=p.xy+vec2(0.,.335),uv=b/.5+.5,k=vec2(.006,0.);uv.y=1.-uv.y;
 float a0=texture2D(T,vec2(uv.x*.5,uv.y)).r,ax=texture2D(T,vec2((uv.x+k.x)*.5,uv.y)).r-texture2D(T,vec2((uv.x-k.x)*.5,uv.y)).r,ay=texture2D(T,vec2(uv.x*.5,uv.y-k.x)).r-texture2D(T,vec2(uv.x*.5,uv.y+k.x)).r;
 vec3 en=mix(B,C,.12)*.75;float ri=1.-smoothstep(.2,.262,length(b));c=en*(.2+.9*df+.4*E.g)*(.55+.45*ri)+E*(.06+fr);
 vec3 Nb=normalize(n1-vec3(ax,ay,0.)*.75)*M;vec3 Eb=st(reflect(-V,Nb));vec3 em=mix(A,C,.35)*(Eb*1.7+.34)+C*Q.y*.75*pl;c=mix(c*(1.-.45*smoothstep(.02,.3,a0)),em,smoothstep(.4,.6,a0));}
if(X.y>.5&&d.y!=3.&&d.y<7.){float w=smoothstep(.45,.75,n.y+.35*ns(p.xz*8.)-.1);c=mix(c,vec3(.92,.96,1.)*(.45+.65*df+.25*max(N.y,0.))+.04,w);}
c*=mix(.16,1.,ao);
// light from inside catches the rim, and leaks through the seam while the crate is charged
c+=C*Q.x*.42*exp(-abs(p.y-.2)*4.5)*(.4+.6*ao);c+=C*smoothstep(.05,.0,abs(p.y-.2))*Q.y*.8*(1.-Q.x);}
vec2 w=(u-vec2(0.,-.56))*vec2(1.,3.2);float fl=exp(-dot(w,w)*3.4)*(.24+Q.y*.32)*pl,dk=exp(-dot(w*vec2(1.05,1.25),w*vec2(1.05,1.25))*5.)*.62*(1.-al);
vec3 G=C*(g*1.15+exp(-dot(u,u)*2.4)*(.07+Q.y*.2)+fl*(1.-al)*(1.-dk));
float an=atan(u.x,u.y+.1);float ry=(pow(.5+.5*cos(an*9.+X.z*.4),9.)+.6*pow(.5+.5*cos(an*14.-X.z*.27),12.))*Q.x*exp(-dot(u,u)*1.5)*.42;G+=C*ry*(1.-al*.8);
c=pow(min(c/(1.+max(c-.72,0.)*.5),1.),vec3(.92));float a_=clamp(max(max(al,dk),max(G.r,max(G.g,G.b))),0.,1.);gl_FragColor=vec4(min(c*al+G,vec3(a_)),a_);}`;
let GL=null;
function initGL(){
  if(GL!==null)return GL;
  const c=document.createElement('canvas'),g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true,antialias:false});if(!g)return GL=false;
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);
  g.bindTexture(g.TEXTURE_2D,g.createTexture());for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();GL=null});
  return GL={c,g,P:{},U:null,lag:0,one:0};
}
// X.w = 1 takes four samples in each pixel. Used for stills, and for medals on phones that keep up
const ss4=s=>{const i=s.lastIndexOf('gl_FragColor=');s=s.slice(0,i)+s.slice(i).replace('gl_FragColor=','return ').replace(/;}\s*$/,';}');return s.replace('void main(){','vec4 px1(vec2 fc){').replace(/gl_FragCoord/g,'fc').replace(/gl_FragColor=vec4\(0\);return;/g,'return vec4(0);')+'\nvoid main(){vec2 c=gl_FragCoord.xy;gl_FragColor=X.w>.5?.25*(px1(c+vec2(.125,.375))+px1(c+vec2(-.375,.125))+px1(c+vec2(.375,-.125))+px1(c+vec2(-.125,-.375))):px1(c);}'};
function useP(n){ // compile a program the first time it is needed
  const{g,P}=GL;if(P[n]===undefined){const pr=g.createProgram();let ok=true;
    for(const[t,s]of[[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'],[g.FRAGMENT_SHADER,ss4({medal:G_MEDAL,myth:G_MYTH,crate:G_CRATE}[n])]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)){console.warn(n,g.getShaderInfoLog(h));ok=false}g.attachShader(pr,h)}
    g.bindAttribLocation(pr,0,'a');g.linkProgram(pr);ok=ok&&g.getProgramParameter(pr,g.LINK_STATUS);if(ok){const U={};for(const u of['R','M','T','Q','A','B','C','X','W'])U[u]=g.getUniformLocation(pr,u);P[n]={pr,U}}else P[n]=null}
  if(!P[n])return false;g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.useProgram(P[n].pr);GL.U=P[n].U;return true;
}
const texUp=c=>GL.g.texImage2D(GL.g.TEXTURE_2D,0,GL.g.RGBA,GL.g.RGBA,GL.g.UNSIGNED_BYTE,c);
function paint(px,yaw,pitch){const{c,g,U}=GL;if(c.width!==px||c.height!==px)c.width=c.height=px;g.viewport(0,0,px,px);g.uniform2f(U.R,px,px);
  const a=Math.cos(yaw),b=Math.sin(yaw),d=Math.cos(pitch),e=Math.sin(pitch);g.uniformMatrix3fv(U.M,false,[a,0,b, e*b,d,-e*a, -d*b,e,d*a]);g.drawArrays(g.TRIANGLES,0,3)}

// a still, drawn at twice the size and scaled down so the edges are smooth
/* set when one still picture took too long to paint: from then on one sample a pixel instead of four */
function still_(px,yaw,pitch){const t0=performance.now();paint(px,yaw,pitch);const c=document.createElement('canvas');c.width=c.height=px;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(GL.c,0,0,px,px);const u=c.toDataURL();if(performance.now()-t0>160&&++GL.lag>1)GL.one=1;return u}
