import {dressPost} from './postal-details.js?v=2';
import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/addons/loaders/GLTFLoader.js';
import {RoundedBoxGeometry} from './vendor/addons/geometries/RoundedBoxGeometry.js';
import {authoredGift,authoredWreath} from './authored-props.js?v=stable-3';
import {frostGlass} from './stable-life.js?v=motion-3';
import {createPostalSurprise} from './post-office-surprise.js?v=instruments-1';
import {pbr} from './materials.js';
import {createPostalMetalFinish} from './postal-metal.js';

import {createDoorCloser} from './door-closer.js?v=doors-1';

export const postOfficeFootprint=(x,z)=>(xx,zz)=>Math.abs(xx-x)<7.2&&Math.abs(zz-z)<7.3;
export function createPostOffice(scene,x,z,obstacles,camera,notify=()=>{}){
 const root=new T.Group();root.position.set(x,0,z);scene.add(root);
 const loader=new GLTFLoader(),windowPanes=[],lamps=[],doors=[];
 const instrumentFinish=createPostalMetalFinish();
 let loaded=0,state='ready',started=0,inked=false,sent=0,postingStart=null;
 try{sent=Number(localStorage.getItem('north-pole-letters-sent'))||0}catch{}
 const iron=new T.MeshStandardMaterial({color:'#364641',roughness:.65,metalness:.5}),brass=new T.MeshStandardMaterial({color:'#b79c62',roughness:.4,metalness:.72}),oak=pbr('wood','#a78e64',1);
 function mesh(g,m,xx,yy,zz,parent=root){const o=new T.Mesh(g,m);o.position.set(xx,yy,zz);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
 function box(w,h,d,m,xx,yy,zz,parent=root){return mesh(new RoundedBoxGeometry(w,h,d,3,.012),m,xx,yy,zz,parent)}
 function load(name){return loader.loadAsync(`./models/post-office/${name}.glb?v=instruments-1`).then(g=>{
  const basic=new Map();g.scene.traverse(o=>{if(!o.isMesh)return;o.castShadow=o.receiveShadow=true;for(const m of(Array.isArray(o.material)?o.material:[o.material])){
   if(m.map)m.map.anisotropy=8;
   instrumentFinish.apply(m);
   if(m.name==='Post honey oak'||m.name==='Post dark oak'){m.color.multiplyScalar(1.7);m.normalScale?.set(.15,.15)}
   if(m.name==='Post painted pine'){m.roughnessMap=null;m.roughness=.86;m.normalScale?.set(.10,.10)}
   if(m.name==='Post weathered brick'){m.color.setRGB(1.3,1.18,1.08);m.normalScale?.set(.22,.22)}
   if(m.name==='Post cranberry enamel'){m.roughness=.52;m.metalness=.15}
   if(m.name==='Post rubbed brass'){m.roughnessMap=null;m.roughness=.56}
   if(m.name==='Post limestone'){m.normalScale?.set(.08,.08);m.roughnessMap=null;m.roughness=.97}
   if(m.name==='Post lantern panes'){if(!basic.has(m))basic.set(m,new T.MeshBasicMaterial({color:'#d9bf8c'}));o.material=basic.get(m)}
  }});loaded++;document.documentElement.dataset.postOffice=loaded===3?'ready':'loading';return g.scene;
 }).catch(error=>{document.documentElement.dataset.postOffice='failed';console.error(`The post office could not load ${name}.`,error);return null})}
 dressPost(root,brass);
 const architecture=load('architecture').then(model=>{if(model)root.add(model)}),furniture=load('furniture').then(model=>{if(model)root.add(model)});
 function obstacle(xx,zz,w,d){const o={x:x+xx,z:z+zz,w:w/2,d:d/2};obstacles.push(o);return o}
 for(const b of [[-4.275,4.43,1.85,.22],[1.875,4.43,6.65,.22],[0,-4.43,10.4,.22],[-5.09,0,.22,8.86],[5.09,-3.84,.22,1.18],[5.09,1.54,.22,5.78],[1.6,-.96,5.3,.85],[1.15,-3.82,6.4,.78],[-4.33,-.55,.78,2.0],[-3.75,1.70,.70,.70],[-2.38,-3.6,.65,.56],[-3.27,-2.55,.65,.56],[4.3,2.26,.95,1.9]])obstacle(...b);
 const doorAsset=load('door');
 function door(xx,zz,baseYaw,openYaw){
  const pivot=new T.Group();pivot.position.set(xx,0,zz);pivot.rotation.y=baseYaw;root.add(pivot);
  const collision=obstacle(xx,zz,.15,.15);collision.isBlocked=()=>true;
  const closer=createDoorCloser({x:x+xx+Math.cos(baseYaw)*.95,z:z+zz-Math.sin(baseYaw)*.95,yaw:baseYaw,width:1.9});const d={pivot,baseYaw,openYaw,open:false,angle:baseYaw,collision,xx,zz,closer};doors.push(d);doorAsset.then(model=>{if(model)pivot.add(model.clone(true))});return d;
 }
 const front=door(-3.35,4.43,0,-Math.PI*.54),exit=door(5.09,-3.25,-Math.PI/2,0);
 authoredWreath(front.pivot,.95,2.14,.16,.34);
 const pushbar=box(.95,.035,.05,brass,.95,1.35,.12,exit.pivot);
 for(const xx of [.47,1.43])box(.035,.12,.10,iron,xx,1.35,.10,exit.pivot);
 const ready=Promise.all([architecture,furniture,doorAsset]);

 const frost=frostGlass();
 function window(xx,yy,zz,w,h,yaw=0){
  const material=new T.MeshPhysicalMaterial({map:frost,color:'#bbcfcf',roughness:.36,metalness:0,transparent:true,opacity:.55,emissive:'#bd9a66',emissiveIntensity:.28,side:T.DoubleSide,depthWrite:false});
  const pane=mesh(new T.PlaneGeometry(w,h),material,xx,yy,zz);pane.rotation.y=yaw;pane.castShadow=false;
  windowPanes.push({material,x:x+xx,z:z+zz});
 }
 window(-4.15,1.80,4.43,.98,1.48);window(1.15,1.825,4.43,1.58,1.73);window(3.25,1.825,4.43,1.58,1.73);window(-3.4,2.125,-4.43,1.58,1.43);window(-5.09,1.925,-.2,1.78,1.63,Math.PI/2);window(5.09,1.925,1.7,1.78,1.63,-Math.PI/2);
 for(const [xx,yy,zz,power,range]of [[1.9,2.53,1.3,13,9],[1.8,2.5,-2.2,13,8],[-2.8,2.52,.3,10,7],[-3.8,2.75,5.25,4,5],[-1.0,2.75,5.25,4,5]]){
  const l=new T.PointLight('#ffe4b7',power,range,1.9);l.position.set(xx,yy,zz);root.add(l);lamps.push(l);
 }
 // A few supported parcels: on the weighing pan, trolley, and sheltered porch crate.
 authoredGift(root,1.62,1.505,-.96,.28,2);authoredGift(root,4.30,.50,1.74,.48,0);authoredGift(root,4.30,.50,2.43,.58,1);
 box(1.16,.50,.85,oak,3.65,.35,5.05);authoredGift(root,3.46,.60,5.05,.45,2);authoredGift(root,3.97,.60,5.05,.36,3);obstacle(3.65,5.05,1.2,.9);

 function letterTexture(stamped){
  const c=document.createElement('canvas');c.width=1024;c.height=640;const g=c.getContext('2d');g.fillStyle='#e9dfc4';g.fillRect(0,0,1024,640);
  g.strokeStyle='#c7b89a';g.lineWidth=3;g.beginPath();g.moveTo(6,6);g.lineTo(512,290);g.lineTo(1018,6);g.moveTo(6,634);g.lineTo(300,390);g.moveTo(1018,634);g.lineTo(724,390);g.stroke();
  g.fillStyle='#3f584b';g.textAlign='center';g.font='italic 68px Georgia';g.fillText('For Santa Claus',512,370);g.font='32px Georgia';g.fillText('CHRISTMAS VILLAGE',512,438);g.font='bold 37px Georgia';g.fillText('NORTH POLE',512,492);
  g.fillStyle='#466550';g.fillRect(826,42,140,170);g.strokeStyle='#b59a60';g.lineWidth=8;g.strokeRect(826,42,140,170);g.fillStyle='#e6dcc0';
  for(let j=0;j<4;j++){const yy=75+j*24,w=20+j*12;g.beginPath();g.moveTo(895,yy-20);g.lineTo(895-w,yy+31);g.lineTo(895+w,yy+31);g.fill()}
  g.font='15px Georgia';g.fillText('NORTH POLE POST',896,200);
  if(stamped){g.save();g.translate(771,173);g.rotate(-.18);g.strokeStyle='#a04c40';g.fillStyle='#a04c40';g.lineWidth=5;for(const r of [89,72]){g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.stroke()}g.font='bold 20px Georgia';g.fillText('NORTH POLE',0,-24);g.font='bold 29px Georgia';g.fillText('24 DEC',0,14);g.font='17px Georgia';g.fillText('EXPRESS',0,43);for(let j=0;j<4;j++){g.beginPath();for(let k=0;k<40;k++){const px=60+k*5,py=-45+j*25+Math.sin(k*.45)*5;k?g.lineTo(px,py):g.moveTo(px,py)}g.stroke()}g.restore()}
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8;return texture;
 }
 const plainLetter=letterTexture(false),stampedLetter=letterTexture(true);
 const letterMaterial=new T.MeshBasicMaterial({map:plainLetter,side:T.DoubleSide});
 const worldLetter=mesh(new T.PlaneGeometry(.28,.18),letterMaterial,0,1.252,-.78);worldLetter.rotation.x=-Math.PI/2;worldLetter.castShadow=false;
 const heldScene=new T.Scene(),heldCamera=new T.PerspectiveCamera(camera.fov,camera.aspect,.01,5);
 const heldMaterial=new T.MeshBasicMaterial({map:stampedLetter,side:T.DoubleSide,transparent:true,depthTest:false,depthWrite:false,toneMapped:false});
 const heldLetter=new T.Mesh(new T.PlaneGeometry(.28,.18),heldMaterial);heldLetter.position.set(.22,-.12,-.60);heldLetter.rotation.z=-.12;heldLetter.renderOrder=5;heldLetter.visible=false;heldLetter.userData.excludeAO=true;heldScene.add(heldLetter);
 const travellingLetter=new T.Mesh(new T.PlaneGeometry(.28,.18),new T.MeshBasicMaterial({map:stampedLetter,side:T.DoubleSide}));travellingLetter.visible=false;travellingLetter.castShadow=false;scene.add(travellingLetter);
 const stamp=new T.Group();stamp.position.set(0,1.25,-1.13);root.add(stamp);
 mesh(new T.CylinderGeometry(.038,.038,.022,40),brass,0,.014,0,stamp);mesh(new T.CylinderGeometry(.033,.033,.010,40),iron,0,-.001,0,stamp);
 const profile=[[.021,.025],[.023,.046],[.017,.08],[.032,.115],[.032,.142],[.016,.16],[0,.164]].map(a=>new T.Vector2(...a));mesh(new T.LatheGeometry(profile,40),oak,0,0,0,stamp);
 const flap=new T.Group();flap.position.set(-3.75,1.418,2.054);root.add(flap);const flapVertices=[],flapIndices=[];
 for(let j=0;j<2;j++)for(let i=0;i<=20;i++){const u=-.164+i/20*.328;flapVertices.push(u,-j*.060,Math.sqrt(.34**2-u*u)-.34);if(!j&&i<20){const a=i;flapIndices.push(a,a+1,a+22,a,a+22,a+21)}}
 const flapGeometry=new T.BufferGeometry();flapGeometry.setAttribute('position',new T.Float32BufferAttribute(flapVertices,3));flapGeometry.setIndex(flapIndices);flapGeometry.computeVertexNormals();const flapMaterial=brass.clone();flapMaterial.side=T.DoubleSide;mesh(flapGeometry,flapMaterial,0,0,0,flap);
 const acknowledgement=document.createElement('canvas');acknowledgement.width=640;acknowledgement.height=280;const ack=acknowledgement.getContext('2d'),ackMap=new T.CanvasTexture(acknowledgement);ackMap.colorSpace=T.SRGBColorSpace;
 const card=mesh(new T.PlaneGeometry(.60,.26),new T.MeshStandardMaterial({map:ackMap,roughness:1}),-.65,1.55,-1.30);box(.64,.30,.025,oak,-.65,1.55,-1.32);
 const holderProfile=[[0,0],[.10,0],[.11,.012],[.07,.03],[.014,.04],[.012,.17]].map(a=>new T.Vector2(...a));mesh(new T.LatheGeometry(holderProfile,40),brass,-.65,1.242,-1.33);
 function receipt(){ack.fillStyle='#ede2c4';ack.fillRect(0,0,640,280);ack.textAlign='center';ack.fillStyle='#3e5b4e';ack.font='bold 37px Georgia';ack.fillText('LETTERS FOR SANTA',320,73);ack.font='27px Georgia';ack.fillText(sent?`${sent} LETTER${sent===1?'':'S'} POSTED WITH CARE`:'WRITE · STAMP · SEND',320,142);ack.font='italic 23px Georgia';ack.fillText('A little kindness goes a long way.',320,207);ackMap.needsUpdate=true}receipt();
 const surprise=createPostalSurprise(root,heldScene,camera,{x,z,brass,iron,oak,bellBrass:instrumentFinish.brass,getSent:()=>sent,notify});
 function report(){document.documentElement.dataset.postLetter=state;document.documentElement.dataset.lettersSent=String(sent)}report();
 const local=p=>({x:p.x-x,z:p.z-z});
 function near(p,xx,zz,r){const q=local(p);return Math.hypot(q.x-xx,q.z-zz)<r}
 const inside=p=>{const q=local(p);return Math.abs(q.x)<4.99&&Math.abs(q.z)<4.33};
 const nearFront=p=>near(p,-2.4,4.65,2.25),nearExit=p=>near(p,5.2,-2.3,2.2),nearStamp=p=>near(p,0,.05,1.65)&&inside(p),nearBox=p=>near(p,-3.75,2.6,1.20)&&inside(p);
 function beginSend(){camera.updateMatrixWorld(true);postingStart={position:heldLetter.position.clone().applyMatrix4(camera.matrixWorld),rotation:camera.getWorldQuaternion(new T.Quaternion()).multiply(heldLetter.quaternion)};travellingLetter.position.copy(postingStart.position);travellingLetter.quaternion.copy(postingStart.rotation);travellingLetter.visible=true;heldLetter.visible=false;state='sending';started=performance.now();report()}
 return{root,ready,x,z,windowPanes,inside,
  renderOverlay(renderer){if(!heldLetter.visible&&!surprise.reading)return;const carrying=heldLetter.visible;if(surprise.reading)heldLetter.visible=false;const availableHalfWidth=.60*Math.tan(T.MathUtils.degToRad(camera.fov/2))*camera.aspect;heldLetter.position.x=Math.min(.22,Math.max(0,availableHalfWidth-.165));if(heldCamera.aspect!==camera.aspect){heldCamera.aspect=camera.aspect;heldCamera.updateProjectionMatrix()}const autoClear=renderer.autoClear;renderer.autoClear=false;renderer.clearDepth();renderer.render(heldScene,heldCamera);renderer.autoClear=autoClear;heldLetter.visible=carrying;},
  containsFootprint:postOfficeFootprint(x,z),
  underRoof(xx,zz){const lx=xx-x,lz=zz-z;return(Math.abs(lx)<5.9&&Math.abs(lz)<5.3)||(lx>-4.4&&lx<-.3&&lz>4.3&&lz<6.2)},
  setAudioEnabled(value){surprise.setAudioEnabled(value)},
  prompt(p){
   const surprisePrompt=surprise.prompt(p);if(surprisePrompt)return surprisePrompt;
   if(nearBox(p))return state==='carrying'?'E · Post your stamped letter':state==='sending'?'Your letter is slipping into the postbox…':state==='sent'?'Letter posted · Try the little service bell at the counter':'Stamp a letter at the counter, then bring it here';
   if(nearStamp(p))return state==='ready'||state==='sent'?'E · Stamp a letter for Santa':state==='stamping'?'The postmark is drying…':'Take your stamped letter to the red postbox';
   if(nearFront(p))return `E · ${front.open?'Close':'Open'} the post office door`;
   if(nearExit(p))return `E · ${exit.open?'Close':'Open'} the courtyard exit`;
   if(inside(p)&&state==='carrying')return 'Your letter is stamped · Find the red postbox beside the writing desk';
   return null;
  },
  interact(p){
   const surpriseAction=surprise.interact(p);if(surpriseAction)return surpriseAction;
   if(nearBox(p)){if(state==='carrying'){beginSend();return{message:'Your stamped letter slips into the postbox for Santa.',discover:'Christmas Post Office'}}return{message:state==='sending'?'Your letter is passing through the posting slot.':state==='sent'?'Your letter is on its way to Santa. The counter has more stationery.':'Stamp a letter at the counter before posting it.'}}
   if(nearStamp(p)){if(state==='ready'||state==='sent'){state='stamping';started=performance.now();inked=false;letterMaterial.map=plainLetter;worldLetter.visible=true;report();return{message:'A North Pole postmark, pressed by hand. Take your letter to the red postbox.'}}return{message:state==='stamping'?'Let the postmark dry for a moment.':'Your letter is already stamped. Bring it to the red postbox.'}}
   const d=nearFront(p)?front:nearExit(p)?exit:null;
   if(d){d.closer.reset();d.open=!d.open;return{message:d.open?'The post office door swings open.':'The post office door closes gently.'}}
   return null;
  },
  update(dt,t,p){
   surprise.update(dt,t);
   const active=Math.hypot(p.x-x,p.z-z)<75;for(const l of lamps)l.visible=active;
   for(const d of doors){d.open=d.closer.update(dt,p,d.open);d.angle=T.MathUtils.damp(d.angle,d.open?d.openYaw:d.baseYaw,7,dt);d.pivot.rotation.y=d.angle;const co=Math.cos(d.angle),si=Math.sin(d.angle);d.collision.x=x+d.xx+co*.95;d.collision.z=z+d.zz-si*.95;d.collision.w=(Math.abs(co)*1.9+Math.abs(si)*.14)/2;d.collision.d=(Math.abs(si)*1.9+Math.abs(co)*.14)/2}
   if(state==='stamping'){
    const age=(t-started)/1000;const ease=a=>T.MathUtils.smoothstep(a,0,1);
    const lift=age<.25?ease(age/.25):age<.52?1-ease((age-.25)/.27):age<.65?0:age<.90?ease((age-.65)/.25):1-ease((age-.90)/.25);
    stamp.position.y=1.25+.14*lift;const press=age<.90?ease(age/.25):1-ease((age-.90)/.25);stamp.position.z=T.MathUtils.lerp(-1.13,-.821,press);stamp.position.x=.070*press;
    if(age>=.52&&!inked){inked=true;letterMaterial.map=stampedLetter;letterMaterial.needsUpdate=true}
    if(age>=1.20){state='carrying';worldLetter.visible=false;heldLetter.visible=true;stamp.position.set(0,1.25,-1.13);report()}
   }
   if(state==='sending'){
    const age=(t-started)/1000,approach=T.MathUtils.smoothstep(age,0,.65),through=T.MathUtils.smoothstep(age,.65,1.45);
    const target=new T.Vector3(x-3.75,1.38,z+2.28-.62*through);
    travellingLetter.position.lerpVectors(postingStart.position,target,approach);travellingLetter.position.y+=Math.sin(Math.PI*approach)*.06;
    travellingLetter.quaternion.slerpQuaternions(postingStart.rotation,new T.Quaternion().setFromEuler(new T.Euler(-Math.PI/2,0,0)),approach);
    if(age>=1.48){travellingLetter.visible=false;state='sent';sent++;try{localStorage.setItem('north-pole-letters-sent',String(sent))}catch{}receipt();report()}
   }
   flap.rotation.x=T.MathUtils.damp(flap.rotation.x,state==='sending'?1.2:0,8,dt);
   document.documentElement.dataset.postFrontDoor=front.open?'open':'closed';document.documentElement.dataset.postCourtyardDoor=exit.open?'open':'closed';
  }
 };
}
