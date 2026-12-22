import {surfaceTexture} from './surface-source.js';
import {chooseBatch} from './bakery-card.js';
import * as T from './vendor/three.module.js';
import {RoundedBoxGeometry} from './vendor/addons/geometries/RoundedBoxGeometry.js';

export function createBakeryActivity(root,camera,{x,z,metal,notify=()=>{},ovenLight}){
 let state='ready',started=0,heat=0,audioEnabled=false,audio=null,batches=0,flightStart=null;
 try{batches=Number(localStorage.getItem('north-pole-bakery-batches'))||0}catch{}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const cream=new T.MeshStandardMaterial({color:'#e5d9bd',roughness:.84}),berry=new T.MeshStandardMaterial({color:'#8f3541',roughness:.28}),iron=new T.MeshStandardMaterial({color:'#303b37',metalness:.65,roughness:.48});
 const icingMat=cream.clone(),pearlMat=cream.clone();
 let recipeName='Cranberry Snow';
 const cookieMap=new T.TextureLoader().load('./models/bakery/gingerbread-grain.png');cookieMap.colorSpace=T.SRGBColorSpace;cookieMap.wrapS=cookieMap.wrapT=T.RepeatWrapping;cookieMap.repeat.set(3,3);cookieMap.anisotropy=8;
 const cookieMaterial=new T.MeshStandardMaterial({map:cookieMap,roughness:.91}),bakeUniform={value:0};
 cookieMaterial.onBeforeCompile=shader=>{shader.uniforms.bakeAmount=bakeUniform;shader.fragmentShader='uniform float bakeAmount;\n'+shader.fragmentShader;shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=mix(vec3(.60,.45,.28),diffuseColor.rgb,bakeAmount);');cookieMaterial.userData.shader=shader};
 const parchment=new T.MeshStandardMaterial({color:'#d5c5a4',roughness:1});
 function mesh(g,m,xx,yy,zz,parent=root){const o=new T.Mesh(g,m);o.position.set(xx,yy,zz);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
 function box(w,h,d,m,xx,yy,zz,parent=root){return mesh(new RoundedBoxGeometry(w,h,d,3,.006),m,xx,yy,zz,parent)}
 const points=[];for(let i=0;i<10;i++){const a=i/10*Math.PI*2,r=i%2?.052:.11;points.push(new T.Vector2(Math.sin(a)*r,Math.cos(a)*r))}
 const starShape=new T.Shape(points);starShape.closePath();
 const starGeo=new T.ExtrudeGeometry(starShape,{depth:.016,bevelEnabled:true,bevelSegments:3,bevelSize:.004,bevelThickness:.003,steps:1});starGeo.rotateX(-Math.PI/2);
 // Closed paths for an outline, five-petal flower and scalloped star.
 const paths=[.78,.64,.74].map((scale,i)=>{
  const knots=[];
  points.forEach((p,k)=>{
   const r=k%2&&i===1?.43:scale;
   knots.push(new T.Vector3(p.x*r,.021,-p.y*r));
   if(i===2){
    const b=points[(k+1)%10];
    knots.push(new T.Vector3((p.x+b.x)*.31,.021,-(p.y+b.y)*.31));
   }
  });
  return new T.CatmullRomCurve3(knots,true,'catmullrom',[.09,.48,.35][i]);
 });
 const segments=160;
 function makeTray(){
  const group=new T.Group();
  box(.68,.024,.46,metal,0,0,0,group);box(.62,.003,.40,parchment,0,.014,0,group);
  for(const zz of [-.224,.224])box(.68,.035,.012,metal,0,.020,zz,group);
  for(const xx of [-.334,.334])box(.012,.035,.44,metal,xx,.020,0,group);
  group.userData.cookies=[];group.userData.icings=[];group.userData.berries=[];
  for(const [i,xx]of [-.21,0,.21].entries()){
   const g=new T.Group();g.position.set(xx,.020,i===1?-.075:.045);group.add(g);
   const body=mesh(starGeo,cookieMaterial,0,0,0,g);group.userData.cookies.push(g);
   const icing=mesh(new T.TubeGeometry(paths[i],segments,.0036,8,true),icingMat,0,0,0,g);icing.geometry.setDrawRange(0,0);group.userData.icings.push(icing);
   const b=new T.Group();g.add(b);
   mesh(new T.SphereGeometry(.012,16,10),berry,0,.027,0,b);
   const pearl=new T.InstancedMesh(new T.SphereGeometry(.004,8,6),pearlMat,5);
   for(let k=0;k<5;k++){
    const tip=points[k*2],r=i===1?.80:.49;
    pearl.setMatrixAt(k,new T.Matrix4().makeTranslation(tip.x*r,.021,-tip.y*r));
   }
   b.add(pearl);b.visible=false;group.userData.berries.push(b);
  }
  return group;
 }
 const worldTray=makeTray();worldTray.name="Marble bench tray";worldTray.position.set(-.1,1.177,-1.30);root.add(worldTray);worldTray.userData.cookies.forEach(g=>g.visible=false);
 const travelling=makeTray();travelling.visible=false;root.add(travelling);
 const heldScene=new T.Scene(),heldCamera=new T.PerspectiveCamera(camera.fov,camera.aspect,.01,5),held=makeTray();held.visible=false;held.position.set(0,-.22,-1.0);held.rotation.x=.42;heldScene.add(held);heldScene.add(new T.HemisphereLight('#ffe9c6','#675545',2.3));const handLight=new T.DirectionalLight('#fff1d7',2.2);handLight.position.set(-2,3,3);heldScene.add(handLight);
 // Bottom-hinged steel door and clear inset window, fitted to the real oven opening.
 const door=new T.Group();door.position.set(-3.985,.93,-2.60);root.add(door);
 for(const zz of [-.51,.51])box(.060,.74,.20,iron,0,.37,zz,door);
 for(const yy of [.065,.665])box(.060,.13,1.22,iron,0,yy,0,door);
 const windowMaterial=new T.MeshPhysicalMaterial({color:'#bacbc4',transparent:true,opacity:.12,specularIntensity:.18,roughness:.25,side:T.DoubleSide,depthWrite:false});
 const ovenPane=mesh(new T.PlaneGeometry(.83,.43),windowMaterial,.034,.365,0,door);ovenPane.rotation.y=Math.PI/2;ovenPane.castShadow=false;ovenPane.userData.excludeAO=true;
 for(const zz of [-.47,.47])box(.018,.47,.027,metal,.045,.365,zz,door);
 for(const yy of [.13,.60])box(.018,.026,.96,metal,.045,yy,0,door);
 for(const zz of [-.39,.39])box(.11,.035,.045,iron,.10,.675,zz,door);
 const handle=mesh(new T.CylinderGeometry(.018,.018,.84,24),metal,.15,.675,0,door);handle.rotation.x=Math.PI/2;
 for(const zz of [-.45,.45]){const hinge=mesh(new T.CylinderGeometry(.030,.030,.15,20),iron,0,.012,zz,door);hinge.rotation.x=Math.PI/2}
 const glow=new T.Mesh(new T.PlaneGeometry(.95,.61),new T.MeshBasicMaterial({color:'#8a4f29'}));glow.rotation.y=Math.PI/2;glow.position.set(-5.075,1.30,-2.60);root.add(glow);
 // Reachable mechanical timer on the oven front; the pointer moves during baking.
 const dialCanvas=document.createElement('canvas');dialCanvas.width=dialCanvas.height=256;const dc=dialCanvas.getContext('2d');dc.fillStyle='#e1d6b8';dc.fillRect(0,0,256,256);dc.translate(128,128);dc.strokeStyle='#38534b';dc.lineWidth=3;
 for(const r of [112,121]){dc.beginPath();dc.arc(0,0,r,0,Math.PI*2);dc.stroke()}
 dc.textAlign='center';dc.font='bold 30px Georgia';
 for(let i=0;i<40;i++){
  const a=i*Math.PI/20,mark=i%5===0,r=mark?88:98;
  dc.beginPath();dc.moveTo(Math.sin(a)*r,-Math.cos(a)*r);dc.lineTo(Math.sin(a)*108,-Math.cos(a)*108);dc.stroke();
  if(mark){dc.fillStyle=i?'#29443d':'#a2342b';dc.fillText(String(i/5),Math.sin(a)*69,-Math.cos(a)*69+10)}
 }
 const dialMap=new T.CanvasTexture(dialCanvas);dialMap.colorSpace=T.SRGBColorSpace;
 const dial=mesh(new T.CircleGeometry(.10,48),new T.MeshStandardMaterial({map:dialMap,roughness:.65}),-3.91,1.86,-2.60);dial.rotation.y=Math.PI/2;
 const timerHand=new T.Group();timerHand.position.set(-3.899,1.86,-2.60);root.add(timerHand);box(.008,.09,.008,berry,0,.031,0,timerHand);
 mesh(new T.TorusGeometry(.103,.007,8,56),metal,-3.910,1.86,-2.60).rotation.y=Math.PI/2;
 mesh(new T.SphereGeometry(.010,16,10),metal,-3.893,1.86,-2.60);
 // The star cutter has a continuous thin metal wall and a bridge handle.
 const cutter=new T.Group();cutter.position.set(-.65,1.16,-1.15);root.add(cutter);
 const wallV=[],wallI=[];for(let j=0;j<2;j++)for(const p of [...points,points[0]])wallV.push(p.x,.045*j,-p.y);
 for(let i=0;i<10;i++){wallI.push(i,i+1,i+12,i,i+12,i+11)}const cutterGeo=new T.BufferGeometry();cutterGeo.setAttribute('position',new T.Float32BufferAttribute(wallV,3));cutterGeo.setIndex(wallI);cutterGeo.computeVertexNormals();const cutterMetal=metal.clone();cutterMetal.side=T.DoubleSide;mesh(cutterGeo,cutterMetal,0,0,0,cutter);box(.15,.012,.025,metal,0,.054,0,cutter);
 // A softly gathered piping bag, with a fitted nozzle and twine neck.
 const piping=new T.Group();piping.name="Icing nozzle";root.add(piping);
 const bagProfile=[[.007,0],[.012,.025],[.022,.055],[.045,.11],[.061,.19],[.056,.25],[.023,.29],[.010,.31],[.019,.34]].map(p=>new T.Vector2(...p));const bagGeo=new T.LatheGeometry(bagProfile,40);const bagPos=bagGeo.attributes.position;
 for(let i=0;i<bagPos.count;i++){const yy=bagPos.getY(i),a=Math.atan2(bagPos.getZ(i),bagPos.getX(i)),w=1+.028*Math.sin(a*9+yy*11);bagPos.setXYZ(i,bagPos.getX(i)*w,bagPos.getY(i),bagPos.getZ(i)*w)}bagGeo.computeVertexNormals();mesh(bagGeo,new T.MeshStandardMaterial({color:'#d8ceb6',roughness:.98,normalMap:surfaceTexture('./materials/seat-normal.jpg'),normalScale:new T.Vector2(.10,.10)}),0,.03,0,piping);
 mesh(new T.CylinderGeometry(.012,.004,.060,32),metal,0,.03,0,piping);
 function restPiping(){piping.position.set(.68,1.228,-2.00);piping.rotation.set(Math.PI/2,0,0)}restPiping();
 function syncTray(group,icing=0){group.userData.cookies.forEach(g=>g.visible=true);group.userData.icings.forEach(o=>o.geometry.setDrawRange(0,Math.floor(icing*o.geometry.index.count)));group.userData.berries.forEach(o=>o.visible=icing===1)}
 function report(){document.documentElement.dataset.bakeryActivity=state;document.documentElement.dataset.bakeryBatches=String(batches)}report();
 function begin(next){state=next;started=performance.now();report()}
 function sound(){if(!audioEnabled)return;audio??=new(window.AudioContext||window.webkitAudioContext)();audio.resume();const now=audio.currentTime;for(const [f,v]of [[1047,.045],[2094,.018]]){const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f;g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(v,now+.01);g.gain.exponentialRampToValueAtTime(.0001,now+1.6);o.connect(g);g.connect(audio.destination);o.start(now);o.stop(now+1.8)}}
 function handPose(){camera.updateMatrixWorld(true);const position=held.position.clone().applyMatrix4(camera.matrixWorld);root.worldToLocal(position);return {position,quaternion:camera.getWorldQuaternion(new T.Quaternion()).multiply(held.quaternion)}}
 function startCutting(){heat=0;worldTray.visible=true;held.visible=travelling.visible=false;worldTray.userData.cookies.forEach(g=>{g.visible=false;g.position.y=.020;g.rotation.set(0,0,0)});worldTray.userData.icings.forEach(o=>o.geometry.setDrawRange(0,0));worldTray.userData.berries.forEach(o=>o.visible=false);begin('cutting')}
 const nearPrep=p=>{const xx=p.x-x,zz=p.z-z;return xx>-1.85&&xx<1.7&&zz>-.53&&zz<2.2};
 const nearOven=p=>{const xx=p.x-x,zz=p.z-z;return xx>-3.55&&xx< -2.15&&Math.abs(zz+2.60)<1.45};
 return{
  get carrying(){return held.visible},
  setAudioEnabled(v){audioEnabled=v},
  prompt(p){
   if(nearOven(p))return state==='carry-baked'?'Bring your baked stars back to the marble bench':state==='carry-raw'?'E · Slide your tray into the oven':state==='baking'?`Baking · ${Math.max(1,Math.ceil(8-(performance.now()-started)/1000))} seconds`:state==='baked'?'E · Take out your gingerbread stars':state==='inserting'||state==='retrieving'?'The oven door is moving…':'The copper oven · Shape a tray at the marble bench';
   if(nearPrep(p))return state==='ready'?'E · Choose your gingerbread stars':state==='carry-baked'?'E · Pipe icing onto your warm stars':state==='finished'?'E · Bake another batch':state==='cutting'?'Cutting three gingerbread stars…':state==='icing'?'A little icing and cranberry sparkle…':state==='carry-raw'?'Carry your tray to the copper oven':state==='retrieving'?'Your tray is coming out of the oven…':'Your gingerbread is in the oven';
   if(state==='carry-raw')return 'Your tray is ready · Bring it to the copper oven';if(state==='carry-baked')return 'Your stars are baked · Return to the marble bench';return null;
  },
  interact(p){
   if(nearPrep(p)){
    if(state==='ready'||state==='finished'){
     chooseBatch(points,paths,cookieMap.image,recipe=>{
      recipeName=recipe.name;
      icingMat.color.set(recipe.icing);berry.color.set(recipe.center);pearlMat.color.set(recipe.pearl);
      startCutting();notify(recipeName+' · Bring the tray to the copper oven once the stars are cut.');
     });
     return{message:'Choose a recipe for three gingerbread stars.'};
    }
    if(state==='carry-baked'){flightStart=handPose();held.visible=false;travelling.visible=true;syncTray(travelling);begin('icing');return{message:recipeName+' · Watch the icing follow each star.',discover:'Gingerbread Bakery'}}
    if(['cutting','icing','retrieving','inserting'].includes(state))return{message:'Let this little step finish. Your tray will be ready in a moment.'};
   }
   if(nearOven(p)){
    if(state==='carry-raw'){flightStart=handPose();held.visible=false;travelling.visible=true;syncTray(travelling);begin('inserting');return{message:'The tray slides into the warm oven. Watch the little baking timer.'}}
    if(state==='baked'){begin('retrieving');return{message:'Golden gingerbread stars. Take the tray back to the marble bench for icing.'}}
    else if(state==='baking')return{message:'The stars are turning golden. The timer will ring when they are ready.'};
    if(state==='inserting'||state==='retrieving')return{message:'The oven door and tray are moving. Just a moment.'};
    if(state==='carry-baked')return{message:'Your stars are baked. Bring the tray to the marble bench for icing.'};
   }
   return null;
  },
  update(dt,t,p){
   const age=Math.max(0,(t-started)/1000);let open=false;
   if(state==='cutting'){
    const stops=[new T.Vector3(-.65,1.16,-1.15),...worldTray.userData.cookies.map(g=>new T.Vector3(g.position.x-.1,1.193,g.position.z-1.30))];
    const k=Math.min(3,Math.floor(age/.56)),u=T.MathUtils.smoothstep(age,k*.56,(k+1)*.56-.08);
    if(!reduced)cutter.position.lerpVectors(stops[k],stops[(k+1)%4],u);
    if(!reduced)cutter.position.y+=.155*Math.sin(Math.PI*u);
    worldTray.userData.cookies.forEach((g,i)=>g.visible=age>=(i+1)*.56-.08);
    if(age>=2.25){worldTray.visible=false;syncTray(held);held.visible=true;cutter.position.set(-.65,1.16,-1.15);begin('carry-raw');notify('Your tray is ready. Bring it to the copper oven.')}
   }
   else if(state==='inserting'){
    open=age<1.85;const approach=T.MathUtils.smoothstep(age,.40,1.0),inside=T.MathUtils.smoothstep(age,1.0,1.70),target=new T.Vector3(-3.70-.90*inside,1.205,-2.60);travelling.position.lerpVectors(flightStart.position,target,approach);travelling.quaternion.slerpQuaternions(flightStart.quaternion,new T.Quaternion().setFromEuler(new T.Euler(0,Math.PI/2,0)),approach);
    if(age>=2.30){travelling.position.set(-4.60,1.205,-2.60);travelling.rotation.set(0,Math.PI/2,0);begin('baking')}
   }
   else if(state==='baking'){heat=T.MathUtils.smoothstep(age,0,7.7);if(age>=8){heat=1;begin('baked');sound();notify('The timer rings. Your gingerbread stars are golden and ready.') }}
   else if(state==='retrieving'){
    open=age<1.8;const amount=T.MathUtils.smoothstep(age,.40,1.55),hand=handPose();travelling.position.lerpVectors(new T.Vector3(-4.60,1.205,-2.60),hand.position,amount);travelling.quaternion.slerpQuaternions(new T.Quaternion().setFromEuler(new T.Euler(0,Math.PI/2,0)),hand.quaternion,amount);
    if(age>=1.75){travelling.visible=false;syncTray(held);held.visible=true;begin('carry-baked')}
   }
   else if(state==='icing'){
    const down=T.MathUtils.smoothstep(age,0,.60);travelling.position.lerpVectors(flightStart.position,worldTray.position,down);travelling.quaternion.slerpQuaternions(flightStart.quaternion,new T.Quaternion(),down);
    if(age>.62){
     travelling.visible=false;worldTray.visible=true;
     const {cookies,icings,berries}=worldTray.userData;
     const local=Math.max(0,age-.65),step=Math.min(2,Math.floor(local/1.28));
     icings.forEach((o,i)=>{
      cookies[i].visible=true;
      const n=Math.floor(segments*T.MathUtils.clamp(local-i*1.28,0,1));
      o.geometry.setDrawRange(0,n*48);berries[i].visible=n===segments;
     });
     if(!reduced){
      const fraction=icings[step].geometry.drawRange.count/(segments*48);
      const point=paths[step].getPointAt(fraction).add(cookies[step].position);
      if(step<2&&fraction===1){
       const u=T.MathUtils.smoothstep(local-step*1.28,1,1.28);
       point.lerp(paths[step+1].getPointAt(0).add(cookies[step+1].position),u);
       point.y+=.04*Math.sin(Math.PI*u);
      }
      piping.rotation.set(0,0,0);piping.position.copy(worldTray.position).add(point);piping.position.y+=.003;
     }
    }
    if(age>=4.38){syncTray(worldTray,1);restPiping();batches++;try{localStorage.setItem('north-pole-bakery-batches',String(batches))}catch{}begin('finished');sound();notify('Freshly baked and decorated by you. A little Christmas, ready to share.')}
   }
   else if(state==='finished'&&!reduced&&age<2){const g=worldTray.userData.cookies[0];g.position.y=.020+Math.sin(Math.min(1,age/.8)*Math.PI)*.025;g.rotation.y=Math.sin(age*7)*.08*Math.max(0,1-age/2)}
   door.rotation.z=T.MathUtils.damp(door.rotation.z,open?-Math.PI/2:0,10,dt);
   timerHand.rotation.x=state==='baking'?-T.MathUtils.clamp(age/8,0,1)*Math.PI*2:0;
   const warm=state==='baking'||state==='baked'||state==='retrieving';ovenLight.intensity=T.MathUtils.damp(ovenLight.intensity,warm?1.2:.12,4,dt);glow.material.color.set(warm?'#d28d49':'#674b34');
   bakeUniform.value=heat;
  },
  renderOverlay(renderer){if(!held.visible)return;const width=2*Math.tan(T.MathUtils.degToRad(camera.fov/2))*camera.aspect;held.scale.setScalar(Math.min(1,(width*.9)/.70));if(heldCamera.aspect!==camera.aspect){heldCamera.aspect=camera.aspect;heldCamera.updateProjectionMatrix()}const clear=renderer.autoClear;renderer.autoClear=false;renderer.clearDepth();renderer.render(heldScene,heldCamera);renderer.autoClear=clear}
 };
}
