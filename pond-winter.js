import * as T from './vendor/three.module.js';
import {canvasArt} from './lodge-art.js?v=pond-1';

// Draw once, in the same UV space as the rink. Keep the five lap marks clear.
export function skateTraces(q,rnd){
 for(let i=0;i<230;i++){
  const a=rnd()*Math.PI*2,r=690+rnd()*94,x=768+r*Math.cos(a),y=768+r*Math.sin(a),size=32+rnd()*94;
  const haze=q.createRadialGradient(x,y,0,x,y,size);
  haze.addColorStop(0,'#effbff42');haze.addColorStop(1,'#c9ebff00');
  q.fillStyle=haze;q.fillRect(x-size,y-size,2*size,2*size);
 }
 for(let i=0;i<78;i++){
  const x=rnd()*1536,y=rnd()*1536,w=135+rnd()*410,h=w*(.46+rnd()*.44),a=rnd()*3,start=rnd()*6,end=start+.55+rnd()*2;
  for(const d of [0,2,9,11]){
   q.strokeStyle=d%2?'#e6ffff34':'#22566c20';q.lineWidth=.8+rnd()*.7;
   q.beginPath();q.ellipse(x,y,w+d,h+d,a,start,end);q.stroke();
  }
 }
 for(let i=0;i<125;i++){
  const a=rnd()*6.283,r=490+rnd()*268;
  for(let j=0;j<13;j++){
   const x=768+Math.cos(a)*r+35*rnd(),y=768+Math.sin(a)*r+40*rnd();
   q.beginPath();q.arc(x,y,.6+3*rnd(),0,7);q.fillStyle='#eeffff64';q.fill();
  }
 }
}

export function crystal(q){
 q.lineCap='round';q.lineJoin='round';
 for(let i=0;i<6;i++){
  q.save();q.translate(512,512);q.rotate(i*Math.PI/3);
  for(const side of [-1,1]){
   q.strokeStyle='#e0faf8';q.lineWidth=5;q.beginPath();
   q.moveTo(0,-420);q.lineTo(side*16,-374);q.lineTo(0,-83);
   q.lineTo(side*75,-130);q.lineTo(0,-223);
   for(const y of [253,292,331]){
    const w=(370-y)*.68;
    q.moveTo(side*5,-y);q.lineTo(side*w,-y-w*.64);q.lineTo(side*w,-y-w);
   }
   q.stroke();
   q.fillStyle='#e6ffff';
   for(let j=0;j<5;j++){q.beginPath();q.arc(side*(27+j*13),-198-j*9,5-j*.7,0,7);q.fill()}
  }
  q.rotate(Math.PI/6);q.strokeStyle='#fff2ce';q.lineWidth=4;
  q.beginPath();q.moveTo(0,-95);q.lineTo(-24,-191);q.lineTo(0,-259);q.lineTo(24,-191);q.closePath();q.stroke();
  q.fillStyle='#f7ffff';q.beginPath();q.arc(0,-285,7,0,7);q.fill();q.restore();
 }
 q.beginPath();q.arc(512,512,79,0,Math.PI*2);q.strokeStyle='#f9f2d3';q.lineWidth=4;q.stroke();
}

