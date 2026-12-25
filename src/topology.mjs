// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
// A 464 x 228 logical diagram. Physical links and hosted services have separate styles.
export function topology() {
  const blue='#72b6ff',mint='#65dcca',violet='#bca7fb',amber='#efb974'
  const icons = {
    wifi: '<path d="M2 8Q12 -1 22 8M5 12Q12 5.5 19 12M8 16Q12 12 16 16"/><circle cx="12" cy="19" r="1" fill="currentColor"/>',
    pc: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4M2 14h20"/>',
    cam: '<path d="m2 5 17-2 2 8-15 2zM8 13v4h8v4M13 21h6M18 12l-3 3-3-2"/>',
    gate: '<path d="M12 2 21 5v6q0 6-9 11-9-5-9-11V5zM8 11l3 3 5-6"/>',
    door: '<path d="M3 21h18M5 21V3h12v18M9 21V7l8-4M12 13v1M20 8v4"/>',
    app: '<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M2 8h20M6 5.5h.1M6 12h11M6 16h6"/>',
    db: '<ellipse cx="12" cy="5.5" rx="8" ry="3.5"/><path d="M4 5.5v13c0 4.7 16 4.7 16 0v-13M4 12c0 4.7 16 4.7 16 0"/>',
    files: '<path d="M2 6q0-2 2-2h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2zM2 10h20"/>'
  }
  function node(x,y,c,id,title,width=105) {
    return `<g transform="translate(${x} ${y})">
      <rect x=".65" y=".65" width="${width-1.3}" height="37.7" rx="6.4" fill="#102035" stroke="${c}" stroke-opacity=".40" stroke-width="1.25"/>
      <g transform="translate(8 10) scale(.79)" color="${c}" stroke="${c}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none">${icons[id]}</g>
      <text x="33" y="25.3" fill="#e1ecfb" font-size="16" font-weight="500">${title}</text>
    </g>`
  }
  function link(d,c,i) {
    return `<g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="${c}">
      <path d="${d}" stroke-width="1.85" ${c===violet?'stroke-dasharray="4 5"':''} stroke-opacity=".71"/>
      <path d="${d}" pathLength="100" class="tpPacket" stroke-width="2.7" stroke-dasharray="8 142" style="animation-delay:-${(i*.59).toFixed(2)}s;animation-duration:${[2.5,2,2.5,2][i%4]}s"/>
    </g>`
  }
  function sw(x,y,c,n,label) {
    let layers = ''
    for(let l=n-1;l>=0;l--) layers+=`<g transform="translate(0 ${l*12})">
      <path d="M-34 0 0 12 34 0v10L0 22l-34-12z" fill="#10253c" stroke="${c}" stroke-width="1"/>
      <path d="M-34 0 0 12v10l-34-12z" fill="${c}" opacity=".16"/>
      <path d="M3 16 31 6" stroke="${c}" stroke-width="3.5" stroke-dasharray="2.4 1.4"/>
      <path d="M-30 6 -18 10" stroke="#aefbdd" stroke-width="2.4" stroke-dasharray="2 2"/>
      <path d="M-34 0 0-12 34 0 0 12z" fill="url(#${c===blue?'tpBlue':'tpTeal'})" stroke="${c}" stroke-width="1.4"/>
    </g>`
    return `<g transform="translate(${x} ${y})"><g transform="scale(.86)">${layers}
      <path d="M-16 0h32M-12-2l-5 2 5 2M12-2l5 2-5 2M0-7V7M-3-4l3-3 3 3M-3 4l3 3 3-3" stroke="#e0fcff" fill="none" stroke-width="1.4" stroke-linejoin="round"/>
      </g><text x="0" y="${152-y}" fill="#eef6ff" text-anchor="middle" font-weight="600" font-size="16">${label}</text>
    </g>`
  }
  const paths = [
    ['M237 38V91',amber],['M211 108H177',blue],['M263 108H305',blue],
    ['M151 98V32Q151 21 140 21H104',blue],
    ['M130 109H104',blue],
    ['M134 116H125Q113 116 113 129V194Q113 207 104 207',mint],
    ['M168 116Q194 116 194 131V159Q194 169 204 169H226Q237 169 237 180V189',mint],
    ['M315 91V32Q315 21 329 21H360',violet],
    ['M337 109H360',violet],
    ['M337 119H342Q354 119 354 131V197Q354 207 360 207',violet]
  ]
  return `<g id="tpTopology" fill="none">
    <defs>
      <linearGradient id="tpBlue" x2="1" y2="1"><stop stop-color="#387bc6"/><stop offset="1" stop-color="#15416f"/></linearGradient>
      <linearGradient id="tpTeal" x2="1" y2="1"><stop stop-color="#2598a7"/><stop offset="1" stop-color="#0b596c"/></linearGradient>
    </defs>
    <style>
      @keyframes tpFlow{0%{stroke-dashoffset:10}75%,100%{stroke-dashoffset:-112}}
      .tpPacket{animation:tpFlow 2.5s ease-in-out infinite alternate}
      @media (prefers-reduced-motion:reduce){.tpPacket{animation:none;opacity:0}}
    </style>
    ${paths.map(([d,c],i)=>link(d,c,i)).join('')}
    ${node(0,2,blue,'wifi','无线 AP')}
    ${node(0,89.5,blue,'pc','办公终端')}
    ${node(0,187.5,mint,'cam','视频监控')}
    ${node(175,2,amber,'gate','出口防火墙',124)}
    ${node(184.5,187.5,mint,'door','门禁系统')}
    ${node(359,2,violet,'app','业务应用')}
    ${node(359,89.5,violet,'db','数据服务')}
    ${node(359,187.5,violet,'files','文件存储')}
    ${sw(151,105,blue,1,'接入层')}
    ${sw(237,98,mint,2,'核心层')}
    <g transform="translate(315 83)">
      <path d="M-22 6 0-2 22 6 0 14z" fill="#697bb4" stroke="#bfcbfd"/>
      <path d="M0 14 22 6V38L0 46z" fill="#2b3858" stroke="#9eaafb"/>
      ${[0,10.5,21].map(y=>`<g transform="translate(-22 ${6+y}) skewY(19.98)"><rect width="22" height="10.5" rx="1" fill="#2e3b58" stroke="#c1cbf9"/><path d="M3 4h9M3 7h6" stroke="#9ba6d1" stroke-width="1.5"/><circle cx="17.5" cy="5" r="1.6" fill="#72edcb"/></g>`).join('')}
      <text x="0" y="69" font-size="16" text-anchor="middle" font-weight="600" fill="#eef6ff">服务器区</text>
    </g>
  </g>`
}
