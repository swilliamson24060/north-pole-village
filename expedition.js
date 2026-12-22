import {makeTrail,readChart} from './camp-trail.js';
import * as T from './vendor/three.module.js';
import {musicCraft} from './music-props.js';
import {createPostalMetalFinish} from './postal-metal.js';
import {canvasArt} from './lodge-art.js?v=camp';
import {fabricMaterial} from './plush-props.js';
export function createCamp(scene,x,z,blocks,camera,toast,stamp){
 const root=new T.Group();scene.add(root);
 const c=musicCraft(root,createPostalMetalFinish()),{M,mesh,box,beam,tube,lathe,lantern}=c;
 const block=(u,w,a,b)=>blocks.push({x:x+u,z:z+w,w:a/2,d:b/2});
 const cloth=fabricMaterial('#d89c55','canvas'),red=fabricMaterial('#a03936','wool'),green=fabricMaterial('#346153','tartan');
 const lights=[];
 function lamp(u,h,w,power){let l=lantern(root,u,h,w,0,true);l.scale.setScalar(.68);c.combine(l);let light=new T.PointLight('#ffd18a',power,8);light.position.set(u,h+.3,w);root.add(light);lights.push(light)}
 function label(title,u,h,w,width){const art=canvasArt(768,146,q=>{q.fillStyle='#193d42';q.fillRect(0,0,768,146);q.fillStyle=q.strokeStyle='#ffe1ac';q.lineWidth=5;q.strokeRect(7,7,754,132);q.textAlign='center';q.font='bold 73px Georgia';q.fillText(title,384,96,715)});box(width+.05,width*.19+.05,.08,M.walnut,u,h,w);mesh(new T.PlaneGeometry(width,width*.19),new T.MeshStandardMaterial({map:art.texture}),u,h,w+.043)}
 for(const s of [-1,1]){
 const u=s*3.45;
 box(.085,2.23,6,cloth,u,1.13,2);block(u,2,.15,6);
 const slope=box(4.05,.085,6.46,cloth,s*1.8,3.04,2);slope.rotation.z=-s*Math.atan2(1.8,3.6);
 for(const w of [-1,2,5]){
 box(.13,2.3,.13,M.walnut,u,1.15,w);beam([u,2.15,w],[0,3.875,w],.11,.12,M.walnut);
 tube([[s*3.57,2.21,w],[s*1.8,3.11,w],[0,4.01,w]],.023,M.cream);
 }
 for(const w of [-1,5]){box(.72,2.22,.09,cloth,s*3.08,1.12,w);block(s*3.08,w,.8,.15);for(let i=0;i<5;i++)box(.073,2.17,.11,cloth,s*(2.77+i*.13),1.12,w+.04)}
 }
 box(.135,.15,6.5,M.walnut,0,3.92,2);box(5.55,.12,.14,M.walnut,0,2.6,5);label('POLAR EXPEDITION',0,2.66,5.11,3.68);
 for(let s of [-1,1])beam([s*2.67,2.6,5],[s*3.45,2.15,5],.09,.09,M.walnut);
 // Use camp coordinates for both the paper chart and the beacon models.
 const posts=[[-7,-3,'West'],[0,-8,'North'],[7,-3,'East']];
 const route=[[[0,3.6],[-2.12,3.4],[-2.12,-2.2],[-6.1,-3]],
  [[-6.1,-3],[0,-7.1]],[[0,-7.1],[6.1,-3]],
  [[6.1,-3],[2.12,-2.2],[2.12,3.4],[0,3.6]]];
 const map=canvasArt(1200,770,(q,stage=-1)=>{
  const ink='#163f45',gold='#ffbd46',X=u=>600+u*40,Y=w=>470+w*40;
  q.fillStyle='#eddfb9';q.fillRect(0,0,1200,770);
  q.strokeStyle=ink;q.lineWidth=6;q.strokeRect(15,15,1170,740);
  q.lineWidth=2;q.strokeRect(27,27,1146,716);
  q.strokeStyle='#79553a26';
  for(let i=0;i<27;i++){q.beginPath();q.moveTo(80+i*40,115);q.lineTo(80+i*40,660);q.stroke()}
  for(let i=0;i<14;i++){q.beginPath();q.moveTo(80,Y(i-8));q.lineTo(1120,Y(i-8));q.stroke()}
  q.fillStyle=ink;q.textAlign='center';q.font='bold 54px Georgia';q.fillText('THE LANTERN TRAIL',600,89);
  // Compass rose and small stands of spruce.
  q.save();q.translate(160,218);q.font='bold 29px Georgia';
  for(const letter of 'NESW'){
   q.fillStyle=ink;q.fillText(letter,0,-66);
   q.beginPath();q.moveTo(0,-60);q.lineTo(13,0);q.lineTo(-13,0);q.fill();
   q.fillStyle='#ac713b';q.beginPath();q.moveTo(0,-60);q.lineTo(13,0);q.lineTo(0,0);q.fill();q.rotate(Math.PI/2);
  }
  q.restore();
  for(const [cx,cy] of [[160,500],[1000,211],[1020,494],[375,555]]){
   q.fillStyle='#55705b';
   for(let k=-1;k<=1;k++){
    const a=cx+k*33,b=cy+Math.abs(k)*24;
    q.fillRect(a-3,b,6,18);
    for(let r=0;r<3;r++){q.beginPath();q.moveTo(a-19,b-r*15);q.lineTo(a,b-r*15-38);q.lineTo(a+19,b-r*15);q.fill()}
   }
  }
  q.fillStyle='#d3a36766';q.fillRect(X(-3.45),Y(-1),276,240);
  q.fillStyle='#75472e';
  for(const side of [-1,1])q.fillRect(X(side*3.45)-4,Y(-1),8,240);
  q.fillRect(X(-1.5),Y(1.22),120,62);
  q.fillStyle='#fff2d1';q.font='bold 29px Georgia';q.fillText('MAP',600,Y(2)+10);
  route.forEach((points,i)=>{
   q.strokeStyle=i<stage?'#21735b':i===stage?'#ab3225':'#75674e';
   q.lineWidth=i===stage?10:6;q.setLineDash(i<stage?[]:[12,9]);
   q.beginPath();for(const [u,w] of points)q.lineTo(X(u),Y(w));q.stroke();
  });
  q.setLineDash([]);
  posts.forEach(([u,w,name],i)=>{
   q.fillStyle=i<stage?gold:ink;q.strokeStyle=i===stage?'#ab3225':ink;q.lineWidth=5;
   q.beginPath();q.arc(X(u),Y(w),27,0,2*Math.PI);q.fill();q.stroke();
   q.fillStyle=i<stage?ink:'#fff5d6';q.font='bold 36px Georgia';q.fillText(String(i+1),X(u),Y(w)+12);
   q.fillStyle=ink;q.fillText(name.toUpperCase(),X(u),Y(w)+(i===1?109:71));
  });
  q.fillStyle=ink;q.font='bold 30px Georgia';q.fillText('BASE',600,Y(3.6)+32);
  q.font='bold 35px Georgia';q.fillStyle='#893629';
  q.fillText(stage<0?'Start here · Follow the numbered beacons':stage===4?'Trail complete · All three lanterns lit':stage===3?'Return to the map at base camp':'Next stop · '+posts[stage][2]+' beacon',600,718);
 });
 box(3,.13,1.56,M.oak,0,1.01,2);block(0,2,3,1.56);
 for(let u of [-1.32,1.32])for(let w of [1.4,2.6])box(.12,1,.12,M.walnut,u,.5,w);
 mesh(new T.PlaneGeometry(2.22,1.425),new T.MeshStandardMaterial({map:map.texture}),0,1.081,2).rotation.x=-Math.PI/2;
 lamp(-1.3,1.08,2,2.3);lamp(1.3,1.08,2,2.3);
 for(let s of [-1,1]){
 const u=5.7+s*.54; tube([[u,.075,6],[u,.075,3.2],[u,.16,2.76],[u,.43,2.53],[u,.59,2.75],[u,.54,3.2]],.055,M.velvet);
 for(let w of [3.3,4.6,5.7])box(.085,.38,.085,M.iron,u,.25,w);
 }
 block(5.7,4.3,1.48,3.65);
 for(let i=-3;i<=3;i++)box(.18,.08,3,M.oak,5.7+i*.2,.44,4.5);
 for(let w of [3.67,4.8]){box(1.19,.71,1.02,M.walnut,5.7,.835,w);for(let h of [.53,1.17])box(1.24,.09,1.06,M.oak,5.7,h,w);for(let u of [5.31,6.09])box(.065,.77,1.09,M.iron,u,.85,w)}
 for(let i=0;i<3;i++){const w=3.49+i*.44;mesh(new T.CylinderGeometry(.215,.215,1.14,32),i===1?red:green,5.7,1.45,w).rotation.z=Math.PI/2;for(let u of [5.35,6.05])mesh(new T.CylinderGeometry(.224,.224,.069,32),M.walnut,u,1.45,w).rotation.z=Math.PI/2}
 lamp(5.7,.48,5.64,4);
 const bulbs=posts.map(([u,w,name],i)=>{
 block(u,w,.64,.64);lathe([[0,0],[.4,0],[.4,.14],[.16,.26],[.11,1.74],[.33,1.79],[.33,1.86],[0,1.86]],M.walnut,u,0,w);
 for(let h of [.34,.84,1.52])lathe([[.145,0],[.15,.09]],M.gold,u,h,w);
 label((i+1)+'  ·  '+name.toUpperCase(),u,1.24,w+.16,1.19);
 for(const h of [1.875,2.325]){
  mesh(new T.TorusGeometry(.199,.016,8,32),M.gold,u,h,w).rotation.x=Math.PI/2;
 }
 for(const s of [-1,1])tube([[u+s*.19,1.88,w],[u,2.1,w+.195],[u-s*.19,2.32,w]],.009,M.gold);
 lathe([[0,0],[.13,0],[.13,.035],[.075,.07],[0,.09]],M.snow,u,2.655,w);
 const mat=new T.MeshStandardMaterial({color:'#66828c',emissive:'#ffac47',emissiveIntensity:0});
 mesh(new T.CylinderGeometry(.194,.18,.48,12),mat,u,2.1,w);
 for(let a=0;a<4;a++)box(.028,.5,.028,M.iron,u+.193*Math.sin(a*1.571),2.1,w+.193*Math.cos(a*1.571));
 lathe([[0,0],[.3,0],[.31,.05],[.09,.24],[.07,.34],[0,.34]],M.iron,u,2.34,w);
 const l=new T.PointLight('#ffd084',0,9);l.position.set(u,2.08,w);root.add(l);lights.push(l);return{mat,l}
 });
 c.batch();root.position.set(x,0,z);
 let step=-1;const key='polar-trail-v1';try{let n=Number(localStorage.getItem(key)??-1);if(Number.isInteger(n)&&n>=0&&n<=4)step=n}catch{}
 const trail=makeTrail(root,route);
 function sync(){trail(step);map.update(step);bulbs.forEach(({mat,l},i)=>{mat.emissiveIntensity=i<step?3:0;l.intensity=i<step?12:0});try{localStorage.setItem(key,String(step))}catch{}}sync();
 const dist=(p,u,w)=>Math.hypot(p.x-x-u,p.z-z-w),at=p=>posts.findIndex(([u,w])=>dist(p,u,w)<2.25);
 const clue=()=>step===3?'Return to the map in the tent':step===4?'Trail complete · E at the map to replay':step<0?'E at the tent map starts the trail':'Find the '+posts[step][2]+' beacon';
 return{root,localDetail:true,x,z,route,prompt(p){if(dist(p,0,2)<2.45)return step<0?'E · Start the lantern trail':step===4?'E · Replay the lantern trail':'E · Expedition map · '+clue();let i=at(p);if(i>=0)return 'E · '+posts[i][2]+' beacon · '+clue();if(dist(p,0,0)<10)return clue();return null},
 interact(p){
  if(dist(p,0,2)<2.45){
   if(step===3){step=4;stamp()}
   else if(step<0||step===4)step=0;
   sync();readChart(map.texture.image,step);
   return{message:step===4?'The expedition has a safe route home.':clue()};
  }
  const i=at(p);
  if(i<0)return null;
  if(i!==step)return{message:clue()};
  step++;sync();
  return{message:posts[i][2]+' lantern lit · '+clue()};
 },
 update(p){root.visible=dist(p,0,0)<120;for(const l of lights)l.visible=dist(p,0,0)<36}};
}
