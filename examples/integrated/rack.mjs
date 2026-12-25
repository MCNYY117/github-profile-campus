// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
// Orthographic projection. Local front, right and lid axes meet at the same vertices.
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const tr=(x,y,g)=>`<g transform="translate(${x} ${y})">${g}</g>`
const use=(id,x,y)=>`<use xlink:href="#r-${id}" x="${x}" y="${y}"/>`
const label=(x,y,t,s,fill='#e4ebf0',more='')=>`<text x="${x}" y="${y}" font-family="Consolas,monospace" font-size="${s}" fill="${fill}" ${more}>${t}</text>`
const grad=(id,cols,x2=0,y2=1)=>`<linearGradient id="r-${id}" x2="${x2}" y2="${y2}">${cols.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`
const dots=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#r-air)"/>`
const fab=(x,y,i,c='#79ebaa')=>`<g transform="translate(${x} ${y})" fill="${c}" ${i<0?'':`class="r-lamp" style="animation-duration:${[4,8][i%2]}s;animation-delay:-${(i*1.4312%4).toFixed(2)}s"`}><rect x="-1.5" y="-.9" width="7" height="4.4" rx="2" opacity=".13"/><rect width="4" height="2.5" rx=".75"/></g>`
const defs=`<defs>
 ${grad('lid',[[0,'#909ba8'],[.25,'#b8c0c8'],[.67,'#87919e'],[1,'#606c7d']],1,.48)}
 ${grad('top',[[0,'#b0bac5'],[.27,'#dce2e6'],[.7,'#b1bbc6'],[1,'#8b98a5']],1,.55)}
 ${grad('steel',[[0,'#c1cbd6'],[.04,'#9eacba'],[.12,'#7c8c9d'],[.88,'#576778'],[1,'#8190a0']])}
 ${grad('face',[[0,'#6c7989'],[.05,'#536274'],[.3,'#394757'],[.92,'#283645'],[1,'#465567']])}
 ${grad('side',[[0,'#384552'],[.18,'#475461'],[.79,'#313c48'],[1,'#202934']],1,.13)}
 ${grad('plug',[[0,'#1475d4'],[.46,'#56b6ff'],[.7,'#2786e6'],[1,'#0d448c']])}
 ${grad('wire',[[0,'#267ff3'],[.38,'#2994ff'],[1,'#1264cc']],1,0)}
 <pattern id="r-air" width="6" height="5" patternUnits="userSpaceOnUse"><rect width="4.2" height="2.8" rx="1.35" y="1" fill="#0b141f"/><path d="M1 4h2" stroke="#b5c2cc" stroke-width=".5" opacity=".55"/></pattern>
 <pattern id="r-slots" width="5" height="12" patternUnits="userSpaceOnUse"><rect width="2.25" height="10" rx="1.125" x="1" y="1.25" fill="#33414e"/><path d="M3.5 2v8" stroke="#ecf2f7" opacity=".8" stroke-width=".7"/></pattern>
 <pattern id="r-steelGrain" width="5" height="3.2" patternUnits="userSpaceOnUse"><path d="M0 .5H5" stroke="#fff" stroke-width=".45" opacity=".14"/></pattern>
 <g id="r-screw"><circle r="2.4" fill="#1f2832" stroke="#9facba" stroke-width=".65"/><path d="M-1-1 1 1m-2 0 2-2" stroke="#95a1ad" stroke-width=".7"/></g>
 <g id="r-rj">
 <rect x="-9.5" y="-8.5" width="19" height="17" fill="#394957" stroke="#a6b2bf" stroke-width=".8" rx="1.4"/>
 <path d="M-8-6.5H8V3H4.5V5H3V7H-3V5H-4.5V3H-8Z" fill="#080f16"/>
 <path d="M-6-4.7H6" stroke="#bba682" stroke-width="2" stroke-dasharray=".8 .72"/>
 </g>
 <g id="r-sfp">
 <rect x="-11.5" y="-7.6" width="23" height="15.2" rx=".8" fill="#293746" stroke="#95a1ac" stroke-width="1.15"/>
 <rect x="-10" y="-6" width="20" height="12" rx=".6" fill="#0a1119"/>
 <path d="M-6.5 3.2h13m-10-6.7h7" stroke="#586673" stroke-width="1.2"/></g>
 <g id="r-boot"><path d="M-8-5 8-2V8l-8 5-13-2-6-2V0Z" fill="#164794" stroke="#4389cf" stroke-width=".85"/><path d="M-8-5 8-2-2 5-19 1Z" fill="#72c6fa"/>
 <path d="M-2 5 8-2V8L-2 15Z" fill="#0e467d"/><path d="M-3 4-18 1-21 4-25 3-31 6-29 14-22 15-19 12-12 14-2 15Z" fill="url(#r-plug)" stroke="#184d91"/>
 <path d="M-6 4-6 14m-4-11v10m-4-11v10m-4-10v9" stroke="#0c4d98" stroke-width="1.3" opacity=".77"/><path d="M-14-3l9 2 4-2" stroke="#d5f1ff" stroke-width="1.3" fill="none"/></g>
 <filter id="r-soft" x="-30%" y="-45%" width="160%" height="190%"><feGaussianBlur stdDeviation="9"/></filter>
 </defs>
 <style>
 @keyframes r-data{0%{stroke-dashoffset:9}17%,100%{stroke-dashoffset:-112}}
 @keyframes r-run{0%{stroke-dashoffset:9}36%,100%{stroke-dashoffset:-112}}
 @keyframes r-led{0%,18%,24%,64%,68%,100%{opacity:1}20%,22%,66%{opacity:.19}}
 .r-lamp{animation:r-led 4s linear infinite}
 .r-packet{animation:r-data 8s linear infinite}
 .r-run{animation-name:r-run}
 @media(prefers-reduced-motion:reduce){.r-lamp{animation:none}.r-packet{display:none}}
 </style>`
