import {breakfast} from './breakfast.js';
import * as T from './vendor/three.module.js';
import {RoundedBoxGeometry} from './vendor/addons/geometries/RoundedBoxGeometry.js';

export function createPreservesActivity(root,camera,{x,z,metal,notify=()=>{},roomScale=1}){
 let state='ready',started=0,jars=0,heat=0,fill=0,audioEnabled=false,audio=null,flightStart=null;
 try{jars=Number(localStorage.getItem('north-pole-preserve-jars'))||0}catch{}
 const load=(path)=>{const t=new T.TextureLoader().load(path);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 const wood=new T.MeshStandardMaterial({map:load('./materials/wood-Diffuse.jpg'),color:'#c5b08a',roughness:.84}),ceramic=new T.MeshStandardMaterial({color:'#809e94',roughness:.28}),berry=new T.MeshPhysicalMaterial({color:'#923748',roughness:.38,clearcoat:.12}),jam=new T.MeshPhysicalMaterial({color:'#852f40',roughness:.36,clearcoat:.12}),peel=new T.MeshStandardMaterial({map:load('./models/kitchen/orange-peel.jpg'),roughness:.82}),pith=new T.MeshStandardMaterial({color:'#ddcfa8',roughness:.85}),flesh=new T.MeshPhysicalMaterial({color:'#d8a65d',roughness:.45,clearcoat:.08}),cream=new T.MeshStandardMaterial({color:'#d6c7a4',roughness:.95});
 const glass=new T.MeshPhysicalMaterial({color:'#dce9d8',roughness:.30,transparent:true,opacity:.09,specularIntensity:.12,envMap:metal.envMap,envMapIntensity:.08,depthWrite:false,side:T.DoubleSide});
 function mesh(g,m,xx,yy,zz,parent=root){const o=new T.Mesh(g,m);o.position.set(xx,yy,zz);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
 function box(w,h,d,m,xx,yy,zz,parent=root,b=.007){return mesh(new RoundedBoxGeometry(w,h,d,3,b),m,xx,yy,zz,parent)}
 function lathe(profile,m,parent){return mesh(new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),64),m,0,0,0,parent)}
 function tube(points,r,m,parent){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v))),40,r,8,false),m,0,0,0,parent)}
 function slice(){const g=new T.Group();mesh(new T.CylinderGeometry(.074,.074,.014,64),peel,0,0,0,g);mesh(new T.CylinderGeometry(.068,.068,.0145,64),pith,0,0,0,g);
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2+.025,b=(i+1)/10*Math.PI*2-.025,shape=new T.Shape();shape.moveTo(Math.cos(a)*.009,Math.sin(a)*.009);for(let j=0;j<=8;j++){const t=a+(b-a)*j/8;shape.lineTo(Math.cos(t)*.061,Math.sin(t)*.061)}shape.lineTo(Math.cos(b)*.009,Math.sin(b)*.009);shape.closePath();const geo=new T.ShapeGeometry(shape,16);geo.rotateX(-Math.PI/2);mesh(geo,flesh,0,.0076,0,g);const ca=(a+b)/2;tube([[Math.cos(ca)*.015,.008,Math.sin(ca)*.015],[Math.cos(ca)*.056,.008,Math.sin(ca)*.056]],.0005,pith,g)}return g;
 }
 function fruit(parent){const berries=[],slices=[];for(let i=0;i<25;i++){const a=i*2.399,r=i%8===0?.018:.13*Math.sqrt((i%8)/8),o=mesh(new T.SphereGeometry(.027,24,16),berry,Math.sin(a)*r,.063+Math.floor(i/8)*.043,Math.cos(a)*r,parent);o.scale.set(1,.93,1.05);o.userData.rest=o.position.clone();berries.push(o)}
  for(let i=0;i<3;i++){const o=slice();o.position.set([-.10,.09,.01][i],.183+i*.004,[.02,.01,-.08][i]);o.rotation.set(.14+i*.09,i,.12);parent.add(o);o.userData.rest=o.position.clone();slices.push(o)}return{berries,slices};
 }
 function bowl(){const g=new T.Group();lathe([[0,0],[.11,0],[.15,.04],[.22,.18],[.24,.25],[.235,.27],[.22,.26],[.205,.18],[.12,.04],[0,.028]],ceramic,g);g.userData.fruit=fruit(g);return g}
 const prepPosition=new T.Vector3(-.25,1.250,-1.52),potPosition=new T.Vector3(-6.05,1.345,-2.65),jarPosition=new T.Vector3(-5.02,1.068,-3.20),tablePosition=new T.Vector3(3.20,.958,3.7);
 const worldBowl=bowl();worldBowl.position.copy(prepPosition);worldBowl.userData.fruit.slices.forEach(o=>o.visible=false);root.add(worldBowl);
 const heldScene=new T.Scene(),heldCamera=new T.PerspectiveCamera(camera.fov,camera.aspect,.01,5),heldBowl=bowl();heldBowl.position.set(0,-.28,-.78);heldBowl.rotation.x=.32;heldBowl.visible=false;heldScene.add(heldBowl);heldScene.add(new T.HemisphereLight('#ffe9c6','#675545',2.3));const handLight=new T.DirectionalLight('#fff1d7',2.2);handLight.position.set(-2,3,3);heldScene.add(handLight);
 const board=box(.70,.035,.53,wood,-1.35,1.264,-1.60);const wholeOrange=mesh(new T.SphereGeometry(.078,40,28),peel,-1.35,1.362,-1.60);const calyx=mesh(new T.CylinderGeometry(.008,.011,.004,16),wood,-1.35,1.441,-1.60);
 const knife=new T.Group();knife.position.set(-1.35,1.30,-1.82);root.add(knife);box(.21,.008,.040,metal,0,0,0,knife,.002);box(.12,.019,.030,wood,.16,0,0,knife,.005);
 const pot=new T.Group();pot.position.copy(potPosition);root.add(pot);const potFruit=fruit(pot);potFruit.berries.forEach(o=>o.visible=false);potFruit.slices.forEach(o=>o.visible=false);
 const preserveSurface=mesh(new T.CylinderGeometry(.284,.284,.010,80),jam,0,.20,0,pot);preserveSurface.visible=false;
 const flecks=[];for(let i=0;i<26;i++){const a=i*2.4,r=.25*Math.sqrt((i+.5)/26),o=mesh(new T.SphereGeometry(.004,10,8),flesh,Math.sin(a)*r,.207,Math.cos(a)*r,pot);o.scale.set(1.3,.4,1);o.visible=false;flecks.push(o)}
 const mist=document.createElement('canvas');mist.width=mist.height=64;const ctx=mist.getContext('2d'),grad=ctx.createRadialGradient(32,32,0,32,32,32);grad.addColorStop(0,'rgba(231,226,211,.75)');grad.addColorStop(.35,'rgba(231,226,211,.25)');grad.addColorStop(1,'rgba(231,226,211,0)');ctx.fillStyle=grad;ctx.fillRect(0,0,64,64);const steamMap=new T.CanvasTexture(mist),steam=[];
 for(let i=0;i<14;i++){const o=new T.Sprite(new T.SpriteMaterial({map:steamMap,transparent:true,opacity:0,depthWrite:false}));o.userData.excludeAO=true;pot.add(o);steam.push(o)}
 // Shared pantry stationery, drawn once for the jar and the breakfast note.
 function sprig(q,x,y,scale=1){
  q.save();q.translate(x,y);q.scale(scale,scale);
  for(const side of [-1,1]){
   q.fillStyle=side<0?'#31584c':'#567559';
   q.beginPath();q.moveTo(0,0);q.quadraticCurveTo(side*8,-38,side*55,-31);
   q.quadraticCurveTo(side*36,3,0,0);q.fill();
  }
  for(const [u,v] of [[-14,0],[12,-5],[2,15]]){
   q.fillStyle='#942938';q.beginPath();q.arc(u,v,14,0,Math.PI*2);q.fill();
   q.fillStyle='#ffd5a5';q.beginPath();q.arc(u-4,v-5,3,0,Math.PI*2);q.fill();
  }
  q.restore();
 }
 const labelArt=document.createElement('canvas');labelArt.width=768;labelArt.height=384;
 const q=labelArt.getContext('2d');
 q.fillStyle='#f8e8c7';q.fillRect(0,0,768,384);
 for(const inset of [11,24]){q.strokeStyle=inset===11?'#31584c':'#ac763e';q.lineWidth=inset===11?9:3;q.strokeRect(inset,inset,768-2*inset,384-2*inset)}
 q.fillStyle='#31584c';q.textAlign='center';q.font='italic 49px Georgia';q.fillText('Mrs. Claus’s',384,96);
 q.fillStyle='#852f40';q.font='bold 79px Georgia';q.fillText('Winter Berry',384,188);
 q.fillStyle='#513c30';q.font='42px Georgia';q.fillText('Orange & winter spice',384,248);
 q.fillStyle='#df8536';q.beginPath();q.arc(384,306,42,0,Math.PI*2);q.fill();
 q.strokeStyle='#fff0c9';q.lineWidth=4;
 for(let i=0;i<10;i++){const a=i*Math.PI/5;q.beginPath();q.moveTo(384,306);q.lineTo(384+35*Math.sin(a),306+35*Math.cos(a));q.stroke()}
 sprig(q,309,314);sprig(q,459,314);
 const map=new T.CanvasTexture(labelArt);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const lidRest=new T.Vector3(-.20,0,0);
 function jar(){const g=new T.Group();const shell=lathe([[0,0],[.075,0],[.09,.025],[.09,.17],[.075,.205],[.075,.222],[.066,.222],[.067,.20],[.080,.17],[.080,.03],[0,.022]],glass,g);shell.castShadow=false;shell.userData.excludeAO=true;
  const contents=mesh(new T.CylinderGeometry(.077,.077,1,64),jam,0,.030,0,g);contents.visible=false;
  const lid=new T.Group();lid.position.copy(lidRest);g.add(lid);lathe([[0,0],[.082,0],[.085,.008],[.085,.023],[.075,.030],[0,.030]],metal,lid);
  for(let i=0;i<24;i++){const a=i/24*Math.PI*2;box(.003,.014,.004,metal,Math.sin(a)*.085,.016,Math.cos(a)*.085,lid,.0006)}
  const label=mesh(new T.CylinderGeometry(.091,.091,.083,64,1,true,-.74,1.48),new T.MeshStandardMaterial({map,roughness:.94,side:T.DoubleSide}),0,.115,0,g);label.userData.excludeAO=true;
  g.userData={contents,lid};return g;
 }
 const worldJar=jar();worldJar.name="Winter Berry preserves";worldJar.position.copy(jarPosition);worldJar.rotation.y=Math.PI/2;root.add(worldJar);
 const heldJar=jar();heldJar.position.set(0,-.23,-.63);heldJar.visible=false;heldScene.add(heldJar);heldJar.userData.lid.position.set(0,.222,0);
 const ladle=new T.Group();root.add(ladle);lathe([[0,0],[.025,0],[.044,.015],[.046,.033],[.042,.036],[.035,.031],[.022,.010],[0,.009]],wood,ladle);tube([[.04,.025,0],[.09,.09,0],[.16,.24,0],[.18,.29,0]],.009,wood,ladle);const ladleJam=mesh(new T.CylinderGeometry(.035,.035,.005,32),jam,0,.026,0,ladle);ladle.visible=false;
 const stream=mesh(new T.CylinderGeometry(.005,.007,1,16),jam,0,0,0);stream.visible=false;
 const dialCanvas=document.createElement('canvas');dialCanvas.width=dialCanvas.height=256;const d=dialCanvas.getContext('2d');d.fillStyle='#d8cbaa';d.fillRect(0,0,256,256);d.translate(128,128);d.strokeStyle='#596354';d.lineWidth=4;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;d.beginPath();d.moveTo(Math.sin(a)*90,-Math.cos(a)*90);d.lineTo(Math.sin(a)*108,-Math.cos(a)*108);d.stroke()}d.fillStyle='#485744';d.font='23px Georgia';d.textAlign='center';d.fillText('SIMMER',0,25);const dialMap=new T.CanvasTexture(dialCanvas);dialMap.colorSpace=T.SRGBColorSpace;const dial=mesh(new T.CircleGeometry(.085,48),new T.MeshStandardMaterial({map:dialMap,roughness:.85}),-5.255,1.15,-3.13);dial.rotation.y=Math.PI/2;const hand=new T.Group();hand.position.set(-5.247,1.15,-3.13);root.add(hand);box(.005,.065,.006,wood,0,.029,0,hand,.001);
 // A warm breakfast setting and a readable, optional note in the recipe book.
 const breadMap=load('./models/bakery/gingerbread-grain.png'),toastMat=new T.MeshStandardMaterial({map:breadMap,color:'#d7bb8a',roughness:.94}),crust=new T.MeshStandardMaterial({map:breadMap,color:'#815438',roughness:.97});
 const toastShape=new T.Shape();toastShape.moveTo(-.12,-.10);toastShape.lineTo(.12,-.10);toastShape.lineTo(.12,.03);toastShape.bezierCurveTo(.17,.10,.08,.14,0,.13);toastShape.bezierCurveTo(-.08,.14,-.17,.10,-.12,.03);toastShape.closePath();const toastGeo=new T.ExtrudeGeometry(toastShape,{depth:.018,bevelEnabled:true,bevelSize:.004,bevelThickness:.003,bevelSegments:3,steps:1});toastGeo.rotateX(-Math.PI/2);mesh(toastGeo,crust,2.85,1.006,3.5).rotation.y=-Math.PI/2;const inner=mesh(toastGeo,toastMat,2.85,1.012,3.5);inner.rotation.y=-Math.PI/2;inner.scale.set(.86,1,.86);
 const noteCanvas=document.createElement('canvas');noteCanvas.width=512;noteCanvas.height=384;const nc=noteCanvas.getContext('2d');nc.fillStyle='#e3d3b1';nc.fillRect(0,0,512,384);nc.strokeStyle='#96723f';nc.lineWidth=3;nc.strokeRect(10,10,492,364);sprig(nc,256,48,.73);nc.fillStyle='#70483e';nc.textAlign='center';nc.font='italic 32px Georgia';nc.fillText('A little winter sunshine',256,105);nc.font='26px Georgia';nc.fillText('Made with patience,',256,180);nc.fillText('and meant to be shared.',256,225);nc.font='italic 27px Georgia';nc.fillText('With love, Mrs. Claus',256,300);const noteMap=new T.CanvasTexture(noteCanvas);noteMap.colorSpace=T.SRGBColorSpace;const note=mesh(new T.PlaneGeometry(.41,.30),new T.MeshStandardMaterial({map:noteMap,roughness:.98,side:T.DoubleSide}),3.8,1.012,3.9);note.name='Breakfast note';note.rotation.set(-Math.PI/2,-Math.PI/2,0,'YXZ');note.visible=false;
 const setting=breakfast(root,document.createElement('dialog'),toastShape,breadMap,sprig);
 const nearPrep=p=>{const xx=(p.x-x)/roomScale,zz=(p.z-z)/roomScale;return xx> -1.9&&xx<1.1&&zz>-.45&&zz<1.8};
 const nearRange=p=>{const xx=(p.x-x)/roomScale,zz=(p.z-z)/roomScale;return xx> -4.55&&xx< -3.65&&zz> -3.65&&zz< -1.60};
 const nearTable=p=>{const xx=(p.x-x)/roomScale,zz=(p.z-z)/roomScale;return xx>.8&&xx<1.75&&zz>2.7&&zz<4.65};
 function report(){document.documentElement.dataset.preservesActivity=state;document.documentElement.dataset.preserveJars=String(jars)}report();
 function begin(next){state=next;started=performance.now();report()}
 function sound(){if(!audioEnabled)return;audio??=new(window.AudioContext||window.webkitAudioContext)();audio.resume();const now=audio.currentTime;for(const [i,f]of [880,1109,1319].entries()){const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,now+i*.12);g.gain.exponentialRampToValueAtTime(.025,now+i*.12+.01);g.gain.exponentialRampToValueAtTime(.0001,now+1.5+i*.12);o.connect(g);g.connect(audio.destination);o.start(now+i*.12);o.stop(now+1.8+i*.12)}}
 function handPose(g){camera.updateMatrixWorld(true);const position=g.position.clone().applyMatrix4(camera.matrixWorld);root.worldToLocal(position);return{position,quaternion:camera.getWorldQuaternion(new T.Quaternion()).multiply(g.quaternion)}}
 function setFill(g,a){const h=.145*a;g.userData.contents.visible=a>0;g.userData.contents.scale.y=Math.max(.001,h);g.userData.contents.position.y=.027+h/2}
 function reset(){setting.reset();heat=fill=0;note.visible=false;worldBowl.visible=true;worldBowl.position.copy(prepPosition);worldBowl.rotation.set(0,0,0);heldBowl.visible=heldJar.visible=false;wholeOrange.visible=calyx.visible=true;worldBowl.userData.fruit.berries.forEach(o=>{o.visible=true;o.position.copy(o.userData.rest)});worldBowl.userData.fruit.slices.forEach(o=>o.visible=false);potFruit.berries.forEach(o=>{o.visible=false;o.position.copy(o.userData.rest);o.scale.set(1,.93,1.05)});potFruit.slices.forEach(o=>{o.visible=false;o.position.copy(o.userData.rest)});preserveSurface.visible=false;flecks.forEach(o=>o.visible=false);worldJar.visible=true;worldJar.position.copy(jarPosition);worldJar.rotation.set(0,Math.PI/2,0);worldJar.userData.lid.position.copy(lidRest);worldJar.userData.lid.rotation.y=0;setFill(worldJar,0);ladle.visible=stream.visible=false}
 return{
  setAudioEnabled(v){audioEnabled=v},
  prompt(p){if(nearTable(p))return state==='carrying-jar'?'E · Set your preserves on the breakfast table':state==='finished'?'E · Read the note and spread your preserves':state==='serving'?'Setting your warm jar down gently…':'The breakfast table · Bring a jar of winter preserves';if(nearRange(p))return state==='carrying-fruit'?'E · Add your winter fruit to the preserving pan':state==='pouring'?'Adding cranberries, orange and spice…':state==='fruit-added'?'E · Stir and simmer the winter fruit':state==='simmering'?'Simmering gently · Watch the little timer':state==='cooked'?'E · Ladle preserves into the jar':state==='filling'?'Filling the jar and fitting its lid…':'The kitchen range · Prepare fruit at the island';if(nearPrep(p))return state==='ready'||state==='finished'?'E · Prepare cranberries and orange':state==='preparing'?'Preparing the winter fruit…':state==='carrying-fruit'?'Bring your fruit bowl to the kitchen range':'Your preserves are at the range';return state==='carrying-fruit'?'Bring the fruit bowl to the kitchen range':state==='carrying-jar'?'Your preserves are ready · Bring the jar to the breakfast table':null},
  interact(p){if(nearTable(p)){if(state==='carrying-jar'){flightStart=handPose(heldJar);heldJar.visible=false;worldJar.visible=true;worldJar.position.copy(flightStart.position);worldJar.quaternion.copy(flightStart.quaternion);begin('serving');return{message:'A warm jar for the breakfast table. There may be a note waiting in the recipe book.',discover:'Mrs. Claus’s Kitchen'}}if(state==='finished'){setting.open();return{message:'A little note from Mrs. Claus, tucked into the family recipe book.'}}return null}
   if(nearPrep(p)){if(state==='ready'||state==='finished'){reset();begin('preparing');return{message:'Cranberries, fresh orange and a pinch of winter spice.'}}return{message:state==='carrying-fruit'?'The fruit is ready. Bring your bowl to the kitchen range.':'Let this little step finish. The kitchen range is ready when you are.'}}
   if(nearRange(p)){if(state==='carrying-fruit'){flightStart=handPose(heldBowl);heldBowl.visible=false;worldBowl.visible=true;begin('pouring');return{message:'Tip the fruit into the copper preserving pan.'}}if(state==='fruit-added'){begin('simmering');ladle.visible=true;return{message:'Stir gently while the cranberries soften into winter preserves.'}}if(state==='cooked'){begin('filling');ladle.visible=true;return{message:'Ladle the warm preserves into the jar, then fit the lid.'}}return{message:'Give the fruit a little time. The timer will let you know when it is ready.'}}return null;
  },
  update(dt,t,p){const age=Math.max(0,(t-started)/1000);
   if(state==='preparing'){
    knife.position.set(-1.35,age<.72?1.48-.17*Math.sin(Math.PI*Math.min(1,age/.72)):1.30,age<.72?-1.60:-1.82);
    if(age>.72){wholeOrange.visible=calyx.visible=false;worldBowl.userData.fruit.slices.forEach((o,i)=>{const a=T.MathUtils.smoothstep(age,.75+i*.40,1.25+i*.40);o.visible=age>.75+i*.40;o.position.lerpVectors(new T.Vector3(-1.10,.055,-.08+i*.08),o.userData.rest,a);o.position.y+=Math.sin(a*Math.PI)*.20})}
    if(age>=2.5){worldBowl.visible=false;heldBowl.visible=true;knife.position.y=1.30;begin('carrying-fruit');notify('Your fruit is prepared. Bring the bowl to the kitchen range.')}
   }else if(state==='pouring'){
    const a=T.MathUtils.smoothstep(age,0,.6);worldBowl.position.lerpVectors(flightStart.position,new T.Vector3(-5.58,1.95,-2.65),a);worldBowl.quaternion.slerpQuaternions(flightStart.quaternion,new T.Quaternion().setFromEuler(new T.Euler(0,0,.95)),a);
    potFruit.berries.forEach((o,i)=>{const start=.65+i*.055,b=T.MathUtils.smoothstep(age,start,start+.60);o.visible=age>=start;worldBowl.userData.fruit.berries[i].visible=age<start;o.position.lerpVectors(new T.Vector3(.32,.64,0),o.userData.rest,b);o.position.y+=Math.sin(b*Math.PI)*.05});
    potFruit.slices.forEach((o,i)=>{const start=1.1+i*.32,b=T.MathUtils.smoothstep(age,start,start+.65);o.visible=age>=start;worldBowl.userData.fruit.slices[i].visible=age<start;o.position.lerpVectors(new T.Vector3(.32,.64,0),o.userData.rest,b)});
    if(age>2.6){const b=T.MathUtils.smoothstep(age,2.6,3.5);worldBowl.position.lerpVectors(new T.Vector3(-5.58,1.95,-2.65),new T.Vector3(-6.15,1.245,1.85),b);worldBowl.rotation.z=.95*(1-b)}
    if(age>=3.6){begin('fruit-added');worldBowl.rotation.set(0,0,0)}
   }else if(state==='simmering'){
    heat=T.MathUtils.smoothstep(age,0,6);preserveSurface.visible=true;preserveSurface.position.y=.14+.06*heat;flecks.forEach(o=>{o.visible=heat>.6;o.position.y=preserveSurface.position.y+.0065});potFruit.berries.forEach((o,i)=>{o.position.y=T.MathUtils.lerp(o.userData.rest.y,.12,heat);o.scale.setScalar(1-.55*heat)});potFruit.slices.forEach(o=>{o.position.y=.183-.045*heat});ladle.position.set(-6.05+Math.sin(age*4)*.09,1.525,-2.65+Math.cos(age*4)*.09);ladle.rotation.set(.08,age*.30,.10);ladleJam.visible=false;
    if(age>=6.3){heat=1;ladle.visible=false;begin('cooked');sound();notify('The preserves are ready. E ladles them into the warm jar.')}
   }else if(state==='filling'){
    if(age<3.3){
     const step=Math.min(2,Math.floor(age/1.1)),phase=age/1.1-step;
     const travel=T.MathUtils.smoothstep(phase,.08,.46)*(1-T.MathUtils.smoothstep(phase,.79,1));
     const tilt=T.MathUtils.smoothstep(phase,.44,.55)*(1-T.MathUtils.smoothstep(phase,.72,.79));
     ladle.position.lerpVectors(new T.Vector3(-6.05,1.535,-2.65),new T.Vector3(-4.975,1.43,-3.20),travel);
     ladle.position.y+=Math.sin(travel*Math.PI)*.19;
     ladle.rotation.set(0,0,tilt*1.05);
     ladleJam.visible=phase>.08&&phase<.66;
     stream.visible=phase>.53&&phase<.73;
     fill=(step+T.MathUtils.smoothstep(phase,.53,.73))/3;
     const lip=ladle.localToWorld(new T.Vector3(-.042,.034,0));
     root.worldToLocal(lip);
     const surface=jarPosition.y+.027+.145*fill;
     stream.position.set(lip.x,(lip.y+surface)/2,lip.z);
     stream.scale.y=lip.y-surface;
    }else{
     fill=1;ladle.visible=stream.visible=false;
     const lid=worldJar.userData.lid;
     lid.position.set(lidRest.x*(1-T.MathUtils.smoothstep(age,3.62,3.96)),
      .274*T.MathUtils.smoothstep(age,3.3,3.62)-.052*T.MathUtils.smoothstep(age,3.96,4.19),0);
     lid.rotation.y=T.MathUtils.smoothstep(age,4.16,4.48)*Math.PI/2;
    }
    setFill(worldJar,fill);
    if(age>=4.5){fill=1;setFill(heldJar,1);worldJar.visible=false;heldJar.visible=true;begin('carrying-jar');notify('Your winter preserves are ready. Bring the jar to the breakfast table.')}
   }else if(state==='serving'){
    const a=T.MathUtils.smoothstep(age,0,.9);worldJar.position.lerpVectors(flightStart.position,tablePosition,a);worldJar.quaternion.slerpQuaternions(flightStart.quaternion,new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),-Math.PI/2),a);
    if(age>=1){worldJar.position.copy(tablePosition);worldJar.rotation.set(0,-Math.PI/2,0);jars++;try{localStorage.setItem('north-pole-preserve-jars',String(jars))}catch{}note.visible=true;begin('finished');sound();notify('A little winter sunshine, ready to share. Mrs. Claus left you a recipe note.')}
   }
   hand.rotation.x=state==='simmering'?-(1-heat)*Math.PI*2:0;
   const steaming=['simmering','cooked','filling','carrying-jar','serving','finished'].includes(state);steam.forEach((o,i)=>{const a=(t*.00018+i/14)%1;o.position.set(Math.sin(a*6+i)*.10,.38+a*.52,Math.cos(a*4+i)*.06);o.scale.setScalar(.07+a*.17);o.material.opacity=steaming?Math.sin(a*Math.PI)*.09:0});
  },
  renderOverlay(renderer){if(!heldBowl.visible&&!heldJar.visible)return;const width=2*Math.tan(T.MathUtils.degToRad(camera.fov/2))*camera.aspect;heldBowl.scale.setScalar(Math.min(1,width*.80*.78/.48));heldJar.scale.setScalar(Math.min(1,width*.80*.63/.23));if(heldCamera.aspect!==camera.aspect){heldCamera.aspect=camera.aspect;heldCamera.updateProjectionMatrix()}const clear=renderer.autoClear;renderer.autoClear=false;renderer.clearDepth();renderer.render(heldScene,heldCamera);renderer.autoClear=clear}
 };
}
