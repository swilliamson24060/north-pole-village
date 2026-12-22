import * as T from './vendor/three.module.js';
import {canvasArt} from './lodge-art.js?v=town-1';

function star(q,x,y,r,color){
 q.beginPath();
 for(let i=0;i<16;i++){
  const a=i*Math.PI/8,d=i%2?r*.26:i%4?r*.66:r;
  q.lineTo(x+d*Math.sin(a),y-d*Math.cos(a));
 }
 q.closePath();q.fillStyle=color;q.fill();
}

// A print of the lantern hour, with a little clock tower at the end of the street.
export function winterPrint(q){
 const gold='#f4d293',snow='#ffefd4';
 const rect=(x,y,w,h,c)=>{q.fillStyle=c;q.fillRect(x,y,w,h)};
 const hill=(x,y,w,h,c)=>{q.beginPath();q.ellipse(x,y,w,h,0,0,7);q.fillStyle=c;q.fill()};
 const tri=(x,y,w,h,c)=>{q.beginPath();q.moveTo(x,y);q.lineTo(x-w,y+h);q.lineTo(x+w,y+h);q.fillStyle=c;q.fill()};
 rect(0,0,1024,900,'#152d42');
 for(let y=0;y<610;y++)rect(0,y,1024,1,'rgb('+[22+y*.11,45+y*.13,66+y*.12].map(Math.round).join(',')+')');
 for(let i=0;i<180;i++)hill((i*379)%1024,148+i*i%357,1+i%2,1+i%2,snow);
 hill(721,301,84,84,gold);
 for(let i=0;i<12;i++)star(q,55+i*83,182+i*i%5*27,7+i%3*4,snow);
 for(let i=0;i<8;i++)tri(i*157,342+(i%3)*40,235,244,'#466174');
 hill(512,682,900,213,'#aac4cf');
 function fir(x,y,h){
  for(let j=0;j<4;j++){
   const top=y-h+j*h*.18;
   tri(x,top,h*(.105+j*.039),h*.46,'#15383c');
   tri(x,top,h*(.073+j*.022),h*.29,'#d6e4dd');
  }
 }
 for(let i=0;i<42;i++)fir(i*26,530+i%4*9,78+i*i%100);
 function house(x,y,w,c){
  rect(x-w/2,y-w*.68,w,w*.68,c);
  tri(x,y-w*1.18,w*.58,w*.53,c);tri(x,y-w*1.23,w*.6,w*.49,snow);
  rect(x-w*.09,y-w*.41,w*.18,w*.41,'#322830');
  for(const k of [-.31,.31])for(const j of [0,1])rect(x+w*k+j*w*.077-w*.07,y-w*.46,w*.054,w*.21,'#ffca64');
 }
 house(512,571,187,'#8c473b');
 rect(469,335,86,153,'#d2995e');tri(512,242,54,97,'#182e37');star(q,512,235,24,gold);
 hill(512,381,34,34,'#432e2a');hill(512,381,29,29,snow);
 rect(510,356,5,27,'#433433');rect(512,379,19,5,'#433433');
 for(const side of [-1,1]){
  for(let i=0;i<3;i++)house(512+side*(161+i*133),584+i*38,116+i*22,['#425258','#ad5339','#634342'][i]);
  hill(512+side*395,701,376,79,snow);fir(512+side*423,714,365);fir(512+side*330,722,215);
 }
 for(let i=0;i<9;i++)hill(505+Math.sin(i*.72)*29+(i%2?10:-10),581+i*16,4+i*.6,3+i*.45,'#7796aa');
 rect(0,737,1024,163,'#152d42');q.textAlign='center';q.fillStyle=snow;q.font='bold 45px Georgia';q.fillText('A VILLAGE OF SMALL KINDNESSES',512,105);
 q.font='italic 33px Georgia';q.fillText('Built for winter evenings, shared with friends',512,811);
 q.strokeStyle=gold;q.lineWidth=5;q.strokeRect(18,18,988,864);q.lineWidth=2;q.strokeRect(29,29,966,842);
}
export function townFabrics(c,cloth){
 const {mesh,box,M}=c;
 const weave=canvasArt(512,512,q=>{
  q.fillStyle='#234254';q.fillRect(0,0,512,512);
  for(let i=0;i<512;i+=64)for(let j=0;j<512;j+=64)star(q,i+32,j+32,19,'#e8c58b');
  for(let i=0;i<512;i+=3){q.fillStyle='#ffe9aa22';q.fillRect(0,i,512,1);q.fillStyle='#110d191e';q.fillRect(i,0,1,512)}
 });
 const brocade=new T.MeshStandardMaterial({map:weave.texture,normalMap:cloth.normalMap,roughness:.92});
 const geo=new T.SphereGeometry(1,32,20),p=geo.attributes.position;
 const soft=x=>Math.sign(x)*Math.abs(x)**.54;
 for(let i=0;i<p.count;i++){
  const x=soft(p.getX(i)),y=soft(p.getY(i)),z=soft(p.getZ(i));
  p.setXYZ(i,.292*x,.275*y,z*(.14-.04*Math.exp(-13*(x*x+y*y))));
 }
 geo.computeVertexNormals();
 return g=>{
  for(const side of [-1,1]){
   box(.18,.07,.94,M.walnut,side*1.28,1.29,0,g,.03);
   const pillow=new T.Group();g.add(pillow);pillow.position.set(side*.87,1.11,-.088);pillow.rotation.set(-.19,-side*.085,side*.09);
   mesh(geo,brocade,0,0,0,pillow);mesh(new T.SphereGeometry(.018,10,8),M.gold,0,0,.105,pillow);
  }
 };
}
