import * as T from './vendor/three.module.js';

// Warm the actual buffers, shader variants and maps without moving the player.
// Only the scratch target is tiny. The visible scene always uses full quality.
export function prepareTravel(renderer,scene,camera,dialog,places,resolve,warm,districts,story,hall){
 const preview=new T.Scene(),eye=new T.PerspectiveCamera();
 preview.matrixWorldAutoUpdate=false;
 preview.fog=scene.fog;
 preview.environment=scene.environment;
 const target=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType});
 const frustum=new T.Frustum(),matrix=new T.Matrix4();
 const lights=scene.children.filter(o=>o.isLight);
 // Compile ahead of the upload queue only where the driver can link
 // programs asynchronously. Retain the exact scene lighting and fog.
 const parallel=renderer.extensions.has('KHR_parallel_shader_compile');
 let exitStart=0,hallEnd=0,compiled=0,planned=0,regions=[],previous,nearEnd=0;
 const queued=new Set();
 // Queue each loaded region once. Reuse the original buffers and avoid
 // redrawing objects already initialized by the ordinary world pass.
 const background=[],seen=new WeakSet();
 function collect(root){
  root?.traverseVisible(o=>{
   if((o.isMesh||o.isSprite)&&o.layers.mask===1&&!o.children.length&&!seen.has(o)){
    seen.add(o);background.push(o);
   }
  });
 }
 for(const place of places)Promise.resolve(place.ready).then(()=>{
  if(!districts||districts.nearby(place,camera.position))collect(place.root);
 },()=>{});
 // An instanced tree and its standalone display model can share a
 // material and still require different programs. Track both variants.
 const variants=new WeakMap();
 function variant(o){
  return o.isSkinnedMesh?8:o.isInstancedMesh?(o.instanceColor?4:2):1;
 }
 function ready(m,o){
  if(districts?.resources?.needsUpload(m))return false;
  const state=renderer.properties.get(m);
  if(!state.currentProgram||state.__version!==m.version)return false;
  const known=variants.get(m),kind=variant(o);
  if(known?.programs===state.programs&&known?.version===m.version&&(known.mask&kind))return true;
  const active=state.skinning?8:state.instancing?(state.instancingColor?4:2):1;
  return active===kind;
 }
 function unused(o){
  const m=o.material;
  return !!o.geometry&&(!renderer.hasVillageBuffers(o)||
   !(Array.isArray(m)?m.every(part=>ready(part,o)):ready(m,o)));
 }
 function lookAhead(){
  if(!parallel||compiled>=queue.length||compiled-index>=48)return;
  const children=preview.children;
  const end=Math.min(queue.length,compiled+24);
  children.push(...lights);
  try{
   for(;compiled<end;compiled++){
    const o=queue[compiled];
    if(!o.children.length&&!Array.isArray(o.material)&&!renderer.properties.get(o.material).currentProgram)
     children.push(o);
   }
   if(children.length>lights.length)renderer.compile(preview,eye);
  }finally{children.length=0}
 }
 function idle(limit=5){
  if(!background.length)return;
  const list=[];
  const until=performance.now()+1;
  while(background.length&&list.length<limit&&performance.now()<until){
   const o=background.pop();
   if(unused(o)&&o.visible&&o.layers.mask===1)list.push(o);
  }
  if(list.length)drawBatch(list);
 }
 // Use small idle batches and allow a smaller batch on timeout. Never compete
 // with active walking, aiming, or the first frames after a jump.
 let pending=false;
 function welcome(){
  if(pending||!background.length||!window.requestIdleCallback)return;
  pending=true;
  window.requestIdleCallback(deadline=>{
   pending=false;
   if(dialog.open||document.querySelector('#welcome').hidden)return;
   if(deadline.timeRemaining()>4)idle(12);
   else if(deadline.didTimeout)idle(4);
  },{timeout:45});
 }
 let queue=[],index=0,key=null,timer=0,arrival=null,started=0;
 const gl=renderer.getContext();
 let committed=false,fence=null,sent=0,passes=0;
 // A nonblocking GPU fence prevents new movement from queuing behind
 // an unfinished destination. Never spin or call finish/readPixels.
 // The preview queue does not include every street mesh seen through the
 // windows. Use the real destination camera and its occlusion rules once
 // the hall is active. Only the offscreen target is reduced in size.
 let exitWarmed=false;
 renderer.domElement?.addEventListener('webglcontextrestored',()=>{exitWarmed=false});
 function warmExitTurn(){
  const previousTarget=renderer.getRenderTarget(),rotation=camera.rotation.clone();
  const shadows=renderer.shadowMap,auto=shadows.autoUpdate,needs=shadows.needsUpdate;
  try{
   shadows.autoUpdate=false;shadows.needsUpdate=false;
   renderer.setRenderTarget(target);
   const count=Math.max(4,Math.ceil(Math.PI/Math.atan(1/camera.projectionMatrix.elements[0])));
   for(let i=1;i<count;i++){
    camera.rotation.y=rotation.y+i*2*Math.PI/count;
    renderer.render(scene,camera);
   }
   exitWarmed=true;
  }finally{
   camera.rotation.copy(rotation);camera.updateMatrixWorld();
   shadows.autoUpdate=auto;shadows.needsUpdate=needs;
   renderer.setRenderTarget(previousTarget);
  }
 }
 function submitted(){
  if(!committed||fence)return;
  if(key==='assemblyExit'&&!passes&&!exitWarmed)warmExitTurn();
  passes++;sent=performance.now();
  fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
  if(fence)gl.flush();
 }
 function release(){
  if(fence)gl.deleteSync(fence);
  fence=null;committed=false;camera.preparingMeadow=false;
 }
 function cancel(){
  release();
  clearTimeout(timer);
  if(previous)warm(previous);
  previous=null;
  key=null;hallEnd=0;queue=[];index=compiled=planned=nearEnd=0;regions=[];queued.clear();arrival=null;
  story?.hide();
 }
 function plan(id,destination){
  if(!dialog.open||!id||key===id||arrival||committed)return;
  cancel();
  key=id;
  if(id==='assemblyExit')exitStart=performance.now();
  const view=destination||resolve(id);
  if(!view)return;
  eye.position.set(view.x,view.y,view.z);
  eye.rotation.set(view.pitch,view.yaw,0,'YXZ');
  eye.projectionMatrix.copy(camera.projectionMatrix);
  eye.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
  eye.updateMatrixWorld();
  frustum.setFromProjectionMatrix(matrix.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse));
  districts?.prepare(view);
  regions=places.filter(p=>p.root&&(!districts||districts.nearby(p,view))).map(p=>({p,d:Math.hypot(view.x-p.x,view.z-p.z)})).sort((a,b)=>a.d-b.d);
  if(warm&&regions.length)previous=warm(regions[0].p);
 }
 // A hover may last only one frame. Scan nearby regions first and discard
 // unstarted work on a new selection. Keep resident GPU resources intact.
 // The side exit faces the lane. Upload the hall first, then the view
 // through the door. approach() covers the reverse view during play.
 const nearHall=p=>Math.hypot(p.x-hall.x,p.z-hall.z)<80;
 function scan(until){
  while(planned<regions.length&&performance.now()<until){
   const {p,d}=regions[planned++];
   const allDirections=d<=22||(hall&&key!=="assemblyExit"&&key?.startsWith("assembly")&&nearHall(p));
   if((key==='assemblyExit'?d<=22:d<35)&&p.travelDetails){
    for(const o of p.travelDetails()){
     if(!queued.has(o)&&unused(o)){queue.push(o);queued.add(o)}
    }
   }
   p.root.traverseVisible(o=>{
    if((!o.isMesh&&!o.isSprite)||o.children.length||queued.has(o))return;
    if(!(o.layers.mask&1)&&(o.layers.mask!==0||d>83))return;
    if(!allDirections&&!o.isSprite&&o.frustumCulled&&!frustum.intersectsObject(o))return;
    if(unused(o)){queued.add(o);queue.push(o)}
   });
   if(p===hall)hallEnd=queue.length;
   if(d<35)nearEnd=queue.length;
  }
 }
 // The entrance view excludes the streets behind the player. A first
 // turn sees those streets through the windows. Use spare frames on
 // approach to finish any uploads not covered by the travel preview.
 let hallPending=false,hallSites=null;
 const remaining=[];
 function approach(){
  if(!hall||hallPending||!window.requestIdleCallback||dialog.open)return;
  const distance=()=>Math.hypot(camera.position.x-hall.x,camera.position.z-hall.z);
  if(distance()>40||(!remaining.length&&hallSites?.length===0))return;
  hallPending=true;
  window.requestIdleCallback(deadline=>{
   hallPending=false;
   if(dialog.open||distance()>40||deadline.timeRemaining()<3)return;
   if(!hallSites)hallSites=places.filter(p=>p.root&&nearHall(p))
     .sort((a,b)=>Math.hypot(a.x-hall.x,a.z-hall.z)-Math.hypot(b.x-hall.x,b.z-hall.z));
   const end=performance.now()+1;
   const list=[];
   while(list.length<4&&performance.now()<end){
    if(!remaining.length){
     if(!hallSites.length)break;
     remaining.push(hallSites.shift().root);
    }
    const o=remaining.pop();
    if(!o.visible)continue;
    for(const child of o.children)remaining.push(child);
    if((o.isMesh||o.isSprite)&&!o.children.length&&o.layers.mask===1&&unused(o))list.push(o);
   }
   if(list.length)drawBatch(list);
  });
 }
 function hint(e){
  const button=e.target.closest('[data-landmark]');
  if(!button||arrival||committed)return;
  clearTimeout(timer);timer=setTimeout(()=>plan(button.dataset.landmark),60);
 }
 dialog.addEventListener('pointerover',hint);
 dialog.addEventListener('focusin',hint);
 // Prepare the window views as soon as the exit is offered, whether
 // exposed by filtering or by expanding Nearby activities. Explicit
 // hover and keyboard selections still take priority.
 function previewExit(){
  if(key||arrival||committed||!dialog.open)return;
  if(dialog.querySelector('.place-row:not([hidden]) details[open] button[data-landmark="assemblyExit"]:not([hidden])'))plan('assemblyExit');
 }
 dialog.addEventListener('toggle',previewExit,true);
 dialog.addEventListener('input',()=>{
  if(arrival||committed)return;
  clearTimeout(timer);
  const matches=dialog.querySelectorAll('.place-row:not([hidden])');
  if(matches.length===1){
   const row=matches[0];
   const detail=row.querySelector('details[open] button[data-landmark]:not([hidden])');
   plan((detail||row.firstElementChild).dataset.landmark);
  }
  else {cancel();requestAnimationFrame(previewExit)}
 });
 dialog.addEventListener('close',()=>{if(!dialog.open)cancel()});
 // After the player has moved, finish the handoff even if Escape is
 // pressed during the last GPU pass. Before that, Escape cancels normally.
 dialog.addEventListener('cancel',event=>{if(committed)event.preventDefault()});
 function visit(id,title,view,go,travel){
  clearTimeout(timer);
  if(arrival||committed)return;
  if(!dialog.open)dialog.showModal();
  travel.begin(id);
  plan(id,view);
  started=performance.now();
  arrival=go;
  story?.show(id,title||'Winter village');
 }
 function drawBatch(list){
  const oldTarget=renderer.getRenderTarget(),shadows=renderer.shadowMap;
  const auto=shadows.autoUpdate,needs=shadows.needsUpdate;
  const children=preview.children;
  children.push(...lights);
  const enabled=[],culled=[],ranges=new Map(),counts=[];
  try{
   for(const o of list){
    // The preview needs the real VAO and textures, not millions of
    // fragments. Restore the exact draw ranges before any visible pass.
    if(!o.visible&&(!o.isInstancedMesh||!o.instanceMatrix.count))continue;
    if(o.isInstancedMesh){
     counts.push([o,o.count,o.visible]);o.visible=true;o.count=1;
    }
    const range=o.geometry.drawRange;
    if(!ranges.has(range)&&!Array.isArray(o.material)&&range.count>3){
     ranges.set(range,range.count);range.count=3;
    }
    if(!o.layers.mask){enabled.push(o);o.layers.enable(0)}
    if(o.frustumCulled){culled.push(o);o.frustumCulled=false}
    children.push(o);
   }
   shadows.autoUpdate=false;shadows.needsUpdate=false;
   renderer.setRenderTarget(target);
   renderer.render(preview,eye);
   for(let i=lights.length;i<children.length;i++){
    const o=children[i],m=o.material;
    if(Array.isArray(m)||!m.visible||!renderer.hasVillageBuffers(o))continue;
    const state=renderer.properties.get(m);
    if(!state.currentProgram||state.__version!==m.version)continue;
    const known=variants.get(m);
    if(known&&known.version===m.version&&known.programs===state.programs)known.mask|=variant(o);
    else variants.set(m,{programs:state.programs,version:m.version,mask:variant(o)});
   }
  }finally{
   for(const [range,count] of ranges)range.count=count;
   for(const [o,count,visible] of counts){o.count=count;o.visible=visible}
   for(const o of enabled)o.layers.disable(0);
   for(const o of culled)o.frustumCulled=true;
   children.length=0;
   shadows.autoUpdate=auto;shadows.needsUpdate=needs;
   renderer.setRenderTarget(oldTarget);
  }
 }
 function step(){
  if(committed){
   if(fence&&performance.now()-sent<1200&&gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)return;
   // Let the browser settle the new shadow pass and the final detail
   // selection before handing movement back to the player.
   if(passes===1&&(key==='assemblyExit'||key==='meadow'||performance.now()-started>350)){
    if(fence)gl.deleteSync(fence);
    fence=null;
    return true;
   }
   release();story?.hide();dialog.close();return;
  }
  if(arrival){
   const elapsed=performance.now()-started;
   if(elapsed<16)return;
   // Do not block the first view on speculative distant draws. The
   // normal full-quality arrival pass prepares anything still outstanding.
   const nearbyDone=planned>0&&index>=nearEnd&&!(regions[planned]?.d<35);
   const complete=planned===regions.length&&index>=queue.length;
   // A full-quality destination render and GPU fence still precede input.
   // Don't hold the door for adjacent buildings' interiors and back walls.
   // Complete the hall itself before releasing the preview. Keep a
   // bounded budget for street scenery so the first turn stays responsive.
   // Count work already done in the menu against the preparation budget.
   // A direct selection without a preview retains the original safeguards.
   const exitElapsed=performance.now()-exitStart;
   const exitReady=key==='assemblyExit'&&planned>0&&exitElapsed>=90&&
     (index>=hallEnd||exitElapsed>=160);
   if(complete||exitReady||(nearbyDone&&elapsed>650)||elapsed>1800){
    const go=arrival;arrival=null;committed=true;passes=0;
    previous=null;camera.preparingMeadow=key==='meadow';go();return true;
   }
  }
  const end=performance.now()+6;
  if(planned<regions.length)scan(end-3);
  if(index>=queue.length){if(!key)idle(8);return}
  compiled=Math.max(compiled,index);
  lookAhead();
  if(performance.now()>=end)return;
  do{
   const endIndex=Math.min(index+8,queue.length);
   const list=queue.slice(index,endIndex).filter(unused);
   index=endIndex;
   if(list.length)drawBatch(list);
  }while(index<queue.length&&performance.now()<end);
 }
 return {step,visit,welcome,submitted,approach};
}
