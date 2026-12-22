import * as T from './vendor/three.module.js';
import {canvasArt} from './lodge-art.js?v=care-1';

// A woven field with stepped eight-point stars along the selvedge.
export function bayRug(wool){
 const map=canvasArt(1472,928,g=>{
  g.fillStyle='#577268';g.fillRect(0,0,1472,928);
  for(const [inset,width,color] of [[6,12,'#243f3a'],[20,5,'#d6b889'],[53,52,'#883c43'],[84,6,'#d6b889'],[99,4,'#213e3a'],[113,2,'#cea979']]){
   g.lineWidth=width;g.strokeStyle=color;g.strokeRect(inset,inset,1472-2*inset,928-2*inset);
  }
  function motif(x,y){
   const rows=['100010001','010111010','001010100','011111110','111101111','011111110','001010100','010111010','100010001'];
   g.fillStyle='#f6dfb0';
   rows.forEach((r,j)=>{for(let i=0;i<9;i++)if(r[i]==='1')g.fillRect(x+(i-4)*5,y+(j-4)*5,5,5)});
  }
  for(const y of [51,873])for(let i=0;i<=20;i++)motif(51+i*68.3,y);
  for(const x of [51,1417])for(let i=1;i<12;i++)motif(x,51+i*68.5);
  for(let y=0;y<928;y+=3){
   g.fillStyle='#251f1936';g.fillRect(0,y,1472,1);
   g.fillStyle='#ffedcd2b';for(let x=y%2*3;x<1472;x+=6)g.fillRect(x,y+1,3,2);
  }
 }).texture;
 const mat=wool.clone();mat.map=map;mat.color.set('#ffffff');mat.bumpMap=map;mat.bumpScale=.001;
 return mat;
}
export function swatch(ctx,choice){
 ctx.fillStyle=choice.color;ctx.fillRect(65,663,154,62);
 for(let i=0;i<154;i+=31){
  ctx.fillStyle='#102d3066';ctx.fillRect(65+i,663,13,62);
  ctx.fillStyle='#f7e5c9';ctx.fillRect(83+i,663,2,62);
 }
 for(let y=663;y<725;y+=31){
  ctx.fillStyle='#18233166';ctx.fillRect(65,y,154,14);
  ctx.fillStyle='#efc97e';ctx.fillRect(65,y+19,154,2);
 }
 ctx.fillStyle='#6b4133';ctx.textAlign='left';ctx.font='italic 31px Georgia';ctx.fillText(choice.title,245,706);
}
export function glazeBowl(c,bowl){
 const {mesh}=c;
 const map=canvasArt(1024,80,g=>{
  g.fillStyle='#2e5654';g.fillRect(0,0,1024,80);
  g.fillStyle='#e0b76a';for(const y of [5,72])g.fillRect(0,y,1024,3);
  for(let i=0;i<16;i++){
   const x=i*64+32;
   g.strokeStyle='#faedce';g.lineWidth=4;g.beginPath();
   for(let k=0;k<8;k++){
    const a=k*Math.PI/4,r=k%2?15:24;
    g.moveTo(x,40);g.lineTo(x+r*Math.cos(a),40+r*Math.sin(a));
   }
   g.stroke();
  }
 }).texture;
 mesh(new T.CylinderGeometry(.340,.336,.069,64,1,true),new T.MeshStandardMaterial({map,roughness:.26}),0,.155,0,bowl);
}
