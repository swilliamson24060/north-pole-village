import {surfaceTexture} from './surface-source.js';
import {dressSquare} from './square-winter.js?v=2';
import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/addons/loaders/GLTFLoader.js';
import {authoredGift} from './authored-props.js?v=stable-3';
import {createBellCelebration} from './bell-celebration.js?v=bell-2';
import {drift} from './scenery.js';

export function createChristmasSquare(scene,obstacles,openAtlas,windows=[]){
 const root=new T.Group();scene.add(root);
 const celebration=createBellCelebration(root,windows);
 const bedding=new T.Shape();bedding.absellipse(0,0,18.03,24.03,0,Math.PI*2,false);const well=new T.Path();well.absarc(0,8,4.35,0,Math.PI*2,true);bedding.holes.push(well);const mortar=new T.Mesh(new T.ShapeGeometry(bedding,96),new T.MeshStandardMaterial({color:'#536165',roughness:1}));mortar.rotation.x=-Math.PI/2;mortar.position.set(0,.004,-7);mortar.receiveShadow=true;root.add(mortar);
 const loader=new GLTFLoader(),treeBulbs=[],localLights=[];
 const firTexture=surfaceTexture('./models/fireplace/fir-spray.png');firTexture.colorSpace=T.SRGBColorSpace;firTexture.anisotropy=8;
 const firSprays=new T.MeshStandardMaterial({map:firTexture,color:'#a4b59d',alphaTest:.58,side:T.DoubleSide,roughness:.97,emissive:'#283e2c',emissiveIntensity:.12});
 const winter=dressSquare(root,firSprays);
 let loaded=0,lightsOn=true,audioEnabled=false,audioContext=null,ringAge=9;
 const bellPivot=new T.Group();bellPivot.position.set(0,2.38,3.70);root.add(bellPivot);
 const starLight={value:1};
 const load=(name,parent=root)=>loader.loadAsync(`./models/square/${name}.glb?v=square-6`).then(g=>{
  const replacements=new Map();g.scene.updateMatrixWorld(true);g.scene.traverse(o=>{if(!o.isMesh)return;o.castShadow=o.receiveShadow=true;const convert=m=>{
   if(m.map)m.map.anisotropy=8;
   if(name==='grand-tree'&&m.name.startsWith('Square aged brass')){
    m.onBeforeCompile=shader=>{
     shader.uniforms.starLight=starLight;
     shader.vertexShader='varying float crownHeight;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n crownHeight=(modelMatrix*vec4(position,1.)).y;');
     shader.fragmentShader='varying float crownHeight; uniform float starLight;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=vec3(1.75,.93,.22)*starLight*smoothstep(13.25,13.55,crownHeight);');
    };
   }
   if(m.name==='Square weathered oak')m.color.multiplyScalar(1.5);
   if(m.name==='Square riven granite'){const positions=o.geometry.attributes.position,normals=o.geometry.attributes.normal,uv=new Float32Array(positions.count*2),p=new T.Vector3(),n=new T.Vector3(),normalMatrix=new T.Matrix3().getNormalMatrix(o.matrixWorld);for(let i=0;i<positions.count;i++){p.fromBufferAttribute(positions,i).applyMatrix4(o.matrixWorld);n.fromBufferAttribute(normals,i).applyMatrix3(normalMatrix);const a=Math.abs(n.y)>Math.abs(n.x)&&Math.abs(n.y)>Math.abs(n.z)?[p.x,p.z]:Math.abs(n.x)>Math.abs(n.z)?[p.z,p.y]:[p.x,p.y];uv[i*2]=a[0]*.55;uv[i*2+1]=a[1]*.55}o.geometry.setAttribute('uv',new T.BufferAttribute(uv,2));m.color.set('#ffffff');m.roughnessMap=null;m.roughness=1;m.normalScale.set(.08,.08);m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=mix(vec3(.23,.25,.26),diffuseColor.rgb,.35);')}}
   if(m.name==='Grand fir photograph sprays'){o.userData.excludeAO=true;return firSprays;}
   if(m.name.startsWith('Grand fir'))m.side=T.DoubleSide;
   if(m.name==='Square lantern panes'||m.name==='Tree warm light bulbs'){
    if(!replacements.has(m)){
     const n=new T.MeshBasicMaterial({color:m.name==='Tree warm light bulbs'?'#ffda95':'#ddc18c'});n.name=m.name;
     if(m.name==='Tree warm light bulbs'){n.color.multiplyScalar(2.35);celebration.attachTreeMaterial(n);treeBulbs.push(n)}
     replacements.set(m,n);
    }return replacements.get(m);
   }return m;
  };o.material=Array.isArray(o.material)?o.material.map(convert):convert(o.material)});
  parent.add(g.scene);loaded++;document.documentElement.dataset.square=loaded===3?'ready':'loading';
 }).catch(e=>{document.documentElement.dataset.square='failed';console.error(`The square could not load ${name}.`,e)});
 const ready=Promise.all([load('square'),load('grand-tree'),load('bell',bellPivot)]);
 function light(color,power,range,x,y,z,tree=false){const p=new T.PointLight(color,power,range,1.9);p.position.set(x,y,z);p.userData.power=power;p.userData.tree=tree;root.add(p);localLights.push(p);return p}
 for(const [x,z]of [[-14,7],[14,7],[-13,-22],[13,-22]])light('#ffe0ac',14,13,x,3.8,z);
 light('#ffcf85',8,7,-7,3.25,8.95);light('#ffd68a',10,9,0,3.4,9);light('#ffcf8a',24,16,0,6,-8,true);light('#f4d7a0',14,15,6,8,-14,true);light('#ffe4b1',7,8,0,4,5.0);light('#ffcd84',9,9,0,3.4,-10,true);

 // A clear directory at the approach opens the existing atlas when used.
 const c=document.createElement('canvas');c.width=1280;c.height=800;const ctx=c.getContext('2d');
 ctx.fillStyle='#263f39';ctx.fillRect(0,0,1280,800);ctx.strokeStyle='#bda16c';ctx.lineWidth=6;ctx.strokeRect(18,18,1244,764);
 ctx.textAlign='center';ctx.fillStyle='#eadbb8';ctx.font='bold 64px Georgia';ctx.fillText('VILLAGE WAYFINDER',640,113);ctx.font='27px Georgia';ctx.fillText('A LITTLE WONDER IN EVERY DIRECTION',640,166);
 const rows=[['↖','SANTA’S WORKSHOP','NORTHWEST · THE TOYMAKERS’ QUARTER'],['↗','REINDEER STABLE','NORTHEAST · THE WOODLAND TRAIL'],['↘','SNOWLIGHT IGLOO','SOUTHEAST · THE SNOW & ICE DISTRICT'],['↙','HOT CHOCOLATE CAFÉ','SOUTHWEST · GINGERBREAD LANE']];
 rows.forEach(([arrow,title,sub],i)=>{const y=257+i*117;ctx.textAlign='left';ctx.font='60px Georgia';ctx.fillStyle='#c4a66d';ctx.fillText(arrow,85,y+14);ctx.fillStyle='#ebdec0';ctx.font='bold 38px Georgia';ctx.fillText(title,194,y);ctx.font='24px Georgia';ctx.fillStyle='#b8c7b2';ctx.fillText(sub,194,y+37)});
 ctx.textAlign='center';ctx.fillStyle='#eadbb8';ctx.font='26px Georgia';ctx.fillText('E · OPEN THE VILLAGE ATLAS',640,753);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const panel=new T.Mesh(new T.PlaneGeometry(2.16,1.35),new T.MeshStandardMaterial({map,roughness:.9}));panel.position.set(-7,2.02,8.061);root.add(panel);
 const lever=new T.Group();lever.position.set(5.6,1.30,-9.38);root.add(lever);const brass=new T.MeshStandardMaterial({color:'#b3975e',metalness:.7,roughness:.4});
 const stem=new T.Mesh(new T.CylinderGeometry(.012,.016,.16,16),brass);stem.position.y=.065;lever.add(stem);const knob=new T.Mesh(new T.SphereGeometry(.035,20,12),brass);knob.position.y=.15;lever.add(knob);lever.rotation.x=-.35;
 for(const [x,z,s,v]of [[-1.1,-13.2,.65,0],[.6,-12.6,.75,1],[1.5,-13.6,.55,2],[-1.0,-16.3,.60,3]])authoredGift(root,x,.03,z,s,v);
 for(let i=0;i<42;i++){const a=i/42*Math.PI*2;drift(root,Math.sin(a)*18.7,-.10,-7+Math.cos(a)*24.8,1.35,.17+(i%3)*.035,1.10)}

 function obstacle(x,z,w,d){obstacles.push({x,z,w:w/2,d:d/2})}
 obstacle(0,3,1.9,1.9);obstacle(0,-15,8.7,8.7);
 for(const [x,z,w,d]of [[-11,-7,.95,2.9],[11,-7,.95,2.9],[-10,-23,2.75,1.9],[10,-23,2.75,1.9],[-7,8,2.5,.4],[5.6,-9.5,.70,.20]])obstacle(x,z,w,d);
 for(const [x,z]of [[-14,7],[14,7],[-13,-22],[13,-22]])obstacle(x,z,.55,.55);
 const near=(p,x,z,r)=>Math.hypot(p.x-x,p.z-z)<r;
 function ring(){
  ringAge=0;celebration.trigger();document.documentElement.dataset.poleBell='ringing';
  if(!audioEnabled)return;
  audioContext??=new(window.AudioContext||window.webkitAudioContext)();audioContext.resume();const now=audioContext.currentTime;
  for(const [frequency,volume,decay]of [[783,.16,3.2],[1566,.07,2.5],[2187,.045,1.8],[3140,.025,1.1]]){
   const osc=audioContext.createOscillator(),gain=audioContext.createGain();osc.type='sine';osc.frequency.value=frequency;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(volume,now+.012);gain.gain.exponentialRampToValueAtTime(.0001,now+decay);osc.connect(gain);gain.connect(audioContext.destination);osc.start(now);osc.stop(now+decay+.1);
  }
 }
 return{root,ready,x:0,z:-7,contains:p=>Math.abs(p.x)<21&&p.z>-34&&p.z<22,
  prompt(p){if(near(p,0,4.7,2.4))return celebration.active?'Look up at the northern lights · E rings again':'E · Ring the North Pole bell';if(near(p,5.6,-9.0,2.2))return `E · ${lightsOn?'Dim':'Light'} the grand Christmas tree`;if(near(p,-7,9,2.8))return 'E · Open the village wayfinder';return null},
  interact(p){
   if(near(p,0,4.7,2.4)){ring();return{message:'Warm lights ripple through the square. Look up — the northern lights are dancing.',discover:'North Pole Monument'}}
   if(near(p,5.6,-9,2.2)){lightsOn=!lightsOn;document.documentElement.dataset.treeLights=lightsOn?'on':'off';return{message:lightsOn?'The grand tree fills with warm Christmas lights.':'The tree lights dim beneath the winter sky.',discover:'Grand Christmas Tree'}}
   if(near(p,-7,9,2.8)){openAtlas();return{message:'Choose a place to mark your way through the village.'}}
   return null;
  },
  setAudioEnabled(value){audioEnabled=value},
  get celebrating(){return celebration.active},
  update(dt,t,p){
   celebration.update(dt,t);ringAge+=dt;bellPivot.rotation.x=ringAge<4.5?Math.sin(ringAge*10)*.24*Math.exp(-ringAge*.85):0;document.documentElement.dataset.poleBell=ringAge<4.5?'ringing':'still';
   const amount=T.MathUtils.damp(treeBulbs[0]?.userData.amount??1,Math.max(lightsOn?1:.015,celebration.strength),4,dt);
   starLight.value=amount;winter(p,celebration.strength,amount);for(const m of treeBulbs){m.userData.amount=amount;m.color.set('#ffda95').multiplyScalar(amount*3.1)}
   const nearby=Math.hypot(p.x,p.z+7)<65;
   for(const l of localLights){l.visible=nearby;l.intensity=T.MathUtils.damp(l.intensity,l.userData.power*(l.userData.tree?(Math.max(lightsOn?1:0,celebration.strength)*(1+celebration.strength*.22)):1),4,dt)}
   lever.rotation.x=T.MathUtils.damp(lever.rotation.x,lightsOn?-.35:.35,6,dt);document.documentElement.dataset.treeLights=lightsOn?'on':'off';
  }
 };
}
