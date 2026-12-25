// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
import assert from 'node:assert/strict'
import {test} from 'node:test'
import {readFileSync} from 'node:fs'
import {profile,parseProfile} from '../src/profile.mjs'
import {lens,track,timeline} from '../src/lens.mjs'

const read=(p)=>readFileSync(new URL('../'+p,import.meta.url))
const file=(p)=>read('dist/profile/'+p)
const plan=timeline(track)

test('profile values are escaped on both screen sizes',()=>{
 const raw=JSON.parse(read('profile.json').toString().replace(/^\uFEFF/,''))
 const example=parseProfile({...raw,role:'R&D <Dev> "AI"'})
 assert.equal(example.role,'R&amp;D &lt;Dev&gt; &quot;AI&quot;')
 assert.throws(()=>parseProfile({...raw,intro:[['a','b']]}))
 assert.throws(()=>parseProfile({...raw,stack:['only one']}))
 for(const name of ['NYY-network.svg','NYY-mobile.svg']){
  const svg=file(name).toString()
  for(const s of [profile.name,profile.role,profile.description,...profile.stack,...profile.intro.flat()]){
   assert.ok(svg.includes(s),name+' is missing '+s)
  }
 }
})
test('GitHub images are self-contained and include all five viewpoints',()=>{
 const md=file('README.md').toString()
 assert.match(md,/max-width: 680px/)
 for(const [name,size] of [['NYY-network.svg','1080 1102'],['NYY-mobile.svg','540 1518']]){
  const svg=file(name).toString()
  assert.ok(md.includes(name))
  assert.ok(svg.includes('viewBox="0 0 '+size+'"'))
  assert.doesNotMatch(svg,/<script|<foreignObject|(?:href|src)="(?:https?:|file:|\/\/)/i)
  assert.equal((svg.match(/data:image\/webp;base64,/g)||[]).length,plan.count)
  assert.equal((svg.match(/class="callout view/g)||[]).length,plan.cuts.length)
  assert.ok(svg.includes(plan.period+'ms'))
  assert.ok(svg.includes('prefers-reduced-motion'))
 }
 const stl=file('smart-campus.stl')
 assert.ok(md.includes('smart-campus.stl'))
 assert.ok(stl.readUInt32LE(80)>0)
 assert.equal(stl.length,84+50*stl.readUInt32LE(80))
 const preview=read('dist/NYY-preview.html').toString()
 assert.ok(preview.includes('<script>'))
 assert.ok(preview.includes(JSON.stringify(plan)))
 assert.doesNotMatch(preview,/<script[^>]+src=/i)
})
test('camera completes one revolution with continuous framing',()=>{
 assert.equal(plan.cuts.length,5)
 assert.equal(lens(5)[0]-lens(0)[0],360)
 assert.deepEqual(lens(5).slice(1),lens(0).slice(1))
 for(const [i,cut] of plan.cuts.entries()){
  assert.ok(cut.ms>0 && cut.frames>0 && cut.move>=cut.start)
  for(let n=0;n<=cut.frames;n++){
   const pose=lens(i+n/cut.frames)
   assert.ok(pose.every(Number.isFinite))
   assert.ok(pose[2]>0)
  }
  const a=lens(i-1e-6),b=lens(i+1e-6)
  a.forEach((v,j)=>assert.ok(Math.abs(v-b[j])<.001))
 }
})
