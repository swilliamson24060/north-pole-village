// meshoptimizer 1.3.0 (MIT). Keep the expensive topology work off the game thread.
import {MeshoptSimplifier as simplify} from './vendor/meshopt_simplifier.js';

// Merged scenery batches often have no index. Weld only identical vertices,
// including normals, UVs and colors, so hard edges and texture seams survive.
function weld(attributes,count){
 const streams=attributes.map(a=>a.array),sizes=attributes.map(a=>a.itemSize);
 const bits=streams.map(a=>new Uint32Array(a.buffer,a.byteOffset,a.length));
 const slots=new Uint32Array(2**Math.ceil(Math.log2(count*2))),mask=slots.length-1;
 const index=new Uint32Array(count);
 for(let i=0;i<count;i++){
  let hash=2166136261;
  for(let s=0;s<bits.length;s++){
   const size=sizes[s],data=bits[s];
   for(let j=0;j<size;j++)hash=Math.imul(hash^data[i*size+j],16777619);
  }
  // Spread exponent and high mantissa bits into the table index.
  // Aligned coordinates otherwise create long linear-probing runs.
  hash=Math.imul(hash^(hash>>>16),0x7feb352d);
  hash^=hash>>>15;
  let slot=(hash^(hash>>>16))&mask;
  search:while(slots[slot]){
   const prev=slots[slot]-1;
   for(let s=0;s<bits.length;s++){
    const size=sizes[s],data=bits[s];
    for(let j=0;j<size;j++)if(data[i*size+j]!==data[prev*size+j]){
     slot=(slot+1)&mask;continue search;
    }
   }
   break;
  }
  if(!slots[slot])slots[slot]=i+1;
  index[i]=slots[slot]-1;
 }
 return index;
}

// Build a lossless full-detail index before rounding the temporary LOD
// input. Every stream participates, including UV seams and hard normals.
function pack(attributes,count){
 const ids=weld(attributes,count);
 let size=0;
 for(let i=0;i<count;i++)ids[i]=ids[i]===i?size++:ids[ids[i]];
 if(size>count*.78)return null;
 const streams=attributes.map(({array,itemSize})=>{
  const src=new Uint32Array(array.buffer,array.byteOffset,array.length);
  const dst=new Uint32Array(size*itemSize);
  for(let i=0,next=0;i<count;i++){
   if(ids[i]!==next)continue;
   for(let k=0;k<itemSize;k++)dst[next*itemSize+k]=src[i*itemSize+k];
   next++;
  }
  return new Float32Array(dst.buffer);
 });
 return {streams,ids:size<=65535?new Uint16Array(ids):ids};
}

// The maximum signed distance to a triangle plane over a box occurs at
// the corner selected by the signs of its normal. Preserve winding, UVs,
// and the original order. Allow slack for nearly edge-on triangles.
function facing(p,index,eye,packed){
 const n=index?.length??p.length/3;
 const out=new Uint32Array(n);
 let count=0,max=0;
 for(let i=0;i<n;i+=3){
  const a=index?index[i]:i,b=index?index[i+1]:i+1,c=index?index[i+2]:i+2;
  const x=p[3*a],y=p[3*a+1],z=p[3*a+2];
  const u=p[3*b]-x,v=p[3*b+1]-y,w=p[3*b+2]-z;
  const l=p[3*c]-x,m=p[3*c+1]-y,r=p[3*c+2]-z;
  const nx=v*r-w*m,ny=w*l-u*r,nz=u*m-v*l;
  const dx=eye[nx>0?3:0]-x,dy=eye[ny>0?4:1]-y,dz=eye[nz>0?5:2]-z;
  const dot=nx*dx+ny*dy+nz*dz;
  if(dot<0&&dot*dot>.0004*(nx*nx+ny*ny+nz*nz)*(dx*dx+dy*dy+dz*dz))continue;
  const A=packed?packed[a]:a,B=packed?packed[b]:b,C=packed?packed[c]:c;
  out[count++]=A;out[count++]=B;out[count++]=C;max=Math.max(max,A,B,C);
 }
 if(count>n*.82)return null;
 return max<65535?new Uint16Array(out.subarray(0,count)):out.slice(0,count);
}

self.onmessage=async({data:{position,index,attributes,scale,eye,intermediate}})=>{
 let full=null,far=null,front=null,originalFront=null,middle=null,middleFront=null;
 const exact=eye?position.slice():null;
 try{
  if(!index)full=pack(attributes,position.length/3);
  await simplify.ready;
  for(let i=0;i<position.length;i++)
   position[i]=Math.round(position[i]*scale*10000)/(scale*10000)||0;
  const source=index||weld(attributes,position.length/3);
  // Unreferenced copies otherwise lock shared edges during distant simplification.
  const [result,error]=simplify.simplify(source,position,3,3*Math.floor(source.length/12),.024/scale,['ErrorAbsolute','Prune','Sparse']);
  if(result.length>0&&result.length<source.length*.80&&error*scale<=.0241){
   far=full?full.ids.constructor.from(result,i=>full.ids[i]):result;
  }
  if(eye){
   front=facing(exact,far?result:index,eye,full?.ids);
   if(far&&source.length>=12000)originalFront=facing(exact,index,eye,full?.ids);
  }
  // Preserve open borders and separate components. Use unrounded positions
  // for the intermediate view and keep all source vertex attributes.
  if(intermediate&&index&&far){
   const [mid,err]=simplify.simplify(index,exact,3,3*Math.floor(index.length/6),
    .006/scale,['ErrorAbsolute','LockBorder','Sparse']);
   if(mid.length&&mid.length<index.length*.8&&err*scale<=.006){
    middle=mid;
    middleFront=facing(exact,mid,eye);
   }
  }
 }catch{ /* The original mesh remains usable even without WebAssembly. */ }
 const buffers=full?[full.ids.buffer,...full.streams.map(a=>a.buffer)]:[];
 if(far)buffers.push(far.buffer);
 if(front)buffers.push(front.buffer);
 for(const a of [originalFront,middle,middleFront])if(a)buffers.push(a.buffer);
 self.postMessage(full||far||front?{full,far,front,originalFront,middle,middleFront}:null,buffers);
};
