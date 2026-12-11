// The game uses +z for forward travel. Mesh space uses standard right-handed -Z.
const {Matrix4:M,Matrix3:N,Vector3:V,Vector2:V2,Quaternion:Q,Euler:E}=MeshKit;
const I=new M(), upAxis=new V(0,1,0), gl=canvas.getContext('webgl',{antialias:true,alpha:false,depth:true,preserveDrawingBuffer:!WX});
if(!gl)throw Error('WebGL unavailable');
let contextLost=false;
const programs=[],meshes=new Map();
function shader(v,f){
 const program=compile(v,f);programs.push({program,v,f});return program
}
function compile(v,f){
 const p=gl.createProgram();
 for(const [k,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
  let a=gl.createShader(k);gl.shaderSource(a,s);gl.compileShader(a);
  if(!gl.getShaderParameter(a,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(a));
  gl.attachShader(p,a);gl.deleteShader(a)
 }
 gl.bindAttribLocation(p,0,'a');gl.bindAttribLocation(p,1,v.includes('vec2 uv')?'uv':'normal');gl.bindAttribLocation(p,2,'color');
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 let u={};for(let name of ['vp','m','sun','tex','eye','sky','fog','aspect','pitch','tint','bias','sz'])u[name]=gl.getUniformLocation(p,name);
 return {p,u}
}
const flatVS='attribute vec2 a;varying vec2 uv;void main(){uv=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const layer=shader(flatVS,'precision mediump float;varying vec2 uv;uniform sampler2D tex;void main(){gl_FragColor=texture2D(tex,vec2(uv.x,1.-uv.y));}');
const backdrop=shader(flatVS,`precision mediump float;varying vec2 uv;uniform vec3 sky,fog;uniform float pitch;
void main(){float h=clamp((uv.y-.5)*1.12-pitch*.88,0.,1.);gl_FragColor=vec4(mix(fog,sky,smoothstep(-.12,.37,h)),1.);}`);
const shadow=shader('attribute vec3 a;uniform mat4 vp,m;void main(){gl_Position=vp*m*vec4(a,1.);}',`precision highp float;
void main(){float d=gl_FragCoord.z;gl_FragColor=vec4(floor(d*255.)/255.,fract(d*255.),0.,1.);}`);
const signShader=shader(`attribute vec3 a;attribute vec2 uv;uniform mat4 vp,m;uniform vec3 eye;varying vec2 vuv;varying vec3 dir;
void main(){vec4 w=m*vec4(a,1.);dir=eye-w.xyz;vuv=uv;gl_Position=vp*w;}`,`precision mediump float;
varying vec2 vuv;varying vec3 dir;uniform sampler2D tex;uniform vec3 fog;
void main(){vec4 c=texture2D(tex,vuv);if(c.a<.05)discard;gl_FragColor=vec4(mix(c.rgb,fog,smoothstep(44.,155.,length(dir))*.92),c.a);}`);
const scene=shader(`attribute vec3 a,normal,color;uniform mat4 vp,m,sun;uniform vec3 eye;
 varying vec3 n,col,sc,dir,wp;void main(){vec4 w=m*vec4(a,1.);wp=w.xyz;dir=eye-w.xyz;n=normalize(mat3(m)*normal);col=color;
 sc=(sun*vec4(w.xyz+n*.028,1.)).xyz*.5+.5;gl_Position=vp*w;}`,`precision highp float;
 varying vec3 n,col,sc,dir,wp;uniform vec3 fog,tint;uniform sampler2D tex;uniform float bias;uniform vec2 sz;
 float lit(vec2 delta){vec2 v=texture2D(tex,sc.xy+delta/1024.).rg;return step(sc.z-.0011,v.x+v.y/255.);}
 void main(){
 if(bias>0.&&wp.y>1.5&&length(dir)<bias-.53){
  vec2 dp=vec2((gl_FragCoord.x-sz.x*.5)/sz.y,gl_FragCoord.y/sz.y-.43);
  if(length(dp*vec2(1.38,1.))<.193 && mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y)*2.,4.)>0.)discard;
 }
 vec3 N=normalize(n),L=normalize(vec3(-.58,1.,.42));float d=max(dot(N,L),0.);
 float p=1.;if(min(sc.x,sc.y)>.003&&max(sc.x,sc.y)<.997&&sc.z<1.){
 p=.25*(lit(vec2(-.55,-.55))+lit(vec2(.55,-.55))+lit(vec2(-.55,.55))+lit(vec2(.55,.55)));}
 float rim=pow(1.-max(0.,dot(normalize(dir),N)),3.);
 vec3 base=col*tint;
 if(N.y>.94&&abs(wp.y)<.09){
  float fade=1.-smoothstep(14.,42.,length(dir));
  vec2 cell=fract(wp.xz*.75)-.5;
  float stud=1.-smoothstep(.20,.27,length(cell));
  float seam=smoothstep(.45,.495,max(abs(cell.x),abs(cell.y)));
  base*=1.+fade*(stud*.055-seam*.065);
 }
 vec3 light=vec3(.62,.66,.74)+N.y*.12+vec3(.34,.305,.228)*d*p;
 vec3 res=base*light+vec3(.052,.058,.06)*rim+vec3(.024,.018,.012)*d;
 gl_FragColor=vec4(mix(res,fog,smoothstep(44.,155.,length(dir))*.92),1.);}`);
function buffer(data){let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);// Bound individual transfers for software WebGL and mobile GPU drivers.
 gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.STATIC_DRAW);
 for(let start=0;start<data.length;start+=65536)
  gl.bufferSubData(gl.ARRAY_BUFFER,start*data.BYTES_PER_ELEMENT,data.subarray(start,start+65536));
 return b}
