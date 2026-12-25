// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
// Rack front elevations. All coordinates in the master 1080 px viewBox.
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const mono="Consolas,'SFMono-Regular','Liberation Mono',monospace"
const metal='#9cadbd'
const text=(x,y,s,size=12,fill=metal,anchor='start',extra='')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${fill}" ${extra}>${s}</text>`
const code=(x,y,s,size=12,fill=metal,anchor='start')=>text(x,y,s,size,fill,anchor,`font-family="${mono}"`)
const at=(x,y,str)=>`<g transform="translate(${x} ${y})">${str}</g>`
const use=(id,x,y)=>`<use xlink:href="#${id}" x="${x}" y="${y}"/>`
const green='#57e0a6',amber='#efbb62',cyan='#50d4e9'
const lamp=(x,y,n,light=green,steady=false)=>`<g transform="translate(${x} ${y})" fill="${light}" ${!steady&&light?`class="hwBlink" style="animation-duration:${[2,2.66667,4,1.6][n%4]}s;animation-delay:-${((n*37)%366)/100}s"`:''}>
  ${light?`<rect x="-3" y="-2.5" width="14" height="9" rx="4" opacity=".08"/><rect x="-1" y="-1" width="10" height="6" rx="2.2" opacity=".15"/>`:''}<rect width="8" height="4" rx="1.2" fill="${light||'#475666'}"/></g>`
