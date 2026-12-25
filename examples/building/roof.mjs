// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
// Uncluttered roof, lift overrun and a single outdoor wireless access point.
export function roof({box,cyl}) {
 const trim='#8da2b6',deck='#acbfd0',silver='#d5e1ec',graphite='#344b62'
 box(0,0,.031,11.7,7.65,.063,deck)
 for(let i=-2;i<=2;i++) box(i*1.95,0,.073,.025,7.62,.02,trim)
 for(let i=-1;i<=1;i++) box(0,i*2.32,.074,11.65,.03,.018,trim)
 box(5.665,-.5,.36,2.48,2.94,.85,trim)
 box(5.665,-.5,.79,2.66,3.07,.12,silver)
 box(5.665,-.5,.876,2.35,2.71,.06,deck)
 for(const y of [-2,1]) {
   box(5.44,y,.415,.92,.12,.52,graphite)
   for(let j=0;j<3;j++)box(5.44,y,.24+.142*j,1.03,.15,.05,trim)
 }
 // The AP points out across the forecourt.
 box(-4.85,1.68,.16,.92,.83,.24,trim)
 cyl(-4.85,1.68,.85,.09,1.24,graphite)
 box(-5.05,1.68,1.13,.52,.13,.13,graphite)
 box(-5.33,1.68,1.16,.19,.73,1.06,silver)
 box(-5.435,1.68,1.16,.035,.61,.89,'#e8f4ff')
 box(-5.458,1.68,.91,.02,.24,.07,'#1b94fe')
 for(const y of [1.19,2.17])cyl(-5.25,y,1.43,.05,.95,'#f4f9ff',8)
 box(-2.71,1.69,.105,4.4,.115,.095,trim)
 box(-.51,.54,.105,.115,2.4,.095,trim)
 box(1.97,-.66,.105,5.05,.115,.095,trim)
}
