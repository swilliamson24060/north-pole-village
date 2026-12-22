import * as T from './vendor/three.module.js';
import {mergeGeometries} from './vendor/addons/utils/BufferGeometryUtils.js';

// Painted wooden miniatures. Bake the paint into two meshes, one fixed and one rotating.
function workshop(){
 const pieces=[];
 function part(geometry,color,x,y,z,rx=0,ry=0,rz=0){
  const g=geometry.index?geometry.toNonIndexed():geometry;
  g.rotateX(rx);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z);
  const rgb=new T.Color(color),paint=new Float32Array(g.attributes.position.count*3);
  for(let i=0;i<paint.length;i+=3)rgb.toArray(paint,i);
  if(!g.attributes.color)g.setAttribute('color',new T.BufferAttribute(paint,3));pieces.push(g);
 }
 function box(w,h,d,...args){part(new T.BoxGeometry(w,h,d),...args)}
 function finish(){
  const result=mergeGeometries(pieces);
  pieces.forEach(g=>g.dispose());return result;
 }
 return {box,part,finish};
}
const snow=0xfff4d7,gold=0xe5ae55,red=0xab2b39,green=0x185444,ink=0x212530,oak=0x713c2b;
const radius=1.932;
export function littleRailway(root,windows){
 const village=workshop(),train=workshop();
 for(let i=0;i<5;i++){
  const angle=(i-2)*.51,paint=[green,0x4e7894,red,0xca833c,0x6f475c][i];
  const w=[.30,.33,.37,.32,.28][i],h=[.21,.26,.24,.20,.28][i],rise=[.15,.13,.18,.15,.12][i];
  const home=workshop(),{part,box}=home;
  const group=new T.Group();
  group.position.set(Math.sin(angle)*1.595,0,Math.cos(angle)*1.595);
  group.rotation.y=angle*.56;group.updateMatrix();
  const glow=new T.MeshStandardMaterial({color:0x7e6843,emissive:0xffd18a,emissiveIntensity:0});
  windows.push(glow);
  const panes=[];
  function pane(geo,x,y,z){panes.push(geo.translate(x,y,z))}
  box(w+.032,.026,.284,snow,0,.013,0);
  box(w,h,.238,paint,0,h/2+.018,0);
  const eave=h+.018,peak=eave+rise,slope=Math.atan2(rise,w/2);
  const gable=new T.Shape();gable.moveTo(-w/2,0);gable.lineTo(w/2,0);gable.lineTo(0,rise);gable.closePath();
  part(new T.ExtrudeGeometry(gable,{depth:.238,bevelEnabled:false}),paint,0,eave,-.119);
  for(const side of [-1,1]){
   const span=Math.hypot(w/2,rise)+.039,dx=side*span*Math.cos(slope)/2,dy=peak-span*Math.sin(slope)/2;
   box(span,.026,.31,oak,dx,dy,0,0,0,-side*slope);
   box(span+.009,.019,.318,snow,dx,dy+.019,0,0,0,-side*slope);
   box(.014,h,.012,snow,side*(w/2-.009),h/2+.016,.122);
   const wx=side*w*.30,wy=eave*.59;
   box(.076,.092,.016,snow,wx,wy,.125);
   pane(new T.BoxGeometry(.058,.074,.008),wx,wy,.135);
   box(.006,.075,.006,oak,wx,wy,.141);box(.059,.006,.006,oak,wx,wy,.141);
   box(.089,.009,.027,snow,wx,wy-.047,.132);
   for(const s of [-1,1])box(.011,.081,.012,green,wx+s*.045,wy,.124);
   box(.012,.093,.074,snow,side*(w/2+.003),wy,0);
   pane(new T.BoxGeometry(.006,.072,.054),side*(w/2+.011),wy,0);
   box(.006,.006,.066,oak,side*(w/2+.016),wy,0);
   box(.006,.081,.005,oak,side*(w/2+.016),wy,0);
  }
  box(.084,.142,.018,snow,0,.091,.128);
  box(.068,.134,.014,i===2?green:red,0,.09,.142);
  box(.09,.013,.06,oak,0,.024,.157);
  box(.083,.006,.05,snow,0,.033,.16);
  part(new T.TorusGeometry(.021,.005,6,18),green,0,.115,.153);
  part(new T.SphereGeometry(.006,8,5),gold,.021,.071,.153);
  part(new T.CylinderGeometry(.032,.032,.012,24),gold,0,eave+.035,.125,Math.PI/2);
  pane(new T.CylinderGeometry(.023,.023,.008,20).rotateX(Math.PI/2),0,eave+.035,.134);
  const cx=(i%2?1:-1)*w*.29;
  box(.044,.132,.05,oak,cx,peak-.025,-.065);
  box(.056,.017,.061,red,cx,peak+.042,-.065);
  box(.059,.009,.065,snow,cx,peak+.055,-.065);
  box(.028,.003,.032,ink,cx,peak+.061,-.065);
  village.part(home.finish().applyMatrix4(group.matrix),0xffffff,0,0,0);
  const lights=new T.Mesh(mergeGeometries(panes).applyMatrix4(group.matrix),glow);
  lights.position.set(0,.225,-1.2);root.add(lights);
 }
 for(let i=0;i<4;i++){
  const a=(i-1.5)*.51,x=Math.sin(a)*1.58,z=Math.cos(a)*1.58;
  village.box(.037,.08,.037,oak,x,.04,z);
  for(let j=0;j<3;j++){
   const r=.112-j*.021,y=.14+j*.079;
   village.part(new T.ConeGeometry(r,.18,10),green,x,y,z);
   village.part(new T.ConeGeometry(r*.82,.15,10),snow,x,y+.025,z);
  }
 }
 for(const r of [radius-.037,radius+.037])village.part(new T.TorusGeometry(r,.006,6,180),gold,0,.015,0,Math.PI/2);
 for(let i=0;i<144;i++){
  const a=i*Math.PI/72;
  village.box(.023,.012,.113,oak,radius*Math.sin(a),.006,radius*Math.cos(a),0,a);
 }
 for(let i=0;i<3;i++){
  const car=workshop(),{part,box}=car,a=-i*.156;
  box(.277,.031,.117,i===0?red:green,0,.105,0);
  box(.039,.013,.022,ink,-.14,.089,0);
  for(const side of [-1,1])for(const x of [-.084,.084]){
   part(new T.CylinderGeometry(.038,.038,.016,18),ink,x,.059,side*.041,Math.PI/2);
   part(new T.CylinderGeometry(.026,.026,.008,16),red,x,.059,side*.052,Math.PI/2);
   part(new T.CylinderGeometry(.009,.009,.009,10),gold,x,.059,side*.058,Math.PI/2);
  }
  if(!i){
   part(new T.CylinderGeometry(.053,.053,.168,20),green,.045,.165,0,0,0,Math.PI/2);
   for(const x of [-.014,.088,.128])part(new T.CylinderGeometry(.055,.055,.011,20),gold,x,.165,0,0,0,Math.PI/2);
   part(new T.CylinderGeometry(.03,.017,.068,14),ink,.09,.24,0);
   part(new T.CylinderGeometry(.033,.033,.012,14),gold,.09,.277,0);
   box(.104,.132,.111,red,-.084,.185,0);
   box(.064,.061,.115,0xffda8a,-.084,.207,0);
   box(.135,.018,.142,ink,-.084,.26,0);
   part(new T.SphereGeometry(.018,10,6),snow,.14,.172,0);
  }else{
   for(const side of [-1,1]){
    box(.265,.056,.01,red,0,.144,side*.05);
    box(.01,.056,.102,red,side*.128,.144,0);
    const x=side*.06,h=.091+i*.018+side*.013;
    box(.101,h,.087,side===1?green:0x487997,x,.12+h/2,0);
    box(.018,h+.003,.09,gold,x,.12+h/2,0);
    box(.104,.004,.016,gold,x,.122+h,0);
   }
  }
  train.part(car.finish().rotateY(a).translate(Math.sin(a)*radius,0,Math.cos(a)*radius),0xffffff,0,0,0);
 }
 const finish=new T.MeshStandardMaterial({vertexColors:true,roughness:.60});
 const fixed=new T.Mesh(village.finish(),finish),moving=new T.Mesh(train.finish(),finish);
 for(const m of [fixed,moving]){m.position.set(0,.225,-1.2);m.receiveShadow=true;root.add(m)}
 moving.name="Christmas railway train";moving.rotation.y=.32;
 return {tick(dt,run){if(run)moving.rotation.y=(moving.rotation.y+dt*.44)%(2*Math.PI)}};
}
