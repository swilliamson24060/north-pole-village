import {winterGates} from './hill-lights.js?v=soft';
import * as T from './vendor/three.module.js';
import {musicCraft} from './music-props.js';
import {createPostalMetalFinish} from './postal-metal.js';
import {canvasArt} from './lodge-art.js?v=hill';
export function createHill(scene,x,z,blocks,camera,toast,stamp){
 const root=new T.Group();scene.add(root);
 const c=musicCraft(root,createPostalMetalFinish()),{M,box,mesh,tube,lantern}=c;
 const smooth=T.MathUtils.smoothstep,height=(u,v)=>3.35*smooth(v,-6,5)*(1-smooth(v,7,11))*(1-smooth(Math.abs(u),3,9)),lane=v=>.85*Math.sin((7-v)*Math.PI/8);
 const geo=new T.PlaneGeometry(18,22,108,132);geo.rotateX(-Math.PI/2);
 const pos=geo.attributes.position;for(let i=0;i<pos.count;i++)pos.setY(i,height(pos.getX(i),pos.getZ(i))+.024);
 geo.computeVertexNormals();mesh(geo,M.snow,0,0,0);
 const ice=new T.MeshStandardMaterial({color:'#b1ccda',roughness:.38});
 for(const side of [-1,1]){
 const points=[];for(let i=0;i<=112;i++){const v=7-i*.16;points.push([lane(v)+side*.32,height(0,v)+.008,v])}tube(points,.019,ice);
 for(let i=0;i<7;i++){
 const v=7-i*2.7,u=lane(v)+side*1.94,h=height(u,v);
 box(.095,1.25,.095,M.walnut,u,h+.61,v);box(.14,.07,.14,M.snow,u,h+1.26,v);
 blocks.push({x:x+u,z:z+v,w:.06,d:.06});
 const flag=new T.Shape();flag.moveTo(0,0);flag.lineTo(.57*side,-.12);flag.lineTo(0,-.27);flag.closePath();mesh(new T.ExtrudeGeometry(flag,{depth:.014,bevelEnabled:false}),i%2?M.russet:M.velvet,u,h+1.19,v);
 if(i===0||i===2||i===6){const lamp=lantern(root,u,h+1.29,v,0,true);lamp.scale.setScalar(.52);c.combine(lamp);const light=new T.PointLight('#ffd89b',3,6);light.position.set(u,h+1.5,v);root.add(light)}
 }}
 function sign(u,v,title,sub){const h=height(u,v),art=canvasArt(1024,256,q=>{q.fillStyle='#214b49';q.fillRect(0,0,1024,256);q.strokeStyle='#d6b57d';q.lineWidth=6;q.strokeRect(10,10,1004,236);q.fillStyle='#ffedca';q.textAlign='center';q.font='bold 84px Georgia';q.fillText(title,512,112,950);q.font='46px Georgia';q.fillText(sub,512,198,950)});
 box(.13,1.6,.13,M.walnut,u,h+.8,v);box(2.6,.68,.09,M.oak,u,h+1.45,v);box(2.64,.055,.14,M.snow,u,h+1.81,v);mesh(new T.PlaneGeometry(2.54,.635),new T.MeshStandardMaterial({map:art.texture}),u,h+1.45,v+.05);blocks.push({x:x+u,z:z+v,w:1.3,d:.1})}
 sign(-2,10,'Sledding Hill','Climb to the red sled  •  E to ride');sign(-5.2,-8.6,'Finish','Return uphill beside the flags');
 for(const side of [-1,1]){
 const u=side*1.65;
 box(.12,3.15,.12,M.walnut,u,1.575,-8.85);blocks.push({x:x+u,z:z-8.85,w:.06,d:.06});

}
tube([[-1.65,3.06,-8.85],[0,2.87,-8.85],[1.65,3.06,-8.85]],.019,M.cream);
for(let j=-5;j<=5;j++){
 const u=j*.28,h=2.87+.19*(u/1.65)**2;
 const pennant=new T.Shape();pennant.moveTo(-.125,0);pennant.lineTo(.125,0);pennant.lineTo(0,-.31);pennant.closePath();
 mesh(new T.ExtrudeGeometry(pennant,{depth:.012,bevelEnabled:false}),j%2?M.velvet:M.cream,u,h,-8.85)
}
// Snow-capped finish header above the bunting.
for(const side of [-1,1]){
 const u=side*1.65;
 box(.12,.65,.12,M.walnut,u,3.465,-8.85);
 for(const y of [.37,2.94,3.72])box(.154,.058,.154,M.gold,u,y,-8.85);
 box(.21,.09,.21,M.snow,u,3.835,-8.85);
}
box(3.28,.54,.115,M.walnut,0,3.45,-8.85);
box(3.29,.074,.165,M.snow,0,3.74,-8.85);
const finish=canvasArt(1536,240,q=>{
 q.fillStyle='#762d3c';q.fillRect(0,0,1536,240);
 q.lineWidth=5;q.strokeStyle='#d8b269';q.strokeRect(10,10,1516,220);
 q.fillStyle='#fff0ca';q.font='bold 158px Georgia';q.textAlign='center';
 q.fillText('F I N I S H',768,174);
 for(const x of [195,1341]){
  q.save();q.translate(x,120);q.lineWidth=7;
  for(let i=0;i<6;i++){
   q.rotate(Math.PI/3);q.beginPath();q.moveTo(0,0);q.lineTo(0,81);
   q.moveTo(-20,63);q.lineTo(0,42);q.lineTo(20,63);q.stroke();
  }
  q.restore();
 }
});
mesh(new T.PlaneGeometry(3.12,.48),new T.MeshStandardMaterial({map:finish.texture}),0,3.45,-8.789);
const sled=new T.Group();sled.name='Northbound red sled';root.add(sled);
const lacquer=M.velvet.clone();lacquer.color.set('#a32936');lacquer.roughness=.33;

 for(const s of [-1,1]){
 // Straight runners with curled noses and separate steel wear strips.
 box(.071,.076,1.46,lacquer,s*.32,.055,.09,sled,.016);
 box(.065,.014,1.45,M.iron,s*.32,.010,.09,sled);
 tube([[s*.32,.055,-.63],[s*.32,.089,-.81],[s*.32,.19,-.955],[s*.32,.34,-.975],[s*.32,.43,-.87],[s*.32,.416,-.74]],.038,lacquer,sled);
 for(const v of [-.52,.52]){
  box(.065,.22,.075,M.iron,s*.32,.18,v,sled);
  for(const y of [.1,.264])box(.076,.03,.088,M.gold,s*.32,y,v,sled);
 }
 }
 for(const v of [-.52,.52])box(.85,.06,.1,M.walnut,0,.31,v,sled);
 for(let j=-2;j<=2;j++){box(.136,.05,1.53,j%2?M.oak:lacquer,j*.15,.365,0,sled,.018);for(const v of [-.52,.52])box(.024,.007,.024,M.gold,j*.15,.394,v,sled)}
 // Curved steering bow, inset brass trim, and a loop of tow rope.
 for(const y of [.415,.458])tube([[-.40,y,-.736],[-.26,y,-.77],[0,y,-.82],[.26,y,-.77],[.40,y,-.736]],y===.415?.046:.006,y===.415?M.walnut:M.gold,sled);
 for(const side of [-1,1]){
  mesh(new T.SphereGeometry(.047,16,12),M.gold,side*.40,.415,-.736,sled);
  box(.006,.003,1.47,M.gold,side*.052,.391,0,sled);
  tube([[side*.32,.44,-.76],[side*.24,.425,-.55],[side*.19,.414,-.34],[side*.095,.421,-.27]],.013,M.cream,sled);
 }
 mesh(new T.CylinderGeometry(.025,.025,.21,20),M.walnut,0,.421,-.27,sled).rotation.z=Math.PI/2;
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4;
  box(.007,.004,.032,M.gold,.026*Math.sin(a),.393,-.62+.026*Math.cos(a),sled).rotation.y=a;
 }
 mesh(new T.CylinderGeometry(.011,.011,.006,12),M.gold,0,.393,-.62,sled);
 const illuminate=winterGates(root,c,height,lane);
 c.combine(sled);c.batch();root.position.set(x,0,z);
 let riding=false,time=0,pace=1,finished=false;
 function place(v){sled.position.set(lane(v),height(0,v)+.026,v);sled.rotation.set(-Math.atan((height(0,v+.2)-height(0,v-.2))/.4),Math.atan((lane(v+.2)-lane(v-.2))/.4),0,'YXZ')}place(6);
 const near=p=>Math.hypot(p.x-x,p.z-z-6)<2.5,end=p=>Math.hypot(p.x-x,p.z-z+9)<2.6;
 function reset(){illuminate(null,0);riding=finished=false;place(6)}
 return{x,z,root,ground:p=>height(p.x-x,p.z-z),get riding(){return riding},prompt:p=>riding?'Hold Space to slow down · E to stop':near(p)?'E · Ride the red sled':end(p)&&finished?'E · Return to the summit':null,
 interact(p){if(riding){reset();return{message:'Ride stopped · The sled is back at the summit.'}}if(end(p)&&finished){reset();p.set(x,2+height(0,7.6),z+7.6);return{message:'Back at the summit · E to ride again'}}if(!near(p))return null;time=0;pace=1;riding=true;finished=false;return{message:'Follow the flags · Hold Space to slow down'}},
 tick(dt,p,brake){root.visible=Math.hypot(p.x-x,p.z-z)<125;if(!riding){if(finished)illuminate(-9.98,dt);if(finished&&near(p))reset();return;}
 if(Math.hypot(p.x-x,p.z-z)>13){reset();return}
 // Integrate the speed change so braking feels the same across frame rates.
 const target=brake?.32:1,decay=Math.exp(-6*dt);
 const elapsed=target*dt+(pace-target)*(1-decay)/6;
 pace=target+(pace-target)*decay;
 time=Math.min(1,time+elapsed/5.6);
 const v=6-15.98*smooth(time,0,1);place(v);illuminate(v,dt);p.copy(sled.position).add(root.position);p.y+=1.14;
 if(time===1){riding=false;finished=true;stamp();toast('Across the finish line! Press E to return uphill.')}
 return [sled.rotation.y,sled.rotation.x-.21]}
 };
}