export function dressPond(c,shelter,railSpecs,green){
 const {M,box,mesh,beam,tube,lathe}=c;
 const enamel=new T.MeshStandardMaterial({color:'#a32c37',roughness:.32});
 const lamp=new T.MeshBasicMaterial({color:'#ffe2a0'});
 // Snow-capped timber and low festoon lighting follow each actual railing segment.
 for(const {a,b} of railSpecs){
  beam([a[0],.981,a[1]],[b[0],.981,b[1]],.086,.04,M.snow);
  const mid=[(a[0]+b[0])/2,.78,(a[1]+b[1])/2];
  tube([[a[0],.88,a[1]],mid,[b[0],.88,b[1]]],.009,M.iron);
  mesh(new T.SphereGeometry(.031,10,8),lamp,mid[0],.752,mid[2]);
  box(.118,.052,.118,M.gold,a[0],1.078,a[1]);
 }
 // Fill the gable to the rafters, including the return over the bench.
 for(let i=0;i<18;i++){
  const x=-2.59+i*.305,h=3.94-Math.abs(x)*.8/2.98-3.03;
  box(.30,h,.117,i%3?green:M.walnut,x,3.03+h/2,-2.03,shelter);
 }
 box(5.49,.105,.17,M.oak,0,3.04,-2.03,shelter);
 box(.15,.17,4.08,M.oak,2.75,3.12,0,shelter);
 box(4,.56,.08,M.walnut,0,2.83,2.076,shelter);
 for(const x of [-1.55,1.55])beam([x,3.06,2.08],[x,3.54,2.08],.023,.023,M.gold,shelter);
 box(4.34,.699,.09,M.walnut,0,3,8.93);
 for(const side of [-1,1]){
  beam([side*2.65,2.62,8.88],[side*2.04,3.4,8.88],.08,.08,M.oak);
  box(.25,.09,.25,M.gold,side*2.65,2.38,8.85);
  box(.30,.08,.30,M.snow,side*2.65,3.502,8.9);
  for(let i=0;i<3;i++){
   const x=side*(.68+i*.65);
   box(.596,.58,.043,M.oak,x,.49,-1.011,shelter);
   box(.52,.506,.026,green,x,.49,-.982,shelter);
   mesh(new T.SphereGeometry(.028,12,8),M.gold,x,.662,-.952,shelter);
  }
 }
 for(let i=0;i<8;i++){
  const x=-1.68+(i%4)*1.08,y=i<4?2.23:1.65;
  const art=canvasArt(256,80,q=>{
   q.fillStyle='#273f3f';q.fillRect(0,0,256,80);q.strokeStyle='#d6ae62';q.lineWidth=5;q.strokeRect(3,3,250,74);
   q.fillStyle='#ffeabb';q.font='bold 44px Georgia';q.textAlign='center';q.fillText('SIZE  '+(i+3),128,56)
  });
  mesh(new T.PlaneGeometry(.31,.097),new T.MeshStandardMaterial({map:art.texture,roughness:.76}),x,y,-1.505,shelter);
 }
 // Thermos, enamel cups, and a pair of folded tartan towels.
 const tartan=canvasArt(256,256,q=>{
  q.fillStyle='#7e2931';q.fillRect(0,0,256,256);
  for(let i=0;i<256;i+=64)for(const [offset,w,col] of [[0,31,'#153738aa'],[38,3,'#efce8c'],[51,2,'#ede3cb']]){
   q.fillStyle=col;q.fillRect(i+offset,0,w,256);q.fillRect(0,i+offset,256,w)
  }
 });
 tartan.texture.wrapS=tartan.texture.wrapT=T.RepeatWrapping;
 const wool=new T.MeshStandardMaterial({map:tartan.texture,roughness:.98});
 for(let i=0;i<3;i++)box(.54,.074,.39,i===1?M.cream:wool,.11,.987+i*.074,-1.39,shelter,.036).rotation.y=(i-1)*.052;
 lathe([[0,0],[.105,0],[.108,.38],[.083,.423],[0,.423]],enamel,1.64,.95,-1.55,shelter);
 lathe([[.11,0],[.11,.035],[.109,.035]],M.iron,1.64,.95,-1.55,shelter);
 lathe([[.089,0],[.09,.105],[.08,.114],[0,.114]],M.gold,1.64,1.363,-1.55,shelter);
 for(const [x,z,m] of [[.82,-1.36,enamel],[1.21,-1.25,M.cream]]){
  lathe([[0,0],[.082,0],[.096,.157],[.085,.157],[.077,.016],[0,.016]],m,x,.95,z,shelter);
  mesh(new T.TorusGeometry(.09,.006,8,32),M.iron,x,1.107,z,shelter).rotation.x=Math.PI/2;
  mesh(new T.TorusGeometry(.047,.012,8,20),m,x+.108,1.03,z,shelter);
  mesh(new T.CylinderGeometry(.083,.083,.009,28),M.walnut,x,1.082,z,shelter);
 }
}
