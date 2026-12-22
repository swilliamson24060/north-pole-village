import * as T from './vendor/three.module.js';
import {roomBatch} from './room-batches.js';

const identity=new T.Matrix4(), defaults=T.Object3D.prototype;
// Surface copies can share a draw only with identical sampling and UVs.
function sampler(t){
 if(!t)return '';
 if(!t.matrixAutoUpdate||t.isRenderTargetTexture||t.isVideoTexture||t.isDataTexture)return 'unique'+t.id;
 return [t.source.uuid,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.anisotropy,
  t.format,t.internalFormat,t.type,t.colorSpace,t.flipY,t.generateMipmaps,t.premultiplyAlpha,
  t.repeat.x,t.repeat.y,t.offset.x,t.offset.y,t.center.x,t.center.y,t.rotation].join(',');
}
function signature({object:o,material:m,geometry:g,group,groupOrder,renderOrder}){
 if(group||!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.isBatchedMesh||o.morphTargetInfluences||
    o.onBeforeRender!==defaults.onBeforeRender||o.onAfterRender!==defaults.onAfterRender||
    !['MeshStandardMaterial','MeshBasicMaterial'].includes(m.type)||m.onBeforeCompile!==T.Material.prototype.onBeforeCompile||
    m.transparent||m.wireframe||m.alphaTest||m.alphaHash||m.displacementMap||m.lightMap||m.aoMap||m.envMap||
    m.bumpMap||m.alphaMap||m.polygonOffset||m.clippingPlanes||m.stencilWrite||!m.depthWrite||!m.depthTest||
    !m.colorWrite||m.depthFunc!==T.LessEqualDepth||g.drawRange.start||g.drawRange.count!==Infinity||
    g.attributes.tangent||!g.attributes.normal||g.attributes.position.count>13000||o.matrixWorld.determinant()<=0)return;
 for(let p=o;p;p=p.parent)if(p.userData.excludeAO)return;
 for(const a of [g.attributes.position,g.attributes.normal,g.attributes.uv]){
  if(a&&(!(a.array instanceof Float32Array)||a.normalized||a.isInterleavedBufferAttribute))return;
 }
 if(m.vertexColors&&g.attributes.color?.itemSize!==3)return;
 const maps=[m.map,m.normalMap,m.roughnessMap,m.metalnessMap,m.emissiveMap,m.specularMap];
 if(maps.some(t=>t?.channel))return;
 return [groupOrder,renderOrder,o.receiveShadow,o.layers.mask,m.type,m.side,m.fog,m.flatShading,m.toneMapped,
  m.dithering,m.opacity,m.normalMapType,m.normalMap&&m.normalScale.x,m.normalMap&&m.normalScale.y,
  m.emissiveIntensity,...(m.emissive?.toArray()||[]),...maps.map(sampler)].join('/');
}

// All three vertices of each triangle carry the same original finish.
// Multiply by the normal Three texture channels after selecting that finish.
function finishShader(shader){
 shader.vertexShader='attribute vec2 surfaceFinish; flat varying vec2 vSurfaceFinish;\n'+
  shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vSurfaceFinish = surfaceFinish;');
 shader.fragmentShader='flat varying vec2 vSurfaceFinish;\n'+shader.fragmentShader
  .replace('#include <roughnessmap_fragment>',T.ShaderChunk.roughnessmap_fragment.replace('= roughness;', '= vSurfaceFinish.x;'))
  .replace('#include <metalnessmap_fragment>',T.ShaderChunk.metalnessmap_fragment.replace('= metalness;', '= vSurfaceFinish.y;'));
}

