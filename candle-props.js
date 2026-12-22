import {interiorClassifier} from './interior-zones.js';
import * as T from './vendor/three.module.js';
import {RoundedBoxGeometry} from './vendor/addons/geometries/RoundedBoxGeometry.js';
import {roomBatch} from './room-batches.js';
import {pbr,worldUV} from './materials.js';
export function candleCraft(root,finish){
 const oak=pbr('wood','#c9ae88',2),walnut=pbr('wood','#8b7155',2),stone=pbr('stone','#b8afa0',2);for(const m of [oak,walnut,stone])m.normalScale.set(.08,.08);
 stone.normalScale.set(.03,.03);stone.roughnessMap=null;stone.roughness=.95;stone.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nfloat grain=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));diffuseColor.rgb=vec3(.28,.27,.235)+(grain-.25)*.24;')};stone.customProgramCacheKey=()=> 'candle-muted-stone-1';
 const M={oak,walnut,stone,plaster:new T.MeshStandardMaterial({color:'#bc976d',roughness:.97}),russet:new T.MeshStandardMaterial({color:'#8c5449',roughness:.84}),cream:new T.MeshStandardMaterial({color:'#e7d7ad',roughness:.87}),iron:new T.MeshStandardMaterial({color:'#363d36',metalness:.65,roughness:.53}),copper:new T.MeshStandardMaterial({color:'#b87b50',metalness:.83,roughness:.39,envMap:finish.brass.envMap,envMapIntensity:.55}),gold:finish.brass.clone(),wax:new T.MeshStandardMaterial({color:'#e5c680',roughness:.52}),wick:new T.MeshStandardMaterial({color:'#493e31',roughness:.96}),glass:new T.MeshPhysicalMaterial({color:'#d1d6b8',transparent:true,opacity:.15,roughness:.12,metalness:.04,envMap:finish.brass.envMap,envMapIntensity:.20,depthWrite:false,side:T.DoubleSide}),flame:new T.MeshBasicMaterial({color:'#ffdc8c',transparent:true,opacity:.85,depthWrite:false}),core:new T.MeshBasicMaterial({color:'#fff2c1'}),snow:pbr('snow','#e0e7e6',3),roof:new T.MeshStandardMaterial({color:'#5c6563',roughness:.95})};M.gold.normalScale.set(.10,.10);M.gold.envMapIntensity=.32;M.gold.roughness=.58;
 const staticRoot=new T.Group();root.add(staticRoot);
 function mesh(g,m,x=0,y=0,z=0,parent=staticRoot){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
 function box(w,h,d,m,x,y,z,parent=staticRoot,r=.015){const g=new RoundedBoxGeometry(w,h,d,1,Math.min(r,w/4,h/4,d/4));if(m.map)worldUV(g,2);return mesh(g,m,x,y,z,parent)}
 function tube(points,r,m,parent=staticRoot){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),Math.max(18,points.length*5),r,8,false),m,0,0,0,parent)}
 function lathe(points,m,x,y,z,parent=staticRoot){return mesh(new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),40),m,x,y,z,parent)}
 function beam(a,b,w,d,m,parent=staticRoot){const aa=new T.Vector3(...a),bb=new T.Vector3(...b),o=box(w,aa.distanceTo(bb),d,m,...aa.clone().add(bb).multiplyScalar(.5).toArray(),parent);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),bb.sub(aa).normalize());return o}
 function label(title,sub,w,h,x,y,z,yaw=0,parent=staticRoot){const c=document.createElement('canvas');c.width=1024;c.height=256;const q=c.getContext('2d');q.fillStyle='#533f34';q.fillRect(0,0,1024,256);q.strokeStyle='#d4b578';q.lineWidth=6;q.strokeRect(14,14,996,228);q.fillStyle='#f0deb0';q.textAlign='center';q.font='58px Georgia';q.fillText(title,512,109);q.font='26px Georgia';q.fillText(sub,512,178);const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;const o=mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,roughness:.8}),x,y,z,parent);o.rotation.y=yaw;return o}
 function candle(parent,x,y,z,{height=.43,radius=.035,color=M.wax,lit=false}={}){
  const g=new T.Group();g.position.set(x,y,z);parent.add(g);const upper=height>.30?.58:.92;lathe([[0,0],[radius*.90,0],[radius,.015],[radius*.87,height*.40],[radius*upper,height-.02],[radius*upper*.95,height],[radius*upper*.60,height-.008],[0,height-.018]],color,0,0,0,g);tube([[0,height-.01,0],[.005,height+.02,0],[.004,height+.038,.001]],.003,M.wick,g);
  for(let i=0;i<3;i++){const a=i*2.4,r=radius*(upper+.025);const drip=mesh(new T.SphereGeometry(radius*.18,10,8),color,Math.sin(a)*r,height-.035-i*.023,Math.cos(a)*r,g);drip.scale.y=2.3}
  const fire=new T.Group();fire.position.y=height+.055;g.add(fire);fire.visible=lit;const f=mesh(new T.SphereGeometry(.015,12,10),M.flame,0,0,0,fire);f.scale.set(1,2.5,.75);const core=mesh(new T.SphereGeometry(.009,10,8),M.core,0,-.01,0,fire);core.scale.y=1.8;fire.userData.excludeAO=true;g.userData={fire,height};return g;
 }
 function lantern(parent,x,y,z,type=0,lit=true){const g=new T.Group();g.position.set(x,y,z);parent.add(g);const metal=type===1?M.copper:M.iron;
  lathe([[0,0],[.18,0],[.19,.035],[.16,.06],[.14,.075]],metal,0,0,0,g);
  if(type===0){
   for(const yy of [.075,.55]){const o=mesh(new T.CylinderGeometry(.17,.17,.025,6),metal,0,yy,0,g);o.rotation.y=Math.PI/6}
   for(let i=0;i<6;i++){const a=i*Math.PI/3;box(.018,.49,.018,metal,Math.sin(a)*.16,.31,Math.cos(a)*.16,g)}
   mesh(new T.CylinderGeometry(.153,.153,.46,6,1,true),M.glass,0,.31,0,g).rotation.y=Math.PI/6;lathe([[.18,.54],[.18,.57],[.12,.65],[.08,.67],[.08,.70]],metal,0,0,0,g);
  }else if(type===1){
   lathe([[.11,.07],[.15,.11],[.175,.20],[.17,.40],[.12,.53],[.12,.57]],M.glass,0,0,0,g);lathe([[.12,.55],[.17,.57],[.17,.60],[.105,.66],[.08,.68]],metal,0,0,0,g);for(const side of [-1,1])tube([[side*.14,.10,0],[side*.21,.26,0],[side*.18,.52,0]],.009,metal,g);
  }else{
   // Six real pierced panels, each with a star-shaped window.
   for(let side=0;side<6;side++){const s=new T.Shape();s.moveTo(-.09,.08);s.lineTo(.09,.08);s.lineTo(.09,.53);s.lineTo(-.09,.53);s.closePath();const hole=new T.Path();for(let i=9;i>=0;i--){const a=i*Math.PI/5-Math.PI/2,r=i%2?.029:.068;const xx=Math.cos(a)*r,yy=.32+Math.sin(a)*r;i===9?hole.moveTo(xx,yy):hole.lineTo(xx,yy)}hole.closePath();s.holes.push(hole);const m=mesh(new T.ExtrudeGeometry(s,{depth:.005,bevelEnabled:false}),M.gold,0,0,0,g),a=side*Math.PI/3;m.position.set(Math.sin(a)*.156,0,Math.cos(a)*.156);m.rotation.y=a}
   lathe([[.19,.53],[.19,.56],[.10,.66],[.07,.67]],M.gold,0,0,0,g);
  }
  const handle=tube([[-.08,.67,0],[-.11,.84,0],[0,.91,0],[.11,.84,0],[.08,.67,0]],.009,metal,g);const c=candle(g,0,.08,0,{height:.26,radius:.045,lit});g.userData={candle:c,handle};return g;
 }
 function batch(){root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),batches=new Map(),remove=[],inside=interiorClassifier(root,inv);staticRoot.traverse(o=>{if(!o.isMesh||o.material.transparent)return;for(let p=o;p&&p!==staticRoot;p=p.parent)if(!p.visible)return;const interior=inside(o),key=o.material.uuid+interior;if(!batches.has(key))batches.set(key,{interior,m:o.material,geos:[]});batches.get(key).geos.push(o);remove.push(o)});remove.forEach(o=>o.removeFromParent());
  // Only the baked meshes share this branch. Doors, actors, lights and
  // glass stay in their authored hierarchy and are evaluated independently.
  const shells=new T.Group(),bounds=new T.Box3();
  shells.name='Fixed scenery';
  root.add(shells);
 const room=new T.Group(),contents=new T.Box3();
 room.name='Interior furnishings';room.interiorZone=true;
  for(const{m,geos,interior}of batches.values()){const o=new T.Mesh(roomBatch(geos,inv,true),m);o.castShadow=o.receiveShadow=true;
   o.geometry.computeBoundingBox();

   if(interior){contents.union(o.geometry.boundingBox);room.add(o)}
  else{bounds.union(o.geometry.boundingBox);shells.add(o)}
  }
  if(!contents.isEmpty()){shells.separatedShell=true;room.staticExtent=contents.expandByScalar(.05);root.add(room)}
 if(!bounds.isEmpty())shells.staticExtent=bounds.expandByScalar(.1);
 }
 return{M,staticRoot,mesh,box,tube,lathe,beam,label,candle,lantern,batch};
}
