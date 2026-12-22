import * as T from './vendor/three.module.js';

// Reusable sky curtains and shared uniforms: repeated rings renew the same event.
export function createBellCelebration(parent,windows){
 const duration=24,reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const uniforms={time:{value:0},strength:{value:0}},sky=new T.Group();sky.visible=false;parent.add(sky);
 const warm=new T.Color('#ffeac0');
 const panes=windows.map(({material,x,z},i)=>({material,baseIntensity:material.emissiveIntensity,baseColor:material.color.clone(),delay:(i%6)*.16,phase:x*.03+z*.02}));
 const auroraUniforms={uTime:{value:0},uOpacity:{value:0}};
 const material=new T.ShaderMaterial({
  uniforms:auroraUniforms,transparent:true,depthWrite:false,side:T.DoubleSide,
  blending:T.AdditiveBlending,toneMapped:false,
  vertexShader:`varying vec2 vUv;uniform float uTime;
   void main(){vUv=uv;vec3 p=position;
    p.y+=sin(p.x*.055+uTime*.23)*1.6+sin(p.x*.13-uTime*.17)*.7;
    p.z+=sin(p.x*.04+uTime*.14)*2.4;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`,
  fragmentShader:`varying vec2 vUv;uniform float uTime;uniform float uOpacity;
   float hash(float n){return fract(sin(n*127.1)*43758.5453);}
   float noise(float p){float i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(hash(i),hash(i+1.0),f);}
   void main(){float u=vUv.x,v=vUv.y;
    float drift=sin(u*18.0+uTime*.16)*.45+sin(u*39.0-uTime*.12)*.20;
    float rays=noise(u*380.0+noise(u*27.0+uTime*.08)*7.0);
    float folds=.30+.70*noise(u*23.0+drift*1.8);
    float vertical=smoothstep(0.0,.08,v)*exp(-v*2.1)*pow(1.0-v,1.3);
    float feather=1.0-smoothstep(.48+noise(u*57.0)*.30,.98,v);
    float hem=exp(-pow((v-.09)*21.0,2.0))*.15;
    float ends=smoothstep(0.0,.12,u)*(1.0-smoothstep(.88,1.0,u));
    float brightness=(vertical*(.25+rays*.75)*folds*feather+hem*folds)*ends;
    vec3 color=mix(vec3(.12,.86,.45),vec3(.40,.22,.72),smoothstep(.38,.95,v));
    gl_FragColor=vec4(color*1.6,brightness*uOpacity*.74);}`
 });
 for(let layer=0;layer<2;layer++){
  const positions=[],uv=[],indices=[],columns=160,rows=8;
  for(let j=0;j<=rows;j++)for(let i=0;i<=columns;i++){
   const u=i/columns,v=j/rows,x=(u-.5)*155;
   const z=-62-Math.cos((u-.5)*Math.PI)*18-layer*10+Math.sin(u*12+layer*1.7)*8;
   const bottom=23+Math.sin(u*7+layer)*5+Math.sin(u*16+layer)*1.5+layer*7;
   positions.push(x,bottom+v*(18+Math.sin(u*8+layer)*6),z);uv.push(u,v);
   if(j<rows&&i<columns){const a=j*(columns+1)+i;indices.push(a,a+1,a+columns+2,a,a+columns+2,a+columns+1)}
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices);
  const curtain=new T.Mesh(geo,material);curtain.userData.excludeAO=true;curtain.frustumCulled=false;curtain.renderOrder=1;sky.add(curtain);
 }
 let startedAt=null,age=Infinity,strength=0,carry=0,auroraCarry=0,count=0;
 const ramp=(t,a,b)=>T.MathUtils.smoothstep(t,a,b);
 function trigger(){carry=strength;auroraCarry=auroraUniforms.uOpacity.value;startedAt=performance.now();age=0;count++;document.documentElement.dataset.bellCelebrationCount=String(count)}
 function attachTreeMaterial(material){
  material.onBeforeCompile=shader=>{
   shader.uniforms.uBellTime=uniforms.time;shader.uniforms.uBellCelebration=uniforms.strength;
   shader.vertexShader='varying vec3 vBellPosition;\n'+shader.vertexShader;
   shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvBellPosition=(modelMatrix*vec4(position,1.0)).xyz;');
   shader.fragmentShader='varying vec3 vBellPosition;uniform float uBellTime;uniform float uBellCelebration;\n'+shader.fragmentShader;
   shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float wave=.5+.5*sin(vBellPosition.y*1.8+atan(vBellPosition.z+15.0,vBellPosition.x)*3.0-uBellTime*1.4);
    float spark=.5+.5*sin(vBellPosition.x*5.0+vBellPosition.z*3.0+uBellTime*2.0);
    float shimmer=.75+1.05*pow(wave,4.0)+.9*pow(spark,18.0);
    diffuseColor.rgb*=mix(1.0,shimmer,uBellCelebration);`);
  };
  material.customProgramCacheKey=()=> 'bell-tree-shimmer-v1';material.needsUpdate=true;
 }
 document.documentElement.dataset.bellCelebration='idle';
 return{trigger,attachTreeMaterial,
  get active(){return age<duration},get strength(){return strength},
  update(dt,t){
   age=startedAt===null?Infinity:Math.max(0,(t-startedAt)/1000);
   const active=age<duration;
   if(active){
    const fade=1-ramp(age,14,duration),fresh=ramp(age,0,2.5)*fade;
    strength=T.MathUtils.damp(strength,Math.max(fresh,carry*(1-ramp(age,0,4))),4,dt);
    auroraUniforms.uOpacity.value=Math.max(ramp(age,1.2,4.8)*fade,auroraCarry*(1-ramp(age,0,4)));
   }else{strength=0;auroraUniforms.uOpacity.value=0}
   const time=active&&!reducedMotion?age:0;uniforms.time.value=time;uniforms.strength.value=strength;auroraUniforms.uTime.value=time;sky.visible=auroraUniforms.uOpacity.value>.001;
   for(const p of panes){
    const windowStrength=active?Math.max(strength*ramp(age,p.delay,2+p.delay),carry*(1-ramp(age,0,3))):0;
    p.material.emissiveIntensity=p.baseIntensity+windowStrength*(1.6+(!reducedMotion ? .12*Math.sin(time*.7+p.phase) : 0));
    p.material.color.copy(p.baseColor).lerp(warm,windowStrength*.25);
   }
   document.documentElement.dataset.bellCelebration=active?(age<4.8?'building':age<14?'glowing':'fading'):'idle';
   document.documentElement.dataset.celebrationStrength=strength.toFixed(2);
   document.documentElement.dataset.aurora=sky.visible?'visible':'hidden';
   document.documentElement.dataset.celebrationWindows=String(panes.filter(p=>p.material.emissiveIntensity>p.baseIntensity+.05).length);
  }
 };
}
