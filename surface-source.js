import * as T from './vendor/three.module.js';

// Keep per-object sampling, repeat, color space and UV transforms independent.
// Three shares GPU storage only when both Source and sampler settings match.
const sources=new Map();
export function surfaceTexture(url){
 let entry=sources.get(url);
 if(!entry){
  const pending=[];
  const base=new T.TextureLoader().load(url,()=>{
   for(const copy of pending)copy.needsUpdate=true;
   pending.length=0;
  },undefined,()=>{sources.delete(url);pending.length=0});
  entry={base,pending};
  sources.set(url,entry);
 }
 const copy=new T.Texture();
 copy.source=entry.base.source;
 if(entry.base.image)copy.needsUpdate=true;
 else entry.pending.push(copy);
 return copy;
}
