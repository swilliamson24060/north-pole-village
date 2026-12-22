import {surfaceTexture} from './surface-source.js';
import * as T from './vendor/three.module.js';
import {candleCraft} from './candle-props.js';

function print(w,h,paint){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 paint(c.getContext('2d'));
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 return new T.MeshStandardMaterial({map,roughness:.81});
}
function stationery(q){
 q.fillStyle='#ffedc6';q.fillRect(0,0,512,320);
 for(let x=0;x<512;x+=20){
  q.fillStyle=x%40?'#993334':'#305954';
  for(const y of [0,312])q.fillRect(x,y,13,8);
 }
 q.fillStyle='#a83037';q.fillRect(405,27,72,81);q.fillStyle='#ffe4aa';q.font='54px Georgia';q.fillText('✶',417,86);
 q.strokeStyle='#413734';q.lineWidth=3;q.beginPath();q.arc(393,80,45,0,7);q.stroke();
 for(let j=0;j<4;j++){q.beginPath();q.moveTo(294,58+j*12);q.bezierCurveTo(322,46+j*12,334,78+j*12,367,58+j*12);q.stroke()}
 q.fillStyle='#533423';q.textAlign='center';q.font='italic 49px Georgia';q.fillText('Santa Claus',256,184);q.font='bold 26px Georgia';q.fillText('N O R T H   P O L E',256,241);
}
function poster(q){
 q.fillStyle='#ffe3ab';q.fillRect(0,0,640,868);
 q.fillStyle='#863531';q.fillRect(18,18,604,832);
 q.fillStyle='#193e46';q.fillRect(34,164,572,549);
 q.fillStyle='#ffe3ab';q.textAlign='center';q.font='bold 72px Georgia';q.fillText('POLAR POST',320,118);
 q.beginPath();q.arc(405,352,127,0,7);q.fill();
 for(let i=0;i<100;i++)q.fillRect(44+(i*97)%548,179+i*i%337,3,3);
 for(let k=0;k<3;k++){
  q.fillStyle=['#668686','#bbcab7','#fff0cb'][k];q.beginPath();q.moveTo(34,535+k*64);
  q.quadraticCurveTo(280,308+k*143,606,550+k*45);q.lineTo(606,713);q.lineTo(34,713);q.fill();
  for(let i=0;i<6;i++){
   const x=[84,137,207,258,521,570][i],y=540+k*72,h=120+(i*47+k*69)%194;
   for(let j=0;j<4;j++){const r=14+j*10;q.beginPath();q.moveTo(x,y-h+j*h*.18);q.lineTo(x-r,y-h+j*h*.18+h*.46);q.lineTo(x+r,y-h+j*h*.18+h*.46);q.fill()}
  }
 }
 q.fillStyle='#173736';q.save();q.translate(379,598);q.rotate(-.21);
 q.fillStyle='#92382b';q.fillRect(-68,-42,136,84);q.fillStyle='#ffebbe';q.fillRect(-63,-37,126,74);
 q.strokeStyle='#92382b';q.lineWidth=4;q.beginPath();q.moveTo(-65,-37);q.lineTo(0,9);q.lineTo(65,-37);q.stroke();
 for(let i=0;i<3;i++)q.fillRect(-120-i*15,-26+17*i,42+i*15,4);
 q.restore();
 q.fillStyle='#ffe3ab';q.font='bold 39px Georgia';q.fillText('BY REINDEER EXPRESS',320,800);
}
export function dressPost(root,brass){
 const {M,mesh,box,batch}=candleCraft(root,{brass});
 const paper=print(512,320,stationery), art=print(640,868,poster);
 const matte=color=>new T.MeshStandardMaterial({color,roughness:.76});
 const kraft=matte('#c9864e'),red=matte('#a3282b'),pine=matte('#235344'),cream=matte('#fff0bd');
 const face=(w,h,m,x,y,z)=>mesh(new T.PlaneGeometry(w,h),m,x,y,z);
 // Behind the stacks, the rear 14 cm of each shelf takes standing mail.
 for(let col=0;col<8;col++)for(let row=0;row<4;row++){
  if(col===7&&row===1)continue;
  const i=col+8*row,x=-1.606+col*.7875,y=1.0275+row*.555;
  if(i%5===2)continue;
  if(i%3===0){
   const w=.43+(i%4)*.055,h=.25+(i%5)*.04,z=-4.013;
   box(w,h,.142,i%2?kraft:pine,x,y+h/2,z);
   box(.024,h+.003,.146,i%2?red:cream,x-.085,y+h/2,z);
   box(w+.004,.017,.146,i%2?red:cream,x,y+h*.59,z);
   face(.14,.087,paper,x+.084,y+h*.33,z+.074).rotation.z=.08;
  }else{
   for(let n=0;n<1+i%3;n++){
    const w=.35+((i+n)%4)*.033,h=w*.65,xx=x+(n-1)*.11,z=-4.059+n*.046;
    const card=box(w,h,.017,n===0?kraft:cream,xx,y+h/2,z);
    card.rotation.x=-.1;
    const label=face(w*.98,h*.98,paper,xx,y+h/2+.001,z+.009);
    label.rotation.x=card.rotation.x;
   }
  }
 }
 // The split cabinet frieze leaves all four route names readable.
 box(6.48,.07,.8,M.walnut,1.15,3.605,-3.8);
 box(6.42,.018,.018,brass,1.15,3.231,-3.409);
 const fir=new T.MeshStandardMaterial({map:surfaceTexture('./models/fireplace/fir-spray.png'),side:T.DoubleSide,alphaTest:.5,color:'#749458'});
 fir.map.colorSpace=T.SRGBColorSpace;
 const light=new T.MeshBasicMaterial({color:'#ffda89'});
 for(let i=0;i<=80;i++){
  const x=-1.98+i*.078,y=3.73-.105*Math.sin(Math.PI*(i%20)/20);
  face(.31,.18,fir,x,y,-3.364+(i%3)*.005).rotation.z=(i%2?.26:-.36);
  if(i%2===0)mesh(new T.SphereGeometry(.021,8,6),light,x,y,-3.295);
  if(i%5===0){
   box(.013,.094,.013,brass,x,y-.046,-3.30);
   mesh(new T.SphereGeometry(.055,12,8),i%10?brass:red,x,y-.112,-3.30);
  }
 }
 for(const [x,z,width,yaw] of [[-4.94,-2.66,1.38,Math.PI/2],[4.94,-.31,1.24,-Math.PI/2]]){
  const frame=box(width+.11,width*1.356+.11,.064,M.walnut,x,2.31,z);frame.rotation.y=yaw;
  face(width,width*1.356,art,x+.034*Math.sign(yaw),2.31,z).rotation.y=yaw;
 }
 box(1.87,.092,.13,M.walnut,-3.4,2.89,-4.25);
 box(1.9,.09,.24,M.walnut,-3.4,1.36,-4.20);
 for(const x of [-4.25,-2.55])box(.10,1.56,.13,M.walnut,x,2.125,-4.25);
 box(.32,.10,2.12,pine,5.09,2.909,-2.3);
 box(2.12,.10,.32,pine,-2.4,2.909,4.43);
 // Ribbed brass collars and an enamel collection star sit above the slot.
 for(const [y,r] of [[1.58,.356],[.30,.346]]){
  mesh(new T.TorusGeometry(r,.009,8,64),brass,-3.75,y,1.7).rotation.x=Math.PI/2;
 }
 const emblem=new T.Shape();
 for(let i=0;i<16;i++){const r=i%2?.019:i%4?.038:.057,a=i*Math.PI/8;emblem[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}
 mesh(new T.ExtrudeGeometry(emblem,{depth:.004,bevelEnabled:false}),M.gold,-3.75,1.497,2.041);
 batch();
}
