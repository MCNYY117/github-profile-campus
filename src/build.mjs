// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
import {mkdirSync,writeFileSync} from 'node:fs'
import {profile} from './profile.mjs'
import {geometry,stl} from './campus.mjs'
import {hardware,compactHardware} from './hardware.mjs'
import {layouts,screen} from './screen.mjs'

const out=new URL('../dist/',import.meta.url)
const deployment=new URL('profile/',out)
mkdirSync(deployment,{recursive:true})
export const save=(file,source,dir=deployment)=>writeFileSync(
  new URL(file,dir),source.trim().replace(/[ \t]+$/gm,'')+'\n')
export const savePreview=source=>save('NYY-preview.html',source,out)
const title=profile.name+' · '+profile.role
export const alt=title+'。'+profile.description
writeFileSync(new URL('smart-campus.stl',deployment),stl(geometry()))

export function compose(m=false,mode='github'){
 const {width,height}=layouts[+m]
 return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" font-family="'Segoe UI','PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif" role="img" aria-labelledby="title desc"${mode==='still'?' class="reduced"':''}>
 <title id="title">${title}</title><desc id="desc">${alt}</desc>
 <rect width="100%" height="100%" rx="13" fill="#0d1117"/>
 ${screen(m,mode)}
 ${m?compactHardware():hardware()}
 </svg>`
}
// The GitHub picture is always animated. A separate page works without scripts or OS changes.
for (const still of [false,true]){
 const suffix=still?'-still':''
 const mode=still?'still':'github'
 for (const m of [false,true]){
  const name=m?'NYY-mobile':'NYY-network'
  save(`${name}${suffix}.svg`,compose(m,mode))
 }
 const link=still?'<a href="README.md">返回动画版</a>':'如需减少动画效果，可<a href="reduced-motion.md">查看静态版</a>。'
 save(still?'reduced-motion.md':'README.md',`<a href="smart-campus.stl">
<picture>
  <source media="(max-width: 680px)" srcset="NYY-mobile${suffix}.svg">
  <img width="100%" src="NYY-network${suffix}.svg" alt="${alt} 点击查看三维园区。">
</picture>
</a>

<p align="center"><sub>${link}</sub></p>`)
}
