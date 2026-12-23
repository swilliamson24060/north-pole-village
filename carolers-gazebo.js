import * as T from './vendor/three.module.js';
import {buildGazebo,GAZEBO_APOTHEM} from './gazebo-model.js?v=choir3';
import {GAZEBO_CAROLS,carolPlan} from './gazebo-carols.js?v=rhythm3';
import {createPostalMetalFinish} from './postal-metal.js';
import {authoredWreath} from './authored-props.js';
export function createCarolersGazebo(scene,x,z,obstacles,camera,notify,{requestSound=async()=>{},onDiscover=()=>{},onFocus=()=>{}}={}){
 const root=new T.Group();root.name='Carolers’ Gazebo · the winter robin choir';scene.add(root);const room=buildGazebo(root,createPostalMetalFinish());root.position.set(x,0,z);const lights=[],reduced=matchMedia('(prefers-reduced-motion: reduce)');let shadowVersion=0,playing=false,age=0,ending=9,noteIndex=-1,flash=9,selected='bells',audio=false,context=null,master=null,shows=0;const voices=new Set();let plan=carolPlan(selected);
 function obstacle(xx,zz,w,d){obstacles.push({x:x+xx,z:z+zz,w:w/2,d:d/2})}for(const p of room.posts)obstacle(p[0],p[1],.4,.4);for(const b of[...room.railBounds,...room.benchBounds])obstacle(b.x,b.z,b.w,b.d);obstacle(0,-3.75,4.2,1.0);obstacle(1.6,1.7,.60,.60);
 for(const p of room.lanterns){const l=new T.PointLight('#ffe0a4',7,9,1.8);l.position.set(p.x,2.16,p.z);l.userData.power=7;root.add(l);lights.push(l)}const glow=new T.PointLight('#ffe4b0',7,8,1.8);glow.position.set(0,2.35,-2.13);root.add(glow);lights.push(glow);
 const wreath=authoredWreath(root,0,2.95,-4.30,.36);const ready=wreath.userData.ready.then(()=>{shadowVersion++;return root});
 // A subtle constellation appears above the open floor during the last phrase.
 const pointCanvas=document.createElement('canvas');pointCanvas.width=pointCanvas.height=32;const q=pointCanvas.getContext('2d'),gradient=q.createRadialGradient(16,16,0,16,16,16);gradient.addColorStop(0,'#fff5d3');gradient.addColorStop(.2,'#fff0bcbb');gradient.addColorStop(1,'#ffe3a000');q.fillStyle=gradient;q.fillRect(0,0,32,32);const positions=new Float32Array(64*3),geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.BufferAttribute(positions,3));const sparkles=new T.Points(geometry,new T.PointsMaterial({map:new T.CanvasTexture(pointCanvas),color:'#ffe7b7',size:.07,transparent:true,depthWrite:false,opacity:.7}));sparkles.userData.excludeAO=true;sparkles.visible=false;root.add(sparkles);
 try{const saved=JSON.parse(localStorage.getItem('north-pole-carols-v1')||'null');if(saved){selected=GAZEBO_CAROLS.some(s=>s.id===saved.song)?saved.song:'bells';shows=Number.isSafeInteger(saved.shows)?Math.max(0,saved.shows):0}}catch{}plan=carolPlan(selected);room.score.update(plan.title,-1,plan.notes);
 function ensureAudio(){if(!audio)return false;try{context??=new AudioContext();context.resume();if(!master){master=context.createGain();master.gain.value=.24;master.connect(context.destination)}return true}catch{return false}}
 function hush(){for(const v of voices){try{v.stop()}catch{}}voices.clear()}
 // The one-second wind-up gives Web Audio time to queue the whole short
 // arrangement. Frames only sample the clock for the score and carved birds.
 let audioStart=null,silentStart=0,lastLevel=-1;
 function elapsed(){
  return audioStart===null?performance.now()/1000-silentStart:context.currentTime-audioStart;
 }
 function volume(){
  const distance=Math.hypot(camera.position.x-x,camera.position.z-z);
  const level=.24*Math.max(0,Math.min(1,1-(distance-10)/19));
  if(level!==lastLevel){
   master.gain.setTargetAtTime(level,context.currentTime,.025);
   lastLevel=level;
  }
 }
 function startClock(offset){
  audioStart=null;
  silentStart=performance.now()/1000-offset;
  if(!ensureAudio())return;
  lastLevel=-1;
  volume();
  audioStart=context.currentTime-offset;
  for(const note of plan.notes){
   if(note.at<offset)continue;
   const when=audioStart+note.at;
   chime(note.midi,when);
   if(note.bass!==null)chime(note.bass,when,true);
  }
 }
 function chime(midi,now,accompaniment=false){const freq=440*2**((midi-69)/12);for(const[multiple,power,decay]of(accompaniment?[[1,.065,1.4],[2,.018,.9]]:[[1,.22,1.1],[2.76,.025,.75],[5.4,.008,.4]])){const osc=context.createOscillator(),gain=context.createGain();osc.frequency.value=freq*multiple;osc.connect(gain);gain.connect(master);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(power,now+.012);gain.gain.exponentialRampToValueAtTime(.0001,now+decay);osc.onended=()=>{voices.delete(osc);osc.disconnect();gain.disconnect()};voices.add(osc);osc.start(now);osc.stop(now+decay+.04)}}
 function stop(completed=false){playing=false;ending=0;noteIndex=-1;room.score.update(plan.title,-1,plan.notes);if(!completed)hush();if(completed){shows++;try{localStorage.setItem('north-pole-carols-v1',JSON.stringify({song:selected,shows}))}catch{}onDiscover();notify('The little choir bows. Your carol joins the winter evening.')}else notify('The winter choir comes gently to rest.')}
 function play(){hush();plan=carolPlan(selected);playing=true;age=-1.0;startClock(age);ending=0;noteIndex=-1;flash=9;shadowVersion++;room.score.update(plan.title,-1,plan.notes);try{localStorage.setItem('north-pole-carols-v1',JSON.stringify({song:selected,shows}))}catch{}notify(audio?`${plan.title} · The carved robins wake and the lanterns answer.`:'The winter choir is playing silently · Turn on Sound to hear its bells.')}
 const panel=document.createElement('dialog');panel.id='gazeboSongbook';panel.style.cssText='width:min(460px,calc(100vw - 40px));padding:28px;max-height:84vh;overflow:auto;border:1px solid #bea06d;border-radius:16px;background:#29423df5;color:#f0dfb7';panel.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><h2 style="font-family:Georgia;margin:0">An evening carol</h2><button id="closeGazebo" aria-label="Close gazebo songbook">✕</button></div><div class="carolChoices"><p>Wind the little cabinet and invite its six carved robins to sing with the lantern bells.</p><fieldset style="border:1px solid #9b9774;border-radius:9px;padding:14px"><legend>Choose your carol</legend>'+GAZEBO_CAROLS.map(s=>`<label style="display:block;padding:9px 0"><input type="radio" name="gazeboCarol" value="${s.id}"> ${s.title}</label>`).join('')+'</fieldset><p id="gazeboSoundHint"></p></div><div class="carolActions"><button id="gazeboEnableSound">Enable sound</button><button id="gazeboPlay">Wind & play</button></div><p>Your carol choice stays in this browser. You can also watch with sound off.</p>';document.body.append(panel);const style=document.createElement('style');style.textContent='#gazeboSongbook p,#gazeboSongbook label,#gazeboSongbook legend{font-size:17px;line-height:1.6}#gazeboSongbook::backdrop{background:#0a202c66}';document.head.append(style);const soundButton=panel.querySelector('#gazeboEnableSound');function soundState(){soundButton.hidden=audio;panel.querySelector('#gazeboSoundHint').textContent=audio?'Sound is on · A gentle bell arrangement with a lower accompaniment.':'Sound is off · Enable it to hear the carol.'}function openBook(){document.exitPointerLock?.();panel.querySelector(`input[value="${selected}"]`).checked=true;soundState();panel.showModal();panel.querySelector(".carolChoices").scrollTop=0}
 panel.querySelector('#closeGazebo').onclick=()=>panel.close();soundButton.onclick=async()=>{await requestSound();soundState()};panel.querySelector('#gazeboPlay').onclick=()=>{selected=panel.querySelector('input[name="gazeboCarol"]:checked').value;panel.close();play();onFocus()};soundState();
 const near=(p,xx,zz,r)=>Math.hypot(p.x-x-xx,p.z-z-zz)<r,atStand=p=>near(p,1.6,2.8,1.6),atChoir=p=>near(p,0,-1.75,1.65);const inside=p=>Math.abs(p.x-x)<GAZEBO_APOTHEM&&Math.abs(p.z-z)<GAZEBO_APOTHEM&&Math.abs(p.x-x)+Math.abs(p.z-z)<GAZEBO_APOTHEM*Math.SQRT2;
 return{root,x,z,ready,get shadowVersion(){return shadowVersion},get shadowsAnimating(){return playing||ending<2.5},inside,atEntrance:p=>near(p,0,7.7,4.5),underRoof:(xx,zz)=>Math.abs(xx-x)<5.6&&Math.abs(zz-z)<5.6&&Math.abs(xx-x)+Math.abs(zz-z)<7.9,
 setAudioEnabled(value){
  if(audio!==value){
   const offset=playing?elapsed():0;
   audio=value;
   hush();
   if(playing)startClock(offset);
  }
  soundState();
 },
 prompt(p){if(atStand(p)||atChoir(p))return playing?`E · Stop ${plan.title}`:'E · Choose a carol and wind the winter robin choir';return null},
 interact(p){if(atStand(p)||atChoir(p)){if(playing){stop();return{message:'The winter choir comes gently to rest.'}}openBook();return{message:'The gazebo songbook · Choose a carol for the winter evening.'}}return null},
 update(dt,t,p){const nearby=Math.hypot(p.x-x,p.z-z)<35;for(const l of lights)l.visible=nearby;if(playing){
   age=elapsed();
   if(audioStart!==null)volume();
   const previous=noteIndex;
   while(noteIndex+1<plan.notes.length&&plan.notes[noteIndex+1].at<=age)noteIndex++;
   flash=noteIndex<0?9:age-plan.notes[noteIndex].at;
   if(age>=plan.duration)stop(true);
   else if(previous!==noteIndex)room.score.update(plan.title,noteIndex,plan.notes);
  }else{ending+=dt;flash+=dt}
 // Each open leaf points toward the central listening area.
 for(const shutter of room.shutters){
  const target=playing?-Math.PI/2-Math.atan2(shutter.position.x,3.12):0;
  shutter.rotation.y=reduced.matches?target:T.MathUtils.damp(shutter.rotation.y,target,3.3,dt);
 }
 const active=playing&&noteIndex>=0?plan.notes[noteIndex].voice:-1;room.birds.forEach((bird,i)=>{const pulse=playing?Math.exp(-flash*4):0;bird.rotation.y=reduced.matches?0:playing?(2.5-i)*.079+Math.sin(age*2.1+i)*.10:0;bird.rotation.x=reduced.matches?0:!playing&&ending<1.1?Math.sin(ending*Math.PI)*.14:active===i?Math.sin(flash*7)*.10:0;bird.userData.wings.forEach((wing,j)=>wing.rotation.z=reduced.matches?0:active===i?Math.sin(flash*12)*pulse*(j?-.28:.28):0)});room.crank.rotation.x=reduced.matches?0:playing?age*1.6:0;room.bells.forEach((b,i)=>b.rotation.z=reduced.matches?0:playing&&active%4===i?Math.sin(flash*16)*Math.exp(-flash*5)*.14:0);
 lights.forEach((l,i)=>{l.intensity=(l.userData.power||7)*(1+(playing&&i===active%4?Math.exp(-flash*3)*.32:0))});sparkles.visible=playing&&age>plan.duration-7;for(let i=0;i<64&&sparkles.visible;i++){const a=i*2.399+(reduced.matches?0:age*.13),r=1.2+(i%8)*.27;positions[i*3]=Math.sin(a)*r;positions[i*3+1]=2.6+(i%5)*.16+(reduced.matches?0:Math.sin(age*.8+i)*.12);positions[i*3+2]=Math.cos(a)*r;geometry.attributes.position.needsUpdate=true}
 document.documentElement.dataset.gazeboStage=playing?'playing':panel.open?'songbook':'ready';document.documentElement.dataset.gazeboSong=selected;document.documentElement.dataset.gazeboNote=String(noteIndex);document.documentElement.dataset.gazeboShows=String(shows);document.documentElement.dataset.gazeboAudio=audio?(context?.state||'armed'):'off';document.documentElement.dataset.gazeboVoices=String(voices.size);
 }};
}
