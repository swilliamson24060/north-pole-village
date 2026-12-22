import * as T from './vendor/three.module.js';

// Both versioned and unversioned room modules use the same seeded artwork.
export const fabricMaps=new Map();
let frost;
export function frostGlass(){
 if(frost)return frost.clone();
 const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');let seed=412;const r=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 const sky=g.createLinearGradient(0,0,0,512);sky.addColorStop(0,'#586f84');sky.addColorStop(.6,'#a0b2bd');sky.addColorStop(1,'#b8c4c9');g.fillStyle=sky;g.fillRect(0,0,512,512);
 for(let i=0;i<14000;i++){g.fillStyle=`rgba(232,243,246,${r()*.12})`;const x=r()*512,y=r()*512,s=1+r()*3;g.fillRect(x,y,s,s)}
 function frond(x,y,a,len,depth){if(depth<1)return;const ex=x+Math.cos(a)*len,ey=y+Math.sin(a)*len;g.strokeStyle=`rgba(226,240,244,${.13+depth*.045})`;g.lineWidth=.4+depth*.18;g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.stroke();for(let j=1;j<5;j++){const t=j/5;for(const side of [-1,1])frond(x+(ex-x)*t,y+(ey-y)*t,a+side*.6,len*(1-t)*.42,depth-1)}}
 for(let i=0;i<30;i++){const side=i%4,a=side===0?0:side===1?Math.PI:side===2?-Math.PI/2:Math.PI/2;frond(side===0?0:side===1?512:r()*512,side===2?512:side===3?0:r()*512,a+(r()-.5)*.5,40+r()*110,3)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;frost=t;return frost.clone();
}
