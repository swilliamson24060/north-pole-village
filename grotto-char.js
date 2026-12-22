import * as T from './vendor/three.module.js';
import {GROTTO_NOTES} from './grotto-echo.js?v=grotto-1';

// A dorsal view filtered through the frozen surface, with a soft rim of scattered light.
function charTexture(){
 const canvas=document.createElement('canvas');
 canvas.width=512;canvas.height=256;
 const q=canvas.getContext('2d');
 function draw(path,fill,edge='#cbf6ff',width=2){
  const p=new Path2D(path);
  q.fillStyle=fill;q.fill(p);q.strokeStyle=edge;q.lineWidth=width;q.stroke(p);
 }
 const halo=q.createRadialGradient(0,0,0,0,0,1);
 halo.addColorStop(0,'#ffffffaa');halo.addColorStop(1,'#aeffff00');
 q.save();q.translate(256,128);q.scale(256,128);q.fillStyle=halo;q.fillRect(-1,-1,2,2);q.restore();
 q.shadowColor='#caffff';q.shadowBlur=12;
 for(const side of [1,-1]){
  q.save();q.translate(0,128);q.scale(1,side);
  draw('M135 8 Q70 37 36 64 L53 5 L90 -10 Z','#7dc1d9bb');
  draw('M369 24 Q335 91 277 71 L320 28 Z','#8fcedecc');
  draw('M239 19 Q220 53 184 48 L198 21 Z','#81c2dacc');
  q.shadowBlur=0;
  for(let j=0;j<5;j++){
   q.beginPath();q.moveTo(338+j*4,31);q.lineTo(286+j*11,69-j*j);q.strokeStyle='#e4ffff95';q.stroke();
  }
  q.restore();
 }
 const scales=q.createLinearGradient(0,85,0,171);
 ['#fdffff','#81cada','#244763','#81cada','#fdffff'].forEach((c,i)=>scales.addColorStop(i/4,c));
 draw('M92 128 C173 118 220 83 332 86 Q430 88 468 128 Q430 168 332 170 C220 173 173 138 92 128Z',scales);
 q.shadowBlur=0;
 for(const side of [-1,1]){
  q.save();q.translate(0,128);q.scale(1,side);
  for(let j=0;j<33;j++){
   const x=166+j*6.4,y=5+(j*17%23)*Math.min(1,(x-140)/120);
   q.fillStyle='#fffad9';q.beginPath();q.arc(x,y,1.5+j%3*.55,0,2*Math.PI);q.fill();
  }
  draw('M378 3 Q366 25 392 36 Q378 24 378 3','#fffde1');
  q.beginPath();q.arc(427,20,6,0,2*Math.PI);q.fillStyle='#102738';q.fill();q.strokeStyle='white';q.stroke();
  q.restore();
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 return map;
}

export function sleepingRiver(root){
 const geometry=new T.PlaneGeometry(1.6,.8,36,1);
 const map=charTexture();
 const school=GROTTO_NOTES.map(({color},i)=>{
  const clock={value:0};
  const material=new T.MeshBasicMaterial({map,color,transparent:true,depthWrite:false});
  material.onBeforeCompile=shader=>{
   shader.uniforms.swim=clock;
   shader.vertexShader='uniform float swim;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float tail=1.0-uv.x;
    transformed.y+=.125*tail*tail*sin(swim-6.3*tail);
   `);
  };
  const fish=new T.Mesh(geometry,material);
  fish.scale.setScalar(1-i*.12);
  fish.rotation.order='YXZ';fish.rotation.x=-Math.PI/2;
  fish.visible=false;fish.userData.excludeAO=true;
  root.add(fish);
  return {fish,clock};
 });
 let time=0;
 return (dt,awake,reduced,near)=>{
  if(awake&&near&&!reduced)time+=dt;
  school.forEach(({fish,clock},i)=>{
   fish.visible=awake&&near;
   if(!fish.visible)return;
   const t=reduced?0:time;
   const a=t*.34+i*2.094+.55;
   const rx=2.67-i*.36,rz=1.17-i*.14;
   fish.position.set(rx*Math.cos(a),.035,5.71+rz*Math.sin(a));
   fish.rotation.y=Math.atan2(-rz*Math.cos(a),-rx*Math.sin(a));
   clock.value=t*5.2+i*2;
   fish.material.opacity=.77+.09*Math.cos(a*2);
  });
 };
}
