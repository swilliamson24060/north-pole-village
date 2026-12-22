import {snowlight} from './snowlight.js';
import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/addons/loaders/GLTFLoader.js';
import {RoundedBoxGeometry} from './vendor/addons/geometries/RoundedBoxGeometry.js';
import {frostGlass} from './stable-life.js?v=motion-3';
import {snowMaterial,pbr} from './materials.js';
import {drift,evergreen} from './scenery.js';

export function createIgloo(scene,x,z,obstacles){
 const root=new T.Group();root.position.set(x,0,z);scene.add(root);
 let lit=true,loaded=0;const controlledGlass=[],lights=[];
 const loader=new GLTFLoader();
 const load=name=>loader.loadAsync(`./models/igloo/${name}.glb?v=igloo-map-2`).then(gltf=>{
  const model=gltf.scene;const replacements=new Map();model.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;const convert=m=>{if(m.map)m.map.anisotropy=8;if(m.name==='Igloo honey oak'||m.name==='Igloo dark oak')m.color.multiplyScalar(1.7);if(m.name==='Packed snow blocks'){m.color.set('#c3d4df');m.roughness=.94}if(m.name==='Igloo lantern glass'||m.name==='Exterior lantern glass'){if(!replacements.has(m)){const glass=new T.MeshBasicMaterial({color:'#d4ad70'});glass.name=m.name;glass.userData.level=1;replacements.set(m,glass);if(m.name==='Igloo lantern glass')controlledGlass.push(glass)}return replacements.get(m)}return m};o.material=Array.isArray(o.material)?o.material.map(convert):convert(o.material)}});root.add(model);loaded++;document.documentElement.dataset.igloo=loaded===2?'ready':'loading';return model;
 }).catch(error=>{document.documentElement.dataset.igloo='failed';console.error('The Snowlight Igloo could not load.',error);return null});
 const ready=Promise.all([load('snow-shell'),load('interior')]);
 function mesh(geo,mat,xx,yy,zz,parent=root){const o=new T.Mesh(geo,mat);o.position.set(xx,yy,zz);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
 function box(w,h,d,m,xx,yy,zz,parent=root){return mesh(new RoundedBoxGeometry(w,h,d,2,.012),m,xx,yy,zz,parent)}
 const oak=pbr('wood','#846344',1),brass=new T.MeshStandardMaterial({color:'#ad925b',metalness:.65,roughness:.4});

 // A sealed frosted lens closes the crown and brings cool moonlight into the room.
 const aurora=snowlight(root,brass),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const lensMat=new T.MeshPhysicalMaterial({map:frostGlass(),color:'#adc6d1',roughness:.34,metalness:.04,clearcoat:.3,clearcoatRoughness:.25,emissive:'#607f94',emissiveIntensity:.07});
 const lens=mesh(new T.SphereGeometry(1,48,24),lensMat,0,4.0,0);lens.scale.set(.68,.27,.68);lens.castShadow=false;
 const moonlight=new T.PointLight('#a4c8df',1.0,7,2);moonlight.position.set(0,2.8,0);root.add(moonlight);

 const lampPositions=[[0,1.75,-2.8,1.5],[-2.2,1.65,1.5,1.8],[2.5,1.65,.3,1.3],[0,2.1,.10,6],[0,1.18,4.40,1.1],[0,1.35,1.3,2.0]];
 for(const [xx,yy,zz,power]of lampPositions){const light=new T.PointLight('#ffdbab',power,8,1.8);light.position.set(xx,yy,zz);light.userData.fullPower=power;root.add(light);lights.push(light)}
 const guideLight=new T.PointLight('#ffd7a0',.8,6,1.8);guideLight.position.set(-3.6,1.65,9.0);root.add(guideLight);

 // A tactile brass toggle, mounted on an oak post beside the inside entrance.
 const control=new T.Group();control.position.set(1.45,0,2.80);control.rotation.y=-Math.PI/2;root.add(control);
 box(.075,1.55,.075,oak,0,.89,-.06,control);box(.43,.62,.055,oak,0,1.30,0,control);
 const c=document.createElement('canvas');c.width=384;c.height=512;const g=c.getContext('2d');g.fillStyle='#334e4e';g.fillRect(0,0,384,512);g.strokeStyle='#b79e6b';g.lineWidth=6;g.strokeRect(12,12,360,488);g.textAlign='center';g.fillStyle='#e3d5b7';g.font='bold 38px Georgia';g.fillText('SNOWLIGHT',192,84);g.font='28px Georgia';g.fillText('LANTERNS',192,128);g.font='21px Georgia';g.fillText('E · ON / OFF',192,438);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;mesh(new T.PlaneGeometry(.38,.56),new T.MeshStandardMaterial({map,roughness:.9}),0,1.30,.031,control);
 const lever=new T.Group();lever.position.set(0,1.21,.075);control.add(lever);mesh(new T.CylinderGeometry(.012,.015,.14,16),brass,0,.065,0,lever);mesh(new T.SphereGeometry(.026,20,12),brass,0,.145,0,lever);lever.rotation.x=-.40;

 // Snow banks stop outside the shell, leaving the timber floor and low tunnel clear.
 for(let i=0;i<17;i++){const a=.42+i/16*(Math.PI*2-.84);drift(root,Math.sin(a)*5.12,-.03,Math.cos(a)*5.12,.65,.16,.65)}
 drift(root,-1.9,.01,8.12,.56,.22,.86);drift(root,1.96,.01,8.12,.52,.20,.78);
 evergreen(root,-7.6,-3.0,5.4);evergreen(root,-6.4,-7.2,6.8);evergreen(root,6.7,-5.9,4.6);

 function obstacle(xx,zz,w,d){obstacles.push({x:x+xx,z:z+zz,w:w/2,d:d/2})}
 obstacle(-2.82,-.35,1.04,2.92);obstacle(0,-.65,1.45,1.45);obstacle(2.8,-.7,.80,1.94);obstacle(0,-3.10,1.98,.67);obstacle(-2.4,1.65,.70,.67);obstacle(1.45,2.80,.10,.12);obstacle(-2.4,8.70,1.85,.18);obstacle(2.65,7.18,.65,1.45);
 const local=p=>({x:p.x-x,z:p.z-z});
 const tunnel=p=>p.z>3.55&&p.z<8.75&&Math.abs(p.x)<2.05;
 function ceiling(p){
  if(tunnel(p)&&Math.abs(p.x)<1.25)return .30+Math.sqrt(Math.max(0,1.25**2-(Math.abs(p.x)+.22)**2));
  const r=Math.hypot(p.x,p.z)+.18;
  if(r<4.26)return .08+3.72*Math.sqrt(Math.max(0,1-(r/4.26)**2));
  return Infinity;
 }
 function maxEyeHeight(position){return Math.max(1.02,ceiling(local(position))-.18)}
 function inRoom(position){const p=local(position);return Math.hypot(p.x,p.z)<4.30}
 function inTunnel(position){const p=local(position);return p.z>3.55&&p.z<8.65&&Math.abs(p.x)<1.25}
 function nearDesk(position){const p=local(position);return Math.hypot(p.x-2.65,p.z+.9)<1.65&&inRoom(position)}
 function nearSwitch(position){const p=local(position);return Math.hypot(p.x-1.45,p.z-2.8)<1.80&&inRoom(position)}
 return {root,x,z,ready,inside:inRoom,inTunnel,maxEyeHeight,
  containsFootprint(xx,zz){return Math.abs(xx-x)<7.2&&zz>z-7.5&&zz<z+13},
  underRoof(xx,zz){const p={x:xx-x,z:zz-z};return Math.hypot(p.x,p.z)<4.95||(p.z>3.6&&p.z<8.5&&Math.abs(p.x)<1.75)},
  blocked(xx,zz,eyeHeight=2){
   const p={x:xx-x,z:zz-z},r=Math.hypot(p.x,p.z);
   if(tunnel(p)){if(Math.abs(p.x)>.87)return true;return eyeHeight+.18>ceiling(p)+.01}
   if(r>3.90&&r<5.18)return true;
   return r<3.90&&eyeHeight+.18>ceiling(p)+.01;
  },
  prompt(position){
   if(nearDesk(position))return "E · Trace the expedition on the polar chart";
   if(nearSwitch(position))return `E · ${lit?'Dim':'Light'} the igloo lanterns`;
   const p=local(position);if(p.z>3.3&&p.z<11.3&&Math.abs(p.x)<2.0)return inTunnel(position)?'Follow the low tunnel · Hold X to crouch':'Hold X to crouch through the entrance';
   return null;
  },
  interact(position){if(nearDesk(position)){openPolarLog();return "The Northern Reaches · Expedition journal"}if(!nearSwitch(position))return null;lit=!lit;document.documentElement.dataset.iglooLanterns=lit?'on':'off';return lit?'The igloo fills with warm lantern light.':'The lanterns dim. Look up to see the northern lights.'},
  update(dt){
   aurora(dt,lit,reduced.matches);
   for(const light of lights)light.intensity=T.MathUtils.damp(light.intensity,lit?light.userData.fullPower:.04,5,dt);
   for(const material of controlledGlass){material.userData.level=T.MathUtils.damp(material.userData.level,lit?1:.08,5,dt);material.color.set('#d4ad70').multiplyScalar(material.userData.level)}
   lever.rotation.x=T.MathUtils.damp(lever.rotation.x,lit?-.40:.40,6,dt);document.documentElement.dataset.iglooLanterns=lit?'on':'off';
  },
  get lanternsOn(){return lit}
 };
}