let quadBuffer=buffer(new Float32Array([-1,-1,1,-1,-1,1,1,1]));
const signVerts=new Float32Array([-.5,-.5,0,0,1,.5,-.5,0,1,1,.5,.5,0,1,0,-.5,-.5,0,0,1,.5,.5,0,1,0,-.5,.5,0,0,0]);
let signQuad=buffer(signVerts);
function texture(filter){
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
 for(let a of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,a,filter);
 for(let a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,gl.CLAMP_TO_EDGE);
 return t
}
const signBoards=[];
function makeSignBoard(w,h,drawFn){
 const cv=WX?wx.createCanvas():document.createElement('canvas');
 cv.width=w;cv.height=h;
 const ctx2d=cv.getContext('2d');
 const b={canvas:cv,ctx:ctx2d,tex:texture(gl.LINEAR),key:'',w,h,drawFn,update(key,...args){
  if(b.key===key)return;
  b.key=key;b.drawFn(b.ctx,b.w,b.h,...args);
  gl.bindTexture(gl.TEXTURE_2D,b.tex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,b.canvas);
 }};
 signBoards.push(b);return b
}
let hudTex,depthTex,fb,rb;
function targets(){
 hudTex=texture(gl.LINEAR);depthTex=texture(gl.NEAREST);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1024,1024,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 fb=gl.createFramebuffer();rb=gl.createRenderbuffer();
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,depthTex,0);
 gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,1024,1024);
 gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);
}
targets();
if(canvas.addEventListener){
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();contextLost=true});
 canvas.addEventListener('webglcontextrestored',()=>{
  for(const {program,v,f} of programs)Object.assign(program,compile(v,f));
  quadBuffer=buffer(new Float32Array([-1,-1,1,-1,-1,1,1,1]));signQuad=buffer(signVerts);targets();
  for(const b of signBoards){b.tex=texture(gl.LINEAR);b.key=''}
  for(const [g,fn] of meshes){Object.assign(g,uploadMesh(fn))}
  first=true;contextLost=false;last=0
 })
}
const hexCache={};
function rgb(s){if(Array.isArray(s))return s;if(!hexCache[s]){let n=parseInt(s.substring(1),16);hexCache[s]=[(n>>16)/255,((n>>8)&255)/255,(n&255)/255]}return hexCache[s]}
function mat(x=0,y=0,z=0,ry=0,rx=0,rz=0,k=1){return new M().compose(new V(x,y,z),new Q().setFromEuler(new E(rx,ry,rz,'YXZ')),new V(k,k,k))}
function child(m,...args){return m.clone().multiply(mat(...args))}
const cache=new Map();
function geom(id,make){if(!cache.has(id))cache.set(id,make());return cache.get(id)}
let batchData,local=I;
function batch(fn){const g=uploadMesh(fn);meshes.set(g,fn);return g}
function uploadMesh(fn){
 batchData=[];local=I;fn();
 let data=new Float32Array(batchData);batchData=null;
 return {b:buffer(data),count:data.length/9}
}
function group(m,fn){let last=local;local=last.clone().multiply(m);fn();local=last}
function mesh(g,x,y,z,w,h,d,color,rx=0,ry=0,rz=0){
 const m=child(local,x,y,z,ry,rx,rz).scale(new V(w,h,d)),nm=new N().getNormalMatrix(m);
 const pos=g.attributes.position,n=g.attributes.normal,idx=g.index,pt=new V(),norm=new V(),col=rgb(color);
 for(let j=0;j<(idx?idx.count:pos.count);j++){
  let i=idx?idx.getX(j):j;pt.fromBufferAttribute(pos,i).applyMatrix4(m);norm.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();
  batchData.push(pt.x,pt.y,pt.z,norm.x,norm.y,norm.z,...col)
 }
}
function block(x,y,z,w,h,d,f,rx=0,ry=0,rz=0){mesh(geom('box',()=>new MeshKit.BoxGeometry()),x,y,z,w,h,d,f,rx,ry,rz)}
function soft(x,y,z,w,h,d,f,rx=0,ry=0,rz=0){mesh(geom('soft',()=>new MeshKit.RoundedBoxGeometry(1,1,1,1,.21)),x,y,z,w,h,d,f,rx,ry,rz)}
function ball(x,y,z,w,h,d,f,rx=0,ry=0,rz=0){mesh(geom('ball',()=>new MeshKit.SphereGeometry(1,12,8)),x,y,z,w,h,d,f,rx,ry,rz)}
function rock(x,y,z,w,h,d,f,rx=0,ry=0,rz=0){mesh(geom('gem',()=>new MeshKit.DodecahedronGeometry(1)),x,y,z,w,h,d,f,rx,ry,rz)}
function cyl(x,y,z,r,h,t,f,rx=0,ry=0,rz=0,n=12){
 mesh(geom('c'+t+':'+n,()=>new MeshKit.CylinderGeometry(t,1,1,n)),x,y,z,r,h,r,f,rx,ry,rz)
}
function ring(x,y,z,r,t,f){mesh(geom('ring'+t,()=>new MeshKit.TorusGeometry(1,t,6,36)),x,y,z,r,r,r,f,PI/2)}
function lathe(profile,color){mesh(new MeshKit.LatheGeometry(profile.map(q=>new V2(...q)),24),0,0,0,1,1,1,color)}
let yaw=0,pitch=.42,zoom=11.5,heading=PI,pan=null,pinch=null,camX=0,camZ=0,first=true,camY=0,draws=0,tris=0;
const vp=new M(),inv=new M(),lightVP=new M(),eye=new V(),look=new V(),skyTint=[.82,.944,.985],skyCol=[.514,.847,1];
function view(eye,target){return new M().lookAt(eye,target,upAxis).setPosition(eye).invert()}
function blendAtmosphere(){
 const w=zoneAt(P.z),z0=zoneStart(w),z1=zoneEnd(w);
 const fogA=w?rgb(realms[w][2]):[.82,.944,.985],skyA=w?rgb(realms[w][3]):rgb(palettes[0][0]);
 let w2=w,t=0;
 if(w>0&&P.z-z0<6){w2=w-1;t=clamp((6-(P.z-z0))/12,0,.5)}
 else if(w<12&&z1-P.z<6){w2=w+1;t=clamp((6-(z1-P.z))/12,0,.5)}
 const fogB=w2?rgb(realms[w2][2]):[.82,.944,.985],skyB=w2?rgb(realms[w2][3]):rgb(palettes[0][0]);
 for(let k=0;k<3;k++){skyTint[k]=mix(fogA[k],fogB[k],t);skyCol[k]=mix(skyA[k],skyB[k],t)}
}
function camera(dt){
 if(camGoal){
  const cl=1-Math.exp(-dt*7);
  let dy=Math.atan2(sin(camGoal.yaw-yaw),cos(camGoal.yaw-yaw));
  yaw+=dy*cl;pitch=mix(pitch,camGoal.pitch,cl);zoom=mix(zoom,camGoal.zoom,cl);
  if(Math.abs(dy)<.005&&Math.abs(pitch-camGoal.pitch)<.005&&Math.abs(zoom-camGoal.zoom)<.01){yaw=camGoal.yaw;pitch=camGoal.pitch;zoom=camGoal.zoom;camGoal=null}
 }
 const lag=first?1:1-Math.exp(-dt*16);first=false;
 const tx=mode==='shop'?treadmillPos.x:P.x,tz=mode==='shop'?treadmillPos.z:P.z,ty=mode==='shop'?-.05:P.y*.35;
 const tlag=mode==='shop'?1-Math.exp(-dt*8):lag;
 camX=mix(camX,tx,tlag);camZ=mix(camZ,tz,tlag);camY=mix(camY,ty,tlag);
 const sx0=camShake&&!mode?sin(clock*37)*camShake:0,sy0=camShake&&!mode?cos(clock*43)*camShake*.6:0;
 look.set(camX+sx0,.72+camY+sy0,-camZ);
 let k=zoom*(carrying&&!mode?1-chaseDanger*.14:1);
 // Shorten the boom when a tree or a building crosses the line of sight.
 for(const [x,z,r,h] of blockers){
  const dx=x-camX,dz=z+camZ,t=-dx*sin(yaw)+dz*cos(yaw);
  if(t<=.1||t>k+r+.2||Math.abs(dx*cos(yaw)+dz*sin(yaw))>=r+.18||look.y+t*Math.tan(pitch)>h+.4)continue;
  const near=t-Math.sqrt(Math.max(0,(r+.18)**2-(dx*cos(yaw)+dz*sin(yaw))**2));
  k=Math.min(k,Math.max(3.2,near/cos(pitch)-.1))
 }
 const head=cos(pitch)*k;
 eye.set(look.x-sin(yaw)*head,look.y+sin(pitch)*k,look.z+cos(yaw)*head);
 const t=.085*Math.tan(.49)*Math.max(1,1.35*H/W),r=t*W/H;
 vp.makePerspective(-r,r,1.15*t,-.85*t,.085,185).multiply(view(eye,look));inv.copy(vp).invert();
 const center=new V(Math.round(P.x),0,-Math.round(P.z));
 lightVP.makeOrthographic(-34,34,34,-34,.5,115).multiply(view(center.clone().add(new V(-28,48,20)),center))
}
function project(x,z,y=0){
 const p=new V(x,y+heightAt(z),-z),v=p.clone().applyMatrix4(vp);
 return {x:(v.x+1)*W/2,y:(1-v.y)*H/2,visible:v.z>-1&&v.z<1&&Math.abs(v.x)<1&&Math.abs(v.y)<1,d:p.distanceTo(eye)}
}
function ground(x,y){
 const a=new V(2*x/W-1,1-2*y/H,.8).applyMatrix4(inv).sub(eye);
 if(a.y>=-.0001)return null;
 return eye.clone().addScaledVector(a,-eye.y/a.y)
}
let queue=[],signQueue=[];
function submit(g,m=I,tint=[1,1,1],cast=true,occlude=false){queue.push({g,m,tint,cast,occlude})}
function submitSign(board,m,w,h){signQueue.push({board,m:m.clone().scale(new V(w,h,1))})}
function drawSigns(){
 if(!signQueue.length)return;
 gl.useProgram(signShader.p);let u=signShader.u;
 gl.uniformMatrix4fv(u.vp,false,vp.elements);gl.uniform3f(u.eye,eye.x,eye.y,eye.z);gl.uniform3fv(u.fog,skyTint);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.disableVertexAttribArray(2);
 gl.bindBuffer(gl.ARRAY_BUFFER,signQuad);
 gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);
 for(const {board,m} of signQueue){
  gl.bindTexture(gl.TEXTURE_2D,board.tex);gl.uniform1i(u.tex,0);
  gl.uniformMatrix4fv(u.m,false,m.elements);gl.drawArrays(gl.TRIANGLES,0,6);draws++;tris+=2
 }
 gl.disable(gl.BLEND)
}
function drawQueue(pass,projection){
 gl.useProgram(pass.p);let u=pass.u;gl.uniformMatrix4fv(u.vp,false,projection.elements);
 if(pass===scene){gl.uniformMatrix4fv(u.sun,false,lightVP.elements);gl.uniform3f(u.eye,eye.x,eye.y,eye.z);gl.uniform3fv(u.fog,skyTint);gl.bindTexture(gl.TEXTURE_2D,depthTex);gl.uniform1i(u.tex,0)}
 gl.enableVertexAttribArray(0);for(let i=1;i<3;i++)if(pass===scene)gl.enableVertexAttribArray(i);else gl.disableVertexAttribArray(i);
 for(let {g,m,tint,cast,occlude} of queue){
  if(!cast&&pass===shadow)continue;
  gl.bindBuffer(gl.ARRAY_BUFFER,g.b);gl.vertexAttribPointer(0,3,gl.FLOAT,false,36,0);
  if(pass===scene){gl.vertexAttribPointer(1,3,gl.FLOAT,false,36,12);gl.vertexAttribPointer(2,3,gl.FLOAT,false,36,24);gl.uniform3fv(u.tint,tint);gl.uniform1f(u.bias,occlude?eye.distanceTo(look):0);gl.uniform2f(u.sz,canvas.width,canvas.height)}
  gl.uniformMatrix4fv(u.m,false,m.elements);gl.drawArrays(gl.TRIANGLES,0,g.count);draws++;tris+=g.count/3
 }
}
function screen(p){
 gl.useProgram(p.p);gl.disable(gl.DEPTH_TEST);gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);gl.enableVertexAttribArray(0);
 gl.bindBuffer(gl.ARRAY_BUFFER,quadBuffer);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 if(p===layer){
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.bindTexture(gl.TEXTURE_2D,hudTex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,ui);gl.uniform1i(p.u.tex,0)
 }else{gl.uniform3fv(p.u.sky,skyCol);gl.uniform3fv(p.u.fog,skyTint);gl.uniform1f(p.u.pitch,pitch)}
 gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.disable(gl.BLEND)
}
function worldFrame(dt){
 ensureWorldMeshes();
 blendAtmosphere();
 camera(dt);queue=[];signQueue=[];draws=2;tris=4;compose();
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,1024,1024);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.enable(gl.DEPTH_TEST);drawQueue(shadow,lightVP);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,canvas.width,canvas.height);
 gl.clear(gl.DEPTH_BUFFER_BIT);screen(backdrop);gl.enable(gl.DEPTH_TEST);drawQueue(scene,vp);drawSigns()
}
