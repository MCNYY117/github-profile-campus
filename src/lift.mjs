// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
// Local X runs along the facade, -Y points outdoors. Passenger enters from +Y.
// The cabin stops on the second floor. Its open view faces out through laminated glass.
export function lift({box:B}){
 const nickel='#9eb4ca',steel='#c3d3df',white='#e7f4f9',shadow='#102639',rail='#577189',
       coal='#233d54',light='#bef8ff',cyan='#54ebce',pane='#79dfff25',inner='#93ebff1f'
 B(0,.076,4.85,2.61,.14,9.66,coal)
 for(const s of [-1,1]){
  // The shaft continues past both landings, along two suspended steel guides.
  B(s*1.284,-.76,4.86,.022,1.452,9.3,pane)
  B(s*1.251,-.032,4.8,.138,.156,9.61,steel)
  B(s*1.269,-1.49,4.81,.084,.101,9.59,steel)
  B(s*1.195,-.56,4.84,.087,.101,9.64,nickel)
  B(s*.235,-.89,7.822,.025,.026,3.67,rail)
 }
 // Landing doors are on the building side. No call panels on the exterior.
 for(let level=0;level<3;level++){
  const f=.105+level*3.2
  B(0,-.051,f+1.178,1.959,.118,2.375,shadow)
  for(const s of [-1,1]){
   B(s*.44,-.128,f+1.115,.846,.056,2.188,level===1?nickel:rail)
   B(s*.806,-.167,f+1.125,.029,.031,2.189,steel)
   B(s*.97,-.078,f+1.18,.092,.102,2.38,nickel)
  }
  B(0,-.099,f+2.31,2.032,.095,.118,nickel)
  B(0,-.128,f-.051,2.39,.217,.094,steel)
  B(0,-1.479,f-.008,2.54,.138,.116,rail)
  B(0,-1.552,f+.042,2.574,.025,.036,nickel)
  B(0,-1.479,f+1.61,2.46,.021,3.004,pane)
 }
 // Brushed sill, rubber gasket and glazed cabin. The control panel is inside,
 // fixed to the right wall of the car and facing its centre (-X).
 const f=3.305
 B(0,-.798,f-.064,2.302,1.22,.164,coal)
 B(0,-.798,f+.035,2.262,1.21,.045,steel)
 B(0,-.798,f+2.514,2.298,1.224,.146,coal)
 B(0,-.795,f+2.415,2.178,1.108,.059,white)
 for(const s of [-1,1]){
  B(s*1.105,-.794,f+1.242,.024,1.137,2.32,inner)
  for(const y of [-.232,-1.347])B(s*1.101,y,f+1.235,.075,.066,2.48,steel)
  B(s*1.032,-.937,f+.924,.06,.696,.055,steel)
  B(s*1.065,-1.102,f+.924,.088,.047,.053,rail)
  B(s*.748,-.8,f+2.378,.071,.967,.039,light)
 }
 B(0,-1.357,f+1.21,2.164,.018,2.32,inner)
 for(const z of [.104,2.375])B(0,-1.38,f+z,2.265,.063,.068,steel)
 B(0,-1.399,f+2.351,2.156,.039,.058,cyan)
 B(0,-1.265,f+.924,2.11,.057,.054,steel)
 B(1.029,-.515,f+1.26,.122,.552,1.889,nickel)
 B(.957,-.515,f+1.28,.035,.451,1.669,shadow)
 B(.932,-.515,f+1.745,.022,.367,.405,'#127cb6')
 for(const line of [1.861,1.748,1.635])B(.916,-.515,f+line,.013,.143,.032,light)
 B(.916,-.581,f+1.802,.014,.031,.113,light)
 B(.916,-.45,f+1.691,.014,.031,.113,light)
 for(let r=0;r<3;r++){
  B(.928,-.515,f+1.397-r*.197,.03,.135,.119,r===1?cyan:steel)
 }
 for(const s of [-1,1])B(.927,-.515+s*.101,f+.754,.032,.113,.083,steel)
}
