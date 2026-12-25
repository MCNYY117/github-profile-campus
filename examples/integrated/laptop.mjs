// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
// Same three orthographic axes as the rack. All coordinates in millimetres.
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const rect=(x,y,w,h,fill,r=0,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}" stroke="${stroke}"/>`
const path=(d,stroke,width=1,fill='none',a='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${a}/>`
const place=(x,y,inner)=>`<g transform="translate(${x} ${y})">${inner}</g>`
const type=(x,y,s,size=7,ink='#a3b7cd',w=500)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${ink}" font-weight="${w}">${s}</text>`
function dashboard(){
 const spark='M0 27L6 23L13 24L20 19L26 22L34 11L41 13L48 17L55 8L62 10L70 4L77 7L82 5L90 15L96 13L102 20L107 17L116 19L124 12L132 13L137 5L143 7'
 return `<defs>
 <linearGradient id="l-blue" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#268bff" stop-opacity=".68"/><stop offset="1" stop-color="#1966cc" stop-opacity="0"/></linearGradient>
 <linearGradient id="l-glass" x1="0" x2="1" y1=".15" y2=".6"><stop stop-color="#c7e8ff" stop-opacity=".14"/><stop offset=".53" stop-color="#c7e8ff" stop-opacity=".033"/><stop offset=".54" stop-color="#b5ceeb" stop-opacity="0"/></linearGradient>
 </defs>
 ${rect(0,0,230,123,'#0a1524',1.3)}
 ${path('M0 22H230','#23374b')}
 ${path('M10 13l5-5 5 5-5 5Z','#52afff',1.5,'#215ba0')}
 ${type(26,15.7,'IT 综合管理平台',10,'#eaf4ff',650)}
 ${type(185,15,'NYY',8,'#849fb9',700)}
 <circle cx="214" cy="12" r="2.7" fill="#61dfad"/>
 ${place(10,28,`${type(0,8,'网络流量',7.2,'#ccdcec')}${times(4,i=>path('M0 '+(16+i*9)+'h143','#27394b',.65))}
  <g transform="translate(0 13)">${path(spark+'V30H0Z','none',0,'url(#l-blue)')}${path(spark,'#54adff',1.55)}
  <circle cx="143" cy="7" r="2.1" fill="#a1d6ff"/></g>`)}
 ${place(173,28,`${type(8,8,'终端状态',7.2,'#ccdcec')}
 <g transform="translate(22 29) rotate(-90)" fill="none" stroke-width="5.5"><circle r="13" stroke="#2b455f"/><circle r="13" stroke="#519ffc" stroke-dasharray="50 82"/><circle r="13" stroke="#64d4bb" stroke-dasharray="20 82" stroke-dashoffset="-53"/></g>`)}
 ${path('M9 80H220','#29394b',.88)}
 ${['接口服务','业务系统','设备监控'].map((t,i)=>place(10+i*72,87,`${type(0,7,t)}${times(13,j=>rect(j*4.65,14,3.4,10,j>10-i?'#304155':i===2?'#4296fb':'#59ceb1',.8))}`)).join('')}
 ${rect(0,0,230,123,'url(#l-glass)',1)}
 `
}
function keybed(){
 const layout=[[12,12,12,12,12,12,12,12,12,12,12,12,14,14,14],[11,...Array(12).fill(12),23],[19,...Array(11).fill(12),24],[22,...Array(10).fill(12),34],[26,...Array(10).fill(12),30],[16,14,14,16,63,14,14,14,10,10,10]]
 return `${rect(10,9,224,64,'#526073',3,'#cdd3dd')}${layout.map((sizes,r)=>{
 let x=0,scale=220/sizes.reduce((a,b)=>a+b,0)
 return sizes.map(n=>{
  const w=n*scale, h=r===0?6:9,xx=x+12,y=11+r*10.5-(r===0?0:3)
  x+=w
  return place(+xx.toFixed(2),y,`${rect(0,0,+(w-1.4).toFixed(2),h,'#17212a',1.2)}${path('M1 1H'+(w-2.4).toFixed(1),'#526073',.7)}${path('M3 4h'+(n>16?4:1.8),'#88939e',.85)}`)
 }).join('')
 }).join('')}
 ${rect(79,77,86,30,'#9aa9bb',2,'#667582')}
 ${path('M80 108h84','#edf2f6',.9)}
 `
}
export function laptop(light){
 return `<g stroke-linejoin="round">
 <path d="M-178 439 67 492 168 435-75 376Z" opacity="${light?.26:.55}" fill="#000812" filter="url(#r-soft)"/>
 <g transform="matrix(-.76 .415 0 1 159 429)">
  <path d="M0 0H110V5L108 7H3L0 4Z" fill="url(#r-side)" stroke="#495a6c"/>
  ${rect(14,0,23,8,'#122230',1,'#526279')}
  ${rect(47,1,14,4,'#0d151f',.75,'#798797')}
  ${rect(69,2,10,2.5,'#0b1721',1)}
  ${rect(102,2,3,2,'#57dfa8',.75)}
 </g>
 <g transform="matrix(1 .205 0 1 -168.6 424.65)">
  <path d="M0 0H244V4Q244 8 237 8H7Q0 8 0 4Z" fill="url(#r-steel)" stroke="#405266"/>
  ${path('M0 1H244','#e4ecf6',.8)}${path('M94 1q1 3 6 3h44q4 0 6-3','#596573',1,'#627080')}
 </g>
 <g transform="matrix(1 .205 -.76 .415 -85 379)">
  ${rect(0,0,244,110,'url(#r-top)',2,'#c1cddb')}
  ${rect(0,0,244,110,'url(#r-steelGrain)',2)}
  ${keybed()}
 </g>
 <g transform="matrix(1 .205 -.113475 1 -69 238)">
  ${rect(3,-2,244,141,'#718397',6,'#a0b2c7')}
  ${rect(0,0,244,141,'#142131',6,'#a6b2bf')}
  ${rect(2,2,240,137,'#050a10',5)}
  ${place(7,7,dashboard())}
  <circle cx="122" cy="3.6" r="1.25" fill="#54708a"/>
  ${[14,201].map(x=>rect(x,138,29,4.7,'url(#r-steel)',1.2,'#10181f')).join('')}
 </g>
 <g transform="translate(140 443)">
  <path d="M-8 0 4-6l12 2 5-1 18 4 7 5-4 6-18-2-10 2-15-2Z" fill="#134889" stroke="#0e3768"/>
  <path d="M-8 0 4-6l12 2 5-1 17 4-9 6-10 1-8-2Z" fill="#72bcff"/>
  <path d="M11 4 21-5 35-2 41 2 45 2V11L34 9 28 11 11 9Z" fill="url(#r-plug)" stroke="#134e98"/>
  ${path('M16 10V4L25-4m-4 14V5l9-8m-4 14V6l9-8','#194c85',1.5)}
 </g>
 </g>`
}