function build(parts){
 const g=roomBatch(parts.map(p=>({geometry:p.surface||p.geometry,matrixWorld:p.matrixWorld})),identity,true),colors=new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3);
 const first=parts[0],mixed=first.material.isMeshStandardMaterial&&
  parts.some(p=>p.roughness!==first.roughness||p.metalness!==first.metalness);
 const finishes=mixed?new T.BufferAttribute(new Float32Array(colors.count*2),2):null;
 let vertex=0,index=0;
 for(const p of parts){
  const a=p.geometry.attributes,c=p.material.vertexColors&&a.color,{r,g,b}=p.color;
  for(let i=0;i<a.position.count;i++){
   if(finishes)finishes.setXY(vertex,p.roughness,p.metalness);
   if(c)colors.setXYZ(vertex++,r*c.getX(i),g*c.getY(i),b*c.getZ(i));
   else colors.setXYZ(vertex++,r,g,b);
  }
  p.start=index;
  index+=(p.surface||p.geometry).index?.count??a.position.count;
  p.end=index;
 }
 g.setAttribute('color',colors);
 const m=parts[0].material.clone();
 if(mixed){
  g.setAttribute('surfaceFinish',finishes);
  m.onBeforeCompile=finishShader;
  m.customProgramCacheKey=()=>'village-finish-1';
 }
 m.color.set(0xffffff);m.vertexColors=true;
 const mesh=new T.Mesh(g,m);
 mesh.receiveShadow=parts[0].object.receiveShadow;
 mesh.layers.mask=parts[0].object.layers.mask;
 const batch={parts,mesh,indices:g.index.array.slice()};
 for(const p of parts)p.batch=batch;
 return batch;
}
function unchanged(p,item){
 const {object:o,geometry:g,material:m}=item;
 return p.object.geometry===g&&p.object.material===m&&p.geometry===g&&p.material===m&&m.version===p.version&&m.color.equals(p.color)&&
  m.roughness===p.roughness&&m.metalness===p.metalness&&m.emissiveIntensity===p.intensity&&
  (!p.light||p.light.equals(m.emissive))&&m.map===p.map&&m.normalMap===p.normalMap&&m.roughnessMap===p.roughnessMap&&
  m.metalnessMap===p.metalMap&&m.emissiveMap===p.glowMap&&m.specularMap===p.specMap&&
  (!m.normalMap||m.normalScale.equals(p.scale))&&
  p.matrixWorld.equals(o.matrixWorld)&&p.position===g.attributes.position&&p.position.version===p.pv&&
  p.index===g.index&&g.index?.version===p.iv&&g.attributes.normal.version===p.nv&&
  g.attributes.color?.version===p.cv&&g.attributes.uv?.version===p.uv&&g.drawRange.count===Infinity;
}
export function meadowBatches(){
 const members=new WeakMap(),pending=[],active=[];
 let frame=0,seeded=false,settled=false;
 function collect(list){
  const groups=new Map();
  for(const item of list){
   const prior=members.get(item.object);
   if(prior&&prior.geometry===item.geometry&&prior.position===item.geometry.attributes.position)continue;
   const key=signature(item);
   if(!key)continue;
   let parts=groups.get(key);
   if(!parts||parts.length>=64||parts.vertices+item.geometry.attributes.position.count>60000){
    parts=[];parts.vertices=0;groups.set(key,parts);pending.push(parts);
   }
   const {object,material,geometry:g}=item,a=g.attributes;
   parts.vertices+=a.position.count;
   parts.push({order:item.groupOrder,renderOrder:item.renderOrder,object,material,geometry:g,matrixWorld:object.matrixWorld.clone(),color:material.color.clone(),
    roughness:material.roughness,metalness:material.metalness,light:material.emissive?.clone(),intensity:material.emissiveIntensity,map:material.map,normalMap:material.normalMap,roughnessMap:material.roughnessMap,metalMap:material.metalnessMap,
    glowMap:material.emissiveMap,specMap:material.specularMap,scale:material.normalMap&&material.normalScale.clone(),
    version:material.version,position:a.position,pv:a.position.version,index:g.index,iv:g.index?.version,
    nv:a.normal.version,cv:a.color?.version,uv:a.uv?.version});
  }
  pending.sort((a,b)=>a.length-b.length);
 }
 function finish(list,objects,faces,arrival=false,ready=false){
  ++frame;
  // During fast travel allow one ordinary pass to prepare fallback
  // materials and settle visibility before collecting the final surfaces.
  if(frame===1&&arrival)return;
  // Recollect replacements once the worker has drained. Its completion
  // time depends on travel and device speed, not a fixed frame number.
  if(!seeded||frame===180||frame===540||(ready&&!settled&&!pending.length)){
   collect(list);seeded=true;settled=ready;
  }
  if(pending.length){
   const until=arrival&&frame===2?Infinity:performance.now()+1;
   while(pending.length&&performance.now()<until){
    const parts=pending.pop();
    if(parts.length<2){pending.length=0;break}
    for(let i=parts.length-1;i>=0;i--)if(!unchanged(parts[i],parts[i]))parts.splice(i,1);
    if(parts.length<2)continue;
    // Keep the same guaranteed backface exclusions as ungrouped draws.
    if(faces)for(const p of parts)if(p.material.side===T.FrontSide)
     p.surface=faces(p.object,p.geometry);
    const batch=build(parts);
    for(const p of parts)members.set(p.object,p);
    active.push(batch);
   }
  }
  if(!active.length)return;
  let n=0;
  for(const item of list){
   const p=members.get(item.object);
   if(p&&p.order===item.groupOrder&&p.renderOrder===item.renderOrder&&unchanged(p,item)){
    p.seen=frame;
    if(p.batch.first)continue;
    p.batch.first=item;
   }
   list[n++]=item;
  }
  list.length=n;
  // Repack indices only when the visible subset changes. All other frames
  // reuse the uploaded buffer. Moving parts keep their own draw calls.
  for(const b of active){
   const item=b.first;
   if(!item)continue;
   b.first=null;
   const mesh=b.mesh,g=mesh.geometry;
   if(b.parts.some(p=>p.included!==(p.seen===frame))){
    let end=0;
    for(const p of b.parts){
     p.included=p.seen===frame;
     if(!p.included)continue;
     g.index.array.set(b.indices.subarray(p.start,p.end),end);
     end+=p.end-p.start;
    }
    g.index.needsUpdate=true;
    g.setDrawRange(0,end===g.index.count?Infinity:end);
   }
   objects.update(mesh);
   item.object=mesh;item.id=mesh.id;item.geometry=g;item.material=mesh.material;
  }
 }
 return finish;
}
