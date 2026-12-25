// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
// A two-part miniature facade and access lane. All measurements are in metres.
export function lane({box:B,cyl:C,prism,place,loft,car}){
 const navy='#18324b', steel='#becfdf', white='#edf6fa', dark='#111f2d'
 const tarmac='#3a5065',marker='#bdd0d7',saffron='#f5b541',green='#4be3ad'
 B(0,-7.58,-.44,14.35,4.79,.4,'#152b42')
 B(0,-7.59,-.26,14.44,4.82,.08,'#4aa3ce')
 B(0,-7.59,-.11,14.38,4.82,.21,tarmac)
 for(const sign of [-1,1]){
   const y=-7.59+sign*2.125
   B(0,y,.055,14.35,.52,.13,'#a8b9ca')
   B(0,y-sign*.37,.004,14.31,.05,.012,'#f9c449')
   for(let k=0;k<18;k++)B(k*.78-6.64,y,.146,.73,.32,.05,k%2?steel:'#869cad')
   for(const x of [-6.86,6.85]) {
    B(x,y,.41,.11,.11,.59,navy)
    B(x,y,.68,.16,.16,.17,white)
    B(x,y,.79,.17,.17,.05,navy)
   }
 }
 // Road markings and ground loop
 B(.11,-7.59,.011,.13,3.22,.015,marker)
 for(const x of [-5.45,-.55]){
  for(const y of [-9.05,-6.13])B(x,y,.017,1.16,.086,.019,white)
 }
 for(const x of [4.45,-6.1]){
  B(x-.22,-7.6,.008,1.07,.16,.021,marker)
  prism([[x+.19,-8.01],[x+.94,-7.6],[x+.19,-7.19]],.009,.019,marker)
 }
 for(const x of [2.85,6.05])for(let i=0;i<2;i++) {
   B(x+i*.27,-6.22,.011,.11,.49,.019,marker,.29)
   B(x+i*.27,-8.96,.011,.11,.49,.019,marker,-.29)
 }
 // Solid-state boom barrier with reflective red and white segments
 const gx=1.84,gy=-9.62
 B(gx,gy,.23,.72,.63,.19,navy)
 B(gx,gy,.882,.59,.53,1.23,'#df8125')
 B(gx,gy,1.51,.61,.57,.16,navy)
 B(gx,gy-.28,.93,.43,.043,.84,saffron)
 B(gx-.305,gy,1.32,.045,.43,.21,green)
 B(gx-.342,gy+.12,1.14,.16,.38,.34,navy)
 B(gx-.36,-7.585,1.14,.105,3.82,.157,white)
 for(let i=0;i<6;i++)B(gx-.36,-9.18+i*.62,1.14,.12,.31,.166,'#ef5346')
 B(gx-.36,-7.585,1.029,.089,3.76,.039,navy)
 // Plate camera, illuminator and entry indicator, facing the approaching vehicle
 place(.18,-5.62,0,Math.atan2(-.877,.48),()=>{
   B(0,0,.27,.73,.74,.23,steel)
   B(0,0,1.06,.31,.32,1.59,'#486079')
   B(0,-.14,1.16,.72,.28,.76,navy)
   B(0,-.299,1.16,.585,.044,.621,dark)
   for(let j=0;j<3;j++) B(0,-.333,1.34-j*.18,.429-j*.05,.03,.057,j===0?green:'#62a9f2')
   B(0,-.09,1.95,.79,.61,.45,white)
   B(0,-.404,1.95,.719,.055,.34,dark)
   B(-.155,-.443,1.95,.196,.046,.20,'#2a4d75')
   B(-.16,-.472,1.95,.116,.015,.126,'#5cbaff')
   for(const dx of [.068,.222])for(const z of [1.891,2.022])B(dx,-.45,z,.093,.04,.079,'#fff1af')
   B(0,-.139,2.198,.86,.81,.07,steel)
 })
 for(const x of [-.73,2.8,5.68]){
   C(x,-9.7,.474,.099,.625,saffron,10)
   C(x,-9.7,.561,.101,.106,navy,10)
 }
 place(-2.88,-7.59,.02,0,()=>car({box:B,cyl:C,prism,place,loft}))
}
