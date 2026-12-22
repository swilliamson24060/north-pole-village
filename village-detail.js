import {distantMeshes} from './distant-meshes.js?v=snapshot2';
// Keep authored visibility independent from distance. Only leaf meshes on
// the default layer participate, never whole buildings or animated rigs.
export function detailBudget(places,districts,renderer){
 const updateMeshes=distantMeshes(places.filter(p=>!p.localDetail),districts,renderer);
 const groups=[];
 for(const place of places){
  if(!place.root||place.localDetail)continue;
  const small=[],medium=[];
  place.root.updateWorldMatrix(true,true);
  place.root.traverse(o=>{
   // A split material can be smaller than its original combined batch.
   if(o.parent?.interiorZone||o.parent?.separatedShell||!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||o.children.length||o.layers.mask!==1||o.material?.emissiveIntensity>1||o.material?.isMeshBasicMaterial)return;
   const g=o.geometry;
   if(!g.boundingSphere)g.computeBoundingSphere();
   const r=g.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis();
   if(r>0&&r<.36)small.push(o);
   else if(r>=.36&&r<1.15)medium.push(o);
  });
  for(const [items,range] of [[small,38],[medium,80]])if(items.length)groups.push({place,items,range,hidden:false});
 }
 let x=Infinity,z=Infinity;
 const update=p=>{
  updateMeshes(p);
  if(Math.hypot(x-p.x,z-p.z)<1)return;
  x=p.x;z=p.z;
  for(const g of groups){
   const hide=Math.hypot(x-g.place.x,z-g.place.z)>g.range+(g.hidden?-3:3);
   if(hide===g.hidden)continue;
   g.hidden=hide;
   for(const obj of g.items)if(hide)obj.layers.disable(0);else obj.layers.enable(0);
  }
 };
 update.ready=updateMeshes.ready;
 update.progress=updateMeshes.progress;
 return update;
}
