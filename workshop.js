import * as T from './vendor/three.module.js';
import {RoundedBoxGeometry} from './vendor/addons/geometries/RoundedBoxGeometry.js';
import {pbr,worldUV,snowMaterial} from './materials.js';
import {evergreen,drift} from './scenery.js';
import {mergeGeometries} from './vendor/addons/utils/BufferGeometryUtils.js';
import {roofHeight,roofGeometry,gableGeometry,addChimneyJunction} from './workshop-shell.js?v=stable-3';
import {createCourtyardExit} from './courtyard-exit.js?v=spacing-1';
import {furnishWorkshop} from './workshop-life.js?v=dispatch1';
import {craftedDetails} from './crafted-details.js?v=dispatch1';

// All coordinates below are local to the workshop; collision bounds share them.
import {createDoorCloser} from './door-closer.js?v=doors-1';

export function createWorkshop(scene, x, z, obstacles) {
  const root=new T.Group();root.position.set(x,0,z);scene.add(root);
  let seed=731;const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
  function material(color,extra={}){return new T.MeshStandardMaterial({color,roughness:.8,...extra})}
  const cedar=pbr('wood','#ae8063'),floor=pbr('wood','#ccad87'),stone=pbr('stone','#c0b6a8',2.6),shingles=material('#29414a'),beam=pbr('wood','#504138'),cream=material('#bfae91'),red=material('#782c28'),green=pbr('wood','#24443a'),snow=snowMaterial,brass=material('#bb8f4b',{metalness:.7,roughness:.3}),iron=material('#25302f',{metalness:.5,roughness:.5}),glass=material('#ffd79c',{emissive:'#ffb655',emissiveIntensity:1.1}),fire=material('#ffa533',{emissive:'#ff720a',emissiveIntensity:3});
  green.map=null;green.color.set('#3c5042');
  const frostCanvas=document.createElement('canvas');frostCanvas.width=frostCanvas.height=512;const fg=frostCanvas.getContext('2d');fg.fillStyle='#efc47f';fg.fillRect(0,0,512,512);const mist=fg.createRadialGradient(256,256,120,256,256,345);mist.addColorStop(0,'#e8d1aa00');mist.addColorStop(1,'#e6f5edee');fg.fillStyle=mist;fg.fillRect(0,0,512,512);
  for(let i=0;i<240;i++){const fx=random()*512,fy=random()>.5?random()*65:447+random()*65;fg.strokeStyle='#ffffff66';fg.lineWidth=.8;for(let a=0;a<3;a++){const angle=a*Math.PI/3;fg.beginPath();fg.moveTo(fx-Math.cos(angle)*8,fy-Math.sin(angle)*8);fg.lineTo(fx+Math.cos(angle)*8,fy+Math.sin(angle)*8);fg.stroke()}}
  const frostMap=new T.CanvasTexture(frostCanvas);frostMap.colorSpace=T.SRGBColorSpace;const frosted=material('#ffffff',{map:frostMap,emissive:'#dc9f4f',emissiveIntensity:.25,roughness:.5});
  const shape=(geo,mat,xx,yy,zz,parent=root)=>{const o=new T.Mesh(geo,mat);o.position.set(xx,yy,zz);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o};
  const box=(w,h,d,mat,xx,yy,zz,parent)=>{const geo=new RoundedBoxGeometry(w,h,d,2,Math.min(.065,w*.12,h*.12,d*.12));if(mat.userData.tile)worldUV(geo,mat.userData.tile);return shape(geo,mat,xx,yy,zz,parent)};
  const ball=(r,mat,xx,yy,zz,parent)=>shape(new T.SphereGeometry(r,14,10),mat,xx,yy,zz,parent);
  const collide=(xx,zz,w,d,extra={})=>obstacles.push({x:x+xx,z:z+zz,w:w/2,d:d/2,...extra});
  const torus=(r,t,mat,xx,yy,zz,parent)=>shape(new T.TorusGeometry(r,t,8,36),mat,xx,yy,zz,parent);
  function sign(text,sub,xx,yy,zz,w=6.8){const c=document.createElement('canvas');c.width=1024;c.height=256;const g=c.getContext('2d');g.fillStyle='#183c34';g.fillRect(0,0,1024,256);g.strokeStyle='#d9b875';g.lineWidth=9;g.strokeRect(12,12,1000,232);g.lineWidth=2;g.strokeRect(24,24,976,208);g.fillStyle='#ffe5a6';g.font='bold 66px Georgia';g.textAlign='center';g.fillText(text,512,115);g.font='22px Georgia';g.fillText(sub,512,181);const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return shape(new T.PlaneGeometry(w,w/4),new T.MeshBasicMaterial({map,side:T.DoubleSide}),xx,yy,zz)}
  const details=craftedDetails(root,random);const wreath=details.wreath;
  // Hollow shell and continuous floor. Doorway is a real gap in the front wall.
  box(14,.10,13,material('#43392c'),0,.005,0);
  box(14,5.9,.35,cedar,0,3,-6.5);box(.35,6.5,13,cedar,-7,3.3,0);
  for(const [a,b]of [[-6.5,-2.7],[-.6,6.5]])box(.35,6.5,b-a,cedar,7,3.3,(a+b)/2);
  box(.35,3.0,2.1,cedar,7,5,-1.65);
  for(const side of [-1,1]){box(5.55,5.9,.35,cedar,side*4.225,3,6.5);box(5.55,.55,.5,stone,side*4.225,.27,6.58);collide(side*4.225,6.5,5.55,.35)}
  box(3,2.5,.35,cedar,0,4.75,6.5);collide(0,-6.5,14,.35);collide(-7,0,.35,13);for(const [a,b]of [[-6.5,-2.7],[-.6,6.5]])collide(7,(a+b)/2,.35,b-a);
  for(const side of [-1,1]){box(.48,6.55,.52,beam,side*6.8,3.275,6.6);box(.48,6.55,.52,beam,side*6.8,3.275,-6.5);box(.28,6,.25,cream,side*1.6,3,6.78);box(14,.5,.5,beam,0,5.9,side*6.5);if(side<0)box(.4,.6,13,stone,side*7,.3,0);else for(const [a,b]of [[-6.5,-2.7],[-.6,6.5]])box(.4,.6,b-a,stone,7,.3,(a+b)/2)}
  // A gently bowed roof, deep fascia and individual snow-covered shingles.
  const roofY=roofHeight;
  function curvedRoof(zCenter=0,width=8,depth=15){
    const geo=roofGeometry(0,width,depth);shape(geo,snow,0,0,zCenter);const ceiling=roofGeometry(-.28,width,depth);const ceilingMat=new T.MeshStandardMaterial({color:'#c9ccb9',normalMap:floor.normalMap,normalScale:new T.Vector2(.22,.22),side:T.DoubleSide,roughness:.95});shape(ceiling,ceilingMat,0,0,zCenter);
    for(const front of [-1,1])for(const side of [-1,1]){const pts=[];for(let i=0;i<=30;i++){const xx=side*width*i/30;pts.push(new T.Vector3(xx,roofY(xx),front*depth/2))}shape(new T.TubeGeometry(new T.CatmullRomCurve3(pts),45,.16,8,false),beam,0,0,zCenter);const snowPts=pts.map(p=>p.clone().add(new T.Vector3(0,.22,front*.03)));shape(new T.TubeGeometry(new T.CatmullRomCurve3(snowPts),45,.16,8,false),snow,0,0,zCenter);}
    for(const side of [-1,1]){
      for(let row=0;row<2;row++)for(let col=0;col<17;col++){const xx=side*(7.25+row*.52),zz=-7.2+col*.87;const sh=box(.58,.085,.92,shingles,xx,roofY(xx)-.045,zz);sh.rotation.z=-side*.47;}
      const pts=[];for(let i=0;i<=45;i++)pts.push(new T.Vector3(side*8,roofY(8)+.1,-7.5+i/3));shape(new T.TubeGeometry(new T.CatmullRomCurve3(pts),45,.24,8,false),snow,0,0,0);
      for(let i=0;i<40;i++){const zz=-7.35+i*.375;const len=.18+random()*.65;shape(new T.ConeGeometry(.025+random()*.04,len,7),material('#b9d6df',{transparent:true,opacity:.55,roughness:.15}),side*8,roofY(8)-len/2,zz).rotation.z=Math.PI;}
    }
  }curvedRoof();
  for(const zz of [-6.5,6.5]){const gable=gableGeometry(7,5.62);worldUV(gable,2.6);shape(gable,new T.MeshStandardMaterial({color:'#94745c',side:T.DoubleSide,map:cedar.map,normalMap:cedar.normalMap}),0,0,zz);}
  function strut(a,b,r=.1,mat=beam){const va=new T.Vector3(...a),vb=new T.Vector3(...b),mid=va.clone().add(vb).multiplyScalar(.5);const o=shape(new T.CylinderGeometry(r,r,va.distanceTo(vb),10),mat,mid.x,mid.y,mid.z);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),vb.sub(va).normalize());return o}
  for(const side of [-1,1]){strut([side*6.8,6.1,6.8],[side*.3,10.1,6.8],.12);strut([side*5.8,6.1,6.78],[0,8.9,6.78],.09);strut([side*6.8,.6,6.8],[side*6.8,6,6.8],.19)}strut([0,6,6.8],[0,10.4,6.8],.15);
  // A smaller, raised gilded sign leaves the architecture visible.
  const nameboard=sign('SANTA’S WORKSHOP','NORTH POLE  •  TOYMAKERS SINCE 1823',0,5.35,7.05,5.4);box(5.7,1.48,.19,beam,0,5.35,6.94);
  const attic=torus(.75,.1,brass,0,8.05,6.8);shape(new T.CircleGeometry(.66,40),glass,0,8.05,6.79);box(1.3,.06,.1,beam,0,8.05,6.88);box(.06,1.3,.1,beam,0,8.05,6.88);
  function window(xx,yy,zz){
    box(2.35,2.7,.26,beam,xx,yy,zz);box(2.1,2.43,.16,frosted,xx,yy,zz+.16);
    for(const dx of [-.7,0,.7])box(.055,2.45,.09,cream,xx+dx,yy,zz+.28);for(const dy of [-.6,.15,.9])box(2.15,.045,.1,cream,xx,yy+dy,zz+.29);
    box(2.7,.17,.62,beam,xx,yy-1.4,zz+.17);drift(root,xx,yy-1.25,zz+.28,1.42,.14,.38);
    for(const side of [-1,1]){box(.48,2.63,.15,green,xx+side*1.48,yy,zz);for(let i=0;i<12;i++){const slat=box(.42,.1,.12,green,xx+side*1.48,yy-1.1+i*.2,zz+.13);slat.rotation.x=.3}box(.045,2.5,.08,iron,xx+side*1.65,yy,zz+.2)}
    // Small shelf and toy silhouettes give the glass depth.
    for(let i=0;i<4;i++)box(.2+random()*.2,.35+random()*.3,.045,material('#7b5839'),xx-.75+i*.5,yy-.9,zz+.25);
    const light=new T.PointLight('#ffba65',4,5,2);light.position.set(xx,yy,zz+.7);root.add(light);
  }window(-4.3,3.1,6.78);window(4.3,3.1,6.78);
  // Interior casements align with the exterior frosted windows; the sill stays above the corner furniture.
  const interiorGlass=frosted.clone();interiorGlass.color.set('#a9c7ce');interiorGlass.emissive.set('#73959d');interiorGlass.emissiveIntensity=.15;
  for(const xx of [-4.3,4.3]){box(2.32,2.68,.13,green,xx,3.1,6.17);box(2.06,2.42,.035,interiorGlass,xx,3.1,6.081);for(const dx of [-.68,0,.68])box(.045,2.43,.07,cream,xx+dx,3.1,6.04);for(const dy of [-.61,.16,.93])box(2.10,.045,.07,cream,xx,3.1+dy,6.04);box(2.58,.13,.45,beam,xx,1.72,6.01);}
  // Dense fir garlands with small berries, rather than smooth green rings.
  function garland(points){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));shape(new T.TubeGeometry(curve,48,.055,5,false),green,0,0,0);const leaves=new T.InstancedMesh(new T.ConeGeometry(.035,.32,3),material('#294437'),260);const dummy=new T.Object3D();for(let i=0;i<260;i++){const p=curve.getPoint(i/259);dummy.position.copy(p).add(new T.Vector3((random()-.5)*.22,(random()-.5)*.22,(random()-.5)*.22));dummy.rotation.set(random()*6,random()*6,random()*6);dummy.updateMatrix();leaves.setMatrixAt(i,dummy.matrix)}root.add(leaves);for(let i=0;i<30;i++){const p=curve.getPoint(i/29);ball(.035,i%3===0?red:glass,p.x,p.y,p.z+.05)}}
  for(const side of [-1,1]){garland([[side*1.5,4.2,7],[side*3.5,4.25,7],[side*6.7,5.7,7]]);garland([[side*6.7,5.7,7],[side*6.8,3.5,7],[side*6.8,.9,7]])}
  for(let i=0;i<40;i++){const xx=-7.7+i*15.4/39;ball(.045,i%5===0?red:glass,xx,roofY(xx)-.05,7.6)}
  // Opening door, with pivot at the left jamb and a matching collision slab.
  const hinge=new T.Group();hinge.position.set(-1.42,0,6.55);root.add(hinge);box(2.84,3.5,.17,green,1.42,1.75,0,hinge);for(let i=0;i<6;i++)box(.018,3.3,.2,brass,.2+i*.48,1.75,0,hinge);ball(.1,brass,2.5,1.55,.2,hinge);ball(.085,brass,2.5,1.55,-.16,hinge);wreath(1.42,2.45,.15,.48,hinge);box(3.5,.12,1.6,stone,0,.02,7);collide(0,6.55,2.84,.2,{door:true});
  const wreathFill=new T.PointLight('#f4d5a5',3,4.5,2);wreathFill.position.set(0,3,8.4);root.add(wreathFill);
  for(const xx of [-2,2]){box(.14,.9,.2,iron,xx,2.7,7.1);box(.35,.55,.35,glass,xx,2.7,7.3);shape(new T.ConeGeometry(.32,.22,4),iron,xx,3.07,7.3);const lamp=new T.PointLight('#ffbd6a',6,7,2);lamp.position.set(xx,3,8);root.add(lamp)}
  const sideExit=createCourtyardExit(root,collide,{cedar,stone,beam,green,brass,iron,glass});
  // Roof chimney and soft drifting smoke.
  box(1.45,5.9,1.5,stone,-6.15,7.6,-2.8);addChimneyJunction(root);box(1.7,.3,1.8,snow,-6.15,10.65,-2.8);
  const smokeCanvas=document.createElement('canvas');smokeCanvas.width=smokeCanvas.height=128;const sc=smokeCanvas.getContext('2d'),grad=sc.createRadialGradient(64,64,0,64,64,64);grad.addColorStop(0,'#dce6ee88');grad.addColorStop(.4,'#dce6ee33');grad.addColorStop(1,'#dce6ee00');sc.fillStyle=grad;sc.fillRect(0,0,128,128);const smokeTexture=new T.CanvasTexture(smokeCanvas);const smokes=[];for(let i=0;i<14;i++){const o=new T.Sprite(new T.SpriteMaterial({map:smokeTexture,transparent:true,opacity:.18,depthWrite:false}));o.position.set(-6.15,10.9+i*.35,-2.8);root.add(o);smokes.push(o)}
  // Structural beams, warm hanging fixtures and workroom furnishings.
  for(const zz of [-5,0,5]){box(13.5,.25,.3,beam,0,5.75,zz);shape(new T.CylinderGeometry(.018,.018,.72,12),iron,0,5.28,zz);const profile=[[.09,.24],[.13,.22],[.18,.14],[.32,.045],[.46,-.015],[.47,-.045]].map(p=>new T.Vector2(...p));shape(new T.LatheGeometry(profile,48),new T.MeshStandardMaterial({color:'#36594e',side:T.DoubleSide,roughness:.5,metalness:.2}),0,4.92,zz);shape(new T.LatheGeometry(profile.map(p=>new T.Vector2(p.x*.98,p.y-.008)),48),new T.MeshStandardMaterial({color:'#e2d7ba',side:T.BackSide,roughness:.8}),0,4.92,zz);const rim=shape(new T.TorusGeometry(.467,.012,8,48),brass,0,4.877,zz);rim.rotation.x=Math.PI/2;ball(.085,glass,0,4.90,zz)}
  const warm=new T.PointLight('#ffe2b9',48,18,1.8);warm.position.set(0,4.1,1);warm.castShadow=false;warm.shadow.mapSize.set(1024,1024);warm.shadow.bias=-.0005;warm.shadow.normalBias=.02;root.add(warm);for(const zz of [-3,3]){const fill=new T.PointLight('#ffe6c4',15,10,1.8);fill.position.set(0,3.8,zz);root.add(fill)}
  const gift=details.gift;
  for(const side of [-1,1]){box(2.3,.2,3.5,floor,side*4.8,1.15,1);for(const a of [-1,1])for(const b of [-1,1])box(.13,1.1,.13,beam,side*4.8+a*.95,.56,1+b*1.45);collide(side*4.8,1,2.3,3.5);const benchX=side<0?-3.3:4.6;box(2.7,.18,1.25,cedar,benchX,1.1,-4.7);collide(benchX,-4.7,2.7,1.25);
    box(2.48,.16,1.03,beam,benchX,.93,-4.7);
    for(const dx of [-1.14,1.14])for(const dz of [-.44,.44])box(.14,.86,.14,beam,benchX+dx,.43,-4.7+dz);
    if(side>0)gift(5.54,1.191,-4.55,.58);
    for(let y=1.4;y<5;y+=1.1){box(1.9,.13,.85,cedar,side*5.65,y,-5.7);if(y<2||y>3)for(let j=0;j<3;j++)gift(side*5.65-.55+j*.55,y+.066,-5.65,[.41,.48,.37][j])}for(const a of [-1,1])box(.12,4.9,.85,beam,side*5.65+a*.91,2.5,-5.7);
  }
  sign('THE TOYMAKERS’ ROOM','SMALL HANDS. BIG WONDERS.',0,4.8,-6.17,5.5);
  const conveyor=details.conveyor();const {parcels,rollers,switchLamp}=conveyor;collide(0,-3.3,4.95,1.5);
  const hearth=details.fireplace();collide(-6.05,-2.8,2.4,4.05);
  // Snow settles irregularly around the stone foundations and courtyard.
  for(const side of [-1,1]){for(let i=0;i<9;i++)drift(root,side*(3+i*.43),.05+random()*.12,7.25+random()*.6,.65+random()*.5,.2+random()*.25,.6+random()*.4);evergreen(root,side*6,8.5,3.7,true);gift(side*4.4,.081,8.25,.75)}
  // Covered porch: curved, snow-laden canopy, carved posts and stone threshold.
  for(const side of [-1,1]){box(.2,3.6,.2,beam,side*2,1.8,8.65);strut([side*2,2.7,8.65],[side*1.25,3.7,8.65],.085);box(.36,.15,.36,brass,side*2,.15,8.65)}
  for(const side of [-1,1]){const canopy=box(2.35,.17,2.65,shingles,side*1.03,4.12,7.8);canopy.rotation.z=-side*.42;const cap=box(2.4,.23,2.75,snow,side*1.03,4.29,7.8);cap.rotation.z=-side*.42;}
  // An octagonal clock turret gives the workshop an unmistakable silhouette.
  const turret=new T.Group();turret.position.set(-9.85,0,-2.5);root.add(turret);
  shape(new T.CylinderGeometry(2.7,2.9,1.3,8),stone,0,.65,0,turret);shape(new T.CylinderGeometry(2.5,2.7,9.4,8),cedar,0,5.9,0,turret);collide(-9.85,-2.5,5.5,5.5);
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2+Math.PI/8;const xx=Math.cos(a)*2.55,zz=Math.sin(a)*2.55;box(.16,9.7,.16,beam,xx,5.9,zz,turret)}
  shape(new T.CylinderGeometry(3.1,3.1,.28,8),beam,0,10.7,0,turret);
  const spire=shape(new T.ConeGeometry(3.4,5.6,8),shingles,0,13.6,0,turret);spire.rotation.y=Math.PI/8;
  const spireSnow=shape(new T.ConeGeometry(3.42,5.3,8),snow,0,13.86,0,turret);spireSnow.rotation.y=Math.PI/8;
  const clock=shape(new T.CircleGeometry(1.04,48),cream,0,8.8,2.55,turret);torus(1.08,.085,brass,0,8.8,2.6,turret);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;const tick=box(.055,.15,.04,beam,Math.sin(a)*.86,8.8+Math.cos(a)*.86,2.62,turret);tick.rotation.z=-a}
  const hand=box(.045,.73,.05,iron,0,9.05,2.67,turret);hand.rotation.z=.5;box(.48,.05,.05,iron,.2,8.8,2.68,turret);ball(.075,brass,0,8.8,2.7,turret);ball(.17,brass,0,16.6,0,turret);
  for(const y of [3.2,5.5]){box(.85,1.8,.12,glass,0,y,2.65,turret);box(.055,1.8,.15,beam,0,y,2.74,turret);box(.85,.055,.15,beam,0,y,2.74,turret)}
  let open=false,running=false,sound=false;const closer=createDoorCloser({x,z:z+6.55,width:2.84});
  const ambience=new Audio(new URL('./audio/workshop.wav',import.meta.url));ambience.loop=true;ambience.volume=.2;
  async function toggleAudio(){if(sound){ambience.pause();sound=false;}else{await ambience.play();sound=true;}return sound}
  function audioTick(distance){if(sound)ambience.volume=Math.max(0,1-distance/25)*.55}
  function prompt(position){const xx=position.x-x,zz=position.z-z;if(sideExit.near(position,x,z))return sideExit.prompt();if(Math.hypot(xx,zz-7)<3.4)return `E · ${open?'Close':'Open'} the workshop door`;if(Math.hypot(xx-2.8,zz+2.7)<2.6)return conveyor.completed?'E · Prepare another delivery batch':`E · ${running?'Pause':'Start'} the wrapping line`;return null}
  // The workroom is an inhabited craft space: patterns, paint, thread and hand tools.
  const planCanvas=document.createElement('canvas');planCanvas.width=768;planCanvas.height=512;
  const pg=planCanvas.getContext('2d');
  pg.fillStyle='#f9eacd';pg.fillRect(0,0,768,512);
  pg.strokeStyle='#58868338';
  for(let i=0;i<768;i+=16){pg.strokeRect(i,0,16,512);pg.strokeRect(0,i,768,16)}
  pg.strokeStyle=pg.fillStyle='#234550';pg.lineWidth=3;
  pg.strokeRect(16,16,736,480);pg.strokeRect(23,23,722,466);
  pg.font='bold 30px Georgia';pg.fillText('NORTH POLE    /    NIGHT EXPRESS',54,74);
  for(const rect of [[91,309,544,22],[114,140,162,169],[99,123,190,17],[149,165,92,80],[276,199,322,110],[494,131,44,68],[482,108,68,23],[320,199,18,110],[561,199,18,110]])pg.strokeRect(...rect);
  for(const x of [190,362,534]){
    for(const r of [66,56,13]){pg.beginPath();pg.arc(x,379,r,0,Math.PI*2);pg.stroke()}
    for(let i=0;i<8;i++){pg.save();pg.translate(x,379);pg.rotate(i*Math.PI/4);pg.fillRect(12,-2,44,4);pg.restore()}
  }
  pg.strokeStyle=pg.fillStyle='#a33927';pg.lineWidth=2;pg.strokeRect(190,396,344,10);
  pg.font='italic 24px Georgia';pg.fillText('No. 24',627,73);pg.fillText('brass',359,161);
  pg.beginPath();pg.moveTo(350,157);pg.lineTo(328,212);pg.stroke();
  pg.fillText('3 pairs',619,438);pg.strokeRect(124,461,476,4);
  const planMap=new T.CanvasTexture(planCanvas);planMap.colorSpace=T.SRGBColorSpace;
  shape(new T.PlaneGeometry(1.42,.95),material('#fff8df',{map:planMap,side:T.DoubleSide}),-4.64,1.253,-.09).rotation.x=-Math.PI/2;
  for(const side of [-1,1]){
    for(let i=0;i<3;i++){const paint=material(['#8d3d32','#39594c','#a18542'][i]);shape(new T.CylinderGeometry(.12,.12,.27,18),paint,side<0?-5.65:4.16,1.385,-.48+i*.35);shape(new T.CylinderGeometry(.14,.14,.035,18),brass,side<0?-5.65:4.16,1.537,-.48+i*.35)}
    const hammer=box(.08,.5,.08,beam,side*4.8+.45,1.29,.59);hammer.rotation.z=Math.PI/2;box(.15,.12,.26,iron,side*4.8+.65,1.31,.59);
    // Turned wooden stool with brass foot ring.
    shape(new T.CylinderGeometry(.36,.34,.13,24),floor,side*3.15,.8,1.4);for(let i=0;i<3;i++){const a=i/3*Math.PI*2;strut([side*3.15+Math.cos(a)*.18,.75,1.4+Math.sin(a)*.18],[side*3.15+Math.cos(a)*.32,.05,1.4+Math.sin(a)*.32],.055)}torus(.26,.025,brass,side*3.15,.35,1.4).rotation.x=Math.PI/2;
    for(let i=0;i<4;i++){const xx=side*5.65-.6+i*.4;const spool=shape(new T.CylinderGeometry(.14,.14,.4,20),material(['#a24239','#d8bd86','#3d6560','#667788'][i]),xx,2.818,-5.65);for(const yy of [2.588,3.048])shape(new T.CylinderGeometry(.19,.19,.045,20),floor,xx,yy,-5.65)}
  }
  // Woven runner, with visible folk-pattern stitching and softened edges.
  const rugCanvas=document.createElement('canvas');rugCanvas.width=512;rugCanvas.height=1024;const rg=rugCanvas.getContext('2d');rg.fillStyle='#6c2927';rg.fillRect(0,0,512,1024);rg.strokeStyle='#c7aa73';rg.lineWidth=8;rg.strokeRect(22,22,468,980);rg.lineWidth=2;rg.strokeRect(38,38,436,948);for(let y=100;y<1000;y+=150){rg.beginPath();rg.moveTo(256,y-40);rg.lineTo(300,y);rg.lineTo(256,y+40);rg.lineTo(212,y);rg.closePath();rg.stroke()}for(let i=0;i<12000;i++){rg.fillStyle=random()>.5?'#eed8ab18':'#00000020';rg.fillRect(random()*512,random()*1024,1,3)}const rugMap=new T.CanvasTexture(rugCanvas);rugMap.colorSpace=T.SRGBColorSpace;box(2.3,.025,5.5,material('#ffffff',{map:rugMap,bumpMap:rugMap,bumpScale:.018}),0,.1,1);
  furnishWorkshop(root,collide,details,random);
  const dynamic=new Set([...smokes]);const batches=new Map();
  for(const child of [...root.children]){if(!child.isMesh||child.isInstancedMesh||dynamic.has(child)||child.material.transparent)continue;const key=child.material.uuid;if(!batches.has(key))batches.set(key,{material:child.material,items:[]});child.updateMatrix();const geo=child.geometry.index?child.geometry.toNonIndexed():child.geometry.clone();geo.applyMatrix4(child.matrix);batches.get(key).items.push(geo);root.remove(child);}
  for(const {material,items}of batches.values()){const geo=mergeGeometries(items,false);if(geo){const combined=new T.Mesh(geo,material);combined.castShadow=true;combined.receiveShadow=true;root.add(combined)}items.forEach(g=>g.dispose())}
  return {x,z,root,toggleAudio,prompt,
    inside(position){return Math.abs(position.x-x)<6.8&&Math.abs(position.z-z)<6.3},
    interact(position){if(sideExit.near(position,x,z))return sideExit.toggle();const p=prompt(position);if(!p)return null;if(p.includes('door')){if(Math.abs(position.x-x)<2.3&&Math.abs(position.z-z-6.55)<1.3)return 'Step back from the doorway to swing the door.';closer.reset();open=!open;return open?'Welcome in. The toy room is yours to explore.':'The workshop door is closed.'}if(conveyor.completed)conveyor.resetBatch();running=!running;switchLamp.material=running?glass:red;return running?'Wrapping line running · Four parcels for Santa’s sleigh.':'The wrapping line is paused.'},
    blockedDoor(which){return which==='side'?sideExit.blocked():!open||Math.abs(hinge.rotation.y)<1.3},
    update(dt,t,position,camera){sideExit.update(dt,{x:position.x-x,z:position.z-z});open=closer.update(dt,position,open);document.documentElement.dataset.workshopDoor=open?'open':'closed';hinge.rotation.y=T.MathUtils.damp(hinge.rotation.y,open?-Math.PI/2:0,6,dt);conveyor.update(dt,running);if(running&&conveyor.completed){running=false;switchLamp.material=red}hearth.update(t,camera);smokes.forEach((o,i)=>{const phase=(t*.00015+i/12)%1;o.position.set(-6.15+Math.sin(phase*4)*phase,10.8+phase*5,-2.8+phase*1.5);o.scale.setScalar(1+phase*3);o.material.opacity=.35*(1-phase)});audioTick(Math.hypot(position.x-x,position.z-z));}
  };
}
