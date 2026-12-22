import * as T from './vendor/three.module.js';

export function createKitchenBustle(root,{x,z}){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let whisk=null,running=true;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=64;const q=canvas.getContext('2d'),g=q.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(237,228,205,.60)');g.addColorStop(.4,'rgba(237,228,205,.18)');g.addColorStop(1,'rgba(237,228,205,0)');q.fillStyle=g;q.fillRect(0,0,64,64);const map=new T.CanvasTexture(canvas),steam=[];
 for(let i=0;i<10;i++){const o=new T.Sprite(new T.SpriteMaterial({map,transparent:true,opacity:0,depthWrite:false}));o.userData.excludeAO=true;root.add(o);steam.push(o)}
 const near=p=>Math.hypot(p.x-x-5.4,p.z-z+3.1)<.9;
 const report=()=>document.documentElement.dataset.kitchenMixer=running?'mixing':'paused';report();
 return{
  attach(model){whisk=model?.getObjectByName('BustleMixerWhisk')||null;document.documentElement.dataset.kitchenBustle=whisk?'ready':'missing-whisk'},
  prompt(p){return near(p)?`E · ${running?'Pause':'Start'} Mrs. Claus’s mixer`:null},
  interact(p){if(!near(p))return null;running=!running;report();return{message:running?'The whisk turns gently through the batter. Christmas baking is well underway.':'The mixer rests for a moment.'}},
  update(dt,t,p){const close=Math.hypot(p.x-x,p.z-z)<45;if(whisk&&running&&!reduced&&close)whisk.rotation.y+=dt*3.5;for(let i=0;i<steam.length;i++){const o=steam[i],a=(t*.00018+i/steam.length)%1;o.visible=close&&!reduced;o.position.set(-5.77+Math.sin(a*5+i)*.04,1.67+a*.50,-3.30+Math.cos(a*4+i)*.025);o.scale.setScalar(.045+a*.14);o.material.opacity=Math.sin(a*Math.PI)*.07}}
 };
}