const hardwareDefs=`<defs>
  <linearGradient id="hwFace" x2="0" y2="1"><stop stop-color="#24303d"/><stop offset=".09" stop-color="#202a36"/><stop offset=".98" stop-color="#192330"/><stop offset="1" stop-color="#121b25"/></linearGradient>
  <linearGradient id="hwEar" x2="1" y2="0"><stop stop-color="#26323f"/><stop offset=".84" stop-color="#1c2732"/><stop offset="1" stop-color="#131d28"/></linearGradient>
  <linearGradient id="hwBlue" x2="0" y2="1"><stop stop-color="#42cbea"/><stop offset=".7" stop-color="#348de7"/><stop offset="1" stop-color="#56b7f2"/></linearGradient>
  <pattern id="hwVent" width="7" height="6" patternUnits="userSpaceOnUse"><path d="M.5 1.5 2 1h2l1.5.5v3L4 5H2L.5 4.5Z" fill="#0a111a" stroke="#364150" stroke-width=".45"/></pattern>
  <g id="hwBolt"><circle r="7" fill="#111a24" stroke="#3e4d5b"/><circle r="4.8" fill="#364452" stroke="#586672" stroke-width=".75"/><path d="M-2-2 2 2M-2 2 2-2" fill="none" stroke="#161f2a" stroke-width="1.6"/></g>
  <g id="hwRJ">
    <rect x="-15" y="-12" width="30" height="24" rx="1.8" fill="#414f5c" stroke="#84919d"/>
    <path d="M-12-9H12V5H6v2H4v2h-8V7h-2V5h-6z" fill="#070e16" stroke="#121a21"/>
    <path d="M-9.4-6.2H10" stroke="#bdafa0" stroke-width="2.6" stroke-dasharray="1.32 1.18"/>
  </g>
  <g id="hwOptic">
    <rect x="-17" y="-11.5" width="34" height="23" rx="1.5" fill="#526274" stroke="#92a0ab"/>
    <rect x="-14.7" y="-9.4" width="29.4" height="18.8" rx="1.4" fill="#090f16"/>
    <path d="M-8-6H8M-10 5H10" stroke="#4a5a69" stroke-width="1.6"/>
  </g>
  <g id="hwPlug">
    <rect x="-10.5" y="-7.5" width="21" height="14.5" rx="2" fill="#0d395a" stroke="#79cff9"/>
    <path d="M-8.5 4v-8h17v8l-4 12h-9Z" fill="#167ccd" stroke="#50bdfb" stroke-width="1.2"/>
    <path d="M-6.5 5H6.5M-6 8H6M-5 11H5" stroke="#113c67" stroke-width="1.6"/><path d="M-6-1H6" stroke="#c4eaff" stroke-width="2" opacity=".75"/>
  </g>
</defs>
<style>
 @keyframes hwTraffic{from{stroke-dashoffset:24}45%,100%{stroke-dashoffset:-260}}
 @keyframes hwLight{0%,37%,48%,84%,100%{opacity:1}41%,44%,89%,94%{opacity:.26}}
 .hwBlink{animation:hwLight 2s linear infinite}
 .hwTraffic{animation:hwTraffic 4s linear infinite}
 @media (prefers-reduced-motion:reduce){.hwBlink{animation:none}.hwTraffic{animation:none;opacity:0}}
</style>`
function rack(y,h,body){
 let side=`<rect x="0" y="${-h/2}" width="34" height="${h}" rx="4" fill="url(#hwEar)" stroke="#435160"/>${use('hwBolt',17,17-h/2)}${use('hwBolt',17,h/2-17)}`
 return at(40,y,`<rect x="1" y="${-h/2+5}" width="998" height="${h}" rx="7" fill="#050a10" opacity=".68"/>
 ${side}<g transform="translate(1000 0) scale(-1 1)">${side}</g>
 <rect x="34" y="${-h/2}" width="932" height="${h}" rx="3" fill="url(#hwFace)" stroke="#4c5c6a"/>
 <path d="M37 ${-h/2+1}H962" stroke="#8291a0" opacity=".21"/>
 <path d="M158 -26V26M383-26V26" stroke="#405060"/>
 ${use('hwRJ',68,0)}${use('hwRJ',124,0)}${body}`)
}
function mark(type,label,abbr,c){
 const icon=[
  'M0-16 14-11V-1Q14 9 0 17Q-14 9-14-1V-11ZM-6 0l4 4 8-9',
  'M-17-7 0-15 17-7 0 1ZM-17 0 0 8 17 0M-17 7 0 15 17 7',
  'M-5-15H5V-6H-5ZM0-6v6M-12 6V0H12V6M-17 6H-7V15H-17ZM7 6H17V15H7Z'
 ][type]
 return `<path transform="translate(196 0)" d="${icon}" stroke="${c}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 ${text(230,-1,label,21,'#e1eaf2','start','font-weight="600"')}${code(230,19,abbr,13.5,'#9caec1')}`
}
function sys(x){
 return at(x,0,`${lamp(0,-12,1,green,true)}${code(16,-6,'PWR',11)}${lamp(0,8,6,green)}${code(16,14,'SYS',11)}`)
}
function ethernet(x,n,start=1,seed=0){
 return times(n,i=>{
 const j=i+seed,px=x+34*i+Math.floor(i/4)*9
 return use('hwRJ',px,0)+lamp(px-4,-23,j,j%7===1?amber:j%5===2||j%5===0?null:green)+code(px,28,i+start,11,'#9daec0','middle')
 })
}
function optics(x,n,seed=0){
 return times(n,i=>use('hwOptic',x+39*i,0)+lamp(x+39*i-4,-23,i+seed,(i+seed)%3===1?null:cyan))+code(x+19.5*(n-1),28,'SFP+',11,'#a8bacd','middle')
}
function slot(x,seed){
 return at(x,0,`<rect x="-14" y="-37" width="214" height="74" rx="3" fill="#121c27" stroke="#576674"/>
 ${times(2,r=>times(5,i=>use('hwOptic',14+39*i,-17+34*r)+lamp(10+39*i,-32+34*r,i+seed*3+r,(i+seed+r)%3===0?null:r?green:cyan)))}
 <path d="M-7-29v58M193-29v58" stroke="#8493a3" stroke-width="3" stroke-linecap="round"/>`)
}
function wire(path,start,end,phase,x1=164,x2=108){
 const colour=start?'url(#hwBlue)':'#efb247'
 return `<g fill="none" stroke-linecap="round">
 <path d="${path}" stroke="#020912" stroke-width="13" opacity=".65" transform="translate(2 2)"/>
 <path d="${path}" stroke="${start?'#154878':'#8e5615'}" stroke-width="${start?10:8}"/>
 <path d="${path}" stroke="${colour}" stroke-width="${start?6.6:5.5}"/>
 <path d="${path}" stroke="${start?'#b6eaff':'#fff2bc'}" stroke-width="1.6" opacity=".64" transform="translate(-1.3 0)"/>
 <path d="${path}" class="hwTraffic" stroke="#e6feff" stroke-width="4.8" pathLength="230" stroke-dasharray="21 263" style="animation-delay:-${phase}s;animation-duration:${start?4:2}s"/>
 </g>${start?at(x1,start,use('hwPlug',0,0)):''}${at(x2,end,`<g transform="scale(1 -1)">${use('hwPlug',0,0)}</g>`)}`
}
export function hardware(){

 const fw=rack(122,68,mark(0,'防火墙','FIREWALL','#f5bc73')+code(68,28,'WAN',11,metal,'middle')+code(124,-20,'LAN',11,metal,'middle')+sys(401)+
  '<rect x="462" y="-21" width="85" height="42" rx="2" fill="url(#hwVent)"/>'+ethernet(578,8,1,2)+optics(876,2))
 const core=rack(256,82,mark(1,'核心交换机','CORE SWITCH','#55d5d4')+code(68,28,'01',11,metal,'middle')+code(124,-20,'02',11,metal,'middle')+
  sys(401)+slot(479,1)+slot(715,0)+'<rect x="930" y="-31" width="20" height="62" fill="url(#hwVent)"/>')
 const edge=rack(391,68,mark(2,'接入交换机','ACCESS SWITCH','#7eafff')+code(68,28,'G17',11,metal,'middle')+code(124,-20,'G18',11,metal,'middle')+
  ethernet(405,16,1,3))
 const c=(s,e,t)=>wire(`M164 ${s+10}V${s+33}C164 ${s+70} 108 ${e-70} 108 ${e-33}V${e-10}`,s,e,t)
 return `${hardwareDefs}
 <g transform="translate(0 -12)" fill="none" stroke="#7fc5ff" stroke-width="2.2"><circle cx="108" cy="46" r="18"/><ellipse cx="108" cy="46" rx="8.5" ry="18"/><path d="M90 46h36M94 36q14 5 28 0M94 56q14-5 28 0"/></g>
 ${code(140,40,'WAN',15,'#9ab4cf')}
 ${text(226,64,'NYY',56,'#f1f6fc','start','font-family="Segoe UI,Arial,sans-serif" font-weight="720" letter-spacing="-2"')}
 <path d="M377 24V65" stroke="#425366" stroke-width="2"/>
 ${text(407,60,'企业 IT 经理',35,'#e5edf7','start','font-weight="600"')}
 ${code(1035,36,'Linux · Windows · Nginx · Docker',18,'#9caec3','end')}
 ${code(1035,63,'Python · TypeScript · C# · PHP',18,'#9caec3','end')}
 ${fw}${core}${edge}
 ${wire('M108 54 V112',0,122,.5)}
 ${c(122,256,3.7)}${c(256,391,2.05)}
 ${wire('M164 401V424C164 456 108 441 108 469V491',391,498,.48)}
 ${text(228,195,'专注中大型企业信息化架构，统筹基础设施规划与业务平台建设。',24,'#e0eaf5')}
 ${text(228,335,'联动 AD 域、零信任与终端管控，通过网络分区隔离业务系统。',24,'#e0eaf5')}
 ${text(228,463,'用 Vibe Coding 打通业务系统，借助 AI 开发原型与接口。',24,'#e0eaf5')}`
}

