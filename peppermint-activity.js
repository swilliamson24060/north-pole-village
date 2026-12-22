import {giftTag} from './peppermint-tag.js?v=2';
import * as T from './vendor/three.module.js';
import {RoundedBoxGeometry} from './vendor/addons/geometries/RoundedBoxGeometry.js';

export function createPeppermintActivity(root,camera,{x,z,metal,notify=()=>{}}){
 let state='ready',started=0,boxes=0,audioEnabled=false,audio=null,flightStart=null,musicUntil=0,musicStarted=0;
 try{boxes=Number(localStorage.getItem('north-pole-peppermint-boxes'))||0}catch{}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const tex=new T.TextureLoader().load('./models/confectionery/peppermint-sugar.jpg');tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=8;
 const sugar=new T.MeshPhysicalMaterial({map:tex,roughness:.27,clearcoat:.15,clearcoatRoughness:.36}),white=new T.MeshStandardMaterial({color:'#e4dabe',roughness:.40}),red=new T.MeshStandardMaterial({color:'#962f3d',roughness:.37}),oak=new T.MeshStandardMaterial({color:'#997858',roughness:.76}),mint=new T.MeshStandardMaterial({color:'#64877a',roughness:.75}),cream=new T.MeshStandardMaterial({color:'#dbcfb1',roughness:.90});
 const steel=metal.clone();steel.color.set('#a8b2a6');steel.envMapIntensity=.12;steel.map=null;steel.roughnessMap=null;steel.roughness=.72;steel.metalness=.60;
 const giftMap=new T.TextureLoader().load('./models/confectionery/winter-gift-paper.jpg');giftMap.colorSpace=T.SRGBColorSpace;giftMap.wrapS=giftMap.wrapT=T.RepeatWrapping;
 const paper=new T.MeshStandardMaterial({map:giftMap,roughness:.95}),satin=new T.MeshPhysicalMaterial({color:'#8f3d4b',roughness:.48,sheen:.35,sheenColor:'#c48a94',sheenRoughness:.75,side:T.DoubleSide});
 function mesh(g,m,xx,yy,zz,parent=root){const o=new T.Mesh(g,m);o.position.set(xx,yy,zz);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
 function box(w,h,d,m,xx,yy,zz,parent=root,b=.005){return mesh(new RoundedBoxGeometry(w,h,d,3,b),m,xx,yy,zz,parent)}
 function lathe(points,m,parent){return mesh(new T.LatheGeometry(points.map(v=>new T.Vector2(...v)),64),m,0,0,0,parent)}
 function tube(points,r,m,parent){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v))),40,r,8,false),m,0,0,0,parent)}
 const segments=72,sides=16,length=.21+Math.PI*.055;
 function center(u,bend){const s=u*length;if(s<=.21)return new T.Vector3(0,0,.18-s);const d=s-.21,a=d/.055*bend;return new T.Vector3(bend>.0001?.055/bend*(1-Math.cos(a)):0,0,-.03-(bend>.0001?.055/bend*Math.sin(a):d))}
 function tubeGrid(){const g=new T.BufferGeometry(),p=new Float32Array((segments+1)*(sides+1)*3),n=p.slice(),uv=new Float32Array((segments+1)*(sides+1)*2),idx=[];
  for(let j=0;j<=segments;j++)for(let i=0;i<=sides;i++){const a=j*(sides+1)+i;uv[a*2]=j/segments*4;uv[a*2+1]=i/sides;if(j<segments&&i<sides)idx.push(a,a+1,a+sides+2,a,a+sides+2,a+sides+1)}
  g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(n,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(idx);return g;
 }
 function bendGeometry(g,amount){const p=g.attributes.position,n=g.attributes.normal;
  for(let j=0;j<=segments;j++){const u=j/segments,c=center(u,amount),a=Math.max(0,u*length-.21)/.055*amount;
   for(let i=0;i<=sides;i++){const angle=i/sides*Math.PI*2,ny=Math.cos(angle),nx=Math.sin(angle)*Math.cos(a),nz=Math.sin(angle)*Math.sin(a),k=j*(sides+1)+i;p.setXYZ(k,c.x+nx*.014,c.y+ny*.014,c.z+nz*.014);n.setXYZ(k,nx,ny,nz)}}
  p.needsUpdate=n.needsUpdate=true;g.computeBoundingSphere();
 }
 const bending=tubeGrid(),curved=tubeGrid();bendGeometry(bending,0);bendGeometry(curved,1);
 function cane(geometry,parent){const g=new T.Group();parent.add(g);mesh(geometry,sugar,0,0,0,g);const tips=[mesh(new T.SphereGeometry(.014,16,12),white,0,0,0,g),mesh(new T.SphereGeometry(.014,16,12),white,0,0,0,g)];g.userData.tips=tips;return g}
 function cap(g,b){g.userData.tips[0].position.copy(center(0,b));g.userData.tips[1].position.copy(center(1,b))}
 function tray(geometry){const g=new T.Group();box(.88,.025,.57,steel,0,0,0,g);box(.83,.003,.52,cream,0,.014,0,g);
  for(const zz of [-.279,.279])box(.88,.030,.012,steel,0,.02,zz,g);
  for(const xx of [-.434,.434])box(.012,.03,.55,steel,xx,.02,0,g);
  g.userData.canes=[];for(const xx of [-.28,0,.28]){const c=cane(geometry,g);c.position.set(xx,.030,0);cap(c,geometry===bending?0:1);g.userData.canes.push(c)}return g;
 }
 const workPosition=new T.Vector3(.15,1.21,-1.6),coolPosition=new T.Vector3(-1.43,1.283,-1.5),boxPosition=new T.Vector3(3.3,1.213,2.60);
 const world=tray(bending);world.position.copy(workPosition);world.userData.canes.forEach(c=>c.visible=false);root.add(world);
 const travelling=tray(curved);travelling.name="Packing tray";travelling.visible=false;root.add(travelling);
 const heldScene=new T.Scene(),heldCamera=new T.PerspectiveCamera(camera.fov,camera.aspect,.01,5),held=tray(curved);held.position.set(0,-.23,-1.03);held.rotation.x=.40;held.visible=false;heldScene.add(held);heldScene.add(new T.HemisphereLight('#ffe9c6','#675545',2.3));const handLight=new T.DirectionalLight('#fff1d7',2.2);handLight.position.set(-2,3,3);heldScene.add(handLight);
 const raw=new T.Group();raw.position.copy(workPosition);root.add(raw);const ropes=[];
 for(const xx of [-.28,0,.28])for(const side of [-1,1]){const g=tubeGrid(),o=mesh(g,side<0?white:red,xx,0,0,raw);ropes.push({mesh:o,side})}
 function shapeRopes(amount=0,twist=0){const r=T.MathUtils.lerp(.030,.012,amount),len=T.MathUtils.lerp(.11,length,amount);
  for(const {mesh:o,side}of ropes){const p=o.geometry.attributes.position,n=o.geometry.attributes.normal;
   for(let j=0;j<=segments;j++){const u=j/segments,phase=u*Math.PI*8,xx=side*(.037*(1-twist)+.008*Math.cos(phase)*twist),yy=.015+r+side*.008*Math.sin(phase)*twist;
    for(let i=0;i<=sides;i++){const a=i/sides*Math.PI*2,k=j*(sides+1)+i;p.setXYZ(k,xx+Math.sin(a)*r,yy+Math.cos(a)*r,.18-u*len);n.setXYZ(k,Math.sin(a),Math.cos(a),0)}}
   p.needsUpdate=n.needsUpdate=true;o.geometry.computeBoundingSphere();
  }
 }shapeRopes();
 const pin=new T.Group();root.add(pin);const barrel=mesh(new T.CylinderGeometry(.045,.045,.84,40),oak,0,0,0,pin);barrel.rotation.z=Math.PI/2;
 for(const side of [-1,1]){const h=mesh(new T.CylinderGeometry(.022,.022,.15,24),oak,side*.495,0,0,pin);h.rotation.z=Math.PI/2;mesh(new T.SphereGeometry(.024,20,12),oak,side*.57,0,0,pin)}
 const restPin=()=>{pin.position.set(.15,1.244,-2.25);pin.rotation.set(0,0,0)};restPin();
 // A hollow paper box, tissue, a rear hinge and genuine ribbon strips.
 const gift=new T.Group();gift.name="Peppermint parcel";gift.position.copy(boxPosition);root.add(gift);
 box(.92,.014,.59,paper,0,0,0,gift);
 for(const xx of [-.45,.45])box(.018,.105,.59,paper,xx,.058,0,gift);
 for(const zz of [-.285,.285])box(.90,.105,.018,paper,0,.058,zz,gift);
 const tissueGeo=new T.PlaneGeometry(.85,.52,24,16);tissueGeo.rotateX(-Math.PI/2);const tp=tissueGeo.attributes.position;for(let i=0;i<tp.count;i++){const xx=tp.getX(i),zz=tp.getZ(i);tp.setY(i,.016+.002*Math.sin(xx*45+zz*25)+.003*Math.sin(zz*36))}tissueGeo.computeVertexNormals();mesh(tissueGeo,cream,0,0,0,gift);
 const giftCanes=[];for(const xx of [-.28,0,.28]){const c=cane(curved,gift);c.name="Gift cane";c.position.set(xx,.032,0);cap(c,1);c.visible=false;giftCanes.push(c)}
 const lid=new T.Group();lid.position.set(0,.130,.295);lid.rotation.x=1.8;gift.add(lid);box(.95,.025,.62,paper,0,0,-.295,lid);
 for(const zz of [-.59,0])box(.95,.036,.012,paper,0,-.016,zz,lid);
 const bow=new T.Group();bow.position.y=.144;gift.add(bow);bow.visible=false;
 box(.045,.003,.63,satin,0,0,0,bow,.001);box(.96,.003,.042,satin,0,.002,0,bow,.001);
 for(const zz of [-.311,.311])box(.045,.147,.003,satin,0,-.072,zz,bow,.001);
 for(const xx of [-.477,.477])box(.003,.147,.042,satin,xx,-.072,0,bow,.001);
 function ribbonStrip(points,width,tail=false){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),v=[],uv=[],idx=[];
  for(let i=0;i<=60;i++){const t=i/60,p=curve.getPoint(t),tangent=curve.getTangent(t),w=(tail?new T.Vector3(0,1,0).cross(tangent):new T.Vector3(0,.25,1).projectOnPlane(tangent)).normalize();if(w.length()<.5)w.set(1,0,0);
   for(const side of [-1,1]){const q=p.clone().addScaledVector(w,side*width/2);v.push(q.x,q.y,q.z);uv.push(t,side<0?0:1)}if(i<60){const k=i*2;idx.push(k,k+1,k+3,k,k+3,k+2)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return mesh(g,satin,0,0,0,bow);
 }
 for(const side of [-1,1])ribbonStrip([[0,.020,0],[side*.10,.12,.012],[side*.22,.09,.018],[side*.16,.030,-.01],[0,.022,0]],.035);
 ribbonStrip([[0,.02,0],[-.04,.015,.06],[-.12,.008,.16],[-.18,.008,.22]],.040,true);ribbonStrip([[0,.02,0],[.05,.012,-.08],[.17,.008,-.19]],.038,true);
 box(.050,.032,.038,satin,0,.029,0,bow,.009);
 const tag=giftTag(bow,satin,metal);
 // A supported, wind-up peppermint carousel in the front window.
 const music=new T.Group();music.position.set(1.6,1.25,4.5);root.add(music);
 lathe([[0,0],[.35,0],[.38,.025],[.38,.10],[.35,.125],[0,.125]],mint,music);
 for(const yy of [.025,.105]){const ring=mesh(new T.TorusGeometry(.376,.006,8,80),metal,0,yy,0,music);ring.rotation.x=Math.PI/2}
 const rotor=new T.Group();rotor.position.y=.13;music.add(rotor);mesh(new T.CylinderGeometry(.024,.035,.59,32),metal,0,.295,0,rotor);
 // Spiral enamel panels share one material and one draw call.
 const canopyGeo=new T.ConeGeometry(.40,.18,96,12).toNonIndexed();
 const uv=canopyGeo.attributes.uv,paint=[];
 const tones=[new T.Color('#aa293e'),new T.Color('#fff0ce')];
 for(let i=0;i<uv.count;i+=3){
  const shade=tones[Math.floor(12*(uv.getX(i)+uv.getY(i)*.25)+.00001)%2];
  for(let j=0;j<3;j++)paint.push(shade.r,shade.g,shade.b);
 }
 canopyGeo.setAttribute('color',new T.Float32BufferAttribute(paint,3));
 const enamel=new T.MeshPhysicalMaterial({vertexColors:true,roughness:.32,clearcoat:.55});
 mesh(canopyGeo,enamel,0,.64,0,rotor);
 lathe([[0,.714],[.055,.714],[.055,.74],[.019,.75],[.019,.78],[0,.78]],metal,rotor);
 const edge=mesh(new T.TorusGeometry(.40,.012,10,80),metal,0,.55,0,rotor);edge.rotation.x=Math.PI/2;
 const bulbs=[];for(let i=0;i<12;i++){const a=i/12*Math.PI*2,o=mesh(new T.SphereGeometry(.015,16,12),new T.MeshBasicMaterial({color:'#8c7b5d'}),Math.sin(a)*.396,.55,Math.cos(a)*.396,rotor);o.userData.excludeAO=true;bulbs.push(o)}
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2,xx=Math.sin(a)*.28,zz=Math.cos(a)*.28;
  tube([[0,.55,0],[xx,.55,zz]],.006,metal,rotor);tube([[xx,.55,zz],[xx,.423,zz]],.0015,cream,rotor);
  const c=cane(curved,rotor);cap(c,1);c.scale.setScalar(.65);c.rotation.order='YXZ';c.rotation.set(Math.PI/2,a,0);c.position.set(xx-Math.cos(a)*.03575,.37,zz+Math.sin(a)*.03575);
 }
 const topper=mesh(new T.OctahedronGeometry(.045),metal,0,.78,0,rotor);
 const key=new T.Group();key.position.set(0,.07,-.38);music.add(key);const stem=mesh(new T.CylinderGeometry(.012,.012,.07,20),metal,0,0,-.025,key);stem.rotation.x=Math.PI/2;
 for(const xx of [-.035,.035]){const ring=mesh(new T.TorusGeometry(.033,.008,10,32),metal,xx,0,-.065,key);ring.scale.y=.75}
 const nearBench=p=>{const xx=p.x-x,zz=p.z-z;return xx> -1.45&&xx<1.3&&zz>-.55&&zz<1.7};
 const nearWrap=p=>{const xx=p.x-x,zz=p.z-z;return xx>2.0&&xx<4.7&&zz>.3&&zz<1.75};
 const nearMusic=p=>{const xx=p.x-x,zz=p.z-z;return xx>.15&&xx<1.3&&zz>3&&zz<3.95};
 const nearJars=p=>p.x-x> -4.05&&p.x-x< -3.05&&p.z-z>-.8&&p.z-z<3.9;
 function report(){document.documentElement.dataset.peppermintActivity=state;document.documentElement.dataset.peppermintBoxes=String(boxes)}report();
 function begin(next){state=next;started=performance.now();report()}
 function melody(){if(!audioEnabled)return;audio??=new(window.AudioContext||window.webkitAudioContext)();audio.resume();const now=audio.currentTime;for(const [i,f]of [784,988,1175,988,1047,880,784,659].entries()){const o=audio.createOscillator(),g=audio.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,now+i*.22);g.gain.exponentialRampToValueAtTime(.018,now+i*.22+.01);g.gain.exponentialRampToValueAtTime(.0001,now+i*.22+.8);o.connect(g);g.connect(audio.destination);o.start(now+i*.22);o.stop(now+i*.22+1)}}
 function wind(){musicStarted=performance.now();musicUntil=musicStarted+18000;melody()}
 function handPose(){camera.updateMatrixWorld(true);const position=held.position.clone().applyMatrix4(camera.matrixWorld);root.worldToLocal(position);return{position,quaternion:camera.getWorldQuaternion(new T.Quaternion()).multiply(held.quaternion)}}
 function reset(){tag.reset();world.position.copy(workPosition);world.rotation.set(0,0,0);world.visible=raw.visible=true;held.visible=travelling.visible=false;world.userData.canes.forEach(c=>c.visible=false);travelling.userData.canes.forEach(c=>c.visible=true);raw.position.copy(workPosition);shapeRopes();bendGeometry(bending,0);bow.visible=false;lid.rotation.x=1.8;giftCanes.forEach(c=>c.visible=false);restPin()}
 return{
  setAudioEnabled(v){audioEnabled=v},
  prompt(p){
   if(nearMusic(p))return 'E · Wind the peppermint music box';
   if(nearWrap(p))return state==='carrying'?'E · Wrap your peppermint canes as a gift':state==='packing'?'Tissue, a fitted lid and a ribbon bow…':state==='finished'?(tag.attached?'E · Edit the tag and ribbon':'E · Add a gift tag and choose a ribbon'):'The wrapping counter · Bring your cooled canes here';
   if(nearBench(p))return state==='ready'?'E · Roll red and white sugar ropes':state==='rolling'?'Rolling the peppermint sugar…':state==='rolled'?'E · Twist the red and white together':state==='twisting'?'Twisting the peppermint stripes…':state==='twisted'?'E · Curve the candy-cane hooks':state==='bending'?'Shaping three peppermint hooks…':state==='cooling'?'The canes are cooling on the wire rack…':state==='carrying'?'Bring your cooled canes to the wrapping counter':state==='packing'?'Your canes are at the wrapping counter':'E · Make another peppermint gift';
   if(nearJars(p))return 'E · Read the sweet-jar labels';
   return state==='carrying'?'Your canes are cooled · Bring them to the wrapping counter':null;
  },
  interact(p){
   if(nearMusic(p)){wind();return{message:'A turn of the key, a little peppermint waltz. The tiny canes begin to dance.'}}
   if(nearBench(p)){
    if(state==='ready'||state==='finished'){reset();begin('rolling');return{message:'Red and white sugar, rolled into six smooth ropes.'}}
    if(state==='rolled'){begin('twisting');return{message:'Twist the red and white together into peppermint stripes.'}}
    if(state==='twisted'){raw.visible=false;world.userData.canes.forEach(c=>c.visible=true);begin('bending');return{message:'Curve the warm sugar into three candy-cane hooks.'}}
    return{message:state==='carrying'?'The wire rack has cooled your canes. Take the tray to the wrapping counter.':'Let this little step finish before the next one.'};
   }
   if(nearWrap(p)){
    if(state==='carrying'){flightStart=handPose();held.visible=false;travelling.visible=true;begin('packing');return{message:'Nestle the canes in tissue, close the box and tie the ribbon.',discover:'Candy Cane Confectionery'}}
    if(state==='finished'){tag.edit();return{message:'Twist & Twine · Personalize your parcel'}}
    return{message:'Bring a tray of cooled canes from the marble bench.'};
   }
   if(nearJars(p))return{message:'Peppermint canes, winter mints, cranberry sweets and honey drops — four jars of winter favorites.'};
   return null;
  },
  update(dt,t,p){const age=Math.max(0,(t-started)/1000);
   if(state==='rolling'){
    const a=T.MathUtils.smoothstep(age,0,2.8);shapeRopes(a,0);pin.position.set(.15,workPosition.y+.015+T.MathUtils.lerp(.030,.012,a)+.045,-1.60+Math.sin(age*5)*.16);pin.rotation.x=age*5;
    if(age>=3.2){shapeRopes(1,0);restPin();begin('rolled')}
   }else if(state==='twisting'){
    shapeRopes(1,T.MathUtils.smoothstep(age,0,2.4));if(age>=2.6)begin('twisted');
   }else if(state==='bending'){
    const a=T.MathUtils.smoothstep(age,0,2.5);bendGeometry(bending,a);world.userData.canes.forEach(c=>cap(c,a));
    if(age>=2.8)begin('cooling');
   }else if(state==='cooling'){
    const lift=T.MathUtils.smoothstep(age,0,.26),lower=T.MathUtils.smoothstep(age,.98,1.25);
    world.position.lerpVectors(workPosition,coolPosition,T.MathUtils.smoothstep(age,.26,.98));
    world.position.y=T.MathUtils.lerp(workPosition.y,1.405,lift)-(1.405-coolPosition.y)*lower;
    if(age>=3.2){world.visible=false;held.visible=true;begin('carrying');notify('The canes are cool. Carry the tray to the wrapping counter.')}
   }else if(state==='packing'){
    // Set down beside the open box. Load the far slot first.
    const dock=new T.Vector3(2.30,1.218,2.55);
    const move=reduced?1:T.MathUtils.smoothstep(age,0,.9);
    travelling.position.lerpVectors(flightStart.position,dock,move);
    travelling.position.y+=.10*Math.sin(Math.PI*move);
    travelling.quaternion.slerpQuaternions(flightStart.quaternion,new T.Quaternion(),move);
    giftCanes.forEach((c,i)=>{
     const source=travelling.userData.canes[i],phase=(age-1-(2-i)*.78)/.74;
     const u=reduced?Number(phase>=1):T.MathUtils.clamp(phase,0,1);
     source.visible=phase<0;c.visible=!source.visible;
     const slide=T.MathUtils.smoothstep(u,.22,.78);
     c.position.set(source.position.x+dock.x-boxPosition.x+slide*(boxPosition.x-dock.x),
      T.MathUtils.lerp(.035,.036,slide)+.206*Math.sin(Math.PI*u),
      (dock.z-boxPosition.z)*(1-slide));
    });
    const closed=reduced?Number(age>=4.12):T.MathUtils.smoothstep(age,3.4,4.12);
    lid.rotation.x=1.8*(1-closed);
    bow.visible=age>=4.12;bow.scale.setScalar(reduced?1:T.MathUtils.smoothstep(age,4.12,4.82));
    if(age>=5){lid.rotation.x=0;bow.visible=true;bow.scale.setScalar(1);boxes++;try{localStorage.setItem('north-pole-peppermint-boxes',String(boxes))}catch{}begin('finished');wind();notify('Your peppermint gift is ready. Press E to add a tag and choose a ribbon.')}
   }
   const playing=t<musicUntil;document.documentElement.dataset.sweetMusicBox=playing?'turning':'resting';if(playing&&!reduced)rotor.rotation.y+=dt*.70;key.rotation.z=playing&&!reduced&&t-musicStarted<1200?(t-musicStarted)*.006:0;bulbs.forEach((o,i)=>o.material.color.set(playing?(reduced||Math.sin(t*.004+i*.7)>.3?'#ffe2a1':'#d6b77d'):'#8c7b5d'));
  },
  renderOverlay(renderer){if(!held.visible)return;const width=2*Math.tan(T.MathUtils.degToRad(camera.fov/2))*camera.aspect;held.scale.setScalar(Math.min(1,width*.90/.90));if(heldCamera.aspect!==camera.aspect){heldCamera.aspect=camera.aspect;heldCamera.updateProjectionMatrix()}const clear=renderer.autoClear;renderer.autoClear=false;renderer.clearDepth();renderer.render(heldScene,heldCamera);renderer.autoClear=clear}
 };
}
