// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
import {profile} from './profile.mjs'
import {intercom} from './intercom.mjs'
import {lift} from './lift.mjs'
import {compose,savePreview} from './build.mjs'
import {readFileSync} from 'node:fs'
import {geometry} from './campus.mjs'
import {roof} from './roof.mjs'
import {fixtures} from './fixtures.mjs'
import {lens,track,flight,timeline} from './lens.mjs'
import {car} from './car.mjs'
import {lane} from './lane.mjs'
import {setup} from './engine.mjs'
const clock=timeline(track)
const fallback=Array.from({length:clock.count},(_,i)=>readFileSync(new URL('./frames/'+i+'.webp',import.meta.url)).toString('base64'))
const html=`<!doctype html>
<html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${profile.name} · 智慧园区与物联网</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#080c12;color:#d4e5f7;font:14px/1.5 "Segoe UI","Microsoft YaHei",sans-serif}
main{width:min(942px,100% - 30px);margin:12px auto 36px}
nav{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;padding:2px 0 9px;align-items:center}
button{border:0;font:inherit;color:#adbed2;border-radius:6px;cursor:pointer;background:transparent;padding:6px 11px}
button:hover,button[aria-pressed="true"]{background:#172537;color:#8ed2ff}
button:focus-visible,[tabindex]:focus-visible{outline:2px solid #7abfee;outline-offset:-2px}
#stage{position:relative;outline:1px solid #273645;border-radius:12px;background:#0d1117;margin:auto}
#stage>svg{width:100%;height:auto;display:block;overflow:hidden;user-select:none;border-radius:12px}
#drag{position:absolute;touch-action:pan-y pinch-zoom;cursor:grab;user-select:none;-webkit-user-select:none}
#drag.down{cursor:grabbing}
#zoom{position:absolute;border-radius:6px;width:16%;height:3.8%;right:5.85%;top:46%;background:none}
#zoom:hover{background:#92c5ff1c;outline:1px solid #8acbff66}
#zoom:after{content:'';position:absolute;inset:0}
.small #zoom{width:28%;right:7%;height:2.5%;top:56.5%}
.small #stage{max-width:402px}
#stage .callout{pointer-events:none}
#exit,#prev,#next,#pace{display:none}
.zoom:not(.network):not(.reduced) #pace{display:block;margin-right:auto;background:#102032;color:#c1daef;border:1px solid #263d52;border-radius:6px;padding:5px 6px;font:inherit;max-width:36vw}
@media(max-width:680px){.zoom:not(.network) #pace{font-size:12px;padding:5px 2px}}
.zoom #size,.zoom #zoom,.zoom .buildingHead,.zoom #net,.zoom #enlargeNet,.zoom .netPanel{display:none}
.zoom.network .netPanel{display:block}
.zoom.network #drag,.zoom.network #prev,.zoom.network #next{display:none}
#net{position:absolute;cursor:zoom-in;left:5%;top:45.4%;width:46%;height:27%;background:none}
.small #net{left:6%;top:37.2%;width:88%;height:18.45%}
#net:focus-visible{outline:1px solid #84bddd}
#net:hover{background:#6eb7ff06}
.zoom.network #stage{cursor:zoom-out}
.zoom.network.small #stage{cursor:zoom-out}
.zoom #exit,.zoom #prev,.zoom #next{display:block}
.zoom{width:min(1140px,100vw - 24px,145vh)}
.zoom #stage{max-width:none}
.zoom.small{max-width:min(940px,140vh)}
body:has(.zoom){display:flex;align-items:center;justify-content:center;min-height:100dvh}
@media(max-width:680px){main{width:calc(100% - 10px);margin-top:4px}#size{display:none}nav{gap:0}button{padding:6px 8px;font-size:13px}}
.shots{display:none}
.zoom:not(.network) .shots{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:16px auto 4px}
.shots button{font-weight:500}
.shots button[aria-pressed=true]{background:#182e46;color:#90cbff}
@media(max-width:680px){.zoom:not(.network) .shots{gap:1px 3px}.shots button{padding:7px 4px;font-size:12px}}
</style></head><body>
<main id="ui">
<nav aria-label="预览控制">
<button id="size" aria-pressed="false">手机预览</button>
<select id="pace" aria-label="楼宇通信到工业联网和机房与会议的转场时长"><option value="balanced">均衡</option><option value="fast">较快 · 1.24 秒</option><option value="slow">较慢 · 2.6 / 2.4 秒</option></select>
<button id="prev" aria-label="上一个角度">←</button>
<button id="motion" aria-pressed="false" title="关闭灯光闪烁和连线流光，直接切换园区视角">减少动效</button>
<button id="pause">暂停动效</button>
<button id="next" aria-label="下一个角度">→</button>
<button id="enlargeNet">放大拓扑</button>
<button id="expand">放大园区</button>
<button id="exit">返回主页</button>
</nav>
<div id="stage">
<div id="drag" tabindex="0" role="slider" aria-label="园区视角，拖动旋转，方向键切换，回车放大" aria-valuemin="1" aria-valuemax="5"></div>
<button id="net" title="放大网络拓扑" aria-label="放大网络拓扑"></button>
<button id="zoom" title="放大查看园区" aria-label="放大查看园区"></button>
</div>
<div class="shots" role="group" aria-label="选择视角">
<button value="0">访客通行</button><button value="1">楼宇通信</button><button value="2">工业联网</button><button value="3">机房与会议</button><button value="4">车辆入口</button>
</div>
</main>
<template id="wide">${compose(false,'preview')}</template>
<template id="phone">${compose(true,'preview')}</template>
<script>
${intercom.toString()}
${lift.toString()}
${fixtures.toString()}
${roof.toString()}
${car.toString()}
${lane.toString()}
${flight.toString()}
${lens.toString()}
const rates={
 balanced:${JSON.stringify(clock)},
 fast:${JSON.stringify(timeline({...track,ms:[1400,1240,1240,1400,1600]}))},
 slow:${JSON.stringify(timeline({...track,ms:[1400,2600,2400,1400,1600]}))}
}
let clock=rates.balanced
${geometry.toString()}
${setup.toString()}
const byId=s=>document.getElementById(s), ui=byId('ui'), stage=byId('stage'), drag=byId('drag'), small=matchMedia('(max-width:680px)')
const fallback=${JSON.stringify(fallback)}
const mesh=geometry()
const board=document.createElement('canvas')
board.width=board.height=812;board.id='building';board.style.cssText='display:block;width:100%;height:100%'
let render,webgl=true
try{render=setup(board,mesh)}catch(e){webgl=false}
// Use the same calibrated frames if the browser cannot sustain real-time 3D.
const raster=document.createElement('canvas')
raster.width=raster.height=640
raster.style.cssText='width:100%;height:100%;display:block'
const ctx=raster.getContext('2d')
let cached=!webgl,slow=0,shown=-1,request=-1
const sprites=new Map()
const mod=(a,b)=>(a%b+b)%b
if(webgl){
 const gl=board.getContext('webgl'),ext=gl.getExtension('WEBGL_debug_renderer_info')
 if(ext)cached=/SwiftShader|llvmpipe|software|basic render/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
}
function sprite(index){
 const id=mod(index,clock.count)
 if(!sprites.has(id)){
  const img=new Image()
  img.decoding='async'
  img.src='data:image/webp;base64,'+fallback[id]
  sprites.set(id,img)
  img.decode().then(()=>{if(request===id)blit(id,img)}).catch(()=>{})
  if(sprites.size>42)sprites.delete(sprites.keys().next().value)
 }
 return sprites.get(id)
}
function blit(id,img){
 if(shown===id||!img.naturalWidth)return
 ctx.clearRect(0,0,640,640)
 ctx.drawImage(img,0,0,640,640)
 shown=id
 if(cached&&board.isConnected)board.replaceWith(raster)
}
function drawFrames(phase){
 const k=Math.floor(phase),cut=clock.cuts[mod(k,5)]
 const n=mod(cut.first+Math.round((phase-k)*cut.frames),clock.count)
 if(n===request&&shown===n)return
 const reverse=request>=0&&mod(n-request,clock.count)>clock.count/2
 request=n
 const img=sprite(n)
 if(img.complete)blit(n,img)
 for(let j=1;j<=6;j++)sprite(n+j*(reverse?-1:1))
}
let current=lens(0),lastIndex=-1
let phone=false,zoom=false,network=false,paused=false,reduced=false,angle=0,tour=0,travel=null,active=null,last=performance.now(),lastPaint=-1,oldY=0,hold=0
let svg,caps,narrow
function refresh(){
 const narrowNow=small.matches||phone
 if(narrow!==narrowNow){
  narrow=narrowNow;ui.classList.toggle('small',narrow)
  svg?.remove()
  stage.prepend(byId(narrow?'phone':'wide').content.cloneNode(true))
  svg=stage.querySelector('svg')
  caps=[...svg.querySelectorAll('.callout')]
  svg.querySelector('foreignObject').replaceChildren(cached?raster:board)
  byId('fallback').style.display='none'
 }
 const orig=narrow?[0,0,540,1518]:[0,0,1080,1102]
 const enlargement=network?(narrow?[29,573,482,274]:[54,508,499,292]):(narrow?[31,879,478,263]:[558,542,466,260])
 const [x,y,w,h]=zoom?enlargement:orig
 svg.setAttribute('viewBox',[x,y,w,h].join(' '));svg.setAttribute('width',w);svg.setAttribute('height',h)
 const [d,t,b,right]=narrow?[38,890,1142,38]:[556,543,802,53]
 const pct=n=>100*n+'%'
 drag.style.left=zoom?'0':pct(d/w);drag.style.right=zoom?'0':pct(right/w);drag.style.top=zoom?'0':pct(t/h);drag.style.height=zoom?'100%':pct((b-t)/h)
 ui.classList.toggle('zoom',zoom)
 ui.classList.toggle('network',network)
 if(zoom&&!network)selectView()
 byId('size').textContent=phone?'桌面预览':'手机预览'
 byId('size').setAttribute('aria-pressed',String(phone))
 byId('expand').style.display=zoom?'none':''
 if(webgl&&!cached){
  const pixels=Math.round(Math.max(348,Math.min(812,246*stage.clientWidth/w*Math.max(1.56,devicePixelRatio))))
  if(board.width!==pixels)board.width=board.height=pixels
 }
 lastIndex=-1
 sync();paint(true,current)
}
function sync(){
 ui.classList.toggle('reduced',reduced)
 byId('motion').setAttribute('aria-pressed',String(reduced))
 byId('pause').textContent=paused?'播放动效':'暂停动效'
 for(const a of stage.getAnimations({subtree:true})){
  if(paused)a.pause()
  else if(a.playState==='paused')a.play()
 }
}
function paint(force=false,camera=lens(angle)){
 if(!force&&angle===lastPaint)return
 lastPaint=angle
 current=camera
 svg.querySelector('.halo').style.opacity=1-camera[6]
 if(cached)drawFrames(angle)
 else render(...camera)
 const k=Math.round(angle),idx=mod(k,5)
 const target=lens(k)
 const error=Math.max(Math.abs(mod(camera[0]-target[0]+180,360)-180)/2.4,
  Math.abs(camera[2]-target[2])/.32,Math.abs(camera[4]-target[4])/.14,Math.abs(camera[6]-target[6])/.13,
  Math.abs(camera[1]-target[1])/1.1)
 const fade=travel?Math.min(1,Math.abs(angle-k)*7):0
 const opacity=Math.max(0,1-Math.max(error,fade))
 for(let j=0;j<5;j++)caps[j].style.opacity=j===idx?opacity:0
 if(lastIndex!==idx){
  lastIndex=idx
  if(zoom)selectView()
  drag.setAttribute('aria-valuenow',String(idx+1))
  drag.setAttribute('aria-valuetext',[...caps[idx].querySelectorAll('text')].map(t=>t.textContent).join('、'))
 }
}
function selectView(){
 const index=mod(Math.round(angle),5)
 for(const el of document.querySelectorAll('.shots button'))el.setAttribute('aria-pressed',String(Number(el.value)===index))
}
// Advance through motion time, omitting holds for manual navigation.
byId('pace').onchange=e=>{
 const next=rates[e.target.value]
 const i=clock.cuts.findIndex(c=>tour<c.end),a=clock.cuts[i],b=next.cuts[i]
 tour=tour<a.move?b.start+(tour-a.start):b.move+(tour-a.move)*b.ms/a.ms
 clock=next
}
function offset(phase){
 const k=Math.floor(phase),cut=clock.cuts[mod(k,5)]
 return Math.floor(k/5)*clock.motion+cut.offset+(phase-k)*cut.ms
}
function phaseAt(ms,plan){
 const f=mod(ms,plan.motion),i=plan.cuts.findIndex(c=>f<c.offset+c.ms),c=plan.cuts[i]
 return Math.floor(ms/plan.motion)*5+i+(f-c.offset)/c.ms
}
function snap(target){
 const n=performance.now(),dest=lens(target)
 const start=current.slice()
 // Shortest unwrapped yaw, even on a direct jump over two views or across 360 degrees.
 start[0]=dest[0]+mod(start[0]-dest[0]+180,360)-180
 const distance=Math.abs(dest[0]-start[0])
 const fromTime=offset(angle),toTime=offset(target)
 const span=Math.abs(toTime-fromTime)
 const adjacent=Number.isInteger(angle)&&Math.abs(target-angle)===1
 const ms=cached||adjacent?span:Math.max(540+distance*14,Math.abs(start[6]-dest[6])*1500)
 if(reduced||span<.0001){angle=target;travel=null;paint(true,dest)}
 else travel={from:angle,to:target,start,dest,fromTime,toTime,plan:clock,previous:n,elapsed:0,ms:Math.max(150,ms)}
 hold=n+Math.max(3500,ms+600)
 tour=clock.cuts[mod(target,5)].start
}
function shift(n){snap(Math.round(travel?.to??angle)+n)}
function setZoom(next,isNetwork=false){
 if(zoom===next)return
 if(next)oldY=scrollY
 const returnTarget=network?'net':'zoom'
 network=next&&isNetwork
 zoom=next;refresh()
 window.scrollTo(0,zoom?0:oldY)
 if(zoom){hold=performance.now()+4300; (network?byId('exit'):drag).focus({preventScroll:true})}
 else byId(returnTarget).focus({preventScroll:true})
}
function monitorRate(dt){
 if(cached||angle%1===0)return
 slow=dt>95?slow+3:dt>38?slow+1:Math.max(0,slow-1)
 if(slow>=3){
  cached=true
  drawFrames(angle)
 }
}
function tick(now){
 const dt=Math.max(0,Math.min(65,now-last));last=now
 if(travel){
  travel.elapsed+=Math.max(0,Math.min(65,now-travel.previous))
  travel.previous=now
  const u=Math.min(1,travel.elapsed/travel.ms)
  if(Number.isInteger(travel.from)&&Math.abs(travel.to-travel.from)===1)monitorRate(dt)
  const next=travel.to
  angle=cached?phaseAt(travel.fromTime+(travel.toTime-travel.fromTime)*u,travel.plan):travel.from+(next-travel.from)*u
  const camera=cached?lens(angle):flight(travel.start,travel.dest,u)
  if(u===1){angle=next;travel=null}
  paint(true,camera)
 }else if(!paused&&active===null&&now>hold){
  tour=mod(tour+dt,clock.period)
  const i=clock.cuts.findIndex(c=>tour<c.end),cut=clock.cuts[i]
  angle=reduced?i:i+Math.max(0,(tour-cut.move)/cut.ms)
  monitorRate(dt)
  paint()
 }
 requestAnimationFrame(tick)
}
for(const el of document.querySelectorAll('.shots button'))el.onclick=()=>{const target=Number(el.value);snap(target+5*Math.round((angle-target)/5));hold=performance.now()+5500}
byId('size').onclick=()=>{phone=!phone;refresh()}
byId('expand').onclick=byId('zoom').onclick=()=>setZoom(true)
byId('exit').onclick=()=>setZoom(false)
byId('net').onclick=byId('enlargeNet').onclick=()=>setZoom(true,true)
stage.addEventListener('click',e=>{if(network&&!e.target.closest('button'))setZoom(false)})
byId('motion').onclick=()=>{
 reduced=!reduced
 // Start on a labelled view, even if the user switches mid-flight.
 angle=Math.round(travel?.to??angle)
 travel=null
 tour=clock.cuts[mod(angle,5)].start
 sync();paint(true)
}
byId('pause').onclick=()=>{paused=!paused;sync();if(paused&&!travel&&Math.abs(angle-Math.round(angle))>.0005)shift(0)}
byId('prev').onclick=()=>shift(-1);byId('next').onclick=()=>shift(1)
drag.onpointerdown=e=>{
 if(e.button!==0||active)return
 active={id:e.pointerId,x:e.clientX,angle};travel=null
 drag.setPointerCapture(e.pointerId);drag.classList.add('down')
}
drag.onpointermove=e=>{
 if(e.pointerId!==active?.id)return
 angle=active.angle-(e.clientX-active.x)*3.33/drag.clientWidth
 paint()
}
function finish(e){
 if(e.pointerId!==active?.id)return
 const tap=Math.abs(active.x-e.clientX)<4&&e.type==='pointerup'
 active=null;drag.classList.remove('down')
 if(tap&&!zoom){setZoom(true);shift(0)}else shift(tap?1:0)
}
drag.onpointercancel=drag.onpointerup=drag.onlostpointercapture=finish
drag.onkeydown=e=>{
 if(e.key==='ArrowRight')shift(1)
 else if(e.key==='ArrowLeft')shift(-1)
 else if(e.key==='Home')snap(Math.round(angle/5)*5)
 else if(e.key==='End')snap(Math.round((angle-4)/5)*5+4)
 else if(e.key==='Enter')setZoom(!zoom)
 else return
 e.preventDefault()
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')setZoom(false)})
small.addEventListener('change',refresh)
refresh();requestAnimationFrame(tick)
</script></body></html>`
savePreview(html)
