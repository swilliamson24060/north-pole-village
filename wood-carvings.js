import * as T from './vendor/three.module.js';
import {worldUV} from './materials.js';

export function fitCarvings(c,red){
 const {M,mesh,box,beam,tube,lathe,staticRoot}=c;
 const group=(x,y,z,yaw=0)=>{
  const g=new T.Group();g.position.set(x,y,z);g.rotation.y=yaw;staticRoot.add(g);return g;
 };
 const cut=(parent,points,depth,material,x,y,z,bevel=.009)=>{
  const shape=new T.Shape(points.map(p=>new T.Vector2(...p)));
  const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2});
  return mesh(worldUV(geo,1.4),material,x,y,z,parent);
 };
 const fir=M.oak.clone(),night=M.oak.clone();
 fir.color.set('#346055');night.color.set('#203948');
 const windows=new T.MeshStandardMaterial({color:'#ffce78',emissive:'#ff9b33',emissiveIntensity:.12});
 // Fretwork village in successive layers, supported by the cabinet cornice.
 const village=group(0,2.99,-6.055);
 const arch=r=>Array.from({length:49},(_,i)=>[r*Math.cos(i*Math.PI/48),.28+r*.77*Math.sin(i*Math.PI/48)]);
 cut(village,[[-2.15,0],[2.15,0],...arch(2.15)],.052,night,0,0,0);
 for(const [r,w,m] of [[2.17,.064,M.walnut],[2.07,.025,M.oak]]){
  tube(arch(r).map(([x,y])=>[x,y,.073]),w,m,village);
  for(const side of [-1,1])box(w*2,.28,w*2,m,side*r,.14,.073,village);
 }
 box(4.55,.105,.54,M.walnut,0,0,.25,village);
 box(4.60,.035,.57,M.oak,0,.067,.25,village);
 for(const d of [-1,1])beam([d*1.95,-.33,0],[d*1.95,-.05,.43],.075,.075,M.walnut,village);
 mesh(new T.CylinderGeometry(.195,.195,.04,48),M.ivory,.38,1.48,.09,village).rotation.x=Math.PI/2;
 for(let i=0;i<16;i++){
  const x=Math.sin(i*7.91)*1.42,y=1.13+.5*Math.cos(i*4.32);
  if(Math.hypot(x-.38,y-1.48)>.27&&y<.22+.74*Math.sqrt(4-x*x))
   mesh(new T.OctahedronGeometry(.036),windows,x,y,.08,village).scale.y=1.7;
 }
 cut(village,[[-1.96,.09],[-1.96,.43],[-1.26,1.15],[-.94,.84],[-.43,1.41],[.48,.6],[1.06,1.09],[1.92,.36],[1.92,.09]],.045,M.russet,0,0,.13);
 cut(village,[[-.78,1.01],[-.43,1.41],[.04,.99],[-.3,1.13],[-.45,1.02],[-.58,1.15]],.018,M.cream,0,0,.194);
 for(const [x,h] of [[-1.78,.57],[-1.52,.94],[-1.25,.68],[.48,.87],[1.42,1.11],[1.72,.77],[1.91,.46]]){
  const half=[[0,1],[.15,.64],[.072,.66],[.21,.34],[.105,.39],[.26,.1],[.045,.13],[.045,0]];
  cut(village,[...half,...half.slice(1).reverse().map(([a,b])=>[-a,b])].map(([a,b])=>[a*h,b*h]),.05,fir,x,.09,.25,.005);
 }
 for(const [x,h,w,col] of [[-.88,.41,.48,red],[-.25,.73,.36,M.oak],[.19,.37,.42,M.breast],[.91,.5,.53,red]]){
  const r=w/2;
  cut(village,[[-r,0],[r,0],[r,h],[0,h+r],[-r,h]],.12,col,x,.09,.29);
  for(const side of [-1,1]){
   beam([x,h+r+.11,.36],[x+side*(r+.06),h+.05,.36],.059,.24,M.cream,village);
   box(.073,.116,.023,windows,x+side*w*.265,h+.005,.43,village);
  }
  box(.09,.17,.022,M.walnut,x,.18,.43,village);
 }
 // Cherry rocking horse pattern on the solid pier beside the finishing station.
 const horse=group(5.80,1.53,-1.31,-Math.PI/2);
 box(2.40,1.68,.09,M.walnut,0,.77,0,horse);
 box(2.29,1.57,.035,night,0,.77,.052,horse);
 const rocker=Array.from({length:19},(_,i)=>{const x=(i-9)*.112;return [x,.12+.21*x*x,.16]});
 tube(rocker,.054,M.oak,horse);
 for(const d of [-1,1])beam([d*.32,.70,.15],[d*.69,.22,.15],.13,.08,red,horse);
 cut(horse,[[-.7,.78],[-.54,.96],[.19,.93],[.34,1.29],[.56,1.47],[.54,1.32],[.88,1.14],[.81,1.0],[.56,1.05],[.54,.77],[.4,.6],[-.43,.6]],.09,M.oak,0,0,.104,.024);
 cut(horse,[[-.37,.98],[.17,.98],[.13,.77],[0,.71],[-.31,.77]],.036,red,0,0,.215);
 tube([[-.61,.87,.16],[-.82,.84,.16],[-.97,.55,.16],[-1.05,.52,.16]],.058,M.walnut,horse);
 mesh(new T.SphereGeometry(.036,12,8),M.black,.54,1.21,.225,horse);
 beam([.29,1,.23],[.55,.91,.23],.055,.026,red,horse);
 for(const x of [-1.07,1.07])for(const y of [.07,1.46])mesh(new T.SphereGeometry(.026,10,6),M.gold,x,y,.082,horse);
 // A smoothing plane, brass cap and curled shavings beside the lathe.
 const plane=group(-1.45,1.23,.249,.09);
 box(.61,.025,.17,M.iron,0,.013,0,plane);
 box(.59,.083,.16,M.oak,0,.064,0,plane);
 box(.048,.22,.127,M.iron,.015,.14,0,plane).rotation.z=-.52;
 box(.035,.10,.134,M.gold,-.013,.148,0,plane).rotation.z=-.52;
 lathe([[.05,0],[.035,.03],[.038,.08],[.057,.11],[.052,.137],[0,.15]],M.walnut,-.213,.105,0,plane);
 tube([[.18,.097,0],[.23,.15,0],[.196,.27,0],[.26,.307,0]],.038,M.walnut,plane);
 // Thin, tapered scraps of freshly cut maple.
 const maple=M.oak.clone();maple.color.set('#d4ac73');maple.side=T.DoubleSide;
 for(const [x,z,r,angle,length] of [[.43,.06,.026,.7,7],[.54,-.07,.038,-.6,10],[.67,.04,.023,1.8,8],[.83,-.10,.033,.3,6],[.92,.03,.018,-1.2,9]]){
  const v=[],uv=[],idx=[];
  for(let i=0;i<=28;i++){
   const u=i/28,a=u*length,w=.015*(1-.68*u);
   for(const d of [-1,1]){
    v.push(r*(Math.sin(a)-a*.48),.001+r*(1-Math.cos(a))*(1-.53*u),d*w+u*.04);
    uv.push(u,(d+1)/2);
   }
   const j=i*2;if(i)idx.push(j-2,j-1,j,j,j-1,j+1);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(idx);g.computeVertexNormals();
  mesh(g,maple,x,0,z,plane).rotation.y=angle;
 }
 return windows;
}
