import * as T from './vendor/three.module.js';
import {canvasArt} from './lodge-art.js?v=sky';

const figures=[
 {name:'Solstice Fir',x:-21,color:'#bcffdf',paths:[
 [[0,-202],[-98,-75],[-45,-82],[-148,34],[-75,27],[-195,139],[-34,124],[-34,190],[34,190],[34,124],[195,139],[75,27],[148,34],[45,-82],[98,-75],[0,-202]],
 [[-95,-75],[0,-38],[72,-57]], [[-132,33],[-37,67],[44,60],[126,30]]]},
 {name:'Arctic Fox',x:21,color:'#ffdbb3',paths:[
 [[-304,-30],[-232,-85],[-248,-174],[-175,-127],[-101,-174],[-122,-80],[-52,-29],[68,-18],[144,56],[202,14],[239,-67],[351,-128],[319,-22],[292,76],[194,131],[94,101],[48,165],[-15,165],[6,121],[-56,88],[-116,103],[-142,166],[-213,166],[-181,118],[-181,28],[-244,14],[-304,-30]],
 [[-122,-80],[-181,28],[-116,103]],[[144,56],[94,101]],[[239,-67],[280,-12],[319,-22]],[[-223,-36]]]}
];

export function winterSky(root,mask,sleigh,stamp){
 const targets=[sleigh,...figures.map(({name,x,color,paths})=>{
  const art=canvasArt(1024,512,q=>{
   q.translate(512,256);q.strokeStyle=color;q.lineWidth=2.8;
   const points=new Map();
   q.globalAlpha=.68;
   for(const path of paths){
    q.beginPath();
    for(const p of path){q.lineTo(...p);points.set(p.join(),p)}
    q.stroke();
   }
   q.globalAlpha=1;q.fillStyle='#fffcdf';q.shadowColor=color;q.shadowBlur=16;
   let n=0;
   for(const [a,b] of points.values()){
    const r=n++%5?5:10;
    q.beginPath();q.arc(a,b,r,0,Math.PI*2);q.fill();
    q.fillRect(a-2*r,b-1,4*r,2);q.fillRect(a-1,b-2*r,2,4*r);
   }
  });
  const mesh=new T.Mesh(sleigh.geometry,new T.MeshBasicMaterial({map:art.texture,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
  mesh.position.set(x,26,-46);mesh.rotation.y=Math.atan2(-x,48);
  mesh.name=name;root.add(mesh);return mesh;
 })];
 const key='north-pole-winter-sky-v1';
 let bits=0;
 try{bits=Number(localStorage.getItem(key))&7}catch{}
 const levels=targets.map((star,i)=>Number(Boolean(bits&(1<<i))));
 const label=document.createElement('div');
 label.style.cssText='position:absolute;bottom:12%;left:50%;transform:translateX(-50%);width:max-content;max-width:86%;text-align:center;border:1px solid #c9a365;border-radius:18px;background:#081727ee;color:#ffebbc;padding:7px 16px;font:17px Georgia,serif';
 mask.append(label);
 let last='',hold=0;
 return (dt,scoped,p,yaw,pitch,fade,reduced)=>{
  if(scoped){
   const angles=targets.map(star=>{
   const dx=root.position.x+star.position.x-p.x,dz=p.z-root.position.z-star.position.z;
   const a=-Math.atan2(dx,dz)-yaw;
   return [Math.atan2(Math.sin(a),Math.cos(a)),Math.atan2(star.position.y-p.y,Math.hypot(dx,dz))-pitch];
  });
   const hit=angles.findIndex(([a,b])=>Math.abs(a)<.077&&Math.abs(b)<.08);
   if(hit>=0&&!(bits&(1<<hit))&&(hit===0||(bits&1))){
    bits|=1<<hit;
    if(hit===0)stamp();
    try{localStorage.setItem(key,String(bits))}catch{}
    hold=1.5;
   }
   hold=Math.max(0,hold-dt);
   const count=levels.reduce((sum,_,i)=>sum+((bits>>i)&1),0);
   const next=targets.findIndex((_,i)=>!(bits&(1<<i)));
   let text;
   if(hit>=0&&(bits&(1<<hit))&&(hold>0||next<0))text=targets[hit].name;
   else if(next<0)text='Winter sky complete';
   else{
    const [a,b]=angles[next];
    const direction=Math.abs(a)>.077?(a>0?'Turn left':'Turn right'):(b>0?'Tilt up':'Tilt down');
    text=direction+' to find the '+targets[next].name;
   }
   text+='  ·  '+count+' / 3';
   if(text!==last){label.textContent=text;last=text}
  }
  targets.forEach((star,i)=>{
   if(bits&(1<<i))levels[i]=reduced?1:Math.min(1,levels[i]+dt/1.1);
   star.visible=levels[i]>0&&fade>0;
   star.material.opacity=fade*T.MathUtils.smoothstep(levels[i],0,1);
  });
  return Boolean(bits&1);
 };
}
