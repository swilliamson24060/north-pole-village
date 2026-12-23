// Only release the GPU copy. The original image, sampler, material, geometry,
// animation and activity state remain available for an exact local restore.
const slots=['map','normalMap','roughnessMap','metalnessMap','emissiveMap','alphaMap','bumpMap','aoMap'];
const grace=20000;
export function districtResources(renderer,scene,districts,camera,menu){
 const roots=new Map(),recent=new Map(),released=new Map();
 const pending=new Set(),dirty=new WeakSet();
 for(const group of districts.groups)for(const {site} of group.sites)roots.set(site.root,site);
 let lastUpload=-Infinity;
 let nextScan=performance.now()+grace,scan=null,busy=false,restored=0,freed=0;
 const resident=t=>renderer.properties.get(t).__webglInit===true;
 function eligible(t){
  return t?.isTexture&&t.version>0&&t.image?.width&&t.image?.height&&
   !t.isRenderTargetTexture&&!t.isVideoTexture&&!t.isDataTexture&&!t.isDepthTexture&&
   !t.isCompressedTexture&&!t.isCubeTexture&&!t.isDataArrayTexture&&!t.isData3DTexture;
 }
 // Include hidden meshes and global scenery. A texture used outside a single
 // site is pinned. Three also reference-counts different samplers of a source.
 function* inventory(){
  const owners=new Map(),stack=[[scene,null]];
  while(stack.length){
   const [o,parent]=stack.pop(),site=roots.get(o)??parent;
   for(const child of o.children)stack.push([child,site]);
   if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material]){
    for(const key of slots){
     const t=m?.[key];
     if(!eligible(t))continue;
     const record=owners.get(t);
     if(!record)owners.set(t,{site,materials:new Set([m])});
     else if(record.site!==site)record.site=null;
     else record.materials.add(m);
    }
   }
   yield;
  }
  for(const t of released.keys())if(!owners.has(t)){released.delete(t);pending.delete(t)}
  for(const [t,{site,materials}] of owners){
   if(site&&!recent.has(site)&&!districts.nearby(site,camera.position)&&
      camera.hiddenDistrictRoots?.has(site.root)&&resident(t)&&
      renderer.properties.get(t).__version===t.version){
    const before=renderer.info.memory.textures;
    t.dispose();
    freed+=before-renderer.info.memory.textures;
    for(const m of materials)dirty.add(m);
    released.set(t,site);
   }
   yield;
  }
 }
 function prepare(p){
  const now=performance.now();
  for(const site of roots.values()){
   if(districts.nearby(site,p))recent.set(site,now);
  }
  for(const [t,site] of released){
   if(resident(t)){released.delete(t);pending.delete(t)}
   else if(recent.get(site)===now)pending.add(t);
  }
  if(pending.size)schedule();
 }
 function run(deadline){
  busy=false;
  const idle=deadline.timeRemaining()>=4;
  // Busy districts may never yield a full idle interval. Advance the scan
  // in quarter-millisecond slices there, without forcing large uploads.
  if(!idle&&pending.size&&performance.now()-lastUpload<100){
   if(menu.open)requestAnimationFrame(schedule);
   return;
  }
  // At most one upload per idle slice. Ordinary rendering and travel preview
  // can always win this race without waiting for the queue.
  for(const t of pending){
   pending.delete(t);
   const site=released.get(t);
   if(!site||!recent.has(site))continue;
   if(!resident(t)&&eligible(t)){renderer.initTexture(t);lastUpload=performance.now();restored++}
   released.delete(t);
   if(pending.size)schedule();
   return;
  }
  if(menu.open||!scan)return;
  const stop=performance.now()+(idle?1:.25);
  do{
   if(scan.next().done){scan=null;nextScan=performance.now()+grace;break}
  }while(performance.now()<stop);
 }
 let last=-Infinity;
 function update(now){
  if(now-last>=250){
   last=now;
   prepare(camera.position);
   for(const [site,time] of recent)if(now-time>=grace)recent.delete(site);
   if(!scan&&now>=nextScan&&!menu.open)scan=inventory();
   renderer.domElement.dataset.districtTextures=[renderer.info.memory.textures,freed,restored,released.size].join(',');
  }
  schedule();
 }
 function schedule(){
  if(busy||(!pending.size&&(!scan||menu.open)))return;
  busy=true;
  if(typeof requestIdleCallback==='function')requestIdleCallback(run,{timeout:100});
  else requestAnimationFrame(()=>run({timeRemaining:()=>5}));
 }
 renderer.domElement.addEventListener('webglcontextrestored',()=>{
  released.clear();pending.clear();scan=null;nextScan=performance.now()+grace;
 });
 function needsUpload(m){
  if(!dirty.has(m))return false;
  if(slots.some(k=>released.has(m[k])&&!resident(m[k])))return true;
  dirty.delete(m);
  return false;
 }
 return {update,prepare,needsUpload};
}
