export function thumbControls(use){
 const pad=document.querySelector('#walkPad'), knob=pad.firstElementChild;
 const input={forward:0,right:0,checkRelease};
 let finger=null, touchId=null;
 function checkRelease(){
  // Capture can disappear without a final pointer event during an interruption.
  if(finger!==null&&!pad.hasPointerCapture(finger))reset();
 }
 function move(e){
  if(e.pointerId!==finger)return;
  if(e.buttons===0){reset();return}
  const r=pad.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
  const distance=Math.hypot(x,y),limit=r.width*.32;
  const scale=Math.min(1,limit/(distance||1));
  knob.style.transform='translate('+x*scale+'px,'+y*scale+'px)';
  const gain=Math.max(0,Math.min(1,(distance/limit-.14)/.86))/(distance||1);
  input.forward=-y*gain;
  input.right=x*gain;
 }
 function reset(){
  const id=finger;
  if(id===null)return;
  finger=touchId=null;
  if(pad.hasPointerCapture(id))pad.releasePointerCapture(id);
  input.forward=input.right=0;
  knob.style.transform='';
 }
 pad.onpointerdown=e=>{
  checkRelease();
  if(finger!==null||e.button!==0)return;
  e.preventDefault();
  try{pad.setPointerCapture(e.pointerId)}catch{return}
  finger=e.pointerId;
  move(e);
 };
 pad.onpointermove=move;
 function finish(e){if(e.pointerId===finger)reset()}
 for(const name of ['pointerup','pointercancel','lostpointercapture']){
  window.addEventListener(name,finish,true);
 }
 window.addEventListener('mouseup',checkRelease,true);
 // Touch identifiers and pointer IDs are separate. Track the pad touch even
 // while another finger remains down on the camera or action button.
 pad.addEventListener('touchstart',e=>{
  if(finger!==null&&touchId===null)touchId=e.changedTouches[0].identifier;
 },{capture:true,passive:true});
 function checkTouches(e){
  if(finger===null)return;
  for(const t of e.touches){
   if(touchId!==null?t.identifier===touchId:pad.contains(t.target))return;
  }
  reset();
 }
 for(const name of ['touchend','touchcancel','touchmove']){
  window.addEventListener(name,checkTouches,{capture:true,passive:true});
 }
 pad.addEventListener('contextmenu',e=>{e.preventDefault();reset()});
 window.addEventListener('pagehide',reset);
 document.querySelector('#usePad').onclick=use;
 window.addEventListener('blur',reset);
 window.addEventListener('resize',reset);
 document.addEventListener('visibilitychange',reset);
 new MutationObserver(reset).observe(document.body,{attributes:true,subtree:true,attributeFilter:['open']});
 return input;
}
