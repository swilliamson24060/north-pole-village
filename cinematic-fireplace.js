import {surfaceTexture} from './surface-source.js';
import * as T from './vendor/three.module.js';
import {GLTFLoader} from './vendor/addons/loaders/GLTFLoader.js';
import {mergeGeometries} from './vendor/addons/utils/BufferGeometryUtils.js';
import {FireShader} from './vendor/fire-shader.js';

function batchAsset(model){model.updateMatrixWorld(true);const groups=new Map(),old=[];model.traverse(o=>{if(!o.isMesh||Array.isArray(o.material)||o.material.transparent)return;const m=o.material;if(!groups.has(m.uuid))groups.set(m.uuid,{material:m,geometries:[]});let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);for(const key of Object.keys(g.attributes))if(!['position','normal','uv','uv1'].includes(key))g.deleteAttribute(key);if(!g.attributes.uv)g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2));if(!g.attributes.uv1)g.setAttribute('uv1',g.attributes.uv.clone());groups.get(m.uuid).geometries.push(g);old.push(o)});for(const o of old)o.removeFromParent();for(const {material,geometries}of groups.values()){const geo=mergeGeometries(geometries,false);if(geo){const mesh=new T.Mesh(geo,material);mesh.castShadow=true;mesh.receiveShadow=true;model.add(mesh)}geometries.forEach(g=>g.dispose())}}

// A true 3D flame volume is ray-marched through the log basket, rather than flat flame cards.
function volumetricFire(group){
 const profile=surfaceTexture('./models/fireplace/fire-profile.png');profile.magFilter=profile.minFilter=T.LinearFilter;const flames=[];
 for(let i=0;i<3;i++){const uniforms=T.UniformsUtils.clone(FireShader.uniforms);uniforms.fireTex.value=profile;uniforms.color.value=new T.Color('#ffe1a2');uniforms.invModelMatrix.value=new T.Matrix4();uniforms.scale.value=new T.Vector3(.8,1.25,.65);uniforms.seed.value=i*7.83;uniforms.noiseScale.value=new T.Vector4(1.1,2.5,1.1,.6);uniforms.magnitude.value=.82;
 const fragment=FireShader.fragmentShader.replace('col.a = col.r;','col.rgb *= vec3(0.55, 0.24, 0.055); col.a = clamp(col.r * 0.85, 0.0, 0.9);');const material=new T.ShaderMaterial({defines:{...FireShader.defines,ITERATIONS:'28'},uniforms,vertexShader:FireShader.vertexShader,fragmentShader:fragment,transparent:true,depthWrite:false,depthTest:true,toneMapped:false});const flame=new T.Mesh(new T.BoxGeometry(1,1,1),material);flame.position.set((i-1)*.52,1.1,.12);flame.scale.set(.92,1.62,.66);flame.userData.excludeAO=true;flame.renderOrder=2;group.add(flame);flames.push(flame)}
 const light=new T.PointLight('#ffa957',11,8,2);light.position.set(0,1.05,1.02);group.add(light);
 return {update(t){flames.forEach((f,i)=>{f.updateWorldMatrix(true,false);f.material.uniforms.time.value=t*.0008;f.material.uniforms.invModelMatrix.value.copy(f.matrixWorld).invert();f.material.uniforms.scale.value.copy(f.scale)});light.intensity=10+Math.sin(t*.008)*1.2+Math.sin(t*.019)*.7}};
}

export function createCinematicFireplace(root){const group=new T.Group();group.position.set(-6.15,0,-2.8);group.rotation.y=Math.PI/2;root.add(group);const fire=volumetricFire(group);let loaded=false;const modelReady=new GLTFLoader().loadAsync('./models/fireplace/fireplace.glb').then(gltf=>{const model=gltf.scene;model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;for(const m of(Array.isArray(o.material)?o.material:[o.material])){if(m.map)m.map.anisotropy=8;if(m.normalMap)m.normalMap.anisotropy=8}}});batchAsset(model);group.add(model);loaded=true;document.documentElement.dataset.fireplace='ready';return model}).catch(error=>{document.documentElement.dataset.fireplace='failed';console.error('The detailed fireplace could not load.',error);return null});
 // Curved foliage cards use a photographic alpha texture, supported by the needle geometry in the model.
 const texture=surfaceTexture('./models/fireplace/fir-spray.png');texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8;const foliage=new T.MeshStandardMaterial({map:texture,color:'#a9b89a',alphaTest:.55,side:T.DoubleSide,roughness:.9});
 for(let i=0;i<24;i++){const geo=new T.PlaneGeometry(.43,.31,6,3),p=geo.attributes.position;for(let j=0;j<p.count;j++)p.setZ(j,.035*Math.sin((p.getX(j)/.43+.5)*Math.PI));geo.computeVertexNormals();const leaf=new T.Mesh(geo,foliage);leaf.position.set(-1.85+i/23*3.7,3.37-.2*Math.sin(i/23*Math.PI*2)**2,.68);leaf.userData.excludeAO=true;leaf.rotation.z=Math.sin(i*2)*.35;leaf.rotation.x=Math.sin(i*1.7)*.5;group.add(leaf)}
 return {group,ready:modelReady,get loaded(){return loaded},update(t,camera){if(camera)fire.update(t,camera)}};
}
