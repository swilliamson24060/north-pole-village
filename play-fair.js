import * as T from './vendor/three.module.js';
import {worldUV} from './materials.js';
import {canvasArt} from './lodge-art.js?v=play-1';

// Timber scenery sits on the existing boundary rails behind the snow circuit.
export function winterFair(c,green,red){
 const {M,mesh,box,beam,tube,staticRoot}=c;
 const navy=M.oak.clone();navy.color.set('#244461');
 const enamel=new T.MeshStandardMaterial({color:'#ffcd71',emissive:'#ffb441',emissiveIntensity:.88});
 const lamp=()=>new T.MeshStandardMaterial({color:'#856542',emissive:'#ffae32',emissiveIntensity:.04,roughness:.42});
 const awards=[lamp(),lamp(),lamp()],crown=lamp();
 const bulb=new T.SphereGeometry(.046,10,7);
 function profile(points,depth,mat,x,y,z){
  const shape=new T.Shape(points.map(p=>new T.Vector2(...p)));
  const geo=new T.ExtrudeGeometry(shape,{depth,bevelSegments:2,bevelSize:.012,bevelThickness:.012});
  return mesh(worldUV(geo,1.8),mat,x,y,z);
 }
 const star=Array.from({length:10},(_,i)=>{
  const a=i*Math.PI/5,r=i%2?.46:1;return [Math.sin(a)*r,Math.cos(a)*r];
 });
 function medal(x,y,z,mat,r){
  const disc=mesh(new T.CylinderGeometry(r,r,.11,48),M.walnut,x,y,z);
  disc.rotation.x=Math.PI/2;
  mesh(new T.TorusGeometry(r,.029,8,48),M.gold,x,y,z+.055);
  profile(star,.087,mat,x,y,z+.06).scale.setScalar(.83*r);
 }
 function label(text,x,y,z){
  const art=canvasArt(768,144,q=>{
   q.fillStyle='#193c3d';q.fillRect(0,0,768,144);
   q.strokeStyle='#d6ae69';q.lineWidth=5;q.strokeRect(7,7,754,130);
   q.textAlign='center';q.fillStyle='#ffe7b8';q.font='bold 76px Georgia';q.fillText(text,384,99,710);
  });
  const face=new T.MeshStandardMaterial({map:art.texture,emissiveMap:art.texture,emissive:'#fff2c7',emissiveIntensity:.56});
  mesh(new T.PlaneGeometry(2.19,.411),face,x,y,z);
 }
 box(8.52,.19,.23,M.walnut,-2.4,2.46,-7);
 for(const x of [-6.46,-3.75,-1.05,1.66])box(.14,3.49,.16,green,x,1.745,-6.86);
 for(const [i,title] of ['SLEIGH RUN','TOP SPIN','ROCKING ROBIN'].entries()){
  const x=-2.4+(i-1)*2.72,h=i===1?4.60:3.97,z=i===1?-6.71:-6.89;
  const peak=[[-1.57,2.55],[-1.57,h-.41],[-.96,h+.13],[-.74,h+.04],[0,h+.98],[.63,h+.19],[.83,h+.32],[1.57,h-.41],[1.57,2.55]];
  profile(peak,.12,i===1?navy:green,x,0,z);
  profile([[-.74,h+.04],[0,h+.98],[.63,h+.19],[.26,h+.32],[.08,h+.14],[-.24,h+.40]],.032,M.snow,x,0,z+.135);
  medal(x,h-.42,z+.19,awards[i],.50);
  box(2.27,.47,.105,M.walnut,x,2.80,z+.22);
  label(title,x,2.80,z+.28);
 }
 // Scalloped shelter trim, tucked beneath the roof, with alternating battens.
 for(const side of [-1,1]){
  const x=5.15+side*2.87;
  box(.14,.16,12.14,red,x,3.04,-.25);
  for(let j=0;j<22;j++){
   const z=-6.03+j*.55;
   const trim=profile([[-.26,0],[.26,0],[.26,-.08],[.20,-.17],[.11,-.22],[0,-.24],[-.11,-.22],[-.20,-.17],[-.26,-.08]],.044,j%2?red:M.cream,x,2.98,z);
   trim.rotation.y=Math.PI/2;
   mesh(bulb,enamel,x+side*.073,2.88,z);
  }
 }
 // Snow-capped gate with a two-sided star. Both approaches stay open.
 const arch=t=>[2.11*t,3.41+.81*(1-t*t),8.30];
 for(const [offset,r,m] of [[0,.105,red],[.105,.052,M.snow]]){
  tube(Array.from({length:33},(_,i)=>{const [x,y,z]=arch(i/16-1);return [x,y+offset,z]}),r,m);
 }
 for(let j=-9;j<=9;j++){
  const [x,y,z]=arch(j/10);
  if(Math.abs(j)>2)mesh(bulb,crown,x,y,z+.104);
 }
 for(const side of [-1,1]){
  for(const x of [.84,1.29,1.69]){
   const y=arch(x/2.11)[1];
   box(.052,y-3.4,.055,M.gold,x*side,(y+3.4)/2,8.3);
  }
  for(const y of [.22,1.25,2.52,3.21])box(.226,.085,.226,red,side*2.05,y,8.3);
 }
 medal(0,3.84,8.34,crown,.418);
 profile(star,.092,crown,0,3.84,8.25).scale.setScalar(.345);
 // The lights use the existing save record. No additional real-time lights.
 function setResults(laps,tops,robins){
  const scores=[laps,tops,robins];
  awards.forEach((mat,i)=>mat.emissiveIntensity=scores[i]>0?2.5:.04);
  crown.emissiveIntensity=scores.every(n=>n>0)?2.9:.18;
 }
 return {setResults,awards,crown};
}
