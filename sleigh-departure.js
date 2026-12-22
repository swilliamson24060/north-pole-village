import * as T from './vendor/three.module.js';
import {canvasArt} from './lodge-art.js?v=play-1';
import {musicCraft} from './music-props.js';

// Shared heraldry for the carriage-house standards and the departure lane.
function compass(r){
 return Array.from({length:16},(_,i)=>{
  const a=i*Math.PI/8,d=r*(i%2?.26:i%4?.59:1);
  return new T.Vector2(d*Math.sin(a),d*Math.cos(a));
 });
}
export function departureLane(root,finish){
 const {mesh,box,M,batch}=musicCraft(root,finish);
 const cloth=canvasArt(512,1024,q=>{
  q.fillStyle='#81182c';q.fillRect(0,0,512,1024);
  for(let i=0;i<1024;i+=3){q.fillStyle='rgba(255,204,132,.085)';q.fillRect(0,i,512,1)}
  q.strokeStyle='#ffcf79';q.fillStyle='#ffe1a0';
  for(const d of [22,39]){
   q.lineWidth=d===22?10:3;
   q.beginPath();q.moveTo(d,0);q.lineTo(d,980-d);q.lineTo(256,810-d);q.lineTo(512-d,980-d);q.lineTo(512-d,0);q.stroke();
  }
  q.translate(256,400);
  for(const r of [174,186]){q.beginPath();q.arc(0,0,r,0,Math.PI*2);q.stroke()}
  for(let i=0;i<32;i++){q.rotate(Math.PI/16);q.fillRect(-3,142,6,22)}
  for(const [x,y,r] of [[0,0,138],[0,-267,43],[0,275,43],[-96,264,16],[96,264,16]]){
   q.beginPath();for(const v of compass(r))q.lineTo(x+v.x,y+v.y);q.closePath();q.fill();
  }
 }).texture;
 const wool=new T.MeshStandardMaterial({map:cloth,roughness:1,emissiveMap:cloth,emissive:0xffffff,emissiveIntensity:.23,side:T.DoubleSide});
 const flag=new T.PlaneGeometry(1.34,2.54,40,12),pos=flag.attributes.position;
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),v=flag.attributes.uv.getY(i);
  pos.setY(i,pos.getY(i)+.43*(1-Math.abs(x)/.67)*(1-v)**8);
  pos.setZ(i,.043*Math.cos(14*x)*(.6+.4*v));
 }
 flag.computeVertexNormals();
 for(const side of [-1,1]){
  const x=side*2.93;
  mesh(flag,wool,x,3,-7.49);
  box(1.65,.075,.09,M.gold,x,4.30,-7.49);
  for(const dx of [-.81,.81]){
   box(.045,.27,.09,M.walnut,x+dx,4.43,-7.50);
   mesh(new T.SphereGeometry(.075,16,10),M.gold,x+dx,4.30,-7.49);
  }
 }
 const count=12;
 const stars=new T.InstancedMesh(new T.ShapeGeometry(new T.Shape(compass(.15))),new T.MeshBasicMaterial(),2*count);
 const ring=new T.TorusGeometry(.184,.012,6,32),base=new T.CylinderGeometry(.19,.20,.018,32);
 for(let i=0;i<count;i++)for(let j=0;j<2;j++){
  const x=j?1.79:-1.79,z=i-4.5;
  mesh(base,M.iron,x,.169,z);
  mesh(ring,M.gold,x,.179,z).rotation.x=-Math.PI/2;
  stars.setMatrixAt(i*2+j,new T.Matrix4().makeRotationX(-Math.PI/2).setPosition(x,.181,z));
 }
 batch();
 root.add(stars);
 const gold=new T.Color('#ae783b'),lit=new T.Color('#ffdd83').multiplyScalar(2.3);
 let previous=-1;
 return (state,age,reduced)=>{
  const n=state==='ready'?count:state==='awakening'?(reduced?count:Math.min(count,1+Math.floor(age*1.6))):state==='course-set'?1:0;
  if(n===previous)return;
  previous=n;
  for(let i=0;i<count*2;i++)stars.setColorAt(i,i<2*n?lit:gold);
  stars.instanceColor.needsUpdate=true;
 };
}
