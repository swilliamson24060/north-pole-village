import {cottageCards} from './cottage-cards.js';
import * as T from './vendor/three.module.js';
import {cottageLots} from './village-layout.js?v=elves';
import {musicCraft} from './music-props.js';
import {createPostalMetalFinish} from './postal-metal.js';
import {canvasArt} from './lodge-art.js?v=elves';
export function createCottages(scene,x,z,blocks,camera,toast,stamp){
 const root=new T.Group();scene.add(root);
 const c=musicCraft(root,createPostalMetalFinish()),{M,mesh,box,beam,tube,lantern}=c;
 const block=(u,v,w,d)=>blocks.push({x:x+u,z:z+v,w:w/2,d:d/2});
 const homes=['Pinecone House','Starling House','Holly House'],gifts=['a spool of gold thread','a music box','a jar of berry jam'],doors=[],parcels=[],stars=[],lights=[];
 const colors=['#326151','#395a78','#983d38'].map(color=>new T.MeshStandardMaterial({color,roughness:.82}));
 const glow=new T.MeshBasicMaterial({color:'#ffe5a0'});
 function lamp(u,h,v){let l=lantern(root,u,h,v,0,true);l.scale.setScalar(.54);c.combine(l);let light=new T.PointLight('#ffc67b',5,7);light.position.set(u,h+.24,v);root.add(light);lights.push(light)}
 function plaque(g,t,u,h,v,w){let a=canvasArt(768,148,q=>{q.fillStyle='#18383a';q.fillRect(0,0,768,148);q.fillStyle=q.strokeStyle='#f6dca3';q.lineWidth=5;q.strokeRect(7,7,754,134);q.font='bold 74px Georgia';q.textAlign='center';q.fillText(t,384,99,714)});box(w+.06,w*.2+.05,.08,M.walnut,u,h,v,g);mesh(new T.PlaneGeometry(w,w*.193),new T.MeshStandardMaterial({map:a.texture}),u,h,v+.044,g)}
 for(const [i,[u,v]] of cottageLots.entries()){
 const g=new T.Group(),a=[Math.PI/2,0,-Math.PI/2][i],paint=colors[i],H=3.08+i*.13;
 g.position.set(u,0,v);g.rotation.y=a;c.staticRoot.add(g);
 const front=(dx,d)=>[u+dx*Math.cos(a)+d*Math.sin(a),v-dx*Math.sin(a)+d*Math.cos(a)];
 doors.push(front(0,3.53));block(u,v,i===1?4.6:4.2,i===1?4.2:4.6);
 box(4.6,.43,4.2,M.stone,0,.22,0,g);
 for(let j=0;j<14;j++)box(4.53,(H-.39)/14+.008,4.12,paint,0,.39+(j+.5)*(H-.39)/14,0,g);
 const shape=new T.Shape();shape.moveTo(-2.27,0);shape.lineTo(2.27,0);shape.lineTo(0,1.89);shape.closePath();mesh(new T.ExtrudeGeometry(shape,{depth:4.1,bevelEnabled:false}),M.oak,0,H,-2.05,g);
 for(const s of [-1,1]){
 for(const d of [-2.04,2.04])box(.16,H,.16,M.walnut,s*2.22,H/2,d,g);
 for(const [h,m]of [[0,M.roof],[.14,M.snow]])box(3.28,.16,4.69,m,s*1.25,H+.93+h,0,g,.055).rotation.z=-s*.69;
 beam([0,H+2.01,2.35],[s*2.51,H-.05,2.35],.14,.13,M.cream,g);
 for(let j=0;j<10;j++){const t=(j+.5)/10;mesh(new T.SphereGeometry(.044,10,8),glow,s*2.48*t,H+1.87-2.05*t,2.38,g)}
 const win=canvasArt(384,512,q=>{
 const grad=q.createLinearGradient(0,0,0,512);grad.addColorStop(0,'#e18d47');grad.addColorStop(.55,'#ffe6a2');grad.addColorStop(1,'#ab522d');q.fillStyle=grad;q.fillRect(0,0,384,512);
 q.fillStyle='#733c29';q.fillRect(0,425,384,25);
 if(s<0&&i!==1){
 for(let row=0;row<3;row++){
 const y=158+row*126;q.fillStyle='#573627';q.fillRect(12,y,360,12);
 for(let n=0;n<4;n++){
 const px=55+n*72,h=55+((n+row)%3)*12;
 q.fillStyle=['#802f26','#996037','#476153','#823440'][(n+row)%4];
 if(i===2){q.beginPath();q.roundRect(px,y-h,54,h,9);q.fill();q.fillStyle='#ebc184';q.fillRect(px+3,y-h-6,48,10);q.fillRect(px+6,y-h*.67,42,21);q.fillStyle='#ffe0b4';q.fillRect(px+6,y-h+10,3,14)}
 else{q.fillRect(px+5,y-h,43,h);q.fillStyle='#5e341e';q.fillRect(px,y-h,53,8);q.fillRect(px,y-8,53,8);q.fillStyle='#ddb672';for(let j=12;j<h-8;j+=5)q.fillRect(px+5,y-j,43,1)}
 }}}
 else if(s<0){for(let j=0;j<3;j++){q.fillRect(25,148+j*120,334,10);for(let n=0;n<6;n++){let h=40+((n*37+j*13+i*23)%55);q.fillStyle=['#664333','#795044','#88532f'][n%3];q.fillRect(44+n*49,148+j*120-h,39,h)}}}
 else{q.fillStyle='#264c39';for(let j=0;j<4;j++){q.beginPath();q.moveTo(192,60+j*65);q.lineTo(115-j*23,211+j*65);q.lineTo(269+j*23,211+j*65);q.fill()}q.fillStyle='#ffe6a1';for(let k=0;k<19;k++){q.beginPath();q.arc(192+Math.sin(k*4)*k*6,130+k*14,6,0,7);q.fill()}}
 for(let j=0;j<2;j++){q.save();if(j){q.translate(384,0);q.scale(-1,1)}for(let k=0;k<8;k++){q.fillStyle=k%2?['#854932','#345b65','#963d36'][i]:['#683b2a','#284451','#762d2b'][i];q.beginPath();q.moveTo(k*17,0);q.quadraticCurveTo(80,220,k*6,300);q.lineTo(k*12,512);q.lineTo(0,512);q.lineTo(0,0);q.fill()}q.restore()}
 });
 const wx=s*1.42;mesh(new T.PlaneGeometry(1.04,1.32),new T.MeshBasicMaterial({map:win.texture}),wx,1.65,2.085,g);
 for(let j of [-1,0,1]){box(j?.085:.042,1.43,.09,M.cream,wx+j*.55,1.65,2.12,g);box(1.17,j?.09:.045,.10,M.cream,wx,1.65+j*.69,2.12,g)}
 box(1.34,.11,.29,M.oak,wx,.91,2.17,g);box(1.31,.075,.27,M.snow,wx,.988,2.19,g);
 box(.105,2.38,.16,M.cream,s*.641,1.2,2.12,g);
 }
 box(.54,1.9,.59,M.stone,1.37,H+1.35,-.95,g);box(.69,.17,.71,M.walnut,1.37,H+2.3,-.95,g);box(.72,.11,.74,M.snow,1.37,H+2.43,-.95,g);
 for(let j=-3;j<=3;j++)box(.165,2.29,.095,M.walnut,j*.17,1.16,2.11,g);
 box(1.4,.13,.18,M.cream,0,2.35,2.12,g);mesh(new T.SphereGeometry(.068,16,12),M.gold,.44,1.05,2.21,g);
 plaque(g,homes[i],0,2.69,2.16,1.87);
 for(let j=0;j<36;j++){let t=j*Math.PI/18;let leaf=mesh(new T.SphereGeometry(1,9,7),colors[0],.287*Math.cos(t),1.58+.287*Math.sin(t),2.22,g);leaf.scale.set(.058,.111,.05);leaf.rotation.z=t+.51;if(j%3===0)mesh(new T.SphereGeometry(.033,10,8),colors[2],.29*Math.cos(t),1.58+.29*Math.sin(t),2.277,g)}
 const star=new T.Shape();for(let j=0;j<10;j++){const t=j*Math.PI/5,r=j%2?.174:.39;star[j?'lineTo':'moveTo'](r*Math.sin(t),r*Math.cos(t))}star.closePath();
 const starMat=new T.MeshStandardMaterial({color:'#ecb75d',emissive:'#ffc64d',emissiveIntensity:.08});stars.push(starMat);mesh(new T.ExtrudeGeometry(star,{depth:.06,bevelThickness:.02,bevelSize:.015}),starMat,0,H+.62,2.09,g);
 const [lx,lz]=front(-.83,2.54);lamp(lx,2.06,lz);beam([-.83,2.55,2.08],[-.83,2.55,2.54],.043,.043,M.iron,g);
 // A wooden landing keeps the paper and ribbon off the snow.
 const landing=front(1.03,2.58);
 box(.79,.09,.66,M.walnut,1.03,.05,2.58,g);
 for(let n=-2;n<=2;n++)box(.147,.034,.64,M.oak,1.03+n*.153,.109,2.58,g);
 block(...landing,i===1?.79:.66,i===1?.66:.79);
 const parcel=new T.Group();parcel.name=homes[i]+' delivery';root.add(parcel);parcels.push(parcel);
 const wrap=canvasArt(512,512,q=>{
  q.fillStyle=['#275849','#284a71','#932e3a'][i];q.fillRect(0,0,512,512);
  for(let row=0;row<6;row++)for(let col=0;col<6;col++){
   q.save();q.translate((col+.5)*512/6,(row+.5)*512/6);
   q.strokeStyle=q.fillStyle='#f9e4adb0';q.lineWidth=3;
   if(i===0){
    q.fillRect(-2,-21,4,46);
    for(let k=0;k<3;k++){q.beginPath();q.moveTo(-15,k*11-5);q.lineTo(0,k*11-20);q.lineTo(15,k*11-5);q.stroke()}
   }else if(i===1){
    q.rotate(.17);q.fillRect(4,-20,4,34);q.fillRect(4,-20,13,6);
    q.beginPath();q.ellipse(-3,14,11,7,-.4,0,Math.PI*2);q.fill();
   }else{
    for(const side of [-1,1]){q.beginPath();q.ellipse(side*10,-9,14,6,-side*.62,0,Math.PI*2);q.fill()}
    for(const [dx,dy] of [[-7,7],[7,7],[0,18]]){q.beginPath();q.arc(dx,dy,5,0,Math.PI*2);q.fill()}
   }
   q.restore();
  }
 });
 box(.55,.40,.44,new T.MeshStandardMaterial({map:wrap.texture,roughness:.83}),0,.203,0,parcel);
 box(.58,.07,.47,paint,0,.43,0,parcel);
 // Fitted bands follow the lip of the lid instead of passing through the box.
 for(const side of [-1,1]){
  box(.055,.395,.004,M.cream,0,.2,side*.221,parcel);
  box(.004,.395,.055,M.cream,side*.276,.2,0,parcel);
  box(.055,.074,.004,M.cream,0,.431,side*.236,parcel);
  box(.004,.074,.055,M.cream,side*.291,.431,0,parcel);
 }
 box(.055,.004,.47,M.cream,0,.467,0,parcel);
 box(.58,.004,.055,M.cream,0,.471,0,parcel);
 for(const side of [-1,1]){
  const curve=new T.CatmullRomCurve3([[0,.49,0],[.11,.58,.01],[.17,.55,.004],[.14,.50,-.009],[0,.488,0]].map(([u,h,v])=>new T.Vector3(side*u,h,v)));
  const geo=new T.PlaneGeometry(1,1,36,1),p=geo.attributes.position;
  for(let k=0;k<=36;k++){
   const a=curve.getPoint(k/36);
   for(let r=0;r<2;r++)p.setXYZ(k+37*r,a.x,a.y,a.z+(r-.5)*.043);
  }
  geo.computeVertexNormals();const satin=M.cream.clone();satin.side=T.DoubleSide;
  mesh(geo,satin,0,0,0,parcel);
 }
 box(.058,.042,.054,M.cream,0,.496,0,parcel,.012);
 const tag=canvasArt(640,224,q=>{
  q.fillStyle='#ffebc1';q.fillRect(0,0,640,224);q.strokeStyle='#966233';q.lineWidth=6;q.strokeRect(10,10,620,204);
  q.textAlign='center';q.fillStyle='#793238';q.font='italic 50px Georgia';q.fillText('For the '+['tailor','carolers','jam maker'][i],320,78);
  q.fillStyle='#173b38';q.font='bold 68px Georgia';q.fillText(homes[i],320,166,592);
 });
 tube([[0,.469,.22],[0,.42,.244],[.047,.34,.228]],.003,M.gold,parcel);
 mesh(new T.PlaneGeometry(.416,.146),new T.MeshStandardMaterial({map:tag.texture,roughness:.9}),0,.27,.229,parcel).rotation.z=-.06;
 c.combine(parcel);parcel.userData.drop=landing;parcel.userData.yaw=a;

 }
 box(2.65,.12,1,M.oak,-3,.99,6);block(-3,6,2.65,1);
 for(const u of [-4.15,-1.85])for(const w of [5.64,6.36])box(.12,1,.12,M.walnut,u,.5,w);
 plaque(c.staticRoot,'ELF COTTAGES',-3,.81,6.54,2.35);lamp(-4.1,1.05,6);
 c.batch();root.position.set(x,0,z);
 let done=0,carry=false;const key='elf-cottages-parcels-v1';try{let n=Number(localStorage.getItem(key));if(Number.isInteger(n)&&n>=0&&n<=3)done=n}catch{}
 const hands=new T.Scene(),view=new T.PerspectiveCamera(50,camera.aspect,.01,4);
 hands.add(new T.HemisphereLight('#fff2d6','#98756b',2.1));
 const keyLight=new T.DirectionalLight('#ffe3b4',1.8);keyLight.position.set(-2,3,4);hands.add(keyLight);
 const cards=cottageCards(root,homes,colors,()=>{done=0;carry=false;sync()});
 function sync(){
  cards.sync(done);
  parcels.forEach((p,i)=>{
   const [u,v]=p.userData.drop;
   if(carry&&i===done){
    hands.add(p);p.position.set(0,-.425,-1.21);p.rotation.set(.21,-.10,0);
   }else{
    root.add(p);p.scale.setScalar(1);p.rotation.set(0,i<done?p.userData.yaw:0,0);
    p.position.set(...(i<done?[u,.126,v]:[-3.58+i*.74,1.05,6]));
   }
   stars[i].emissiveIntensity=i<done?2.8:.08;
  });
  try{localStorage.setItem(key,String(done))}catch{}
 }
 sync();
 function renderOverlay(renderer){
  if(!carry||!near(camera.position,-3,0,19))return;
  if(view.aspect!==camera.aspect){view.aspect=camera.aspect;view.updateProjectionMatrix()}
  parcels[done].scale.setScalar(Math.min(.66,view.aspect*.92));
  const clear=renderer.autoClear;renderer.autoClear=false;renderer.clearDepth();renderer.render(hands,view);renderer.autoClear=clear;
 }
 const near=(p,u,v,r)=>Math.hypot(p.x-x-u,p.z-z-v)<r,table=p=>near(p,-3,6,2.45),door=p=>doors.findIndex(([u,v])=>near(p,u,v,2.15));
 const hint=()=>done===3?'All three stars are lit':carry?'Bring '+gifts[done]+' to '+homes[done]:'Pick up a parcel at the courtyard table';
 return{root,localDetail:true,x,z,renderOverlay,prompt(p){if(table(p))return done===3?'E · Read three thank-you cards or start another round':carry?hint():'E · Collect '+gifts[done];let i=door(p);if(i>=0)return 'E · '+homes[i]+' · '+hint();if(near(p,-3,0,13))return hint();return null},
 interact(p){if(table(p)){if(done===3){cards.open(done);return {message:'Christmas post from the three cottages'}}carry=true;sync();return{message:hint()+' · '+['West of the table','Across the courtyard to the north','East of the table'][done]}}
 let i=door(p);if(i<0)return null;if(!carry||i!==done)return{message:homes[i]+' · '+hint()};carry=false;done++;sync();if(done===3)stamp();return{message:['The tailor sends thanks. A golden star shines above the wreath.','A thank-you from the carolers! Another star shines.','All three stars are lit. Read your thank-you cards at the parcel table.'][i]}},
 update(p){root.visible=near(p,0,0,120);for(let l of lights)l.visible=near(p,0,0,40)}};
}
