// One resumable job per destination. Leave the visible renderer in charge
// whenever the browser has no idle budget. Never wait for an image.
export function textureWarmup(renderer){
 const slots=['map','normalMap','roughnessMap','metalnessMap','emissiveMap','alphaMap','bumpMap','aoMap'];
 let jobs=new WeakMap(),active,current;
 function schedule(job){
  if(job!==current||job.pending||job.complete)return;
  job.pending=true;
  const run=deadline=>{
   job.pending=false;
   if(job!==current)return;
   if(deadline&&deadline.timeRemaining()<5){schedule(job);return}
   const {stack,textures,seen,late}=job;
   const stop=performance.now()+1;
   while(stack.length&&!textures.length&&performance.now()<stop){
    const o=stack.pop();
    for(const child of o.children)stack.push(child);
    if(!o.material)continue;
    for(const m of Array.isArray(o.material)?o.material:[o.material]){
     for(const key of slots){
      const t=m[key];
      if(!t?.isTexture||t.isRenderTargetTexture||t.isVideoTexture||seen.has(t))continue;
      seen.add(t);textures.push(t);
     }
    }
   }
   while(textures.length&&performance.now()<stop){
    const t=textures.pop();
    if(!t.version||!t.image?.width||!t.image?.height||t.image.complete===false){
     late.push(t);continue;
    }
    if(renderer.properties.get(t).__version===t.version)continue;
    renderer.initTexture(t);
    break;
   }
   if(stack.length||textures.length)requestAnimationFrame(()=>schedule(job));
   else if(late.length&&job.retries<6){
    job.pending=true;
    setTimeout(()=>{
     job.pending=false;
     while(late.length)textures.push(late.pop());
     schedule(job);
    },150*2**job.retries++);
   }else{
    job.complete=true;
    late.length=0;
   }
  };
  if(typeof requestIdleCallback==='function')requestIdleCallback(run);
  else requestAnimationFrame(()=>run(null));
 }
 renderer.domElement.addEventListener('webglcontextrestored',()=>{
  const place=active;
  jobs=new WeakMap();current=active=null;
  if(place)warm(place);
 });
 function warm(place){
  const previous=active;
  if(active===place)return previous;
  active=place;current=null;
  Promise.resolve(place.ready).then(()=>{
   if(active!==place||!place.root)return;
   if(!jobs.has(place))jobs.set(place,{stack:[place.root],textures:[],seen:new WeakSet(),late:[],retries:0});
   current=jobs.get(place);
   schedule(current);
  },()=>{});
  return previous;
 }
 return warm;
}
