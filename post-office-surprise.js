import * as T from './vendor/three.module.js';
import {RoundedBoxGeometry} from './vendor/addons/geometries/RoundedBoxGeometry.js';

export function createPostalSurprise(root,overlayScene,camera,{x,z,brass,iron,oak,bellBrass=brass,getSent,notify=()=>{}}){
 let phase='idle',started=-Infinity,age=Infinity,audioEnabled=false,audio=null,opened=false;
 const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const green=new T.MeshStandardMaterial({color:'#31594d',roughness:.86});
 const paper=new T.MeshStandardMaterial({color:'#e7ddc2',roughness:1});
 function box(w,h,d,m,xx,yy,zz,parent=root){const o=new T.Mesh(new RoundedBoxGeometry(w,h,d,3,.006),m);o.position.set(xx,yy,zz);o.castShadow=o.receiveShadow=true;parent.add(o);return o}
 function starGeometry(r){const s=new T.Shape();for(let i=0;i<10;i++){const a=i/10*Math.PI*2,rr=r*(i%2?.43:1),xx=Math.sin(a)*rr,yy=Math.cos(a)*rr;i?s.lineTo(xx,yy):s.moveTo(xx,yy)}s.closePath();return new T.ShapeGeometry(s)}

 // The little star hatch fits the reserved S-24 pigeonhole, with real hinges.
 const hatch=new T.Group();hatch.position.set(3.566,1.61,-3.494);root.add(hatch);
 box(.664,.432,.024,green,.332,.216,0,hatch);
 box(.575,.343,.014,green,.332,.216,.017,hatch);
 const emblem=new T.Mesh(starGeometry(.065),brass);emblem.position.set(.332,.216,.029);hatch.add(emblem);
 const knob=new T.Mesh(new T.SphereGeometry(.014,20,12),brass);knob.position.set(.615,.216,.038);hatch.add(knob);
 for(const yy of [.07,.36]){const hinge=new T.Mesh(new T.CylinderGeometry(.009,.009,.058,16),brass);hinge.position.set(.012,yy,.011);hatch.add(hinge)}
 const glowCanvas=document.createElement('canvas');glowCanvas.width=glowCanvas.height=128;const gc=glowCanvas.getContext('2d'),gradient=gc.createRadialGradient(64,64,0,64,64,64);gradient.addColorStop(0,'#ffe3a6dd');gradient.addColorStop(.55,'#f3be6788');gradient.addColorStop(1,'#efbd6500');gc.fillStyle=gradient;gc.fillRect(0,0,128,128);
 const glowMaterial=new T.MeshBasicMaterial({map:new T.CanvasTexture(glowCanvas),transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});
 const glow=new T.Mesh(new T.PlaneGeometry(.72,.48),glowMaterial);glow.position.set(3.906,1.84,-4.065);glow.userData.excludeAO=true;root.add(glow);

 function envelopeTexture(){
  const c=document.createElement('canvas');c.width=960;c.height=600;const g=c.getContext('2d');g.fillStyle='#e8dfc5';g.fillRect(0,0,960,600);g.strokeStyle='#bbae90';g.lineWidth=2;g.beginPath();g.moveTo(4,4);g.lineTo(480,278);g.lineTo(956,4);g.moveTo(4,596);g.lineTo(310,390);g.moveTo(956,596);g.lineTo(650,390);g.stroke();
  g.fillStyle='#4a5d4e';g.textAlign='center';g.font='italic 61px Georgia';g.fillText('A friend at Christmas',480,355);g.font='26px Georgia';g.fillText('SPECIAL DELIVERY · FROM SANTA',480,422);
  g.strokeStyle='#ab8b4e';g.lineWidth=5;g.strokeRect(792,39,116,143);g.fillStyle='#41624f';g.fillRect(800,47,100,127);g.fillStyle='#e7dab1';g.font='72px Georgia';g.fillText('✧',850,137);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
 }
 const delivery=new T.Group();delivery.position.set(3.906,1.606,-3.76);delivery.rotation.x=-Math.PI/2;root.add(delivery);
 box(.28,.175,.002,paper,0,0,0,delivery);
 const addressed=new T.Mesh(new T.PlaneGeometry(.274,.169),new T.MeshStandardMaterial({map:envelopeTexture(),roughness:1}));addressed.position.z=.0015;delivery.add(addressed);
 const seal=new T.Mesh(new T.CircleGeometry(.018,32),new T.MeshStandardMaterial({color:'#973c48',roughness:.65}));seal.position.set(0,.019,.0022);delivery.add(seal);
 const sealStar=new T.Mesh(starGeometry(.009),brass);sealStar.position.set(0,.019,.0027);delivery.add(sealStar);

 // The machined plunger and its cap move together inside the dome's crown bushing.
 const button=new T.Group();button.position.set(4.02,1.480,-.73);root.add(button);
 const stem=new T.Mesh(new T.CylinderGeometry(.007,.007,.030,32),bellBrass);stem.position.y=-.022;button.add(stem);
 const capProfile=[[0,-.010],[.019,-.010],[.023,-.007],[.025,-.003],[.025,.001],[.022,.005],[.014,.008],[0,.009]].map(v=>new T.Vector2(...v));
 const cap=new T.Mesh(new T.LatheGeometry(capProfile,64),bellBrass);cap.castShadow=cap.receiveShadow=true;button.add(cap);
 const gripVertices=[],gripIndices=[],gripSegments=216;
 for(let j=0;j<2;j++)for(let i=0;i<=gripSegments;i++){
  const a=i/gripSegments*Math.PI*2,r=.02465+Math.cos(a*36)*.00035;gripVertices.push(Math.cos(a)*r,-.006+j*.006,Math.sin(a)*r);
  if(!j&&i<gripSegments){const k=i;gripIndices.push(k,k+gripSegments+1,k+1,k+1,k+gripSegments+1,k+gripSegments+2)}
 }
 const gripGeometry=new T.BufferGeometry();gripGeometry.setAttribute('position',new T.Float32BufferAttribute(gripVertices,3));gripGeometry.setIndex(gripIndices);gripGeometry.computeVertexNormals();
 const grip=new T.Mesh(gripGeometry,bellBrass);button.add(grip);
 const motes=[];
 for(let i=0;i<7;i++){const m=new T.MeshBasicMaterial({color:'#e8c47d',transparent:true,opacity:0,depthWrite:false,toneMapped:false});const o=new T.Mesh(starGeometry(.011+(i%3)*.004),m);o.userData.excludeAO=true;root.add(o);motes.push(o)}

 const noteCanvas=document.createElement('canvas');noteCanvas.width=960;noteCanvas.height=1040;const nc=noteCanvas.getContext('2d'),noteMap=new T.CanvasTexture(noteCanvas);noteMap.colorSpace=T.SRGBColorSpace;
 function writeNote(){
  nc.fillStyle='#eee2c7';nc.fillRect(0,0,960,1040);nc.strokeStyle='#b99e69';nc.lineWidth=3;nc.strokeRect(31,31,898,978);nc.textAlign='center';nc.fillStyle='#4b6252';nc.font='italic 64px Georgia';nc.fillText('Special Delivery',480,128);nc.font='28px Georgia';nc.fillText('FROM THE DESK OF SANTA CLAUS',480,187);
  nc.strokeStyle='#b7a37a';nc.beginPath();nc.moveTo(150,229);nc.lineTo(810,229);nc.stroke();nc.textAlign='left';nc.fillStyle='#5b5143';nc.font='italic 51px Georgia';nc.fillText('Dear friend,',125,340);nc.font='italic 45px Georgia';
  const lines=getSent()>0?['Your letter arrived','with a little sparkle.','Thank you for keeping','kindness in Christmas.']:['You found a little wonder','at the North Pole.','Thank you for keeping','kindness in Christmas.'];
  lines.forEach((line,i)=>nc.fillText(line,125,440+i*73));nc.font='italic 40px Georgia';nc.fillText('With warm wishes,',125,801);nc.fillStyle='#943f43';nc.font='italic 79px Georgia';nc.fillText('Santa',125,905);nc.textAlign='right';nc.fillStyle='#7f8b65';nc.font='73px Georgia';nc.fillText('✧',809,918);noteMap.needsUpdate=true;
 }
 writeNote();
 const note=new T.Mesh(new T.PlaneGeometry(.36,.39),new T.MeshBasicMaterial({map:noteMap,side:T.DoubleSide,toneMapped:false,depthTest:false,depthWrite:false,transparent:true}));note.position.set(0,.04,-.70);note.visible=false;note.renderOrder=10;overlayScene.add(note);
 const readHint=document.createElement('div');readHint.id='postReplyHint';readHint.textContent='Press E to put the letter down';readHint.hidden=true;document.body.append(readHint);
 function report(){document.documentElement.dataset.postSurprise=phase}
 function chime(){
  if(!audioEnabled)return;
  audio??=new(window.AudioContext||window.webkitAudioContext)();audio.resume();const now=audio.currentTime;
  for(const [f,volume,decay]of [[1318,.055,1.4],[2768,.023,.8],[3910,.008,.45]]){const osc=audio.createOscillator(),gain=audio.createGain();osc.frequency.value=f;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(volume,now+.008);gain.gain.exponentialRampToValueAtTime(.0001,now+decay);osc.connect(gain);gain.connect(audio.destination);osc.start(now);osc.stop(now+decay+.1)}
 }
 function ring(){if(phase==='incoming')return;phase='incoming';started=performance.now();age=0;opened=false;note.visible=false;readHint.hidden=true;delivery.position.set(3.906,1.606,-3.76);delivery.rotation.set(-Math.PI/2,0,0);chime();report()}
 const local=p=>({x:p.x-x,z:p.z-z});
 function nearBell(p){const q=local(p);return q.z>-.2&&q.z<2.2&&Math.hypot(q.x-4.02,q.z+.73)<2.15}
 function closeNote(){note.visible=false;readHint.hidden=true;phase='waiting';report()}
 report();
 return{
  get reading(){return phase==='reading'},
  setAudioEnabled(value){audioEnabled=value},
  prompt(p){if(phase==='reading')return 'E · Put Santa’s reply down';if(!nearBell(p))return null;return phase==='incoming'?'A special delivery is on its way…':phase==='waiting'?'E · Read your special delivery':'E · Ring the little service bell'},
  interact(p){
   if(phase==='reading'){closeNote();return{message:'Santa’s reply rests safely in its envelope.'}}
   if(!nearBell(p))return null;
   if(phase==='incoming')return{message:'Something is stirring in the little star-marked pigeonhole.'};
   if(phase==='waiting'){writeNote();phase='reading';note.visible=true;readHint.hidden=false;report();return{message:'A reply from Santa. Press E to put the letter down.'}}
   ring();return{message:'Special delivery… someone at the North Pole has written back.'};
  },
  update(dt,t){
   age=(t-started)/1000;
   const active=age>=0&&age<6,flight=T.MathUtils.smoothstep(age,.9,3.7);
   if(phase==='incoming'){
    const flutter=reducedMotion?0:Math.sin(flight*Math.PI)*Math.sin(age*4.2)*.045;
    delivery.position.set(T.MathUtils.lerp(3.906,3.60,flight)+flutter,T.MathUtils.lerp(1.606,1.291,flight)+Math.sin(flight*Math.PI)*.22,T.MathUtils.lerp(-3.76,-1.08,flight));
    delivery.rotation.set(-Math.PI/2+flutter,0,reducedMotion?0:Math.sin(age*2.5)*.05*Math.sin(flight*Math.PI));
    if(age>=4.05){phase='waiting';opened=true;delivery.position.set(3.60,1.291,-1.08);delivery.rotation.set(-Math.PI/2,0,-.06);report();notify('Special delivery has arrived. Press E by the little bell to read it.')}
   }
   hatch.rotation.y=T.MathUtils.damp(hatch.rotation.y,active&&age<4.5?-1.65:0,6,dt);
   glowMaterial.opacity=active?T.MathUtils.smoothstep(age,0,.8)*(1-T.MathUtils.smoothstep(age,4.3,6))*.7:0;
   button.position.y=1.480-(age>=0&&age<.32?Math.sin(age/.32*Math.PI)*.014:0);
   for(let i=0;i<motes.length;i++){
    const o=motes[i],trail=T.MathUtils.clamp(flight-i*.045,0,1),fade=active&&!reducedMotion?Math.sin(Math.PI*trail)*(1-T.MathUtils.smoothstep(age,3.6,4.3)):0;
    o.material.opacity=fade*.7;o.visible=fade>.001;
    o.position.set(T.MathUtils.lerp(3.906,3.60,trail)+Math.sin(age*1.8+i)*.055,T.MathUtils.lerp(1.606,1.291,trail)+Math.sin(trail*Math.PI)*.22+Math.cos(age+i)*.035,T.MathUtils.lerp(-3.76,-1.08,trail));
    o.quaternion.copy(camera.quaternion);
   }
  }
 };
}
