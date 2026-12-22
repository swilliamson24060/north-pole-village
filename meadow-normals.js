import {BufferGeometry,BufferAttribute,Mesh,Matrix3,Object3D,StaticDrawUsage} from './vendor/three.module.js';
import {meadowBox} from './meadow-faces.js?v=levels1';

// The contact-shadow pass uses one front-sided material with no texture inputs.
// Combine only rigid positions and normals, never the textured color draws.
function eligible({object:o,geometry:g,group}){
 const a=g.attributes;
 return !group&&o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&!o.isBatchedMesh&&
  !o.morphTargetInfluences&&!a.tangent&&o.matrixWorld.determinant()>0&&
  o.onBeforeRender===Object3D.prototype.onBeforeRender&&o.onAfterRender===Object3D.prototype.onAfterRender&&
  g.drawRange.start===0&&g.drawRange.count===Infinity&&a.position.count<=5500&&
  [a.position,a.normal].every(v=>v?.array instanceof Float32Array&&v.itemSize===3&&
   !v.normalized&&!v.isInterleavedBufferAttribute&&v.usage===StaticDrawUsage);
}
function visible(o,camera){
 if(!o.layers.test(camera.layers))return false;
 for(;o;o=o.parent)if(!o.visible||o.isLine||o.isPoints||o.userData.excludeAO)return false;
 return true;
}
function build(parts,size,material){
 const geo=new BufferGeometry(),normal=new Matrix3();
 const pos=new BufferAttribute(new Float32Array(3*size),3);
 const norm=new BufferAttribute(new Float32Array(3*size),3);
 geo.setAttribute('position',pos);geo.setAttribute('normal',norm);
 const ids=new Uint16Array(parts.reduce((sum,{g})=>sum+(g.index?.count??g.attributes.position.count),0)),p=pos.array,{min,max}=meadowBox;
 let base=0,cursor=0;
 for(const part of parts){
  const {g,world}=part,a=g.attributes,n=a.position.count;
  const copy=(dst,src)=>{
   const span=dst.array.subarray(base*3,(base+n)*3);
   span.set(src.array);return new BufferAttribute(span,3);
  };
  copy(pos,a.position).applyMatrix4(world);
  copy(norm,a.normal).applyNormalMatrix(normal.getNormalMatrix(world));
  const idx=g.index?.array;
  part.begin=cursor;
  // Keep the triangle if any corner of the entire walking area could
  // see its front. Leave an angular margin for nearly edge-on surfaces.
  for(let i=0;i<(idx?.length??n);i+=3){
   const a=3*(base+(idx?idx[i]:i)),b=3*(base+(idx?idx[i+1]:i+1)),c=3*(base+(idx?idx[i+2]:i+2));
   const x=p[a],y=p[a+1],z=p[a+2];
   const u=p[b]-x,v=p[b+1]-y,w=p[b+2]-z,l=p[c]-x,m=p[c+1]-y,r=p[c+2]-z;
   const nx=v*r-w*m,ny=w*l-u*r,nz=u*m-v*l;
   const dx=(nx>0?max:min).x-x,dy=(ny>0?max:min).y-y,dz=(nz>0?max:min).z-z;
   const dot=nx*dx+ny*dy+nz*dz;
   if(dot<0&&dot*dot>.0004*(nx*nx+ny*ny+nz*nz)*(dx*dx+dy*dy+dz*dz))continue;
   ids[cursor++]=a/3;ids[cursor++]=b/3;ids[cursor++]=c/3;
  }
  part.end=cursor;base+=n;
 }
 const indices=ids.slice(0,cursor);
 geo.setIndex(new BufferAttribute(indices.slice(),1));
 const mesh=new Mesh(geo,material),item={object:mesh,geometry:geo,group:null};
 mesh.layers.mask=parts[0].o.layers.mask;
 const batch={parts,indices,item};
 for(const part of parts)part.batch=batch;
 return batch;
}

export function meadowNormals(){
 const members=new WeakMap(),out=[],used=[];
 let frame=0,vertices=0,settledAt=Infinity;
 return (list,camera,objects,material)=>{
  frame++;
  if(camera.meshesReady&&settledAt===Infinity)settledAt=frame;
  const refresh=frame>=settledAt&&frame<settledAt+36;
  // Bound both construction per frame and retained GPU memory.
  if(vertices<900000&&(frame<=32||frame%120===0||refresh)){
   const parts=[];let size=0;
   for(const item of list){
    const {object:o,geometry:g}=item;
    const old=members.get(o);
    if(old&&(!refresh||old.g===g&&old.index===g.index&&old.iv===g.index?.version))continue;
    if(!eligible(item)||!visible(o,camera))continue;
    const a=g.attributes;
    if(size+a.position.count>18000)break;
    parts.push({o,g,world:o.matrixWorld.clone(),pos:a.position,pv:a.position.version,
     norm:a.normal,nv:a.normal.version,index:g.index,iv:g.index?.version,included:true});
    size+=a.position.count;
   }
   if(parts.length>1){
    build(parts,size,material);
    for(const p of parts)members.set(p.o,p);
    vertices+=size;
   }
  }
  out.length=used.length=0;
  for(const item of list){
   const {object:o,geometry:g}=item,p=members.get(o);
   if(!p||p.g!==g||item.group||g.drawRange.start||g.drawRange.count!==Infinity||
      !p.world.equals(o.matrixWorld)||g.attributes.position!==p.pos||p.pos.version!==p.pv||
      g.attributes.normal!==p.norm||p.norm.version!==p.nv||g.index!==p.index||g.index?.version!==p.iv){
    out.push(item);continue;
   }
   if(!visible(o,camera))continue;
   p.seen=frame;
   const b=p.batch;
   if(b.seen===frame)continue;
   b.seen=frame;used.push(b);out.push(b.item);
  }
  for(const {parts,indices,item} of used){
   const {geometry:g,object:o}=item;
   if(parts.some(p=>p.included!==(p.seen===frame))){
    let end=0;
    for(const p of parts){
     p.included=p.seen===frame;
     if(!p.included)continue;
     g.index.array.set(indices.subarray(p.begin,p.end),end);end+=p.end-p.begin;
    }
    g.index.needsUpdate=true;g.setDrawRange(0,end===indices.length?Infinity:end);
   }
   o.modelViewMatrix.copy(camera.matrixWorldInverse);
   o.normalMatrix.getNormalMatrix(o.modelViewMatrix);
   objects.update(o);
  }
  return out;
 };
}
