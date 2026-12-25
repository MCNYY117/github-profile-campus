// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
// Offline projection pass. Run with Node and playwright-core.
import {writeFileSync,mkdirSync} from 'node:fs'
import {createRequire} from 'node:module'
import {geometry} from './campus.mjs'
import {lens,track,timeline} from './lens.mjs'
import {setup} from './engine.mjs'
const {chromium}=createRequire(import.meta.url)('playwright-core')
const dir=new URL('./frames/',import.meta.url)
mkdirSync(dir,{recursive:true})
const mesh=geometry()
const b=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined,args:['--enable-unsafe-swiftshader']})
try{
 const p=await b.newPage()
 await p.setContent('<canvas id="building" width="920" height="920"></canvas>')
 await p.addScriptTag({content:setup.toString()})
 await p.evaluate(src=>{
  const m=atob(src), m8=new Uint8Array(m.length)
  for(let i=0;i<m.length;i++)m8[i]=m.charCodeAt(i)
  window.project=setup(document.getElementById('building'),new Float32Array(m8.buffer))
 },Buffer.from(mesh.buffer).toString('base64'))
 let size=0
 const {cuts}=timeline(track)
 const views=cuts.flatMap(({frames,first},k)=>Array.from({length:frames},(_,step)=>({i:first+step,step,phase:k+step/frames})))
 for(const {i,step,phase} of views.sort((a,b)=>a.step-b.step)){
  const hold=step===0
  if(!hold&&process.argv.includes('--sample'))break
  const out=new URL(i+'.webp',dir)
  const data=await p.evaluate(({pose,hold})=>{
    const main=document.getElementById('building')
    project(...pose)
    const flat=document.createElement('canvas')
    flat.width=flat.height=hold?640:288
    const g=flat.getContext('2d')
    g.imageSmoothingQuality='high'
    g.drawImage(main,0,0,flat.width,flat.height)
    return flat.toDataURL('image/webp',hold?.95:.73).split(',')[1]
  },{pose:lens(phase),hold})
  const bytes=Buffer.from(data,'base64')
  size+=bytes.length
  writeFileSync(out,bytes)
  if(hold && process.argv.includes('--sample'))writeFileSync(new URL(i+'.png',dir),Buffer.from(await p.evaluate(()=>document.querySelector('canvas').toDataURL().split(',')[1]),'base64'))
 }
 console.log('Geometry',mesh.length/27,'triangles, frames',size)
}finally{await b.close()}
