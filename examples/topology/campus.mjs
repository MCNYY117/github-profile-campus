// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
// A single architectural model. The coordinate system is in metres with Z up.
import {fixtures} from './fixtures.mjs'
import {roof} from './roof.mjs'
export function geometry(){
 const faces=[]
 let transform=(x,y,z)=>[x,y,z]
 function place(x,y,z,angle,run){
  const t=transform,a=Math.cos(angle),b=Math.sin(angle)
  transform=(u,v,w)=>t(x+u*a-v*b,y+v*a+u*b,z+w)
  run();transform=t
 }
 function prism(loop,z,height,colour) {
  const low=loop.map(([x,y])=>transform(x,y,z-height/2)),high=loop.map(([x,y])=>transform(x,y,z+height/2))
  const rgb=[1,3,5].map(k=>parseInt(colour.slice(k,k+2),16)/255)
  function tri(a,b,c){
   const ab=b.map((v,i)=>v-a[i]),ac=c.map((v,i)=>v-a[i])
   const m=ab.map((_,i)=>ab[(i+1)%3]*ac[(i+2)%3]-ab[(i+2)%3]*ac[(i+1)%3])
   const d=Math.hypot(...m)
   if(!d) return
   const normal=m.map(v=>v/d)
   for(const p of [a,b,c])faces.push(...p,...normal,...rgb)
  }
  for(let i=0;i<loop.length;i++){
   let j=(i+1)%loop.length
   tri(low[i],low[j],high[j]);tri(low[i],high[j],high[i])
   if(i>0&&j){tri(high[0],high[i],high[j]);tri(low[0],low[j],low[i])}
  }
 }
 function box(x,y,z,w,d,h,c,rot=0){
  const a=Math.cos(rot),b=Math.sin(rot)
  prism([[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,t])=>[x+(s*w*a-t*d*b)/2,y+(s*w*b+t*d*a)/2]),z,h,c)
 }
 function cyl(x,y,z,r,h,c,n=12){
  prism(Array.from({length:n},(_,i)=>[x+r*Math.cos(i*2*Math.PI/n),y+r*Math.sin(i*2*Math.PI/n)]),z,h,c)
 }
 const {bench,racks,cell,reception,plant,meeting,camera}=fixtures({box,cyl})
 const ash='#8ea4b9',white='#d3e2ee',blue='#243e5b',core='#152f48',glass='#235376',ice='#6acaff',warm='#ffe1a3',silver='#bdcde0'
 // Machined plinth and forecourt
 box(0,0,-.44,14.35,10.3,.4,'#152b42')
 box(0,0,-.26,14.44,10.39,.08,'#4aa3ce')
 box(0,0,-.14,14.37,10.34,.2,'#526a82')
 for(let side of [-1,1]){
   for(let i=0;i<12;i++)box(-6.59+1.2*i,side*4.62,-.042,1.18,1.02,.054,ash)
   for(let i=0;i<8;i++)box(side*6.58,-3.55+1.01*i,-.035,1.06,.99,.055,ash)
 }
 for(let z of [0,3.2,6.4,9.6]){
  box(0,0,z,12.25,8.23,.21,silver)
  box(0,0,z-.117,12.3,8.26,.075,blue)
  if(z>0) {
   for(const y of [-3.91,3.91]){
    box(0,y,z-.21,11.85,.23,.15,white)
    box(0,y,z-.294,11.42,.104,.032,warm)
   }
  }
 }
 for(let j=0;j<3;j++)place(0,0,j*3.2+.106,0,()=>{
  // Lighting, circulation and partition walls
  box(0,0,1.42,11.85,.13,2.86,j===0?'#879eae':'#a5b9cf')
  for(const x of [-5.18,-1.19,2.3,4.47])for(const y of [-2.05,2.05])box(x,y,2.825,1.62,.36,.06,'#fff2ce')
  for(const x of [-5.86,5.86])for(const y of [-3.85,0,3.85])box(x,y,1.49,.25,.25,2.99,white)
  for(const y of [-4,4])for(const x of [-2.25,1.25])box(x,y,1.455,.12,.12,2.95,'#617c92')
  // Curtain wall on the narrower sides, with visible spandrels
  for(const edge of [-1,1]){
   place(edge*5.94,0,0,edge*Math.PI/2,()=>{
     for(let i=0;i<6;i++){
      let x=-3.33+i*1.332
      box(x,0,1.48,1.29,.10,2.91,[glass,'#2a6086','#34749b','#305f81'][((i+3)*17+j*3+(edge===1?1:0))%4])
      box(x,-.058,.36,1.29,.04,.62,blue)
      box(x,-.093,2.51,1.21,.025,.06,(i+j)%5===1?'#f0ce89':'#8bc1d7')
      box(x-.655,-.086,1.48,.074,.15,2.93,'#91acc5')
     }
     box(.01,-.099,.67,7.97,.108,.065,'#6893b1')
     box(.01,-.099,2.61,7.97,.108,.075,'#c1d3df')
   })
  }
  for(const y of [-3.93,3.93])if(j>0) {
   box(0,y,.155,11.65,.12,.29,blue)
   box(0,y,.322,11.7,.126,.041,ice)
  }
  if(j===0){
   // Front entrance, traditional turnstiles and a secure reader
   place(-2.4,-1.95,0,0,reception)
   for(const x of [1.98,3.18,4.38]){
    box(x,-2.8,.52,.27,1.56,1.03,blue)
    box(x,-2.8,1.056,.31,1.6,.12,silver)
    box(x,-3.36,1.134,.22,.35,.053,'#19354b')
    box(x,-3.42,1.167,.13,.14,.021,'#3be3cb')
    box(x,-3.59,.77,.18,.03,.11,'#3be3cb')
    if(x<4)box(x+.6,-2.76,.64,.91,.048,.69,'#5194b7')
   }
   place(5.12,-2.9,0,0,plant)
   place(-5.16,-2.87,0,0,plant)
   box(-2.77,-.12,1.57,3.7,.1,1.72,blue)
   for(let i=0;i<8;i++)box(-4.97+i*.24,-.195,1.54,.11,.1,2.73,'#c99561')
   place(-1.53,2.04,0,Math.PI,cell)
   // Machine control cabinet & HMI
   box(3.83,1.64,1.12,2.48,1.1,2.22,'#6f899e')
   for(const x of [3.25,4.43]){
    box(x,2.215,1.14,1.12,.1,2.09,silver)
    box(x,2.302,1.58,.8,.11,.61,core)
    box(x,2.37,1.58,.64,.035,.44,'#42b5ed')
    for(let i=0;i<3;i++)box(x-.23+i*.23,2.33,1.06,.106,.11,.106,['#24caab',warm,'#d26e45'][i])
   }
  }else if(j===1){
   place(-2.88,-1.98,0,0,bench)
   place(3.18,-1.72,0,0,racks)
   box(1.25,-1.94,1.42,.1,3.72,2.82,ash)
   place(.25,-2.7,0,0,plant)
   place(-3.09,1.96,0,Math.PI,bench)
   place(2.44,1.96,0,Math.PI,bench)
  }else{
   place(-2.36,-2.06,0,0,meeting)
   place(3.37,-2.02,0,0,bench)
   box(-2.42,-.12,1.6,3.42,.16,1.71,core)
   box(-2.42,-.205,1.6,3.23,.02,1.51,'#387bb2')
   place(.85,-2.64,0,0,plant)
   place(-3.05,1.98,0,Math.PI,bench)
   place(2.38,2.03,0,Math.PI,meeting)
   for(const y of [-2.22,2.22])cyl(.19,y,2.75,.38,.115,'#f6f8fa',16)
  }
 })
 for(const side of [-1,1]){
  box(side*6.08,1.75,4.8,.28,.52,9.6,'#37546d')
  box(side*6.24,1.75,4.8,.05,.18,9.6,ice)
  place(side*5.32,-4.16,5.98,0,camera)
  place(side*5.32,4.16,5.98,Math.PI,camera)
  box(side*5.43,-4.57,.13,2.79,.71,.36,blue)
  box(side*5.43,-4.57,.38,2.66,.62,.31,'#307868')
  for(let j=0;j<5;j++)box(side*5.43-1.04+j*.525,-4.56,.52,.49,.53,(j%2?.36:.29),'#399680')
  for(const i of [-1,1]) {
    box(side*6.69,i*3.78,.12,.69,.69,.34,'#637d91')
    cyl(side*6.69,i*3.78,.72,.11,1,'#6a523c',7)
    cyl(side*6.69,i*3.78,1.37,.49,.93,'#287565',7)
    cyl(side*6.69,i*3.78,1.95,.371,.46,'#41a17b',7)
  }
 }
 for(const x of [-5.97,5.97])box(x,0,9.86,.19,8,.32,'#d0dce7')
 for(const y of [-3.95,3.95])box(0,y,9.86,11.97,.15,.31,'#d6e2eb')

 // Cutaway lift shaft on the east face. The landing terminals read staff cards.
 place(6.12,-.5,0,Math.PI/2,()=>{
  box(0,0,4.84,2.9,.28,9.7,core)
  for(const s of [-1,1]){
   box(s*1.37,-.36,4.81,.2,1.2,9.64,'#66829b')
   box(s*1.37,-.97,4.8,.085,.09,9.67,silver)
   box(s*.97,-.32,4.82,.08,.16,9.64,'#a4b6c6')
   box(s*.21,-.263,4.82,.032,.055,9.64,'#8494a0')
  }
  for(let k=0;k<3;k++){
   const z=k*3.2
   box(0,-.39,z+.09,2.82,1.15,.21,silver)
   box(0,-.925,z+3.06,2.85,.12,.19,ash)
   // Reader with LED on each landing
   box(1.39,-1.021,z+1.34,.44,.18,.86,'#16354b')
   box(1.39,-1.123,z+1.48,.31,.046,.35,'#50c3ff')
   box(1.39,-1.123,z+1.15,.22,.05,.081,'#49ebc9')
   box(0,-.975,z+2.9,.67,.075,.256,core)
   box(0,-1.02,z+2.9,.34,.03,.079,k===1?'#76ffc8':'#5284af')
  }
  box(0,-.54,4.66,2.33,.81,2.68,'#6989a3')
  box(0,-.96,4.61,2.19,.09,2.49,'#0c2339')
  for(const s of [-1,1]){
   box(s*.513,-1.016,4.58,.968,.075,2.32,'#a7b9cc')
   box(s*.513,-1.067,4.87,.776,.043,1.19,'#2c6f9c')
   box(s*.513,-1.1,5.38,.776,.04,.055,'#88d1f8')
  }
  box(0,-1.005,5.869,2.32,.092,.079,'#6bf8d1')
 })
 place(0,0,9.71,0,()=>roof({box,cyl}))
 return new Float32Array(faces)
}
export function stl(mesh){
 const buffer=Buffer.alloc(84+mesh.length/27*50)
 buffer.write('NYY - Smart building | architectural study | Z up')
 buffer.writeUInt32LE(mesh.length/27,80)
 for(let i=0,j=84;i<mesh.length;i+=27,j+=50){
  for(const [k,n] of [3,4,5,0,1,2,9,10,11,18,19,20].entries())buffer.writeFloatLE(mesh[i+n],j+4*k)
 }
 return buffer
}
