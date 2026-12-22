// The starting camera faces the Claus estate. Keep the original full-size
// renderer, shadows, mist and postprocessing for the very first frame.
export function openingView(){
 const later=[];
 const deferred=new Set(['0:3','2:0','2:4','4:0','4:1','4:2','0:2','0:4','0:5','0:6','0:7','1:1','1:2','1:4','1:5',
  '2:2','2:3','2:5','2:6','2:7','3:1','3:2','3:3','3:4','3:5','3:6','3:7',
  '4:4','4:5','4:6','4:7']);
 let requested;
 function remember(e){
  const button=e.target.closest('#visitHearth,#home,#reset,#soundButton,[data-landmark]');
  if(!button)return;
  e.preventDefault();
  e.stopImmediatePropagation();
  requested=button;
 }
 document.addEventListener('click',remember,true);
 const menu=document.querySelector('#landmarks');
 function cancelSelection(){
  if(requested?.dataset.landmark)requested=null;
 }
 menu.addEventListener('close',cancelSelection);
 return {
  build(gi,i,construct){
   if(deferred.has(gi+':'+i))later.push(construct);
   else construct();
  },
  async draw(camera,composer,light,sun,workshop,mist,canvas,walk){
   camera.rotation.set(.17,-.18,0);
   sun.target.position.set(workshop.x,0,workshop.z);
   sun.position.set(workshop.x-40,60,workshop.z+47);
   workshop.update(0,performance.now(),camera.position,camera);
   light.update(camera.position);
   mist(camera);
   composer.render();
   canvas.dataset.firstRender=String(Math.round(performance.now()));
   canvas.dataset.controlsReady=canvas.dataset.firstRender;
   document.getElementById('storybook')?.mark('paint');
   // Give Chrome a paint opportunity. Timers keep background tabs usable.
   if(!document.hidden)await new Promise(resolve=>{
    const fallback=setTimeout(resolve,80);
    requestAnimationFrame(()=>{clearTimeout(fallback);setTimeout(resolve,0)});
   });
   // Return control between remote rooms so the welcome buttons, camera
   // and keyboard stay live. A hidden tab must not wait on a paint.
   for(const build of later){
    build();
    if(document.hidden)continue;
    if(walk()){
     light.refresh();
     light.update(camera.position);
     mist(camera);
     composer.render();
    }
    if(globalThis.scheduler?.yield)await scheduler.yield();
    else await new Promise(resolve=>setTimeout(resolve,0));
   }
   later.length=0;
  },
  ready(canvas){
   document.removeEventListener('click',remember,true);
   canvas.dataset.villageReady=String(Math.round(performance.now()));
   menu.removeEventListener('close',cancelSelection);
   if(requested&&(!requested.dataset.landmark||menu.open))requested.click();
   requested=null;
  }
 };
}
