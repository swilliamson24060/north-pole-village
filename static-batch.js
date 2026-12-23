import {BufferGeometry, BufferAttribute} from './vendor/three.module.js';
import {mergeAttributes, mergeGeometries} from './vendor/addons/utils/BufferGeometryUtils.js';

// Static single-material pieces, already transformed into the same local space.
// Preserve seam vertices and triangle order. Allocate the final index once.
export function mergeStatic(parts){
 let vertices=0, corners=0, indexed=false;
 for(const g of parts){
  vertices+=g.attributes.position.count;
  corners+=g.index?.count ?? g.attributes.position.count;
  if(g.index)indexed=true;
 }
 if(!indexed)return mergeGeometries(parts);
 const Index=vertices<=65535?Uint16Array:Uint32Array;
 const names=Object.keys(parts[0].attributes);
 const stride=names.reduce((size,key)=>{
  const a=parts[0].attributes[key];
  return size+a.itemSize*a.array.BYTES_PER_ELEMENT;
 },0);
 if((corners-vertices)*stride<=corners*Index.BYTES_PER_ELEMENT){
  return mergeGeometries(parts.map(g=>g.index?g.toNonIndexed():g));
 }
 const result=new BufferGeometry();
 for(const key of names){
  const attr=mergeAttributes(parts.map(g=>g.getAttribute(key)));
  if(!attr)throw new Error('Incompatible static mesh attribute '+key);
  result.setAttribute(key,attr);
 }
 const indices=new Index(corners);
 let offset=0, cursor=0;
 for(const g of parts){
  const count=g.attributes.position.count;
  if(g.index){
   const src=g.index.array;
   for(let i=0;i<src.length;i++)indices[cursor++]=offset+src[i];
  }else{
   for(let i=0;i<count;i++)indices[cursor++]=offset+i;
  }
  offset+=count;
 }
 return result.setIndex(new BufferAttribute(indices,1));
}
