import * as T from './vendor/three.module.js';
import {canvasArt} from './lodge-art.js?v=assembly-1';

// An enlarged sample of the bench toy. The enamel and brass are shared
// with the small model so the maker's palette is visible from the door.
export function hangCarousel(c,toy){
 const {M,mesh,box,beam,staticRoot}=c;
 const {paint,trim}=toy;
 const crown=new T.Group();
 staticRoot.add(crown);
 crown.position.z=-.8;
 const glow=new T.MeshBasicMaterial({color:'#ffdf96'});
 const midnight=new T.MeshStandardMaterial({color:'#1c4050',roughness:.72});
 const tau=2*Math.PI,step=tau/16;
 const ring=(r,y,t,m)=>mesh(new T.TorusGeometry(r,t,8,96),m,0,y,0,crown).rotation.x=Math.PI/2;
 // Timber crosspiece rests on the two existing ties.
 box(.24,.18,4.48,M.walnut,0,6.72,.15);
 beam([0,6.65,0],[0,4.84,0],.105,.105,M.iron,crown);
 for(const [r,y,t,m] of [[.23,5.83,.055,trim],[2.49,4.96,.055,trim],[2.47,4.57,.04,trim],[1.99,4.85,.052,M.gold],[.44,4.85,.06,trim]])ring(r,y,t,m);
 mesh(new T.CylinderGeometry(.32,.32,.20,32),paint,0,5.91,0,crown);
 mesh(new T.SphereGeometry(.14,16,10),trim,0,6.12,0,crown);
 mesh(new T.CylinderGeometry(.44,.44,.28,32),midnight,0,4.84,0,crown);
 const bulb=new T.SphereGeometry(.048,10,8);
 const star=new T.Shape();
 for(let j=0;j<10;j++){
  const a=tau*j/10,r=j%2?.055:.135;
  star[j?'lineTo':'moveTo'](r*Math.sin(a),r*Math.cos(a));
 }
 star.closePath();
 const badge=new T.ExtrudeGeometry(star,{depth:.015,bevelEnabled:false});
 for(let i=0;i<16;i++){
  const a=i*step;
  const panel=new T.Group();panel.rotation.y=a;crown.add(panel);
  // Lined, curved gores with a low scalloped hem.
  const profile=[[.22,5.87],[.58,5.58],[1.12,5.30],[1.80,5.08],[2.49,4.96]];
  const fabric=new T.LatheGeometry([...profile,...profile.slice().reverse().map(([r,h])=>[r,h-.024])].map(p=>new T.Vector2(...p)),8,-step/2,step);
  mesh(fabric,i%2?M.ivory:paint,0,0,0,panel);
  const hem=new T.Shape();
  const w=2.49*Math.sin(step/2);
  hem.moveTo(-w,4.97);hem.lineTo(w,4.97);hem.lineTo(w,4.57);
  hem.quadraticCurveTo(0,4.21,-w,4.57);hem.closePath();
  mesh(new T.ExtrudeGeometry(hem,{depth:.06,bevelEnabled:false}),midnight,0,0,2.39,panel);
  mesh(badge,trim,0,4.69,2.455,panel);
  for(const x of [-.31,.31])mesh(bulb,glow,x,4.73,2.46,panel);
  const rib=new T.Group();rib.rotation.y=a+step/2;crown.add(rib);
  beam([0,4.85,.3],[0,4.85,2.46],.055,.08,M.oak,rib);
  beam([0,4.57,2.435],[0,4.97,2.435],.055,.055,trim,rib);
  for(let j=1;j<profile.length;j++){
   const [r,h]=profile[j-1],[s,k]=profile[j];
   beam([0,h,r],[0,k,s],.032,.032,trim,rib);
  }
  if(i%4===0){
   const y=i%8?3.37:3.53;
   toy.sleigh(panel,0,y,1.99,0,(i/4)%3).scale.setScalar(1.18);
   for(const x of [-.28,.28])beam([x,y+.27,1.99],[x,4.85,1.97],.018,.018,M.gold,panel);
  }
 }
 // A dial with a brass bezel, painted numerals and a winding gear.
 const face=canvasArt(512,512,q=>{
  q.translate(256,256);q.fillStyle='#ffebbb';q.fillRect(-256,-256,512,512);
  q.fillStyle='#273d45';q.textAlign='center';q.textBaseline='middle';q.font='bold 53px Georgia';
  for(let i=0;i<60;i++){
   q.save();q.rotate(i*tau/60);q.fillRect(-2,-236,4,i%5?10:24);q.restore();
   if(i%5===0)q.fillText(String(i/5||12),181*Math.sin(i*tau/60),-181*Math.cos(i*tau/60));
  }
  q.fillStyle='#95392f';q.font='bold 23px Georgia';q.fillText('NORTH POLE',0,85);
 });
 const dial=new T.Group();staticRoot.add(dial);dial.position.set(0,6.67,-7.235);
 mesh(new T.CylinderGeometry(.98,.98,.16,64),M.walnut,0,0,0,dial).rotation.x=Math.PI/2;
 mesh(new T.CircleGeometry(.88,64),new T.MeshStandardMaterial({map:face.texture}),0,0,.09,dial);
 mesh(new T.TorusGeometry(.90,.058,10,64),M.gold,0,0,.09,dial);
 for(let i=0;i<32;i++){
  const a=i*tau/32;
  box(.105,.16,.10,M.gold,Math.sin(a),Math.cos(a),0,dial).rotation.z=-a;
 }
 for(const [x,y,z] of [[-.36,.24,.118],[.51,.33,.153]])beam([0,0,z],[x,y,z],.044,.026,M.black,dial);
 mesh(new T.SphereGeometry(.068,12,8),M.gold,0,0,.16,dial);
}
