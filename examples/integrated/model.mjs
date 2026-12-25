// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
// Free-standing visual model. Coordinates: +Z up, +Y back, X right.
// Units are illustrative. The assembled shells and cables are for viewing, not fabrication.
import { writeFileSync } from 'node:fs';
const facets=[], pi=Math.PI, sin=Math.sin, cos=Math.cos;
const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,s)=>a.map(v=>v*s);
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
const unit=a=>mul(a,1/Math.hypot(...a));
const each=(n,f)=>Array.from({length:n},(_,i)=>f(i));
let tx=p=>p;
// The STL remains portable. Optional colour hints stay in the offline viewer.
export const materials=[];
const color=id=>materials.push([facets.length,id]);
function local(f,fn){const parent=tx;tx=p=>parent(f(p));fn();tx=parent}
function tri(a,b,c){
  a=tx(a);b=tx(b);c=tx(c);
  const n=cross(sub(b,a),sub(c,a));
  if(Math.hypot(...n)>1e-6)facets.push([...unit(n),...a,...b,...c]);
}
function quad(a,b,c,d){tri(a,b,c);tri(a,c,d)}
function skin(front,back){
  front.forEach((a,i)=>{const j=(i+1)%front.length;quad(a,back[i],back[j],front[j])})
}
function cap(p){for(let i=1;i<p.length-1;i++)tri(p[0],p[i],p[i+1])}
function solid(p,q){skin(p,q);cap(p);cap(q.slice().reverse())}
function shape(x,y,z,w,h,b=0){
  const outline=b?[[b,0],[w-b,0],[w,b],[w,h-b],[w-b,h],[b,h],[0,h-b],[0,b]]:[[0,0],[w,0],[w,h],[0,h]];
  return outline.map(([a,c])=>[x+a,y,z+c]);
}
function block(x,y,z,w,d,h,b=0){solid(shape(x,y,z,w,h,b),shape(x,y+d,z,w,h,b))}
function plate(x,y,z,w,d,h,b=1,r=.7){
  const p=shape(x+r,y,z+r,w-2*r,h-2*r,Math.max(.1,b*.72)),q=shape(x,y+r,z,w,h,b),t=shape(x,y+d,z,w,h,b);
  cap(p);skin(p,q);skin(q,t);cap(t.reverse());
}
// A raised face with an open recess. Its inner shell terminates inside a supporting plate.
function rim(x,y,z,w,h,d,t,lip=.55,b=0){
  const s=(inset,dist)=>shape(x+inset,y+dist,z+inset,w-2*inset,h-2*inset,b?Math.max(.3,b-inset*.45):0);
  const a=s(0,lip),f=s(lip,0),k=s(t,0),r=s(t+.45,d),q=s(0,d);
  skin(f,a);skin(a,q);skin(k,f);skin(r,k);skin(q,r);
}
function cyl(x,y,z,r,d,N=10,r2=r){
  const ring=(v,size)=>each(N,i=>[x+size*cos(i*2*pi/N),v,z+size*sin(i*2*pi/N)]);
  solid(ring(y,r),ring(y+d,r2));
}
function screw(x,y,z,r=2.15){
  cyl(x,y-.88,z,r*.86,.98,8,r);
  block(x-r*.58,y-1.1,z-.32,1.16*r,.35,.64);
}
function horizontal(height,job){local(([x,y,z])=>[x,z,height-y],job)}
function rightside(x0,job){local(([x,y,z])=>[x0-y,x,z],job)}
const font={
 F:'11111/10000/10000/11110/10000/10000/10000',W:'10001/10001/10001/10101/10101/10101/01010',C:'01111/10000/10000/10000/10000/10000/01111',O:'01110/10001/10001/10001/10001/10001/01110',
 R:'11110/10001/10001/11110/10100/10010/10001',E:'11111/10000/10000/11110/10000/10000/11111',A:'01110/10001/10001/11111/10001/10001/10001',
 S:'01111/10000/10000/01110/00001/00001/11110',N:'10001/11001/11001/10101/10011/10011/10001',Y:'10001/10001/01010/00100/00100/00100/00100',
 I:'11111/00100/00100/00100/00100/00100/11111',B:'11110/10001/10001/11110/10001/10001/11110',T:'11111/00100/00100/00100/00100/00100/00100'
};
function legend(str,x,y,z,s,d=.8){
 [...str].forEach((letter,i)=>{
    const rows=font[letter].split('/');
    const runs=new Map();
    rows.forEach((row,j)=>{
      for(const m of row.matchAll(/1+/g)){
        const key=m.index+':'+m[0].length; const last=runs.get(key);
        if(last && last.end===j-1)last.end=j;
        else runs.set(key,{a:m.index,w:m[0].length,start:j,end:j,prev:last});
      }
    });
    for(let v of runs.values())while(v){block(x+(i*6+v.a)*s,y-d,z+(6-v.end)*s,v.w*s,d+.12,(v.end-v.start+1)*s);v=v.prev}
 });
}
function port(x,z,size=1,kind='rj'){
 local(([u,v,w])=>[x+u*size,v,z+w*size],()=>{
   if(kind==='rj'){
     rim(-9.5,-2, -8.35,19,16.7,6,1.55,.48);
     for(const k of [-1,1])block(k<0?-8.6:3.7,-1.7,-7.15,4.9,5,3.6);
     each(8,i=>block(-6.45+1.7*i,.05,4.4,.85,3.8,1.95));
   } else {
     rim(-10.8,-2,-7.25,21.6,14.5,6,1.3,.36);
     block(-6.4,.65,-5.4,12.8,3,2.3);
     block(-4,1.6,3.6,8,2.25,1.7);
   }
 });
}
function chassis(z,h,title){
 const mid=z+h/2;
 color(title==='CORE'?1:0);plate(0,3,z,340,147,h,2.7,1.6);
 color(0);
 // The central opening exposes connector wells against the recessed body.
 block(11,0,z+.8,61,4,h-1.6,.8);block(324,0,z+.8,5,4,h-1.6,.6);
 let faceH=title==='ACCESS'?31:title==='CORE'?41:21;
 for(const k of [0,1]){
   const ht=(h-faceH)/2-.8;
   block(72,0,k?mid+faceH/2:z+.8,252,4,ht);
 }
 for(const x of [0,329]){
   plate(x,-1.2,z+.45,11,5,h-.9,1.1,.6);
   for(const zz of [z+7,z+h-7]) screw(x+5.5,-1.2,zz,3.1);
 }
 color(2);plate(16,-1.7,mid-12,51,2.4,24,2,.8);
 const scale=title==='ACCESS'?1.19:1.41;
 color(7);legend(title,20,-1.7,mid-.5,scale);
 color(6);each(3,i=>cyl(22+i*7,-3,mid-6,1.74,1.6,8,2));
 color(1);port(84,mid,1,title==='FW'?'sfp':'rj');
 port(title==='FW'?113:106,mid);
 if(title==='FW'){
   block(124,-.2,mid-11,46,4,22);
   each(8,i=>block(128+i*5,-1.4,mid-8,2.15,1.4,16));
   each(4,i=>{port(183+21*i,mid);block(181+21*i,-1.2,mid+13,4,1.5,2)});
   [282,307].forEach(x=>port(x,mid,1,'sfp'));
 }else if(title==='CORE'){
   for(const x of [122,223]){
     rim(x,-1.3,mid-22,100,44,5,2,.6);
     each(2,k=>each(4,i=>{port(x+14+i*24,mid+9.7*(2*k-1),1,'sfp');
       block(x+12+24*i,-2.2,mid+(k?17.7:-1.7),4,5.4,1.6)}));
   }
 }else{
   for(const x of [122,222]){
     rim(x,-1.25,mid-16.7,100,33.4,5,1.45,.56);
     each(2,k=>each(6,i=>port(x+10+16*i,mid+7.75*(2*k-1),.785)));
   }
 }
 color(0);for(const side of [0,1]){
   local(([x,y,z])=>side?[340-y,x,z]:[y,150-x,z],()=>{
     for(const v of [8,142]) for(const u of [6,h-6])screw(v,0,z+u,1.9);
     color(1);each(3,group=>each(9,i=>block(16+41*group+4.2*i,-1.8,z+7,2,2,h-14,.56)));
     color(0);block(6,-.65,z+2.4,137,.75,1.1);
   });
 }
 horizontal(z+h,()=>{
   for(const x of [6,334]){for(const v of [12,74,140])screw(x,0,v,1.75);block(x<10?11:328,-.45,6,1,.55,141)}
   if(title==='FW'){
     color(1);for(const y of [75,94,113])each(16,i=>block(224+i*5,-1.2,y,2.45,1.4,15,.8));
     color(0);plate(204,-.84,19,96,1.3,36,1,.42); color(2);legend('NYY',211,-.84,25,3.4,1.1);
     each(9,i=>block(276+i*2.12,-1.36,26,[1.3,.8,1.7][i%3],.6,22));
   }
 });
 color(0);
 // rear I/O
 local(([x,y,z])=>[340-x,150-y,z],()=>{
   each(2,i=>{plate(9+i*166,-2,z+4,154,2.3,h-8,1.5,.65);
    rim(22+i*166,-5,mid-9,23,18,3.2,2,.4);
    each(16,j=>block(67+166*i+5.35*j,-3.4,mid-10,2.3,1.55,20,.8))});
 });
}
chassis(0,39,'ACCESS');chassis(74,54,'CORE');chassis(163,41,'FW');
for(const z of [39,128])for(const x of [14,326])for(const y of [16,135]){
 horizontal(z,()=>{cyl(x,-35,y,5.2,35,12);cyl(x,-35,y,8.2,4,12,7.2);cyl(x,-4,y,7.2,4,12,8.2)});
}
// Low-profile optical distribution box with removable lid and strain relief.
plate(10,49,204.3,185,82,30.2,2,1.25);
plate(10,47,233,185,84,3,1,.7);
block(12,47,204,181,82,3,1);
each(6,i=>{
 color(3);const x=29+i*19;
 rim(x-7.9,43,212.4,15.8,14,7,1.55,.5);
 for(const a of [-1,1]){cyl(x+a*3.2,43.3,219.4,2.65,6.1,8);cyl(x+a*3.2,42.9,219.4,1.23,.48,8)}
});
color(2);plate(141,47.2,210,48,2.1,19,1,.55);color(7);legend('FIBER',145,47.2,215.4,1.32);
color(0);horizontal(236,()=>{
  for(const x of [15,190]) for(const y of [53,125])screw(x,0,y,1.6);
  for(const d of [0,1,2]) block(116,-.7,79+d*6,55,.8,2.6,.59)
  for(const x of [34,48,62])block(x,-.7,71,6,.8,34,1);
});
rightside(195,()=>each(10,i=>block(63+5*i,-1.35,210,2.2,1.45,18,.6)));

