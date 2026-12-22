import * as T from './vendor/three.module.js';
import {canvasArt} from './lodge-art.js?v=town-1';

export function choirTrim(c){
 const {M,mesh,box,combine,tube}=c;
 const enamel=['#a22936','#246d64','#d09539','#355477','#70324a','#498047'].map(color=>new T.MeshStandardMaterial({color,roughness:.68}));
 M.breast.color.set('#d56739');
 M.bird.color.set('#b68a60');
 const ball=new T.SphereGeometry(1,14,10);
 function oval(g,m,x,y,z,w,h,d){
  const o=mesh(ball,m,x,y,z,g);o.scale.set(w,h,d);return o;
 }
 function dress(g,i){
  const scarf=enamel[i],side=i%2?1:-1;
  for(const sign of [-1,1]){
   oval(g,M.black,sign*.043,.26,.064,.010,.011,.009);
   oval(g,M.ivory,sign*.043-.002,.263,.072,.003,.003,.002);
   oval(g,M.breast,sign*.031,.237,.071,.022,.017,.009);
   for(let k=0;k<3;k++)oval(g,M.ivory,sign*(.021+k*.012),.121-k*.01,.094-k*.004,.003,.007,.002).rotation.z=sign*.42;
  }
  const bill=mesh(new T.ConeGeometry(.014,.036,8),M.gold,0,.242,.096,g);bill.rotation.x=Math.PI/2;
  const band=mesh(new T.TorusGeometry(.068,.014,8,28),scarf,0,.199,.017,g);
  band.rotation.x=Math.PI/2;band.scale.y=1.08;
  const fringe=new T.Group();fringe.position.set(side*.04,.196,.08);fringe.rotation.z=side*.31;g.add(fringe);
  box(.033,.073,.014,scarf,0,-.033,0,fringe,.005);
  for(const y of [-.049,-.059])box(.032,.004,.002,M.ivory,0,y,.007,fringe);
  for(const dx of [-.011,0,.011])box(.005,.012,.007,scarf,dx,-.073,0,fringe);
  oval(g,M.gold,side*.04,.198,.085,.011,.011,.009);
  combine(g,g.userData.wings);
 }
 function shutter(g,i){
  const metal=M.gold;
  for(const x of [.067,.473])box(.009,.71,.005,metal,x,.43,.038,g);
  for(const y of [.078,.782])box(.41,.009,.005,metal,.27,y,.038,g);
  for(const side of [-1,1]){
   for(const y of [.175,.685])oval(g,metal,.27+side*.098,y,.041,.012,.012,.004);
   tube([[.27,.43+side*.12,.041],[.27,.43+side*.23,.041],[.27+side*.052,.43+side*.255,.041],[.27+side*.06,.43+side*.218,.041]],.006,metal,g);
  }
  const s=new T.Shape();
  for(let j=0;j<16;j++){
   const a=j*Math.PI/8,r=j%2?.045:j%4?.093:.144;
   s[j?'lineTo':'moveTo'](r*Math.sin(a),r*Math.cos(a));
  }
  s.closePath();mesh(new T.ExtrudeGeometry(s,{depth:.006,bevelEnabled:false}),metal,.27,.43,.038,g);
  oval(g,enamel[i],.27,.43,.045,.033,.033,.012);
 }
 function stage(g){
  box(3.99,.075,1,M.walnut,0,2.305,0,g);
  for(const y of [.45,.95,2.244])box(3.76,.018,.014,M.gold,0,y,y>2?.469:.336,g);
  for(const x of [-1.88,1.88]){
   c.lathe([[.053,0],[.067,.047],[.035,.089],[.012,.13]],M.gold,x,2.342,.33,g);
   oval(g,M.velvet,x,2.49,.33,.056,.071,.056);
  }
  for(let j=0;j<7;j++){
   const x=(j-3)*.61;
   oval(g,M.gold,x,2.106,.432,.031,.031,.018);
  }
  for(let i=0;i<6;i++){
   const xx=(i-2.5)*.61;
   for(let k=0;k<9;k++){
    const a=k*Math.PI/8;
    oval(g,M.gold,xx+.22*Math.cos(a),1.84+.224*Math.sin(a),-.355,.012,.012,.009);
   }
  }
 }
 return {dress,shutter,stage};
}

export function decorateScore(q){
 q.fillStyle='#f1e2bc';q.fillRect(0,0,1024,640);
 q.strokeStyle='#9f753d';q.lineWidth=4;q.strokeRect(15,15,994,610);
 q.lineWidth=1;q.strokeRect(23,23,978,594);
 for(const x of [49,975])for(const y of [49,591]){
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4;q.fillStyle=i%2?'#527155':'#264639';
   q.beginPath();q.ellipse(x+15*Math.cos(a),y+15*Math.sin(a),14,5,a,0,7);q.fill();
  }
  q.fillStyle='#992f34';q.beginPath();q.arc(x,y,9,0,7);q.fill();
 }
 for(const x of [155,869]){
  q.strokeStyle='#af8547';q.lineWidth=3;q.beginPath();q.moveTo(x-85,127);q.lineTo(x+85,127);q.stroke();
 }
}

export function floorRose(c){
 const art=canvasArt(1024,1024,q=>{
  q.fillStyle='#682d34';q.fillRect(0,0,1024,1024);
  for(const r of [505,488,410,395,166,148]){
   q.strokeStyle='#dab578';q.lineWidth=r===488?11:4;q.beginPath();q.arc(512,512,r,0,7);q.stroke();
  }
  for(let j=0;j<32;j++){
   const a=j*Math.PI/16,x=512+450*Math.sin(a),y=512+450*Math.cos(a);
   q.fillStyle='#f0d498';q.beginPath();q.ellipse(x,y,10,22,-a,0,7);q.fill();
  }
  for(let j=0;j<16;j++){
   const a=j*Math.PI/8;
   for(const side of [-1,1]){
    q.fillStyle=side===1?'#c09256':'#e0bc7a';q.beginPath();q.moveTo(512+178*Math.sin(a),512+178*Math.cos(a));
    q.lineTo(512+260*Math.sin(a+side*.14),512+260*Math.cos(a+side*.14));
    q.lineTo(512+381*Math.sin(a),512+381*Math.cos(a));q.fill();
   }
  }
  q.fillStyle='#f4dcab';q.font='bold 200px Georgia';q.textAlign='center';q.fillText('♫',512,575);
  for(let j=0;j<1024;j+=3){q.fillStyle='#2b171623';q.fillRect(j,0,1,1024);q.fillStyle='#ffeda81c';q.fillRect(0,j,1024,1)}
 });
 const mat=new T.MeshStandardMaterial({map:art.texture,roughness:.98});
 c.mesh(new T.CircleGeometry(1.49,96),mat,0,.279,.10).rotation.x=-Math.PI/2;
}
