// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
// Local viewer. Serialising the function keeps both the STL and the renderer offline.
export const viewer = startModel.toString()

function startModel(canvas,base64stl,materials=[]) {
  const bytes = Uint8Array.from(atob(base64stl), c => c.charCodeAt(0))
  const stl = new DataView(bytes.buffer)
  const faces = stl.getUint32(80,true)
  if (!faces || 84 + faces*50 > bytes.length) throw Error('STL 网格数据不完整')
  const mesh = new Float32Array(faces*21)
  const lo = [Infinity,Infinity,Infinity], hi = lo.map(x => -x)
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
  const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
  const sub = (a,b) => [a[0]-b[0],a[1]-b[1],a[2]-b[2]]
  const xyz = o => [stl.getFloat32(o,true),stl.getFloat32(o+4,true),stl.getFloat32(o+8,true)]
  let length=0, material=0, range=0, coloured=true
  for(let i=0;i<faces;i++) {
    while(range<materials.length&&i>=materials[range][0])material=materials[range++][1]
    const p=96+i*50, a=xyz(p), b=xyz(p+12), c=xyz(p+24)
    const N=cross(sub(b,a),sub(c,a)), norm=Math.sqrt(dot(N,N))
    if (!Number.isFinite(norm) || norm<1e-12) continue
    for (const v of [a,b,c]) {
      for(let j=0;j<3;j++) {
        lo[j]=Math.min(lo[j],v[j])
        hi[j]=Math.max(hi[j],v[j])
        mesh[length++]=v[j]
      }
      for(let j=0;j<3;j++) mesh[length++]=N[j]/norm
      mesh[length++]=material
    }
  }
  if (!length) throw Error('STL 没有可显示的三角面')
  const center=lo.map((x,j)=>(x+hi[j])*.5)
  const radius=.5*Math.hypot(...sub(hi,lo))
  // Normalise in double precision; recompute normals instead of trusting STL metadata.
  for(let i=0;i<length;i+=7) for(let j=0;j<3;j++) mesh[i+j]=(mesh[i+j]-center[j])/radius
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true})
  if(!gl) throw Error('浏览器未启用 WebGL，请在 GitHub 中查看 STL 模型。')
  const vertex=`
    attribute vec3 pos, normal;
    attribute float material;
    varying float surface;
    uniform mat3 view;
    uniform vec2 scale, offset;
    varying vec3 n,v;
    void main(){
      surface=material;
      v=view*pos;
      n=view*normal;
      gl_Position=vec4((v.xy-offset)*scale,-v.z*.95,1.);
    }`
  const high=gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT).precision>0
  const declarations='precision '+(high?'highp':'mediump')+' float; varying vec3 n,v;\n'
  // First pass encodes depth into two channels; the final pass samples nearby
  // geometry to keep the recesses, plugs and casing seams readable in silver.
  const depth=declarations+`
    void main(){
      float d=gl_FragCoord.z*255.;
      gl_FragColor=vec4(floor(d)/255.,fract(d),0.,1.);
    }`
  const shade=declarations+`
    uniform sampler2D ztex;
    varying float surface;
    uniform float showColor;
    uniform vec2 resolution;
    uniform float px;
    float occ(vec2 d,vec3 N){
      vec2 uv=(gl_FragCoord.xy+d*px)/resolution;
      vec2 z=texture2D(ztex,uv).rg;
      float h=(gl_FragCoord.z-(z.x+z.y/255.))/.475;
      vec3 D=vec3(d,h);
      float r=max(.0001,length(D));
      return max(0.,dot(N,D)/r-.1)*(1.-smoothstep(.015,.16,r));
    }
    void main(){
      vec3 N=normalize(n);
      if(N.z<0.)N=-N;
      vec3 V=normalize(vec3(-v.xy*.25,1.));
      vec3 L=normalize(vec3(-.54,.82,.67));
      vec3 H=normalize(V+L);
      vec3 R=reflect(-V,N);
      float key=max(0.,dot(N,L));
      float sky=.5+.5*N.y;
      vec3 c=mix(vec3(.19,.225,.28),vec3(.49,.54,.61),sky)+vec3(.41,.41,.39)*key;
      c+=vec3(.13,.17,.22)*max(0.,dot(N,normalize(vec3(.72,.37,-.38))));
      c+=vec3(.18,.195,.21)*pow(max(dot(H,N),0.),27.);
      c+=vec3(.22,.23,.25)*pow(max(dot(H,N),0.),120.);
      c+=vec3(.095,.12,.15)*pow(1.-max(0.,dot(N,V)),3.);
      c+=.057*(1.-smoothstep(.04,.35,abs(R.x+.56+v.y*.35)));
      c*=.95+.065*v.y-.046*v.x;
      float shadow=0.;
      vec2 dir=vec2(.62,.785);
      for(int i=0;i<8;i++){
        shadow+=occ(dir*.007,N)+.8*occ(dir*.027,N);
        dir=mat2(.707107,.707107,-.707107,.707107)*dir;
      }
      c*=1.-min(.6,shadow*.099);
      if(showColor>.5){
        float id=surface;
        float value=dot(c,vec3(.21,.72,.07));
        if(id>6.5)c=mix(c,vec3(.92,.96,.99),.7);
        else if(id>5.5)c=vec3(.22,.89,.72)*(.72+.51*value);
        else if(id>4.5)c=vec3(.38,.7,.98)*(.65+.53*value);
        else if(id>3.5)c=vec3(1.35,.87,.09)*value+vec3(.24,.12,.024);
        else if(id>2.5)c=vec3(.022,.46,.97)*value*1.53+vec3(.045,.115,.195)+.42*max(0.,value-.72);
        else if(id>1.5)c=c*.19+vec3(.007,.024,.048);
        else if(id>.5)c=c*.42+vec3(.012,.026,.052);
      }
      gl_FragColor=vec4(c,1.);
    }`
  function program(fragment) {
    const p=gl.createProgram()
    for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
      const shader=gl.createShader(type)
      gl.shaderSource(shader,src)
      gl.compileShader(shader)
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader))
      gl.attachShader(p,shader)
      gl.deleteShader(shader)
    }
    gl.bindAttribLocation(p,0,'pos')
    gl.bindAttribLocation(p,1,'normal')
    gl.bindAttribLocation(p,2,'material')
    gl.linkProgram(p)
    if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
    const result={p}
    for (const name of ['view','offset','scale','resolution','px','showColor']) result[name]=gl.getUniformLocation(p,name)
    return result
  }
  let pre,lit,buffer,fb,texture,zb,w,h
  let yaw,pitch,zoom,frame=0,disposed=false
  function initialise(){
    pre=program(depth)
    lit=program(shade)
    buffer=gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
    gl.bufferData(gl.ARRAY_BUFFER,mesh.subarray(0,length),gl.STATIC_DRAW)
    for(let i=0;i<2;i++) {
      gl.enableVertexAttribArray(i)
      gl.vertexAttribPointer(i,3,gl.FLOAT,false,28,i*12)
    }
    gl.enableVertexAttribArray(2)
    gl.vertexAttribPointer(2,1,gl.FLOAT,false,28,24)
    fb=gl.createFramebuffer()
    texture=gl.createTexture()
    zb=gl.createRenderbuffer()
    gl.bindTexture(gl.TEXTURE_2D,texture)
    for(const t of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D,t,gl.NEAREST)
    for(const t of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,t,gl.CLAMP_TO_EDGE)
    gl.enable(gl.DEPTH_TEST)
    gl.disable(gl.CULL_FACE)
    gl.disable(gl.DITHER)
    w=h=0
    schedule()
  }
  function draw(){
    frame=0
    if(disposed||gl.isContextLost())return
    const aw=canvas.clientWidth, ah=canvas.clientHeight
    if(!aw||!ah)return
    const dpr=Math.min(window.devicePixelRatio||1,2.5,3072/Math.max(aw,ah))
    const W=Math.max(1,Math.round(aw*dpr)),H=Math.max(1,Math.round(ah*dpr))
    if(w!==W||h!==H){
      canvas.width=w=W
      canvas.height=h=H
      gl.viewport(0,0,w,h)
      gl.bindFramebuffer(gl.FRAMEBUFFER,fb)
      gl.bindTexture(gl.TEXTURE_2D,texture)
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,texture,0)
      gl.bindRenderbuffer(gl.RENDERBUFFER,zb)
      gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h)
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,zb)
    }
    const a=Math.cos(yaw),b=Math.sin(yaw),c=Math.cos(pitch),s=Math.sin(pitch)
    const view=[a,-b*s,b*c,b,a*s,-a*c,0,c,s]
    let xlo=1,xhi=-1,ylo=1,yhi=-1
    for(let i=0;i<length;i+=7){
      const x=a*mesh[i]+b*mesh[i+1]
      const y=s*(a*mesh[i+1]-b*mesh[i])+c*mesh[i+2]
      if(x<xlo)xlo=x
      if(x>xhi)xhi=x
      if(y<ylo)ylo=y
      if(y>yhi)yhi=y
    }
    const px=.9*zoom*Math.min(w/(xhi-xlo),h/(yhi-ylo))
    for(const pass of [pre,lit]){
      const first=pass===pre
      gl.bindFramebuffer(gl.FRAMEBUFFER,first?fb:null)
      gl.bindTexture(gl.TEXTURE_2D,first?null:texture)
      if(first)gl.clearColor(1,0,0,1)
      else gl.clearColor(0,0,0,0)
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
      gl.useProgram(pass.p)
      gl.uniformMatrix3fv(pass.view,false,view)
      gl.uniform2f(pass.offset,(xlo+xhi)*.5,(ylo+yhi)*.5)
      gl.uniform2f(pass.scale,2*px/w,2*px/h)
      if(!first){
        gl.uniform2f(lit.resolution,w,h)
        gl.uniform1f(lit.px,px)
        gl.uniform1f(lit.showColor,coloured?1:0)
      }
      gl.drawArrays(gl.TRIANGLES,0,length/7)
    }
  }
  function schedule(){
    if(!disposed&&!frame)frame=requestAnimationFrame(draw)
  }
  const pointers=new Map()
  const saved=[canvas.style.touchAction,canvas.style.cursor,canvas.getAttribute('tabindex')]
  canvas.style.touchAction='none'
  canvas.style.cursor='grab'
  if(saved[2]===null)canvas.tabIndex=0
  function reset(){yaw=42*Math.PI/180;pitch=39*Math.PI/180;zoom=1;schedule()}
  function orbit(dx,dy) {
    yaw-=dx
    pitch=Math.min(1.565,Math.max(-1.565,pitch+dy))
    schedule()
  }
  function magnify(factor){
    zoom=Math.max(.44,Math.min(6,zoom*factor))
    schedule()
  }
  const stops=[]
  function listen(el,event,fn,opts){
    el.addEventListener(event,fn,opts)
    stops.push(()=>el.removeEventListener(event,fn,opts))
  }
  listen(canvas,'pointerdown',e=>{
    if(e.button!==0)return
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId,[e.clientX,e.clientY])
    canvas.style.cursor='grabbing'
  })
  const pinch=()=>{
    const [a,b]=pointers.values()
    return Math.max(4,Math.hypot(b[0]-a[0],b[1]-a[1]))
  }
  listen(canvas,'pointermove',e=>{
    const prev=pointers.get(e.pointerId)
    if(!prev)return
    const before=pointers.size>1?pinch():0
    pointers.set(e.pointerId,[e.clientX,e.clientY])
    if(before)magnify(pinch()/before)
    else{
      const speed=Math.PI/Math.max(160,Math.min(canvas.clientWidth,canvas.clientHeight))
      orbit((e.clientX-prev[0])*speed,(e.clientY-prev[1])*speed)
    }
  })
  for(const type of ['pointerup','pointercancel','lostpointercapture'])listen(canvas,type,e=>{
    pointers.delete(e.pointerId)
    if(!pointers.size)canvas.style.cursor='grab'
  })
  listen(canvas,'wheel',e=>{
    e.preventDefault()
    magnify(Math.exp(-e.deltaY*(e.deltaMode===1?.04:e.deltaMode===2?.35:.0016)))
  },{passive:false})
  listen(canvas,'dblclick',reset)
  listen(canvas,'keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return
    const run=({ArrowLeft:()=>orbit(-.12,0),ArrowRight:()=>orbit(.12,0),
      ArrowUp:()=>orbit(0,.1),ArrowDown:()=>orbit(0,-.1),'+':()=>magnify(1.15),
      '=':()=>magnify(1.15),'-':()=>magnify(1/1.15),Home:reset,'0':reset})[e.key]
    if(typeof run==='function'){e.preventDefault();run()}
  })
  listen(window,'resize',schedule)
  listen(canvas,'webglcontextlost',e=>e.preventDefault())
  listen(canvas,'webglcontextrestored',initialise)
  const observer=typeof ResizeObserver==='function'?new ResizeObserver(schedule):null
  observer?.observe(canvas)
  reset()
  initialise()
  return {reset,setColor(value){coloured=value;schedule()},dispose(){
    if(disposed)return
    disposed=true
    cancelAnimationFrame(frame)
    observer?.disconnect()
    stops.forEach(off=>off())
    for(const id of pointers.keys())if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id)
    canvas.style.touchAction=saved[0]
    canvas.style.cursor=saved[1]
    if(saved[2]===null)canvas.removeAttribute('tabindex')
    gl.useProgram(null)
    gl.deleteProgram(pre.p);gl.deleteProgram(lit.p)
    gl.deleteBuffer(buffer);gl.deleteTexture(texture)
    gl.deleteRenderbuffer(zb);gl.deleteFramebuffer(fb)
  }}
}