const height=[41,54,39], yy=[0,76,166], depth=150, width=340
function chassis(i){
 const h=height[i], mid=h/2
 const title=['FW','CORE','ACCESS'][i]
 const top=`<g transform="matrix(1 .205 .76 -.415 0 0)">
 <rect width="340" height="150" fill="url(#r-${i===0?'top':'lid'})" stroke="#b8c0cc" stroke-width="1.2"/>
 <rect width="340" height="150" fill="url(#r-steelGrain)"/>
 <path d="M10 0V150M330 0V150M10 12H330" stroke="#647181" opacity=".68" fill="none"/>
 <path d="M11 0V150M331 0V150M10 13H330" stroke="#eff6fa" opacity=".77" stroke-width=".65" fill="none"/>
 ${[5,335].map(x=>[10,73,137].map(y=>use('screw',x,y)).join('')).join('')}
 ${i===0?`<rect x="222" y="74" width="85" height="60" fill="url(#r-slots)"/><rect x="33" y="74" width="45" height="60" fill="url(#r-slots)"/>
 <g transform="translate(230 54) scale(1 -1)">
  <rect width="87" height="27" fill="#bfc9d2" stroke="#8996a0" stroke-width="1"/>
  <g stroke="#334451" stroke-width="7">${repeat(30,j=>`<path d="M${6+j*2.55} 8h${[1,1.6,.7,2,1.1,1][j%6]}"/>`)}</g>
  ${label(7,22,'MCNYY117',10,'#263845','letter-spacing="2.25" font-weight="700"')}
 </g>`:`<path d="M0 0H340V150H0Z" opacity=".66" fill="#273240"/><path d="M0 44H340" opacity=".46" stroke="#060a0f" stroke-width="25" filter="url(#r-soft)"/>`}
 </g>`
 const side=`<g transform="matrix(.76 -.415 0 1 340 69.7)"><rect width="150" height="${h}" fill="url(#r-side)" stroke="#667587" stroke-width="1"/>
 <path d="M0 1H150" stroke="#a4adbb" stroke-width=".9"/><path d="M2 ${h-3}H150" stroke="#111d26" opacity=".65"/>
 ${dots(18,8,114,h-15)}
 ${[8,142].map(x=>use('screw',x,7)+use('screw',x,h-7)).join('')}</g>`
 const face=`<g transform="matrix(1 .205 0 1 0 0)">
 <rect width="340" height="${h}" fill="url(#r-${i===1?'face':'steel'})" stroke="#526173"/>
 <rect width="340" height="${h}" fill="url(#r-steelGrain)"/>
 <path d="M1 1H339" stroke="#e4eaf2" stroke-width="1.25"/>
 <path d="M1 ${h-1}H339" stroke="#1b2a36" stroke-width="1"/>
 <path d="M13 1V${h-1}M327 1V${h-1}" stroke="#3b4a5c"/>
 ${[7,333].map(x=>use('screw',x,7)+use('screw',x,h-7)).join('')}
 <rect x="19" y="${mid-12}" width="48" height="24" fill="#1b2632" rx="1.7" stroke="#617283" stroke-width=".85"/>
 ${label(24,mid+1,title,9.7,'#dae4ef','font-weight="600"')}
 ${fab(25,mid+5,-1)}${fab(32,mid+5,i,i===0?'#f1c275':'#63d993')}
 ${i===0?use('sfp',84,mid)+label(76,9,'WAN',7):use('rj',84,mid)}${i===0?use('rj',113,mid):use('rj',106,mid)}
 ${i===0?dots(127,9,41,23)+repeat(4,j=>use('rj',183+21*j,mid)+fab(181+21*j,mid-14,j+3,j===1?'#efbd60':'#6af2ad'))+use('sfp',282,mid)+use('sfp',308,mid):''}
 ${i===1?repeat(2,b=>tr(124+b*100,5,`<rect width="97" height="44" rx="1.8" fill="#141e29" stroke="#697683"/>${repeat(2,row=>repeat(4,j=>tr(14+j*23,12+row*20,`<g transform="scale(.9)">${use('sfp',0,0)}</g>${(j+b+row)%3?fab(-1.5,-9.3,b*8+row*3+j):''}`)))}`)):''}
 ${i===2?repeat(2,b=>tr(123+b*101,3.5,`<rect width="98" height="32" rx="1.5" fill="#1f2b38" stroke="#8594a3"/>${repeat(2,row=>repeat(6,j=>tr(9+16*j,8+row*16,`<g transform="scale(.78)">${use('rj',0,0)}</g>${(j*5+b+row)%4===0?fab(-2,-7.9,b*3+j+row):''}`)))}`)):''}
 </g>`
 return tr(0,yy[i],top+side+face)
}
function cord(d,phase,long=false){
 return `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="${d}" stroke="#010611" opacity=".26" transform="translate(1 4)" stroke-width="10"/>
 <path d="${d}" stroke="#0e4982" stroke-width="9"/>
 <path d="${d}" stroke="url(#r-wire)" stroke-width="7.7"/>
 <path d="${d}" stroke="#a4e3ff" opacity=".65" transform="translate(0 -2)" stroke-width="1.4"/>
 <path d="${d}" pathLength="100" stroke="#e4f8ff" class="r-packet${long?' r-run':''}" stroke-width="4" stroke-dasharray="${long?4:8} 130" style="animation-delay:-${phase}s"/>
 </g>`
}
function jump(i,x,run,phase){
 const y=(i,x)=>yy[i]+height[i]/2+.205*x
 const f=y(i,x),l=y(i+1,84)
 const d=`M${x-28} ${f+10} C${x-28-run} ${f+49},${47-run} ${l+40},56 ${l+10}`
 return cord(d,phase)+use('boot',x,f)+use('boot',84,l)
}
function optical(){
 const plug=`<path d="M-10-7 9-4 9 5-12 13-24 10-24 0Z" fill="#11569c" stroke="#16345a"/>
 <path d="M-10-7 9-4-5 3-24 0Z" fill="#64b5ff"/><path d="M-5 3 9-4V5L-5 12Z" fill="#113356"/>
 <path d="M-22 1-8 4-8 12-19 13-24 13-31 15-34 10-27 7Z" fill="#9aabc0" stroke="#475668" stroke-width=".8"/>
 <path d="M-22 2-10 4-17 8-31 10Z" fill="#f0f3f5"/><path d="M-24 8v6m3-7v6m3-6v6" stroke="#566579" stroke-width="1.5"/>`
 const path='M40 -23 C-5 -8 -26 8 -23 27 C-20 45 18 66 52 50'
 return `<g transform="translate(48 -56)">
 <g transform="matrix(1 .205 .76 -.415 0 32)">
 <rect x="-3" width="192" height="88" fill="#242e3a" opacity=".66" filter="url(#r-soft)"/></g>
 <g transform="matrix(1 .205 .76 -.415 0 0)">
 <rect width="185" height="84" rx="1" fill="url(#r-top)" stroke="#bcc8d4"/>
 <rect width="185" height="84" fill="url(#r-steelGrain)"/>
 <path d="M10 0V84M174 0V84M0 10H185" stroke="#718190" stroke-width=".75"/>
 ${[5,179].map(x=>use('screw',x,9)+use('screw',x,74)).join('')}
 <g transform="translate(18 55) scale(1 -1)">
 ${label(0,12,'OPTICAL',12,'#475666','font-weight="bold" letter-spacing="1.7"')}
 <path d="M0 17H114" stroke="#75808e" stroke-width="1.2"/>
 </g></g>
 <g transform="matrix(.76 -.415 0 1 185 37.925)">
 <rect width="84" height="32" fill="url(#r-side)" stroke="#607084"/>
 ${use('screw',7,8)+use('screw',76,25)}
 <path d="M18 16H66" stroke="#192433" stroke-width="5" stroke-dasharray="3 3"/>
 </g>
 <g transform="matrix(1 .205 0 1 0 0)">
 <rect width="185" height="32" fill="url(#r-steel)" stroke="#566778"/>
 <path d="M0 1H185" stroke="#edf6ff"/>
 ${repeat(4,i=>tr(24+i*25,16,`<rect x="-10" y="-8" width="20" height="16" rx="1" fill="#204167" stroke="#334b61"/><rect x="-8.4" y="-6" width="16.8" height="12" rx=".6" fill="#2873b8" stroke="#6ab8fc"/><path d="M-5 0H5" stroke="#112b42" stroke-width="7"/><path d="M-4 -3H4" stroke="#6dbaff"/>`))}
 <rect x="115" y="7" width="55" height="18" rx="1" fill="#233041" stroke="#8996a2"/>
 ${label(121,20,'FIBER',11,'#ecf3f9','letter-spacing="2" font-weight="bold"')}
 ${use('screw',6,16)+use('screw',179,16)}
 </g></g>
 <g fill="none" stroke-linecap="round">
 <path d="${path}" transform="translate(0 3)" stroke="#060b13" stroke-width="7" opacity=".26"/>
 <path d="${path}" stroke="#ac681b" stroke-width="6"/><path d="${path}" stroke="#f6b736" stroke-width="5"/>
 <path d="${path}" stroke="#ffea9d" stroke-width="1.45" transform="translate(0 -1.2)"/>
 <path d="${path}" stroke="#fff9e2" pathLength="100" stroke-width="3" stroke-dasharray="8 130" class="r-packet"/></g>
 ${tr(72,-35,plug)+tr(84,37.72,plug)}`
}
export function rack(light){
 return `${defs}
 <path d="M-10 235 335 310 464 247 119 169Z" fill="#010307" opacity="${light?.19:.53}" filter="url(#r-soft)"/>
 ${chassis(2)}${chassis(1)}${chassis(0)}
 ${optical()}
 ${jump(0,113,133,6.68)}${jump(1,106,125,5.36)}`
}
export function terminalLink(){
 const d='M254 260 C205 284 219 321 276 353 S323 478 181 449'
 return cord(d,4.04,true)+`<g transform="translate(281 251.1) scale(.93)">${use('boot',0,0)}</g>`
}
