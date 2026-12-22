import * as T from './vendor/three.module.js';

// Use the flag posts as supports, keeping the entire lane clear.
export function winterGates(root,c,height,lane){
 const {M,tube,box,mesh}=c;
 const gates=[];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 for(const i of [1,3,5]){
  const v=7-i*2.7,x=lane(v),y=height(x,v);
  const glass=new T.MeshStandardMaterial({color:'#fff3cd',emissive:'#ffcb72',emissiveIntensity:.22,roughness:.29});
  gates.push({v,glass});
  for(const side of [-1,1]){
   const u=x+side*1.94;
   box(.115,1.21,.115,M.walnut,u,y+1.855,v);
   for(const h of [1.27,2.12,2.45])box(.16,.065,.16,M.gold,u,y+h,v);
   box(.2,.08,.2,M.snow,u,y+2.53,v);
   tube([[u,y+1.95,v],[u-side*.12,y+2.28,v],[u-side*.48,y+2.5,v]],.035,M.gold);
  }
  const crest=u=>y+3.28-.22*u*u;
  for(const [offset,r,mat] of [[0,.075,M.walnut],[.066,.056,M.snow],[-.104,.014,M.gold]]){
   const pts=[];
   for(let n=-12;n<=12;n++){
    const u=n*1.94/12;
    pts.push([x+u,crest(u)+offset,v]);
   }
   tube(pts,r,mat);
  }
  for(let n=-10;n<=10;n++){
   const u=n*.18;
   mesh(new T.SphereGeometry(n%2?.035:.05,8,6),glass,x+u,crest(u)-.153,v);
  }
  // Hand-cut brass pendants with a luminous six-pointed core.
  for(const u of [-1.25,0,1.25]){
   const r=u===0?.262:.155,h=crest(u)-.26-r;
   tube([[x+u,h+r,v],[x+u,crest(u)-.08,v]],.009,M.gold);
   mesh(new T.TorusGeometry(r,.012,6,36),M.gold,x+u,h,v);
   for(let j=0;j<6;j++){
    const a=j*Math.PI/3;
    const point=(l,b=0)=>[x+u+r*(l*Math.sin(a)+b*Math.cos(a)),h+r*(l*Math.cos(a)-b*Math.sin(a)),v];
    tube([point(0),point(1)],.014,glass);
    tube([point(.77,-.21),point(.53),point(.77,.21)],.01,glass);
   }
   mesh(new T.OctahedronGeometry(.052),glass,x+u,h,v);
  }
 }
 // A single point cloud beyond the header keeps the finish visible from the seated camera.
 const count=128,geo=new T.BufferGeometry();
 const points=new T.BufferAttribute(new Float32Array(count*3),3);
 geo.setAttribute('position',points);
 const canvas=document.createElement('canvas');canvas.width=canvas.height=32;
 const q=canvas.getContext('2d'),glow=q.createRadialGradient(16,16,0,16,16,16);
 glow.addColorStop(0,'white');glow.addColorStop(.35,'#ffffffda');glow.addColorStop(1,'#ffffff00');
 q.fillStyle=glow;q.fillRect(0,0,32,32);
 const flakes=new T.Points(geo,new T.PointsMaterial({color:'#fff4d3',map:new T.CanvasTexture(canvas),size:.077,transparent:true,depthWrite:false}));
 flakes.visible=false;flakes.frustumCulled=false;root.add(flakes);
 let age=0;
 return (v,dt)=>{
  if(v===null)age=0;
  for(const {glass,v:gate} of gates){
   const light=v===null?0:T.MathUtils.smoothstep(gate-v,-4.2,-1.45);
   glass.emissiveIntensity=.22+light*1.85;
  }
  if(v!==null&&v<= -9.979&&age<1.95)age+=dt;
  flakes.visible=!reduced.matches&&age>0&&age<1.95;
  if(!flakes.visible)return;
  for(let j=0;j<count;j++){
   const t=Math.max(0,age-(j%9)*.042),side=j%2?1:-1;
   points.setXYZ(j,side*(1.65-t*(.75+1.9*((j*47)%127)/127)),Math.max(.02,.1+t*(4.3+(j*31%73)*.04)-4.5*t*t),-11.95-(j%11)*.22-t*.35);
  }
  points.needsUpdate=true;
  flakes.material.opacity=1-T.MathUtils.smoothstep(age,1,1.95);
 };
}
