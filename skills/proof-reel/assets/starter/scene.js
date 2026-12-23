import * as T from 'three'
import shots from './shots.js'
const W=Number(qWidth()),H=W*16/9,q=new URLSearchParams(location.search),i=Number(location.search.slice(1))||1
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.setSize(W,H,false);document.body.append(renderer.domElement)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(48,W/H,.03,400)
camera.up.set(0,0,1)
const add=(o,...p)=>{scene.add(o);if(p.length)o.position.set(...p);return o}
const point=(c,k,d,...p)=>{const l=add(new T.PointLight(c,k,d||0,2),...p);return l}
const canvas=document.createElement('canvas');canvas.width=canvas.height=128
{const g=canvas.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64)
for(const [t,a] of [[0,1],[.1,.55],[.4,.13],[1,0]])r.addColorStop(t,'rgba(255,255,255,'+a+')')
g.fillStyle=r;g.fillRect(0,0,128,128)}
const tex=new T.CanvasTexture(canvas)
function glow(c,k,d,...p){
 const o=add(new T.Sprite(new T.SpriteMaterial({map:tex,color:c,transparent:true,opacity:k,depthWrite:false,blending:T.AdditiveBlending,fog:false})),...p)
 o.scale.setScalar(d);return o
}
const noise=`
float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise2(vec2 p){vec2 b=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(b),hash(b+vec2(1,0)),f.x),mix(hash(b+vec2(0,1)),hash(b+1.),f.x),f.y);}
`
let seed=1931
const rand=()=>(seed=seed*16807%2147483647)/2147483647
const P={T,scene,camera,add,point,glow,noise,rand,tex}
const look=await shots[i-1](P)
// toon pass on every standard material (style.js): three light bands, cool shadows, warm lights, rim
scene.traverse(o=>{
 const m=o.material
 if(!m?.isMeshStandardMaterial||m.userData.raw||m.userData.toon)return
 m.userData.toon=true
 const prior=m.onBeforeCompile
 m.customProgramCacheKey=()=>'toon'+(m.userData.key||'')
 m.onBeforeCompile=s=>{
  if(prior)prior(s)
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
  float shade=dot(normal,normalize(vec3(${look.light||'-.45,.5,.74'})));
  float tone=.22+.32*smoothstep(-.22,-.19,shade)+.55*smoothstep(.31,.35,shade)+.32*smoothstep(.78,.81,shade);
  float rim=smoothstep(.79,.84,1.-abs(dot(normal,normalize(vViewPosition))));
  vec3 base=diffuseColor.rgb;
  outgoingLight=base*mix(vec3(.5,.56,.96),vec3(1.14,1.,.86),tone*.73)*tone*${(look.key??.62).toFixed(2)}+${(look.lit??.32).toFixed(2)}*min(outgoingLight,vec3(2.4));
  outgoingLight+=vec3(.022,.03,.07)*(1.-smoothstep(.05,.55,shade));
  outgoingLight+=rim*vec3(${look.rim||'.5,.16,.12'})*smoothstep(-.24,.23,shade);
  #include <opaque_fragment>`)
 }
})
const rt=new T.WebGLRenderTarget(W,H,{samples:4,type:T.HalfFloatType})
const post=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1)
post.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms:{frame:{value:rt.texture}},
 vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:noise+`
 varying vec2 u;uniform sampler2D frame;
 void main(){
 vec3 c=texture2D(frame,u).rgb;
 vec2 d=vec2(1.3/${W}.,1.3/${H}.);
 vec3 dx=texture2D(frame,u+vec2(d.x,0.)).rgb-texture2D(frame,u-vec2(d.x,0.)).rgb;
 vec3 dy=texture2D(frame,u+vec2(0.,d.y)).rgb-texture2D(frame,u-vec2(0.,d.y)).rgb;
 float edge=smoothstep(.12,.48,length(dx)+length(dy));
 c=pow(max(vec3(0.),1.-exp(-c*${(look.exposure??1.5).toFixed(2)})),vec3(.55));
 c=mix(vec3(dot(c,vec3(.21,.72,.07))),c,1.14);
 c=mix(c,vec3(.05,.06,.13),edge*.72*(1.-.5*smoothstep(.9,1.,c.r)));
 c+=vec3(.03,.036,.075)*(1.-c);
 c*=1.-.42*dot(u-.5,u-.5)*${(look.vignette??1).toFixed(2)};
 c+=.016*(hash(gl_FragCoord.xy)-.5);
 gl_FragColor=vec4(c,1.);
 }`
})))
window.draw=(t=0)=>{look.update?.(t);renderer.setRenderTarget(rt);renderer.render(scene,camera);renderer.setRenderTarget(null);renderer.render(post,ortho)}
draw();window.ready=true
function qWidth(){return new URLSearchParams(location.search).get('width')||1080}
// Optional review overlay, in 1080 x 1920 design coordinates.
const review=document.createElement('canvas')
review.width=W;review.height=H
const g=review.getContext('2d')
window.capture=t=>{
 window.draw(t)
 g.drawImage(renderer.domElement,0,0)
 g.save();g.scale(W/1080,H/1920)
 g.textAlign='center';g.lineJoin='round';g.lineWidth=14
 for(const [label,y,size] of [[look.headline,220,82],[look.caption,1320,68]]){
  if(!label)continue
  g.font='900 '+size+'px sans-serif'
  label.split('\n').forEach((line,i)=>{
   g.strokeText(line,510,y+i*size*1.1,890)
   g.fillStyle='white';g.fillText(line,510,y+i*size*1.1,890)
  })
 }
 g.restore()
 return review.toDataURL('image/jpeg',.96).split(',')[1]
}
