export function thumbControls(use){
 const pad=document.querySelector('#walkPad'), knob=pad.firstElementChild;
 const input={forward:0,right:0};
 let finger=null;
 function move(e){
  if(e.pointerId!==finger)return;
  if(e.pointerType==='mouse'&&e.buttons===0){reset();return}
  const r=pad.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
  const distance=Math.hypot(x,y),limit=r.width*.32;
  const scale=Math.min(1,limit/(distance||1));
  knob.style.transform='translate('+x*scale+'px,'+y*scale+'px)';
  const gain=Math.max(0,Math.min(1,(distance/limit-.14)/.86))/(distance||1);
  input.forward=-y*gain;
  input.right=x*gain;
 }
 function reset(){
  finger=null;
  input.forward=input.right=0;
  knob.style.transform='';
 }
 pad.onpointerdown=e=>{
  if(finger!==null||e.button!==0)return;
  e.preventDefault();
  pad.setPointerCapture(e.pointerId);
  finger=e.pointerId;
  move(e);
 };
 pad.onpointermove=move;
 function finish(e){if(e.pointerId===finger)reset()}
 for(const name of ['pointerup','pointercancel','lostpointercapture']){
  window.addEventListener(name,finish,true);
 }
 window.addEventListener('mouseup',()=>{if(finger!==null&&!pad.hasPointerCapture(finger))reset()},true);
 window.addEventListener('touchend',e=>{if(!e.touches.length)reset()},true);
 window.addEventListener('touchcancel',reset,true);
 document.querySelector('#usePad').onclick=use;
 window.addEventListener('blur',reset);
 window.addEventListener('resize',reset);
 document.addEventListener('visibilitychange',reset);
 new MutationObserver(reset).observe(document.body,{attributes:true,subtree:true,attributeFilter:['open']});
 return input;
}
