import * as T from './vendor/three.module.js';

// The boot points toward local -Z. Offset alternate steps to either side.
export function makeTrail(root,route){
 const canvas=document.createElement('canvas');
 canvas.width=128;canvas.height=224;
 const q=canvas.getContext('2d');
 const sole=new Path2D('M59 13 C102 8 114 40 104 79 L90 135 Q89 149 94 163 L93 195 Q65 215 35 198 L33 161 Q44 139 29 98 C10 46 27 20 59 13Z');
 q.shadowBlur=10;q.shadowColor='white';q.fillStyle='#ffffff85';q.fill(sole);
 q.shadowBlur=0;q.lineWidth=5;q.strokeStyle='white';q.stroke(sole);
 q.clip(sole);
 for(let i=0;i<8;i++){
  const y=21+i*16;
  q.lineWidth=8;q.beginPath();q.moveTo(18,y+16);q.lineTo(65,y);q.lineTo(112,y+16);q.stroke();
 }
 for(const y of [159,175,191])q.fillRect(32,y,64,9);
 const map=new T.CanvasTexture(canvas);map.anisotropy=4;
 const shape=new T.PlaneGeometry(.22,.39);shape.rotateX(-Math.PI/2);
 const legs=route.map(points=>{
  const steps=[];
  for(let j=1;j<points.length;j++){
   const [x,z]=points[j-1],dx=points[j][0]-x,dz=points[j][1]-z;
   const length=Math.hypot(dx,dz),count=Math.round(length/.56);
   for(let k=0;k<count;k++){
    const t=(k+.5)/count,s=steps.length%2?1:-1;
    const foot=new T.Object3D();
    foot.position.set(x+dx*t+s*.095*dz/length,.038,z+dz*t-s*.095*dx/length);
    foot.rotation.y=Math.atan2(-dx,-dz)+s*.09;
    foot.scale.setScalar(1+.035*Math.sin(k*11));
    foot.updateMatrix();steps.push(foot.matrix);
   }
  }
  const mat=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false});
  const prints=new T.InstancedMesh(shape,mat,steps.length);
  steps.forEach((m,i)=>prints.setMatrixAt(i,m));
  root.add(prints);return prints;
 });
 return stage=>legs.forEach((leg,i)=>{
  leg.visible=i<=stage;
  leg.material.color.set(i===stage?'#ffcd78':'#739ab4');
  leg.material.opacity=i===stage ? .95 : .52;
 });
}

export function readChart(canvas,step){
 const panel=document.createElement('dialog');
 panel.setAttribute('aria-label','Lantern trail route');
 panel.style.cssText='width:min(900px,94vw,118vh);max-height:92vh;overflow:auto;box-sizing:border-box;padding:12px;background:#163f45;color:#fff4d6;border:3px double #eac586;border-radius:10px';
 const row=document.createElement('div');
 row.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 4px 0;font:18px/1.4 Georgia,serif';
 const note=document.createElement('span');
 note.textContent=[
  'Follow the amber bootprints around the left end of the table. Press E at the West beacon.',
  'The West lantern is lit. Follow the prints north to the second beacon.',
  'Two lanterns are lit. Head east to the last beacon.',
  'The trail leads home through the back of the tent.',
  'All three lanterns are lit. The night patrol can find its way home.'
 ][step];
 const close=document.createElement('button');
 close.textContent=step===4?'Finish':'Fold map';
 close.style.cssText='flex:none;color:#183b3c;background:#f3d69a;border:0;border-radius:6px;font:bold 16px Georgia;padding:10px 16px;cursor:pointer';
 close.onclick=()=>panel.close();panel.onclose=()=>panel.remove();
 canvas.style.cssText='display:block;width:100%;height:auto;position:static';
 row.append(note,close);panel.append(canvas,row);document.body.append(panel);
 document.exitPointerLock?.();panel.showModal();
}
