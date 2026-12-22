import * as T from './vendor/three.module.js';
import {FORMS,GLASS_COLORS,PATTERNS} from './ornament-forms.js?v=gilt2';

export function ornamentViewer(hung,replace){
 const dialog=document.createElement('dialog');
 dialog.id='giltViewer';
 dialog.setAttribute('aria-label','Winter window collection');
 dialog.innerHTML=`<style>
 #giltViewer::backdrop{background:transparent}
 #giltViewer{position:fixed;inset:0;margin:0;width:100%;height:100%;max-width:none;max-height:none;padding:0;border:none;border-radius:0;background:radial-gradient(ellipse,transparent 34%,#040e18aa);color:#ffe9bd;text-align:center}
 #giltViewer[open]{display:grid;grid-template-rows:auto 1fr auto}
 #giltViewer section{padding:10px;background:#0e2936e8}
 #giltViewer strong{display:block;font:clamp(18px,3vh,30px) Georgia;margin:4px}
 #giltViewer button{padding:8px 12px;margin:3px;background:#234553;color:#ffefcc;border:1px solid #c0a16d;border-radius:7px}
 #giltViewer [data-swap]{background:#833f42}
 #giltViewer div{touch-action:none;cursor:grab;min-height:50px}
 </style><section><small>GILT & GLOW · WINTER WINDOW</small><strong aria-live="polite"></strong><span></span></section>
 <div></div><section><button data-step="-1">‹ Previous</button><button data-spin>Turn around</button><button data-step="1">Next ›</button><br><button data-swap>Replace this ornament</button><button data-close>Back to the studio</button></section>`;
 document.body.append(dialog);
 const el=s=>dialog.querySelector(s),scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.01,10);
 scene.background=new T.Color('#173749');
 const key=new T.DirectionalLight('#fff0cf',2.6);key.position.set(-3,4,3);
 scene.add(key,new T.HemisphereLight('#fff7ec','#a391af',1.8));
 let entries,index,model,drag=null;
 function show(i){
  index=(i+entries.length)%entries.length;
  const {c,o}=entries[index];
  if(model)scene.remove(model);
  // Share the window geometry and animated snow buffers without moving the original.
  model=new T.Group();model.userData.form=o.userData.form;
  for(const child of o.children)model.add(child.clone());scene.add(model);model.rotation.set(0,Math.PI,0);
  const form=FORMS[c.shape];
  model.position.set(0,-(form.top+.14+form.bottom)/2,0);
  el('strong').textContent=[GLASS_COLORS.find(v=>v[0]===c.color)[1]+' · '+form.label,PATTERNS.find(v=>v[0]===c.pattern)[1],c.initials].filter(Boolean).join(' · ');
  el('span').textContent='Hook '+(index+1)+' of '+entries.length+' · Drag to turn the glass';
 }
 function clear(){if(model)scene.remove(model);model=null;entries=null;drag=null}
 dialog.onclose=clear;
 el('[data-close]').onclick=()=>dialog.close();
 el('[data-swap]').onclick=()=>{const slot=entries[index].slot;dialog.close();clear();replace(slot)};
 for(const b of dialog.querySelectorAll('[data-step]'))b.onclick=()=>show(index+Number(b.dataset.step));
 el('[data-spin]').onclick=()=>model.rotation.y+=Math.PI;
 const area=el('div');
 area.onpointerdown=e=>{area.setPointerCapture(e.pointerId);drag=e.clientX};
 area.onpointermove=e=>{if(drag!==null&&area.hasPointerCapture(e.pointerId)){model.rotation.y+=(e.clientX-drag)*.018;drag=e.clientX}};
 area.onlostpointercapture=()=>drag=null;
 dialog.onkeydown=e=>{e.stopPropagation();if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();model.rotation.y+=e.key==='ArrowLeft'?-.25:.25}};
 return {open(swapping=false){
  entries=[...hung].sort((a,b)=>a.anchor.position.x-b.anchor.position.x);
  el('[data-swap]').hidden=!swapping;
  for(const b of dialog.querySelectorAll('[data-step]'))b.hidden=entries.length<2;
  show(entries.indexOf(hung.at(-1)));document.exitPointerLock?.();dialog.showModal();
 },render(renderer,aspect){
  if(!dialog.open||!model)return false;
  const f=model.userData.form;
  camera.aspect=aspect;camera.position.z=Math.max((f.top+.14-f.bottom)*2.35,.88/aspect,1.2);
  camera.updateProjectionMatrix();renderer.render(scene,camera);return true;
 }};
}
