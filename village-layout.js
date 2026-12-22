import {windTrail} from './passage-layout.js';
export const cottageLots=[[-12,4],[-4,-12],[5,4]];
export const DISTRICTS=[['Village Center',['North Pole Monument','Grand Christmas Tree','Welcome Lodge','Christmas Post Office','Town Hall & Clock Tower','Holiday Market','Carolers’ Gazebo','Ice Skating Pond']],['Workshop Quarter',['Santa’s Workshop','Toy Assembly Hall','Wooden Toy Studio','Doll & Plush Workshop','Gift Wrapping House','Toy Testing Playground','Santa’s Home & Study','Santa’s Sleigh House']],['Reindeer & Woodland',['Reindeer Stable','Training Paddock','Feed Barn','Reindeer Care Lodge','Christmas Tree Farm','Tree Decorating Barn','Forester’s Cabin','Woodland Wishing Tree']],['Snow & Ice',['Furnished Igloo','Ice Palace','Ice Sculpture Garden','Frozen Waterfall Grotto','Snowman Meadow','Sledding Hill','Aurora Observatory','Polar Expedition Camp']],['Gingerbread Neighborhood',['Gingerbread Bakery','Hot Chocolate Café','Candy Cane Confectionery','Mrs. Claus’s Kitchen','Elf Cottages','Ornament Studio','Candle & Lantern Shop','Music & Bell Shop']]];
export const DISTRICT_CENTERS=[[0,0],[-70,-65],[70,-65],[85,55],[-80,55]];
export function placePosition(gi,i){
 const [cx,cz]=DISTRICT_CENTERS[gi];
 if(gi===0)return [[0,3],[0,-15],[-24,5],[24,5],[0,-41],[-31,-25],[24,-20],[15,36]][i];
 if(gi===1)return [[-95.5,-77],[-34,-113],[-6,-113],[-62,-121],[-34,-145],[-6,-145],[-67.05,-73.55],[-102,-140]][i];
 if(gi===2)return [[44.5,-100],[29,-100],[80,-107],[109,-107],[44.5,-53],[80,-58],[109,-58],[138,-58]][i];
 if(gi===3)return [[46,43],[76,43],[106,43],[136,43],[46,83],[76,83],[106,83],[136,83]][i];
 if(gi===4&&i===3)return[-75.5,-82.25];
 return[cx+(i%4-1.5)*26,cz+Math.floor(i/4)*34-12];
}
export function allPlaces(){return DISTRICTS.flatMap(([,names],gi)=>names.map((name,i)=>{const[x,z]=placePosition(gi,i);return{name,x,z,gi:gi===4&&i===3?1:gi,sourceDistrict:gi,index:i}}))}
const special=new Set(['North Pole Monument','Grand Christmas Tree','Training Paddock','Santa’s Home & Study']);
export function siteFootprints(places){
 const out=[];
 function add(p,x0,x1,z0,z1,extra={}){out.push({owner:p.name,minX:p.x+x0,maxX:p.x+x1,minZ:p.z+z0,maxZ:p.z+z1,...extra})}
 for(const p of places){
  if(special.has(p.name))continue;
  if(p.name==='Santa’s Workshop'){add(p,-7.25,7.25,-6.75,6.75,{assembly:'claus-estate'});add(p,-12.9,-6.8,-5.5,.5,{assembly:'claus-estate'});continue}
  if(p.name==='Mrs. Claus’s Kitchen'){add(p,-7.25,16.8,-7.75,6.75,{assembly:'claus-estate'});add(p,.25,7.75,-10.75,-6.5,{assembly:'claus-estate'});add(p,-13.2,-6.9,1.9,5.3,{assembly:'claus-estate'});add(p,-5.1,-1.9,6.5,8.5,{assembly:'claus-estate'});continue}
  if(p.name==='Christmas Tree Farm'){add(p,-14.3,14.3,-15,18.5,{landscape:true});add(p,3.5,10.6,3.5,10.5);continue}
  if(p.name==='Reindeer Stable'){add(p,-7.25,7.25,-9.4,9.4);add(p,-23.5,-7.7,-9.6,9.6);continue}
  if(p.name==='Furnished Igloo'){add(p,-7.2,7.2,-7.5,6.8);add(p,-2.3,2.3,6.0,10.7);continue}
  if(p.name==='Reindeer Care Lodge'){add(p,-6.95,6.95,-7.1,8.3);continue}
  if(p.name==='Elf Cottages'){add(p,-16,9,-16,9,{landscape:true});for(const [u,v] of cottageLots)add(p,u-2.5,u+2.5,v-2.35,v+2.35);continue}
  if(p.name==='Polar Expedition Camp'){add(p,-9,9,-10,8,{landscape:true});add(p,-3.7,3.7,-1.3,5.3);continue}
  if(p.name==='Aurora Observatory'){add(p,-11,11,-11,11,{landscape:true});add(p,-5,5,-5,5);continue}
  if(p.name==='Sledding Hill'){add(p,-9,9,-11,11,{landscape:true});continue}
  if(p.name==='Snowman Meadow'){add(p,-10.2,10.2,-10.0,10.6,{landscape:true});add(p,-8.25,-2.85,3.25,7.2);continue}
  if(p.name==='Frozen Waterfall Grotto'){add(p,-10.8,10.8,-9.2,10.0,{landscape:true});continue}
  if(p.name==='Ice Sculpture Garden'){add(p,-9.5,9.5,-9.3,10.2,{landscape:true});add(p,-8.25,-3.15,3.17,7.08);continue}
  if(p.name==='Ice Palace'){add(p,-8.55,8.55,-7.65,9.0);continue}
  if(p.name==='Woodland Wishing Tree'){add(p,-8.8,8.8,-9.0,9.6,{landscape:true});continue}
  if(p.name==='Forester’s Cabin'){add(p,-6.95,6.95,-7.85,9.4);continue}
  if(p.name==='Tree Decorating Barn'){add(p,-6.90,6.90,-7.95,9.2);continue}
  if(p.name==='Feed Barn'){add(p,-6.90,6.90,-7.95,9.2);continue}
  if(p.name==='Toy Testing Playground'){add(p,-8.85,8.85,-7.3,8.6,{landscape:true});add(p,2.03,8.27,-6.65,6.15);continue}
  if(p.name==='Gift Wrapping House'){add(p,-6.95,6.95,-7.1,8.3);continue}
  if(p.name==='Doll & Plush Workshop'){add(p,-6.95,6.95,-7.1,8.3);continue}
  if(p.name==='Wooden Toy Studio'){add(p,-6.95,6.95,-7.1,8.3);continue}
  if(p.name==='Toy Assembly Hall'){add(p,-7.5,7.5,-8.6,9.8);continue}
  if(p.name==='Holiday Market'){add(p,-8,8,-6,7.3);continue}
  if(p.name==='Town Hall & Clock Tower'){add(p,-7.1,7.1,-7,8.12);continue}
  if(p.name==='Carolers’ Gazebo'){add(p,-6.2,6.2,-6.2,6.8);continue}
  if(p.name==='Welcome Lodge'){add(p,-7.2,7.2,-6.65,8.48);continue}
  if(p.name==='Music & Bell Shop'){add(p,-6.08,6.08,-6.62,7.0);continue}
  if(p.name==='Candle & Lantern Shop'){add(p,-5.95,5.95,-6.5,6.5);continue}
  if(p.name==='Ornament Studio'){add(p,-6.35,6.35,-6.6,6.6);continue}
  if(p.name==='Santa’s Sleigh House'){add(p,-7.6,7.6,-8.7,8.7);continue}
  if(['Gingerbread Bakery','Hot Chocolate Café','Candy Cane Confectionery'].includes(p.name)){add(p,-6.15,6.15,-5.7,5.7);continue}
  if(p.name==='Christmas Post Office'){add(p,-6.2,6.2,-5.6,5.6);continue}
  if(p.name==='Ice Skating Pond'){add(p,-10.9,10.9,-9.7,12.0,{landscape:true});add(p,4.0,10.2,6.7,11.8);continue}
  const gi=p.sourceDistrict??p.gi,i=p.index??DISTRICTS[gi][1].indexOf(p.name),w=7+(i+gi)%3;
  add(p,-w*.56,w*.56,-4.1,4.1);
 }
 return out;
}
export function distanceBetween(a,b){return Math.hypot(Math.max(0,a.minX-b.maxX,b.minX-a.maxX),Math.max(0,a.minZ-b.maxZ,b.minZ-a.maxZ))}
export function pointInFootprint(x,z,b,margin=0){return x>b.minX-margin&&x<b.maxX+margin&&z>b.minZ-margin&&z<b.maxZ+margin}
// A conservative segment test includes each path's width and shoulder clearance.
export function segmentHitsBox(a,b,box,pad=0){
 let lo=0,hi=1;
 for(const[k,min,max]of [[0,box.minX-pad,box.maxX+pad],[1,box.minZ-pad,box.maxZ+pad]]){
  const d=b[k]-a[k];if(Math.abs(d)<1e-9){if(a[k]<=min||a[k]>=max)return false;continue}
  let u=(min-a[k])/d,v=(max-a[k])/d;if(u>v)[u,v]=[v,u];lo=Math.max(lo,u);hi=Math.min(hi,v);if(lo>=hi)return false;
 }
 return true;
}
export function routePath(start,end,width,boxes){
 const pad=width/2+.30,clear=(a,b)=>!boxes.some(r=>segmentHitsBox(a,b,r,pad));
 if(clear(start,end))return[start,end];
 const step=2,cell=p=>p.map(v=>Math.round(v/step)),s=cell(start),goal=cell(end),key=p=>`${p[0]},${p[1]}`,world=p=>p.map(v=>v*step),goalKey=key(goal);
 const nodes=new Map(),heap=[];
 function push(n){heap.push(n);let i=heap.length-1;while(i){const parent=(i-1)>>1;if(heap[parent].f<=n.f)break;heap[i]=heap[parent];i=parent}heap[i]=n}
 function pop(){const best=heap[0],tail=heap.pop();if(heap.length){let i=0;while(i*2+1<heap.length){let c=i*2+1;if(c+1<heap.length&&heap[c+1].f<heap[c].f)c++;if(heap[c].f>=tail.f)break;heap[i]=heap[c];i=c}heap[i]=tail}return best}
 const heuristic=p=>Math.hypot(p[0]-goal[0],p[1]-goal[1]);
 if(!clear(start,world(s))||!clear(world(goal),end))throw Error(`Path endpoint is obstructed: ${start} → ${end}`);
 const first={p:s,g:0,f:heuristic(s),parent:null};nodes.set(key(s),first);push(first);
 const dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 while(heap.length){const n=pop();if(n.closed)continue;n.closed=true;if(key(n.p)===goalKey){
   const points=[end];for(let q=n;q;q=q.parent)points.push(world(q.p));points.push(start);points.reverse();
   const simple=[points[0]];let i=0;while(i<points.length-1){let j=points.length-1;while(j>i+1&&!clear(points[i],points[j]))j--;simple.push(points[j]);i=j}return simple;
  }
  for(const[dX,dZ]of dirs){const p=[n.p[0]+dX,n.p[1]+dZ];if(Math.abs(p[0]*step)>174||p[1]*step< -160||p[1]*step>160)continue;if(!clear(world(n.p),world(p)))continue;const k=key(p),g=n.g+Math.hypot(dX,dZ),old=nodes.get(k);if(old&&old.g<=g)continue;const next={p,g,f:g+heuristic(p),parent:n};nodes.set(k,next);push(next)}
 }
 throw Error(`No clear village path: ${start} → ${end}`);
}
export function planVillagePaths(places){
 const footprints=siteFootprints(places),routes=[];
 function connect(a,b,width=2.8,owner=null,entrance=false){const boxes=entrance?footprints.filter(r=>r.owner!==owner):footprints;const points=entrance?[a,b]:routePath(a,b,width,boxes);routes.push({points,width,owner,entrance})}
 const square=[0,16],hubs=DISTRICT_CENTERS.map(([x,z],gi)=>gi?[x,z+8]:square);
 for(let i=1;i<hubs.length;i++)connect(square,hubs[i],4.8);
 function entrance(p,door,approach,width=2.0){const a=[p.x+approach[0],p.z+approach[1]],d=[p.x+door[0],p.z+door[1]];connect(hubs[p.gi],a,2.8);connect(a,d,width,p.name,true);return a}
 function side(p,door,approach,front){const a=[p.x+approach[0],p.z+approach[1]],d=[p.x+door[0],p.z+door[1]];connect(front,a,2.2);connect(a,d,1.8,p.name,true)}
 for(const p of places){
  if(special.has(p.name))continue;
  if(p.name==='Santa’s Workshop'){connect(hubs[1],[p.x+Math.sin(Math.PI*.7)*.85,p.z+21.75],3.0);continue}
  if(p.name==='Mrs. Claus’s Kitchen'){entrance(p,[-3.5,6.62],[-3.5,12]);continue}
  if(p.name==='Christmas Tree Farm'){connect(hubs[p.gi],[p.x,p.z+21.2],3.0);continue}
  if(p.name==='Furnished Igloo'){entrance(p,[0,10.9],[0,14],2.4);continue}
  if(p.name==='Reindeer Stable'){const a=entrance(p,[0,10.1],[0,18],3.4);side(p,[-15.5,9.9],[-15.5,13],a);continue}
  if(p.name==='Santa’s Sleigh House'){const a=entrance(p,[0,8.85],[0,13],4.4);side(p,[7.7,-4.75],[10.5,-4.75],a);continue}
  if(['Gingerbread Bakery','Hot Chocolate Café','Candy Cane Confectionery','Christmas Post Office'].includes(p.name)){
   const a=entrance(p,[-2.4,5.75],[-2.4,9.2]);side(p,[6.25,-2.75],[9.5,-2.75],a);continue;
  }
  if(p.name==='Reindeer Care Lodge'){const a=entrance(p,[-3.8,8.3],[-3.8,12],2.2);side(p,[6.95,-3.8],[10,-3.8],a);continue}
  if(p.name==='Elf Cottages'){entrance(p,[0,9],[0,14],2.4);continue}
  if(p.name==='Polar Expedition Camp'){entrance(p,[0,5.3],[0,14],3);continue}
  if(p.name==='Aurora Observatory'){entrance(p,[0,11],[0,14.5],3);continue}
  if(p.name==='Sledding Hill'){entrance(p,[0,11],[0,14.5],3);continue}
  if(p.name==='Snowman Meadow'){const a=entrance(p,[0,10.3],[0,14.5],3);side(p,[10,3.1],[13.7,3.1],a);continue}
  if(p.name==='Frozen Waterfall Grotto'){const a=entrance(p,[-5,2.5],[-5,14],2.4);side(p,[8.0,-3.2],[13.6,-3.2],a);continue}
  if(p.name==='Ice Sculpture Garden'){const a=entrance(p,[0,9.4],[0,14],3.0);side(p,[9.45,3],[12.7,3],a);continue}
  if(p.name==='Ice Palace'){const a=entrance(p,[0,7.6],[0,13],3.0);side(p,[6.5,-3.6],[12.0,-3.6],a);continue}
  if(p.name==='Woodland Wishing Tree'){const a=entrance(p,[0,8.6],[0,13],3.0);side(p,[-8.4,2.6],[-12.2,2.6],a);continue}
  if(p.name==='Forester’s Cabin'){const a=entrance(p,[-3.8,8.3],[-3.8,12],2.2);side(p,[6.95,-3.8],[10,-3.8],a);continue}
  if(p.name==='Tree Decorating Barn'){const a=entrance(p,[0,9.2],[0,13],3.0);side(p,[6.95,-3.8],[10,-3.8],a);continue}
  if(p.name==='Feed Barn'){const a=entrance(p,[0,9.2],[0,13],3.0);side(p,[6.95,-3.8],[10,-3.8],a);continue}
  if(p.name==='Toy Testing Playground'){const a=entrance(p,[0,8.6],[0,12],3.0);side(p,[-8.75,4.9],[-12,4.9],a);continue}
  if(p.name==='Gift Wrapping House'){const a=entrance(p,[-3.8,8.3],[-3.8,12],2.4);side(p,[6.95,-3.8],[10,-3.8],a);continue}
  if(p.name==='Doll & Plush Workshop'){const a=entrance(p,[-3.8,8.3],[-3.8,12],2.4);side(p,[6.95,-3.8],[10,-3.8],a);continue}
  if(p.name==='Wooden Toy Studio'){const a=entrance(p,[-3.8,8.3],[-3.8,12],2.4);side(p,[6.95,-3.8],[10,-3.8],a);continue}
  if(p.name==='Toy Assembly Hall'){const a=entrance(p,[-3.8,9.8],[-3.8,13.5],2.5);side(p,[7.6,-4.5],[11,-4.5],a);continue}
  if(p.name==='Holiday Market'){const a=entrance(p,[0,7.3],[0,11.5],3.0);side(p,[-8.3,5],[-11,5],a);continue}
  if(p.name==='Town Hall & Clock Tower'){const a=entrance(p,[0,8.12],[0,12]);side(p,[7.2,-3.9],[10,-3.9],a);continue}
  if(p.name==='Carolers’ Gazebo'){const a=entrance(p,[0,6.8],[0,10]);side(p,[-6.3,0],[-9,0],a);continue}
  if(p.name==='Welcome Lodge'){const a=entrance(p,[-3.2,8.48],[-3.2,12]);side(p,[7.3,-3.6],[10,-3.6],a);continue}
  if(p.name==='Music & Bell Shop'){const a=entrance(p,[-3.3,6.65],[-3.3,10]);side(p,[6.15,-3.9],[9.5,-3.9],a);continue}
  if(p.name==='Candle & Lantern Shop'){const a=entrance(p,[-3.1,6.4],[-3.1,10]);side(p,[5.95,-3.9],[9,-3.9],a);continue}
  if(p.name==='Ornament Studio'){const a=entrance(p,[-3.35,6.65],[-3.35,10]);side(p,[6.45,-3.8],[9.5,-3.8],a);continue}
  if(p.name==='Ice Skating Pond'){const a=entrance(p,[0,9.5],[0,14],3.0);side(p,[-7.7,-1],[-12.4,-1],a);continue}
  entrance(p,[0,3.65],[0,8]);
 }
 windTrail(routes);
 return{footprints,routes};
}

// Completed buildings provide their own entrance lanterns. Keep old district posts outside their walls.
export function publicLampPositions(footprints){return DISTRICT_CENTERS.slice(1).flatMap(([x,z])=>[-1,1].map(side=>[x+side*10,z+14])).filter(([x,z])=>!footprints.some(b=>pointInFootprint(x,z,b,.75)))}
