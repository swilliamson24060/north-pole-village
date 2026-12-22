import * as T from './vendor/three.module.js';

// Share one transparent preserve layer between the illustrated plate and the table.
export function breakfast(root,dialog,shape,grain,sprig){
 const layer=document.createElement('canvas');
 layer.width=layer.height=512;
 const jam=layer.getContext('2d'),map=new T.CanvasTexture(layer);
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const glaze=new T.Mesh(new T.PlaneGeometry(.28,.28),new T.MeshPhysicalMaterial({
  map,transparent:true,depthWrite:false,roughness:.32,clearcoat:.22
 }));
 glaze.rotation.set(-Math.PI/2,-Math.PI/2,0,'YXZ');
 glaze.position.set(2.85,1.035,3.5);glaze.visible=false;root.add(glaze);
 const crust=new Path2D(),crumb=new Path2D();
 for(const p of shape.getPoints(50)){
  for(const [path,s] of [[crust,1],[crumb,.845]])path.lineTo(256+p.x*s*512/.28,256-p.y*s*512/.28);
 }
 crust.closePath();crumb.closePath();
 dialog.id='kitchenRecipeNote';
 dialog.innerHTML=`<style>
 #kitchenRecipeNote{box-sizing:border-box;width:min(845px,94vw);max-height:92vh;overflow:auto;background:#f6ebd0;color:#49362a;border:6px double #a88045;border-radius:14px;padding:20px;font:18px/1.5 Georgia,serif}
 #kitchenRecipeNote::backdrop{background:#170f0bc9}
 #kitchenRecipeNote .setting{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:24px}
 #kitchenRecipeNote h2{font:bold 30px Georgia;color:#832f40;margin:8px 0}
 #kitchenRecipeNote p{font:18px/1.48 Georgia;color:#49362a;margin:12px 0}
 #kitchenRecipeNote canvas{display:block;position:static;width:100%;height:auto;touch-action:none;cursor:crosshair}
 #kitchenRecipeNote .actions{display:flex;justify-content:center;flex-wrap:wrap;gap:10px;margin-top:12px}
 #kitchenRecipeNote button{font:17px Georgia;color:#fff7dc;background:#24554a;padding:11px 17px;border:0;border-radius:7px;cursor:pointer}
 #kitchenRecipeNote button:last-child{background:#823043}
 @media(max-width:680px){#kitchenRecipeNote .setting{grid-template-columns:1fr;gap:6px}#kitchenRecipeNote canvas{max-width:275px;margin:auto}}
 </style><div class="setting"><div><small>MRS. CLAUS’S RECIPE BOOK</small>
 <h2>A little winter sunshine</h2>
 <p>Cranberries, a little orange, a pinch of winter spice and patience. Stir gently until the fruit softens, then spoon it into a warm jar.</p>
 <p>Thank you for bringing a little warmth to my kitchen. The best part of a good recipe is having someone to share it with.</p>
 <em>With love, Mrs. Claus</em>
 <p><b>Drag across the toast</b> to spread your preserves, or choose a heart below.</p></div>
 <canvas width="720" height="720" aria-label="Toast on a holly plate. Drag to spread the preserves."></canvas></div>
 <div class="actions"><button>Spread a heart</button><button>Clear toast</button><button>Back to the kitchen</button></div>`;
 const canvas=dialog.querySelector('canvas'),q=canvas.getContext('2d');
 const plate=document.createElement('canvas');plate.width=plate.height=720;
 const a=plate.getContext('2d');
 function drawPlate(){
  a.clearRect(0,0,720,720);
  for(const [r,c] of [[355,'#a6844c'],[350,'#fffdf0'],[338,'#366858'],[333,'#fffbed'],[288,'#c3a063'],[285,'#ebe1c8'],[277,'#fffbee']]){
   a.fillStyle=c;a.beginPath();a.arc(360,360,r,0,7);a.fill();
  }
  for(let i=0;i<12;i++){a.save();a.translate(360,360);a.rotate(i*Math.PI/6);sprig(a,0,-308,.55);a.restore()}
  a.save();a.translate(104,104);
  a.fillStyle='#8a431b';a.shadowColor='#44200e88';a.shadowBlur=20;a.shadowOffsetY=12;a.fill(crust);
  a.shadowColor='transparent';a.clip(crust);
  if(grain.image?.width)a.drawImage(grain.image,0,0,512,512);
  const bread=a.createRadialGradient(256,256,18,256,256,252);
  bread.addColorStop(0,'#ffdf9fca');bread.addColorStop(1,'#ce7e3399');
  a.fillStyle=bread;a.fill(crumb);
  a.restore();paint();
 }
 function paint(){q.drawImage(plate,0,0);q.drawImage(layer,104,104)}
 function reset(){jam.clearRect(0,0,512,512);glaze.visible=false;paint()}
 function stroke(x,y,px=x,py=y){
  jam.save();jam.clip(crumb);jam.lineCap='round';
  jam.beginPath();jam.moveTo(px,py);jam.lineTo(x===px && y===py ? x+.01 : x,y);
  jam.strokeStyle='#87112bef';jam.lineWidth=56;jam.stroke();
  jam.strokeStyle='#bd2844aa';jam.lineWidth=44;jam.stroke();
  for(let k=0;k<9;k++){
   const u=x+Math.random()*32-16,v=y+Math.random()*32-16;
   jam.fillStyle=k%3?'#66092588':'#ffbf7a95';
   jam.beginPath();jam.ellipse(u,v,1+Math.random()*3,1.8,k,0,7);jam.fill();
  }
  jam.restore();glaze.visible=true;
 }
 let previous=null;
 function drag(e){
  const rect=canvas.getBoundingClientRect();
  const x=(e.clientX-rect.left)*720/rect.width-104,y=(e.clientY-rect.top)*720/rect.height-104;
  stroke(x,y,...(previous||[]));previous=[x,y];paint();
 }
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);previous=null;drag(e)};
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))drag(e)};
 canvas.onlostpointercapture=()=>previous=null;
 const [heart,clear,close]=dialog.querySelectorAll('button');
 heart.onclick=()=>{
  reset();
  let last=[];
  for(let i=0;i<=120;i++){
   const t=i*Math.PI/60;
   const point=[256+133*Math.sin(t)**3,237-8*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))];
   stroke(...point,...last);last=point;
  }
  paint();
 };
 clear.onclick=reset;close.onclick=()=>dialog.close();
 dialog.onkeydown=e=>e.stopPropagation();
 dialog.onclose=()=>{map.needsUpdate=true};
 document.body.append(dialog);
 return {reset,open(){document.exitPointerLock?.();drawPlate();dialog.showModal()}};
}
