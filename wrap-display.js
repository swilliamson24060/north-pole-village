import * as T from './vendor/three.module.js';
import {canvasArt} from './lodge-art.js?v=wood-1';
import {stripGeometry} from './wrap-props.js?v=paper1';

export function fitPaperShop(c,craft,papers){
 const {mesh,box,beam,staticRoot,M}=c;
 const pine=M.oak.clone();pine.color.set('#28554e');
 const brass=M.gold;
 // A dispenser rail with rolled stock, weighted paper ends and brass brackets.
 const rack=new T.Group();rack.position.set(0,0,-5.55);staticRoot.add(rack);
 box(4.46,1.94,.085,pine,0,3.87,-.45,rack);
 const rod=(x,y,z,length,radius,mat,parent=rack)=>{
  const o=mesh(new T.CylinderGeometry(radius,radius,length,48),mat,x,y,z,parent);
  o.rotation.z=Math.PI/2;
 };
 rod(0,4.55,0,4.55,.036,brass);
 for(const x of [-2.13,-.71,.71,2.13]){
  box(.085,1.90,.09,M.walnut,x,3.87,-.355,rack);
  beam([x,4.55,-.38],[x,4.55,.055],.085,.11,brass,rack);
  beam([x,4.20,-.38],[x,4.54,-.035],.043,.045,brass,rack);
 }
 for(const d of [-1,1])mesh(new T.SphereGeometry(.08,16,10),brass,d*2.28,4.55,0,rack);
 for(const [i,mat] of papers.entries()){
  const x=(i-1)*1.42,r=[.145,.18,.156][i],end=i===1?3.02:3.19;
  rod(x,4.55,0,1.18,r,mat);
  for(const d of [-1,1]){
   rod(x+d*.599,4.55,0,.017,r+.006,M.cream);
   rod(x+d*.624,4.55,0,.034,.065,brass);
  }
  const geo=new T.PlaneGeometry(1.18,1,1,36),p=geo.attributes.position;
  for(let k=0;k<p.count;k++){
   const u=.5-p.getY(k);
   p.setY(k,4.55+(end-4.55)*u);
   p.setZ(k,r+.002-.13*Math.sin(Math.PI*u)**2+.075*u**12);
  }
  geo.computeVertexNormals();mesh(geo,mat,x,0,0,rack);
  rod(x,end,r+.076,1.25,.024,brass);
  for(const d of [-1,1])mesh(new T.SphereGeometry(.036,12,8),M.walnut,x+d*.624,end,r+.076,rack);
 }
 box(4.56,.12,.31,M.walnut,0,4.83,-.33,rack);
 // The mounted gift sample carries the maker's chosen paper and ribbon.
 const lid=new T.Group();lid.position.set(5.84,2.16,-1.31);lid.rotation.y=-Math.PI/2;staticRoot.add(lid);
 box(2.15,2.15,.105,M.walnut,0,0,.03,lid);
 mesh(new T.PlaneGeometry(2.02,2.02),craft.paper,0,0,.088,lid);
 box(.225,2.05,.023,craft.ribbon,0,0,.105,lid);
 box(2.05,.225,.023,craft.ribbon,0,0,.13,lid);
 const bow=new T.Group();bow.position.z=.15;bow.scale.setScalar(2.43);lid.add(bow);
 function strip(pts,width){
  const {g,edges}=stripGeometry(pts,width);
  mesh(g,craft.ribbon,0,0,0,bow);
  for(const side of edges)mesh(new T.TubeGeometry(new T.CatmullRomCurve3(side),60,.002,5,false),brass,0,0,0,bow);
 }
 for(const d of [-1,1]){
  strip([[0,0,.09],[d*.16,.12,.129],[d*.30,.155,.105],[d*.35,.063,.082],[d*.26,-.01,.074],[d*.12,-.012,.086],[0,0,.09]],.112);
  strip([[0,-.012,.054],[d*.078,-.107,.044],[d*.18,-.196,.107],[d*.201,d<0?-.346:-.295,.154]],.099);
 }
 box(.123,.112,.128,craft.ribbon,0,0,.115,bow,.035);
 // Only redraw the enamel number cards when a parcel arrives.
 const tally=new T.Group();staticRoot.add(tally);tally.position.set(1.56,1.23,-1.81);
 for(const d of [-1,1]){
  box(.21,.044,.34,M.walnut,d*.483,.022,0,tally);
  box(.065,.85,.065,brass,d*.483,.46,0,tally);
 }
 box(1.21,.50,.17,M.walnut,0,.98,0,tally,.04);
 box(1.16,.455,.035,brass,0,.98,.085,tally);
 const cards=canvasArt(768,288,(q,total=0)=>{
  q.fillStyle='#173c39';q.fillRect(0,0,768,288);
  q.fillStyle='#ffe3a1';q.font='bold 40px Georgia';q.textAlign='center';
  q.fillText('PARCELS WRAPPED',384,59);
  const digits=String(total).padStart(4,'0'),w=Math.min(114,725/digits.length);
  q.font='bold 135px Georgia';
  for(let i=0;i<digits.length;i++){
   const x=384+(i-(digits.length-1)/2)*w;
   q.fillStyle='#f1e3c2';q.fillRect(x-w*.46,81,w*.92,180);
   q.fillStyle='#762e32';q.fillText(digits[i],x,218,w*.84);
   q.fillStyle='#42201955';q.fillRect(x-w*.46,169,w*.92,2);
  }
 });
 mesh(new T.PlaneGeometry(1.10,.4125),new T.MeshStandardMaterial({map:cards.texture,roughness:.8}),0,.98,.105,tally);
 return cards.update;
}
