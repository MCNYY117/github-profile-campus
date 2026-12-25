// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
import {rack,terminalLink} from './rack.mjs'
import {laptop} from './laptop.mjs'
import {writeFileSync} from 'node:fs'
const save=(name,s)=>writeFileSync(new URL(name,import.meta.url),s.trim()+'\n')
const font="'Segoe UI','PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif"
const svg=(w,h,body,desc)=>`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" font-family="${font}" role="img" aria-labelledby="netTitle netDesc">
<title id="netTitle">NYY · 企业 IT 经理</title>
<desc id="netDesc">${desc}</desc>
${body}
</svg>`
const scene=light=>rack(light)+terminalLink()+laptop(light)
const desc='光纤从配线盒接入防火墙，蓝色跳线依次连接核心交换机、接入交换机和办公电脑。'

function hero(l,p){
 const ink=l?'#151e2b':'#f0f4f8',txt=l?'#293749':'#cfdae5',soft=l?'#4a5d73':'#a3b4c7',line=l?'#dbe2ea':'#283644'
 const t=(x,y,size,s,color=txt,weight=400,attr='')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" ${attr}>${s}</text>`
 const x=p?12:14
 const rows=[
   ['基础设施','园区网络 · 弱电工程 · 防火墙 · 网络分区'],
   ['信息安全','AD 域 · 零信任 · 终端管控 · 访问控制'],
   ['业务系统',p?'HR · OA · CRM · ERP · MES · WMS':'HR · OA · CRM · ERP · MES · WMS · 自建平台'],
   ['平台运维',p?'Windows · Linux · Docker · Nginx':'Windows Server · Linux · Docker · Nginx'],
   ['工具开发','Python · TypeScript · C# · PHP']
 ]
 const accent=l?'#0565c6':'#79bcff'
 const cue=`<g transform="translate(${p?'22 226':'814 507'})"><g fill="none" stroke="${accent}" stroke-width="1.8" stroke-linejoin="round">
 <path d="M0-12 11-18 22-12V1L11 7 0 1Z M0-12 11-6 22-12M11-6V7"/></g>
 ${t(35,2,p?24:21,'查看 3D 接线模型',accent,500)}
 <path d="M${p?231:209} 1l13-13m-11 0h11v11" fill="none" stroke="${accent}" stroke-linecap="round" stroke-width="2"/></g>`
 const copy=`<g transform="translate(${x} 0)">
 ${t(-4,p?105:111,p?87:100,'NYY',ink,740,'letter-spacing="-4" font-family="Segoe UI,Arial,sans-serif"')}
 ${t(p?0:222,p?165:106,38,'企业 IT 经理',ink,600)}
 ${t(0,p?314:185,p?26:25,'专注中大型企业信息化架构、信息安全与系统集成。')}
 ${t(0,p?366:237,p?26:24,p?'用 Vibe Coding 打通系统，借助 AI 做原型、写接口。':'用 Vibe Coding 打通业务系统，借助 AI 开发原型与接口。',soft)}
 <path d="M0 ${p?412:281}h${p?602:585}" stroke="${line}" stroke-width="1.4"/>
 ${rows.map(([k,v],i)=>t(0,(p?470:333)+(p?55:44)*i,p?27:22,k,ink,600)+t(p?137:127,(p?470:333)+(p?55:44)*i,p?26:22,v,txt)).join('')}
 </g>`
 return svg(p?640:1200,p?740:558,
 `<rect width="100%" height="100%" fill="${l?'#fff':'#0d1117'}" rx="12"/><g transform="translate(${p?'414 54':'824 99'}) scale(${p?.43:.735})">${scene(l)}</g>${copy}${cue}`,
 [desc,'中大型企业信息化架构、信息安全与系统集成。',...rows.map(r=>r.join(' '))].join(' '))
}
for(const p of [false,true]) for(const l of [false,true]) save('profile'+(p?'-mobile':'')+(l?'-light':'')+'.svg',hero(l,p))

save('README.md',`
<a href="network.stl">
<picture>
  <source media="(max-width: 700px) and (prefers-color-scheme: dark)" srcset="profile-mobile.svg">
  <source media="(max-width: 700px) and (prefers-color-scheme: light)" srcset="profile-mobile-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="profile.svg">
  <source media="(prefers-color-scheme: light)" srcset="profile-light.svg">
  <img src="profile.svg" width="100%" alt="NYY · 企业 IT 经理。专注中大型企业信息化架构、信息安全与系统集成。用 Vibe Coding 打通业务系统，借助 AI 开发原型与接口。熟悉园区网络、弱电工程、防火墙、网络分区、AD 域、零信任与终端管控。业务系统涵盖 HR、OA、CRM、ERP、MES、WMS 与自建平台。常用 Windows Server、Linux、Docker、Nginx、Python、TypeScript、C# 与 PHP。点击查看 3D 接线模型。">
</picture>
</a>
`)
