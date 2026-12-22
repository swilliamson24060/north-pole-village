import * as T from './vendor/three.module.js';

export const lightsByWax={
 honey:{name:'The guiding star',color:0xffd683,notes:[523,659,784,1047]},
 cranberry:{name:'The holly wreath',color:0xffaf97,notes:[659,784,880,784,1047]},
 evergreen:{name:'The woodland fir',color:0xa6f4da,notes:[392,523,587,784,659]}
};

// Trace each drawing in stroke order. Coordinates are relative to the window centre.
export function drawing(wax){
 const lines=[],stars=[];
 const polar=(a,r,x=0,y=0)=>[x+r*Math.cos(a),y+r*Math.sin(a)];
 function path(points){
  for(let i=1;i<points.length;i++){
   const [x,y]=points[i-1],[u,v]=points[i],n=Math.ceil(Math.hypot(u-x,v-y)*90);
   for(let j=0;j<n;j++)lines.push(x+(u-x)*j/n,y+(v-y)*j/n,0,x+(u-x)*(j+1)/n,y+(v-y)*(j+1)/n,0);
  }
 }
 function star(x,y,r){
  path(Array.from({length:11},(_,i)=>polar(Math.PI/2+i*Math.PI/5,r*(i%2?.44:1),x,y)));
  stars.push([x,y]);
 }
 if(wax==='honey'){
  star(0,0,.45);star(0,0,.32);
  for(let i=0;i<10;i++){
   const a=Math.PI/2+i*Math.PI/5;
   path([polar(a,.04),polar(a,i%2?.198:.45)]);
   stars.push(polar(a,i%2?.32:.45));
  }
 }else if(wax==='cranberry'){
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6;
   path(Array.from({length:9},(_,j)=>polar(a+j*Math.PI/48,.32)));
   for(const side of [-1,1]){
    const leaf=[[0,0],[.03,.04],[.07,.04],[.08,.08],[.14,.11],[.12,.05],[.09,.02],[.09,-.01],[0,0]];
    path(leaf.map(([u,v])=>polar(a+u*2.65,.32+side*v)));
   }
   if(i%2===0)for(const [u,v] of [[0,0],[.044,.032],[-.05,.032]])stars.push(polar(a+u,.31+v));
  }
  star(0,0,.14);
 }else{
  path([[-.05,-.31],[-.05,-.44],[.05,-.44],[.05,-.31]]);
  for(const s of [-1,1])path([[0,.31],[s*.2,.06],[s*.11,.08],[s*.29,-.12],[s*.17,-.1],[s*.38,-.31],[0,-.31]]);
  for(let i=0;i<3;i++){
   const w=.115+i*.071,y=.13-i*.172;
   const arc=Array.from({length:17},(_,j)=>[w*(j/8-1),y-.058*Math.sin(j*Math.PI/16)]);
   path(arc);stars.push(...arc.filter((_,j)=>j%4===0));
  }
  star(0,.365,.09);
 }
 return {lines,stars};
}

export function windowLights(root){
 const group=new T.Group();group.position.set(2.1,2.4,5.4);root.add(group);
 const line=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({transparent:true,depthWrite:false}));
 const spark=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:0xfff3c9,transparent:true,depthWrite:false}));
 group.add(line,spark);group.visible=false;
 function set(mesh,vertices){
  mesh.geometry.dispose();mesh.geometry=new T.BufferGeometry();
  mesh.geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 }
 return {start(wax){
  const {lines,stars}=drawing(wax);
  line.material.color.setHex(lightsByWax[wax].color);set(line,lines);
  const rays=[];
  for(const [x,y] of stars){
   const r=wax==='cranberry'?.012:.026;
   rays.push(x-r,y,0,x+r,y,0,x,y-r*1.5,0,x,y+r*1.5,0);
  }
  set(spark,rays);group.name=lightsByWax[wax].name;
 },update(t,reduced){
  const a=T.MathUtils.smoothstep(t,2,3)*(1-T.MathUtils.smoothstep(t,7,9));
  group.visible=a>0;
  const q=reduced?1:T.MathUtils.smoothstep(t,2,5);
  line.geometry.setDrawRange(0,2*Math.floor(q*line.geometry.attributes.position.count/2));
  line.material.opacity=a;spark.material.opacity=a*(reduced?1:T.MathUtils.smoothstep(t,4,5));
 }};
}
