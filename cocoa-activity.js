import {winterGlobe} from './cafe-globe.js?v=2';
import * as T from './vendor/three.module.js';
import {RoundedBoxGeometry} from './vendor/addons/geometries/RoundedBoxGeometry.js';

export function createCocoaActivity(root,camera,{x,z,metal,notify=()=>{}}){
 let state='ready',started=0,filled=0,audioEnabled=false,audio=null,cups=0,flightStart=null;
 try{cups=Number(localStorage.getItem('north-pole-cocoa-cups'))||0}catch{}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const porcelain=new T.MeshStandardMaterial({color:'#477468',roughness:.24}),chocolate=new T.MeshStandardMaterial({color:'#58372c',roughness:.27}),vanilla=new T.MeshStandardMaterial({color:'#e7dfc9',roughness:.87}),wood=new T.MeshStandardMaterial({color:'#856447',roughness:.74});
 function mesh(g,m,xx,yy,zz,parent=root){const o=new T.Mesh(g,m);o.position.set(xx,yy,zz);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
 function lathe(profile,m,parent){return mesh(new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),64),m,0,0,0,parent)}
 function tube(points,r,m,parent){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v))),48,r,8,false),m,0,0,0,parent)}
 const mistCanvas=document.createElement('canvas');mistCanvas.width=mistCanvas.height=64;const mc=mistCanvas.getContext('2d'),gradient=mc.createRadialGradient(32,32,0,32,32,32);gradient.addColorStop(0,'rgba(231,226,211,.8)');gradient.addColorStop(.35,'rgba(231,226,211,.3)');gradient.addColorStop(1,'rgba(231,226,211,0)');mc.fillStyle=gradient;mc.fillRect(0,0,64,64);const mistMap=new T.CanvasTexture(mistCanvas);
 // Underglaze decoration wrapped around the straight portion of the cup.
 const band=document.createElement('canvas');band.width=1536;band.height=272;
 const q=band.getContext('2d');q.fillStyle='#37675d';q.fillRect(0,0,1536,272);
 for(const y of [8,252]){q.fillStyle='#dcb875';q.fillRect(0,y,1536,7)}
 for(let i=0;i<12;i++){
  q.save();q.translate(64+128*i,136);q.strokeStyle='#fff0cf';q.lineWidth=6;q.lineCap='round';
  if(i%2===0){
   for(let n=0;n<6;n++){
    q.rotate(Math.PI/3);q.beginPath();q.moveTo(0,0);q.lineTo(0,61);
    q.moveTo(-16,47);q.lineTo(0,30);q.lineTo(16,47);q.stroke();
   }
  }else{
   q.fillStyle='#f6e8c4';q.fillRect(-4,-45,8,111);
   for(let j=0;j<4;j++){
    const y=-66+j*26,r=21+j*9;
    q.beginPath();q.moveTo(0,y);q.lineTo(r,y+39);q.lineTo(-r,y+39);q.fill();
   }
  }
  q.restore();
 }
 const motif=new T.CanvasTexture(band);motif.colorSpace=T.SRGBColorSpace;motif.anisotropy=8;
 const glaze=new T.MeshStandardMaterial({map:motif,roughness:.25});
 function mug(){
  const group=new T.Group();
  lathe([[0,0],[.085,0],[.108,.03],[.11,.18],[.103,.21],[.094,.21],[.091,.04],[0,.026]],porcelain,group);
  mesh(new T.CylinderGeometry(.11055,.109, .12,64,1,true),glaze,0,.105,0,group);
  mesh(new T.TorusGeometry(.151,.002,8,64),metal,0,.005,0,group).rotation.x=Math.PI/2;
  tube([[.103,.17,0],[.174,.18,0],[.18,.065,0],[.103,.05,0]],.012,porcelain,group);
  const rim=mesh(new T.TorusGeometry(.099,.0025,8,80),metal,0,.211,0,group);rim.rotation.x=Math.PI/2;
  lathe([[0,-.022],[.14,-.022],[.16,-.010],[.16,.003],[.11,.008],[0,-.006]],porcelain,group);
  const liquid=mesh(new T.CylinderGeometry(.093,.093,.004,64),chocolate,0,.045,0,group);
  const sweets=[];
  for(const [i,xx]of [-.040,.037,0].entries()){const o=mesh(new RoundedBoxGeometry(.046,.040,.042,4,.010),vanilla,xx,.190,i===2?-.039:.021,group);o.rotation.set(.10*i,.65*i,.08*i);o.visible=false;sweets.push(o)}
  const steam=[];for(let i=0;i<10;i++){const m=new T.SpriteMaterial({map:mistMap,transparent:true,opacity:0,depthWrite:false});const o=new T.Sprite(m);o.userData.excludeAO=true;group.add(o);steam.push(o)}
  group.userData={liquid,sweets,steam};return group;
 }
 const counterPosition=new T.Vector3(1.7,1.275,-2.18),tablePosition=new T.Vector3(-3.45,.962,1.50);
 const stirPosition=new T.Vector3(1.22,1.275,-2.235);
 const cup=mug();cup.name="Winter porcelain";cup.position.copy(counterPosition);root.add(cup);
 const heldScene=new T.Scene(),heldCamera=new T.PerspectiveCamera(camera.fov,camera.aspect,.01,4),held=mug();held.position.set(0,-.23,-.64);held.rotation.x=.13;held.visible=false;heldScene.add(held);heldScene.add(new T.HemisphereLight('#ffe9c6','#675545',2.3));const handLight=new T.DirectionalLight('#fff1d7',2.2);handLight.position.set(-2,3,3);heldScene.add(handLight);
 const stream=mesh(new T.CylinderGeometry(.008,.010,1,16),chocolate,1.7,1.55,-2.18);stream.visible=false;
 const lever=new T.Group();lever.position.set(1.7,1.74,-2.29);root.add(lever);mesh(new T.CylinderGeometry(.011,.011,.13,20),metal,0,.05,0,lever);mesh(new T.SphereGeometry(.027,24,16),wood,0,.12,0,lever);
 const spoon=new T.Group();spoon.name="Stirring spoon";root.add(spoon);const bowl=mesh(new T.SphereGeometry(1,24,16),wood,0,0,0,spoon);bowl.scale.set(.023,.042,.007);mesh(new T.CylinderGeometry(.006,.005,.23,16),wood,0,.15,0,spoon);
 function restSpoon(){spoon.position.set(2.65,1.295,-2.60);spoon.rotation.set(Math.PI/2,0,.12)}restSpoon();
 const flying=[];for(let i=0;i<3;i++){const o=mesh(new RoundedBoxGeometry(.046,.040,.042,4,.010),vanilla,.55+i*.045,1.47,-2.57);o.rotation.set(.2*i,.7*i,.2);flying.push(o)}
 const globe=winterGlobe(root,metal);
 const stars=new T.Group();stars.position.copy(tablePosition);root.add(stars);stars.visible=false;
 // Six crystal arms and forked tips appear in the steam.
 const magic=new T.MeshBasicMaterial({color:'#ffe4a7',transparent:true,depthWrite:false});
 const knots=[[0,.595,0]],lines=[];
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3,point=(r,w=0)=>new T.Vector3(Math.sin(a)*r+Math.cos(a)*w,.595+Math.cos(a)*r-Math.sin(a)*w,0);
  lines.push(point(0),point(.24));knots.push(point(.24).toArray());
  for(const s of [-1,1])lines.push(point(.13),point(.18,s*.055));
 }
 const jewels=new T.InstancedMesh(new T.OctahedronGeometry(.018),magic,knots.length);
 knots.forEach((p,i)=>jewels.setMatrixAt(i,new T.Matrix4().makeTranslation(...p)));
 stars.add(jewels);
 const line=new T.LineSegments(new T.BufferGeometry().setFromPoints(lines),new T.LineBasicMaterial({color:'#ffe2a6',transparent:true,depthWrite:false}));stars.add(line);
 function report(){document.documentElement.dataset.cocoaActivity=state;document.documentElement.dataset.cocoaCups=String(cups)}report();
 function begin(next){state=next;started=performance.now();report()}
 function chime(){if(!audioEnabled)return;audio??=new(window.AudioContext||window.webkitAudioContext)();audio.resume();const now=audio.currentTime;for(const [i,f]of [783.99,987.77,1174.66].entries()){const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f;g.gain.setValueAtTime(.0001,now+i*.12);g.gain.exponentialRampToValueAtTime(.025,now+i*.12+.015);g.gain.exponentialRampToValueAtTime(.0001,now+1.5+i*.12);o.connect(g);g.connect(audio.destination);o.start(now+i*.12);o.stop(now+1.8+i*.12)}}
 function handPose(){camera.updateMatrixWorld(true);const position=held.position.clone().applyMatrix4(camera.matrixWorld);root.worldToLocal(position);return{position,quaternion:camera.getWorldQuaternion(new T.Quaternion()).multiply(held.quaternion)}}
 const nearCounter=p=>{const xx=p.x-x,zz=p.z-z;return xx>.4&&xx<3.1&&zz> -1.55&&zz<.6};
 const nearNook=p=>{const xx=p.x-x,zz=p.z-z;return xx> -4.2&&xx< -2.65&&zz>2.10&&zz<3.70};
 function floatSweets(angle,t){
  cup.userData.sweets.forEach((o,i)=>{
   const b=angle+i*2*Math.PI/3;
   o.position.set(Math.sin(b)*.052,.188+Math.sin(t*3+i)*.002,Math.cos(b)*.052);
  });
 }
 function reset(){floatSweets(0,0);filled=0;cup.position.copy(counterPosition);cup.rotation.set(0,0,0);cup.visible=true;held.visible=false;cup.userData.sweets.forEach(o=>o.visible=false);held.userData.sweets.forEach(o=>o.visible=false);flying.forEach((o,i)=>{o.visible=true;o.position.set(.55+i*.045,1.47,-2.57)});stars.visible=false;restSpoon()}
 return{
  setAudioEnabled(v){audioEnabled=v},
  prompt(p){
   if(nearNook(p))return state==='carrying'?'E · Set your cocoa by the window':state==='serving'?'Setting your mug down gently…':state==='finished'?'E · Wake the snow globe again':'The window nook · Bring a warm mug from the copper urn';
   if(nearCounter(p))return state==='ready'?'E · Pour a mug of house cocoa':state==='pouring'?'The copper tap is pouring warm cocoa…':state==='poured'?'E · Add vanilla marshmallows':state==='topping'?'Three soft marshmallows…':state==='topped'?'E · Stir your cocoa':state==='stirring'?'A gentle stir, then find your window seat…':state==='carrying'?'Bring your warm cocoa to the left window nook':state==='serving'?'Setting your mug down gently…':'E · Make another mug of cocoa';
   return state==='carrying'?'Your cocoa is warm · Bring it to the left window nook':null;
  },
  interact(p){
   if(nearCounter(p)){
    if(state==='ready'||state==='finished'){reset();begin('pouring');return{message:'The copper tap opens. Rich house cocoa fills your mug.'}}
    if(state==='poured'){begin('topping');return{message:'Three vanilla marshmallows, floating on top.'}}
    if(state==='topped'){begin('stirring');return{message:'A gentle stir. Carry your cocoa to the left window nook.'}}
    return{message:state==='carrying'?'Your cocoa is ready. The left window nook has a place for it.':'Let this little step finish. Your cocoa will be ready in a moment.'};
   }
   if(nearNook(p)){
    if(state==='carrying'){flightStart=handPose();held.visible=false;cup.visible=true;cup.position.copy(flightStart.position);cup.quaternion.copy(flightStart.quaternion);begin('serving');return{message:'A warm mug, a snowy view, and a little wonder in the steam.',discover:'Hot Chocolate Café'}}
    if(state==='finished'){begin('finished');chime();return{message:'A fresh snowfall for the little cottage.'}};
   }
   return null;
  },
  update(dt,t,p){
   const age=Math.max(0,(t-started)/1000);
   if(state==='pouring'){
    filled=T.MathUtils.smoothstep(age,.35,3.1);stream.visible=age>.25&&age<3.2;
    cup.position.lerpVectors(counterPosition,stirPosition,T.MathUtils.smoothstep(age,3.2,3.95));
    if(age>=3.95){stream.visible=false;filled=1;begin('poured');notify('Your mug is full. E adds vanilla marshmallows.')}
   }else if(state==='topping'){
    flying.forEach((o,i)=>{const a=T.MathUtils.smoothstep(age,.1+i*.38,.7+i*.38),target=cup.userData.sweets[i].position.clone().add(stirPosition);o.position.lerpVectors(new T.Vector3(.55+i*.045,1.47,-2.57),target,a);o.position.y+=Math.sin(a*Math.PI)*.27;
    o.rotation.copy(cup.userData.sweets[i].rotation);
    o.rotation.y+=Math.sin(a*Math.PI)*.6;if(a===1){o.visible=false;cup.userData.sweets[i].visible=true;held.userData.sweets[i].visible=true}});
    if(age>=1.9)begin('topped');
   }else if(state==='stirring'){
    const enter=T.MathUtils.smoothstep(age,0,.7),leave=T.MathUtils.smoothstep(age,2.48,3.18);
    const u=enter*(1-leave),spin=T.MathUtils.smoothstep(age,.7,2.48)*Math.PI*2;
    if(!reduced){
     const target=stirPosition.clone().add(new T.Vector3(.008*Math.sin(spin),.126,.008*Math.cos(spin)));
     const travel=T.MathUtils.smoothstep(u,0,.76);
     spoon.position.lerpVectors(new T.Vector3(2.65,1.295,-2.60),target,travel);
     spoon.position.y+=.31*Math.sin(Math.PI*u);
     spoon.position.z+=.51*Math.sin(Math.PI*travel);
     spoon.rotation.set(T.MathUtils.lerp(Math.PI/2,.04,travel),0,.12*(1-travel));
     floatSweets(spin*.42,age);
    }
    if(age>=3.2){restSpoon();cup.visible=false;held.visible=true;held.userData.sweets.forEach((o,i)=>o.position.copy(cup.userData.sweets[i].position));begin('carrying');notify('Your cocoa is ready. Bring it to the left window nook.')}
   }else if(state==='serving'){
    const a=T.MathUtils.smoothstep(age,0,.85);cup.position.lerpVectors(flightStart.position,tablePosition,a);cup.quaternion.slerpQuaternions(flightStart.quaternion,new T.Quaternion(),a);
    if(age>=.95){cup.position.copy(tablePosition);cup.rotation.set(0,0,0);cups++;try{localStorage.setItem('north-pole-cocoa-cups',String(cups))}catch{}begin('finished');chime();notify('Snow falls inside the little globe. A star of steam rises from your mug.')}
   }
   lever.rotation.x=T.MathUtils.damp(lever.rotation.x,state==='pouring'?.65:0,9,dt);
   const surface=counterPosition.y+.045+filled*.13;stream.position.y=(1.595+surface)/2;stream.scale.y=Math.max(.01,1.595-surface);
   for(const g of [cup,held]){g.userData.liquid.position.y=.045+filled*.13;g.userData.liquid.visible=filled>.01;g.userData.steam.forEach((o,i)=>{const phase=((reduced?0:t*.00020)+i/10)%1;o.position.set(Math.sin(phase*5+i)*.045*(phase+.3),.23+phase*.52,Math.cos(phase*4+i)*.028);o.scale.setScalar(.055+phase*.14);o.material.opacity=filled>.65?Math.sin(phase*Math.PI)*.11:0})}
   globe(state==='finished',age,reduced,Math.hypot(p.x-x+3.82,p.z-z-1.42)<9);
   stars.visible=state==='finished'&&age<8;if(stars.visible){stars.rotation.y=reduced?0:Math.sin(age*.6)*.12;magic.opacity=Math.min(1,age)*Math.max(0,1-age/8)*.85;line.material.opacity=magic.opacity*.40}
  },
  renderOverlay(renderer){if(!held.visible)return;const width=2*Math.tan(T.MathUtils.degToRad(camera.fov/2))*camera.aspect*.64;held.scale.setScalar(Math.min(1,width*.78/.37));if(heldCamera.aspect!==camera.aspect){heldCamera.aspect=camera.aspect;heldCamera.updateProjectionMatrix()}const clear=renderer.autoClear;renderer.autoClear=false;renderer.clearDepth();renderer.render(heldScene,heldCamera);renderer.autoClear=clear}
 };
}
