import {surfaceTexture} from './surface-source.js';
import {littleRailway} from './little-railway.js';
import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/addons/loaders/GLTFLoader.js';
import {fabricMaterial} from './plush-props.js';
export const TREE_PALETTES={cranberry:{title:'Cranberry & antique gold',main:'#9b424d',accent:'#bd9e62'},midwinter:{title:'Midwinter blue & champagne',main:'#65899e',accent:'#d0bd8f'},woodland:{title:'Woodland green & copper',main:'#4b7661',accent:'#b5754e'}};
export function decorRecord(r){if(!r||!Number.isSafeInteger(r.completed)||r.completed<0)return null;return{palette:Object.hasOwn(TREE_PALETTES,r.palette)?r.palette:'cranberry',step:Number.isInteger(r.step)&&r.step>=0&&r.step<=3?r.step:0,completed:r.completed,lit:r.lit!==false}}
const ease=(v,a=0,b=1)=>T.MathUtils.smoothstep(v,a,b);
export function buildDecorTree(root,c){const{M,mesh,box,beam,tube,lathe,combine}=c,base=new T.Vector3(0,.25,-1.2),fir=new T.Group();fir.position.copy(base);root.add(fir);fir.name='Indoor balsam fir · detailed needle sprays';let loaded=false,failed=false,step=0,lit=true,palette='cranberry';
 const firMap=surfaceTexture('./models/fireplace/fir-spray.png');firMap.colorSpace=T.SRGBColorSpace;firMap.anisotropy=8;const needles=new T.MeshStandardMaterial({map:firMap,alphaTest:.58,side:T.DoubleSide,roughness:.98,color:'#aabda0'});
 const main=new T.MeshPhysicalMaterial({color:TREE_PALETTES.cranberry.main,metalness:.30,roughness:.31,clearcoat:.55,clearcoatRoughness:.18}),accent=new T.MeshStandardMaterial({color:TREE_PALETTES.cranberry.accent,metalness:.62,roughness:.37}),thread=new T.MeshStandardMaterial({color:'#b7a477',roughness:.96}),wire=new T.MeshStandardMaterial({color:'#354e3d',roughness:.9}),bulbMat=new T.MeshStandardMaterial({color:'#bfab7b',emissive:'#ffcb77',emissiveIntensity:0,roughness:.35});
 // Paired displays flank the fir. Their finishes share the tree's palette
 // and light circuit, including saved designs and the dimmer.
 const bead=new T.SphereGeometry(.035,10,7);
 const jewel=new T.OctahedronGeometry(1);
 for(const side of [-1,1]){
  const z=-1;
  const cable=[];
  for(let j=0;j<=32;j++){
   const u=j/32,x=side*(1.45+2.82*u),y=5.58-.58*Math.sin(Math.PI*u);
   cable.push([x,y,z+.05]);
   if(j%2)mesh(bead,bulbMat,x,y-.018,z+.05);
  }
  tube(cable,.012,wire);
  for(const [i,[offset,y,r,stretch]] of [[1.65,4.55,.23,1.36],[2.37,3.84,.35,1],[3.13,4.32,.24,1.26],[3.94,3.78,.29,1]].entries()){
   const x=side*offset,h=r*stretch;
   const body=i%2?main:accent,trim=i%2?accent:main;
   beam([x,5.61,z],[x,y+h+.11,z],.012,.012,thread);
   mesh(new T.TorusGeometry(.046,.009,6,18),M.gold,x,y+h+.085,z);
   lathe([[.083,0],[.083,.045],[.065,.067],[0,.067]],M.gold,x,y+h-.019,z);
   mesh(new T.SphereGeometry(r,32,24),body,x,y,z).scale.y=stretch;
   for(const d of [-1,1]){
    mesh(new T.TorusGeometry(r*.934,.012,6,40),trim,x,y+d*h*.36,z).rotation.x=Math.PI/2;
    mesh(new T.TorusGeometry(r*.866,.007,6,40),M.gold,x,y+d*h*.5,z).rotation.x=Math.PI/2;
   }
   for(let k=0;k<12;k++){
    const a=k*Math.PI/6;
    const gem=mesh(jewel,k%2?trim:M.cream,x+r*Math.sin(a),y,z+r*Math.cos(a));
    gem.rotation.y=a;gem.scale.set(r*.16,h*.285,.018);
    if(!(k%2))mesh(bead,bulbMat,x+(r+.014)*Math.sin(a),y,z+(r+.014)*Math.cos(a)).scale.setScalar(.54);
   }
   lathe([[0,0],[.036,.056],[.025,.09],[.054,.115],[0,.126]],M.gold,x,y-h-.11,z);
  }
 }
 // A turned stand, wide wool tree skirt, and five detailed miniature houses fit beneath the branches.
 lathe([[0,0],[.25,0],[.27,.04],[.22,.10],[.15,.14],[.12,.34],[.095,.36],[.08,.34],[.08,.16],[0,.16]],M.iron,0,.19,-1.2);for(const a of[0,Math.PI/2,Math.PI,Math.PI*1.5]){const dx=Math.sin(a),dz=Math.cos(a);beam([dx*.12,.36,-1.2+dz*.12],[dx*.58,.22,-1.2+dz*.58],.075,.10,M.walnut);mesh(new T.SphereGeometry(.035,12,8),M.gold,dx*.11,.48,-1.2+dz*.11)}
 const skirtMat=fabricMaterial('#965c64','tartan');mesh(new T.CylinderGeometry(2.02,2.02,.035,128),skirtMat,0,.2075,-1.2);for(const r of[1.90,1.97])mesh(new T.TorusGeometry(r,.006,5,160),thread,0,.228,-1.2).rotation.x=Math.PI/2;
 const villageWindows=[],railway=littleRailway(root,villageWindows);
 function runTrain(dt,reduced){railway.tick(dt,step===3&&lit&&!reduced)}
 const stars=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5,r=i%2?.044:.100;i?stars.lineTo(Math.sin(a)*r,Math.cos(a)*r):stars.moveTo(Math.sin(a)*r,Math.cos(a)*r)}stars.closePath();const starGeo=new T.ExtrudeGeometry(stars,{depth:.024,bevelEnabled:true,bevelSize:.004,bevelThickness:.003,bevelSegments:2});starGeo.translate(0,0,-.012);
 const ornaments=[],homes=[],targets=[],restQ=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2);for(let i=0;i<30;i++){const g=new T.Group(),wooden=i%5<2;g.name=wooden?'Carved and gilded star ornament':'Glazed bauble with brass cap and hanging loop';root.add(g);if(wooden){mesh(starGeo,i%2?M.oak:accent,0,0,0,g);mesh(new T.TorusGeometry(.009,.002,5,16),thread,0,.09,.015,g);tube([[0,.10,.015],[0,.17,.01],[.006,.20,0]],.0018,thread,g)}else{mesh(new T.SphereGeometry(.085,28,20),i%2?accent:main,0,0,0,g);lathe([[.014,0],[.019,.004],[.020,.016],[.014,.023],[0,.023]],M.gold,0,.078,0,g);mesh(new T.TorusGeometry(.011,.0022,6,20),M.gold,0,.110,0,g);tube([[0,.121,0],[0,.17,0],[.006,.20,0]],.0018,thread,g);for(const y of [-.018,.018])mesh(new T.TorusGeometry(.0834,.0018,5,36),M.gold,0,y,0,g).rotation.x=Math.PI/2;for(let j=0;j<8;j++){const a=j*Math.PI/4;mesh(new T.OctahedronGeometry(.006),M.gold,Math.sin(a)*.085,0,Math.cos(a)*.085,g).scale.y=1.65}}combine(g);const home=new T.Vector3(-4.80+i%10*.30,wooden?1.345:1.421,2.27+Math.floor(i/10)*.35);g.position.copy(home);g.quaternion.copy(restQ);ornaments.push(g);homes.push(home)}
 // A real drum reel keeps the light strand coiled until the decorating key is wound.
 const reel=new T.Group();reel.name='Wooden fairy-light reel and brass winding key';reel.position.set(5.1,1.31,2.65);root.add(reel);const drum=new T.Group();reel.add(drum);drum.position.y=.20;for(const x of[-.23,.23]){const cheek=mesh(new T.CylinderGeometry(.20,.20,.027,48),M.oak,x,0,0,drum);cheek.rotation.z=Math.PI/2}const core=mesh(new T.CylinderGeometry(.075,.075,.47,32),M.walnut,0,0,0,drum);core.rotation.z=Math.PI/2;for(let i=0;i<27;i++){const ring=mesh(new T.TorusGeometry(.12+(i%3)*.012,.003,5,48),wire,-.19+i*.014,0,0,drum);ring.rotation.y=Math.PI/2}for(const x of[-.29,.29]){box(.06,.36,.14,M.russet,x,.18,0,reel);box(.15,.045,.32,M.oak,x,.0225,0,reel)}const key=new T.Group();key.position.set(-.32,.20,0);reel.add(key);beam([0,0,0],[-.1,0,0],.013,.013,M.gold,key);for(const s of[-1,1]){const bow=mesh(new T.TorusGeometry(.043,.008,8,32),M.gold,-.11,0,s*.038,key);bow.rotation.y=Math.PI/2}combine(drum);combine(key);
 const points=[];for(let i=0;i<=360;i++){const u=i/360,y=.63+u*3.66,a=-Math.PI/2+u*Math.PI*10,r=1.57*(1-y/4.6)**.87+.07;points.push(new T.Vector3(Math.sin(a)*r,y,Math.cos(a)*r).add(base))}const curve=new T.CatmullRomCurve3(points),cableGeo=new T.TubeGeometry(curve,360,.0045,5,false),cable=mesh(cableGeo,wire,0,0,0,root);const bulbs=new T.InstancedMesh(new T.SphereGeometry(.021,10,8),bulbMat,100),dummy=new T.Object3D();root.add(bulbs);const bulbPoints=[];for(let i=0;i<100;i++){const p=curve.getPointAt((i+.3)/100);bulbPoints.push(p);dummy.position.copy(p);dummy.scale.set(1,1.45,1);dummy.updateMatrix();bulbs.setMatrixAt(i,dummy.matrix)}
 const looseGeo=new T.BufferGeometry();looseGeo.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(6),3));const loose=new T.Line(looseGeo,new T.LineBasicMaterial({color:'#415e45'}));root.add(loose);loose.visible=false;
 const topper=new T.Group();topper.name='Faceted brass tree star with fitted socket';root.add(topper);const large=starGeo.clone();large.scale(3.15,3.15,2.1);mesh(large,accent,0,0,0,topper);const inset=mesh(large,M.cream,0,0,.036,topper);inset.scale.set(.78,.78,.36);for(let i=0;i<5;i++){const a=i*Math.PI*2/5;beam([0,0,.057],[Math.sin(a)*.27,Math.cos(a)*.27,.034],.007,.007,M.gold,topper)}lathe([[.023,0],[.025,.04],[.021,.18],[.014,.26],[0,.26],[0,.242],[.010,.242],[.017,.18],[.021,.04],[.019,0]],M.gold,0,-.35,0,topper);combine(topper);const starHome=new T.Vector3(5.1,1.405,4.55),starTarget=new T.Vector3(0,5.11,-1.2);topper.position.copy(starHome);topper.rotation.x=-Math.PI/2;const homeStarQ=topper.quaternion.clone(),targetStarQ=new T.Quaternion();
 const glow=new T.PointLight('#ffce85',0,8,1.9);glow.position.set(0,2.0,.25);glow.userData.power=0;root.add(glow);
 function select(id){palette=id;main.color.set(TREE_PALETTES[id].main);accent.color.set(TREE_PALETTES[id].accent)}
 function lights(u){const n=Math.floor(T.MathUtils.clamp(u,0,1)*100);bulbs.count=n;cableGeo.setDrawRange(0,Math.floor(T.MathUtils.clamp(u,0,1)*360)*5*6);cable.visible=u>0;bulbs.visible=n>0}
 function pose(stage,isLit=true){step=stage;lit=isLit;lights(stage>0?1:0);ornaments.forEach((g,i)=>{g.position.copy(stage>1&&targets[i]?targets[i]:homes[i]);g.quaternion.copy(stage>1?new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),i*1.73):restQ);g.visible=loaded});topper.position.copy(stage===3?starTarget:starHome);topper.quaternion.copy(stage===3?targetStarQ:homeStarQ);loose.visible=false;bulbMat.emissiveIntensity=stage===3&&isLit?2.4:0;villageWindows.forEach(m=>m.emissiveIntensity=stage===3&&isLit?1.8:0);glow.intensity=stage===3&&isLit?2.3:0;glow.userData.power=glow.intensity}
 const ready=Promise.all([new GLTFLoader().loadAsync('./models/tree-farm/fir.glb?v=varieties-3'),fetch('./models/tree-farm/branch-tips.json?v=varieties-3').then(r=>{if(!r.ok)throw Error('Missing tree branch attachment points');return r.json()})]).then(([gltf,tips])=>{const model=gltf.scene;model.traverse(o=>{if(!o.isMesh)return;if(o.material.name==='Farm settled snow'){o.visible=false;return}o.castShadow=o.receiveShadow=true;if(o.material.name==='Farm needle photograph sprays'){o.material=needles;o.userData.excludeAO=true}if(o.material.name.includes('needle')&&o.material.name!=='Farm blue green needles'){o.userData.excludeAO=true;o.castShadow=false}if(o.material.map)o.material.map.anisotropy=8});fir.add(model);const usable=tips.filter(p=>p[1]>1.0&&p[1]<3.85),chosen=new Set();for(let i=0;i<30;i++){let k=(i*17+9)%usable.length;while(chosen.has(k))k=(k+1)%usable.length;chosen.add(k);targets.push(new T.Vector3(...usable[k]).add(base).add(new T.Vector3(0,-.20,0)))}loaded=true;pose(step,lit);return fir}).catch(e=>{failed=true;console.error('The decorating barn fir could not load',e);return null});pose(0);
 function wind(t,reduced){const u=ease(t,0,5.0);lights(reduced?(u===1?1:0):u);key.rotation.x=reduced?0:t*5;drum.rotation.x=reduced?0:-t*2.5;loose.visible=!reduced&&t>0&&t<5;const p=curve.getPointAt(u),start=new T.Vector3(5.1,1.64,2.65),a=looseGeo.attributes.position;a.setXYZ(0,start.x,start.y,start.z);a.setXYZ(1,p.x,p.y,p.z);a.needsUpdate=true;looseGeo.computeBoundingSphere();return t>=5}
 const q=new T.Quaternion(),yAxis=new T.Vector3(0,1,0);function hang(t,reduced){for(let i=0;i<ornaments.length;i++){const u=ease((t-i*.10)/1.7),g=ornaments[i];g.position.lerpVectors(homes[i],targets[i],reduced?(u===1?1:0):u);if(!reduced)g.position.y+=Math.sin(u*Math.PI)*(1.4+Math.floor(i/10)*.20);q.setFromAxisAngle(yAxis,i*1.73);g.quaternion.copy(restQ).slerp(q,reduced?(u===1?1:0):u)}return t>=4.7}
 function crown(t,reduced){const u=ease(t,0,3.9);topper.position.lerpVectors(starHome,starTarget,reduced?(u===1?1:0):u);if(!reduced)topper.position.y+=Math.sin(u*Math.PI)*1.8;topper.quaternion.copy(homeStarQ).slerp(targetStarQ,reduced?(u===1?1:0):u);const light=ease(t,3.4,4.6);bulbMat.emissiveIntensity=light*2.4;villageWindows.forEach((m,i)=>m.emissiveIntensity=ease(t,4.1+i*.25,4.5+i*.25)*1.8);glow.intensity=light*2.3;glow.userData.power=glow.intensity;return t>=5.7}
 return{runTrain,ready,fir,ornaments,homes,targets,topper,starHome,starTarget,bulbs,cable,cableGeo,bulbMat,villageWindows,glow,reel,key,drum,loose,select,pose,wind,hang,crown,get loaded(){return loaded},get failed(){return failed},get palette(){return palette}};
}
