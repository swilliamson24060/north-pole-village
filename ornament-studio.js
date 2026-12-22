import {ornamentViewer} from './ornament-viewer.js';
import * as T from './vendor/three.module.js';
import {buildOrnamentRoom} from './ornament-room.js?v=gilt2';
import {createOrnament,updateOrnament,disposeOrnament,animateMiniature,FORMS,GLASS_COLORS,PATTERNS} from './ornament-forms.js?v=gilt2';
import {ORNAMENT_HOOK_X,ORNAMENT_HOOK_Y,ORNAMENT_PARCELS,atOrnamentWindow} from './ornament-layout.js?v=ornament-fixes-1';
import {createPostalMetalFinish} from './postal-metal.js';
import {createDoorCloser} from './door-closer.js?v=doors-1';
import {authoredWreath,authoredGift} from './authored-props.js';
import {frostGlass} from './stable-life.js?v=motion-3';

export function createOrnamentStudio(scene,x,z,obstacles,camera,notify,onHang=()=>{}){
 const root=new T.Group();root.name='Gilt & Glow · Ornament Studio';scene.add(root);
 const finish=createPostalMetalFinish(),room=buildOrnamentRoom(root,finish),{box,mesh,tube,lathe}=room.helpers,M=room.materials;root.position.set(x,0,z);
 const lights=[],windowPanes=[],doors=[],reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const obstacle=(xx,zz,w,d)=>{const o={x:x+xx,z:z+zz,w:w/2,d:d/2};obstacles.push(o);return o};
 obstacle(-5.75,0,.24,12);obstacle(0,-6,11.5,.24);obstacle(-5.025,6,1.45,.24);obstacle(1.675,6,8.15,.24);obstacle(5.75,-5.375,.24,1.25);obstacle(5.75,1.575,.24,8.85);
 for(const b of [[-.5,-.5,3.45,1.62],[-3.7,-5.48,2.8,.91],[3.7,-5.48,2.8,.91],[-5.13,0,.9,2.8],[5.08,-.7,.92,2.55],[-4.9,4.55,.85,.85]])obstacle(...b);
 const frost=frostGlass();for(const w of room.windows){const material=new T.MeshPhysicalMaterial({map:frost,color:'#dae2da',roughness:.3,transparent:true,opacity:.14,emissive:'#af9e76',emissiveIntensity:.05,side:T.DoubleSide,depthWrite:false});const pane=new T.Mesh(new T.ShapeGeometry(w.shape,24),material);pane.position.set(w.axis==='z'?w.c:w.fixed,0,w.axis==='z'?w.fixed:w.c);if(w.axis==='x')pane.rotation.y=Math.PI/2;pane.userData.excludeAO=true;root.add(pane);windowPanes.push({material,x:x+pane.position.x,z:z+pane.position.z})}
 for(const[xx,yy,zz,power,range]of [...room.lightPoints,[-.5,3.8,1.6,38,13],[-.5,3.8,-3,25,11]]){const l=new T.PointLight('#ffe2b8',power,range,1.7);l.position.set(xx,yy,zz);root.add(l);lights.push(l)}
 function door(xx,zz,yaw,openYaw){const pivot=new T.Group();root.add(pivot);pivot.position.set(xx,0,zz);pivot.rotation.y=yaw;
  box(1.87,3,.13,M.blue,.95,1.65,0,pivot);for(const side of [-1,1]){for(const u of [.13,1.77])box(.13,2.91,.05,M.oak,u,1.65,side*.085,pivot);for(const yy of [.25,1.27,2.98])box(1.67,.12,.05,M.oak,.95,yy,side*.085,pivot);for(const yy of [.76,2.12]){box(1.33,yy<1? .78:1.48,.05,M.red,.95,yy,side*.086,pivot);for(const u of [.27,1.63])box(.025,yy<1?.80:1.50,.025,M.ivory,u,yy,side*.12,pivot)}mesh(new T.SphereGeometry(.043,16,10),M.gold,1.67,1.36,side*.16,pivot);for(const yy of [.6,2.65])mesh(new T.CylinderGeometry(.028,.028,.19,12),M.gold,.045,yy,side*.09,pivot)}
  const collision=obstacle(xx,zz,.1,.1),closer=createDoorCloser({x:x+xx+Math.cos(yaw)*.95,z:z+zz-Math.sin(yaw)*.95,yaw,width:1.9});const d={pivot,xx,zz,yaw,openYaw,angle:yaw,open:false,collision,closer};doors.push(d);return d}
 const front=door(-4.30,6,0,-Math.PI*.54),side=door(5.75,-4.75,-Math.PI/2,0);authoredWreath(front.pivot,.95,2.25,.18,.29);
 const wallWreath=authoredWreath(root,-5.54,2.65,0,.44);wallWreath.rotation.y=Math.PI/2;
 const parcels=ORNAMENT_PARCELS.map(p=>authoredGift(root,p.x,p.y,p.z,p.scale,p.variant));let shadowVersion=0;const ready=Promise.all([wallWreath.userData.ready,...parcels.map(g=>g.userData.ready)]).then(()=>{shadowVersion++;return root});
 // Warm, folded tissue and fitted bauble boxes make the shelves feel in use.
 for(let i=0;i<4;i++){const xx=-1.55+i*.65;box(.48,.20,.45,M.red,xx,.49,-.49,root);box(.51,.035,.48,M.ivory,xx,.61,-.49,root);box(.035,.24,.46,M.gold,xx,.50,-.49,root)}

 const near=(p,xx,zz,r)=>Math.hypot(p.x-x-xx,p.z-z-zz)<r,nearFront=p=>near(p,-3.35,6,1.9),nearSide=p=>near(p,5.75,-3.8,1.9),nearBench=p=>near(p,-.65,1.65,1.55),nearWindow=p=>atOrnamentWindow(p,x,z);
 let config={shape:'round',color:'cranberry',pattern:'snowflake',initials:''},stage='idle',elapsed=0,working=null,audio=false,context=null;const hung=[],storageKey='north-pole-ornaments-v1';
 const brush=new T.Group();root.add(brush);box(.013,.33,.013,M.oak,0,0,0,brush);box(.025,.065,.018,M.gold,0,-.16,0,brush);mesh(new T.ConeGeometry(.018,.075,12),M.dark,0,-.225,0,brush).rotation.z=Math.PI;brush.visible=false;brush.traverse(o=>o.castShadow=false);
 // Sample the visible glass, with the bristle point at local y = -0.2625.
 const brushRay=new T.Raycaster(),brushOrigin=new T.Vector3(),inward=new T.Vector3();
 const axis=new T.Vector3(0,1,0),normal=new T.Vector3(),hits=[];
 function paintStroke(q){
  const {body,form}=working.userData;
  const a=.87*Math.sin(q*Math.PI*6);
  const y=T.MathUtils.lerp(form.bottom*.56,form.top*.62,stage==='painting'?q:1-q);
  brushOrigin.set(Math.sin(a),y,Math.cos(a));inward.set(-brushOrigin.x,0,-brushOrigin.z);
  body.updateWorldMatrix(true,false);
  brushRay.set(root.localToWorld(brushOrigin.add(working.position)),inward);
  hits.length=0;brushRay.intersectObject(body,false,hits);
  if(!hits.length){brush.visible=false;return}
  normal.copy(hits[0].normal??hits[0].face.normal).normalize();
  brush.quaternion.setFromUnitVectors(axis,normal);
  brush.position.copy(root.worldToLocal(hits[0].point)).addScaledVector(normal,.263);
 }
 const paintFrom=new T.Color('#d5d9cf'),paintTo=new T.Color();
 function clearWorking(){if(working){disposeOrnament(working);working=null}}
 function preview(){if(working)updateOrnament(working,config);else working=createOrnament(config,finish.brass.envMap);paintTo.copy(working.userData.glass.color);working.position.set(-.65,1.25-FORMS[config.shape].bottom,-.6);root.add(working);working.userData.glass.opacity=.48;working.userData.cap.visible=false;working.userData.paint.opacity=0}
 const heldScene=new T.Scene(),heldCamera=new T.PerspectiveCamera(65,camera.aspect,.05,10);heldScene.add(new T.HemisphereLight('#fff2d7','#6a7069',2));const hl=new T.DirectionalLight('#fff1c7',3);hl.position.set(-2,3,4);heldScene.add(hl);
 function carry(){working.removeFromParent();heldScene.add(working);working.position.set(.08,-.16,-.85);working.scale.setScalar(.72);working.rotation.set(0,.2,0);stage='carrying';brush.visible=false}
 function chime(){if(!audio)return;try{context??=new AudioContext();context.resume();[784,988,1175].forEach((f,i)=>{const o=context.createOscillator(),g=context.createGain();o.type='sine';o.frequency.value=f;o.connect(g);g.connect(context.destination);const at=context.currentTime+i*.12;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.035,at+.02);g.gain.exponentialRampToValueAtTime(.0001,at+1.3);o.start(at);o.stop(at+1.4)})}catch{}}
 function hang(c,save=true){
  let slot=Number.isInteger(c.hook)&&c.hook>=0&&c.hook<4&&!hung.some(h=>h.slot===c.hook)?c.hook:ORNAMENT_HOOK_X.findIndex((_,i)=>!hung.some(h=>h.slot===i));if(hung.length===4){const [old]=hung.splice(Math.max(0,hung.findIndex(h=>h.slot===c.hook)),1);slot=old.slot;disposeOrnament(old.o);old.anchor.traverse(o=>o.geometry?.dispose());old.anchor.removeFromParent()}
  const anchor=new T.Group();root.add(anchor);const o=createOrnament(c,finish.brass.envMap,{miniature:true});const cordLength=.18;o.position.y=-cordLength-(o.userData.form.top+.139);o.rotation.y=Math.PI;anchor.add(o);tube([[0,0,0],[0,-cordLength,0]],.0035,M.gold,anchor);hung.push({anchor,o,c:{...c,hook:slot},slot});anchor.position.set(ORNAMENT_HOOK_X[slot],ORNAMENT_HOOK_Y,5.70);
  if(save){try{localStorage.setItem(storageKey,JSON.stringify(hung.map(h=>h.c)))}catch{}}return o;
 }
 try{const saved=JSON.parse(localStorage.getItem(storageKey)||'[]');if(Array.isArray(saved))saved.slice(-4).forEach(c=>{if(FORMS[c.shape]&&GLASS_COLORS.some(v=>v[0]===c.color)&&PATTERNS.some(v=>v[0]===c.pattern))hang({...c,initials:String(c.initials||'').replace(/[^A-Za-z]/g,'').toUpperCase().slice(0,2)},false)})}catch{}
 const panel=document.createElement('dialog');panel.id='ornamentChoices';panel.style.cssText='width:min(400px,calc(100vw - 40px));margin:7vh 24px auto auto;padding:24px;background:#163b40ed;color:#f4e4be;border:1px solid #b69c65;border-radius:16px;max-height:82vh;overflow:auto';
 panel.innerHTML=`<form method="dialog"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0;font-family:Georgia">Your winter ornament</h2><button value="cancel" aria-label="Close ornament choices">✕</button></div><p>Choose a glass shape and a little golden decoration.</p><label>Glass shape<select name="shape" aria-label="Glass shape">${Object.entries(FORMS).map(([k,v])=>`<option value="${k}">${v.label}</option>`).join('')}</select></label><label>Glass color<select name="color" aria-label="Glass color">${GLASS_COLORS.map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select></label><label>Painted decoration<select name="pattern" aria-label="Painted decoration">${PATTERNS.map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select></label><label>Your initials <small>(optional)</small><input name="initials" maxlength="2" autocomplete="off" placeholder="AB" aria-label="Your initials, optional"></label><p style="line-height:1.5">Your ornament is painted, gilded and capped at the bench. Then carry it to the front window and press E or choose Hang ornament.</p><button type="submit" value="begin" style="width:100%">Begin decorating</button></form>`;
 const hangButton=document.createElement('button');hangButton.id='hangOrnament';hangButton.textContent='Hang ornament · E';hangButton.hidden=true;hangButton.style.cssText='position:fixed;left:50%;bottom:88px;transform:translateX(-50%);z-index:8;padding:14px 24px;background:#244d4c;color:#ffe9b5;border:1px solid #d5b475;border-radius:10px;font-size:18px;box-shadow:0 4px 24px #061a28aa';document.body.append(hangButton);
 const viewer=ornamentViewer(hung,slot=>notify(finishHang(slot).message));
 function finishHang(slot){
  if(hung.length===4 && slot===undefined){viewer.open(true);return {message:'All hooks are full. Choose a piece to replace or keep carrying yours.'}}
  hang({...config,hook:slot});clearWorking();stage='idle';hangButton.hidden=true;chime();onHang();return{message:'Your ornament is hanging from its window hook. A tiny snowy village wakes inside it.',discover:'Ornament Studio'}}
 hangButton.onclick=()=>{if(stage==='carrying'&&nearWindow(camera.position)){notify(finishHang().message);document.querySelector('#world canvas')?.focus({preventScroll:true})}};
 const style=document.createElement('style');style.textContent='#ornamentChoices label{display:block;margin:16px 0;font-size:16px}#ornamentChoices select,#ornamentChoices input{display:block;width:100%;box-sizing:border-box;margin-top:7px;padding:10px;font:inherit;color:#f4e4be;background:#24494e;border:1px solid #8a967e;border-radius:7px}#ornamentChoices::backdrop{background:#071e2933}';document.head.append(style);document.body.append(panel);
 panel.addEventListener('input',()=>{for(const k of ['shape','color','pattern'])config[k]=panel.querySelector(`[name=${k}]`).value;config.initials=panel.querySelector('[name=initials]').value.replace(/[^a-z]/gi,'').toUpperCase().slice(0,2);preview()});
 panel.addEventListener('close',()=>{if(panel.returnValue==='begin'){stage='painting';elapsed=0;notify('Painting, gilding, then fitting the cap · Your ornament will be ready to carry.')}else{clearWorking();stage='idle'}});
 function choose(){for(const k of ['shape','color','pattern','initials'])panel.querySelector(`[name=${k}]`).value=config[k];preview();document.exitPointerLock?.();panel.returnValue='cancel';panel.showModal()}
 function activityPrompt(p){
  if(stage==='carrying')return nearWindow(p)?'E · Hang ornament on a window hook':'Carry your finished ornament to the front window sign · E to hang it';
  if(['painting','gilding','capping'].includes(stage))return nearBench(p)||nearWindow(p)?`${stage==='painting'?'Painting the glass':stage==='gilding'?'Adding the gold decoration':'Fitting the brass cap'} · Your ornament will be ready to carry shortly`:null;
  if(nearWindow(p)&&hung.length&&stage==='idle')return 'E · Inspect your winter ornaments';
  if(nearWindow(p))return 'E · How to hang an ornament at this window';
  if(nearBench(p))return 'E · Choose and make your own ornament';return null;
 }
 document.documentElement.dataset.ornamentStudio='ready';
 return{root,x,z,windowPanes,ready,get shadowVersion(){return shadowVersion},get shadowsAnimating(){return doors.some(d=>Math.abs(d.angle-(d.open?d.openYaw:d.yaw))>.001)},inside:p=>Math.abs(p.x-x)<5.6&&Math.abs(p.z-z)<5.85,atEntrance:p=>near(p,-3.35,10,7),containsFootprint:(xx,zz)=>Math.abs(xx-x)<7&&Math.abs(zz-z)<7.2,underRoof:(xx,zz)=>Math.abs(xx-x)<6.35&&Math.abs(zz-z)<6.6,
 setAudioEnabled(v){audio=v},prompt(p){if(nearFront(p))return `E · ${front.open?'Close':'Open'} the ornament studio door`;if(nearSide(p))return `E · ${side.open?'Close':'Open'} the studio side door`;return activityPrompt(p)},
 interact(p){const d=nearFront(p)?front:nearSide(p)?side:null;if(d){d.open=!d.open;d.closer.reset();return{message:d.open?'Gilt & Glow · Come in and make a little winter keepsake.':'The studio door closes gently.'}}if(stage==='carrying'&&nearWindow(p))return finishHang();if(nearBench(p)){if(stage==='idle'){choose();return{message:'Choose your glass and gilded decoration.'}}if(stage==='baseReady'){stage='gilding';elapsed=0;return{message:'Fine golden lines, painted one careful stroke at a time.'}}if(stage==='finished'){stage='capping';elapsed=0;return{message:'Fit the scalloped brass cap, then carry your ornament to the front window.'}}return{message:stage==='carrying'?'Bring your finished ornament to the front window.':'Give the paint a moment to settle.'}}if(nearWindow(p)){if(stage==='idle'&&hung.length){viewer.open();return {message:'Turn the glass to see the miniature village.'}}return{message:stage==='idle'?'Make an ornament at the decorating bench, carry it to this sign, then press E or choose Hang ornament.':'Your ornament is being finished at the bench. When it appears in your hands, bring it here and press E.'}}return null},
 update(dt,t,p){for(const l of lights)l.visible=Math.hypot(p.x-x,p.z-z)<38;for(const d of doors){d.open=d.closer.update(dt,p,d.open);d.angle=T.MathUtils.damp(d.angle,d.open?d.openYaw:d.yaw,7,dt);d.pivot.rotation.y=d.angle;const co=Math.cos(d.angle),si=Math.sin(d.angle);d.collision.x=x+d.xx+co*.95;d.collision.z=z+d.zz-si*.95;d.collision.w=(Math.abs(co)*1.9+Math.abs(si)*.13)/2;d.collision.d=(Math.abs(si)*1.9+Math.abs(co)*.13)/2}
  if(working&&['painting','gilding','capping'].includes(stage)){elapsed+=dt;const duration=stage==='painting'?3:stage==='gilding'?4:1.5,q=Math.min(1,elapsed/duration);brush.visible=stage!=='capping'&&!reduced.matches;if(brush.visible)paintStroke(q);if(stage==='painting')working.userData.glass.color.lerpColors(paintFrom,paintTo,q);if(stage==='gilding')working.userData.paint.opacity=q;if(stage==='capping'){working.userData.cap.visible=true;working.userData.cap.position.y=working.userData.form.top+(1-q)*.22}if(q===1){brush.visible=false;if(stage==='painting'){stage='gilding';elapsed=0;notify('The glass is colored · Now adding the gilded decoration.')}else if(stage==='gilding'){stage='capping';elapsed=0;notify('The decoration is finished · Fitting its brass cap.')}else{carry();notify('Your ornament is ready · Walk to the front window sign and press E or choose Hang ornament.')}}}
  hangButton.hidden=!(stage==='carrying'&&nearWindow(p)&&!document.querySelector('dialog[open]'));
  const nearby=Math.hypot(p.x-x,p.z-z)<22;for(const h of hung){h.anchor.rotation.z=reduced.matches?0:Math.sin(t*.00045+h.anchor.position.x)*.012;if(nearby)animateMiniature(h.o,t,reduced.matches)}document.documentElement.dataset.ornamentStage=stage;document.documentElement.dataset.ornamentFrontDoor=front.open?'open':'closed';document.documentElement.dataset.ornamentSideDoor=side.open?'open':'closed';document.documentElement.dataset.ornamentCount=String(hung.length);
 },renderOverlay(renderer){if(viewer.render(renderer,camera.aspect))return;if(stage!=='carrying'||!working)return;heldCamera.aspect=camera.aspect;heldCamera.updateProjectionMatrix();const old=renderer.autoClear;renderer.autoClear=false;renderer.clearDepth();renderer.render(heldScene,heldCamera);renderer.autoClear=old}
 };
}
