import {Box3,Vector3} from './vendor/three.module.js';
import {DISTRICTS} from './village-layout.js?v=polish2';

// The mist is opaque at 75 m. Allow room for the camera's culling margin,
// then prepare incoming locations another 24 m ahead of that boundary.
export const villageRange=75;
const renderRadius=villageRange+2,prepareRadius=renderRadius+24;
const distance=(box,p)=>Math.hypot(Math.max(0,box.min.x-p.x,p.x-box.max.x),
                                   Math.max(0,box.min.z-p.z,p.z-box.max.z))||0;
export function districtStreaming(sites,places){
 const groups=DISTRICTS.map(([name])=>({name,sites:[],bounds:new Box3()}));
 const entries=new Map(),hidden=new WeakSet(),waiting=new Map();
 const point=new Vector3(),extent=new Box3();
 for(const site of sites){
  if(!site.root)continue;
  // The square and tree share one root, as do the stable and paddock.
  // Resolve against physical lots, including the kitchen by the workshop.
  const lot=places.reduce((best,p)=>Math.hypot(p.x-site.x,p.z-site.z)<
   Math.hypot(best.x-site.x,best.z-site.z)?p:best);
  const group=groups[lot.gi],box=new Box3();
  box.setFromCenterAndSize(point.set(site.x,0,site.z),new Vector3(48,64,48));
  if(Number.isFinite(site.x+site.z))group.bounds.union(box);
  const entry={site,box,group,active:false};
  entries.set(site,entry);group.sites.push(entry);
  // Admit late models and broad grounds without ever shrinking the buffer
  // for moving animals, doors, outdoor activities and shared buildings.
  Promise.resolve(site.ready).then(()=>{
   site.root.updateWorldMatrix(true,true);
   site.root.traverse(o=>{
    if(!o.isMesh||o.isSkinnedMesh||o.morphTargetInfluences)return;
    const source=o.isInstancedMesh?o:o.geometry;
    if(!source.boundingSphere)source.computeBoundingSphere();
    const sphere=source.boundingSphere;
    if(!sphere||!Number.isFinite(sphere.radius))return;
    sphere.getBoundingBox(extent).applyMatrix4(o.matrixWorld);
    // Ignore invalid animation bounds rather than poisoning an entire district.
    if(Number.isFinite(extent.min.x+extent.max.x+extent.min.z+extent.max.z))box.union(extent);
   });
   box.expandByScalar(3);if(Number.isFinite(box.min.x+box.min.z))group.bounds.union(box);
  },()=>{});
 }
 let focus=-1,activeCount=0,mask=0;
 function nearby(site,p){
  const e=entries.get(site);
  return !e||distance(e.box,p)<=prepareRadius;
 }
 function startNearby(p){
  for(const [site,start] of waiting){
   if(!nearby(site,p))continue;
   waiting.delete(site);start();
  }
 }
 function update(camera){
  const p=camera.position;
  camera.hiddenDistrictRoots=hidden;
  let best=Infinity;mask=activeCount=0;
  for(let id=0;id<groups.length;id++){
   const group=groups[id],open=distance(group.bounds,p)<=renderRadius+6;
   for(const entry of group.sites){
    const {site,box}=entry;
    const d=Math.hypot(site.x-p.x,site.z-p.z);
    if(d<best){best=d;focus=id}
    entry.active=d<=renderRadius||(open&&distance(box,p)<=renderRadius+(entry.active?6:0));
    if(entry.active){
     hidden.delete(site.root);mask|=1<<id;activeCount++;
    }else hidden.add(site.root);
   }
  }
  startNearby(p);
 }
 return {groups,nearby,update,
  prepare(p){startNearby(p);this.resources?.prepare(p)},
  defer(site,start){waiting.set(site,start)},
  status(){return [groups[focus]?.name,activeCount,entries.size,mask,waiting.size].join('|')}
 };
}
