// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
// Parapet and lift overrun aligned to the shaft below.
export function roof({box}) {
 const trim='#8da2b6',deck='#acbfd0',silver='#d5e1ec',graphite='#344b62'
 box(0,0,.031,11.7,7.65,.063,deck)
 for(let i=-2;i<=2;i++) box(i*1.95,0,.073,.025,7.62,.02,trim)
 for(let i=-1;i<=1;i++) box(0,i*2.32,.074,11.65,.03,.018,trim)
 box(5.99,0,.36,2.48,2.94,.85,trim)
 box(5.99,0,.79,2.66,3.07,.12,silver)
 box(5.99,0,.876,2.35,2.71,.06,deck)
 for(const y of [-1.5,1.5]) {
   box(5.65,y,.415,.92,.12,.52,graphite)
   for(let j=0;j<3;j++)box(5.65,y,.24+.142*j,1.03,.15,.05,trim)
 }
}
