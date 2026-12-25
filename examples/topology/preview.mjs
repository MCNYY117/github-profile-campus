// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
import {compose,save} from './build.mjs'
import {readFileSync} from 'node:fs'
import {geometry} from './campus.mjs'
import {roof} from './roof.mjs'
import {fixtures} from './fixtures.mjs'
import {setup} from './engine.mjs'
const fallback=Array.from({length:60},(_,i)=>readFileSync(new URL('./frames/'+(i*2)+'.webp',import.meta.url)).toString('base64'))
const html=`<!doctype html>
<html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>NYY · 智能楼宇</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#080c12;color:#d4e5f7;font:14px/1.5 "Segoe UI","Microsoft YaHei",sans-serif}
main{width:min(942px,100% - 30px);margin:12px auto 36px}
nav{display:flex;justify-content:flex-end;gap:8px;padding:2px 0 9px;align-items:center}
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
#exit,#prev,#next{display:none}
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
</style></head><body>
<main id="ui">
<nav aria-label="预览控制">
<button id="size" aria-pressed="false">手机预览</button>
<button id="prev" aria-label="上一个角度">←</button>
<button id="pause">暂停动效</button>
<button id="next" aria-label="下一个角度">→</button>
<button id="enlargeNet">放大拓扑</button>
<button id="expand">放大楼宇</button>
<button id="exit">返回主页</button>
</nav>
<div id="stage">
<div id="drag" tabindex="0" role="slider" aria-label="楼宇视角，拖动旋转，方向键切换，回车放大" aria-valuemin="1" aria-valuemax="4"></div>
<button id="net" title="放大网络拓扑" aria-label="放大网络拓扑"></button>
<button id="zoom" title="放大查看楼宇" aria-label="放大查看楼宇"></button>
</div>
</main>
<template id="wide">${compose(false,'preview')}</template>
<template id="phone">${compose(true,'preview')}</template>
<script>
${fixtures.toString()}
${roof.toString()}
${geometry.toString()}
${setup.toString()}
const byId=s=>document.getElementById(s), ui=byId('ui'), stage=byId('stage'), drag=byId('drag'), small=matchMedia('(max-width:680px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
const fallback=${JSON.stringify(fallback)}
const mesh=geometry(), pictures=[]
const board=document.createElement('canvas')
board.width=board.height=812;board.id='building';board.style.cssText='display:block;width:100%;height:100%'
let render,webgl=true
try{render=setup(board,mesh)}catch(e){webgl=false}
let phone=false,zoom=false,network=false,paused=reduce.matches,offset=0,angle=30,tour=0,travel=null,active=null,last=performance.now(),lastPaint=-1,oldY=0,hold=0
let svg,caps,narrow
function refresh(){
 const narrowNow=small.matches||phone
 if(narrow!==narrowNow){
  narrow=narrowNow;ui.classList.toggle('small',narrow)
  svg?.remove()
  stage.prepend(byId(narrow?'phone':'wide').content.cloneNode(true))
  svg=stage.querySelector('svg')
  caps=[...svg.querySelectorAll('.callout')]
  svg.querySelector('foreignObject').replaceChildren(board)
  if(webgl)byId('fallback').style.display='none'
  else board.style.visibility='hidden'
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
 byId('size').textContent=phone?'桌面预览':'手机预览'
 byId('size').setAttribute('aria-pressed',String(phone))
 byId('expand').style.display=zoom?'none':''
 sync();paint(true)
}
function sync(){
 byId('pause').textContent=paused?'播放动效':'暂停动效'
 for(const a of stage.getAnimations({subtree:true})){
  if(paused)a.pause()
  else if(a.playState==='paused')a.play()
 }
}
function paint(force=false){
 if(!force&&Math.abs(angle-lastPaint)<.02)return
 lastPaint=angle
 if(webgl)render(angle,19)
 else {
  const n=(Math.round((angle-30)/6)%60+60)%60
  svg.querySelector('#fallback image').setAttributeNS('http://www.w3.org/1999/xlink','href','data:image/webp;base64,'+fallback[n])
 }
 const k=Math.round((angle-30)/90),idx=((k%4)+4)%4
 for(let j=0;j<4;j++)caps[j].style.opacity=j===idx?Math.max(0,1-Math.abs(angle-30-k*90)/12):0
 drag.setAttribute('aria-valuenow',String(idx+1))
 drag.setAttribute('aria-valuetext',[...caps[idx].querySelectorAll('text')].map(t=>t.textContent).join('、'))
}
function snap(target){
 const n=performance.now()
 if(reduce.matches){angle=target;travel=null;paint()}
 else travel={from:angle,to:target,begin:n,ms:Math.min(900,160+Math.abs(target-angle)*5)}
 hold=n+3500
 tour=(target-30)/90*5000
}
function shift(n){snap(30+90*(Math.round(((travel?.to??angle)-30)/90)+n))}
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
function tick(now){
 const dt=Math.max(0,Math.min(80,now-last));last=now
 if(travel){
  const u=Math.min(1,Math.max(0,(now-travel.begin)/travel.ms))
  angle=travel.from+(travel.to-travel.from)*u*u*(3-2*u)
  if(u===1)travel=null
 }else if(!paused&&active===null&&now>hold){
  tour+=dt
  const i=Math.floor(tour/5000),u=Math.max(0,(tour-i*5000-3720)/1280)
  angle=30+90*(i+u*u*(3-2*u))
 }
 paint()
 requestAnimationFrame(tick)
}
byId('size').onclick=()=>{phone=!phone;refresh()}
byId('expand').onclick=byId('zoom').onclick=()=>setZoom(true)
byId('exit').onclick=()=>setZoom(false)
byId('net').onclick=byId('enlargeNet').onclick=()=>setZoom(true,true)
stage.addEventListener('click',e=>{if(network&&!e.target.closest('button'))setZoom(false)})
byId('pause').onclick=()=>{paused=!paused;sync();if(paused&&Math.abs((angle-30)%90)>.1)shift(0)}
byId('prev').onclick=()=>shift(-1);byId('next').onclick=()=>shift(1)
drag.onpointerdown=e=>{
 if(e.button!==0||active)return
 active={id:e.pointerId,x:e.clientX,angle};travel=null
 drag.setPointerCapture(e.pointerId);drag.classList.add('down')
}
drag.onpointermove=e=>{
 if(e.pointerId!==active?.id)return
 angle=active.angle-(e.clientX-active.x)*285/drag.clientWidth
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
 else if(e.key==='Home')snap(30)
 else if(e.key==='Enter')setZoom(!zoom)
 else return
 e.preventDefault()
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')setZoom(false)})
small.addEventListener('change',refresh);reduce.addEventListener('change',()=>{paused=reduce.matches;sync();shift(0)})
refresh();requestAnimationFrame(tick)
</script></body></html>`
save('NYY-preview.html',html)
