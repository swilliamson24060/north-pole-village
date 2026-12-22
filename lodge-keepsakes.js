import {surfaceTexture} from './surface-source.js';
import * as T from './vendor/three.module.js';
import {canvasArt} from './lodge-art.js?v=meadow-1';

// Soft furnishings share a woven winter pattern. Use the cloth's own UVs.
export function lodgeTextiles(c,claret,wool){
 const {mesh,tube,M}=c;
 const cloth=canvasArt(512,512,q=>{
  q.fillStyle='#334f48';q.fillRect(0,0,512,512);
  for(let y=0;y<512;y+=128){
   q.fillStyle='#773939';q.fillRect(0,y,512,31);q.fillStyle='#d8b878';
   for(const h of [4,24,39,119])q.fillRect(0,y+h,512,3);
   for(let x=0;x<512;x+=64){
    q.save();q.translate(x+32,y+81);q.strokeStyle='#ead5a7';q.lineWidth=4;
    for(let i=0;i<8;i++){q.rotate(Math.PI/4);q.beginPath();q.moveTo(0,0);q.lineTo(0,28);q.moveTo(-6,14);q.lineTo(0,21);q.lineTo(6,14);q.stroke()}q.restore()
   }
  }
  for(let i=0;i<512;i+=3){q.fillStyle='#fff2cc19';q.fillRect(i,0,1,512);q.fillStyle='#0b161520';q.fillRect(0,i,512,1)}
 });
 const knit=new T.MeshStandardMaterial({map:cloth.texture,roughness:.99,normalMap:claret.normalMap,normalScale:new T.Vector2(.26,.26),side:T.DoubleSide});
 const piping=new T.MeshStandardMaterial({color:'#bd9365',roughness:.9});
 function cushion(parent,x,angle,material){
  const geo=new T.SphereGeometry(1,36,24),v=geo.attributes.position;
  const soft=t=>Math.sign(t)*Math.abs(t)**.52;
  for(let i=0;i<v.count;i++){const a=soft(v.getX(i)),b=soft(v.getY(i)),d=soft(v.getZ(i));v.setXYZ(i,a*.242,b*.254,d*(.119-.036*Math.exp(-12*(a*a+b*b))))}
  geo.computeVertexNormals();const g=new T.Group();parent.add(g);g.position.set(x,1.06,-.138);g.rotation.set(-.18,0,angle);
  mesh(geo,material,0,0,0,g);
  const loop=Array.from({length:49},(_,i)=>[.242*soft(Math.cos(i*Math.PI/24)),.254*soft(Math.sin(i*Math.PI/24)),0]);
  tube(loop,.006,piping,g);mesh(new T.SphereGeometry(.018,12,8),M.gold,0,0,.086,g)
 }
 return (g,width)=>{
  const sofa=width>2;
  if(sofa){cushion(g,-1.08,-.12,wool);cushion(g,1.08,.11,knit)}
  else cushion(g,0,.10,knit);
  for(const y of [.71,1.46])tube([[-width/2+.19,y,-.488],[0,y,-.489],[width/2-.19,y,-.488]],.009,piping,g);
  if(!sofa)return;
  // Follow the front, rounded crown and rear of the upholstered back.
  const curve=new T.CatmullRomCurve3([[.84,-.13],[1.03,-.25],[1.43,-.267],[1.55,-.30],[1.58,-.394],[1.54,-.48],[1.40,-.512],[.76,-.52],[.62,-.55]].map(([y,z])=>new T.Vector3(0,y,z)));
  const drape=new T.PlaneGeometry(1,1,40,56),p=drape.attributes.position;
  for(let i=0;i<p.count;i++){const u=p.getX(i),t=.5-p.getY(i),pt=curve.getPointAt(t),r=.015*Math.sin(31*u+1.2*t)+.009*Math.cos(56*u);p.setXYZ(i,.52+u*.83+.025*Math.sin(t*4),pt.y+Math.sin(Math.PI*t)*.012+Math.sin(11*u)*.021*t,pt.z+r)}
  drape.computeVertexNormals();mesh(drape,knit,0,0,0,g);
  for(let i=0;i<27;i++){const j=56*41+Math.round(i*40/26),x=p.getX(j),y=p.getY(j),z=p.getZ(j);tube([[x,y,z],[x+.006,y-.047,z-.009],[x+.012*Math.sin(i),y-.093,z-.005]],.005,piping,g)}
 }
}

