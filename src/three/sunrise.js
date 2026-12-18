/* Sunrise over the sea at Kanniyakumari, for the Home page hero.
   createSunrise(canvas, getProgress) starts the scene and returns a function that stops it and frees the GPU memory. */
import * as THREE from 'three'
import { Water } from 'three/examples/jsm/objects/Water.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import rocks from '../assets/rocks.webp'
import boat1 from '../assets/boat1.webp'
import boat2 from '../assets/boat2.webp'
import boat3 from '../assets/boat3.webp'

const IMG = { rocks, boat1, boat2, boat3 }

export function createSunrise(cv, getProgress = () => 0) {
 const RM = matchMedia('(prefers-reduced-motion: reduce)').matches

 const small=innerWidth<760;
 const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
 const PR=Math.min(devicePixelRatio,small?1.5:1.75);R.setPixelRatio(PR);
 R.toneMapping=THREE.NoToneMapping;
 const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,1,20000);
 const sun=new THREE.Vector3();
 S.fog=new THREE.Fog(0xf6b487,900,5200);

 /* ---------- sky ---------- */
 const skyU={sunDir:{value:sun},p:{value:0},t:{value:0}};
 S.add(new THREE.Mesh(new THREE.SphereGeometry(9000,64,32),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:skyU,
  vertexShader:`varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 vD;uniform vec3 sunDir;uniform float p,t;
  float h2(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
  float n2(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 q){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n2(q);q*=2.03;a*=.5;}return v;}
  void main(){
   vec3 d=normalize(vD);float h=d.y,s=max(dot(d,sunDir),0.);
   vec3 zen=mix(vec3(.07,.12,.32),vec3(.22,.45,.80),p);
   vec3 mid=mix(vec3(.36,.30,.56),vec3(.58,.70,.92),p);
   vec3 low=mix(vec3(.95,.47,.34),vec3(1.,.78,.60),p);
   vec3 hor=mix(vec3(1.,.76,.44),vec3(1.,.93,.78),p);
   vec3 c=hor;
   c=mix(c,low,smoothstep(0.,.05+.04*(1.-s),h));
   c=mix(c,mid,smoothstep(.07,.28,h));
   c=mix(c,zen,smoothstep(.26,.75,h));
   c+=vec3(1.,.55,.28)*pow(s,5.)*.32*(1.-p*.6);
   c+=vec3(1.,.72,.38)*pow(s,40.)*.42;
   c+=vec3(1.,.86,.6)*pow(s,500.)*.45;
   /* light rays fanning out from the sun */
   vec3 u=normalize(cross(sunDir,vec3(0.,1.,0.))),v=cross(u,sunDir);
   float ang=atan(dot(d,v),dot(d,u));
   float ray=smoothstep(.45,.95,n2(vec2(ang*7.,t*.04)))*smoothstep(.0,.04,h);
   c+=vec3(1.,.8,.55)*ray*pow(s,6.)*.1*(1.-p*.7);
   /* clouds lit from below by the rising sun */
   if(h>0.){vec2 uv=d.xz/(h+.12);float cl=fbm(uv*vec2(1.2,3.2)+vec2(t*.012,0.));
    cl=smoothstep(.52,.78,cl)*smoothstep(.0,.05,h)*(1.-smoothstep(.22,.45,h));
    vec3 lit=mix(vec3(.58,.34,.44),vec3(1.,.70,.48),pow(s,3.)*.9+.1);lit=mix(lit,vec3(1.,.93,.86),p*.7);
    lit+=vec3(1.,.85,.6)*pow(s,12.)*.5*cl;
    c=mix(c,lit,cl*.75);}
   /* crisp sun disc */
   c=mix(c,vec3(1.,.90,.66),smoothstep(.99935,.99960,s));
   c=mix(c,vec3(1.,1.,.94),smoothstep(.99955,.99985,s));
   if(h<0.)c=mix(hor,vec3(.05,.22,.28),smoothstep(0.,-.08,h));
   gl_FragColor=vec4(c,1.);
  }`})));

 /* ---------- water: mipmapped normal map so distant sparkle stays smooth ---------- */
 const N=256,hg=new Float32Array(N*N);
 for(const [g,a] of [[8,1],[16,.55],[32,.28],[64,.12]]){const rnd=new Float32Array(g*g).map(()=>Math.random()),sm=x=>x*x*(3-2*x);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const fx=x/N*g,fy=y/N*g,x0=fx|0,y0=fy|0,tx=sm(fx-x0),ty=sm(fy-y0),x1=(x0+1)%g,y1=(y0+1)%g;
   hg[y*N+x]+=((rnd[y0*g+x0]*(1-tx)+rnd[y0*g+x1]*tx)*(1-ty)+(rnd[y1*g+x0]*(1-tx)+rnd[y1*g+x1]*tx)*ty)*a}}
 const px=new Uint8Array(N*N*4);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const nx=(hg[y*N+(x+N-1)%N]-hg[y*N+(x+1)%N])*4.5,ny=(hg[((y+N-1)%N)*N+x]-hg[((y+1)%N)*N+x])*4.5,m=Math.hypot(nx,ny,1),i=(y*N+x)*4;
  px[i]=(nx/m*.5+.5)*255;px[i+1]=(ny/m*.5+.5)*255;px[i+2]=(1/m*.5+.5)*255;px[i+3]=255}
 const nt=new THREE.DataTexture(px,N,N,THREE.RGBAFormat);
 nt.wrapS=nt.wrapT=THREE.RepeatWrapping;nt.generateMipmaps=true;nt.minFilter=THREE.LinearMipmapLinearFilter;nt.magFilter=THREE.LinearFilter;
 nt.anisotropy=R.capabilities.getMaxAnisotropy();nt.needsUpdate=true;
 const water=new Water(new THREE.PlaneGeometry(12000,12000),{textureWidth:small?512:1024,textureHeight:small?512:1024,waterNormals:nt,
  sunDirection:new THREE.Vector3(),sunColor:0xffc47a,waterColor:0x0b4a5a,distortionScale:2.4,fog:true,alpha:1});
 water.rotation.x=-Math.PI/2;water.material.uniforms.size.value=1.3;S.add(water);

 /* ---------- light ---------- */
 S.add(new THREE.HemisphereLight(0xff9a70,0x0a2a33,.5));
 const key=new THREE.DirectionalLight(0xffa066,.55);S.add(key);
 const dark=new THREE.MeshStandardMaterial({color:0x34221d,roughness:1,flatShading:true});
 const M=(geo,x,y,z,ry=0,rz=0)=>{const m=new THREE.Mesh(geo,dark);m.position.set(x,y,z);m.rotation.set(0,ry,rz);return m};
 const B=(w,h,d,x,y,z,ry)=>M(new THREE.BoxGeometry(w,h,d),x,y,z,ry);
 const rock=(sx,sy,sz)=>{const g=new THREE.IcosahedronGeometry(1,3),p=g.attributes.position;for(let i=0;i<p.count;i++){const k=1+(Math.sin(p.getX(i)*9)+Math.cos(p.getZ(i)*7))*.07+(Math.random()-.5)*.12;p.setXYZ(i,p.getX(i)*k*sx,Math.max(p.getY(i)*k*sy,-sy*.25),p.getZ(i)*k*sz)}g.computeVertexNormals();return new THREE.Mesh(g,dark)};

 /* ---------- the Vivekananda Rock Memorial and Thiruvalluvar Statue, traced from a photo of the real site
      and backlit by the sunrise (img/rocks.webp: 2048 x 533, waterline at the bottom edge) ---------- */
 const RW=3072,RH=789,SINK=.05;
 const isleMat=new THREE.MeshBasicMaterial({transparent:true,side:THREE.DoubleSide,visible:false});
 const isle=new THREE.Mesh(new THREE.PlaneGeometry(1,RH/RW),isleMat);
 const isles=new THREE.Group();isles.add(isle);S.add(isles);
 new THREE.TextureLoader().load(IMG.rocks,tex=>{tex.anisotropy=R.capabilities.getMaxAnisotropy();isleMat.map=tex;isleMat.visible=true;isleMat.needsUpdate=true});
 const far=rock(520,14,60);far.position.set(-1500,-3,-3300);S.add(far);

 /* ---------- local boats: a sailing vallam, a motorised fishing boat and a kattumaram ---------- */
 const wakeTex=(()=>{const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');
  for(let i=0;i<40;i++){const t=i/40;x.strokeStyle=`rgba(255,240,220,${(1-t)*.5})`;x.lineWidth=1.5;x.beginPath();x.moveTo(256-t*256,32-t*26*Math.random());x.lineTo(256-t*256-20,32-t*28);x.stroke();
   x.beginPath();x.moveTo(256-t*256,32+t*26*Math.random());x.lineTo(256-t*256-20,32+t*28);x.stroke()}
  const g=x.createLinearGradient(0,0,256,0);g.addColorStop(0,'rgba(255,240,220,0)');g.addColorStop(1,'rgba(255,240,220,.45)');x.fillStyle=g;x.fillRect(150,28,106,8);
  return new THREE.CanvasTexture(c)})();
 const BOATS=[{src:IMG.boat1,w:924,h:826,len:15,z:-300,sp:.0032,o:.15,sink:.07},
  {src:IMG.boat2,w:1073,h:543,len:21,z:-400,sp:.0022,o:.62,sink:.12},
  {src:IMG.boat3,w:774,h:258,len:9,z:-230,sp:.0016,o:.42,sink:.32}];
 const boats=BOATS.map(B=>{const g=new THREE.Group(),bh=B.len*B.h/B.w;
  const mat=new THREE.MeshBasicMaterial({transparent:true,side:THREE.DoubleSide,visible:false});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(B.len,bh),mat);m.position.y=bh*(.5-B.sink);g.add(m);
  new THREE.TextureLoader().load(B.src,t=>{t.anisotropy=R.capabilities.getMaxAnisotropy();mat.map=t;mat.visible=true;mat.needsUpdate=true});
  const wk=new THREE.Mesh(new THREE.PlaneGeometry(B.len*1.8,B.len*.45),new THREE.MeshBasicMaterial({map:wakeTex,transparent:true,depthWrite:false}));
  wk.rotation.x=-Math.PI/2;wk.position.set(-B.len*1.05,.06,0);g.add(wk);
  g.userData={B,m,bh};S.add(g);return g});


 /* ---------- gulls ---------- */
 const birds=[],bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute([-3.4,0,0,-1.2,.4,0,-1.2,.4,0,0,0,0,0,0,0,1.2,.4,0,1.2,.4,0,3.4,0,0],3));
 for(let i=0;i<9;i++){const b=new THREE.LineSegments(bg.clone(),new THREE.LineBasicMaterial({color:0x2a1a18}));b.userData={o:Math.random()*6,sp:.6+Math.random()*.6,y:48+Math.random()*40,z:-260-Math.random()*160,f:Math.random()};S.add(b);birds.push(b)}

 /* ---------- post: bloom, warm grade, vignette ---------- */
 let comp=null,bloom=null;
 if(!small&&EffectComposer&&UnrealBloomPass){
  comp=new EffectComposer(R);comp.setPixelRatio(PR);
  comp.addPass(new RenderPass(S,cam));
  bloom=new UnrealBloomPass(new THREE.Vector2(256,256),.32,.45,.975);comp.addPass(bloom);
  comp.addPass(new ShaderPass({uniforms:{tDiffuse:{value:null},t:{value:0}},
   vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform sampler2D tDiffuse;uniform float t;varying vec2 vUv;
    void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;
     c=pow(c,vec3(1.03,1.,.98));
     float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.08);
     vec2 q=vUv-.5;c*=1.-dot(q,q)*.55;
     c+=(fract(sin(dot(vUv*vec2(1e3,1.3e3)+t,vec2(12.9898,78.233)))*43758.5453)-.5)*.018;
     gl_FragColor=vec4(c,1.);}`}));
 }

 /* ---------- layout: place things at chosen screen positions so the headline never covers them ---------- */
 let th=1,wide=true;
 const X=(f,z)=>(2*f-1)*th*(130-z);
 const L=()=>wide?{c:.775,w:.56,sun:.8,boat:[.64,1.08]}:{c:.5,w:1.02,sun:.6,boat:[-.1,1.1]};
 const IZ=-560;const place=()=>{const l=L(),pw=l.w*2*th*(130-IZ);isle.scale.set(pw,pw,1);isle.position.y=pw*RH/RW*(.5-SINK);isles.position.set(X(l.c,IZ),0,IZ)};
 const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;wide=w/h>1.15;R.setSize(w,h,false);if(comp)comp.setSize(w,h);
  cam.aspect=w/h;cam.fov=wide?38:56;cam.updateProjectionMatrix();th=Math.tan(THREE.MathUtils.degToRad(cam.fov/2))*cam.aspect;place()};
 const ro=new ResizeObserver(size);ro.observe(cv);size();
 const setSun=el=>{sun.setFromSphericalCoords(1,THREE.MathUtils.degToRad(90-el),Math.atan2((2*L().sun-1)*th,-1));
  water.material.uniforms.sunDirection.value.copy(sun);key.position.copy(sun).multiplyScalar(1000);
  const p=Math.min(1,Math.max(0,(el-1)/14));skyU.p.value=p;S.fog.color.setRGB(.96+.04*p,.70+.2*p,.53+.25*p)};

 let mx=0,my=0;const onMove=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};addEventListener('pointermove',onMove,{passive:true});
 let vis=true;const io=new IntersectionObserver(e=>vis=e[0].isIntersecting);io.observe(cv);
 const clock=new THREE.Clock();let intro=RM?1:0;
 const frame=()=>{
  const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime,sp=getProgress();
  intro=Math.min(1,intro+dt/4);const ie=1-Math.pow(1-intro,3);
  setSun(.4+ie*2.4+sp*8);skyU.t.value=t;
  water.material.uniforms.time.value+=dt*.45;
  const bl=L().boat;
  boats.forEach((g,i)=>{const {B,m,bh}=g.userData,f=bl[0]+((B.o+t*B.sp)%1)*(bl[1]-bl[0]);
   g.position.set(X(f,B.z),Math.sin(t*1.2+i*2)*.22,B.z);
   g.rotation.y=Math.atan2(cam.position.x-g.position.x,cam.position.z-g.position.z);
   m.rotation.z=Math.sin(t*1.05+i)*.035;m.position.y=bh*(.5-B.sink)+Math.sin(t*1.6+i*3)*.12});
  birds.forEach(b=>{const u=b.userData,p=b.geometry.attributes.position,f=Math.sin(t*7*u.sp+u.o)*1.4;
   p.setY(0,f);p.setY(7,f);p.setY(1,.4+f*.4);p.setY(2,.4+f*.4);p.setY(5,.4+f*.4);p.setY(6,.4+f*.4);p.needsUpdate=true;
   const ff=(u.f+t*.01*u.sp)%1;b.position.set(X(wide?.5+ff*.55:ff,u.z),u.y+Math.sin(t*.7+u.o)*3,u.z)});
  cam.position.x+=((mx*8)-cam.position.x)*.04;
  cam.position.y+=((3+ie*5+sp*10-my*2.5)-cam.position.y)*.05;
  cam.position.z=230-ie*100-sp*30;
  cam.lookAt(cam.position.x*.6,wide?32:150,-500);
  isles.rotation.y=Math.atan2(cam.position.x-isles.position.x,cam.position.z-isles.position.z);
  if(comp){comp.passes[2].uniforms.t.value=t%10;comp.render()}else R.render(S,cam);
 };
 frame();cv.classList.add('ok');
 if(!RM)R.setAnimationLoop(()=>{if(vis)frame()});

 return () => {
  R.setAnimationLoop(null)
  ro.disconnect(); io.disconnect(); removeEventListener('pointermove', onMove)
  S.traverse(o => { if (o.geometry) o.geometry.dispose(); const m = o.material; if (m) [].concat(m).forEach(x => { if (x.map) x.map.dispose(); x.dispose() }) })
  if (comp) comp.passes.forEach(p => p.dispose && p.dispose())
  R.dispose()
 }
}
