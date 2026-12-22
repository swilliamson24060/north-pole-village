import * as T from './vendor/three.module.js';

// A quiet reflection of the mail room gives small polished fittings readable highlights.
// Kept local to these instruments so the rest of the village retains its lighting.
let shared;
function makeFinish(){
 const faces=[];
 for(let side=0;side<6;side++){
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
  const gradient=g.createLinearGradient(0,0,0,256);gradient.addColorStop(0,'#9da8a2');gradient.addColorStop(.42,'#535d50');gradient.addColorStop(.70,'#303d35');gradient.addColorStop(1,'#574333');g.fillStyle=gradient;g.fillRect(0,0,256,256);
  if(side===2){g.fillStyle='#b9b8a0';g.fillRect(0,0,256,256);g.fillStyle='#585047';g.fillRect(0,58,256,13);g.fillRect(0,188,256,11)}
  else if(side===3){g.fillStyle='#48372c';g.fillRect(0,0,256,256);g.fillStyle='#6d5540';for(let i=0;i<256;i+=36)g.fillRect(0,i,256,3)}
  else {
   g.fillStyle=side%2?'#ddded0':'#f2dcb0';g.fillRect(36,39,52,131);g.fillRect(111,43,27,125);
   g.fillStyle='#626a5a';g.fillRect(59,39,4,131);g.fillRect(36,102,52,4);
   g.fillStyle='#182a23';g.fillRect(167,28,63,170);g.fillStyle='#bdb096';for(let j=0;j<4;j++)g.fillRect(170,47+j*39,57,3);
  }
  faces.push(c);
 }
 const reflection=new T.CubeTexture(faces);reflection.colorSpace=T.SRGBColorSpace;reflection.needsUpdate=true;
 const loader=new T.TextureLoader(),base='./models/post-office/instrument-brass-';
 const color=loader.load(base+'color.jpg'),roughness=loader.load(base+'roughness.png'),normal=loader.load(base+'normal.png');color.colorSpace=T.SRGBColorSpace;
 for(const texture of [color,roughness,normal]){texture.anisotropy=8;texture.wrapS=texture.wrapT=T.RepeatWrapping}
 const brass=new T.MeshStandardMaterial({map:color,roughnessMap:roughness,normalMap:normal,normalScale:new T.Vector2(.25,.25),metalness:.87,roughness:1,envMap:reflection,envMapIntensity:.80});
 return {brass,apply(material){
  if(!material.name.startsWith('Postal instrument '))return;
  material.envMap=reflection;material.envMapIntensity=material.name.includes('enamel')?.35:.80;
  if(material.name.includes('hand polished')){material.roughness=1;material.normalScale?.set(.25,.25)}
  material.needsUpdate=true;
 }};
}

// Each workshop keeps independent material controls, but the six reflection
// faces and the three immutable brass maps only need one GPU allocation.
export function createPostalMetalFinish(){
 shared??=makeFinish();
 return {brass:shared.brass.clone(),apply:shared.apply};
}
