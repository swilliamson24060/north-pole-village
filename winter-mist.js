import {scenicBackdrops} from './scenic-backdrops.js';
import * as T from './vendor/three.module.js';

// Radial distance keeps the mist still as the player turns. Both the dome
// and the fogged pixels meet the same twilight gradient at the horizon.
const horizon=`
vec3 winterHorizon(vec3 ray) {
 float h=clamp(ray.y,0.,1.);
 vec3 night=mix(vec3(.00243,.00857,.02732),vec3(.09759,.15293,.23840),1.-pow(h,.4));
 vec3 veil=vec3(.222,.307,.397);
 vec3 sky=mix(night,veil,1.-smoothstep(.0,.175,abs(ray.y)));
 if(abs(ray.y)<.16){
  float a=atan(ray.z,ray.x);
  float crest=.075+.023*sin(6.*a)+.015*sin(15.*a)+.005*sin(41.*a);
  float ridge=.039+.012*sin(9.*a)+.006*sin(32.*a)+.004*sin(173.*a);
  float mask=smoothstep(-.01,.06,ray.y);
  sky*=1.-mask*(.13*(1.-smoothstep(crest-.003,crest+.003,ray.y))+
                  .23*(1.-smoothstep(ridge-.003,ridge+.003,ray.y)));
 }
 return sky;
}`;
function installMist(){
 const c=T.ShaderChunk;
 if(c.fog_vertex.includes('winterView'))return;
 const varying='\n#if defined(USE_FOG) && !defined(FOG_EXP2)\nvarying vec3 winterView;\n#endif\n';
 c.fog_pars_vertex+=varying;
 c.fog_pars_fragment+=varying+horizon+'\n';
 c.fog_vertex+='\n#if defined(USE_FOG) && !defined(FOG_EXP2)\nwinterView=mvPosition.xyz;\n#endif\n';
 // Preserve the existing exponential twilight haze everywhere. Linear fog
 // uniforms carry the additional bank's near and far radii without recompiling.
 c.fog_fragment=`
 #ifdef USE_FOG
  #ifdef FOG_EXP2
   float density=fogDensity;
  #else
   float density=.0043;
  #endif
  float fogFactor=1.-exp(-density*density*vFogDepth*vFogDepth);
  gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogFactor);
  #ifndef FOG_EXP2
   if(fogFar>0.){
    float d=length(winterView);
    float amount=smoothstep(fogNear,fogFar,d);
    vec3 ray=(winterView/max(d,.001))*mat3(viewMatrix);
    gl_FragColor.rgb=mix(gl_FragColor.rgb,winterHorizon(ray),amount);
   }
  #endif
 #endif`;
}

const smooth=T.MathUtils.smoothstep;
export function mistRange(p,meadow){
 const distance=Math.hypot(p.x-meadow.x,p.z-meadow.z);
 const blend=1-smooth(distance,26,53);
 if(!blend)return 0;
 // Expand the fully concealed boundary before leaving the valley.
 return 75+850*(1-blend)**3;
}

export function winterMist(scene,meadow,places,ao,renderer,districtRange=0,atlas){
 installMist();
 const fog=scene.fog=new T.Fog(scene.fog.color,0,0);
 const dome=scene.children.find(o=>o.userData.sky);
 const strength={value:0};
 if(dome){
  const m=dome.material;
  m.uniforms.bank=strength;
  m.fragmentShader=horizon+'\nuniform float bank;\n'+m.fragmentShader.replace(
   'mix(bottom,top,pow(h,.4))','mix(mix(bottom,top,pow(h,.4)),winterHorizon(normalize(v-cameraPosition)),bank)');
 }
 // Fade contact shadows on the same radial curve as their surfaces.
 const range=new T.Vector2();
 const shadows=ao.ssaoMaterial;
 shadows.uniforms.bankRange={value:range};
 shadows.fragmentShader='uniform vec2 bankRange;\n'+shadows.fragmentShader.replace(
  'occlusion = clamp(', 'if(bankRange.y>0.)occlusion*=1.-smoothstep(bankRange.x,bankRange.y,length(viewPosition));\n occlusion = clamp(');
 const skyline=scenicBackdrops(scene,places,atlas);
 return camera=>{
  const p=camera.position,far=districtRange||mistRange(p,meadow);
  const blend=districtRange?1:1-smooth(Math.hypot(p.x-meadow.x,p.z-meadow.z),26,53);
  fog.near=far?38+(far-75)*.35:0;
  range.set(fog.near,far);
  fog.far=far;
  strength.value=1-smooth(far||925,200,480);
  camera.mistLimit=far?far+2:0;
  skyline(p,far,blend);
 };
}
