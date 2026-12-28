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
  assert.doesNotMatch(svg,/prefers-reduced-motion|<svg[^>]*class="reduced"/)
  for (const effect of ['hwLight','hwTraffic','tpFlow','intTx','f0','depthCue','cap0']){
   assert.ok(svg.includes('animation:'+effect+' '),name+' is missing '+effect)
  }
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

test('both profile pages have responsive images, a model and a working return link',()=>{
 assert.ok(file('README.md').toString().includes('href="reduced-motion.md"'))
 assert.ok(file('reduced-motion.md').toString().includes('href="README.md"'))
 for(const [page,suffix] of [['README.md',''],['reduced-motion.md','-still']]){
  const md=file(page).toString()
  assert.ok(md.includes('href="smart-campus.stl"'))
  assert.ok(md.includes('media="(max-width: 680px)" srcset="NYY-mobile'+suffix+'.svg"'))
  assert.ok(md.includes('src="NYY-network'+suffix+'.svg"'))
  for(const [,path] of md.matchAll(/(?:href|src|srcset)="([^"]+)"/g)){
   assert.match(path,/^[a-z0-9.-]+$/i)
   assert.ok(file(path).length)
  }
 }
})
test('static layouts use just the first view and suppress all ambient motion',()=>{
 for(const layout of ['network','mobile']){
  const svg=file('NYY-'+layout+'-still.svg').toString()
  const full=file('NYY-'+layout+'.svg').toString()
  assert.match(svg,/<svg[^>]*class="reduced"/)
  assert.doesNotMatch(svg,/<script|<foreignObject|prefers-reduced-motion|class="turn |@keyframes (?:cap|f\d|depthCue)|(?:href|src)="(?:https?:|file:|\/\/)/i)
  assert.equal((svg.match(/data:image\/webp;base64,/g)||[]).length,1)
  assert.ok(svg.includes(read('src/frames/0.webp').toString('base64')))
  assert.equal(svg.match(/viewBox="[^"]+"/)[0],full.match(/viewBox="[^"]+"/)[0])
  for (const cls of ['hwBlink','hwTraffic','tpPacket','intGlow']){
   assert.ok(svg.includes('.reduced .'+cls+'{animation:none'))
  }
 }
})
test('motion is an explicit choice in the interactive preview and the wire example',()=>{
 const html=read('dist/NYY-preview.html').toString()
 const wire=read('docs/wire.svg').toString()
 assert.doesNotMatch(html+wire,/prefers-reduced-motion/)
 assert.match(html,/id="motion" aria-pressed="false"/)
 assert.match(html,/id="pause"/)
 assert.match(wire,/#still:target \.pulse/)
 assert.match(wire,/animation: traffic 4s linear infinite/)
})
