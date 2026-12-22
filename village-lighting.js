import * as T from './vendor/three.module.js';
// Room lights retain their own switches, colors and flicker. A fixed set of
// rendering lights follows the nearest useful sources, avoiding shader rebuilds
// every time a room's visibility threshold changes.
export function createVillageLighting(scene,budget=12){
 // Three unrolls the point-light loop. Skip the entire lighting model
 // for unused slots and pixels outside the existing attenuation radius.
 // Zero distance denotes an unlimited light. Leave other light types alone.
 const chunk=T.ShaderChunk.lights_fragment_begin;
 const begin=chunk.indexOf('getPointLightInfo( pointLight,');
 const end=chunk.indexOf(';',chunk.indexOf('RE_Direct(',begin));
 const start=chunk.lastIndexOf('#pragma unroll_loop_start',begin);
 const finish=chunk.indexOf('#pragma unroll_loop_end',end);
 if(start>=0&&begin>start&&end>begin&&finish>end&&!chunk.includes('villagePointRange')){
  const after=finish+'#pragma unroll_loop_end'.length;
  T.ShaderChunk.lights_pars_begin=`
   uniform vec3 villageLightMin;
   uniform vec3 villageLightMax;
  `+T.ShaderChunk.lights_pars_begin;
  // An empty pool has inverted bounds. Outside the union of all ranges,
  // the exact sum of the point light contributions is zero.
  T.ShaderChunk.lights_fragment_begin=chunk.slice(0,start)+`
   // villagePointRange
   if(all(greaterThanEqual(geometryPosition,villageLightMin)) &&
      all(lessThanEqual(geometryPosition,villageLightMax))){
   `+chunk.slice(start,begin)+`
    if(pointLight.color != vec3(0.0) && (pointLight.distance <= 0.0 ||
       distance(pointLight.position,geometryPosition) < pointLight.distance)){
   `+chunk.slice(begin,end+1)+'\n }\n'+chunk.slice(end+1,after)+'\n }\n'+chunk.slice(after);
 }
 const sources=[];
 function refresh(){
  sources.length=0;
  scene.traverse(o=>{
   if(!o.isPointLight||pool.includes(o))return;
   o.layers.set(31);
   sources.push({light:o,position:new T.Vector3(),score:0});
  });
 }
 const pool=Array.from({length:budget},()=>{const light=new T.PointLight('#ffffff',0,1,2);light.name='Nearby village lighting';scene.add(light);return light});
 refresh();
 const visible=o=>{for(let p=o;p;p=p.parent)if(!p.visible)return false;return true};
 const candidates=[];
 let active=0;
 return{sources,pool,refresh,get active(){return active},update(viewer){
  candidates.length=0;for(const s of sources){const l=s.light;if(l.intensity<=0||!visible(l))continue;l.getWorldPosition(s.position);const d=s.position.distanceTo(viewer);if(l.distance&&d>l.distance+12)continue;s.score=l.intensity/(1+d*d);candidates.push(s)}candidates.sort((a,b)=>b.score-a.score);active=Math.min(budget,candidates.length);
  for(let i=0;i<pool.length;i++){const target=pool[i],source=candidates[i];if(!source){target.intensity=0;continue}const l=source.light;target.position.copy(source.position);target.color.copy(l.color);target.intensity=l.intensity;target.distance=l.distance;target.decay=l.decay}
 }};
}
