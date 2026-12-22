import {surfaceTexture} from './surface-source.js';
import * as T from './vendor/three.module.js';
import {RoundedBoxGeometry} from './vendor/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from './vendor/addons/utils/BufferGeometryUtils.js';
import {gableGeometry} from './workshop-shell.js?v=stable-3';
import {pbr,worldUV} from './materials.js';

// A room arranged for making, wrapping, checking and dispatching Christmas gifts.
export function furnishWorkshop(root,collide,details,random){
 const decor=new T.Group();root.add(decor);
 const mat=(color,roughness=.8,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const oak=pbr('floor','#dfc39a',1.3),dark=pbr('wood','#6b5140',2),green=mat('#36574d'),red=mat('#8d333b'),ivory=mat('#e2d5b5'),brass=mat('#a48b57',.4,.65),iron=mat('#35413c',.55,.5),cream=mat('#cfc6b1'),black=mat('#232b29'),paper=mat('#e1d3af');
 function mesh(geo,m,x=0,y=0,z=0,parent=decor){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
 function box(w,h,d,m,x,y,z,parent=decor,r=.012){const geo=new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/5,h/5,d/5));if(m.userData.tile)worldUV(geo,m.userData.tile);return mesh(geo,m,x,y,z,parent)}
 function ball(r,m,x,y,z,parent=decor){return mesh(new T.SphereGeometry(r,20,12),m,x,y,z,parent)}
 function tube(points,r,m,parent=decor){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),32,r,8,false),m,0,0,0,parent)}
 function cylinder(r,h,m,x,y,z,parent=decor){return mesh(new T.CylinderGeometry(r,r,h,24),m,x,y,z,parent)}
 function lathe(points,m,x,y,z,parent=decor){return mesh(new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),32),m,x,y,z,parent)}
 function card(title,subtitle,w,h,x,y,z,parent=decor){const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=Math.round(1024*h/w);const c=canvas.getContext('2d');c.fillStyle='#e6d8b4';c.fillRect(0,0,canvas.width,canvas.height);c.strokeStyle='#a18a5c';c.lineWidth=6;c.strokeRect(15,15,canvas.width-30,canvas.height-30);c.textAlign='center';c.fillStyle='#344b42';let fs=Math.round(canvas.height*.25);c.font=`bold ${fs}px Georgia`;while(c.measureText(title).width>920&&fs>12){fs--;c.font=`bold ${fs}px Georgia`}c.fillText(title,512,canvas.height*.43);fs=Math.round(canvas.height*.12);c.font=`${fs}px Georgia`;while(c.measureText(subtitle).width>920&&fs>10){fs--;c.font=`${fs}px Georgia`}c.fillText(subtitle,512,canvas.height*.73);const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;return mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,roughness:.9}),x,y,z,parent)}
 function table(x,z,w,d){box(w,.13,d,oak,x,1.205,z);for(const a of [-1,1])for(const b of [-1,1]){box(.10,1.1,.10,green,x+a*(w/2-.13),.62,z+b*(d/2-.13));box(.2,.045,.2,brass,x+a*(w/2-.13),.093,z+b*(d/2-.13))}box(w-.16,.1,.08,dark,x,.45,z);collide(x,z,w,d)}
 // Pale individual oak boards, painted paneling, and mottled plaster have distinct material identities.
 const paleFloor=pbr('floor','#ffffff',1.3);paleFloor.normalScale.set(.34,.34);paleFloor.roughness=.85;
 paleFloor.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb = mix(vec3(0.46,0.32,0.17), diffuseColor.rgb * vec3(2.4,2.2,1.9), 0.55);')};
 paleFloor.customProgramCacheKey=()=> 'pale-oak-floor-v1';
 for(let col=0;col<48;col++){const xx=-6.84+col*.29;for(let row=0;row<7;row++){const start=-6.42+row*2.08-(col%3)*.69,end=Math.min(start+2.065,6.42),lo=Math.max(start,-6.42);if(end<=lo)continue;const board=box(.282,.024,end-lo,paleFloor,xx,.068,(lo+end)/2,decor,.003);const uv=board.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)+random()*0.0001+col*.17,uv.getY(i)+row*.23)}}
 const noise=document.createElement('canvas');noise.width=noise.height=128;const nc=noise.getContext('2d');nc.fillStyle='#d9d7c9';nc.fillRect(0,0,128,128);for(let i=0;i<15000;i++){nc.fillStyle=random()>.5?'#ffffff0b':'#36352607';nc.fillRect(random()*128,random()*128,2,2)}const plasterMap=new T.CanvasTexture(noise);plasterMap.wrapS=plasterMap.wrapT=T.RepeatWrapping;plasterMap.repeat.set(5,2);
 const plaster=new T.MeshStandardMaterial({color:'#d0d4bf',map:plasterMap,bumpMap:plasterMap,bumpScale:.012,roughness:1}),panel=mat('#3e5b50'),trim=mat('#93a48d');
 for(const side of [-1,1]){
  const sections=side<0?[[-6.30,6.30]]:[[-6.30,-2.7],[-.6,6.30]];
  for(const [a,b]of sections){const z=(a+b)/2,d=b-a;box(.065,4.90,d,plaster,side*6.78,4.03,z);box(.08,1.45,d,panel,side*6.74,.81,z);box(.13,.09,d,trim,side*6.70,1.57,z);box(.13,.13,d,dark,side*6.70,.17,z)}
  if(side>0)box(.065,2.98,2.1,plaster,6.78,4.99,-1.65);
  box(.18,.16,12.6,dark,side*6.70,6.46,0);
  for(let j=0;j<27;j++){const z=-6.18+j*.475;if(side>0&&z>-2.7&&z<-.6)continue;box(.03,1.28,.028,trim,side*6.69,.81,z)}
 }
 box(13.50,4.04,.06,plaster,0,3.60,-6.28);box(13.46,1.45,.08,panel,0,.81,-6.24);box(13.5,.09,.13,trim,0,1.57,-6.20);box(13.5,.13,.13,dark,0,.17,-6.19);
 for(let j=0;j<29;j++)box(.028,1.28,.028,trim,-6.6+j*.47,.81,-6.19);
 for(const side of [-1,1]){box(5.44,4.04,.06,plaster,side*4.23,3.60,6.28);box(5.44,1.45,.08,panel,side*4.23,.81,6.24);box(5.44,.09,.13,trim,side*4.23,1.57,6.20)}
 for(const zz of [-6.27,6.27])mesh(gableGeometry(6.8,5.62),new T.MeshStandardMaterial({color:'#d0d4bf',side:T.DoubleSide,roughness:1}),0,0,zz);
 // A cutting and wrapping bench feeds the left end of the belt at the same surface height.
 table(-3.48,-3.3,2.32,1.36);
 card('01 · WRAP & TIE','PAPER  ·  RIBBON  ·  A LITTLE CARE',2.3,.55,-3.45,3.45,-6.245);
 // Paper spindle, roll with visible layered ends, and an unrolled cutting sheet.
 const rollMat=mat('#d7b884');const roll=cylinder(.16,1.38,rollMat,-3.47,1.64,-3.79);roll.rotation.z=Math.PI/2;
 for(const side of [-1,1]){box(.055,.4,.14,iron,-3.47+side*.77,1.46,-3.79);const end=cylinder(.145,.018,ivory,-3.47+side*.7,1.64,-3.79);end.rotation.z=Math.PI/2;for(let r=.055;r<.145;r+=.018){const ring=mesh(new T.TorusGeometry(r,.0018,4,40),brass,-3.47+side*.713,1.64,-3.79);ring.rotation.y=Math.PI/2}}
 box(1.33,.006,.68,paper,-3.47,1.276,-3.32);for(let i=0;i<11;i++)box(.002,.001,.065,iron,-4.06+i*.12,1.281,-3.04);
 // Pinned order cards and a real ribbon rack above the workbench.
 box(2.3,1.0,.08,dark,-3.48,2.62,-6.22);
 for(let i=0;i<3;i++){const note=card(['TOY ORDERS','WRAPPING LIST','NORTHBOUND'][i],['WOODLAND COLLECTION','RED RIBBON · 4 PARCELS','READY FOR SANTA'][i],.61,.72,-4.24+i*.75,2.62,-6.16);note.rotation.z=(i-1)*.045;ball(.016,brass,-4.24+i*.75,2.96,-6.13)}
 for(let i=0;i<4;i++){const spool=cylinder(.10,.19,[red,green,ivory,brass][i],-4.16+i*.35,1.38,-3.65);spool.rotation.x=Math.PI/2;for(const side of [-1,1]){const end=cylinder(.12,.018,oak,-4.16+i*.35,1.38,-3.65+side*.1);end.rotation.x=Math.PI/2}}
 // A pair of shears, a tape dispenser, and a weighted paper knife.
 for(const s of [-1,1]){const ring=mesh(new T.TorusGeometry(.033,.007,8,24),iron,-2.76+s*.04,1.283,-3.11);ring.rotation.x=Math.PI/2;const blade=box(.016,.008,.18,brass,-2.76+s*.019,1.284,-3.24);blade.rotation.y=s*.16}
 box(.16,.06,.09,green,-2.75,1.31,-3.64);const tape=mesh(new T.TorusGeometry(.038,.012,10,24),ivory,-2.75,1.365,-3.64);tape.rotation.y=Math.PI/2;
 // Wide level rollers let the diverter separate the two wagon lanes.
 box(.92,.05,1.16,dark,2.78,1.19,-3.3);
 for(let i=0;i<10;i++){
  const roller=cylinder(.035,1.14,iron,2.37+i*.092,1.255,-3.3);
  roller.rotation.x=Math.PI/2;
 }
 for(const side of [-1,1])tube([[2.31,1.36,-3.3+side*.53],[2.8,1.36,-3.3+side*.59],[3.23,1.36,-3.3+side*.59]],.025,brass);
 const crateX=3.9,crateZ=-3.3;box(1.4,.10,1.38,oak,crateX,.14,crateZ);for(const a of [-1,1])for(const b of [-1,1])box(.09,.72,.09,dark,crateX+a*.64,.52,crateZ+b*.62);for(let row=0;row<4;row++)for(const side of [-1,1]){box(1.38,.115,.055,oak,crateX,.25+row*.17,crateZ+side*.65);box(.055,.115,1.3,oak,crateX+side*.67,.25+row*.17,crateZ)}collide(crateX,crateZ,1.45,1.4);
 card('SLEIGH No. 01','CHECKED  ·  READY TO LOAD',1.0,.27,crateX,.60,crateZ+.69);
 card('02 · CHECK & DISPATCH','NORTH POLE DELIVERY OFFICE',2.5,.55,3.7,3.45,-6.245);
 // Address desk, pigeonholes, tags, seal and parcel ledger make the destination legible.
 box(1.85,.11,.55,green,3.85,2.85,-6.02);for(let i=0;i<5;i++)box(.035,.4,.5,green,3.0+i*.42,3.1,-6.04);
 for(let i=0;i<5;i++){const letters=box(.31,.04,.3,paper,3.2+i*.37,2.94,-5.94);letters.rotation.y=(i-2)*.06}
 box(.94,.03,.63,dark,4.6,1.205,-4.55);
 card('SLEIGH MANIFEST','4 PARCELS  /  WINTER ROUTE',.82,.54,4.6,1.222,-4.55).rotation.x=-Math.PI/2;
 cylinder(.045,.035,red,4.05,1.208,-4.52);lathe([[0,0],[.04,0],[.035,.07],[.025,.11],[.045,.15],[0,.18]],dark,4.2,1.22,-4.59);
 function books(x,y,z,vertical=false){for(let i=0;i<4;i++){const m=[red,green,mat('#435b70'),mat('#a6864d')][i];const b=box(.43,.075,.30,m,x+(vertical?i*.10:0),y+(vertical?.20:i*.08),z);if(vertical)b.rotation.z=Math.PI/2;for(const dx of [-.15,.15])box(.012,.078,.303,brass,x+dx,y+i*.08,z)}}
 // A small tea corner: turned ceramic mug, handle, saucer, biscuits, and stacked books.
 const tea=new T.Group();tea.position.set(-4.75,1.26,1.1);decor.add(tea);
 lathe([[0,0],[.11,0],[.15,.02],[.16,.035],[.12,.045],[0,.045]],ivory,0,0,0,tea);
 lathe([[.07,.035],[.095,.05],[.10,.22],[.092,.24],[.08,.24],[.085,.07],[.07,.06]],green,0,0,0,tea);
 tube([[.09,.09,.005],[.15,.09,.005],[.17,.16,.005],[.14,.22,.005],[.095,.205,.005]],.015,green,tea);cylinder(.079,.003,mat('#473026'),0,.226,0,tea);
 for(let i=0;i<3;i++){const biscuit=cylinder(.045,.012,mat('#b58a50'),.29+(i%2)*.07,.015+i*.013,.04);biscuit.position.add(tea.position);for(let j=0;j<4;j++)ball(.004,mat('#72543a'),biscuit.position.x+(j%2-.5)*.03,biscuit.position.y+.008,biscuit.position.z+(Math.floor(j/2)-.5)*.03)}
 books(-5.58,1.288,1.58);
 // Painted turned-wood nutcrackers stand as keepsakes on the right craft bench.
 function nutcracker(x,y,z,s=1){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);decor.add(g);const skin=mat('#c99a78'),hair=mat('#d7ccb4');
  cylinder(.17,.045,green,0,.023,0,g);for(const side of [-1,1]){box(.07,.19,.07,black,side*.062,.14,0,g);box(.082,.05,.14,black,side*.062,.055,.025,g);cylinder(.045,.18,red,side*.15,.40,0,g);ball(.047,skin,side*.15,.29,0,g);box(.045,.018,.10,brass,side*.15,.48,0,g)}
  lathe([[.10,.24],[.115,.3],[.1,.48],[.085,.51]],red,0,0,0,g);box(.19,.036,.105,black,0,.30,.055,g);box(.043,.034,.015,brass,0,.30,.115,g);
  for(let i=0;i<3;i++)ball(.009,brass,0,.35+i*.045,.10,g);cylinder(.085,.13,skin,0,.575,0,g);box(.11,.055,.019,hair,0,.555,.086,g);for(const side of [-1,1]){ball(.009,black,side*.033,.607,.078,g);tube([[side*.008,.572,.09],[side*.045,.58,.104],[side*.066,.565,.09]],.008,hair,g);box(.024,.1,.045,hair,side*.09,.56,0,g)}
  lathe([[.10,.64],[.12,.66],[.095,.8],[.11,.83],[.0,.83]],green,0,0,0,g);box(.14,.018,.14,brass,0,.676,.015,g);ball(.018,brass,0,.76,.095,g);
 }
 nutcracker(4.4,1.26,1.65,1.25);nutcracker(5.1,1.26,1.9,1.05);
 // Snow globe on a turned base, with a tiny winter cottage and snow drifts inside.
 const globe=new T.Group();globe.position.set(5.14,1.26,-.15);decor.add(globe);
 lathe([[0,0],[.24,0],[.26,.03],[.25,.10],[.21,.14],[.23,.17],[0,.17]],dark,0,0,0,globe);cylinder(.235,.014,brass,0,.11,0,globe);ball(.22,ivory,0,.17,0,globe).scale.set(1,.18,1);
 box(.16,.13,.13,green,0,.24,0,globe);const roof=mesh(new T.ConeGeometry(.15,.10,4),red,0,.35,0,globe);roof.rotation.y=Math.PI/4;box(.04,.04,.008,ivory,0,.25,.07,globe);
 const glass=new T.MeshPhysicalMaterial({color:'#dcebea',transparent:true,opacity:.17,roughness:.06,metalness:0,clearcoat:1,side:T.FrontSide,depthWrite:false});const dome=ball(.27,glass,0,.33,0,globe);dome.userData.excludeAO=true;
 for(let i=0;i<22;i++){const a=i*2.399;ball(.006,ivory,Math.cos(a)*(.10+i%3*.035),.2+(i%7)*.035,Math.sin(a)*(.10+i%3*.035),globe)}
 // Framed winter print and a hand-painted workshop clock interrupt the plaster walls.
 const artMap=new T.TextureLoader().load('./models/crafted/woodland-wrapping.png');artMap.colorSpace=T.SRGBColorSpace;
 for(const [x,w]of [[-1.4,.86],[1.4,.86]]){box(w+.13,1.04,.055,dark,x,2.72,-6.23);box(w+.04,.95,.018,brass,x,2.72,-6.193);mesh(new T.PlaneGeometry(w,.9),new T.MeshStandardMaterial({map:artMap,roughness:.9}),x,2.72,-6.177)}
 const clock=new T.Group();clock.position.set(0,3.04,-6.17);decor.add(clock);const caseMesh=cylinder(.34,.11,dark,0,0,0,clock);caseMesh.rotation.x=Math.PI/2;mesh(new T.CircleGeometry(.30,64),ivory,0,0,.063,clock);mesh(new T.TorusGeometry(.31,.018,8,64),brass,0,0,.065,clock);for(let i=0;i<12;i++){const a=i*Math.PI/6;const tick=box(.012,.034,.005,iron,Math.sin(a)*.255,Math.cos(a)*.255,.07,clock);tick.rotation.z=-a}box(.012,.20,.009,iron,0,.065,.08,clock);const hand=box(.15,.014,.009,iron,.045,0,.09,clock);hand.rotation.z=.5;ball(.018,brass,0,0,.1,clock);
 // A seasonal garland above the wrapping line and suspended folded paper stars.
 const firMap=surfaceTexture('./models/fireplace/fir-spray.png');firMap.colorSpace=T.SRGBColorSpace;const fir=new T.MeshStandardMaterial({map:firMap,alphaTest:.55,side:T.DoubleSide,roughness:.95,color:'#b8c5a6'});
 tube([[-6.4,4.4,-6.09],[-3.2,4.02,-6.09],[0,4.15,-6.09],[3.2,4.02,-6.09],[6.4,4.4,-6.09]],.025,green);
 for(let i=0;i<62;i++){const x=-6.35+i/61*12.7,y=4.1+.25*Math.cos(x*.6);const spray=mesh(new T.PlaneGeometry(.36,.26),fir,x,y,-6.055);spray.rotation.z=Math.sin(i*1.9)*.3;spray.userData.excludeAO=true;spray.castShadow=false;if(i%5===0)ball(.028,red,x,y-.06,-5.98)}
 const starMat=mat('#dfc78c',.75);
 for(const [x,z,y]of [[-2.8,-.2,4.20],[2.9,-.2,4.30],[0,-1.5,4.5]]){tube([[x,5.65,z],[x,y+.28,z]],.0025,brass);const v=[0,0,.025],f=[];for(let i=0;i<10;i++){const a=i*Math.PI/5,r=i%2?.11:.25;v.push(Math.sin(a)*r,Math.cos(a)*r,i%2?0:.005)}for(let i=0;i<10;i++)f.push(0,i+1,(i+1)%10+1);const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(f);geo.computeVertexNormals();const star=mesh(geo,new T.MeshStandardMaterial({color:'#dfc78c',side:T.DoubleSide,roughness:.72}),x,y,z);star.rotation.y=x*.12}
 // Furnished entrance corners, kept outside the central doorway and circulation aisle.
 const cabinetX=-5.15,cabinetZ=5.62;
 box(2.45,.14,.92,oak,cabinetX,1.24,cabinetZ);box(2.35,.10,.84,dark,cabinetX,.23,cabinetZ);box(2.35,.09,.84,oak,cabinetX,.68,cabinetZ);box(2.35,.96,.07,green,cabinetX,.74,6.02);
 for(const side of [-1,1]){box(.10,1.02,.86,green,cabinetX+side*1.13,.73,cabinetZ);box(.16,.18,.16,dark,cabinetX+side*1.02,.15,cabinetZ-.31)}
 box(.08,1.0,.82,green,cabinetX,.73,cabinetZ);collide(cabinetX,cabinetZ,2.5,1.0);
 for(let i=0;i<15;i++){const x=cabinetX-1.0+i*.14,h=.24+(i%4)*.045,y=(i<8?.73:.29);const book=box(.11,h,.30,[red,green,ivory,mat('#586b80'),mat('#a07c4f')][i%5],x,y+h/2,5.35);book.rotation.z=Math.sin(i*2.4)*.055;for(const yy of [y+.045,y+h-.045])box(.105,.009,.008,brass,x,yy,5.194)}
 // Open guestbook, collected letters, and a small shaded reading lamp.
 const guestbook=new T.Group();guestbook.position.set(-4.7,1.32,5.52);guestbook.rotation.y=.16;decor.add(guestbook);
 for(const side of [-1,1]){const cover=box(.29,.02,.4,red,side*.15,0,0,guestbook);cover.rotation.z=-side*.07;const page=box(.27,.025,.37,paper,side*.145,.021,0,guestbook);page.rotation.z=-side*.07;for(let j=0;j<5;j++)box(.18,.001,.002,iron,side*.145,.038,-.11+j*.05,guestbook)}
 const lampBase=new T.Group();lampBase.position.set(-6.00,1.32,5.65);decor.add(lampBase);lathe([[0,0],[.16,0],[.17,.025],[.1,.06],[.045,.1],[.035,.40]],brass,0,0,0,lampBase);mesh(new T.CylinderGeometry(.11,.25,.28,32,1,true),new T.MeshStandardMaterial({color:'#dfcba3',side:T.DoubleSide,roughness:.85}),0,.49,0,lampBase);ball(.045,ivory,0,.43,0,lampBase);
 const readingLight=new T.PointLight('#ffd9a1',1.6,3.5,2);readingLight.position.set(-6.0,1.8,5.6);decor.add(readingLight);
 for(let i=0;i<3;i++){const letter=box(.30,.012,.19,paper,-5.45,1.32+i*.014,5.48);letter.rotation.y=.13+i*.08}
 // A compact hall settle: upright back, arms, one fitted textile pad, and a separate boot tray.
 const benchX=5.05,benchZ=5.68;
 box(2.05,.10,.68,oak,benchX,.51,benchZ);for(const side of [-1,1])for(const end of [-1,1])box(.095,.43,.095,green,benchX+side*.94,.295,benchZ+end*.26);
 box(1.89,.07,.055,green,benchX,.35,5.95);box(1.89,.07,.055,green,benchX,.35,5.41);
 for(const side of [-1,1]){box(.09,.96,.09,green,benchX+side*.94,1.00,5.97);ball(.052,oak,benchX+side*.94,1.51,5.97);box(.09,.41,.09,green,benchX+side*.94,.74,5.40);ball(.046,oak,benchX+side*.94,.96,5.40);tube([[benchX+side*.94,.92,5.40],[benchX+side*.94,.94,5.66],[benchX+side*.94,.92,5.97]],.037,oak)}
 box(1.90,.085,.075,green,benchX,.68,5.97);for(let i=0;i<7;i++){const x=benchX+(i-3)*.24;box(.13,.65,.055,oak,x,1.055,5.97);box(.09,.022,.068,brass,x,1.31,5.966)}
 tube([[benchX-.94,1.43,5.97],[benchX-.48,1.48,5.97],[benchX,1.50,5.97],[benchX+.48,1.48,5.97],[benchX+.94,1.43,5.97]],.045,green);
 const seatNormal=surfaceTexture('./materials/seat-normal.jpg'),seatRoughness=new T.TextureLoader().load('./materials/seat-roughness.jpg');for(const t of [seatNormal,seatRoughness]){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8}
 const seatFabric=new T.MeshStandardMaterial({color:'#87444e',normalMap:seatNormal,normalScale:new T.Vector2(.28,.28),roughnessMap:seatRoughness,roughness:1});seatFabric.userData.tile=.25;
 box(1.74,.065,.52,seatFabric,benchX,.591,5.65,decor,.026);
 // Low slatted boot tray is independent of the seat, keeping footwear below the bench frame.
 for(let j=0;j<6;j++)box(1.77,.035,.055,dark,benchX,.175,5.43+j*.075);for(const side of [-1,1])box(.035,.075,.51,green,benchX+side*.89,.195,5.63);collide(benchX,benchZ,2.12,.78);
 const leather=mat('#674936',.72);
 for(const x of [4.40,4.69,5.26,5.55]){lathe([[.055,0],[.075,.035],[.067,.19],[.076,.235],[.055,.235],[.055,.035]],leather,x,.20,5.68);box(.125,.075,.24,leather,x,.248,5.59,decor,.025);box(.135,.022,.25,black,x,.204,5.59)}
 const coatX=6.28,coatZ=5.64;lathe([[.20,0],[.22,.05],[.14,.10],[.06,.18],[.045,2.56],[.10,2.62],[.0,2.72]],dark,coatX,.08,coatZ);for(let i=0;i<4;i++){const a=i*Math.PI/2;tube([[coatX,2.58,coatZ],[coatX+Math.cos(a)*.23,2.76,coatZ+Math.sin(a)*.23],[coatX+Math.cos(a)*.27,2.68,coatZ+Math.sin(a)*.27]],.018,brass)}
 // Draped winter scarves have gently curled surfaces and short woven fringes.
 for(let i=0;i<2;i++){const v=[],uv=[],f=[];const xx=6.18-i*.20;for(let j=0;j<=24;j++){const t=j/24;for(let k=0;k<=6;k++){const u=k/6-.5;v.push(xx+u*.18+Math.sin(t*5+i)*.018,2.63-t*(.87+i*.12),5.42+Math.sin(t*4+i)*.035+Math.cos(u*Math.PI*2)*.012);uv.push(k/6,t*2)}if(j<24)for(let k=0;k<6;k++){const a=j*7+k;f.push(a,a+1,a+8,a,a+8,a+7)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(f);g.computeVertexNormals();mesh(g,new T.MeshStandardMaterial({color:i?'#b7c3ac':'#963c43',side:T.DoubleSide,roughness:1}));for(let k=0;k<7;k++)tube([[xx+(k/6-.5)*.18,1.76-i*.12,5.42],[xx+(k/6-.5)*.18+.01,1.71-i*.12,5.43]],.0025,i?ivory:red)}

 // Bench samples share the room's static material batches.
 const bear=new T.Group();decor.add(bear);bear.position.set(-4.75,1.25,2.03);bear.rotation.y=.67;
 const fur=mat('#c18951',1),felt=mat('#edc58d',1);
 const nap=surfaceTexture('./materials/seat-normal.jpg');
 nap.wrapS=nap.wrapT=T.RepeatWrapping;nap.repeat.set(3,2);
 for(const m of [fur,felt]){m.normalMap=nap;m.normalScale.set(.48,.48)}
 function oval(m,x,y,z,w,h,d){const o=ball(1,m,x,y,z,bear);o.scale.set(w,h,d);return o}
 oval(fur,0,.33,0,.272,.324,.212);
 oval(felt,0,.31,.11,.195,.24,.121);
 oval(fur,0,.797,0,.31,.279,.255);
 for(const s of [-1,1]){
   oval(fur,s*.229,.985,-.02,.116,.12,.078);
   oval(felt,s*.229,.985,.024,.075,.08,.045);
   oval(black,s*.113,.826,.233,.026,.029,.022);
   oval(ivory,s*.113-.007,.837,.252,.007,.007,.005);
   oval(fur,s*.267,.363,.081,.102,.196,.105).rotation.z=s*.33;
   oval(brass,s*.353,.428,.077,.014,.038,.038);
   oval(fur,s*.167,.148,.191,.137,.147,.201);
   oval(felt,s*.167,.144,.353,.095,.106,.046);
   for(let j=-1;j<=1;j++)oval(fur,s*.167+.042*j,.193-.01*j*j,.392,.012,.017,.008);
 }
 oval(felt,0,.732,.224,.146,.098,.081);
 oval(black,0,.765,.301,.049,.031,.022);
 for(const s of [-1,1])tube([[0,.744,.305],[0,.712,.304],[s*.04,.704,.299],[s*.064,.72,.296]],.005,black,bear);
 for(let i=0;i<8;i++){
   const a=.29+i*.154;
   oval(felt,0,.797+.28*Math.sin(a),.256*Math.cos(a),.004,.012,.009).rotation.x=-a;
 }
 for(const [y,r,m] of [[.552,.035,red],[.58,.026,ivory],[.603,.029,red]]){
   const loop=mesh(new T.TorusGeometry(.223,r,8,36),m,0,y,0,bear);loop.rotation.x=Math.PI/2;loop.scale.y=.86;
 }
 const scarf=new T.Group();bear.add(scarf);scarf.position.set(.1,.58,.204);scarf.rotation.z=.18;
 box(.108,.294,.051,red,0,-.138,0,scarf);
 for(const y of [-.216,-.249])box(.109,.013,.052,ivory,0,y,0,scarf);
 for(let j=-3;j<=3;j++)cylinder(.006,.051,red,j*.014,-.303,0,scarf);

 const engine=new T.Group();decor.add(engine);engine.position.set(4.8,1.25,2.43);
 box(1.42,.085,.396,red,0,.219,0,engine);
 box(1.43,.018,.402,brass,0,.241,0,engine);
 box(.409,.132,.37,green,.438,.324,0,engine);
 for(const side of [-1,1]){
   for(const x of [.279,.596])box(.075,.264,.38,green,x,.503,0,engine);
   box(.414,.025,.02,brass,.438,.394,side*.19,engine);
   for(const x of [-.415,0,.415]){
     for(const [radius,depth,z,m] of [[.158,.061,.178,iron],[.142,.024,.207,red],[.112,.013,.221,dark],[.035,.03,.232,brass]]){
       cylinder(radius,depth,m,x,.158,side*z,engine).rotation.x=Math.PI/2;
     }
     for(let j=0;j<4;j++)box(.232,.014,.015,red,x,.158,side*.232,engine).rotation.z=j*Math.PI/4;
     cylinder(.021,.026,brass,x,.101,side*.254,engine).rotation.x=Math.PI/2;
   }
   box(.846,.025,.014,brass,0,.101,side*.244,engine);
 }
 const plate=document.createElement('canvas');plate.width=256;plate.height=96;
 const enamel=plate.getContext('2d');
 enamel.fillStyle='#842531';enamel.fillRect(0,0,256,96);
 enamel.strokeStyle=enamel.fillStyle='#ffdd94';enamel.lineWidth=5;enamel.strokeRect(6,6,244,84);
 enamel.textAlign='center';enamel.font='bold 64px Georgia';enamel.fillText('Nº 24',128,70);
 const lettering=new T.CanvasTexture(plate);lettering.colorSpace=T.SRGBColorSpace;
 const badge=new T.MeshStandardMaterial({map:lettering,roughness:.4});
 for(const s of [-1,1]){
   box(.28,.108,.021,brass,.438,.324,s*.19,engine);
   mesh(new T.PlaneGeometry(.27,.10),badge,.438,.324,s*.202,engine).rotation.y=s<0?Math.PI:0;
 }
 box(.51,.063,.46,red,.438,.659,0,engine);
 box(.49,.018,.44,brass,.438,.623,0,engine);
 for(const [x,r,length,m] of [[-.17,.163,.83,green],[-.59,.168,.046,iron],[-.618,.115,.016,brass],[-.633,.079,.02,black],[-.652,.044,.021,ivory],[-.5,.169,.026,brass],[.121,.169,.026,brass]]){
   cylinder(r,length,m,x,.413,0,engine).rotation.z=Math.PI/2;
 }
 lathe([[.059,0],[.055,.111],[.09,.155],[.09,.19],[0,.19]],iron,-.406,.55,0,engine);
 cylinder(.094,.021,brass,-.406,.73,0,engine);
 cylinder(.063,.09,brass,-.062,.587,0,engine);
 ball(.063,brass,-.062,.63,0,engine).scale.y=.65;
 // Consolidate opaque decorations; keep the glass and foliage individually sorted.
 const groups=new Map();decor.updateMatrixWorld(true);decor.traverse(o=>{if(!o.isMesh||o.material.transparent||o.material.alphaTest)return;if(!groups.has(o.material))groups.set(o.material,[]);groups.get(o.material).push(o)});
 for(const [m,items]of groups){if(items.length<2)continue;const gs=items.map(o=>{o.updateWorldMatrix(true,false);const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();const local=new T.Matrix4().copy(decor.matrixWorld).invert().multiply(o.matrixWorld);g.applyMatrix4(local);for(const a of Object.keys(g.attributes))if(!['position','normal','uv'].includes(a))g.deleteAttribute(a);if(!g.attributes.uv)g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2));return g});const geo=mergeGeometries(gs,false);if(geo){items.forEach(o=>o.removeFromParent());mesh(geo,m)}gs.forEach(g=>g.dispose())}
 return decor;
}
