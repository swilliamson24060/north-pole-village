import * as T from './vendor/three.module.js';
import {musicCraft} from './music-props.js';
import {canvasArt} from './lodge-art.js?v=wish-1';
import {WISH_RIBBONS,makeWishTag,buildWishCraft,WISH_ANCHORS} from './wish-tags.js?v=ink2';
export const WISH_BLOCKS=[[0,-1.1,2.7,2.7],[-3.6,4.8,1.95,.95],[-4.75,4.05,.18,.18],[-2.45,4.05,.18,.18],[-5.5,-.6,1.12,2.75],[5.5,1.2,1.12,2.75],[-1.95,8.4,.18,.18],[1.95,8.4,.18,.18],[-8.1,1.6,.18,.18],[-8.1,3.6,.18,.18]];
export function buildWishGrove(root,finish){const c=musicCraft(root,finish),{M,staticRoot,mesh,box,beam,tube,lathe,lantern,combine}=c;M.flame.opacity=.32;M.core.color.set('#e8c995');M.russet.color.set('#526f64');M.oak.color.set('#b79c77');M.walnut.color.set('#7b6650');M.gold.roughness=.70;
 const barkArt=canvasArt(1024,1024,q=>{q.fillStyle='#bbb9a9';q.fillRect(0,0,1024,1024);let seed=1093;const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};for(let i=0;i<55000;i++){const x=rand()*1024,y=rand()*1024;q.fillStyle=rand()>.5?'#fff8df15':'#514a3b12';q.fillRect(x,y,1+rand()*2,2+rand()*9)}for(let i=0;i<850;i++){const x=rand()*1024,y=rand()*1024,w=6+rand()*85;q.strokeStyle=i%5?'#58574774':'#393b3299';q.lineWidth=.6+rand()*2.8;q.beginPath();q.moveTo(x,y);q.bezierCurveTo(x+w*.3,y-1,x+w*.7,y+2,x+w,y);q.stroke();if(i%5===0){q.strokeStyle='#f3ead28c';q.lineWidth=1;q.beginPath();q.moveTo(x,y+4);q.lineTo(x+w*.88,y+4);q.stroke()}}for(let i=0;i<12;i++){const x=rand()*1024,y=rand()*1024;q.save();q.translate(x,y);q.rotate((rand()-.5)*.4);q.fillStyle='#575b4b';q.beginPath();q.ellipse(0,0,7+rand()*13,3+rand()*5,0,0,7);q.fill();q.strokeStyle='#ded7bc';q.lineWidth=2;q.beginPath();q.ellipse(0,0,18,10,0,0,7);q.stroke();q.restore()}});barkArt.texture.wrapS=barkArt.texture.wrapT=T.RepeatWrapping;barkArt.texture.anisotropy=8;const bark=new T.MeshStandardMaterial({map:barkArt.texture,bumpMap:barkArt.texture,bumpScale:.012,roughness:.96,color:'#d5d3bd'}),branches=[],attachments=[],up=new T.Vector3(0,1,0);
 // Tapered, slightly fluted branch surfaces follow curved centre lines; snow sits on the upper side.
 function branch(points,r0,r1,segments=28,snow=true){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),length=curve.getLength(),radial=14,frames=curve.computeFrenetFrames(segments,false),v=[],uv=[],idx=[];for(let i=0;i<=segments;i++){const u=i/segments,p=curve.getPoint(u),r=T.MathUtils.lerp(r0,r1,u)**1*(1+.035*Math.sin(u*11));for(let j=0;j<=radial;j++){const a=j/radial*Math.PI*2,rr=r*(1+.035*Math.sin(a*5+u*4)),n=frames.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(frames.binormals[i],Math.sin(a)),o=p.clone().addScaledVector(n,rr);v.push(...o.toArray());uv.push(j/radial,u*length/1.4)}if(i<segments)for(let j=0;j<radial;j++){const a=i*(radial+1)+j,b=a+radial+1;idx.push(a,a+1,b,a+1,b+1,b)}}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();mesh(geo,bark);branches.push(curve);
 if(snow){const sv=[],su=[],si=[],n=8;for(let i=0;i<=segments;i++){const u=i/segments,p=curve.getPoint(u),t=curve.getTangent(u),vertical=up.clone().addScaledVector(t,-up.dot(t)).normalize(),side=new T.Vector3().crossVectors(t,vertical).normalize(),r=T.MathUtils.lerp(r0,r1,u)+.022;for(let j=0;j<=n;j++){const a=(j/n-.5)*1.8,o=p.clone().addScaledVector(vertical,Math.cos(a)*r).addScaledVector(side,Math.sin(a)*r);sv.push(...o.toArray());su.push(j/n,u*length/2)}if(i<segments)for(let j=0;j<n;j++){const a=i*(n+1)+j,b=a+n+1;si.push(a,a+1,b,a+1,b+1,b)}}const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(sv,3));sg.setAttribute('uv',new T.Float32BufferAttribute(su,2));sg.setIndex(si);sg.computeVertexNormals();const o=mesh(sg,M.snow);o.material.side=T.DoubleSide}return curve}
 const trunk=branch([[0,.02,-1.1],[-.16,1.5,-1.03],[.04,3,-1.15],[.28,5,-1.35],[.10,7.2,-1.2],[.35,9.1,-1]],.61,.010,64,false);for(let i=0;i<8;i++){const a=i*Math.PI/4;branch([[Math.sin(a)*.18,.23,-1.1+Math.cos(a)*.18],[Math.sin(a)*.65,.12,-1.1+Math.cos(a)*.65],[Math.sin(a)*1.24,.015,-1.1+Math.cos(a)*1.24]],.19,.018,20,false)}
 const hangers=[];
 for(let i=0;i<8;i++){const a=i*2.399,base=trunk.getPoint(.27+i*.065),reach=4.2+(i%3)*.46,end=new T.Vector3(Math.sin(a)*reach,base.y+2.0+(i%2)*.5,-1.1+Math.cos(a)*reach),middle=base.clone().lerp(end,.43);middle.y+=.35;const limb=branch([base.toArray(),middle.toArray(),end.toArray()],.23-i*.015,.004,36);attachments.push(limb.getPoint(.68));for(let j=0;j<3;j++){const start=limb.getPoint(.40+j*.23),angle=a+(j%2?-.65:.6),tip=start.clone().add(new T.Vector3(Math.sin(angle)*(1.55+j*.17),1.4+(i%3)*.10,Math.cos(angle)*(1.55+j*.17))),mid=start.clone().lerp(tip,.55);mid.y+=.13;const fork=branch([start.toArray(),mid.toArray(),tip.toArray()],.074,.004,24);if(j!==1)hangers.push(fork.getPoint(.9));if(j===1)attachments.push(fork.getPoint(.55));for(let k=0;k<3;k++){const p=fork.getPoint(.47+k*.22),a2=angle+(k%2?.75:-.65),t=p.clone().add(new T.Vector3(Math.sin(a2)*(.68+k*.08),.52+k*.10,Math.cos(a2)*(.68+k*.08)));branch([p.toArray(),p.clone().lerp(t,.55).add(new T.Vector3(0,.08,0)).toArray(),t.toArray()],.018,.0025,14,false)}}}
 for(const [i,end]of WISH_ANCHORS.entries()){const base=trunk.getPoint(.19+i*.027),mid=base.clone().lerp(end,.56);mid.y+=.13;const beyond=end.clone().add(new T.Vector3(end.x,0,end.z+1.1).normalize().multiplyScalar(.55)).add(new T.Vector3(0,.45,0));branch([base.toArray(),mid.toArray(),end.toArray(),beyond.toArray()],.14-i*.009,.003,36)}
 // Cloisonné ornaments hang from the outer forks, away from the tag cords.
 const heart=new T.Shape();
 heart.moveTo(0,-.205);
 heart.bezierCurveTo(-.51,.14,-.12,.31,0,.103);
 heart.bezierCurveTo(.12,.31,.51,.14,0,-.205);
 const moon=new T.Shape();
 moon.moveTo(.105,.19);
 moon.bezierCurveTo(-.29,.29,-.29,-.31,.15,-.16);
 moon.bezierCurveTo(-.075,-.16,-.11,.088,.105,.19);
 const star=new T.Shape(Array.from({length:10},(_,i)=>{
  const a=i*Math.PI/5,r=i%2?.10:.222;
  return new T.Vector2(Math.sin(a)*r,Math.cos(a)*r);
 }));
 const enamel={};
 const motifs=[[heart,'kindness','#ea5965'],[moon,'peace','#80d6ff'],[star,'wonder','#ffbf49']].map(([shape,id,color])=>{
  const glass=new T.MeshPhysicalMaterial({color,emissive:color,emissiveIntensity:.25,clearcoat:.75,roughness:.23});
  enamel[id]=glass;
  const form=new T.ExtrudeGeometry(shape,{depth:.034,bevelSize:.008,bevelThickness:.006,bevelSegments:2,curveSegments:14});
  return {glass,form};
 });
 const frame=new T.TorusGeometry(.265,.014,8,48);
 for(const [i,tip] of hangers.entries()){
  const length=.71+(i%4)*.12;
  const ornament=new T.Group();
  ornament.position.copy(tip);ornament.position.y-=length;
  ornament.rotation.y=.43*Math.sin(i*3.7);
  staticRoot.add(ornament);
  beam([0,.26,0],[0,length,0],.009,.009,M.gold,ornament);
  mesh(frame,M.gold,0,0,0,ornament);
  const {glass,form}=motifs[i%3];
  mesh(form,M.gold,0,0,-.017,ornament);
  mesh(form,glass,0,0,-.021,ornament).scale.set(.87,.87,1.24);
  beam([0,.265,0],[0,.08,0],.012,.012,M.gold,ornament);
  mesh(new T.OctahedronGeometry(.047),glass,0,-.312,0,ornament).scale.y=1.45;
 }
 function answer(kind,t,reduced){
  for(const [id,m] of Object.entries(enamel)){
   const pulse=!reduced&&t<9?Math.sin(Math.PI*t/9)**2:0;
   m.emissiveIntensity=id===kind?1.55+1.7*pulse:.25;
  }
 }
 const packed=M.snow.clone();packed.color.set('#bdcbd0');packed.normalScale.set(.13,.13);mesh(new T.CircleGeometry(8.65,128),packed,0,.029,.2).rotation.x=-Math.PI/2;
 function sign(title,sub,w,h,x,y,z,yaw=0,parent=staticRoot){const high=Math.round(1024*h/w),art=canvasArt(1024,high,q=>{q.fillStyle='#344f47';q.fillRect(0,0,1024,high);q.strokeStyle='#b9a06b';q.lineWidth=4;q.strokeRect(8,8,1008,high-16);q.textAlign='center';q.textBaseline='middle';q.fillStyle='#eadcb6';q.font=`${high*.30}px Georgia`;q.fillText(title,512,high*.38,980);q.font=`${high*.17}px Georgia`;q.fillText(sub,512,high*.74,980)});const o=mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:art.texture,roughness:1}),x,y,z,parent);o.rotation.y=yaw;return o}
 // A broad entrance and a second lantern opening keep the clearing freely walkable.
 for(const x of[-1.95,1.95]){box(.16,3.05,.16,M.walnut,x,1.55,8.4);box(.28,.13,.28,M.stone,x,.12,8.4)}beam([-2.12,3.02,8.4],[0,3.37,8.4],.14,.18,M.oak);beam([0,3.37,8.4],[2.12,3.02,8.4],.14,.18,M.oak);sign('THE WOODLAND WISHING TREE','A LITTLE KINDNESS TAKES ROOT',3.55,.49,0,2.85,8.51);for(const z of[1.6,3.6]){box(.13,1.15,.13,M.walnut,-8.1,.60,z);box(.22,.07,.22,M.snow,-8.1,1.21,z)}
 function bench(x,z,yaw){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=yaw;staticRoot.add(g);for(const xx of[-1.05,1.05]){for(const zz of[-.28,.28])box(.12,.44,.12,M.walnut,xx,.27,zz,g);box(.10,.98,.10,M.walnut,xx,.88,-.28,g)}for(const zz of[-.27,0,.27])box(2.65,.09,.245,M.oak,0,.55,zz,g,.022);for(const y of[.94,1.18])box(2.48,.18,.075,M.oak,0,y,-.29,g,.020);for(const xx of[-1.08,1.08])box(.14,.08,.68,M.oak,xx,.94,.02,g,.025);for(const xx of[-.95,.95])box(.28,.035,.20,M.snow,xx,.615,-.23,g,.025);return g}bench(-5.5,-.6,1.66);bench(5.5,1.2,-1.68);
 // The tag and pencil lie on a sloping desk beneath a small supported shelter.
 const desk=box(1.95,.11,.95,M.oak,-3.6,1.32,4.8,staticRoot,.025);desk.rotation.x=.14;for(const x of[-4.35,-2.85])for(const z of[4.45,5.13])box(.11,1.16,.11,M.walnut,x,.61,z);box(1.65,.075,.66,M.russet,-3.6,.43,4.8);for(const x of[-4.75,-2.45]){box(.13,3.03,.13,M.walnut,x,1.54,4.05);beam([x,2.40,4.05],[x,3.02,5.02],.08,.08,M.oak)}for(const side of[-1,1]){const b=box(Math.hypot(1.48,.46),.10,2.18,M.roof,-3.6+side*.74,3.45-.23,4.73);b.rotation.z=-side*Math.atan2(.46,1.48);const s=box(Math.hypot(1.48,.46),.07,2.20,M.snow,-3.6+side*.74,3.32,4.73);s.rotation.z=b.rotation.z}sign('LEAVE A LITTLE WINTER WISH','E · WRITE A TAG, THEN VISIT THE LOW BRANCH',1.78,.27,-3.6,.99,5.31);
 // Mount stationery in the desk's inclined plane.
 const supplies=new T.Group();
 supplies.position.set(-3.6,1.32+.055/Math.cos(.14),4.8);
 supplies.rotation.x=.14;
 staticRoot.add(supplies);
 box(.59,.004,.78,M.russet,.10,.002,0,supplies,.002);
 for(const side of [-1,1]){
  box(.003,.001,.734,M.gold,.10+side*.272,.0045,0,supplies);
  box(.547,.001,.003,M.gold,.10,.0045,side*.366,supplies);
  for(const x of [-.15,.35])box(.019,.001,.019,M.gold,x,.0045,side*.343,supplies).rotation.y=Math.PI/4;
 }
 // Turned maple bobbins on a shared pin rack.
 box(.66,.033,.215,M.walnut,-.56,.0165,-.295,supplies,.009);
 Object.values(WISH_RIBBONS).forEach(({title,color},i)=>{
  const x=-.77+i*.21,z=-.295,h=[.143,.102,.126][i];
  const satin=new T.MeshPhysicalMaterial({color,roughness:.46,sheen:.7,sheenColor:'#dec4ab'});
  satin.name=title;
  for(const y of [.044,.066+h])mesh(new T.CylinderGeometry(.092,.092,.022,36),M.oak,x,y,z,supplies);
  mesh(new T.CylinderGeometry(.079,.079,h,40),satin,x,.055+h/2,z,supplies);
  for(const y of [.068,.042+h])mesh(new T.TorusGeometry(.079,.002,5,40),M.gold,x,y,z,supplies).rotation.x=Math.PI/2;
  mesh(new T.CylinderGeometry(.017,.017,.018,16),M.gold,x,h+.086,z,supplies);
 });
 box(.66,.024,.036,M.gold,-.56,.012,.405,supplies,.006);
 const boxRoot=new T.Group();boxRoot.position.set(-2.95,1.436,4.48);boxRoot.rotation.x=.14;staticRoot.add(boxRoot);box(.36,.03,.30,M.walnut,0,0,0,boxRoot);for(const x of[-.18,.18])box(.025,.12,.31,M.oak,x,.045,0,boxRoot);for(const z of[-.15,.15])box(.36,.12,.025,M.oak,0,.045,z,boxRoot);for(let i=0;i<5;i++)box(.27,.015,.22,M.cream,0,.02+i*.016,0,boxRoot,.008);
 const villagers=['Warm hearths','Safe journeys','Good company','Gentle snow','A little peace','A kind word','Winter wonder','Hope for tomorrow','A place to belong','A little courage','Time together','Joy in small things'];for(let i=0;i<12;i++){const a=attachments[(i*7)%attachments.length],tag=makeWishTag(staticRoot,c,{text:villagers[i],ribbon:['red','gold','blue'][i%3],initials:''},true);tag.root.position.copy(a).add(new T.Vector3(0,-.44*.84,0));tag.root.rotation.y=i*1.7}
 const lights=[],lanterns=[];for(let i=0;i<8;i++){const anchor=attachments[i*2].clone(),pivot=new T.Group();root.add(pivot);pivot.position.copy(anchor);tube([[0,0,0],[0,-.16,0]],.004,M.gold,pivot);const lamp=lantern(pivot,0,-.16-.91*.48,0,0,true);lamp.scale.setScalar(.48);const fire=lamp.userData.candle.userData.fire;fire.traverse(o=>{if(o.isMesh)o.material=o.material.clone()});combine(lamp,[fire]);const l=new T.PointLight('#ffdc9b',.28,7,1.9);l.position.set(0,-.39,0);pivot.add(l);lights.push(l);lanterns.push({pivot,fire,anchor});}
 const standLamp=lantern(root,-3.6,2.18,4.05,0,true);standLamp.scale.setScalar(.50);beam([-3.6,2.63,4.05],[-3.6,3.40,4.05],.009,.009,M.iron);const standLight=new T.PointLight('#ffe2b6',1.7,7,1.9);standLight.position.set(-3.6,2.42,4.95);root.add(standLight);const treeLight=new T.PointLight('#ffe2b0',7,13,1.9);treeLight.position.set(0,2.8,2.8);root.add(treeLight);
 const sparkleMat=new T.MeshBasicMaterial({color:'#ffe3a1'}),sparkles=new T.InstancedMesh(new T.SphereGeometry(.014,8,6),sparkleMat,72);root.add(sparkles);sparkles.frustumCulled=false;sparkles.visible=false;const dummy=new T.Object3D();let response=0,lit=false;
 function glow(t,reduced,hasWish){lit=hasWish;const active=t<9;response=active?t:10;sparkles.visible=active&&!reduced;for(let i=0;i<lights.length;i++){const wave=active&&!reduced?Math.max(0,Math.sin(Math.max(0,t-i*.35)*1.0)):0,value=hasWish?1.45+wave*2:.28;lights[i].intensity=value;const fire=lanterns[i].fire;fire.traverse(o=>{if(o.isMesh&&o.material.isMeshBasicMaterial){o.material.color.set(hasWish?'#ffe0a2':'#c4b991')}})}if(sparkles.visible){for(let i=0;i<72;i++){const u=((t*.19+i/72)%1),y=1.9+u*7,a=u*Math.PI*7+i*.27,r=.40+Math.sin(u*Math.PI)*1.8;dummy.position.set(Math.sin(a)*r,y,-1.1+Math.cos(a)*r);dummy.scale.setScalar(Math.sin(u*Math.PI)*(.5+(i%3)*.25));dummy.updateMatrix();sparkles.setMatrixAt(i,dummy.matrix)}sparkles.instanceMatrix.needsUpdate=true}treeLight.intensity=hasWish?10:7}
 const craft=buildWishCraft(root,c);c.batch();return{...c,branches,attachments,trunk,bark,desk,craft,lanterns,lights,standLight,treeLight,sparkles,glow,answer,sign,get response(){return response},get lit(){return lit}};
}
