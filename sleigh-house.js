import {departureLane} from './sleigh-departure.js';
import {loadChristmasCargo,journeyLog} from './sleigh-details.js';
import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/addons/loaders/GLTFLoader.js';
import {createPostalMetalFinish} from './postal-metal.js';
import {frostGlass} from './stable-life.js?v=motion-3';
import {authoredWreath} from './authored-props.js?v=stable-3';
import {createDoorCloser} from './door-closer.js?v=doors-1';

export function createSleighHouse(scene,x,z,obstacles,notify=()=>{},onPrepared=()=>{}){
 const root=new T.Group(),hero=new T.Group();root.position.set(x,0,z);scene.add(root);root.add(hero);
 const plaid=new T.TextureLoader().load('./models/kitchen/cranberry-gingham.jpg');plaid.colorSpace=T.SRGBColorSpace;plaid.wrapS=plaid.wrapT=T.RepeatWrapping;plaid.repeat.set(.35,.5);plaid.anisotropy=8;
 const loader=new GLTFLoader(),finish=createPostalMetalFinish(),lights=[],panes=[],controlled=[],doorGroups=[];
 loadChristmasCargo(hero,finish);journeyLog(root);
 const lane=departureLane(root,finish);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let loaded=0,routeSet=false,state='waiting',age=0,shows=0,audioEnabled=false,audio=null;
 try{shows=Number(localStorage.getItem('north-pole-sleigh-preparations'))||0}catch{}
 function obstacle(xx,zz,w,d){const o={x:x+xx,z:z+zz,w:w/2,d:d/2};obstacles.push(o);return o}
 for(const b of [[-4.6,8,4.8,.22],[4.6,8,4.8,.22],[0,-8,14,.22],[-7,0,.22,16],[7,-6.9,.22,2.2],[7,2.1,.22,11.8],[0,-1.0,3.25,7.4],[-6.15,1.9,1.25,3.9],[-4.55,-6.85,2.8,1.3],[4.7,-6.95,2.85,1.3],[5.175,4.9,2.85,1.85],[-4.6,6.5,2.7,1.0]])obstacle(...b);
 function load(name,parent=root){return loader.loadAsync(`./models/sleigh-house/${name}.glb?v=sleigh-5`).then(g=>{
  g.scene.traverse(o=>{if(!o.isMesh)return;o.castShadow=o.receiveShadow=true;for(const m of(Array.isArray(o.material)?o.material:[o.material])){
   if(m.map)m.map.anisotropy=8;
   if(m.name==='Sleigh house honey oak'||m.name==='Sleigh house walnut'){m.color.setRGB(1.65,1.5,1.3);m.normalScale?.set(.10,.10)}
   if(m.name==='Sleigh house flagstone'){m.normalScale?.set(.04,.04);m.roughnessMap=null;m.roughness=.94;m.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nfloat stoneGrain=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));diffuseColor.rgb=vec3(.18,.20,.19)+(stoneGrain-.25)*.28;')};m.customProgramCacheKey=()=> 'sleigh-muted-stone-1'}
   if(m.name==='Sleigh lacquered cranberry'){m.roughness=.46;m.clearcoat=.15;m.normalScale?.set(.04,.04)}
   if(m.name==='Sleigh saddle leather'||m.name==='Sleigh evergreen leather'){m.roughness=.68;m.normalScale?.set(.07,.07)}
   if(m.name==='Sleigh house cranberry wool'){m.map=plaid;m.color.set('#9e726b');m.normalScale?.set(.12,.12);m.roughness=.97}
   if(m.name==='Sleigh aged gold'||m.name==='Sleigh house iron'){m.envMap=finish.brass.envMap;m.envMapIntensity=.35;m.roughness=.48}
   if(m.name==='Sleigh house lantern glass'){
    m.emissive.set('#e1ad58');m.emissiveIntensity=name==='sleigh'?.02:.45;
    if(name==='sleigh')controlled.push(m);
   }
  }});if(parent)parent.add(g.scene);loaded++;document.documentElement.dataset.sleighHouse=loaded===4?'ready':'loading';return g.scene;
 }).catch(e=>{document.documentElement.dataset.sleighHouse='failed';console.error(`The sleigh house could not load ${name}.`,e);return null})}
 const architecture=load('architecture'),furniture=load('furniture'),sleigh=load('sleigh',hero),leaf=load('door',null);
 function door(xx,zz,yaw,width,height,openYaw){
  const pivot=new T.Group();pivot.position.set(xx,0,zz);pivot.rotation.y=yaw;root.add(pivot);
  const collision=obstacle(xx,zz,.1,.1),d={pivot,xx,zz,yaw,width,height,openYaw,angle:yaw,collision};doorGroups.push(d);
  leaf.then(m=>{if(!m)return;const copy=m.clone(true);copy.scale.set(width/1.9,height/3.1,1);pivot.add(copy)});return d;
 }
 const front=[door(-2.2,8,0,2.2,3.6,-Math.PI*.52),door(2.2,8,Math.PI,2.2,3.6,Math.PI*1.52)];
 const side=door(7,-5.7,-Math.PI/2,1.9,3.1,0);
 authoredWreath(front[0].pivot,1.1,2.7,.16,.38);
 const frontCloser=createDoorCloser({x,z:z+8,width:4.4,swing:2.2}),sideCloser=createDoorCloser({x:x+7,z:z-4.75,yaw:-Math.PI/2,width:1.9});
 let frontOpen=false,sideOpen=false;
 const frost=frostGlass();function window(xx,yy,zz,w,h,yaw=0){const material=new T.MeshPhysicalMaterial({map:frost,color:'#ccd9d4',transparent:true,opacity:.24,roughness:.35,depthWrite:false,side:T.DoubleSide,emissive:'#c09c65',emissiveIntensity:.08});const o=new T.Mesh(new T.PlaneGeometry(w,h),material);o.position.set(xx,yy,zz);o.rotation.y=yaw;o.userData.excludeAO=true;root.add(o);panes.push({material,x:x+xx,z:z+zz})}
 for(const xx of [-4.55,4.55])window(xx,2.5,8,2.5,1.9);window(0,2.85,-8,3.6,1.7);for(const zz of [-4.1,4.55])window(-7,2.55,zz,2.6,1.8,Math.PI/2);window(7,2.55,4.3,3,1.8,-Math.PI/2);
 function light(xx,yy,zz,power,range,color='#ffe0af'){const l=new T.PointLight(color,power,range,1.9);l.position.set(xx,yy,zz);root.add(l);lights.push(l);return l}
 light(-2.85,2.78,8.8,6,7);light(2.85,2.78,8.8,6,7);light(0,4.3,9,4,7);light(-3,3.1,2.5,18,12);light(3,3.1,-2.5,18,12);light(0,3.1,-6.3,9,8);light(0,4.7,0,12,15);light(-5.5,2.8,-3.5,5,6);light(5,2.8,4.9,7,6);
 const sleighLights=[light(-1.48,2.16,-3,0,5),light(1.48,2.16,-3,0,5)];

 const clockCanvas=document.createElement('canvas');clockCanvas.width=clockCanvas.height=512;const cq=clockCanvas.getContext('2d');cq.fillStyle='#e0d3b3';cq.fillRect(0,0,512,512);cq.translate(256,256);cq.strokeStyle='#4b5548';cq.fillStyle='#4b5548';cq.textAlign='center';cq.textBaseline='middle';cq.font='38px Georgia';for(let i=1;i<=12;i++){const a=i/12*Math.PI*2;cq.fillText(String(i),Math.sin(a)*196,-Math.cos(a)*196)}cq.lineCap='round';cq.lineWidth=11;cq.beginPath();cq.moveTo(0,0);cq.lineTo(-17,-115);cq.stroke();cq.lineWidth=6;cq.beginPath();cq.moveTo(0,0);cq.lineTo(-82,-143);cq.stroke();cq.beginPath();cq.arc(0,0,13,0,Math.PI*2);cq.fill();const clockMap=new T.CanvasTexture(clockCanvas);clockMap.colorSpace=T.SRGBColorSpace;const clockFace=new T.Mesh(new T.CircleGeometry(.375,64),new T.MeshStandardMaterial({map:clockMap,roughness:.88}));clockFace.position.set(4.7,3.38,-7.69);root.add(clockFace);
 authoredWreath(root,0,4.14,-7.80,.30);
 // An original route chart with a compass, coastlines, grid and a readable legend.
 const chart=document.createElement('canvas');chart.width=1280;chart.height=800;const q=chart.getContext('2d');
 function drawChart(){
  q.fillStyle='#efdfb9';q.fillRect(0,0,1280,800);q.strokeStyle='#7b7560';q.lineWidth=4;q.strokeRect(24,24,1232,752);
  q.strokeStyle='#9d713b';q.lineWidth=1.5;q.strokeRect(33,33,1214,734);
  for(let j=0;j<4;j++){
    q.save();q.translate(j%2?1247:33,j>1?767:33);
    q.scale(j%2?-1:1,j>1?-1:1);q.fillStyle='#934034';
    q.beginPath();q.moveTo(0,0);q.lineTo(33,0);q.quadraticCurveTo(5,6,0,33);q.fill();q.restore();
  }
  q.fillStyle='#43594f';q.font='bold 38px Georgia';q.textAlign='left';q.fillText('CHRISTMAS EVE · DEPARTURE CHART',65,80);q.font='21px Georgia';q.fillText('Prepared in the North Pole carriage house',66,114);
  const cx=412,cy=437,r=268;
  q.save();q.translate(cx,cy);
  for(let j=0;j<120;j++){
    q.rotate(Math.PI/60);q.fillStyle=j%10?'#977341':'#73392d';
    q.fillRect(-1,-288,2,j%10?7:16);
  }
  q.restore();q.fillStyle='#91b5b6';q.beginPath();q.arc(cx,cy,r,0,Math.PI*2);q.fill();q.save();q.beginPath();q.arc(cx,cy,r,0,Math.PI*2);q.clip();
  q.strokeStyle='#7e9287';q.lineWidth=1.5;for(let i=1;i<5;i++){q.beginPath();q.arc(cx,cy,r*i/4,0,Math.PI*2);q.stroke()}for(let i=0;i<12;i++){const a=i/12*Math.PI*2;q.beginPath();q.moveTo(cx,cy);q.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);q.stroke()}
  q.fillStyle='#f1d6a2';q.strokeStyle='#7f876d';q.lineWidth=2;
  const coast=points=>{q.beginPath();points.forEach(([u,v],i)=>i?q.lineTo(cx+u,cy+v):q.moveTo(cx+u,cy+v));q.closePath();q.fill();q.stroke()};
  coast([[-260,-185],[-194,-191],[-167,-156],[-138,-122],[-143,-83],[-106,-66],[-76,-11],[-84,42],[-122,91],[-137,153],[-178,204],[-209,171],[-222,103],[-259,67],[-269,1]]);
  coast([[-93,-189],[-64,-169],[-54,-130],[-72,-102],[-99,-124],[-112,-161]]);
  coast([[26,-252],[88,-232],[134,-194],[192,-174],[237,-145],[268,-70],[249,-16],[205,8],[185,59],[147,49],[109,95],[80,65],[54,109],[10,96],[-11,66],[5,40],[43,28],[30,-14],[-3,-44],[10,-67],[52,-79],[26,-107],[-7,-139]]);
  coast([[60,125],[101,120],[136,163],[169,230],[129,259],[85,219],[53,177]]);q.restore();q.strokeStyle='#607f76';q.lineWidth=3;q.beginPath();q.arc(cx,cy,r,0,Math.PI*2);q.stroke();
  const stops=[[cx,cy],[cx-124,cy+109],[cx+107,cy+48],[cx+187,cy-106]];
  q.strokeStyle=routeSet?'#853029':'#69444a';q.lineWidth=4;q.setLineDash(routeSet?[]:[10,8]);
  q.beginPath();q.moveTo(cx,cy);q.quadraticCurveTo(315,444,288,546);
  q.quadraticCurveTo(430,584,519,485);q.quadraticCurveTo(604,439,599,331);
  q.quadraticCurveTo(460,340,cx,cy);q.stroke();q.setLineDash([]);
  function badge(x,y,i){
    q.beginPath();q.arc(x,y,17,0,Math.PI*2);q.fillStyle='#8e3440';q.fill();
    q.strokeStyle='#ffe5a4';q.lineWidth=2;q.stroke();
    q.textAlign='center';q.fillStyle='#fff6d7';q.font='bold 22px Georgia';q.fillText(String(i+1),x,y+8);
  }
  stops.forEach(([x,y],i)=>badge(x,y,i));
  q.fillStyle='#28464a';q.font='bold 20px Georgia';q.textAlign='center';
  q.fillText('NORTH POLE',cx-30,cy-30);q.fillText('N. AMERICA',cx-187,cy+20);q.fillText('EURASIA',cx+101,cy-125);
  q.font='italic 19px Georgia';q.fillText('Arctic Ocean',cx,cy+66);
  q.fillStyle='#314e46';q.font='bold 31px Georgia';q.fillText('The midnight run',988,242);
  ['North Pole departure','Lantern-lit windows','Snowy rooftops','Sleeping villages'].forEach((line,i)=>{
    badge(811,304+i*62,i);q.textAlign='left';q.fillStyle='#314e46';q.font='27px Georgia';q.fillText(line,850,313+i*62);
  });
  q.textAlign='center';q.font='italic 24px Georgia';q.fillText('Home before morning',990,562);
  q.fillStyle=routeSet?'#395b48':'#843c39';q.fillRect(778,605,424,70);q.fillStyle='#fff1cd';q.font='bold 22px Georgia';
  q.fillText(routeSet?'COURSE SET  ·  WAKE THE SLEIGH':'AWAITING DEPARTURE',990,648);
  // A proper north arrow with cardinal letters.
  q.strokeStyle='#53675b';q.lineWidth=2;q.beginPath();q.arc(1040,130,40,0,Math.PI*2);q.stroke();q.fillStyle='#8c4543';q.beginPath();q.moveTo(1040,89);q.lineTo(1050,143);q.lineTo(1040,130);q.lineTo(1030,143);q.closePath();q.fill();q.font='18px Georgia';q.textAlign='center';q.fillText('N',1040,75);q.fillText('S',1040,195);q.fillText('W',981,138);q.fillText('E',1099,138);
 }
 drawChart();const chartMap=new T.CanvasTexture(chart);chartMap.colorSpace=T.SRGBColorSpace;chartMap.anisotropy=8;
 const chartMesh=new T.Mesh(new T.PlaneGeometry(2.0,1.25),new T.MeshStandardMaterial({map:chartMap,roughness:.94}));chartMesh.rotation.x=-Math.PI/2;chartMesh.rotation.z=Math.PI;chartMesh.position.set(4.95,1.186,4.9);root.add(chartMesh);
 const dialog=document.createElement('dialog');dialog.id='sleighRoute';dialog.setAttribute('aria-label','Christmas Eve departure chart');dialog.innerHTML='<div class="dialoghead"><div><span class="eyebrow">FROM THE CARRIAGE HOUSE</span><h2>One magical winter journey</h2></div><button data-close>Close ✕</button></div><img alt="Polar route chart with coastlines, a compass, and a route beginning and ending at the North Pole"><p>Check the route, then return to the sleigh and wake its winter lanterns.</p><button data-set>Set course for Christmas Eve</button>';
 const style=document.createElement('style');style.textContent='#sleighRoute{width:min(1000px,92vw)}#sleighRoute img{display:block;width:100%;max-height:45vh;object-fit:contain;border-radius:8px}#sleighRoute p{font-size:1.05rem;line-height:1.6}#sleighRoute [data-set]{padding:14px 22px;background:#e3d1a5;color:#203f42;font-size:1rem}';document.head.append(style);document.body.append(dialog);
 function openRoute(){document.exitPointerLock?.();dialog.querySelector('img').src=chart.toDataURL('image/png');dialog.querySelector('[data-set]').textContent=routeSet?'Course checked · Return to the sleigh':'Set course for Christmas Eve';dialog.showModal()}
 dialog.querySelector('[data-close]').onclick=()=>dialog.close();dialog.querySelector('[data-set]').onclick=()=>{routeSet=true;state='course-set';drawChart();chartMap.needsUpdate=true;dialog.close();report();notify('The route is set. Walk to the sleigh and wake its winter lanterns.')};
 // A restrained, temporary constellation is the departure surprise.
 const glowMat=new T.MeshBasicMaterial({color:'#ffe0a0',transparent:true,opacity:0,depthWrite:false}),stars=new T.Group();stars.visible=false;root.add(stars);
 const outline=[[-1.60,1.55],[-1.20,1.32],[-.75,1.45],[0,1.4],[.45,1.35],[.70,1.9],[.80,2.10],[1.12,2.18],[1.40,2.05],[1.24,1.88],[.98,1.84],[.74,1.15],[.55,.87],[.52,.10],[.75,0],[.38,0],[.25,.85],[-.35,.78],[-.25,.05],[-.02,0],[-.45,0],[-.65,.87],[-1,.9],[-1.26,.1],[-1.05,0],[-1.45,0],[-1.35,1.05],[-1.60,1.55]];
 const points=outline.map(([u,v])=>new T.Vector3(u,3.45+v,0)),segments=[];for(let i=1;i<points.length;i++)segments.push(points[i-1],points[i]);
 for(const path of [[[.86,2.12],[.90,2.5],[.65,2.75]],[[.90,2.5],[1.15,2.78]],[[.90,2.34],[1.18,2.5]],[[.85,2.12],[.65,2.35],[.72,2.04]]]){for(let i=1;i<path.length;i++)segments.push(new T.Vector3(path[i-1][0],3.45+path[i-1][1],0),new T.Vector3(path[i][0],3.45+path[i][1],0))}
 const lines=new T.LineSegments(new T.BufferGeometry().setFromPoints(segments),new T.LineBasicMaterial({color:'#f4cd8a',transparent:true,opacity:0,depthWrite:false}));lines.userData.excludeAO=true;stars.add(lines);stars.scale.setScalar(.87);stars.position.set(.19,.24,-1.7);stars.rotation.y=-.735;
 // Share geometry across the constellation and rising glints.
 const pinpoints=[...new Map(segments.map(v=>[v.toArray().join(','),v])).values()];
 const dots=new T.InstancedMesh(new T.OctahedronGeometry(1),glowMat,pinpoints.length);
 const spark=new T.Object3D();
 pinpoints.forEach((p,i)=>{
   spark.position.copy(p);spark.scale.setScalar(i%4?.026:.047);spark.scale.y*=1.48;
   spark.updateMatrix();dots.setMatrixAt(i,spark.matrix);
 });
 dots.userData.excludeAO=true;stars.add(dots);
 const motes=new T.InstancedMesh(new T.OctahedronGeometry(.025),glowMat,30);
 motes.frustumCulled=false;motes.visible=false;motes.userData.excludeAO=true;root.add(motes);
 function chime(){if(!audioEnabled)return;try{audio||=new AudioContext();audio.resume();[784,988,1175,1568].forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.22;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.045,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+1.5);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+1.6)})}catch{}}
 function report(){lane(state,age,reduced);document.documentElement.dataset.sleighDeparture=state;document.documentElement.dataset.sleighPreparations=String(shows)}report();
 function start(){state='awakening';age=0;chime();report();notify('Watch the stars light the way to the carriage doors.')}
 const near=(p,xx,zz,r)=>Math.hypot(p.x-x-xx,p.z-z-zz)<r,atFront=p=>near(p,0,8,3.6),atSide=p=>near(p,7,-4.75,2),atChart=p=>near(p,5.05,3.2,1.2),atSleigh=p=>near(p,-3.3,2.2,1.8);
 return{root,x,z,windowPanes:panes,ready:Promise.all([architecture,furniture,sleigh,leaf]),
  inside:p=>Math.abs(p.x-x)<6.85&&Math.abs(p.z-z)<7.85,
  atEntrance:p=>Math.abs(p.x-x)<8.5&&p.z-z>7.8&&p.z-z<19,
  containsFootprint:(xx,zz,margin=0)=>Math.abs(xx-x)<8.5+margin&&Math.abs(zz-z)<9.5+margin,
  underRoof:(xx,zz)=>Math.abs(xx-x)<7.6&&Math.abs(zz-z)<8.7,
  setAudioEnabled(v){audioEnabled=v},
  prompt(p){if(loaded<4)return null;if(atFront(p))return`E · ${frontOpen?'Close':'Open'} the carriage doors`;if(atSide(p))return`E · ${sideOpen?'Close':'Open'} the side door`;if(atChart(p))return'E · Check the Christmas Eve route';if(atSleigh(p))return state==='awakening'?'A little departure magic is unfolding…':routeSet?`E · ${state==='ready'?'Replay the departure magic':'Wake the sleigh’s winter lanterns'}`:'Check the route table before preparing the sleigh';return null},
  interact(p){if(loaded<4)return null;if(atFront(p)){frontCloser.reset();frontOpen=!frontOpen;return{message:'The carriage doors open onto the snowy departure yard.'}}if(atSide(p)){sideCloser.reset();sideOpen=!sideOpen;return{message:'The side door leads back to the workshop quarter.'}}if(atChart(p)){openRoute();return{message:'Every good journey begins with a little planning.'}}if(atSleigh(p)){if(!routeSet)return{message:'First check the departure chart on the route table.'};if(state==='awakening')return{message:'Watch the warm lights above the sleigh.'};start();return{message:'The sleigh is waking for a winter journey.'}}return null},
  update(dt,t,p){const close=Math.hypot(p.x-x,p.z-z)<48;for(const l of lights)l.visible=close;
   frontOpen=frontCloser.update(dt,p,frontOpen);sideOpen=sideCloser.update(dt,p,sideOpen);
   for(const d of doorGroups){const open=d===side?sideOpen:frontOpen;d.angle=T.MathUtils.damp(d.angle,open?d.openYaw:d.yaw,7,dt);d.pivot.rotation.y=d.angle;const co=Math.cos(d.angle),si=Math.sin(d.angle);d.collision.x=x+d.xx+co*d.width/2;d.collision.z=z+d.zz-si*d.width/2;d.collision.w=(Math.abs(co)*d.width+Math.abs(si)*.13)/2;d.collision.d=(Math.abs(si)*d.width+Math.abs(co)*.13)/2}
   document.documentElement.dataset.sleighFrontDoor=frontOpen?'open':'closed';document.documentElement.dataset.sleighSideDoor=sideOpen?'open':'closed';
   if(state==='awakening'){age+=dt;lane(state,age,reduced);if(age>=10){state='ready';shows++;try{localStorage.setItem('north-pole-sleigh-preparations',String(shows))}catch{}report();onPrepared();notify('Ready for Christmas Eve. The sleigh keeps a little of its magic for the journey.')}}
   const warming=state==='awakening'?T.MathUtils.smoothstep(age,0,3):state==='ready'?1:0;
   controlled.forEach(m=>m.emissiveIntensity=.04+warming*1.5);sleighLights.forEach(l=>l.intensity=warming*2.5);
   hero.position.y=!reduced&&state==='awakening'?Math.sin(Math.min(age/10,1)*Math.PI)*.12:0;
   const reveal=state==='awakening'?Math.sin(Math.PI*T.MathUtils.clamp((age-2)/7,0,1)):0;stars.visible=close&&reveal>0;glowMat.opacity=reveal*.85;lines.material.opacity=reveal*.42;
   motes.visible=stars.visible&&!reduced;
   if(motes.visible){
     for(let i=0;i<30;i++){
       const a=(age*.23+i/30)%1;
       spark.position.set(Math.sin(i*2.4)*1.6,.32+a*3.5,-3.4+(i%9)*.63);
       spark.scale.setScalar(Math.sin(a*Math.PI));spark.updateMatrix();motes.setMatrixAt(i,spark.matrix);
     }
     motes.instanceMatrix.needsUpdate=true;
   }
  }
 };
}
