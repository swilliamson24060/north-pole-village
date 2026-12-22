import * as T from './vendor/three.module.js';
import {musicCraft} from './music-props.js';
import {makeParcel} from './wrap-props.js?v=satin';

export function loadChristmasCargo(hero,finish){
 const c=musicCraft(hero,finish);
 const {M,staticRoot,box,beam,mesh,tube,lathe,batch}=c;
 // Carry the seat and footwell on rails spanning all three runner supports.
 box(2.31,.29,1.16,M.walnut,0,1.125,.977);
 box(2.34,.065,1.18,M.oak,0,1.239,.98);
 for(const side of [-1,1]){
   const x=side*1.2;
   box(.138,.174,4.75,M.walnut,x,.782,-.696);
   for(const z of [-2.7,-.6,1.45]){
     lathe([[.079,0],[.102,.026],[.102,.057],[.078,.08]],M.gold,x,.218,z);
     for(const d of [-1,1]){
       const end=z+d*.45;
       beam([x,.38,end],[x,.218,end],.044,.044,M.gold);
       box(.126,.048,.115,M.gold,x,.25,end);
     }
   }
   const badge=new T.Group();staticRoot.add(badge);
   badge.position.set(side*1.315,1.66,1.44);badge.rotation.y=side*1.396;
   mesh(new T.CylinderGeometry(.219,.219,.049,48),M.russet,0,0,0,badge).rotation.x=Math.PI/2;
   for(const r of [.212,.186])mesh(new T.TorusGeometry(r,.009,6,40),M.gold,0,0,.025,badge);
   const star=new T.Shape();
   for(let i=0;i<16;i++){
     const a=i*Math.PI/8,r=i%2?.056:i%4?.114:.17;
     if(i)star.lineTo(r*Math.cos(a),r*Math.sin(a));else star.moveTo(r,0);
   }
   star.closePath();
   mesh(new T.ExtrudeGeometry(star,{depth:.012,bevelEnabled:false}),M.gold,0,0,.025,badge);
   mesh(new T.SphereGeometry(.031,12,8),M.cream,0,0,.04,badge);
 }
 // Leave the driver's footwell clear. The rack stands on the forward oak floor.
 for(const x of [-.93,.93])for(const z of [-2.82,-1.83]){
   box(.086,.42,.086,M.walnut,x,1.17,z);
   lathe([[.07,0],[.07,.03],[.055,.055]],M.gold,x,.96,z);
 }
 box(2.06,.105,1.26,M.oak,0,1.43,-2.34);
 for(const z of [-2.94,-1.74]){
   box(2.08,.16,.06,M.walnut,0,1.544,z);
   box(2.09,.019,.065,M.gold,0,1.621,z);
 }
 for(const x of [-1,1])box(.06,.16,1.16,M.walnut,x,1.544,-2.34);
 for(const [x,z,scale,shape,paper,ribbon] of [
   [-.50,-2.41,.95,'keepsake','midnight','gold'],
   [.47,-2.57,.82,'storybook','woodland','pine'],
   [.45,-1.985,.56,'keepsake','holly','red']
 ]){
   const parcel=makeParcel(staticRoot,c,{shape,paper,ribbon});
   parcel.pose(4);
   // Set the small box beside the long one, clear of the bow.
   const g=parcel.current.g;
   staticRoot.add(g);staticRoot.remove(parcel.root);
   g.scale.setScalar(scale);g.position.set(x,1.483,z);

 }
 // A brass bell rail is fastened to the back of the seat.
 for(const x of [-.84,.84])box(.045,.17,.13,M.gold,x,2.01,1.757);
 tube([[-.84,2.01,1.81],[-.82,2.18,1.83],[0,2.21,1.83],[.82,2.18,1.83],[.84,2.01,1.81]],.019,M.gold);
 for(let i=-3;i<=3;i++){
   const x=i*.21,y=2.21-.026*i*i/9;
   mesh(new T.TorusGeometry(.037,.009,6,20),M.gold,x,y-.038,1.83).rotation.y=Math.PI/2;
   lathe([[.067,0],[.072,.012],[.047,.04],[.038,.096],[.01,.112],[0,.112]],M.gold,x,y-.177,1.83);
   mesh(new T.SphereGeometry(.021,10,8),M.iron,x,y-.182,1.83);
 }
 batch();
}

export function journeyLog(root){
 const cv=document.createElement('canvas');cv.width=512;cv.height=640;
 const q=cv.getContext('2d');
 q.fillStyle='#f1e3bb';q.fillRect(0,0,512,640);
 q.strokeStyle='#b39968';q.lineWidth=4;q.strokeRect(18,18,476,604);
 q.fillStyle='#723337';q.textAlign='center';q.font='italic bold 51px Georgia';q.fillText('Flight Log',256,99);
 q.font='28px Georgia';q.fillText('24 DECEMBER',256,147);
 q.textAlign='left';q.fillStyle='#24443d';q.font='italic 34px Georgia';
 ['Runners polished','Harness fitted','Bells checked','Parcels aboard'].forEach((line,i)=>{
   const y=234+i*71;
   q.fillText(line,114,y);q.fillRect(55,y+14,400,1);
   q.beginPath();q.moveTo(59,y-11);q.lineTo(71,y);q.lineTo(97,y-30);q.strokeStyle='#9b3435';q.stroke();
 });
 q.font='italic 50px Georgia';q.fillText('S. Claus',237,556);
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const page=new T.Mesh(new T.PlaneGeometry(.384,.462),new T.MeshStandardMaterial({map,roughness:.94}));
 page.rotation.x=-Math.PI/2;page.rotation.z=Math.PI;page.position.set(6.2,1.231,5.2);root.add(page);
}
