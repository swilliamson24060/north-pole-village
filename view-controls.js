// A click activates the view; only Escape, panels, or leaving the app release it.
// Pointer lock is optional, so embedded browsers retain trackpad aiming too.
export function installViewControls(canvas,{canLook,aim,notify=()=>{}}){
 let engaged=false,dragging=false,last=null,moved=0,pointerId=null;
 let pending=false,request=0,wasLocked=false,modalOpen=false,explained=false;
 const locked=()=>document.pointerLockElement===canvas;
 const interactive=target=>target!==canvas&&Boolean(target?.closest?.('button,a,input,select,textarea,[contenteditable="true"],dialog'));
 const focus=()=>canvas.focus({preventScroll:true});
 function report(){
  canvas.dataset.viewInput=engaged?(locked()?'locked':dragging?'drag':'free'):'ready';
  canvas.dataset.viewFocused=String(engaged);
  canvas.style.cursor=engaged?'none':'grab';
 }
 function dropCapture(){
  if(pointerId!==null&&canvas.hasPointerCapture?.(pointerId))canvas.releasePointerCapture(pointerId);
  pointerId=null;dragging=false;
 }
 function release(){
  engaged=false;last=null;pending=false;request++;wasLocked=false;dropCapture();
  if(locked())document.exitPointerLock?.();report();
 }
 function explain(){
  if(!explained){notify('View focused · Move, drag, or use two-finger swipes to look. Esc releases the view.');explained=true}
 }
 function enable({capture=true}={}){
  if(!canLook())return;
  engaged=true;focus();last=null;report();
  if(!capture||locked()||pending)return;
  const id=++request;
  const fallback=()=>{if(id!==request||!engaged||!canLook())return;pending=false;explain();report()};
  if(!canvas.requestPointerLock){fallback();return}
  try{pending=true;const result=canvas.requestPointerLock();result?.catch?.(fallback)}catch{fallback()}
 }
 function delta(dx,dy){aim(dx,dy);report()}
 canvas.tabIndex=0;canvas.setAttribute('aria-label','Christmas village, first-person 3D view. Click to aim; Escape releases the view.');
 canvas.style.touchAction='none';
 canvas.addEventListener('pointerdown',e=>{
  if(dragging||e.button!==0||!canLook())return;enable({capture:false});moved=0;
  if(locked())return;dragging=true;last={x:e.clientX,y:e.clientY};pointerId=e.pointerId;
  try{canvas.setPointerCapture?.(e.pointerId)}catch{}report();
 });
 document.addEventListener('pointermove',e=>{
  if(!engaged||!canLook()||locked()||(dragging&&e.pointerId!==pointerId)||(e.pointerType==='touch'&&!dragging))return;
  if(interactive(e.target)&&!dragging){last=null;return}
  if(last){const dx=e.clientX-last.x,dy=e.clientY-last.y;if(dragging)moved+=Math.abs(dx)+Math.abs(dy);delta(dx,dy)}
  last={x:e.clientX,y:e.clientY};
 });
 canvas.addEventListener('pointerup',e=>{if(e.pointerId!==pointerId)return;dropCapture();last={x:e.clientX,y:e.clientY};report()});
 canvas.addEventListener('lostpointercapture',()=>{pointerId=null;dragging=false;report()});
 canvas.addEventListener('pointercancel',release);
 canvas.addEventListener('click',e=>{if(e.pointerType==='touch')return;if(moved>4){moved=0;return}enable()});
 // Listen on the page so inertial swipes stay with the focused view over HUD text.
 document.addEventListener('wheel',e=>{
  if(!engaged||!canLook()||e.ctrlKey||interactive(e.target))return;
  e.preventDefault();e.stopPropagation();focus();
  const unit=e.deltaMode===1?16:e.deltaMode===2?innerHeight:1;
  delta(Math.max(-100,Math.min(100,e.deltaX*unit)),Math.max(-100,Math.min(100,e.deltaY*unit)));
 },{passive:false,capture:true});
 document.addEventListener('mousemove',e=>{if(engaged&&locked()&&canLook())delta(e.movementX,e.movementY)});
 document.addEventListener('pointerlockchange',()=>{
  pending=false;
  if(locked()){
   if(!engaged||!canLook()){wasLocked=false;document.exitPointerLock?.();return}
   wasLocked=true;focus();
  }else if(wasLocked){release();return}
  report();
 });
 document.addEventListener('pointerlockerror',()=>{pending=false;if(engaged&&canLook()){explain();report()}});
 document.addEventListener('pointerdown',e=>{if(e.target!==canvas&&!e.target.closest?.('#phonePad'))release()},{capture:true});
 document.addEventListener('focusin',e=>{if(e.target!==canvas&&engaged)release()});
 document.addEventListener('keydown',e=>{if(e.code==='Escape'&&!document.querySelector('dialog[open]'))release()});
 addEventListener('blur',release);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')release()});
 new MutationObserver(()=>{
  if(document.querySelector('dialog[open]')){modalOpen=true;release()}
  else if(modalOpen){modalOpen=false;if(canLook()&&document.visibilityState!=='hidden')enable({capture:false})}
 }).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
 report();return{enable,release};
}
