import * as T from './vendor/three.module.js';

export const chimney={x:-6.15,z:-2.8,halfX:.725,halfZ:.75};
export function roofHeight(x){const a=Math.abs(x)/8;return 10.5-5.2*a+.72*a*a}
function snowSurface(x,z){return roofHeight(x)+.2+Math.sin(z*1.7+x*.8)*.035+Math.pow(Math.abs(x)/8,5)*.05*Math.sin(z*4)}
export const chimneyOpening={left:chimney.x-.84,right:chimney.x+.84,back:chimney.z-.86,front:chimney.z+.86};

// Both roof skins use identical cells and a deliberately cut opening around the flue.
export function roofGeometry(offset=0,width=8,depth=15){
 const h=chimneyOpening,xs=[h.left,h.right],zs=[h.back,h.front];for(let i=0;i<=48;i++)xs.push(-width+i/48*width*2);for(let i=0;i<=32;i++)zs.push(-depth/2+i/32*depth);
 xs.sort((a,b)=>a-b);zs.sort((a,b)=>a-b);const v=[],uv=[];
 const vertex=(x,z)=>{v.push(x,snowSurface(x,z)+offset,z);uv.push((x+width)/(width*2),(z+depth/2)/depth)};
 for(let i=0;i<xs.length-1;i++)for(let j=0;j<zs.length-1;j++){const a=xs[i],b=xs[i+1],c=zs[j],d=zs[j+1],mx=(a+b)/2,mz=(c+d)/2;if(mx>h.left&&mx<h.right&&mz>h.back&&mz<h.front)continue;vertex(a,c);vertex(a,d);vertex(b,c);vertex(b,c);vertex(a,d);vertex(b,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g;
}
export function gableGeometry(halfWidth=7,base=5.62){const shape=new T.Shape();shape.moveTo(-halfWidth,base);shape.lineTo(halfWidth,base);for(let i=64;i>=0;i--){const x=-halfWidth+i/64*halfWidth*2;shape.lineTo(x,roofHeight(x)-.08)}shape.closePath();return new T.ShapeGeometry(shape)}

export function addChimneyJunction(root){const outer={left:chimney.x-1.05,right:chimney.x+1.05,back:chimney.z-1.06,front:chimney.z+1.06},inner={left:chimney.x-.735,right:chimney.x+.735,back:chimney.z-.76,front:chimney.z+.76};
 function ring(material,offset,name){const v=[];const quad=(a,b,c,d)=>{for(const p of[a,c,b,b,c,d])v.push(p[0],snowSurface(p[0],p[1])+offset,p[1])};quad([outer.left,outer.back],[inner.left,outer.back],[outer.left,outer.front],[inner.left,outer.front]);quad([inner.right,outer.back],[outer.right,outer.back],[inner.right,outer.front],[outer.right,outer.front]);quad([inner.left,outer.back],[inner.right,outer.back],[inner.left,inner.back],[inner.right,inner.back]);quad([inner.left,inner.front],[inner.right,inner.front],[inner.left,outer.front],[inner.right,outer.front]);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const mesh=new T.Mesh(g,material);mesh.name=name;mesh.castShadow=mesh.receiveShadow=true;root.add(mesh)}
 ring(new T.MeshStandardMaterial({color:'#515b57',metalness:.65,roughness:.68,side:T.DoubleSide}),.10,'Roof lead flashing around chimney');
 ring(new T.MeshStandardMaterial({color:'#454b42',metalness:.35,roughness:.8,side:T.DoubleSide}),-.325,'Interior flue collar');
}
