import * as T from './vendor/three.module.js';

// Six instances share one enamel panel. Local +Y points toward the outer rim.
export function roseInlay(root){
 const canvas=document.createElement('canvas');
 canvas.width=1024;canvas.height=640;
 const q=canvas.getContext('2d');
 const wash=q.createLinearGradient(0,0,0,640);
 ['#497586','#21445b','#42758a','#1c394f'].forEach((c,i)=>wash.addColorStop(i/3,c));
 q.fillStyle=wash;q.fillRect(0,0,1024,640);
 q.translate(512,1000);
 function enamel(path,fill,width=5,edge='#e8c586'){
  const shape=new Path2D(path);
  q.fillStyle=fill;q.fill(shape);q.lineWidth=width;q.strokeStyle=edge;q.stroke(shape);
 }
 for(const [radius,width,color] of [[966,42,'#142f44'],[987,7,'#eac586'],[944,5,'#eac586'],[502,8,'#edcd96'],[480,14,'#16334b']]){
  q.beginPath();q.arc(0,0,radius,0,Math.PI*2);q.strokeStyle=color;q.lineWidth=width;q.stroke();
 }
 for(let i=-8;i<=8;i++){
  q.save();q.rotate(i*Math.PI/51);
  enamel('M0 -981 L21 -966 L0 -951 L-21 -966 Z',i%2?'#6d9eae':'#fff0bb',2);
  q.restore();
 }
 for(const side of [-1,1]){
  q.save();q.scale(side,1);
  enamel('M0 -520 C50 -642 267 -665 0 -929 Z',side>0?'#7ac2cd':'#bfebee');
  enamel('M0 -526 Q105 -683 0 -868 Z',side>0?'#37647b':'#528fa0',3);
  enamel('M32 -529 Q225 -597 414 -778 Q229 -802 32 -529 Z','#63a5ae');
  enamel('M32 -529 Q225 -625 414 -778 Q296 -601 32 -529 Z','#327283',3);
  enamel('M151 -858 Q169 -734 311 -846 Q237 -930 151 -858 Z','#9cd4d7');
  enamel('M220 -876 L250 -848 L220 -820 L190 -848 Z','#ffeab1',3);
  q.rotate(Math.PI/6);
  enamel('M0 -519 L11 -703 L0 -942 Z','#edce92',3);
  q.restore();
 }
 enamel('M0 -746 L31 -663 L0 -601 L-31 -663 Z','#fff4c9');
 let seed=741;
 for(let i=0;i<29000;i++){
  seed=seed*16807%2147483647;
  q.fillStyle=i%2?'#ffffff1f':'#0a314024';
  q.fillRect(seed%1024-512,-1000+Math.floor(seed/1024)%640,2+i%6,2);
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const geo=new T.RingGeometry(1.46,3.12,48,1,Math.PI/3,Math.PI/3);
 const {position,uv}=geo.attributes;
 for(let i=0;i<position.count;i++)uv.setXY(i,.5+position.getX(i)*320/1024,(position.getY(i)*320-360)/640);
 const tiles=new T.InstancedMesh(geo,new T.MeshBasicMaterial({map}),6);
 tiles.rotation.x=-Math.PI/2;tiles.position.set(0,.039,-.6);
 tiles.name='Six voices · frost enamel';root.add(tiles);
 const base=new T.Color(.44,.54,.64),mix=new T.Color();
 for(let i=0;i<6;i++){
  tiles.setMatrixAt(i,new T.Matrix4().makeRotationZ(-i*Math.PI/3));
  tiles.setColorAt(i,base);
 }
 let previous;
 return (age,playing,complete,reduced,tint)=>{
  const active=playing&&!reduced&&age<2.8;
  if(!active&&previous===complete)return;
  previous=active?undefined:complete;
  for(let i=0;i<6;i++){
   const elapsed=age-i*.34;
   const pulse=active&&elapsed>=0?Math.max(0,1-elapsed/1.1)**2:0;
   mix.copy(base).lerp(tint,complete ? .48 : 0);
   mix.r+=pulse*tint.r*2;mix.g+=pulse*tint.g*2;mix.b+=pulse*tint.b*2;
   tiles.setColorAt(i,mix);
  }
  tiles.instanceColor.needsUpdate=true;
 };
}
