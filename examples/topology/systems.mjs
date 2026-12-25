// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
const title='#e5f0fb', ink='#c4d4e5', cyan='#65dacf',blue='#7fbbff'
export const tr=(x,y,html)=>`<g transform="translate(${x} ${y})">${html}</g>`
export const text=(x,y,s,size=18,color=title,bold=500,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${bold}" fill="${color}">${s}</text>`
function box(x,y,w,h,bg='#101f32',border='#2e465e',r=7){
 return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${bg}" stroke="${border}" stroke-width="1.35"/>`
}
function wire(x,y,to,colour=blue,delay=0){
 return `<g fill="${colour}"><path d="M${x} ${y}V${to}" stroke="${colour}" stroke-width="1.6" opacity=".62"/>
 <circle cx="${x}" cy="${y}" r="2.45"/><circle cx="${x}" cy="${to}" r="2.45"/>
 <path d="M${x} ${y}V${to}" pathLength="100" class="intGlow" stroke="#dbf9ff" stroke-width="2.65" stroke-linecap="round" stroke-dasharray="24 135" style="animation-delay:-${delay}s"/></g>`
}
const icon={
 layers:'M1 7 12 1 23 7 12 13 1 7ZM1 12 12 18 23 12M1 17 12 23 23 17',
 workflows:'M1 3H9V10H1ZM15 14H23V21H15ZM5 10V17.5H14M9 6H19V14',
 grid:'M1 2H10V11H1ZM15 2H23V11H15ZM1 15H10V23H1ZM15 15H23V23H15Z',
 tower:'M2 22H23M5 22V5L15 1V22M15 9H21V22M9 8H11M9 13H11M9 18H11',
 cube:'M1 6 12 1 23 6 23 18 12 23 1 18ZM1 6 12 12 23 6M12 12V23'
}
export function symbol(x,y,key,c=blue,k=1){
 return `<path d="${icon[key]}" transform="translate(${x} ${y}) scale(${k})" stroke="${c}" fill="none" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"/>`
}
export function systems(m){
 const bar=`<style>
 @keyframes intTx{0%{stroke-dashoffset:32}55%,100%{stroke-dashoffset:-111}}
 .intGlow{animation:intTx 2s ease-in-out infinite alternate}
 @media (prefers-reduced-motion:reduce){.intGlow{display:none}}
 </style>`
 if(m){
  return bar+
  box(0,0,216,88,'#10283b','#32658c')+text(108,32,'企业自建平台',22,title,630)+text(108,65,'IT 综合管理 · 自研应用',18,ink)+
  box(0,104,98,66)+text(49,131,'HR',20,blue,650)+text(49,156,'人力资源',17,ink)+
  box(118,104,98,66)+text(167,131,'CRM',20,blue,650)+text(167,156,'客户关系',17,ink)+
  box(236,0,98,66)+text(285,27,'MES',20,cyan,650)+text(285,53,'生产执行',17,ink)+
  box(354,0,98,66)+text(403,27,'WMS',20,cyan,650)+text(403,53,'仓储管理',17,ink)+
  box(236,88,216,82,'#0e2a32','#2c686c')+text(344,119,'ERP',22,cyan,700)+text(344,151,'生产 · 库存 · 固定资产',18,ink)+
  box(0,195,452,56,'#122f51','#397bc0')+text(28,231,'OA',24,blue,700,'start')+text(257,231,'协同办公　·　业务单据　·　流程审批',19,title,550)+
  wire(49,170,195)+wire(167,170,195,blue,.6)+wire(108,88,195,blue,.3)+wire(344,170,195,blue,.8)+wire(285,66,88,cyan,1.3)+wire(403,66,88,cyan,1.55)
 }
 return bar+box(0,0,258,100,'#10263a','#34638b')+symbol(41,20,'layers',blue)+text(145,40,'企业自建平台',22,title,650)+text(129,77,'IT 综合管理  ·  自研应用',18,ink)+
 box(278,0,128,100)+text(342,42,'HR',24,blue,680)+text(342,76,'人力资源',18,ink)+
 box(426,0,128,100)+text(490,42,'CRM',24,blue,680)+text(490,76,'客户关系',18,ink)+
 box(574,0,167,38)+text(592,26,'MES',18,cyan,650,'start')+text(689,26,'生产执行',17,ink)+
 box(759,0,169,38)+text(775,26,'WMS',18,cyan,650,'start')+text(876,26,'仓储管理',17,ink)+
 box(574,57,354,43,'#0d2a33','#307372')+text(594,86,'ERP',21,cyan,680,'start')+text(790,85,'生产   ·   库存   ·   固定资产',18,title)+
 box(0,122,928,49,'#122e4c','#3877b8')+symbol(268,135,'workflows',blue)+text(328,155,'OA',23,blue,700)+text(521,154,'协同办公　·　业务单据　·　流程审批',19,title,570)+
 wire(129,100,122)+wire(342,100,122,blue,1.3)+wire(490,100,122,blue,.2)+wire(751,100,122,blue,.7)+wire(657,38,57,cyan,1.3)+wire(843,38,57,cyan,1.6)
}
