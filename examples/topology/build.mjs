// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
import {writeFileSync} from 'node:fs'
import {hardware,compactHardware} from './hardware.mjs'
import {layouts,screen} from './screen.mjs'
export const save=(file,source)=>writeFileSync(new URL('./'+file,import.meta.url),source.trim()+'\n')
export const alt='NYY · 企业 IT 经理。中大型企业信息化架构、网络安全与系统集成。网络拓扑与智能楼宇。出口防火墙接核心交换机，核心连接接入交换机和服务器区。OA 承接业务单据与流程审批，企业自建平台内含 IT 综合管理与自研应用。ERP 支撑生产、库存和固定资产管理，对接 MES 和 WMS。'
export function compose(m=false,mode='github'){
 const {width,height}=layouts[+m]
 return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" font-family="'Segoe UI','PingFang SC','Microsoft YaHei','Noto Sans CJK SC',sans-serif" role="img" aria-labelledby="title desc">
 <title id="title">NYY · 企业 IT 经理</title><desc id="desc">${alt}</desc>
 <rect width="100%" height="100%" rx="13" fill="#0d1117"/>
 ${screen(m,mode)}
 ${m?compactHardware():hardware()}
 </svg>`
}
for (let m of [false,true])save(m?'NYY-mobile.svg':'NYY-network.svg',compose(m))
save('README.md',`<a href="smart-building.stl">
<picture>
  <source media="(max-width: 680px)" srcset="NYY-mobile.svg">
  <img width="100%" src="NYY-network.svg" alt="${alt} 点击查看三维楼宇。">
</picture>
</a>`)
