import {insideMeadow,eyeBounds,registerView} from './meadow-faces.js?v=levels1';
import * as T from './vendor/three.module.js';

// Alternate only the triangle index. The renderer shares all original vertex
// attributes, materials and bounds. No extra draw call or second texture set.
export function distantMeshes(places,districts,renderer){
 const entries=[],jobs=[],medium=[],seen=new WeakSet();
 let worker,busy=false,disabled=false,dirty=false,completed=0;
 const transform=new T.Matrix4(),packed=new WeakSet();
 function collect(root){
  if(disabled||!root)return;
  root.updateWorldMatrix(true,true);
  root.traverse(o=>{
   if(!o.isMesh||seen.has(o)||o.isSkinnedMesh||o.morphTargetInfluences||o.children.length)return;
   const g=o.geometry,m=o.material,pos=g.attributes.position;
   const size=(g.index?.count??pos?.count)*(o.isInstancedMesh?o.count:1);
   if(!pos||size<7200||Array.isArray(m)||m.transparent||m.alphaTest||
      m.isMeshBasicMaterial||m.isShaderMaterial||m.emissiveIntensity>1||g.drawRange.count!==Infinity||
      pos.itemSize!==3||pos.isInterleavedBufferAttribute||!(pos.array instanceof Float32Array)||
      pos.usage!==T.StaticDrawUsage||Object.keys(g.morphAttributes).length)return;
   if(!g.index&&Object.values(g.attributes).some(a=>a.isInterleavedBufferAttribute||a.usage!==T.StaticDrawUsage||a.count!==pos.count||!(a.array instanceof Float32Array)))return;
   let scale=o.matrixWorld.getMaxScaleOnAxis();
   if(o.isInstancedMesh){
    if(o.count!==o.instanceMatrix.count||!o.userData.staticFarmTrees||o.instanceMatrix.usage!==T.StaticDrawUsage)return;
    let largest=0;
    for(let i=0;i<o.count;i++){o.getMatrixAt(i,transform);largest=Math.max(largest,transform.getMaxScaleOnAxis())}
    scale*=largest;
    // Use the full grove extent, even before the first renderer traversal.
    if(!o.boundingSphere)o.computeBoundingSphere();
   }
   if(!Number.isFinite(scale)||scale<=0)return;
   if(!o.boundingSphere&&!g.boundingSphere)g.computeBoundingSphere();
   const sphere=(o.boundingSphere||g.boundingSphere).clone().applyMatrix4(o.matrixWorld);
   seen.add(o);(size>=36000?jobs:medium).push({o,g,scale,sphere,priority:size*(sphere.center.z<76?2:1)});
   dirty=true;
  });
  pump();
 }
 function stop(){
  worker?.terminate();worker=null;disabled=true;jobs.length=medium.length=0;
 }
 function pump(){
  if(disabled||busy)return;
  if(!jobs.length&&!medium.length){worker?.terminate();worker=null;return}
  // Process large batches first, then medium scenery at the same distance and error limits.
  // Loaded models can join while other surfaces are being prepared.
  // Start with the most expensive draws facing the meadow.
  if(dirty){
   const byCost=(a,b)=>a.priority-b.priority;
   jobs.sort(byCost);medium.sort(byCost);dirty=false;
  }
  let job;
  // A packed result cannot replace an already uploaded non-indexed mesh.
  // Avoid copying its vertex data only to discard the result on return.
  while((job=jobs.pop()??medium.pop())){
   if(job.g.index||!renderer?.hasVillageBuffers?.(job.o))break;
   completed++;
  }
  if(!job){worker?.terminate();worker=null;return}
  const {g}=job;
  try{
   worker??=new Worker(new URL('./distant-mesh-worker.js?v=levels1',import.meta.url),{type:'module'});
   busy=true;
   worker.onerror=stop;
   const eye=eyeBounds(job.o,job.sphere),world=eye&&job.o.matrixWorld.clone();
   worker.onmessage=({data})=>{
    completed++;
    // Reject results if the source changed while the worker was running.
    if(g.index!==index||index?.version!==indexVersion||
       !Object.values(g.attributes).every((a,i)=>a===original[i]&&a.version===versions[i])){
     busy=false;pump();return;
    }
    // An upload can win the race with the worker. Keep live full-detail
    // buffers intact instead of disposing and re-uploading on a camera turn.
    if(data?.full&&!packed.has(g)&&!g.index&&!renderer?.hasVillageBuffers?.(job.o)){
     const {streams,ids}=data.full;
     // Drop any old VAO and buffers before swapping the complete set.
     g.dispose();
     Object.entries(g.attributes).forEach(([name,a],i)=>{
      g.setAttribute(name,new T.BufferAttribute(streams[i],a.itemSize,a.normalized));
     });
     g.setIndex(new T.BufferAttribute(ids,1));
     packed.add(g);
    }
    function indexed(source,indices){
     const view=new T.BufferGeometry();
     view.attributes=source.attributes;
     view.setIndex(new T.BufferAttribute(indices,1));
     view.boundingBox=source.boundingBox;view.boundingSphere=source.boundingSphere;
     return view;
    }
    if(data&&(!data.full||packed.has(g))){
     const far=data.far&&indexed(g,data.far);
     const middle=data.middle&&indexed(g,data.middle);
     if(far)entries.push({...job,far,middle});
     function addView(source,indices){
      if(world&&source&&indices)registerView(job.o,world,source,indexed(source,indices));
     }
     addView(far||g,data.front);
     addView(g,data.originalFront);
     addView(middle,data.middleFront);
    }
    busy=false;pump();
   };
   const index=g.index,indexVersion=index?.version;
   const original=Object.values(g.attributes),versions=original.map(a=>a.version);
   const attributes=g.index?null:Object.values(g.attributes).map(a=>({array:a.array,itemSize:a.itemSize}));
   const intermediate=!!eye&&!!index&&index.count>=12000&&job.sphere.center.z>-50&&
    job.o.material.isMeshStandardMaterial&&!job.o.material.flatShading&&!job.o.material.wireframe&&
    !g.attributes.color&&!g.attributes.tangent;
   // Send only the used portions of typed views. Keep live arrays attached
   // to the renderer and transfer ownership of the snapshot exactly once.
   const position=g.attributes.position;
   const streams=index?[position,index]:original;
   const copies=new Map();
   let stream=0,offset=0;
   function snapshot(){
    if(disabled)return;
    try{
     if(g.index!==index||g.attributes.position!==position||(!index&&renderer?.hasVillageBuffers?.(job.o))){
      completed++;busy=false;pump();return;
     }
     const end=performance.now()+0.65;
     while(stream<streams.length){
      const src=streams[stream].array;
      if(!offset)copies.set(src,new src.constructor(src.length));
      const next=Math.min(src.length,offset+65536);
      copies.get(src).set(src.subarray(offset,next),offset);
      offset=next;
      if(offset===src.length){stream++;offset=0}
      if(stream<streams.length&&performance.now()>=end&&typeof requestAnimationFrame==='function'){
       requestAnimationFrame(snapshot);return;
      }
     }
     if(attributes)for(const a of attributes)a.array=copies.get(a.array);
     worker.postMessage({intermediate,position:copies.get(position.array),
      index:index?copies.get(index.array):undefined,attributes,eye,scale:job.scale},
      Array.from(copies.values(),a=>a.buffer));
    }catch{stop()}
   }
   snapshot();
  }catch{stop()}
 }
 if(typeof Worker==='function'){
  // Let the first frame through and include geometry loaded after construction.
  for(const p of places)if(p.root)Promise.resolve(p.ready).then(()=>{
   if(districts)districts.defer(p,()=>collect(p.root));
   else collect(p.root);
  },()=>{});
 }
 const world=new T.Sphere();
 let lastX=Infinity,lastZ=Infinity,processed=0;
 let wasMeadow=false;
 const update=p=>{
  const inMeadow=insideMeadow(p);
  // Recheck only after a half-unit of travel. Newly prepared batches still
  // get their first distance decision even if the player is standing still.
  const moved=inMeadow!==wasMeadow||(p.x-lastX)**2+(p.z-lastZ)**2>=.25;
  if(moved){wasMeadow=inMeadow;lastX=p.x;lastZ=p.z;processed=0}
  for(;processed<entries.length;processed++){
   const {o,g,far,middle,scale,sphere}=entries[processed];
   if(o.geometry!==g&&o.geometry!==far&&o.geometry!==middle)continue;
   const current=o.geometry===far;
   const bounds=o.isInstancedMesh?sphere:world.copy(g.boundingSphere).applyMatrix4(o.matrixWorld);
   const distance=Math.hypot(bounds.center.x-p.x,bounds.center.z-p.z)-bounds.radius;
   const valid=o.matrixWorld.getMaxScaleOnAxis()<=scale*1.001;
   // Only use the intermediate index on the meadow route. A six mm
   // bound at 53 m projects to about .11 pixels at 1254 px / 65 degrees.
   const useMiddle=middle&&inMeadow&&distance>(o.geometry===middle?53:58);
   o.geometry=!valid?g:distance>(current?80.5:90.5)?far:useMiddle?middle:g;
  }
 };
 update.ready=()=>!busy&&!jobs.length&&!medium.length&&completed>0;
 update.progress=()=>[completed,jobs.length+medium.length,entries.length,disabled].join(',');
 return update;
}
