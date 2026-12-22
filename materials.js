import * as T from './vendor/three.module.js';
const loader=new T.TextureLoader();
const surfaces=new Map();
export function pbr(name,color='#ffffff',tile=3){// Share immutable GPU maps, retaining individual material tints and UVs.
 let maps=surfaces.get(name);
 if(!maps){
 maps={};for(const [key,file]of [['map','Diffuse'],['normalMap','nor_gl'],['roughnessMap','Rough']]){
 // Reuse the identical snow normal map already shipped with the igloo.
 const url=name==='snow'&&key==='normalMap'?'./models/shared-textures/9495ec680616b8340e2cbecbd151bff84c690cfad4209e90cc98d2d0ba81f810.jpg':`./materials/${name}-${file}.jpg`;
 const t=loader.load(url);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(key==='map')t.colorSpace=T.SRGBColorSpace;maps[key]=t}
 surfaces.set(name,maps);
 }
 const mat=new T.MeshStandardMaterial({color,...maps,roughness:1,normalScale:new T.Vector2(.65,.65)});mat.userData.tile=tile;return mat}
export const agedWood=pbr('wood','#b99c7c',3),fieldstone=pbr('stone','#c4b6a5',2.6),snowMaterial=pbr('snow','#e3eff7',5);
export function worldUV(geometry,tile=3){const p=geometry.attributes.position,n=geometry.attributes.normal,u=geometry.attributes.uv;if(!u||!n)return geometry;for(let i=0;i<p.count;i++){const a=Math.abs(n.getX(i)),b=Math.abs(n.getY(i)),c=Math.abs(n.getZ(i));if(a>b&&a>c)u.setXY(i,p.getZ(i)/tile,p.getY(i)/tile);else if(b>c)u.setXY(i,p.getX(i)/tile,p.getZ(i)/tile);else u.setXY(i,p.getX(i)/tile,p.getY(i)/tile)}return geometry}
