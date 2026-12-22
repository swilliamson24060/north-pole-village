import * as T from './vendor/three.module.js';

const turn=(from,to)=>Math.atan2(Math.sin(to-from),Math.cos(to-from));

export function createReindeerLife(group,clips,{index,isPaddock,side,groundHeight=.185}){
 let seed=3137+index*7919;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 const mixer=new T.AnimationMixer(group),actions=new Map();
 for(const clip of clips)if(['Rest','LookAround','Graze','ShiftWeight','Walk','Nibble'].includes(clip.name))actions.set(clip.name,mixer.clipAction(clip));
 for(const name of ['Rest','LookAround','Graze','ShiftWeight','Walk','Nibble'])if(!actions.has(name))throw new Error(`Missing reindeer animation: ${name}`);
 const hoofMeshes=[],morphs=[],ears=[];let head=null,forehoof=null,foreUpper=null,foreLower=null,foreAnkle=null;
 group.traverse(o=>{if(o.isSkinnedMesh&&o.material.name==='Dark cloven hooves')hoofMeshes.push(o);if(o.isMesh&&o.morphTargetDictionary)morphs.push(o);if(o.isBone){const legName=o.name.replace(/[._]/g,'');if(legName==='FrontlegL')foreUpper=o;if(legName==='FrontlegL001')foreLower=o;if(legName==='FrontlegL002')foreAnkle=o;if(/^Head_[LR]/.test(o.name))ears.push(o);if(o.name==='Head')head=o;if(/^Frontleg_L/.test(o.name))forehoof=o}});
 const earBase=ears.map(e=>e.quaternion.clone());
 const homeYaw=group.rotation.y,home=group.position.clone();
 const path=isPaddock?new T.CatmullRomCurve3([
  new T.Vector3(-15.5,0,-1.7),new T.Vector3(-17.7,0,-4.1),new T.Vector3(-18.0,0,-1.3),new T.Vector3(-16.5,0,1.8),new T.Vector3(-13.3,0,2.4),new T.Vector3(-12.9,0,-.9),new T.Vector3(-14.0,0,-4.0)
 ],true,'centripetal'):null;
 const pathLength=path?.getLength()||1,position=new T.Vector3(),tangent=new T.Vector3();
 let groundOffset=0,groundAt=0,groundMin=0,hoofLevels=[];
 let elapsed=0,nextAt=0,progress=0,speed=0,state='',current=null,feedUntil=0,blinkAt=2+random()*4,earAt=1+random()*5,earIndex=index%2,earPulse=-10;
 const shoulderPoint=new T.Vector3(),kneePoint=new T.Vector3(),anklePoint=new T.Vector3(),upperDirection=new T.Vector3(),lowerDirection=new T.Vector3();
 const footVertex=new T.Vector3(),hoofWorld=new T.Vector3(),q=new T.Quaternion(),earAxis=new T.Vector3(1,0,0);
 function play(name,{duration,fade=.85,rate=1,offset=0,once=false}={}){
  if(state===name&&current){nextAt=elapsed+(duration??current.getClip().duration/rate);return;}
  const previous=current;state=name;current=actions.get(name);current.reset().setEffectiveTimeScale(rate).setEffectiveWeight(1).setLoop(once?T.LoopOnce:T.LoopRepeat,once?1:Infinity);current.clampWhenFinished=once;current.time=offset;current.play();
  if(previous)current.crossFadeFrom(previous,fade,false);
  nextAt=elapsed+(duration??current.getClip().duration/rate);
 }
 function choose(near=false){
  if(isPaddock&&!near&&random()<.62){play('Walk',{duration:12+random()*12,fade:1.0});return}
  const roll=random();
  if(near&&roll<.65)play('LookAround',{rate:.80+random()*.20});
  else if(roll<.27)play('Graze',{rate:.58+random()*.18});
  else if(roll<.53)play('ShiftWeight',{rate:.80+random()*.20});
  else if(roll<.75)play('LookAround',{rate:.75+random()*.25});
  else play('Rest',{duration:6+random()*8,rate:.8+random()*.25,offset:random()*3});
 }
 const starts=['LookAround','Graze','ShiftWeight','Rest','Walk','Rest','Graze','ShiftWeight'];
 play(starts[index],{offset:isPaddock?0:random()*2.8,rate:isPaddock?1:.75+random()*.25,duration:isPaddock?16:4+random()*6,fade:0});
 if(path){path.getTangentAt(0,tangent);group.rotation.y=Math.atan2(tangent.x,tangent.z)}
 mixer.update(0);
 function morph(name,value){for(const o of morphs){const i=o.morphTargetDictionary[name];if(i!==undefined)o.morphTargetInfluences[i]=value}}
 return {
  feed(){feedUntil=elapsed+6;if(state==='Nibble'){current.reset().setEffectiveTimeScale(.7).play();nextAt=feedUntil}else play('Nibble',{duration:6,rate:.7,fade:.7,once:true})},
  drink(){feedUntil=0;play('Graze',{duration:6,rate:.65,fade:.7,once:true})},
  get state(){return state},
  update(dt,t,viewer,sample=false){
   elapsed+=dt;
   const distance=viewer?Math.hypot(group.position.x-viewer.x,group.position.z-viewer.z):Infinity;
   const near=distance<3.15;
   if(feedUntil>elapsed){if(state!=='Nibble')play('Nibble',{duration:feedUntil-elapsed,rate:.7,once:true})}
   else if(isPaddock&&state==='Walk'&&near)play('LookAround',{duration:4+random()*3,fade:1.1,rate:.85});
   else if(elapsed>=nextAt)choose(near);

   // Travel follows the actual stride; approaching the visitor slows to a stop.
   if(path){
    const wantsWalk=state==='Walk'&&!near;
    speed=T.MathUtils.damp(speed,wantsWalk?.14:0,3.5,dt);
    if(speed>.001){
     progress=(progress+speed*dt/pathLength)%1;path.getPointAt(progress,position);group.position.copy(position);path.getTangentAt(progress,tangent);const heading=Math.atan2(tangent.x,tangent.z);group.rotation.y+=turn(group.rotation.y,heading)*Math.min(1,dt*2.6);
    }
    if(state==='Walk')current.setEffectiveTimeScale(Math.max(.12,speed/.14));
   }else{
    // Grazing angles into the clear bedding beside the trough. Feet remain inside the stall.
    const angle=homeYaw+(state==='Graze'?-side*.17:0);
    group.rotation.y+=turn(group.rotation.y,angle)*Math.min(1,dt*1.3);
    group.position.copy(home);
   }
   if(path)group.position.y=0;
   group.position.y+=groundOffset;
   ears.forEach((e,i)=>e.quaternion.copy(earBase[i]));mixer.update(dt);ears.forEach((e,i)=>earBase[i].copy(e.quaternion));
   // Fit the planted hooves to the snow or bedding using their actual skinned positions.
   if(elapsed>=groundAt&&hoofMeshes.length){
    group.updateWorldMatrix(true,true);let min=Infinity;const levels=[Infinity,Infinity,Infinity,Infinity];
    for(const mesh of hoofMeshes)for(let i=0;i<mesh.geometry.attributes.position.count;i++){mesh.getVertexPosition(i,footVertex);footVertex.applyMatrix4(mesh.matrixWorld);min=Math.min(min,footVertex.y);const positions=mesh.geometry.attributes.position,cluster=(positions.getZ(i)>0?0:2)+(positions.getX(i)>0?0:1);levels[cluster]=Math.min(levels[cluster],footVertex.y)}
    const target=isPaddock?.025:groundHeight,correction=T.MathUtils.clamp(target-min,-.40,.40);groundOffset+=correction;group.position.y+=correction;groundMin=min+correction;hoofLevels=levels.map(v=>Number.isFinite(v)?+(v+correction).toFixed(4):null);groundAt=elapsed+.08;
   }

   // Brief, independent blinks and ear flicks keep the quiet moments alive.
   let blink=0;
   if(elapsed>=blinkAt){const u=(elapsed-blinkAt)/.18;if(u<=1)blink=Math.sin(u*Math.PI)**2;else blinkAt=elapsed+2.4+random()*4.5}
   morph('Blink',blink);
   if(elapsed>=earAt){earPulse=elapsed;earAt=elapsed+3+random()*7;earIndex=Math.floor(random()*Math.max(1,ears.length))}
   const eu=(elapsed-earPulse)/.48;
   if(eu>=0&&eu<1&&ears[earIndex])ears[earIndex].quaternion.multiply(q.setFromAxisAngle(earAxis,Math.sin(eu*Math.PI)*Math.sin(eu*Math.PI*3)*.22));
   const eating=state==='Graze'||state==='Nibble';morph('Chew',eating?(1-Math.cos(elapsed*13+index))*.32:0);
   // Bone transforms also provide a compact check that independent poses keep advancing.
   if(forehoof)forehoof.getWorldPosition(hoofWorld);let forelegBend=null;if(sample&&foreUpper&&foreLower&&foreAnkle){foreUpper.getWorldPosition(shoulderPoint);foreLower.getWorldPosition(kneePoint);foreAnkle.getWorldPosition(anklePoint);upperDirection.subVectors(kneePoint,shoulderPoint);lowerDirection.subVectors(anklePoint,kneePoint);forelegBend=+T.MathUtils.radToDeg(upperDirection.angleTo(lowerDirection)).toFixed(2);}
   return {forelegBend,hoofLevels,ground:+groundMin.toFixed(4),hoofPosition:hoofWorld.toArray().map(v=>+v.toFixed(4)),state,x:group.position.x,z:group.position.z,head:head?.quaternion.toArray().map(v=>+v.toFixed(4)),hoof:forehoof?.quaternion.toArray().map(v=>+v.toFixed(4))};
  }
 };
}
