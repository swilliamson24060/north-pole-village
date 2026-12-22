import * as T from './vendor/three.module.js';
import {mergeGeometries} from './vendor/addons/utils/BufferGeometryUtils.js';

// One static batch per finish keeps the individual branches and bulbs affordable.
export function dressSquare(root,fir){
 const group=new T.Group();root.add(group);
 const brass=new T.MeshStandardMaterial({color:0xd8a857,metalness:.48,roughness:.36,emissive:0x593109,emissiveIntensity:.33});
 const cable=new T.MeshStandardMaterial({color:0x243327,roughness:.9});
 const berry=new T.MeshStandardMaterial({color:0xa5202a,roughness:.29,emissive:0x53050a,emissiveIntensity:.38});
 const bulb=new T.MeshBasicMaterial({color:new T.Color('#ffdc8e').multiplyScalar(3.4)});
 const bins=new Map(),up=new T.Vector3(0,1,0);
 const add=(g,m)=>{if(!bins.has(m))bins.set(m,[]);bins.get(m).push(g)};
 const point=(x,y,z)=>new T.Vector3(x,y,z);
 const bead=(p,r,m)=>add(new T.SphereGeometry(r,10,7).translate(...p.toArray()),m);
 function wire(a,b,r,m){const mid=a.clone().lerp(b,.5);add(new T.CylinderGeometry(r,r,a.distanceTo(b),7).applyQuaternion(new T.Quaternion().setFromUnitVectors(up,b.clone().sub(a).normalize())).translate(...mid.toArray()),m)}
 function spray(p,axis,roll,size){
 const g=new T.PlaneGeometry(.43*size,.76*size);g.rotateZ(roll);g.rotateY(axis);g.translate(...p.toArray());add(g,fir)
 }
 function star(p,r){
 const outline=new T.Shape();for(let j=0;j<10;j++){const a=j*Math.PI/5,d=j%2?r*.46:r;outline[j?'lineTo':'moveTo'](Math.sin(a)*d,Math.cos(a)*d)}outline.closePath();
 const geo=new T.ExtrudeGeometry(outline,{depth:.028,bevelEnabled:true,bevelSegments:2,bevelSize:.012,bevelThickness:.014});
 geo.rotateY(Math.atan2(-p.x,8-p.z));geo.translate(...p.toArray());add(geo,brass);bead(p,.069,bulb)
 }
 function swag(a,b,sag,dense=true){
 const axis=-Math.atan2(b.z-a.z,b.x-a.x);
 const at=t=>a.clone().lerp(b,t).addScaledVector(up,-4*sag*t*(1-t));
 const length=a.distanceTo(b),n=Math.ceil(length/.135);
 const curve=new T.CatmullRomCurve3(Array.from({length:21},(_,i)=>at(i/20)));
 add(new T.TubeGeometry(curve,64,.028,7,false),cable);
 for(let j=0;j<n;j++){
 const t=(j+.5)/n,p=at(t),theta=Math.sin(j*2.41);
 if(dense){spray(p,axis+theta*.55,1.03+.31*theta,.86);spray(p,axis+1.25,-1.1+.3*theta,.72)}
 if(j%5===1){const q=p.clone().addScaledVector(up,-.17);bead(q,.052,bulb)}
 if(j%9===3){const q=p.clone().addScaledVector(up,-.24);wire(p,q,.008,brass);bead(q,.109,j%2?berry:brass)}
 }
 for(const t of [.18,.5,.82]){let p=at(t),q=p.clone().addScaledVector(up,-.62);wire(p,q,.011,brass);star(q,.265)}
 }
 for(const side of [-1,1]){
 swag(point(14*side,3.47,7),point(13*side,3.47,-22),.39);
 for(const [x,z] of [[14*side,7],[13*side,-22]]){
 for(let i=0;i<30;i++){let a=i*Math.PI*2/30,p=point(x+.2*Math.sin(a),3.32+.05*Math.sin(3*a),z+.2*Math.cos(a));spray(p,a,.68,.85);
 if(i%3===0)bead(point(x+.33*Math.sin(a),3.24,z+.33*Math.cos(a)),.062,berry)}
 }
 }
 // Foliage follows the wayfinder cap, clear of its lettering.
 for(let j=0;j<16;j++){
 const p=point(-7.77+j*.103,2.915-.021*Math.abs(j-7.5),8.365);
 spray(p,.25*Math.sin(j),j<8?1.24:-1.24,.43);
 if(j%3===0)bead(p.clone().add(point(0,-.046,.08)),.048,berry)
 }
 for(const [m,parts]of bins){
 const buffers=parts.map(g=>g.index?g.toNonIndexed():g);
 const obj=new T.Mesh(mergeGeometries(buffers),m);obj.receiveShadow=m!==bulb;obj.userData.excludeAO=m===fir||m===bulb;group.add(obj);
 for(const g of new Set([...parts,...buffers]))g.dispose()
 }
 const cv=document.createElement('canvas');cv.width=cv.height=1536;const q=cv.getContext('2d');q.translate(768,768);
 q.fillStyle='#394b50';q.fillRect(-768,-768,1536,1536);
 function ring(r,w,color){q.beginPath();q.arc(0,0,r,0,Math.PI*2);q.lineWidth=w;q.strokeStyle=color;q.stroke()}
 const gold='#d1ab67',cream='#ebd5ab',dark='#243a3e';
 for(let j=0;j<48;j++){q.rotate(Math.PI/24);q.beginPath();q.arc(0,0,741,.004,Math.PI/24-.004);q.arc(0,0,623,Math.PI/24-.004,.004,true);q.closePath();q.fillStyle=['#785244','#6f493d','#855947','#78594a'][j%4];q.fill();q.fillStyle=gold;q.fillRect(-3,558,6,j%3?24:48)}
 for(const r of [751,613,551,153,105])ring(r,9,gold);
 for(let j=0;j<16;j++){
 const r=j%4===0?530:j%2===0?391:285;
 for(const s of [-1,1]){q.beginPath();q.moveTo(0,-r);q.lineTo(s*84,-134);q.lineTo(0,0);q.closePath();q.fillStyle=s===1?dark:j%2?gold:cream;q.fill();q.strokeStyle=gold;q.lineWidth=3;q.stroke()}
 q.rotate(Math.PI/8)
 }
 q.fillStyle=dark;q.beginPath();q.arc(0,0,94,0,7);q.fill();ring(94,7,cream);
 for(let j=0;j<6;j++){q.rotate(Math.PI/3);q.beginPath();q.moveTo(0,0);q.lineTo(0,76);q.moveTo(-19,36);q.lineTo(0,56);q.lineTo(19,36);q.lineWidth=6;q.strokeStyle=cream;q.stroke()}
 q.font='bold 81px Georgia';q.textAlign='center';q.fillStyle=cream;
 for(const d of 'NESW'){q.fillText(d,0,-653);q.rotate(Math.PI/2)}
 let seed=876;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let j=0;j<110000;j++){q.fillStyle=j%2?'#f5eacc26':'#0b132026';q.fillRect(rand()*1536-768,rand()*1536-768,1+rand()*3,1+rand()*3)}
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const rose=new T.Mesh(new T.CircleGeometry(3.16,128),new T.MeshStandardMaterial({map,roughness:.84,bumpMap:map,bumpScale:.008}));rose.rotation.x=-Math.PI/2;rose.position.set(0,.082,8.7);rose.receiveShadow=true;group.add(rose);
 // A soft halo stays centered on the existing gold finial.
 const halo=document.createElement('canvas');halo.width=halo.height=256;
 const h=halo.getContext('2d'),falloff=h.createRadialGradient(128,128,0,128,128,128);
 for(const [t,col] of [[0,'#fff6cb'],[.09,'#ffdb84bf'],[.31,'#ffbc5540'],[1,'#ffc15d00']])falloff.addColorStop(t,col);
 h.fillStyle=falloff;h.fillRect(0,0,256,256);
 const haloMap=new T.CanvasTexture(halo);haloMap.colorSpace=T.SRGBColorSpace;
 const topper=new T.Sprite(new T.SpriteMaterial({map:haloMap,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
 topper.scale.setScalar(3.75);topper.position.set(0,14.04,-15);group.add(topper);
 return (p,strength,amount)=>{topper.material.opacity=amount*(.85+strength*.15);group.visible=Math.hypot(p.x,p.z+7)<95;bulb.color.set('#ffdc8e').multiplyScalar(3.4+strength*3);brass.emissiveIntensity=.33+strength*.8}
}
