import {surfaceTexture} from './surface-source.js';
import {canvasArt} from './lodge-art.js?v=play-1';
import * as T from './vendor/three.module.js';
import {musicCraft} from './music-props.js';
import {authoredWreath} from './authored-props.js?v=stable-3';

// The desk is visible only from outside. The bookcase backs the window bay.
export function dressClausHome(root,finish){
 const {M,staticRoot,box,mesh,tube,lathe,beam,lantern,batch}=musicCraft(root,finish);
 const pine=M.russet,berry=M.velvet;
 const glow=new T.MeshStandardMaterial({color:'#ffe6ab',emissive:'#ffa440',emissiveIntensity:1.3});
 const desk=new T.Group();desk.position.set(15.83,0,5.15);desk.rotation.y=Math.PI/2;staticRoot.add(desk);
 const block=(w,h,d,m,x,y,z)=>box(w,h,d,m,x,y,z,desk);
 block(1.69,.095,.86,M.walnut,0,1.225,0);
 block(1.65,.16,.78,M.oak,0,1.10,0);
 for(const x of [-.74,.74])for(const z of [-.33,.33])block(.095,.89,.095,M.walnut,x,.61,z);
 block(1.61,.016,.8,pine,0,1.28,0);
 block(1.85,3.1,.08,M.walnut,0,1.72,-1.18);
 for(const x of [-.89,.89])block(.09,3.10,.35,M.oak,x,1.72,-1.05);
 // Solid returns prevent an oblique view past the bookcase.
 for(const d of [-1,1]){
   block(.065,3.1,1.46,M.walnut,d*.882,1.72,-.23);
   for(const y of [1.25,2.94])block(.045,.058,1.43,M.oak,d*.84,y,-.23);
 }
 block(1.84,.06,1.65,M.walnut,0,3.22,-.34);
 const covers=[berry,pine,M.oak,M.walnut];
 for(let row=0;row<4;row++){
   const y=1.28+row*.475;
   block(1.78,.05,.36,M.oak,0,y,-1.04);
   for(let j=0;j<15;j++){
     const x=(j-7)*.11,h=.304+((j*7+row*3)%5)*.026;
     block(.105,h,.23,covers[(j+row)%4],x,y+.025+h/2,-1);
     for(const offset of [.065,h-.022])block(.097,.009,.01,M.gold,x,y+offset,-.881);
   }
 }
 // The pointer stars of the Dipper lead up to Polaris on Santa's route chart.
 const atlas=canvasArt(768,768,(q,lit=false)=>{
   q.translate(384,384);
   const sky=q.createRadialGradient(0,-180,0,0,0,390);
   sky.addColorStop(0,lit?'#31878a':'#203959');sky.addColorStop(1,'#07142b');
   q.fillStyle=sky;q.fillRect(-384,-384,768,768);
   q.strokeStyle='#537181';q.lineWidth=2;
   for(let i=1;i<=5;i++){q.beginPath();q.arc(0,0,i*68,0,Math.PI*2);q.stroke()}
   for(let i=0;i<120;i++){
     q.strokeStyle='#d6ae63';q.beginPath();q.moveTo(0,-370);q.lineTo(0,i%5?-360:-338);q.stroke();q.rotate(Math.PI/60);
   }
   q.fillStyle='#dedabb';
   for(let i=1;i<175;i++)q.fillRect(311*Math.cos(i*2.4)*Math.sqrt(i/175),311*Math.sin(i*2.4)*Math.sqrt(i/175),i%3+2,i%3+2);
   const dipper=[[-281,-38],[-201,-54],[-133,-23],[-80,43],[-57,131],[101,141],[137,36]];
   q.strokeStyle=lit?'#ffe88d':'#8db2bf';q.lineWidth=5;
   q.beginPath();for(const pt of dipper)q.lineTo(...pt);q.lineTo(...dipper[3]);q.stroke();
   if(lit){q.setLineDash([7,10]);q.beginPath();q.moveTo(137,36);q.lineTo(224,-217);q.stroke();q.setLineDash([])}
   for(const [x,y] of [...dipper,[224,-217]]){
     q.save();q.translate(x,y);q.fillStyle=lit?'#fff5ab':'#f9d998';
     if(lit){q.shadowColor='#ffc455';q.shadowBlur=23}
     q.beginPath();for(let i=0;i<16;i++){q.lineTo(0,i%2?7:i%4?14:x===224?48:24);q.rotate(Math.PI/8)}q.closePath();q.fill();q.restore();
   }
   q.fillStyle='#ffe2a4';q.textAlign='center';q.font='bold 42px Georgia';q.fillText('N',0,-276);
   q.font='bold 32px Georgia';q.fillText('POLARIS',0,240);
   q.resetTransform();
 });
 const skyFace=new T.MeshStandardMaterial({map:atlas.texture,emissiveMap:atlas.texture,emissive:0xffffff,emissiveIntensity:.75});
 const dial=mesh(new T.CylinderGeometry(.52,.52,.086,64),M.walnut,0,2.36,-.813,desk);
 dial.rotation.x=Math.PI/2;
 mesh(new T.CircleGeometry(.47,64),skyFace,0,2.36,-.766,desk);
 for(const radius of [.474,.51])mesh(new T.TorusGeometry(radius,.012,8,64),M.gold,0,2.36,-.764,desk);
 // Turned brass reading lamp, scalloped glass shade and pull chain.
 const lamp=new T.Group();lamp.position.set(.42,1.288,-.09);desk.add(lamp);
 lathe([[0,0],[.158,0],[.162,.024],[.127,.046],[.068,.061],[.032,.114],[.02,.56],[.064,.59],[.067,.615]],M.gold,0,0,0,lamp);
 lathe([[.24,.585],[.246,.619],[.141,.867],[.119,.884],[0,.884]],glow,0,0,0,lamp);
 for(const [r,y] of [[.244,.599],[.13,.877]])mesh(new T.TorusGeometry(r,.009,6,36),M.gold,0,y,0,lamp).rotation.x=Math.PI/2;
 for(let i=0;i<12;i++){
   const a=i*Math.PI/6,x=Math.cos(a),z=Math.sin(a);
   beam([x*.245,.615,z*.245],[x*.136,.875,z*.136],.007,.007,M.gold,lamp);
 }
 mesh(new T.SphereGeometry(.034,12,8),M.gold,0,.899,0,lamp);
 tube([[-.095,.623,0],[-.095,.345,0]],.004,M.gold,lamp);
 mesh(new T.SphereGeometry(.017,10,8),M.gold,-.095,.345,0,lamp);
 // A stack of letters, sealing wax, and an ivory quill in a dark ink well.
 for(let i=0;i<5;i++)block(.39,.012,.25,M.cream,.055+i*.007,1.295+i*.013,.167).rotation.y=i*.052;
 mesh(new T.CylinderGeometry(.034,.034,.009,18),berry,.1,1.358,.20,desk);
 lathe([[0,0],[.086,0],[.093,.095],[.05,.136],[.05,.18],[0,.18]],M.iron,-.28,1.288,.08,desk);
 lathe([[.054,0],[.054,.022]],M.gold,-.28,1.436,.08,desk);
 const quill=new T.Group();desk.add(quill);quill.position.set(-.28,1.46,.08);quill.rotation.z=.35;
 beam([0,0,0],[0,.721,0],.011,.011,M.oak,quill);
 for(const side of [-1,1])for(let j=0;j<26;j++){
   const y=.154+j*.019,w=.012+.068*Math.sin(Math.PI*j/26);
   beam([0,y,0],[side*w,y+.08,0],.018,.008,M.cream,quill);
 }
 // A warm threshold without an exterior path inviting entry.
 box(1.91,.13,.15,berry,8.45,2.948,6.5);
 box(.15,.13,1.91,berry,7.5,2.948,2.7);
 authoredWreath(root,8.45,2.12,6.69,.415);
 for(const x of [7.16,9.55]){
   box(.18,.36,.09,M.walnut,x,2.48,6.635);
   beam([x,2.57,6.65],[x,2.57,7.01],.04,.04,M.iron);
   lantern(staticRoot,x,1.68,6.95,0,true);
 }
 const firMap=surfaceTexture('./models/fireplace/fir-spray.png');firMap.colorSpace=T.SRGBColorSpace;
 const foliage=new T.MeshStandardMaterial({map:firMap,alphaTest:.52,side:T.DoubleSide});
 const sprays=new T.InstancedMesh(new T.PlaneGeometry(.54,.37),foliage,144);
 const o=new T.Object3D();
 for(let i=0;i<86;i++){
   const u=i/85,x=7.57+8.64*u,y=3.49-.17*Math.sin(3*Math.PI*u)**2;
   o.position.set(x,y,6.77);o.rotation.set(.17*Math.sin(i),0,.32*Math.cos(i));o.updateMatrix();sprays.setMatrixAt(i,o.matrix);
   if(i%3===0)mesh(new T.SphereGeometry(.028,8,6),glow,x,y-.069,6.89);
   if(i%14===0)mesh(new T.SphereGeometry(.079,14,10),berry,x,y-.114,6.91);
 }
 // Fir sprays nest in the snow rather than obscuring the curtained windows.
 for(let j=0;j<44;j++){
   const x=10.01+(j%22)*.093+(j>=22?2.52:0);
   o.position.set(x,1.123+.045*Math.sin(j*3),6.914+.044*Math.cos(j));
   o.rotation.set(.27*Math.sin(j),.12,1.46+.57*Math.cos(j*2));
   o.scale.setScalar(.76);o.updateMatrix();sprays.setMatrixAt(86+j,o.matrix);
   if(j%4===1)for(let k=0;k<3;k++)mesh(new T.SphereGeometry(.034,10,6),berry,x+k*.055,1.136+k%2*.04,7.003);
 }
 for(let i=0;i<14;i++){
   const z=5.15+(i-6.5)*.11,y=3.24-.074*Math.cos(i*.45);
   o.position.set(16.74,y,z);o.rotation.set(0,Math.PI/2,.24*Math.sin(i));
   o.scale.setScalar(.86);o.updateMatrix();sprays.setMatrixAt(130+i,o.matrix);
   if(i%3===0)mesh(new T.SphereGeometry(.028,8,6),glow,16.84,y-.06,z);
 }
 root.add(sprays);
 for(const x of [10.99,13.51]){
   box(2.43,.29,.38,pine,x,.86,6.82);
   for(const y of [.76,.98])box(2.46,.038,.40,M.oak,x,y,6.82);
   box(2.41,.075,.36,M.snow,x,1.036,6.82);
   for(const dx of [-.76,.76])beam([x+dx,.41,6.6],[x+dx,.73,6.94],.075,.07,M.walnut);
 }
 batch();
 let lit=false;
 return {
   prompt:()=>lit?'E · Dim Santa’s star chart':'E · Find the North Star',
   interact(){
     lit=!lit;
     atlas.update(lit);
     skyFace.emissiveIntensity=lit?2.25:.75;
     return {message:lit?'Follow the two stars at the end of the Big Dipper’s bowl to Polaris. That’s Santa’s way home.':'The chart dims to ink and gold.',discover:'Santa’s Home & Study'};
   }
 };
}