// Narrow README layout retains the ports carrying the actual jumpers.
export function compactHardware(){
 function device(row,cy){
  const h=[67,78,67][row]
  const label=['防火墙','核心交换机','接入交换机'][row]
  const caption=['FIREWALL','CORE SWITCH','ACCESS SWITCH'][row]
  let detail=[`
   <rect x="286" y="-19" width="38" height="38" rx="2" fill="url(#hwVent)"/>
   ${ethernet(352,4,1,2)}`,at(316,0,'<g transform="scale(.76)">'+slot(0,0)+'</g>'),
    at(316,0,'<g transform="scale(.62)">'+ethernet(0,8,1,1)+'</g>')][row]
  return at(18,cy,`<rect y="${-h/2}" width="504" height="${h}" rx="5" fill="url(#hwFace)" stroke="#4c5c6a" stroke-width="1.5"/>
    ${use('hwBolt',12,0)}${use('hwBolt',492,0)}
    ${use('hwRJ',45,0)}${use('hwRJ',94,0)}
    ${lamp(41,20,5,cyan)}${lamp(90,-23,row*3,green)}
    ${at(-49,0,mark(row,label,caption,[amber,cyan,'#7eafff'][row]))}
    ${detail}`)
 }
 const jump=(s,e,p)=>wire(`M112 ${s+12}V${s+42}C112 ${s+76} 63 ${e-76} 63 ${e-42}V${e-12}`,s,e,p,112,63)
 const lines=(y,l1,l2)=>text(142,y,l1,21,'#eef4fc')+text(142,y+29,l2,21,'#eef4fc')
 return `${hardwareDefs}
 <circle cx="63" cy="35" r="15" stroke="#70bafd" stroke-width="2"/><ellipse cx="63" cy="35" rx="7.5" ry="15" stroke="#70bafd" stroke-width="2"/><path d="M48 35H78" stroke="#70bafd" stroke-width="2"/>
 ${code(88,42,'WAN',15,'#a0bddc')}
 ${text(139,50,'NYY',43,'#f1f6fc','start','font-weight="700" letter-spacing="-2"')}
 <path d="M262 18V52" stroke="#425366" stroke-width="2"/>
 ${text(286,48,'企业 IT 经理',32,'#e5edf7','start','font-weight="600"')}
 ${code(139,79,'Linux · Windows · Nginx · Docker',18,'#adbed2')}
 ${code(139,104,'Python · TypeScript · C# · PHP',18,'#adbed2')}
 ${device(0,156)}${device(1,301)}${device(2,446)}
 ${wire('M63 52 V146',0,156,.5,112,63)}
 ${jump(156,301,3.7)}${jump(301,446,2.05)}
 ${wire('M112 456V487C112 525 63 504 63 537V557',446,564,.48,112,63)}
 ${lines(219,'专注中大型企业信息化架构，','统筹基础设施规划与业务平台建设。')}
 ${lines(365,'联动 AD 域、零信任与终端管控，','通过网络分区隔离业务系统。')}
 ${lines(509,'用 Vibe Coding 打通业务系统，','借助 AI 开发原型与接口。')}`
}
