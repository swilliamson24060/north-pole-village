import {sealed} from './interior-zones.js';
import {Box3,Sphere} from './vendor/three.module.js';

const sectors=96;
function sector(x,z){
 return Math.floor((Math.atan2(z,x)+Math.PI)*sectors/(2*Math.PI))%sectors;
}

// Project the *whole* enclosing sphere's box. A single solid wall must
// contain it, with room to spare on every edge and around every opening.
function behind(w,c,r,eye){
 const depth=w.sign*(w.side?c.x-eye.x:c.z-eye.z);
 if(depth-r<=w.distance+.04)return false;
 const a=w.distance/(depth-r),b=w.distance/(depth+r);
 const u=w.side?c.z-eye.z:c.x-eye.x,v=c.y-eye.y;
 const left=w.u+(u-r)*(u<r?a:b),right=w.u+(u+r)*(u>-r?a:b);
 if(left<=w.lo+.05||right>=w.hi-.05)return false;
 const bottom=eye.y+(v-r)*(v<r?a:b),top=eye.y+(v+r)*(v>-r?a:b);
 if(bottom<=w.bottom+.05||top>=w.top-.05)return false;
 for(const [l,h,y,t] of w.holes)
  if(right>=l-.05&&left<=h+.05&&top>=y-.05&&bottom<=t+.05)return false;
 return true;
}

// Three shops extrude their side walls toward +X (local U points
// toward -Z). The newer rooms extrude toward -X (U points toward +Z).
function wallPlane(w){
 const side=w.axis==='x',flip=side&&!w.alongZ;
 return {side,source:w,lo:flip?-w.end:w.start,hi:flip?-w.start:w.end,
  holes:w.holes.map(([a,b,l,h])=>flip?[-b,-a,l,h]:[a,b,l,h]),box:new Box3()};
}

export function districtVisibility(sites,places){
 const districts=new Map(),bins=Array.from({length:sectors},()=>[]);
 const sphere=new Sphere(),opening=new Box3(),batchBox=new Box3();
 let eye;
 for(const site of sites){
  const root=site.root;
  if(!root)continue;
  const place=places.find(p=>p.x===site.x&&p.z===site.z);
  if(!place)continue;
  const groups=[];
  root.traverse(o=>{if(o.staticExtent)groups.push({node:o,box:new Box3()})});
  const walls=(root.userData.solidWalls||[]).map(wallPlane);
  if(!groups.length&&!walls.length)continue;
  if(!districts.has(place.gi))districts.set(place.gi,{box:new Box3(),lots:[]});
  districts.get(place.gi).lots.push({root,groups,walls});
 }
 function index(w,e,frustum){
  const s=w.source,base=w.side?e[14]:e[12];
  const plane=(w.side?e[12]:e[14])+s.fixed;
  const offset=plane-(w.side?eye.x:eye.z);
  if(Math.abs(offset)<.6)return;
  w.distance=Math.abs(offset);w.sign=Math.sign(offset);
  w.u=(w.side?eye.z:eye.x)-base;
  w.bottom=e[13]+s.low;w.top=e[13]+s.high;
  const l=base+w.lo,h=base+w.hi;
  w.box.min.set(w.side?plane:l,w.bottom,w.side?l:plane);
  w.box.max.set(w.side?plane:h,w.top,w.side?h:plane);
  if(!frustum.intersectsBox(w.box))return;
  w.indexed=true;
  // Every hidden center must point between the two ends of the wall.
  let a=sector(w.box.min.x-eye.x,w.box.min.z-eye.z);
  let b=sector(w.box.max.x-eye.x,w.box.max.z-eye.z);
  if((b-a+sectors)%sectors>sectors/2)[a,b]=[b,a];
  const span=(b-a+sectors)%sectors;
  for(let i=0;i<=span;i++)bins[(a+i)%sectors].push(w);
 }
 function prepare(camera,frustum){
  eye=camera.position;
  for(const bin of bins)bin.length=0;
  for(const {box,lots} of districts.values()){
   box.makeEmpty();
   for(const {groups} of lots)for(const g of groups){
    g.box.copy(g.node.staticExtent).applyMatrix4(g.node.matrixWorld);
    box.union(g.box);
   }
   const inView=box.isEmpty()||frustum.intersectsBox(box);
   for(const {root,groups,walls} of lots){
    for(const {node,box:extent} of groups){
      node.outsideDistrictView=!inView||!frustum.intersectsBox(extent);
      if(node.interiorZone)for(const mesh of node.children)mesh.outsideDistrictView=false;
     }
    if(!inView||!walls.length||!root.visible||camera.near>.25)continue;
    const e=root.matrixWorld.elements;
    if(e[0]!==1||e[5]!==1||e[10]!==1||e[1]||e[2]||e[4]||e[6]||e[8]||e[9])continue;
    for(const w of walls){w.indexed=false;index(w,e,frustum)}
    for(const {node} of groups){
     if(!node.interiorZone||node.outsideDistrictView)continue;
     // Only the main view reads these flags. Shadows keep the full room.
     node.outsideDistrictView=sealed(node.staticExtent,walls,e,eye,frustum,opening);
     if(node.outsideDistrictView)continue;
     for(const mesh of node.children){
      const bounds=mesh.geometry.boundingBox;
      if(!bounds)continue;
      mesh.outsideDistrictView=!frustum.intersectsBox(batchBox.copy(bounds).applyMatrix4(mesh.matrixWorld))||
       sealed(bounds,walls,e,eye,frustum,opening);
     }
    }
   }
  }
 }
 function hidden(o,worldBound){
  if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||o.isBatchedMesh||o.morphTargetInfluences||
     Array.isArray(o.material)||o.material.isShaderMaterial||o.material.displacementMap||
     !o.material.depthTest||o.material.stencilWrite||o.material.wireframe)return false;
  const bounds=o.boundingSphere||o.geometry.boundingSphere;
  if(!bounds)return false;
  const world=worldBound||sphere.copy(bounds).applyMatrix4(o.matrixWorld);
  const c=world.center,bin=bins[sector(c.x-eye.x,c.z-eye.z)];
  for(const w of bin)if(behind(w,c,world.radius+.04,eye))return true;
  return false;
 }
 return {prepare,hidden,districts};
}
