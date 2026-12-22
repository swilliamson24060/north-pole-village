import * as T from './vendor/three.module.js';
import {buildMusicRoom} from './music-room.js?v=book1';
import {MUSIC_NOTES,SONGS,restoreSongbook,NOTE_STEP,scoreLabel,scorePlan} from './music-score.js?v=book1';
import {createPostalMetalFinish} from './postal-metal.js';
import {createDoorCloser} from './door-closer.js?v=doors-1';
import {authoredWreath} from './authored-props.js';
import {frostGlass} from './stable-life.js?v=motion-3';
export function createMusicShop(scene,x,z,obstacles,camera,notify,{onDiscover=()=>{},requestSound=async()=>{},onFocus=()=>{}}={}){
 const root=new T.Group();root.name='The Silver Chime · Music & Bell Shop';scene.add(root);const finish=createPostalMetalFinish(),room=buildMusicRoom(root,finish),{M,box,mesh,tube}=room;root.position.set(x,0,z);
 const doors=[],lights=[],panes=[],reduced=matchMedia('(prefers-reduced-motion: reduce)');let shadowVersion=0,audio=false,audioContext=null,master=null,plays=0;const sounding=new Set();
 function obstacle(xx,zz,w,d){const o={x:x+xx,z:z+zz,w:w/2,d:d/2};obstacles.push(o);return o}
 for(const b of[[-5.4,0,.22,12],[0,-6,10.8,.22],[-4.825,6,1.15,.22],[-1.625,6,1.45,.22],[4.95,6,.90,.22],[5.4,-5.425,.22,1.15],[5.4,1.525,.22,8.95],[-.6,6.375,.70,.85],[1.8,6.75,4.3,.16],[4.2,6.375,.70,.85],[-.6,-.55,4.1,1.8],[-3.43,-5.33,3.0,.8],[-3.43,-3.82,1.65,.65],[3.45,-5.46,3.1,.94],[-4.87,0,.85,2.65],[4.8,0,.78,2.94],[1.8,5.55,3.25,.92],[-4.75,3.62,.85,.85]])obstacle(...b);
 const frost=frostGlass();for(const w of room.windows){const material=new T.MeshPhysicalMaterial({map:frost,color:'#d7dfd4',transparent:true,opacity:.15,roughness:.29,depthWrite:false,side:T.DoubleSide,emissive:'#c1ab7b',emissiveIntensity:.045});const o=new T.Mesh(new T.PlaneGeometry(w.w,w.high-w.low),material);o.position.set(w.x,(w.high+w.low)/2,w.z);o.rotation.y=w.yaw;o.userData.excludeAO=true;root.add(o);panes.push({material,x:x+w.x,z:z+w.z})}
 function light(xx,yy,zz,power,range){const l=new T.PointLight('#ffe2b5',power,range,1.8);l.position.set(xx,yy,zz);root.add(l);lights.push(l);return l}light(-.2,3.2,.8,38,13);light(-3.0,2.8,-3.5,12,9);light(3.0,2.8,-3.5,12,9);light(1.8,2.9,5.45,8,8);for(const xx of[-4.95,-1.66])light(xx,2.25,6.35,5,7);const birdLight=light(1.8,2.10,5.55,0,4);
 function door(xx,zz,yaw,openYaw){const pivot=new T.Group();pivot.position.set(xx,0,zz);pivot.rotation.y=yaw;root.add(pivot);box(1.87,2.90,.13,M.walnut,.95,1.65,0,pivot);for(const side of[-1,1]){for(const u of[.12,1.78])box(.12,2.86,.045,M.oak,u,1.63,side*.087,pivot);for(const yy of[.28,1.28,2.98])box(1.67,.12,.045,M.oak,.95,yy,side*.087,pivot);for(const yy of[.78,2.12]){box(1.31,yy<1?.77:1.48,.035,M.russet,.95,yy,side*.085,pivot);for(const u of[.28,1.62])box(.022,yy<1?.80:1.51,.025,M.cream,u,yy,side*.111,pivot)}mesh(new T.SphereGeometry(.045,16,10),M.gold,1.67,1.36,side*.16,pivot);for(const yy of[.62,2.65])mesh(new T.CylinderGeometry(.026,.026,.18,16),M.gold,.04,yy,side*.09,pivot)}const collision=obstacle(xx,zz,.1,.1),closer=createDoorCloser({x:x+xx+Math.cos(yaw)*.95,z:z+zz-Math.sin(yaw)*.95,yaw,width:1.9});const d={pivot,xx,zz,yaw,openYaw,angle:yaw,open:false,collision,closer};doors.push(d);return d}
 const front=door(-4.25,6,0,-Math.PI*.54),side=door(5.4,-4.85,-Math.PI/2,0);const wreath=authoredWreath(front.pivot,.95,2.20,.18,.30);const ready=wreath.userData.ready.then(()=>{shadowVersion++;return root});
 const storageKey='north-pole-music-v1';
 let saved=null;
 try{saved=JSON.parse(localStorage.getItem(storageKey))}catch{}
 const book=restoreSongbook(saved);
 plays=book.plays;
 let score=book.pages[book.page];
 function sheet(beat=-1){
  const chimes=beat>=0&&mode==='chimes';
  room.score.update(chimes?plan.map(e=>e.note):score,chimes?'Copper Chimes':SONGS[book.page].title,beat);
 }
 let playing=false,mode='bells',age=0,eventIndex=-1,activeNote=-1,flashAge=1,turn=0,plan=scorePlan(score);const near=(p,xx,zz,r)=>Math.hypot(p.x-x-xx,p.z-z-zz)<r,atFront=p=>near(p,-3.3,6,1.9),atSide=p=>near(p,5.4,-3.9,1.9),atBench=p=>near(p,-.6,1.65,1.55),atWindow=p=>near(p,1.8,3.85,1.65),atPiano=p=>near(p,-3.43,-2.65,1.25),atChimes=p=>near(p,3.35,0,1.25);
 function ensureAudio(){if(!audio)return false;try{audioContext??=new AudioContext();if(!master){master=audioContext.createGain();master.gain.value=.16;master.connect(audioContext.destination)}audioContext.resume();return true}catch{return false}}
 function noteSound(note,kind='bells'){if(note<0||!ensureAudio())return;const distance=Math.hypot(camera.position.x-x,camera.position.z-z),gain=distance<17?1:Math.max(0,1-(distance-17)/14);if(!gain)return;const frequency=MUSIC_NOTES[note][1],partials=kind==='piano'?[[1,.34],[2,.065],[3,.018]]:[[1,.28],[2.76,.075],[5.4,.018]];for(const[multiple,power]of partials){const oscillator=audioContext.createOscillator(),envelope=audioContext.createGain(),now=audioContext.currentTime;oscillator.frequency.value=frequency*multiple;oscillator.type=kind==='piano'&&multiple===1?'triangle':'sine';oscillator.connect(envelope);envelope.connect(master);envelope.gain.setValueAtTime(0,now);envelope.gain.linearRampToValueAtTime(power*gain,now+.008);envelope.gain.exponentialRampToValueAtTime(.0001,now+1.65);oscillator.onended=()=>{sounding.delete(oscillator);oscillator.disconnect();envelope.disconnect()};sounding.add(oscillator);oscillator.start(now);oscillator.stop(now+1.7)}}
 function stop(){if(playing)sheet();playing=false;activeNote=-1;for(const o of sounding){try{o.stop()}catch{}}sounding.clear();birdLight.intensity=0}
 function play(kind='bells',custom=null){stop();mode=kind;plan=scorePlan(custom||score);playing=true;age=0;eventIndex=-1;activeNote=-1;flashAge=1;if(kind==='window')room.automaton.rotation.y=turn;notify(audio?kind==='window'?'The little robins answer your winter tune.':'Your eight notes, played in the music parlor.':'Sound is off · Watch the tune, or enable sound with the Sound button.')}
 const panel=document.createElement('dialog');panel.id='musicEditor';panel.style.cssText='width:min(430px,calc(100vw - 40px));margin:6vh 24px auto auto;max-height:84vh;overflow:auto;padding:24px;border:1px solid #bc9b67;border-radius:16px;background:#233d3dec;color:#f2dfb5';panel.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0;font-family:Georgia">Winter songbook</h2><button type="button" id="closeMusic" aria-label="Close tune editor">✕</button></div><div id="songPages" style="display:flex;gap:6px;margin:14px 0"></div><p id="songStatus" aria-live="polite"></p><div id="musicSteps" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px"></div><p id="musicStepHint" aria-live="polite"></p><div id="musicPalette" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px"></div><p><button type="button" id="musicSound">Enable sound</button></p><p style="line-height:1.5">Play this page on the bells, then try it at the piano or the robin music box.</p><div style="display:flex;gap:10px;position:sticky;bottom:-24px;padding:12px 0;background:#233d3d"><button type="button" id="playMusic" style="flex:1">Play my tune</button><button type="button" id="resetMusic">Reset page</button></div>';document.body.append(panel);const panelStyle=document.createElement('style');panelStyle.textContent='#musicEditor p{font-size:16px;line-height:1.4;margin:10px 0}#musicEditor button{line-height:1.2}#musicEditor::backdrop{background:#09202b44}';document.head.append(panelStyle);let selected=0;
 const stepButtons=[],palette=panel.querySelector('#musicPalette'),hint=panel.querySelector('#musicStepHint'),soundButton=panel.querySelector('#musicSound');
 const pageButtons=SONGS.map(({title},i)=>{
  const b=document.createElement('button');
  b.type='button';b.textContent=title;b.style.cssText='flex:1;padding:8px 3px;font:16px Georgia';
  b.onclick=()=>{book.page=i;score=book.pages[i];selected=0;reportEditor();save()};
  panel.querySelector('#songPages').append(b);return b;
 });
 function reportEditor(){
  pageButtons.forEach((b,i)=>{
   b.setAttribute('aria-pressed',String(i===book.page));
   b.style.background=i===book.page?'#f0daab':'#193332';
   b.style.color=i===book.page?'#293937':'#f0daab';
  });
stepButtons.forEach((b,i)=>{b.textContent=`${i+1} · ${scoreLabel(score[i])}`;b.setAttribute('aria-label',`Note ${i+1}: ${scoreLabel(score[i])}`);b.setAttribute('aria-pressed',String(i===selected));b.style.background=i===selected?'#8b6848':'#304f4e'});hint.textContent=`Choose the note for place ${selected+1}`;soundButton.hidden=audio;sheet()}
 for(let i=0;i<8;i++){const b=document.createElement('button');b.type='button';b.style.cssText='padding:12px 4px;font-size:16px';b.onclick=()=>{selected=i;reportEditor()};panel.querySelector('#musicSteps').append(b);stepButtons.push(b)}
 for(let i=0;i<7;i++){const note=i<6?i:-1,b=document.createElement('button');b.type='button';b.textContent=scoreLabel(note);b.setAttribute('aria-label',`Add ${scoreLabel(note)}`);b.style.cssText='padding:11px 6px;font-size:16px';b.onclick=()=>{score[selected]=note;activeNote=note;flashAge=0;noteSound(note);selected=(selected+1)%8;reportEditor();save()};palette.append(b)}
 panel.querySelector('#closeMusic').onclick=()=>panel.close();panel.querySelector('#playMusic').onclick=()=>{panel.close();play('bells');onFocus()};panel.querySelector('#resetMusic').onclick=()=>{score=book.pages[book.page]=[...SONGS[book.page].notes];selected=0;reportEditor();save()};soundButton.onclick=async()=>{await requestSound();reportEditor()};
 function openEditor(){stop();mode="bells";selected=0;reportEditor();document.exitPointerLock?.();panel.showModal()}
 function save(){
  const status=panel.querySelector('#songStatus');
  try{
   localStorage.setItem(storageKey,JSON.stringify({...book,notes:score,plays}));
   status.textContent='Page '+(book.page+1)+' of 3 · Saved on this device';
   return true;
  }catch{status.textContent='Changes will last for this visit only.';return false}
 }
 reportEditor();document.documentElement.dataset.musicShop='ready';
 return{root,x,z,windowPanes:panes,ready,get shadowVersion(){return shadowVersion},get shadowsAnimating(){return doors.some(d=>Math.abs(d.angle-(d.open?d.openYaw:d.yaw))>.001)},inside:p=>Math.abs(p.x-x)<5.25&&p.z-z> -5.85&&p.z-z<6.55,atEntrance:p=>near(p,-3.3,10,7),containsFootprint:(xx,zz)=>Math.abs(xx-x)<6.5&&zz-z> -7&&zz-z<7.5,underRoof:(xx,zz)=>Math.abs(xx-x)<6.08&&zz-z> -6.62&&zz-z<7.0,
 setAudioEnabled(v){audio=v;if(master)master.gain.setTargetAtTime(v?.16:0,audioContext.currentTime,.03);soundButton.hidden=v},
 prompt(p){if(atFront(p))return`E · ${front.open?'Close':'Open'} the music shop door`;if(atSide(p))return`E · ${side.open?'Close':'Open'} the side door`;if(atBench(p))return'E · Arrange your own eight-note winter tune';if(atWindow(p))return playing&&mode==='window'?'E · Stop the robin music box':'E · Wind the robin music box and hear your tune';if(atPiano(p))return'E · Hear your tune on the upright piano';if(atChimes(p))return'E · Give the hanging chimes a gentle turn';return null},
 interact(p){const d=atFront(p)?front:atSide(p)?side:null;if(d){d.open=!d.open;d.closer.reset();return{message:d.open?'The Silver Chime · A little music for a winter evening.':'The parlor door closes gently.'}}if(atBench(p)){openEditor();return{message:'Arrange eight notes, then choose Play my tune.'}}if(atWindow(p)){if(playing&&mode==='window'){stop();return{message:'The robin music box comes gently to rest.'}}play('window');return{message:audio?'The key turns. Your tune wakes the carved robins.':'The robin music box is playing silently · Turn sound on to hear your tune.'}}if(atPiano(p)){play('piano');return{message:'Your winter tune, played on the parlor piano.'}}if(atChimes(p)){play('chimes',[1,2,3,-1,4,5,3,-1]);return{message:'A small copper chime, like winter wind in the branches.'}}return null},
 update(dt,t,p){const nearby=Math.hypot(p.x-x,p.z-z)<34;for(const l of lights)l.visible=nearby;for(const d of doors){d.open=d.closer.update(dt,p,d.open);d.angle=T.MathUtils.damp(d.angle,d.open?d.openYaw:d.yaw,7,dt);d.pivot.rotation.y=d.angle;const co=Math.cos(d.angle),si=Math.sin(d.angle);d.collision.x=x+d.xx+co*.95;d.collision.z=z+d.zz-si*.95;d.collision.w=(Math.abs(co)*1.9+Math.abs(si)*.13)/2;d.collision.d=(Math.abs(si)*1.9+Math.abs(co)*.13)/2}
  flashAge+=dt;if(playing){age+=dt;const index=Math.min(7,Math.floor(age/NOTE_STEP));if(index!==eventIndex){eventIndex=index;sheet(index);activeNote=plan[index].note;flashAge=0;noteSound(activeNote,mode==='piano'?'piano':'bells')}if(age>=8*NOTE_STEP+1.5){playing=false;activeNote=-1;plays++;sheet();const stored=save();onDiscover();notify(!stored?'Your tune is available for this visit.':mode==='window'?'The robins settle on their branch. Your tune is saved for another winter visit.':'Your tune is saved · Wind the robin music box in the bay window to hear it again.')}}
  const strike=activeNote>=0&&flashAge<.35?(1-flashAge/.35):0;room.bells.forEach((bell,i)=>{
   bell.rotation.z=!reduced.matches&&mode==='bells'&&activeNote===i?Math.sin(flashAge*28)*strike*.12:0;
  });
  room.keys.forEach((key,i)=>key.position.y=1.115-(activeNote===i&&mode==='piano'?strike*.018:0));
  room.chimes.forEach((chime,i)=>{
   const ringing=mode==='chimes'&&playing&&activeNote===5-i;
   chime.rotation.z=ringing&&!reduced.matches?Math.sin(flashAge*18)*strike*.048:0;
   chime.userData.voice.emissiveIntensity=ringing?strike*.52:0;
  });
  if(playing&&mode==='bells'&&!reduced.matches){
   room.heroBox.userData.barrel.rotation.x=age*2.5;room.heroBox.userData.key.rotation.x=age*.8;
  }
  const windowTune=playing&&mode==='window',pulse=windowTune?strike:0;
  room.indicators.forEach((gem,i)=>gem.material.color.set(windowTune&&activeNote===i&&strike>0?'#ffed98':'#765132'));
  room.fairy.color.set(pulse?'#fff4c6':'#d6a35b');
  birdLight.intensity=windowTune?.42+pulse*.75:0;
  if(windowTune&&!reduced.matches){
   turn+=dt*.45;room.automaton.rotation.y=turn;
   room.windowKey.rotation.x=age*.8;
  }
  room.birds.forEach((bird,i)=>{
   bird.rotation.y=bird.userData.facing-turn;
   const lift=!reduced.matches&&i===eventIndex%2?pulse*.35:0;
   bird.userData.wings.forEach((wing,j)=>wing.rotation.z=j?lift:-lift);
  });
  document.documentElement.dataset.musicAudio=audio?(audioContext?.state||'armed'):'off';document.documentElement.dataset.musicVoices=String(sounding.size);document.documentElement.dataset.musicStage=playing?'playing':panel.open?'composing':'ready';document.documentElement.dataset.musicScore=JSON.stringify(score);document.documentElement.dataset.musicPlays=String(plays);document.documentElement.dataset.musicFrontDoor=front.open?'open':'closed';document.documentElement.dataset.musicSideDoor=side.open?'open':'closed';
 }};
}
