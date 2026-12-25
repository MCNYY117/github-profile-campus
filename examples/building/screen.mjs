// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
import {systems,text,tr,symbol} from './systems.mjs'
import {readFileSync} from 'node:fs'
const blue='#7bbcff', mint='#63dbc5', steel='#adc4d9'
export const layouts=[
 {width:1080,height:1048,cx:540,cy:622,size:263,frame:488},
 {width:540,height:1228,cx:270,cy:719,size:250,frame:554}
]
const pins=[
 [['会议系统',-2.43,-1.75,7.87,-1,-40],['视频监控',-5.32,-4.36,6.19,-1,50],['数据机柜',3.2,-2.24,4.58,1,-36],['门禁闸机',3.17,-3.42,1.3,1,58]],
 [['智能梯控',7.19,-.5,4.87,-1,-22],['梯控读卡器',7.24,.89,1.48,-1,73],['视频监控',5.32,4.4,6.21,1,-24]],
 [['智能会议',2.36,2.37,7.53,-1,-34],['机控柜',3.87,2.37,1.55,-1,72],['视频监控',-5.32,4.4,6.19,1,-28],['自动化产线',-2.58,1.48,1.63,1,70]],
 [['室外无线 AP',-5.4,1.68,10.87,-1,-45],['视频监控',-5.32,4.4,6.2,-1,42],['门禁闸机',3.17,-3.42,1.3,1,58]]
]
export function markers(index,m){
 const theta=(30+index*90)*Math.PI/180,el=19*Math.PI/180
 const {cx,cy,size}=layouts[+m]
 return pins[index].map(([label,x,y,z,side,sy],i)=>{
  const px=cx+((x*Math.cos(theta)+y*Math.sin(theta))*size/17.95)
  const py=cy-((Math.cos(theta)*y-Math.sin(theta)*x)*Math.sin(el)+(z-5)*Math.cos(el))*size/17.95
  const anchor=cx+(m?136:208)*side,corner=cx+(m?117:155)*side,ay=cy+sy
  const accent=i%2?mint:blue
  return `<path d="M${px.toFixed(1)} ${py.toFixed(1)}L${corner} ${ay}H${anchor}" fill="none" stroke="#071728" stroke-opacity=".62" stroke-width="3.4"/>
  <path d="M${px.toFixed(1)} ${py.toFixed(1)}L${corner} ${ay}H${anchor}" fill="none" stroke="${accent}" stroke-width="1.45"/>
  <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.3" fill="#081522" stroke="${accent}" stroke-width="1.7"/>
  <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="1.9" fill="#e5fbff"/>
  ${text(anchor+(m?8:15)*side,ay+7,m?label.replace('室外无线 AP','室外 AP').replace('自动化产线','产线机控'):label,m?19:20,'#cfe2f4',500,side===1?'start':'end')}`
 }).join('')
}
const sprite=i=>'data:image/webp;base64,'+readFileSync(new URL('./frames/'+i+'.webp',import.meta.url)).toString('base64')
function globe(m,mode){
 const {cx,cy,size}=layouts[+m]
 const frame=(i,tag)=>`<image x="${cx-size/2}" y="${cy-size/2}" width="${size}" height="${size}" ${tag} xlink:href="${sprite(i)}"/>`
 const labels=pins.map((_,i)=>`<g class="callout view${i}" data-view="${i}">${markers(i,m)}</g>`).join('')
 if(mode==='preview')return `<g id="fallback">${frame(0,'')}</g>
 <foreignObject x="${cx-size/2}" y="${cy-size/2}" width="${size}" height="${size}"><canvas xmlns="http://www.w3.org/1999/xhtml" width="696" height="696" style="width:100%;height:100%;display:block" id="building"></canvas></foreignObject>${labels}`
 if(mode==='still')return frame(0,'')+markers(0,m)
 // Real, orthographic turntable frames. Hold 3.8 s at each labelled angle.
 let css='',pictures=''
 const percent=n=>(n*100/20).toFixed(4)+'%'
 const tick=(n,i)=>n*5+(i===0?0:3.72+1.28*(i-1)/14)
 for(let n=0;n<4;n++){
  css+=`@keyframes cap${n}{${n?'0%,':''}${percent(5*n)}{opacity:${n?0:1}}${percent(5*n+.2)},${percent(5*n+3.48)}{opacity:1}${percent(5*n+3.72)},100%{opacity:0}}.view${n}{animation:cap${n} 20s linear infinite}`
  for(let i=0;i<15;i++){
   const idx=30*n+2*i, start=tick(n,i),end=i===14?(n+1)*5:tick(n,i+1)
   css+=`@keyframes f${idx}{${idx?'0%{visibility:hidden}':''}${percent(start)}{visibility:visible}${percent(end)}{visibility:hidden}}.im${idx}{animation:f${idx} 20s steps(1,end) infinite}`
   pictures+=frame(idx,`class="turn im${idx}"${idx?' visibility="hidden"':''}`)
  }
 }
 return `<style>${css}@media(prefers-reduced-motion:reduce){.turn,.callout{animation:none!important}.callout:not(.view0){opacity:0}}</style>${pictures}${labels}`
}
export function screen(m,mode){
 const {cx,cy,frame:top}=layouts[+m]
 const w=m?504:1000,x=cx-w/2,y=m?1183:1004,sep=m?853:755
 const left=m?44:76
 const rim=`<defs>
 <linearGradient id="rim" x2=".1" y2="1"><stop stop-color="#344555"/><stop offset=".12" stop-color="#1c2936"/><stop offset=".91" stop-color="#141e28"/><stop offset="1" stop-color="#253442"/></linearGradient>
 <linearGradient id="foot" x2="0" y2="1"><stop stop-color="#10161d"/><stop offset="1" stop-color="#495c6c"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="#143656"/><stop offset="1" stop-color="#0b1724"/></radialGradient>
 <pattern id="dotstep" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" fill="#7398bb" opacity=".23"/></pattern>
 </defs>
 ${tr(cx,y-2,`<g transform="scale(${m?.73:1} 1)"><path d="M-68-4H68L73 22 129 28H-129L-73 22Z" fill="url(#foot)" stroke="#445365"/><path d="M-126 28H126Q133 28 133 32H-133Q-133 28-126 28Z" fill="#536373" stroke="#758392"/></g>`)}
 <rect x="${x}" y="${top}" width="${w}" height="${y-top}" rx="13" fill="url(#rim)" stroke="#536779" stroke-width="1.7"/>
 <rect x="${x+9}" y="${top+10}" width="${w-18}" height="${y-top-25}" rx="6" fill="#0b1724" stroke="#000913" stroke-width="2.3"/>
 <path d="M${cx-16} ${y-7}h32" stroke="#667786" stroke-linecap="round" stroke-width="2"/>
 <circle cx="${x+w-28}" cy="${y-7}" r="2" fill="#70e4bb"/>
 <rect x="${x+11}" y="${top+12}" rx="5" width="${w-22}" height="${sep-top-13}" fill="url(#glow)"/>
 <rect x="${x+11}" y="${top+12}" width="${w-22}" height="${sep-top-13}" fill="url(#dotstep)"/>
 <path d="M${left} ${sep}h${w-(left-x)*2}" stroke="#304155"/>
 <ellipse cx="${cx}" cy="${cy+87}" rx="${m?112:158}" ry="32" fill="#091620" opacity=".8" stroke="#2b526b"/>
 <ellipse cx="${cx}" cy="${cy+87}" rx="${m?120:173}" ry="36" fill="none" stroke="#2a526c" stroke-dasharray="3 6"/>
 <g class="buildingHead">${symbol(left,top+29,'tower',mint)}${text(left+33,top+49,'智能楼宇',22,'#e7f2ff',640,'start')}
 ${symbol(x+w-(mode==='preview'?(m?143:161):(m?167:184)),top+30,'cube','#95b7d1',.82)}
 ${text(x+w-(m?24:36),top+46,mode==='preview'?'旋转 · 放大 ↗':'查看 3D 模型 ↗',m?16:17,'#a7c4dc',500,'end')}</g>
 ${symbol(left,sep+17,'grid',blue,.9)}${text(left+33,sep+35,'业务系统集成',22,'#e7f2ff',640,'start')}
 ${tr(left,sep+52,systems(m))}`
 return rim+globe(m,mode)
}
