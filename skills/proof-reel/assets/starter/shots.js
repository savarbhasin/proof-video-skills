// Calibration shot. Replace with story-specific builders. Z up, t in seconds.
export default [({T,scene,camera,add,point,glow,rand})=>{
 scene.background=new T.Color(0x172944)
 scene.fog=new T.FogExp2(0x324871,.055)
 add(new T.HemisphereLight(0xffefce,0x253769,1))
 const box=(w,d,h,c,...p)=>add(new T.Mesh(new T.BoxGeometry(w,d,h),new T.MeshStandardMaterial({color:c})),...p)
 box(70,70,.1,0x1c4252,0,0,0)
 for(let i=0;i<100;i++){
  const h=1+rand()*8
  box(1,1,h,0x24334a,rand()*36-18,6+rand()*20,h/2)
 }
 for(let i=0;i<5;i++)box(1.9-i*.19,1.9-i*.19,.83,i%2?0xb63217:0xf1dfbc,0,0,.45+i*.83)
 box(1.8,1.8,.2,0x122333,0,0,4.2)
 box(.6,.6,.8,0xffab23,0,0,4.7)
 box(1.4,1.4,.2,0x122333,0,0,5.2)
 point(0xff9622,6,5,0,-.6,4.7)
 glow(0xffad38,1,3,0,-.65,4.7)
 // A boat passes the tower and leaves a widening wake.
 camera.position.set(4,-10,3)
 camera.lookAt(0,0,2)
 const hull=box(1.35,.55,.32,0xd34325,0,-2,.2)
 const cabin=box(.55,.42,.38,0xffedc8,0,-2,.55)
 const wake=[-1,1].map(side=>{
  const strip=box(1,.065,.025,0xabdbda,0,-2,.07)
  strip.rotation.z=-side*.22
  return {strip,side}
 })
 return {update(t){
  const x=-1.55+1.6*t
  const lift=.045*Math.sin(6*t)
  hull.position.set(x,-2,.2+lift)
  cabin.position.set(x-.12,-2,.55+lift)
  const length=Math.min(2,.1+1.6*t)
  for(const {strip,side} of wake){
   strip.scale.x=length
   strip.position.set(x-.6-length*Math.cos(.22)/2,-2+side*(.2+length*Math.sin(.22)/2),.07)
  }
 }}
}]
