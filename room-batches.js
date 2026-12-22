import * as T from './vendor/three.module.js';

// Keep the original triangle order. Transform each source vertex once in
// its final buffer, including separate vertices along UV and normal seams.
export function roomBatch(parts,inverse,surfaceOnly=false){
 const out=new T.BufferGeometry();
 let count=0,indices=0;
 for(const {geometry:g} of parts){
  count+=g.attributes.position.count;
  indices+=g.index?.count??g.attributes.position.count;
 }
 const index=count<=65535?new Uint16Array(indices):new Uint32Array(indices);
 const names=surfaceOnly?['position','normal','uv']:Object.keys(parts[0].geometry.attributes);
 for(const name of names){
  const a=parts[0].geometry.attributes[name];
  const size=a?.itemSize??2,Type=a?.array.constructor??Float32Array;
  out.setAttribute(name,new T.BufferAttribute(new Type(count*size),size,a?.normalized));
 }
 const matrix=new T.Matrix4(),normal=new T.Matrix3();
 let base=0,cursor=0;
 for(const {geometry:g,matrixWorld} of parts){
  const n=g.attributes.position.count;
  matrix.multiplyMatrices(inverse,matrixWorld);
  normal.getNormalMatrix(matrix);
  for(const name of names){
   const src=g.attributes[name],dest=out.attributes[name];
   if(!src)continue;
   const begin=base*dest.itemSize;
   const span=dest.array.subarray(begin,begin+n*dest.itemSize);
   if(src.isInterleavedBufferAttribute){
    for(let i=0;i<n;i++)dest.copyAt(base+i,src,i);
   }else span.set(src.array);
   if(name==='position')new T.BufferAttribute(span,3).applyMatrix4(matrix);
   if(name==='normal')new T.BufferAttribute(span,3).applyNormalMatrix(normal);
   if(name==='tangent')new T.BufferAttribute(span,4).transformDirection(matrix);
  }
  if(g.index)for(const i of g.index.array)index[cursor++]=base+i;
  else for(let i=0;i<n;i++)index[cursor++]=base+i;
  base+=n;
 }
 out.setIndex(new T.BufferAttribute(index,1));
 return out;
}