export function lodgeKeepsakes(c,green,claret){
 const {M,mesh,box,tube,lathe,staticRoot}=c;
 const mat=(color,roughness=.68)=>new T.MeshStandardMaterial({color,roughness});
 const glaze=mat('#e7d6af',.25),tea=mat('#49231b',.32),ginger=mat('#b16a36'),icing=mat('#f6e5be');
 function cup(x,z,side){
  const g=new T.Group();g.position.set(x,.851,z);staticRoot.add(g);
  lathe([[0,0],[.088,0],[.127,.013],[.135,.025],[.13,.029],[.083,.015],[0,.014]],glaze,0,0,0,g);
  lathe([[0,0],[.059,0],[.073,.035],[.081,.144],[.077,.15],[.07,.144],[.066,.04],[0,.018]],glaze,0,.016,0,g);
  for(const h of [.054,.145])lathe([[.076,h],[.082,h+.005]],green,0,0,0,g);
  tube([[side*.076,.14,0],[side*.123,.139,0],[side*.133,.097,0],[side*.109,.067,0],[side*.068,.063,0]],.011,glaze,g);
  mesh(new T.CylinderGeometry(.070,.069,.009,36),tea,0,.147,0,g);
  for(let i=0;i<3;i++)box(.031,.024,.03,icing,Math.cos(i*2.1)*.033,.157,Math.sin(i*2.1)*.033,g,.009).rotation.y=i
 }
 cup(-.138,-1.86,-1);cup(.27,-1.23,1);
 lathe([[0,0],[.11,0],[.193,.027],[.205,.038],[.201,.045],[.105,.019],[0,.017]],glaze,-.066,.851,-1.38);
 for(let j=0;j<3;j++){const x=-.066+.092*Math.cos(j*2.094),z=-1.38+.092*Math.sin(j*2.094);
 mesh(new T.CylinderGeometry(.066,.068,.021,28),ginger,x,.895,z);
 const pts=[];for(let k=0;k<=40;k++){let a=k*Math.PI/20,r=.045+.01*Math.cos(6*a);pts.push([x+r*Math.cos(a),.907,z+r*Math.sin(a)])}tube(pts,.003,icing)}
 // A feather floats above the ink only as far as its brass shaft extends.
 const quill=canvasArt(256,640,q=>{
  for(let i=0;i<260;i++){const t=i/260,y=605-t*568,w=Math.sin(t*Math.PI)**.7*101,mid=106+43*t*t;
   for(let s of [-1,1]){if((i>88&&i<93&&s<0)||(i>132&&i<136&&s>0))continue;
    q.strokeStyle=i%4?'#d7bd88':'#fff1ca';q.lineWidth=3;q.beginPath();q.moveTo(mid,y);q.quadraticCurveTo(mid+s*w*.53,y-16,mid+s*w*(s<0?.75:1),y-64*(1-t));q.stroke()}}
  q.strokeStyle='#946532';q.lineWidth=6;q.beginPath();q.moveTo(106,640);q.quadraticCurveTo(104,300,149,30);q.stroke()
 });
 // Follow the vane outline even in depth passes that ignore alpha masks.
 const vane=new T.PlaneGeometry(.225,.56,2,32), pos=vane.attributes.position,uv=vane.attributes.uv;
 for(let i=0;i<pos.count;i++){
  const t=uv.getY(i),u=uv.getX(i)*2-1;
  const x=(106+43*t*t+u*(6+105*Math.sin(Math.PI*t)**.65)*(u<0?.78:1))/256;
  pos.setX(i,(x-.5)*.225);uv.setX(i,x)
 }
 const feather=mesh(vane,new T.MeshStandardMaterial({map:quill.texture,alphaTest:.4,side:T.DoubleSide}),3.78,1.82,2.04,c.staticRoot.parent);feather.castShadow=false;feather.rotation.z=-.43;
 lathe([[.046,0],[.05,.012],[.047,.023],[.037,.026]],M.gold,3.60,1.386,2.02);
 // A landscape over the reading chair, painted in layers on textured paper.
 const picture=canvasArt(1024,470,q=>{
  let seed=47;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<300;i++){q.fillStyle='rgb('+(31+i*.59)+','+(57+i*.4)+','+(78+i*.21)+')';q.fillRect(0,i,1024,1)}
  q.fillStyle='#fff1bd';q.beginPath();q.arc(728,113,51,0,7);q.fill();
  for(let j=0;j<4;j++){q.fillStyle=['#617786','#42596a','#a7b3b1','#ede3c9'][j];q.beginPath();q.moveTo(0,470);for(let i=0;i<=1024;i+=4)q.lineTo(i,210+j*52+42*Math.sin(i*.009+j)+18*Math.sin(i*.022+j*2)+rand()*5);q.lineTo(1024,470);q.fill()}
  function fir(x,y,h){for(let i=0;i<8;i++){let w=h*(.05+i*.022),top=y-h+i*h*.104;q.fillStyle=i%2?'#223e41':'#274749';q.beginPath();q.moveTo(x,top);q.lineTo(x-w,top+h*.26);q.lineTo(x+w,top+h*.26);q.fill()}}
  for(let i=0;i<66;i++)fir(rand()*1024,310+rand()*34,35+rand()*123);
  for(let i=0;i<3;i++){let x=285+i*148,y=366-i*9;q.fillStyle='#694134';q.fillRect(x,y-61,119,61);q.fillStyle='#fff0d2';q.beginPath();q.moveTo(x-9,y-58);q.lineTo(x+54,y-114);q.lineTo(x+129,y-58);q.fill();q.fillStyle='#ffcd69';for(let j=0;j<3;j++)q.fillRect(x+15+j*35,y-42,17,22)}
  for(let i=0;i<12;i++)fir(i<6?rand()*224:800+rand()*223,439+rand()*29,152+rand()*215);
  for(let j=0;j<9000;j++){q.fillStyle=j%2?'#fff5d522':'#14283017';q.fillRect(rand()*1024,rand()*470,rand()*4,rand()*3)}
 });
 box(2.52,1.23,.075,M.walnut,-4.3,2.035,-5.72);box(2.39,1.10,.024,M.gold,-4.3,2.035,-5.669);
 mesh(new T.PlaneGeometry(2.31,1.04),new T.MeshStandardMaterial({map:picture.texture}),-4.3,2.035,-5.65);
 const fir=new T.MeshStandardMaterial({map:surfaceTexture('./models/fireplace/fir-spray.png'),side:T.DoubleSide,alphaTest:.53,color:'#92aa83'});fir.map.colorSpace=T.SRGBColorSpace;
 const lights=new T.MeshBasicMaterial({color:new T.Color('#ffd88a').multiplyScalar(2.15)});
 for(const s of [-1,1]){
 const point=t=>[s*(.07+5.12*t),4.13-.51*Math.sin(Math.PI*t),-1.53];
 tube(Array.from({length:26},(_,i)=>point(i/25)),.026,green);
 for(let j=0;j<=49;j++){const [x,y,z]=point(j/49),sprig=mesh(new T.PlaneGeometry(.38,.6),fir,x,y,z+.025*Math.sin(j));sprig.rotation.z=s*(1.13+.25*Math.sin(j*.67));sprig.rotation.y=.43*Math.sin(j*2.15);
 if(j%3===0)mesh(new T.SphereGeometry(.027,10,8),lights,x,y-.082,z+.09);
 if(j%7===2){tube([[x,y,z],[x,y-.215,z]],.005,M.gold);mesh(new T.SphereGeometry(.077,18,12),j%2?claret:M.gold,x,y-.26,z)}}
 }
}