// Notebook in front of the access switch.
horizontal(8.4,()=>{
 plate(46,0,-292,244,8.4,110,5.4,1.1);
 // Keyboard well, keys and palm rests
 rim(64,-1.1,-251,208,58,1.35,1.05,.24,1.44);
 color(2);const rows=[
 [1.25,1.25,1.25,6.25,1.25,1.25,1,1,1],
 [2,1,1,1,1,1,1,1,1,1,1,1,1,2],
 [1.7,1,1,1,1,1,1,1,1,1,1,1,1,2.3],
 [1.45,1,1,1,1,1,1,1,1,1,1,1,1,1.55],
 [1,1,1,1,1,1,1,1,1,1,1,1,1,2],
 each(15,()=>1)];
 rows.forEach((row,j)=>{
   const pitch=200/row.reduce((u,v)=>u+v);
   let x=68;
   row.forEach((units,i)=>{const w=units*pitch-1.3;
     solid(shape(x+.6,-2,-248+9.17*j+.6,w-1.2,6.6,.68),shape(x,0,-248+9.17*j,w,7.8,.82)); x+=units*pitch;
   });
 });
 color(0);rim(132,-.82,-286,72,32,.96,1.28,.22,1.5);
 block(133.3,-.3,-284.7,69.4,.36,29.4,1);
 for(const x of [51,277]) each(12,i=>block(x,-.8,-247+4.2*i,8,.9,1.6,.55));
});
for (const x of [60,242])local(([a,b,c])=>[x+b,-186-a,9+c],()=>cyl(0,0,0,4.7,34,14));
const lean=12*pi/180;
local(([x,y,z])=>[46+x,-187+y*cos(lean)+z*sin(lean),8-y*sin(lean)+z*cos(lean)],()=>{
 color(2);plate(0,0,0,244,6,140,4.8,1.1);
 color(1);rim(2,-1.35,2,240,136,1.6,6,.7,3);
 cyl(122,-1.55,135,1.38,.32,12);
 // Shallow relief of the platform home screen, visible without textures.
 color(7);legend('NYY',14,0,116,1.62,.95);
 block(13,-.83,111,218,.96,1.15);
 color(6);for(const x of [201,213,225])cyl(x,-1.1,121,2.38,1.24,10);
 color(1);for(const [x,w] of [[13,43],[61,121],[187,44]])rim(x,-1.1,14,w,92,1.35,1.35,.25,1.45);
 color(5);each(5,i=>{
   block(18,-.9,94-16*i,4,1,4,.61);
   block(26,-.9,95-16*i,[21,15,24,13,16][i],1.1,2.6,.36);
   block(18,-.56,89-16*i,31,.65,1);
 });
 const link=(x,z,w,h)=>block(x,-.76,z,w,1,h);
 link(120,43,2.4,40);link(80,47,82,2.4);
 for(const x of [80,121,162]){link(x-1,37,2,11);plate(x-13,-2.1,24,26,1.95,14,1.65,.9);block(x-9,-2.86,28,18,1,2.2)}
 for(const [x,z,w] of [[121,88,31],[121,63,34],[80,63,20],[162,63,20]]){
   if(x===121 && z===88)link(80,62,82,1.9);
   plate(x-w/2,-2,z-7,w,2.16,14,1.25,.7);
   each(3,j=>block(x-6+j*5,-2.75,z-1.25,3.2,.86,2.5,.45));
 }
 color(6);const bars=[12,21,18,30,24];
 each(5,j=>block(192+j*7,-1.15,26,4.2,1.28,bars[j],.78));
 block(191,-.86,22,35,1,1.5);
 const ann=(x,z,r,r0,n)=>{
   const path=(radius,y)=>each(n,i=>[x+radius*cos(i*2*pi/n),y,z+radius*sin(i*2*pi/n)]);
   const a=path(r,-1.8),b=path(r,.1),c=path(r0,-1.8),d=path(r0,.1);
   skin(a,b);skin(c,a);skin(d,c);skin(b,d);
 };
 ann(209,80,14.7,10.3,28);

});
color(1);rightside(290,()=>{
 rim(-222,-1,1.12,14,6,1.25,1,.22);
 for(const u of [-253,-241]) rim(u,-.85,2,9,4.1,1,.76,.23);
});

