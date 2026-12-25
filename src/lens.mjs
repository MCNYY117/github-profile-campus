// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
// Times in milliseconds are independent of the spatial samples in frames/.
// Midpoint of the two tested loop times (19.48 s and 22 s) leaves 3.74 s
// for the long turns. Split by 141° / 127° at 20 ms steps for 50 fps playback.
export const track = {hold:[2600,2400,2600,2600,2400],ms:[1400,1960,1780,1400,1600],moves:[42,78,72,42,48]}
export function timeline({hold,ms,moves}){
 let t=0,first=0,offset=0
 const cuts=hold.map((pause,i)=>{
  const move=t+pause,end=move+ms[i]
  const item={start:t,move,end,ms:ms[i],offset,first,frames:moves[i]}
  t=end;first+=moves[i];offset+=ms[i]
  return item
 })
 return {cuts,period:t,count:first,motion:offset}
}
export function flight(a,b,t){
 const mix=(x,y,f)=>x+(y-x)*f
 const clamp=q=>Math.max(0,Math.min(1,q))
 const ramp=x=>{x=clamp(x);return x*x*x*(10+x*(6*x-15))}
 // Integral of a smoothstep velocity ramp. Cruise at constant angular speed.
 const cruise=(x,r)=>{
  x=clamp(x)
  const e=Math.min(x,1-x),q=e/r
  const d=(e<r?r*q*q*q*(1-.5*q):e-r*.5)/(1-r)
  return x<.5?d:1-d
 }
 if(t<=0)return a
 if(t>=1)return b
 if(a[6]===0&&b[6]===0){
  // One pullback, a constant safe diagonal, then one push-in. No fitting per angle.
  const s=cruise((t-.042)/.916,.24)
  const rise=ramp(t/.288),fall=ramp((1-t)/.288)
  const span=mix(b[2],mix(a[2],22.06,rise),fall)
  return [mix(a[0],b[0],s),mix(a[1],b[1],ramp(t)),span,0,-2.4,4.98,0]
 }
 // Reach the lane over a separate, smoothly isolated approach.
 const toward=b[6]>a[6],d=toward?t:1-t
 const wide=toward?a:b,close=toward?b:a
 const s=cruise(t,.29)
 const w=ramp((d-.255)/.745)
 const span=mix(mix(wide[2],21.95,ramp(d/.35)),close[2],w)
 return [mix(a[0],b[0],s),mix(a[1],b[1],ramp(t)),span,0,
  mix(wide[4],close[4],w),mix(wide[5],close[5],w),mix(a[6],b[6],toward?ramp(t/.45):ramp((t-.55)/.45))]
}
export function lens(phase) {
 const shots=[[20,18,19.90],[54,9,21.43744],[195,17,19.35],[322,15,21.42448],[326,35,15.48]]
 const pose=n=>{
  const i=(n%5+5)%5,[yaw,pitch,span]=shots[i]
  return [yaw+360*Math.floor(n/5),pitch,span,0,...(i===4?[-7.59,.75,1]:[-2.4,4.98,0])]
 }
 const k=Math.floor(phase)
 return flight(pose(k),pose(k+1),phase-k)
}