// Coordinates follow the printed expedition route on the framed chart.
function openPolarLog(){
 const stops=[
  [38.6,75,'Christmas Village','Dawn · The baker tucked two warm buns into my mittens. By the last spruce, the butter had soaked through the paper.'],
  [42.9,64,'The ice crossing','Noon · A blue seam opened across the trail. We followed fox tracks east until the runners found solid snow again.'],
  [46.2,57,'North Pole','Midnight · We planted the brass star. In the hush I could hear the frost ticking on the lantern glass. Then the whole sky turned green.']
 ];
 const log=document.createElement('dialog');
 log.id='polarLog';
 log.setAttribute('aria-label','Polar expedition journal');
 log.innerHTML=`<style>
 #polarLog{box-sizing:border-box;width:min(1000px,96vw,116vh);max-height:94vh;overflow:auto;padding:clamp(9px,2vw,20px);background:#173640;color:#fff3ce;border:3px double #dbb675;border-radius:12px;font:18px/1.4 Georgia,serif}
 #polarLog::backdrop{background:#07131bd9}
 #polarLog .logHead{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;font-size:1.2em}
 #polarLog button{padding:7px 12px;font:16px Georgia,serif;color:inherit;background:#244c54;border:1px solid #cda969;border-radius:6px;cursor:pointer}
 #polarLog button[aria-pressed=true],#polarLog button:hover{background:#872e29}
 #polarLog nav{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}
 #polarLog p{margin:10px 0 0}
 #polarLog i{position:absolute;transform:translate(-50%,-50%);width:3%;aspect-ratio:1;border:2px solid #962d21;border-radius:50%;box-shadow:0 0 0 2px #ffe29b,0 0 14px #ffd879}
 </style><div class="logHead">Explorer’s field log<button>Close</button></div>
 <div style="position:relative"><img style="width:100%;display:block" src="./models/igloo/polar-chart.png" alt="The Northern Reaches. The red route runs northeast from Christmas Village over the frozen sea to the North Pole."><i></i></div>
 <nav aria-label="Expedition stops"></nav><p aria-live="polite"></p>`;
 const nav=log.querySelector('nav'),ring=log.querySelector('i');
 stops.forEach(([left,top,name,note],index)=>{
  const button=document.createElement('button');
  button.textContent=(index+1)+' · '+name;
  button.onclick=()=>{
   for(const item of nav.children)item.setAttribute('aria-pressed',String(item===button));
   ring.style.left=left+'%';ring.style.top=top+'%';
   log.querySelector('p').textContent=note;
  };
  nav.append(button);
 });
 nav.firstChild.click();
 log.querySelector('button').onclick=()=>log.close();
 log.onclose=()=>log.remove();
 document.exitPointerLock?.();
 document.body.append(log);
 log.showModal();
}
