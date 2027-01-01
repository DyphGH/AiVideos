// Hit0Ms · biblioteca de comidas (jan. 2027). Uma comida = uma linha de dados: F({n,w,s,sz,p:[...padrões],in:{...},t:[...topos]}).
// formas (s): ball cyl cube flan egg heart star dome puck log pear flower · padrões: ver PAT · topos: ver TOP
import * as THREE from 'three';
const HI=new Set(['drip','swirl','stripes','zig','face','stitch','pips','hoop','hearts','stars']);const PI=Math.PI,C=x=>new THREE.Color(x),TMP=new THREE.Color();
export function makeFood(k,frac){const {obj,mix,fbm,vn,crack,sst,cl,pores,phys,vc,rnd,at}=k;
const SH={ball:{m:2,e:2,flat:0.78},egg:{m:2,e:2,flat:0.9,tp:0.24},cyl:{m:2,e:9,flat:1},puck:{m:2,e:5,flat:1},flan:{m:2,e:9,flat:1,tp:0.26},cube:{m:8,e:8,flat:1},log:{m:7,e:3,flat:0.85},dome:{m:2,e:2.6,flat:0.32},heart:{m:2,e:2.2,flat:0.93,h:1},star:{m:2,e:2.4,flat:0.86,st:1},can:{m:2,e:14,flat:1},brick:{m:12,e:12,flat:1},flower:{m:2,e:3,flat:0.8,lo:8},pear:{m:2,e:2,flat:0.86,tp:0.5},pillow:{m:5,e:2.4,flat:0.8}};
const fr=x=>x-Math.floor(x),hs=(i,s=1)=>fr(Math.sin(i*127.1*s+s*311.7)*43758.5453);
// pontos espalhados por igual na superfície
function pts(S,n,seed=1,ymin=-0.9){const a=[];for(let i=0;i<n;i++){const y=1-2*(i+0.5)/n,r=Math.sqrt(1-y*y),t=i*2.39996+seed;const d=[Math.cos(t)*r+(hs(i,seed)-.5)*0.10,y+(hs(i,seed+3)-.5)*0.10,Math.sin(t)*r+(hs(i,seed+5)-.5)*0.10];const l=Math.hypot(...d);const q=S(d[0]/l,d[1]/l,d[2]/l);if(q[1]>=ymin)a.push({q,n:new THREE.Vector3(d[0]/l,d[1]/l,d[2]/l),i,h:hs(i,seed+9),g:hs(i,seed+13)*PI});}return a;}
const near=(P,p)=>{let b=null,d=1e9;for(const o of P){const x=p[0]-o.q[0],y=p[1]-o.q[1],z=p[2]-o.q[2],e=x*x+y*y+z*z;if(e<d){d=e;b=o;}}return [b,Math.sqrt(d)];};
const uvOn=(o,p)=>{const u=new THREE.Vector3(0,1,0);if(Math.abs(o.n.y)>0.8)u.set(0,0,-1);const r=new THREE.Vector3().crossVectors(u,o.n).normalize(),w=new THREE.Vector3().crossVectors(o.n,r);const d=new THREE.Vector3(p[0]-o.q[0],p[1]-o.q[1],p[2]-o.q[2]);return [d.dot(r),d.dot(w)];};
// cada padrão devolve (n,p,θ) → [alfa, cor, relevo]. p = posição na superfície (raio ~1)
const PAT={
 plain:(S,a,b,f=3)=>(n,p)=>[1,mix(a,b??a,0.5+0.9*fbm(p[0]*f+1,p[1]*f,p[2]*f+4,4)),0],
 bake:(S,a,b,f=5)=>(n,p)=>{const t=0.5+0.6*fbm(p[0]*f,p[1]*f,p[2]*f,4)+0.35*p[1];return [1,mix(a,b,t),0.008*fbm(p[0]*9,p[1]*9,p[2]*9,3)];},
 toast:(S,c,y=0.1,w=0.5,al=0.9)=>(n,p)=>[al*sst(y,y+w,p[1]+0.16*fbm(p[0]*4,p[1]*4,p[2]*4,3)),C(c),0],
 drip:(S,c,lv=0.1,amp=0.5,nn=9,c2)=>(n,p,t)=>{const a=0.5+0.5*Math.sin(t*nn+1.3*Math.sin(t*3+1)),L=lv-amp*a*a*(0.55+0.45*Math.sin(t*2.3+2));const m=sst(L-0.035,L+0.035,p[1]);const e=sst(0.16,0,p[1]-L)*m;return [m,c2?mix(c,c2,0.5+0.8*fbm(p[0]*4,p[1]*4,p[2]*4,3)):C(c),0.028*m+0.018*e];},
 dots:(S,cs,N=40,r=0.11,h=0,ymin=-0.9)=>{const P=pts(S,N,2,ymin);return (n,p)=>{const [o,d]=near(P,p);const R=r*(0.75+0.5*o.h);return [sst(R,R*0.86,d),C(cs[o.i%cs.length]),h*Math.sqrt(Math.max(0,1-(d/R)**2))];};},
 rods:(S,cs,N=150,L=0.05,w=0.017,ymin=-0.9)=>{const P=pts(S,N,4,ymin);return (n,p)=>{const [o,d]=near(P,p);if(d>L+w*2)return [0,null,0];const [u,v]=uvOn(o,p),c=Math.cos(o.g),s=Math.sin(o.g),a=u*c+v*s,b=-u*s+v*c;const e=Math.hypot(Math.max(0,Math.abs(a)-L),b);return [sst(w,w*0.7,e),C(cs[o.i%cs.length]),0.016*Math.sqrt(Math.max(0,1-(e/w)**2))];};},
 hearts:(S,cs,N=22,r=0.13,ymin=-0.9)=>{const P=pts(S,N,7,ymin);return (n,p)=>{const [o,d]=near(P,p);if(d>r*1.5)return [0,null,0];let [u,v]=uvOn(o,p);u/=r;v=v/r+0.15;const q=(u*u+v*v-0.6);const f=q*q*q-u*u*v*v*v*1.1;return [f<0?1:0,C(cs[o.i%cs.length]),f<0?0.008:0];};},
 stars:(S,cs,N=22,r=0.13,ymin=-0.9)=>{const P=pts(S,N,8,ymin);return (n,p)=>{const [o,d]=near(P,p);if(d>r*1.2)return [0,null,0];const [u,v]=uvOn(o,p);const a=fr(Math.atan2(u,v)/(2*PI)*5+o.h*0.3),t=Math.abs(a-0.5)*2;const R=r*(0.42+0.58*Math.pow(t,1.3));return [sst(R,R*0.93,d),C(cs[o.i%cs.length]),0.006];};},
 stripes:(S,c,n=10,tw=0,w=0.5)=>(nn,p,t)=>{const a=fr(t/(2*PI)*n+tw*p[1]);return [sst(w*0.5+0.03,w*0.5-0.03,Math.abs(a-0.5)),C(c),0];},
 rings:(S,c,n=5,w=0.5,wob=0.03)=>(nn,p,t)=>{const a=fr(p[1]*n*0.5+wob*Math.sin(t*6)*n);return [sst(w*0.5+0.04,w*0.5-0.04,Math.abs(a-0.5)),C(c),0];},
 band:(S,c,y0,y1,h=0)=>(n,p)=>{const m=sst(y0-0.015,y0+0.015,p[1])*sst(y1+0.015,y1-0.015,p[1]);return [m,C(c),h*m];},
 zig:(S,c,n=5,w=0.028,y0=-0.15,h=0.022)=>(nn,p)=>{const v=p[0]*0.75+p[2]*0.66,u=p[0]*0.66-p[2]*0.75;const q=(v*n*0.5+0.10*Math.sin(u*7));const d=Math.abs(fr(q)-0.5)/(n*0.5);const end=y0+0.22*Math.sin(Math.floor(q)*2.7);const m=sst(w,w*0.7,d)*sst(end-0.02,end+0.02,p[1]);return [m,C(c),h*Math.sqrt(Math.max(0,1-(d/w)**2))*(m>0?1:0)];},
 waffle:(S,c,n=7,dp=0.05)=>(nn,p,t)=>{const a=fr(t/(2*PI)*n*2),b=fr(p[1]*n*0.5+0.5);const m=Math.min(sst(0.10,0.24,Math.min(a,1-a)),sst(0.10,0.24,Math.min(b,1-b)));return [m*0.55,C(c),-dp*m];},
 crackle:(S,c,f=4,w=0.10,dp=0.02)=>(n,p)=>{const d=crack(p[0]*f,p[1]*f,p[2]*f);const m=sst(w,w*0.3,d);return [m,C(c),-dp*m];},
 flakes:(S,c,f=3.4,th=0.60,h=0.006)=>(n,p)=>{const m=sst(th,th+0.04,fbm(p[0]*f+2,p[1]*f,p[2]*f+6,4)*0.5+0.5);return [m,C(c),h*m];},
 nuts:(S,cs,N=170,r=0.10,h=0.05,ymin=-0.9)=>{const P=pts(S,N,5,ymin);return (n,p)=>{const [o,d]=near(P,p);const R=r*(0.8+0.5*o.h);const m=sst(R,R*0.8,d);return [m,TMP.set(cs[o.i%cs.length]).clone().multiplyScalar(0.75+0.35*hs(o.i,17)),h*Math.pow(Math.max(0,1-(d/R)**2),0.6)];};},
 seeds:(S,c,N=90,r=0.032,dp=0.02)=>{const P=pts(S,N,6);return (n,p)=>{const [o,d]=near(P,p);return [sst(r,r*0.7,d),C(c),-dp*sst(r*2.6,r,d)];};},
 galaxy:(S,a,b,c)=>(n,p)=>{const f=fbm(p[0]*2+3,p[1]*2,p[2]*2+1,5),g=fbm(p[0]*3+9,p[1]*3+2,p[2]*3,4);const q=mix(a,b,sst(-0.15,0.35,f)).lerp(C(c),sst(0.05,0.45,g)*0.85);const s=vn(p[0]*34,p[1]*34,p[2]*34);if(s>0.93)q.lerp(C('#ffffff'),sst(0.93,0.97,s));return [1,q,0];},
 marble:(S,a,b,f=2.4)=>(n,p)=>{const v=Math.sin((p[0]+p[1]*1.4+p[2]*0.6)*f*2.2+4*fbm(p[0]*f,p[1]*f,p[2]*f,4));return [1,mix(a,b,sst(-0.35,0.35,v)),0];},
 swirl:(S,cs,tw=1.1)=>(n,p,t)=>{const a=fr(t/(2*PI)*cs.length+tw*p[1]*1.1+0.06*Math.sin(p[1]*9));return [1,C(cs[Math.floor(a*cs.length)%cs.length]),0];},
 rain:(S,cs,y0=-1,y1=1)=>(n,p,t)=>[1,C(cs[Math.max(0,Math.min(cs.length-1,Math.floor((p[1]-y0+0.03*Math.sin(t*5))/(y1-y0)*cs.length)))]),0],
 ridge:(S,n=18,h=0.03)=>(nn,p,t)=>[0,null,h*Math.cos(t*n)],
 wrap:(S,c,lv=-0.15,n=26,c2)=>(nn,p,t)=>{const m=sst(lv+0.012,lv-0.012,p[1]);const q=Math.cos(t*n);return [m,mix(c,c2||c,0.5-0.5*q),m*(0.03+0.028*q)];},
 puffs:(S,N=50,h=0.10,c)=>{const P=pts(S,N,3);return (n,p)=>{const [o,d]=near(P,p);const R=1.9/Math.sqrt(N)*1.1;const q=Math.sqrt(Math.max(0,1-(d/R)**2));return [c?0.6*(1-q):0,c?C(c):null,h*q];};},
 fur:(S,a,b,f=26)=>(n,p)=>{const v=vn(p[0]*f,p[1]*f*0.5,p[2]*f);return [1,mix(a,b,v),0.022*v];},
 glit:(S,cs,f=46,th=0.72)=>(n,p)=>{const v=vn(p[0]*f,p[1]*f,p[2]*f);return [sst(th,th+0.08,v),C(cs[Math.floor(vn(p[0]*f+40,p[1]*f,p[2]*f)*cs.length*0.999)]),0];},
 check:(S,c,n=12)=>(nn,p,t)=>[(Math.floor(t/(2*PI)*n)+Math.floor((p[1]+1)*n/4.2))&1?1:0,C(c),0],
 scales:(S,c,n=9,c2)=>(nn,p,t)=>{const row=Math.floor((p[1]+1)*n*0.5),a=fr(t/(2*PI)*n*2+(row%2)*0.5)-0.5,b=fr((p[1]+1)*n*0.5);const d=Math.hypot(a*1.5,b-0.95);const m=sst(0.72,0.95,d);return [Math.max(m,0.35*b),m>0.3?C(c2||c):C(c),0.03*sst(0.95,0.5,d)*(1-b)];},
 face:(S,c='#2a1a1a',ck='#ff8aa8',sad=0)=>{const q=S.front;return (n,p)=>{const u=p[0]*q[0]+p[2]*q[1],v=p[1]-(S.fy??0.02),w=-p[0]*q[1]+p[2]*q[0];if(w<0)return [0,null,0];let m=0;for(const s of [-1,1]){const d=Math.hypot(u-s*0.30,(v-0.10)*0.9);if(Math.hypot(u-s*0.30+0.03,v-0.15)<0.030)return [1,C('#ffffff'),0];m=Math.max(m,sst(0.088,0.075,d));}
   const r=Math.hypot(u,sad?v+0.26:v-0.02);if(r>0.115&&r<0.155&&(sad?v>-0.20:v<-0.02))m=1;if(m>0)return [m,C(c),0];for(const s of [-1,1]){const d=Math.hypot(u-s*0.48,(v+0.05)*1.4);if(d<0.10)return [0.85*sst(0.10,0.06,d),C(ck),0];}return [0,null,0];};},
 spots:(S,c,f=2.2,th=0.58)=>(n,p)=>[sst(th,th+0.03,vn(p[0]*f+5,p[1]*f,p[2]*f+2)),C(c),0],
 stitch:(S,c,w=0.022,tick=1)=>{const Q=[];for(let i=0;i<420;i++){const t=i/420*2*PI,a=0.72,b=0.28;const d=[a*Math.cos(t)+b*Math.cos(3*t),2*Math.sqrt(a*b)*Math.sin(2*t),a*Math.sin(t)-b*Math.sin(3*t)];const l=Math.hypot(...d);Q.push({q:d.map(v=>v/l),t:i});}return (n,p)=>{const [o,d]=near(Q,n);let m=sst(w,w*0.7,d);if(tick&&d<0.10&&fr(o.t/420*64)<0.30)m=Math.max(m,sst(0.10,0.09,d));return [m,C(c),-0.01*sst(w*2,0,d)];};},
 hoop:(S,c='#1a1210',w=0.018)=>(n)=>{const u=n[0]*front[0]+n[2]*front[1],v=n[1],q=-n[0]*front[1]+n[2]*front[0];const d=Math.min(Math.abs(u),Math.abs(v),Math.abs(Math.hypot(u-1.15,v)-0.72)*0.9,Math.abs(Math.hypot(u+1.15,v)-0.72)*0.9);return [sst(w,w*0.6,d),C(c),-0.02*sst(w*1.6,0,d)];},
 pips:(S,c='#ffffff',r=0.17)=>{const D={1:[[0,0]],2:[[-.5,-.5],[.5,.5]],3:[[-.5,-.5],[0,0],[.5,.5]],5:[[-.5,-.5],[.5,-.5],[0,0],[-.5,.5],[.5,.5]],6:[[-.5,-.5],[-.5,0],[-.5,.5],[.5,-.5],[.5,0],[.5,.5]]};return (n,p)=>{const a=p.map(Math.abs);const k=a[1]>=a[0]&&a[1]>=a[2]?1:a[0]>=a[2]?0:2;const uv=k===1?[p[0],p[2]]:k===0?[p[2],p[1]]:[p[0],p[1]];const f=D[k===1?6:k===0?3:5];let d=9;for(const [x,y] of f)d=Math.min(d,Math.hypot(uv[0]-x,uv[1]-y));return [sst(r,r*0.9,d),C(c),-0.05*sst(r,r*0.5,d)];};},
 hole:(S,c,r=0.26,dp=0.35)=>(n,p)=>{const d=Math.hypot(p[0],p[2]);const m=p[1]>0.5?sst(r,r*0.9,d):0;return [m,C(c),-dp*m];},
 wood:(S,a,b)=>(n,p,t)=>{const v=0.5+0.5*Math.sin(t*26+5*fbm(p[0]*2,p[1]*1.2,p[2]*2,3));const top=p[1]>0.9?0.5+0.5*Math.sin(Math.hypot(p[0],p[2])*42+2*fbm(p[0]*4,1,p[2]*4,3)):null;return top!==null?[1,mix('#d8b07a','#a87840',top),0]:[1,mix(a,b,v),0.03*(v-0.5)];},
 frost:(S,al=0.5)=>(n,p)=>[al*sst(0.35,0.7,vn(p[0]*14,p[1]*14,p[2]*14)*0.5+0.5*vn(p[0]*40,p[1]*40,p[2]*40)),C('#f4fbff'),0.006],
};
const MT={glaze:{roughness:0.12,clearcoat:1,clearcoatRoughness:0.04},satin:{roughness:0.34,clearcoat:0.5},matte:{roughness:0.78,clearcoat:0},metal:{metalness:0.85,roughness:0.18,clearcoat:0.6,envMapIntensity:1.7},jelly:{roughness:0.05,clearcoat:1,envMapIntensity:1.5,sheen:0,emissiveIntensity:0.22},sugar:{roughness:0.55,clearcoat:0.25,sheen:1,sheenRoughness:0.4}};
const sph=(r,w=36,h=26)=>new THREE.SphereGeometry(r,w,h);const P=(col,o={})=>phys({color:col,roughness:0.3,clearcoat:0.7,...o});
// topos: devolvem peças {geo,mat,mat4}. Y = altura do topo
const TOP={
 cherry:(Y,x=0,z=0)=>{const cu=new THREE.CatmullRomCurve3([[0,0.1,0],[0.03,0.25,0],[0.12,0.42,0.02]].map(a=>new THREE.Vector3(...a)));return [{geo:sph(0.16),mat:P(0xd0102a,{roughness:0.08,clearcoat:1}),mat4:at(x,Y+0.11,z)},{geo:new THREE.TubeGeometry(cu,20,0.014,8),mat:P(0x5a8a2a),mat4:at(x,Y+0.11,z)}];},
 cream:(Y,x=0,z=0,c=0xfffaf0,s=1)=>{const a=[];const pr=[];for(let i=0;i<=60;i++){const t=i/60;pr.push(new THREE.Vector2(Math.max(0.001,0.30*(1-t)**0.85*(1+0.16*Math.abs(Math.sin(t*9.4)))),0.42*t));}const g=new THREE.LatheGeometry(pr,64);const p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Z=p.getZ(i),y=p.getY(i),t=Math.atan2(Z,X)+y*6,f=1+0.13*Math.cos(t*7);p.setX(i,X*f);p.setZ(i,Z*f);}g.computeVertexNormals();a.push({geo:g,mat:P(c,{roughness:0.45,clearcoat:0.25}),mat4:at(x,Y-0.03,z,0,0,0,s)});return a;},
 berry:(Y,x=0,z=0,s=1)=>{const g=new THREE.SphereGeometry(0.17,40,30);const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)/0.17;const f=0.82+0.32*y*0.6;p.setX(i,p.getX(i)*f);p.setZ(i,p.getZ(i)*f);p.setY(i,p.getY(i)*1.15);}g.computeVertexNormals();const o=[{geo:g,mat:P(0xe0182c,{roughness:0.2}),mat4:at(x,Y+0.16*s,z,0.2,0,0.2,s)}];for(let i=0;i<5;i++){const c=new THREE.ConeGeometry(0.04,0.14,6);o.push({geo:c,mat:P(0x3f9a34),mat4:at(x+Math.cos(i*1.257)*0.07*s,Y+0.34*s,z+Math.sin(i*1.257)*0.07*s,Math.sin(i*1.257)*1.3,0,-Math.cos(i*1.257)*1.3,s)});}return o;},
 blue:(Y,x=0,z=0)=>[[0,0],[0.2,0.06],[0.07,0.2],[-0.14,0.12]].map(([a,b])=>({geo:sph(0.1,24,18),mat:P(0x3a4a9a,{roughness:0.5,clearcoat:0.2}),mat4:at(x+a,Y+0.07,z+b)})),
 leaf:(Y,x=0,z=0,c=0x4aa83a)=>[-1,1].map(s=>{const g=sph(0.2,24,16);g.scale(1,0.13,0.5);return {geo:g,mat:P(c,{roughness:0.45}),mat4:at(x+s*0.14,Y+0.05,z,0,s*0.5,s*0.35)};}),
 stem:(Y,x=0,z=0,c=0x6a4a24)=>[{geo:new THREE.CylinderGeometry(0.03,0.05,0.24,12),mat:P(c,{roughness:0.8,clearcoat:0}),mat4:at(x,Y+0.08,z,0,0,0.15)}],
 cookie:(Y,x=0,z=0,c=0x2a1a14)=>{const g=new THREE.CylinderGeometry(0.24,0.24,0.06,40);const w=new THREE.CylinderGeometry(0.22,0.22,0.07,40);const M=at(x,Y+0.16,z,PI/2-0.35,0,0.3);const sh=d=>M.clone().multiply(at(0,d,0));return [{geo:g,mat:P(c,{roughness:0.7,clearcoat:0.1}),mat4:sh(0.06)},{geo:w,mat:P(0xfff6e6,{roughness:0.6}),mat4:M},{geo:g,mat:P(c,{roughness:0.7,clearcoat:0.1}),mat4:sh(-0.06)}];},
 candle:(Y,x=0,z=0,c=0xff5a9a)=>[{geo:new THREE.CylinderGeometry(0.035,0.035,0.4,16),mat:P(c),mat4:at(x,Y+0.18,z)},{geo:sph(0.05,16,12),mat:new THREE.MeshBasicMaterial({color:0xffd86a,toneMapped:false}),mat4:at(x,Y+0.45,z).multiply(new THREE.Matrix4().makeScale(0.9,1.9,0.9)),cast:false}],
 pearl:(Y,x=0,z=0,c=0xf4f0ea,r=0.1)=>[{geo:sph(r,28,20),mat:P(c,{roughness:0.15,metalness:0.2,clearcoat:1}),mat4:at(x,Y+r*0.8,z)}],
 ringp:(Y,R=0.6,n=10,c=0xfffaf0,r=0.1)=>Array.from({length:n},(_,i)=>({geo:sph(r,24,18),mat:P(c,{roughness:0.35}),mat4:at(Math.cos(i/n*2*PI+0.3)*R,Y+r*0.35,Math.sin(i/n*2*PI+0.3)*R)})),
 ears:(Y,c=0xffffff,c2=0xffa8c0,s=1,w=0.42)=>[-1,1].flatMap(q=>{const f=front;const X=q*w*f[0],Z=q*w*f[1];return [{geo:new THREE.ConeGeometry(0.19*s,0.36*s,28),mat:P(c,{roughness:0.5}),mat4:at(X,Y-0.03,Z,-q*0.35*f[1],0,-q*0.35*f[0])},{geo:new THREE.ConeGeometry(0.10*s,0.24*s,24),mat:P(c2,{roughness:0.5}),mat4:at(X-f[1]*0.10,Y-0.03,Z+f[0]*0.10,-q*0.35*f[1],0,-q*0.35*f[0])}];}),
 rears:(Y,c=0xa8683a,c2=0xf0c8a0,r=0.2,w=0.5)=>[-1,1].flatMap(q=>{const f=front;const X=q*w*f[0],Z=q*w*f[1];return [{geo:sph(r),mat:P(c,{roughness:0.55,clearcoat:0.2}),mat4:at(X,Y-0.08,Z)},{geo:sph(r*0.62),mat:P(c2,{roughness:0.6,clearcoat:0.1}),mat4:at(X-f[1]*r*0.55,Y-0.08,Z+f[0]*r*0.55)}];}),
 stick:(Y,c=0xe8c890)=>[{geo:new THREE.CylinderGeometry(0.04,0.04,0.8,14),mat:P(c,{roughness:0.7,clearcoat:0.1}),mat4:at(0,Y+0.3,0,0,0,0.12)}],
 slice:(Y,x=0,z=0,c=0x8ac83a,c2=0xe4f4b0)=>[{geo:new THREE.CylinderGeometry(0.24,0.24,0.05,40),mat:P(c),mat4:at(x,Y+0.05,z,0.25,0,0.2)},{geo:new THREE.CylinderGeometry(0.205,0.205,0.055,40),mat:P(c2),mat4:at(x,Y+0.05,z,0.25,0,0.2)}],
 crown:(Y,c=0x3f9a3a,n=9,h=0.5)=>Array.from({length:n},(_,i)=>{const a=i/n*2*PI,g=new THREE.ConeGeometry(0.07,h,6);g.translate(0,h/2,0);return {geo:g,mat:P(c,{roughness:0.55,clearcoat:0.2}),mat4:at(Math.cos(a)*0.08,Y-0.05,Math.sin(a)*0.08,Math.sin(a)*(0.25+0.3*(i%2)),0,-Math.cos(a)*(0.25+0.3*(i%2)))};}),
 square:(Y,c=0xffe27a,s=0.5)=>{const g=new THREE.BoxGeometry(s,0.1,s);return [{geo:g,mat:P(c,{roughness:0.3}),mat4:at(-0.05,Y+0.03,0.05,0.06,0.5,0.08)}];},
};
const front=[Math.cos(k.yaw),Math.sin(k.yaw)];
return function F(o){const s0=SH[o.s||'ball'];const q={...s0,...(o.sh||{})};const sz=o.sz||[0.95,0.88];const rx=sz[0],ry=sz[1],rz=sz[2]??sz[0];const flat=o.flat??q.flat;
 // superfície: direção unitária → posição normalizada (y em -1..1)
 const S=(x,y,z)=>{const t=Math.atan2(z,x);let g=1,gy=1;if(q.h||q.st){const u=x*front[0]+z*front[1],ph=Math.atan2(u,y);const dp=Math.hypot(u,y);let gg=1;if(q.h){const a=Math.abs(ph);gg=1.02+0.10*Math.sin(a)-0.44*Math.exp(-((a/0.34)**2))+0.16*Math.exp(-(((PI-a)/0.42)**2))-0.10*Math.exp(-(((a-2.2)/0.5)**2));}else gg=0.76+0.26*Math.cos(ph*5);const ww=1+(gg-1)*Math.min(1,dp*1.15);const wd=-x*front[1]+z*front[0];const X=u*ww,Z=wd*0.62;return [X*front[0]-Z*front[1],y*ww,X*front[1]+Z*front[0]];}if(q.lo)g=0.93+0.07*Math.cos(t*q.lo);
  const h=(Math.abs(x)**q.m+Math.abs(z)**q.m)**(q.e/q.m),R=1/(h+Math.abs(y)**q.e)**(1/q.e);let X=x*R*g,Y=y*R,Z=z*R*g;if(q.tp){const f=1-q.tp*(Y*0.5+0.5)*(q.tp>0.4?sst(-0.4,0.9,Y)*1.25:1);X*=f;Z*=f;}return [X,Y,Z];};S.front=front;S.fy=o.fy??0.26;
 const L=(o.p||[]).map(([n,...a])=>{if(!PAT[n])throw new Error('padrão '+n);return PAT[n](S,...a);});
 const g=new THREE.SphereGeometry(1,(o.p||[]).some(a=>HI.has(a[0]))?420:300,(o.p||[]).some(a=>HI.has(a[0]))?270:190);g.deleteAttribute('uv');const A=g.attributes.position,col=new Float32Array(A.count*3);const base=ry*flat;
 for(let i=0;i<A.count;i++){const x=A.getX(i),y=A.getY(i),z=A.getZ(i);const p=S(x,y,z);const t=Math.atan2(z,x);let cc=C('#ffffff'),d=0;for(const f of L){const [a,c,h]=f([x,y,z],p,t);if(c&&a>0)cc.lerp(c,Math.min(1,a));d+=h||0;}
  let Y=p[1]*ry+y*d*ry;if(Y<-base)Y=-base+(Y+base)*0.05;const bu=Y<0&&flat<1?1+0.05*(Y/base)**2:1;A.setXYZ(i,(p[0]*bu+x*d)*rx,Y+base+0.004,(p[2]*bu+z*d)*rz);col[i*3]=cc.r;col[i*3+1]=cc.g;col[i*3+2]=cc.b;}
 g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();
 {const N=g.attributes.normal,w=g.parameters.widthSegments;for(let j=0;j<=g.parameters.heightSegments;j++){const a=j*(w+1),b=a+w;const X=N.getX(a)+N.getX(b),Y=N.getY(a)+N.getY(b),Z=N.getZ(a)+N.getZ(b),l=Math.hypot(X,Y,Z)||1;N.setXYZ(a,X/l,Y/l,Z/l);N.setXYZ(b,X/l,Y/l,Z/l);}}
 g.computeBoundingBox();const Y=g.boundingBox.max.y;
 const parts=(o.t||[]).flatMap(([n,...a])=>{if(!TOP[n])throw new Error('topo '+n);return TOP[n](Y,...a);});
 const I=o.in||{};const cr=I.cr||((o.fr||frac)==='wedge'?[Math.min(0.60,Y*0.37),0.56]:[Math.min(0.5,Y*0.27),0.52]);const pc=I.pr||['rgba(255,255,255,0.35)','rgba(120,60,20,0.25)'];
 const fl=I.f||(I.lava!==undefined?['#'+I.lava.toString(16).padStart(6,'0')]:null);
 const lay=[[1,I.c||'#8a4a1c'],[0.945,I.k||'#f4dcae']];if(fl){const r=I.r||0.66;lay.push([r+0.03,I.e||fl[0],0.013],[r,fl[0],0.015],[r*0.76,fl[1]||fl[0],0.03]);}
 const hx=c=>C(c).getHex();
 const extra=(G,Z,path)=>{if(I.b){G.save();path(0.945);G.clip();const n=I.b.length;I.b.forEach((c,i)=>{G.fillStyle=c;G.beginPath();const y=Z*i/n;G.moveTo(0,y);for(let x=0;x<=Z;x+=16)G.lineTo(x,y+Math.sin(x*0.02+i)*5);G.lineTo(Z,Z);G.lineTo(0,Z);G.fill();});if(fl){path(0.5,0.02);G.fillStyle=fl[0];G.fill();path(0.38,0.03);G.fillStyle=fl[1]||fl[0];G.fill();}G.restore();}
  if(I.o){I.o.forEach((c,i)=>{path(0.945*(1-i/I.o.length));G.fillStyle=c;G.fill();});}
  pores(pc,I.pn??420,I.ps??9,fl||I.o?0.62:0)(G,Z,path);if(I.draw)I.draw(G,Z,path);};
 const spec={geo:g,mat:vc({...MT[o.m||'satin'],...(o.mat||{})}),parts,layers:lay,extra,frac:o.fr||frac,cr,name:o.n,word:o.w,ink:o.ink,edge:o.edge,pal:(o.pal||(fl?[...fl,I.k||'#ffffff']:[I.k||'#ffffff'])).map(hx),wordY:o.wy??((o.p||[]).some(a=>a[0]==='face')?Y*0.24:Y*0.5),S2:o.S2??((o.p||[]).some(a=>a[0]==='face')?1.5:2.15),confetti:o.cf,gap:o.gap,cols:(o.cols||[I.c||'#8a4a1c',I.k||'#f4dcae']),shard:o.shard,nc:o.nc||260,cs:o.cs};
 if(o.open)spec.open=o.open;if(o.shardMat)spec.shardMat=o.shardMat;if(I.lava!==undefined){spec.lava=I.lava;spec.glow=I.g??0.14;if(I.lm)spec.lm=I.lm;}
 if(o.spill)spec.spill=o.spill;return obj(spec);};}
