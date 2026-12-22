import * as T from './vendor/three.module.js';
import {frostLines,ICE_COLORS} from './ice-art.js?v=ice-1';

// One continuous landscape across three lancets. Paint only on a change of cut or light.
export function winterGlass(root){
 const canvas=document.createElement('canvas');
 canvas.width=1536;canvas.height=1024;
 const q=canvas.getContext('2d'),map=new T.CanvasTexture(canvas);
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const glass=new T.Mesh(new T.PlaneGeometry(5.88,3.92),new T.MeshBasicMaterial({map,alphaTest:.45}));
 glass.position.set(0,2.57,-7.085);root.add(glass);
 let last='';
 return (pattern,color,lit)=>{
  const key=lit?pattern+color:'sleep';
  if(key===last)return;
  last=key;
  let seed=133;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const tint=lit?ICE_COLORS[color].color:'#6684a4';
  function poly(points,fill,stroke='#132842',width=4){
   q.beginPath();for(const p of points)q.lineTo(...p);q.closePath();
   q.fillStyle=fill;q.fill();q.strokeStyle=stroke;q.lineWidth=width;q.stroke();
  }
  q.clearRect(0,0,1536,1024);
  const arches=new Path2D();
  for(const x of [256,768,1280]){
   const h=x===768?22:182;
   arches.moveTo(x-225,998);arches.lineTo(x-225,h+258);
   arches.quadraticCurveTo(x-225,h+96,x,h);
   arches.quadraticCurveTo(x+225,h+96,x+225,h+258);
   arches.lineTo(x+225,998);arches.closePath();
  }
  q.save();q.clip(arches);
  const sky=q.createLinearGradient(0,0,0,700);
  ['#101733','#233767','#296981',tint,'#ffdeb0'].forEach((c,i)=>sky.addColorStop(i/4,c));
  q.fillStyle=sky;q.fillRect(0,0,1536,1024);
  const wave=x=>365+65*Math.sin(x/152)+42*Math.cos(x/85);
  for(let x=0;x<1536;x+=32){
   const y=wave(x),b=wave(x+32),h=80+rand()*165;
   const ray=q.createLinearGradient(0,y-h,0,y);
   ray.addColorStop(0,tint+'00');ray.addColorStop(1,tint+'da');
   poly([[x,y],[x+32,b],[x+65,b-h],[x+34,y-h]],ray,'#ffffff11',1);
  }
  for(let i=0;i<160;i++){
   const x=rand()*1536,y=rand()*560,r=2+rand()*6;
   poly([[x,y-r*1.8],[x+r*.5,y],[x,y+r*1.8],[x-r*.5,y]],'#fff6d5','#ffda97',1);
  }
  q.save();q.translate(768,287);
  for(const [r,c] of [[149,'#d8a861'],[141,'#122645'],[127,'#fff2bd']]){
   q.fillStyle=c;q.beginPath();q.arc(0,0,r,0,Math.PI*2);q.fill();
  }
  q.strokeStyle='#305070';q.lineWidth=6;
  for(const [a,b] of frostLines(lit?pattern:'stellar',111)){
   q.beginPath();q.moveTo(...a);q.lineTo(...b);q.stroke();
  }
  q.restore();
  for(let i=0;i<9;i++){
   const x=i*195,y=445+rand()*175;
   poly([[x-260,784],[x,y],[x+265,784]],'#6083aa');
   poly([[x-60,784],[x,y],[x+265,784]],'#354772');
   poly([[x-92,y+(784-y)*.354],[x,y],[x+93,y+(784-y)*.351],[x+28,y+59],[x+7,y+97],[x-22,y+56]],'#daf6fb');
  }
  q.fillStyle='#8cbfd3';q.fillRect(0,780,1536,244);
  for(let i=0;i<85;i++){
   const x=768+(rand()-.5)*460,y=785+rand()*220;
   q.fillStyle=i%3?tint:'#ffe4aa';q.fillRect(x,y,12+rand()*105,4);
  }
  for(const side of [-1,1]){
   q.save();q.translate(768,0);q.scale(side,1);
   poly([[104,1024],[354,879],[246,804],[780,715],[780,1024]],'#d7f3fa');
   for(const [x,y,h] of [[358,790,142],[545,822,288],[685,882,441],[454,942,255],[609,1002,366],[282,987,167]]){
    for(let k=0;k<5;k++){
     const w=h*(.09+k*.038),v=y-h+k*h*.175;
     poly([[x,v],[x+w,v+h*.32],[x,v+h*.26],[x-w,v+h*.32]],'#12445a');
     poly([[x,v],[x+w*.84,v+h*.27],[x,v+h*.15],[x-w*.85,v+h*.27]],'#bce5e8','#203857',3);
    }
   }
   q.restore();
  }
  for(let i=0;i<26000;i++){
   q.fillStyle=i%2?'#ffffff13':'#15173014';q.fillRect(rand()*1536,rand()*1024,rand()*8,rand()*6);
  }
  q.restore();
  for(const [width,c] of [[32,'#12233c'],[23,'#b17a43'],[16,'#ffe1a1'],[10,'#594435'],[5,'#daad68']]){
   q.strokeStyle=c;q.lineWidth=width;q.stroke(arches);
  }
  map.needsUpdate=true;
 };
}