// Parallel-transport frame avoids twisting where a cable crosses its inflection.
function cable(points,r=3.05,n=12,N=29){
 const [a,b,c,d]=points;
 const centers=each(N+1,i=>{
  const t=i/N,u=1-t;
  return a.map((x,j)=>x*u*u*u+3*b[j]*u*u*t+3*c[j]*u*t*t+d[j]*t*t*t);
 });
 let u=[1,0,0],prev;
 centers.forEach((o,index)=>{
   const T=unit(sub(centers[Math.min(N,index+1)],centers[Math.max(0,index-1)]));
   const v=unit(cross(u,T));u=unit(cross(T,v));
   const section=each(n,i=>add(o,add(mul(u,r*cos(i*2*pi/n)),mul(v,r*sin(i*2*pi/n)))));
   if(prev)skin(prev,section);else cap(section);
   if(index===N)cap(section.slice().reverse());
   prev=section;
 });
}
function connector(x,y,z,k=1){
 local(([a,b,c])=>[x+k*a,y+k*b,z+k*c],()=>{
   plate(-7.8,-11.5,-5.9,15.6,13.4,11.8,1.3,.85);
   solid(shape(-4.6,-19,-4.45,9.2,8.9,1.32),shape(-7.45,-11.35,-5.5,14.9,11,1.32));
   block(-4.1,-10,5.5,8.2,9.9,2.33,.63);
   cyl(0,-27,0,3.65,9.5,12,4.4);
   each(4,i=>cyl(0,-26.6+i*2.13,0,4.32+i*.13,1.23,12));
 });
}
color(3);connector(29,43,219,.77);connector(84,0,183.5);
color(4);cable([[29,23,219],[29,-56,221],[84,-82,184],[84,-26,183.5]],2.57);
color(3);connector(113,0,183.5);connector(84,0,101);
cable([[113,-26,183.5],[113,-113,183.5],[84,-105,101],[84,-26,101]]);
connector(106,0,101);connector(84,0,19.5);
cable([[106,-26,101],[106,-109,101],[84,-125,19.5],[84,-26,19.5]]);
connector(280,0,11.75,.79);
rightside(290,()=>connector(-215,0,4.1,.59));
cable([[280,-20,11.75],[280,-98,12],[397,-215,4.1],[305,-215,4.1]],2.43,12,48);

const bytes=Buffer.alloc(84+facets.length*50);
bytes.write('NYY | Enterprise network | visual assembly | +Z up',0,'ascii');
bytes.writeUInt32LE(facets.length,80);
const min=[Infinity,Infinity,Infinity],max=min.map(v=>-v);
facets.forEach((f,i)=>{
  f.forEach((v,j)=>{
    if(!Number.isFinite(v))throw Error('Invalid vertex');
    bytes.writeFloatLE(v,84+50*i+j*4);
    if(j>2){min[j%3]=Math.min(min[j%3],v);max[j%3]=Math.max(max[j%3],v)}
  });
});
if(bytes.length>2500000)throw Error('mesh budget: '+bytes.length);
writeFileSync(new URL('./network.stl',import.meta.url),bytes);
console.log({triangles:facets.length,bytes:bytes.length,min,max});
