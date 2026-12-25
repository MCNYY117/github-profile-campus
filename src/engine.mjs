// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
export function setup(canvas,mesh){
 const length=mesh.length
 let solid=length/9
 while(solid&&mesh[solid*9-3]<0)solid--
  const gl=canvas.getContext('webgl',{alpha:true,preserveDrawingBuffer:true,antialias:true,premultipliedAlpha:true})
  if(!gl) throw Error('浏览器未启用 WebGL，请在 GitHub 中查看 STL 模型。')
  const vertex=`
    attribute vec3 pos, normal, color;
    varying vec3 rgba;
    uniform float isolate;
    varying float alpha;
    uniform mat3 view;
    uniform vec2 scale, offset;
    varying vec3 n,v;
    void main(){
      rgba=color;
      alpha=pos.y < -5.20 ? 1.0 : 1.0-isolate;
      v=view*((pos-vec3(0.,-2.4,5.0))*.07142857);
      n=view*normal;
      gl_Position=vec4((v.xy-offset)*scale,-v.z*.95,1.);
    }`
  const high=gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT).precision>0
  const declarations='precision '+(high?'highp':'mediump')+' float; varying vec3 n,v,rgba; varying float alpha;\n'
  // First pass encodes depth into two channels; the final pass samples nearby
  // geometry to keep the recesses, plugs and casing seams readable in silver.
  const depth=declarations+`
    void main(){
      if(alpha<.01)discard;
      float d=gl_FragCoord.z*255.;
      gl_FragColor=vec4(floor(d)/255.,fract(d),0.,1.);
    }`
  const shade=declarations+`
    uniform sampler2D ztex;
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
      if(alpha<.01)discard;
      vec3 N=normalize(n);
      if(N.z<0.)N=-N;
      vec3 V=normalize(vec3(-v.xy*.25,1.));
      if(rgba.r<0.){
        // Pale low-iron glass. The reflected skylight moves with the viewing angle.
        float fr=pow(1.-clamp(dot(N,V),0.,1.),3.);
        float d=fract(v.x*3.2-v.y*1.75+dot(N,vec3(.14,.22,.03)));
        float sun=smoothstep(.45,.49,d)*(1.-smoothstep(.5,.58,d));
        sun+=smoothstep(.59,.607,d)*(1.-smoothstep(.62,.642,d))*.6;
        float a=alpha*clamp(-rgba.r+.11*fr+.13*sun,0.,.52);
        vec3 tint=mix(vec3(.24,.76,.96),vec3(.88,.99,1.),sun*.75+fr*.24);
        gl_FragColor=vec4(a*tint,a);
        return;
      }
      vec3 L=normalize(vec3(-.54,.82,.67));
      vec3 H=normalize(V+L);
      vec3 R=reflect(-V,N);
      float key=max(0.,dot(N,L));
      float sky=.5+.5*N.y;
      float rim=pow(1.-max(0.,dot(N,V)),3.);
      vec3 c=rgba*(.58+.2*sky+.42*key)+vec3(.02,.045,.078)*sky;
      c+=vec3(.085,.155,.18)*max(0.,dot(N,normalize(vec3(.8,.28,-.35))));
      c+=.13*pow(max(dot(H,N),0.),28.)+.042*rim;
      if(rgba.g>.7&&rgba.b>.92&&rgba.r<.5)c+=vec3(.045,.11,.10);
      if(rgba.r>.94&&rgba.g>.6)c+=vec3(.08,.046,.012);
      float shadow=0.;
      vec2 dir=vec2(.62,.785);
      for(int i=0;i<8;i++){
        shadow+=occ(dir*.007,N)+.8*occ(dir*.027,N);
        dir=mat2(.707107,.707107,-.707107,.707107)*dir;
      }
      c*=1.-min(.6,shadow*.136);
      gl_FragColor=vec4(c*alpha,alpha);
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
    gl.bindAttribLocation(p,1,'normal');gl.bindAttribLocation(p,2,'color')
    gl.linkProgram(p)
    if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
    const result={p}
    for (const name of ['view','offset','scale','resolution','px','isolate']) result[name]=gl.getUniformLocation(p,name)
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
    for(let i=0;i<3;i++) {
      gl.enableVertexAttribArray(i)
      gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12)
    }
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
  function draw(span,ox,oy,oz,cut){
    frame=0
    if(disposed||gl.isContextLost())return
    const W=canvas.width,H=canvas.height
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
    const dx=(a*ox+b*(oy+2.4))/14,dy=(s*(a*(oy+2.4)-b*ox)+c*(oz-5))/14
    const px=Math.min(w,h)*14/span
    for(const pass of [pre,lit]){
      const first=pass===pre
      gl.bindFramebuffer(gl.FRAMEBUFFER,first?fb:null)
      gl.bindTexture(gl.TEXTURE_2D,first?null:texture)
      if(first)gl.clearColor(1,0,0,1)
      else gl.clearColor(0,0,0,0)
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
      gl.useProgram(pass.p)
      gl.uniformMatrix3fv(pass.view,false,view)
      gl.uniform2f(pass.offset,dx,dy)
      gl.uniform1f(pass.isolate,cut)
      gl.uniform2f(pass.scale,2*px/w,2*px/h)
      if(!first){
        gl.uniform2f(lit.resolution,w,h)
        gl.uniform1f(lit.px,px)
      }
      gl.drawArrays(gl.TRIANGLES,0,solid)
      if(!first&&solid<length/9){
        gl.enable(gl.BLEND)
        gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
        gl.enable(gl.CULL_FACE)
        gl.depthMask(false)
        gl.drawArrays(gl.TRIANGLES,solid,length/9-solid)
        gl.depthMask(true)
        gl.disable(gl.CULL_FACE)
        gl.disable(gl.BLEND)
      }
    }
  }
  function schedule(){}
  initialise()
  return (az,el,...rest)=>{yaw=az*Math.PI/180;pitch=el*Math.PI/180;draw(...rest)}
}
