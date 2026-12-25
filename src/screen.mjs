// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
import {lens,track,timeline} from './lens.mjs'
import {topology} from './topology.mjs'
import {systems,text,tr,symbol} from './systems.mjs'
import {readFileSync} from 'node:fs'
const blue='#7bbcff', mint='#63dbc5', steel='#adc4d9'
export const layouts=[
 {width:1080,height:1102,cx:791,cy:673,size:246,frame:488},
 {width:540,height:1518,cx:270,cy:1010,size:244,frame:554}
]
const pins=[
 [['视频监控',-5.32,-4.42,6.32,-1,-31],['访客管理',-1.0,-2.67,1.60,-1,68],['门禁闸机',3.18,-3.39,1.28,1,42]],
 [['无线覆盖',2.78,-3.43,8.89,-1,-46],['IP 对讲',1.695,-4.562,1.46,-1,64],['智能梯控',6.195,.921,4.65,1,-6]],
 [['工业联网',3.87,2.37,1.67,-1,30],['生产看板',-3.17,3.62,5.14,1,-35],['数据采集',-.59,3.58,1.12,1,73]],
 [['智能会议',-2.12,-2.06,7.45,-1,-46],['数据机房',-3.74,-2.71,4.55,-1,38],['动环监控',-1.12,-3.75,4.99,1,-3]],
 [['车牌识别',-.21,-5.82,1.95,-1,-61],['车辆道闸',1.84,-9.62,1.31,1,42]]
]
export function markers(index,m){
 const [az,pitch,span,ox,oy,oz]=lens(index),theta=az*Math.PI/180,el=pitch*Math.PI/180
 const {cx,cy,size}=layouts[+m]
 return pins[index].map(([label,x,y,z,side,sy],i)=>{
  x-=ox;y-=oy;z-=oz
  const px=cx+((x*Math.cos(theta)+y*Math.sin(theta))*size/span)
  const py=cy-((Math.cos(theta)*y-Math.sin(theta)*x)*Math.sin(el)+z*Math.cos(el))*size/span
  const anchor=cx+(m?134:130)*side,corner=cx+(m?115:112)*side,ay=cy+sy
  const accent=i%2?mint:blue
  const r=5.85,dist=Math.hypot(corner-px,ay-py)
  const path='M'+(px+(corner-px)*r/dist).toFixed(2)+' '+(py+(ay-py)*r/dist).toFixed(2)+'L'+corner+' '+ay+'H'+anchor
  const outline='<path d="'+path+'"/><circle cx="'+px.toFixed(2)+'" cy="'+py.toFixed(2)+'" r="'+r+'"/>'
  return `<g fill="none" stroke="#071728" stroke-opacity=".75" stroke-width="2.95">${outline}</g>
  <g fill="none" stroke="${accent}" stroke-width="1.25">${outline}</g>
  ${text(anchor+7*side,ay+6,label,m?19:17,'#cfe2f4',500,side===1?'start':'end')}`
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
 // Each interval is centred on its sample so playback matches the continuous path.
 const {period,cuts}=timeline(track),duration=period+'ms'
 const percent=f=>(100*f/period).toFixed(6)+'%'
 let css='',pictures=''
 for(const [n,{start,move,end,ms,frames,first}] of cuts.entries()){
  const fade=180
  const leading=n?'0%,'+percent(start)+'{opacity:0}':'0%{opacity:1}'
  css+='@keyframes cap'+n+'{'+leading+percent(start+fade)+','+percent(move-fade)+'{opacity:1}'+percent(move)+',100%{opacity:0}}.view'+n+'{animation:cap'+n+' '+duration+' linear infinite}'
  for(let j=0;j<frames;j++){
   const idx=first+j
   const from=j===0?start:move+(j-.5)*ms/frames,to=j===frames-1?end:move+(j+.5)*ms/frames
   css+='@keyframes f'+idx+'{'+(idx?'0%{visibility:hidden}':'')+percent(from)+'{visibility:visible}'+percent(to)+'{visibility:hidden}}.im'+idx+'{animation:f'+idx+' '+duration+' steps(1,end) infinite}'
   pictures+=frame(idx,'class="turn im'+idx+'"'+(idx?' visibility="hidden"':''))
  }
 }
 const a=cuts[3],b=cuts[4]
 css+='@keyframes depthCue{0%,'+percent(a.move)+',100%{opacity:1}'+percent(a.move+.45*a.ms)+','+percent(b.move+.55*b.ms)+'{opacity:0}}.halo{animation:depthCue '+duration+' linear infinite}'
 return `<style>${css}@media(prefers-reduced-motion:reduce){.halo,.turn,.callout{animation:none!important}.callout:not(.view0){opacity:0}}</style>${pictures}${labels}`
}
export function screen(m,mode){
 const {cx,cy,frame:top}=layouts[+m]
 const center=m?270:540,w=m?504:1000,x=center-w/2,y=m?1473:1058,sep=m?1143:804
 const left=m?44:76, towerX=m?44:576, towerTop=m?838:488
 const rim=`<defs>
 <linearGradient id="rim" x2=".1" y2="1"><stop stop-color="#344555"/><stop offset=".12" stop-color="#1c2936"/><stop offset=".91" stop-color="#141e28"/><stop offset="1" stop-color="#253442"/></linearGradient>
 <linearGradient id="foot" x2="0" y2="1"><stop stop-color="#10161d"/><stop offset="1" stop-color="#495c6c"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="#143656"/><stop offset="1" stop-color="#0b1724"/></radialGradient>
 <pattern id="dotstep" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" fill="#7398bb" opacity=".23"/></pattern>
 </defs>
 ${tr(center,y-2,`<g transform="scale(${m?.73:1} 1)"><path d="M-68-4H68L73 22 129 28H-129L-73 22Z" fill="url(#foot)" stroke="#445365"/><path d="M-126 28H126Q133 28 133 32H-133Q-133 28-126 28Z" fill="#536373" stroke="#758392"/></g>`)}
 <rect x="${x}" y="${top}" width="${w}" height="${y-top}" rx="13" fill="url(#rim)" stroke="#536779" stroke-width="1.7"/>
 <rect x="${x+9}" y="${top+10}" width="${w-18}" height="${y-top-25}" rx="6" fill="#0b1724" stroke="#000913" stroke-width="2.3"/>
 <path d="M${center-16} ${y-7}h32" stroke="#667786" stroke-linecap="round" stroke-width="2"/>
 <circle cx="${x+w-28}" cy="${y-7}" r="2" fill="#70e4bb"/>
 <rect x="${x+11}" y="${top+12}" rx="5" width="${w-22}" height="${sep-top-13}" fill="url(#glow)"/>
 <rect x="${x+11}" y="${top+12}" width="${w-22}" height="${sep-top-13}" fill="url(#dotstep)"/>
 <path d="M${left} ${sep}h${w-(left-x)*2}" stroke="#304155"/>
 <g class="halo"><ellipse cx="${cx}" cy="${cy+87}" rx="${m?113:114}" ry="32" fill="#091620" opacity=".8" stroke="#2b526b"/>
 <ellipse cx="${cx}" cy="${cy+87}" rx="${m?123:124}" ry="36" fill="none" stroke="#2a526c" stroke-dasharray="3 6"/></g>
 <g class="netPanel">
 <path d="${m?'M44 848H496':'M554 520V786'}" stroke="#2c4256" stroke-width="1.25"/>
 ${tr(left,top+28,'<path d="M7 1H17V8H7ZM2 16H10V23H2ZM15 16H23V23H15ZM12 9V12M6 16V12H19V16" fill="none" stroke="#82bfff" stroke-linejoin="round" stroke-width="2"/>')}
 ${text(left+33,top+49,'网络拓扑',22,'#e7f2ff',640,'start')}
 ${tr(m?286:319,top+41,`<path d="M0 0H26" stroke="#7ebdff" stroke-width="2"/><path d="M118 0h26" stroke="#bca7fb" stroke-width="2" stroke-dasharray="4 4"/>${text(33,5,'网络连接',16,'#b8cadc',450,'start')}${text(151,5,'服务关系',16,'#b8cadc',450,'start')}`)}
 ${tr(m?38:72,m?614:558,topology())}</g>
 <g class="buildingHead">${symbol(towerX,towerTop+29,'tower',mint)}${text(towerX+33,towerTop+49,'智慧园区与物联网',22,'#e7f2ff',640,'start')}
 ${symbol(x+w-(mode==='preview'?(m?153:170):(m?167:184)),towerTop+30,'cube','#95b7d1',.82)}
 ${text(x+w-(m?24:36),towerTop+46,mode==='preview'?'旋转 · 放大 ↗':'查看 3D 模型 ↗',m?16:17,'#a7c4dc',500,'end')}</g>
 ${symbol(left,sep+17,'grid',blue,.9)}${text(left+33,sep+35,'业务系统集成',22,'#e7f2ff',640,'start')}
 ${tr(left,sep+52,systems(m))}`
 return rim+globe(m,mode)
}
