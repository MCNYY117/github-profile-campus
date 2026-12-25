// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
import {readFileSync,writeFileSync} from 'node:fs'
import {viewer} from './viewer.mjs'
import {materials} from './model.mjs'
const file=n=>new URL(n,import.meta.url)
const text=n=>readFileSync(file(n),'utf8')
const embed=name=>`<template id="${name}">${text(name+'.svg')}</template>`
const html=`<!doctype html>
<html lang="zh-CN">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>NYY · 企业 IT 经理</title>
<style>
*{box-sizing:border-box}body{--outer:#080b10;--bg:#0d1117;--fg:#ecf1f6;--sub:#9faebe;--edge:#283441;--accent:#80bdff;--wash:#172535;background:var(--outer);color:var(--fg);margin:0;font:15px/1.7 "Segoe UI","PingFang SC","Microsoft YaHei",sans-serif}
body.light{--outer:#f5f7f9;--bg:#fff;--fg:#202936;--sub:#525f73;--edge:#dce2e9;--accent:#0564bc;--wash:#e6f2fd}
a{color:var(--accent)}
button{color:var(--sub);background:none;border:none;font:inherit;cursor:pointer;border-radius:6px;min-height:34px}
button:hover,button[aria-pressed=true]{background:var(--wash);color:var(--accent)}
:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
#page{width:min(988px,calc(100% - 44px));margin:clamp(20px,7vh,90px) auto 40px}
#page.small{max-width:390px}
#sheet{background:var(--bg);border:1px solid var(--edge);border-radius:14px;overflow:hidden;padding:14px 21px 4px}
#identity{display:block;transition:filter .15s;border-radius:12px}#identity:hover{filter:brightness(1.055)}#identity svg{width:100%;height:auto;display:block}
#actions{display:flex;align-items:center;gap:4px;margin-bottom:6px;justify-content:end}
#actions button,dialog header button{display:flex;align-items:center;justify-content:center;gap:8px;padding:0 8px}
#actions svg,dialog header svg{width:18px;height:18px;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;fill:none}
.small #sheet{padding:10px 9px 2px}
dialog{background:var(--bg);color:var(--fg);border:1px solid var(--edge);width:min(94vw,900px);max-height:94dvh;padding:0;overflow:auto;border-radius:16px;overscroll-behavior:contain}
dialog::backdrop{background:#02060ccb;backdrop-filter:blur(5px)}
dialog header{display:flex;align-items:center;gap:6px;margin:12px 13px 0 22px}
dialog header b{font-size:16px;font-weight:600;margin-right:auto}
dialog header button{font-size:14px}
dialog header [aria-pressed=true]{background:none}
#stage{width:100%;height:min(68dvh,83vw,681px);background:radial-gradient(ellipse at center,var(--wash),transparent 74%);position:relative}
canvas{display:block;width:100%;height:100%}
#hint{font-size:13px;color:var(--sub);text-align:center;padding:8px 15px 17px;margin:0}
#fail{text-align:center;padding:20px}
body:has(dialog[open]){overflow:hidden}
@media(max-width:700px){#page{width:calc(100% - 20px);margin-top:12px}#actions #size{display:none}dialog header{margin:10px 8px 2px 12px;gap:1px}dialog header b{font-size:14px}dialog header button{font-size:12px;min-height:34px;padding:0 5px}#hint{font-size:12px}}
@media(prefers-reduced-motion:reduce){#actions #motion{display:none}*{transition:none!important}}
</style></head>
<body>
<main id="page">
<div id="actions" role="toolbar" aria-label="本地预览设置">
 <button id="size" aria-label="预览手机版" title="预览手机版" aria-pressed="false"><svg viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="2.5"/><path d="M11 19h2"/></svg></button>
 <button id="scheme" aria-label="切换浅色" title="切换浅色"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path fill="currentColor" stroke="none" d="M12 3.5a8.5 8.5 0 0 0 0 17Z"/></svg></button>
 <button id="motion" aria-label="暂停动效" title="暂停动效"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></button>
</div>
<section id="sheet" aria-label="NYY 的 GitHub 主页预览">
<a id="identity" href="network.stl" aria-haspopup="dialog" aria-label="${text('README.md').match(/alt="([^"]+)"/)[1]}"></a>
</section>
</main>
<dialog id="model" aria-labelledby="modelName">
<header><b id="modelName">3D 接线模型</b>
 <button id="tint" aria-pressed="true" title="切换本地配色">接线配色</button>
 <button id="reset" aria-label="复位" title="复位"><svg viewBox="0 0 24 24"><path d="M4 6v5h5M4 11a8 8 0 1 1 1 6"/></svg></button>
 <button id="exit" aria-label="关闭" title="关闭"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
</header>
<div id="stage"><canvas id="gears" aria-label="设备三维模型。拖动或使用方向键旋转，双击复位"></canvas></div>
<p id="hint">拖动旋转　·　滚轮或双指缩放　·　双击复位</p>
<p id="fail" hidden>浏览器未启用 WebGL。<a id="download" download="network.stl">保存 STL 模型</a></p>
</dialog>
${['profile','profile-light','profile-mobile','profile-mobile-light'].map(embed).join('\n')}
<script>
${viewer}
const el=id=>document.getElementById(id),panel=el('page'),small=matchMedia('(max-width:700px)')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
let phone=false,stopped=false,light=false
function hint(id,caption){el(id).title=caption;el(id).setAttribute('aria-label',caption)}
function play(){
 for(const a of panel.getAnimations({subtree:true})){
   if(a instanceof CSSAnimation){
     if(stopped||el('model').open)a.pause()
     else if(a.playState==='paused')a.play()
   }
 }
 hint('motion',stopped?'继续播放':'暂停动效')
 el('motion').querySelector('path').setAttribute('d',stopped?'M7 4 19 12 7 20Z':'M8 5v14M16 5v14')
}
function draw(){
 const narrow=phone||small.matches,suffix=narrow?'-mobile':''
 panel.classList.toggle('small',narrow)
 document.body.classList.toggle('light',light)
 el('identity').replaceChildren(el('profile'+suffix+(light?'-light':'')).content.cloneNode(true))
 hint('scheme',light?'切换深色':'切换浅色')
 hint('size',phone?'预览桌面版':'预览手机版')
 el('size').setAttribute('aria-pressed',String(phone))
 play()
}
el('scheme').onclick=()=>{light=!light;draw()}
el('motion').onclick=()=>{stopped=!stopped;play()}
el('size').onclick=()=>{phone=!phone;draw()}
const win=el('model'),src='${readFileSync(file('network.stl')).toString('base64')}',colors=${JSON.stringify(materials)}
let orbit,tinted=true
el('identity').onclick=event=>{
 event.preventDefault()
 win.showModal();play()
 try{
   if(!orbit)orbit=startModel(el('gears'),src,colors)
   orbit.reset()
   el('gears').focus({preventScroll:true})
 }catch(err){
   console.warn(err)
   el('stage').hidden=true;el('stage').style.display='none'
   for(const id of ['hint','tint','reset'])el(id).style.display='none'
   el('fail').hidden=false
   el('download').href='data:model/stl;base64,'+src
 }
}
el('exit').onclick=()=>win.close()
el('reset').onclick=()=>orbit?.reset()
el('tint').onclick=()=>{tinted=!tinted;orbit?.setColor(tinted);el('tint').setAttribute('aria-pressed',String(tinted))}
win.addEventListener('close',play)
win.onclick=e=>{if(e.target===win){const b=win.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)win.close()}}
small.addEventListener('change',draw);reduced.addEventListener('change',play)
draw()
</script>
</body>
</html>`
writeFileSync(file('NYY-preview.html'),html,'utf8')
