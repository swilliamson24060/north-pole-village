import * as T from './vendor/three.module.js';

export function dressBooth(c,g,s){
 const {M,mesh,box,beam}=c,half=s.w/2;
 const timber=s.roof==='gable';
 // Fit the back boards to the underside of the slope.
 for(let i=0;i<28;i++){
  const x=s.w*((i+.5)/28-.5),u=Math.abs(x)/(half+.2);
  const h=(timber?4.015-.75*u:3.747-.34*u*u)-2.98;
  box(s.w/28-.004,h,.105,i%4===1?M.walnut:M.oak,x,2.98+h/2,-1.25,g);
 }
 const width=s.w-.8;
 box(width+.09,.48,.086,M.walnut,0,2.82,1.555,g);
 for(const side of [-1,1]){
  const x=side*width*.41;
  const top=timber?4.06-.75*Math.abs(x)/(half+.2):3.75-.34*(x/(half+.2))**2;
  beam([x,3.045,1.535],[x,top,1.515],.018,.018,M.gold,g);
  for(const y of [2.65,2.99])mesh(new T.SphereGeometry(.019,8,6),M.gold,side*(width/2-.048),y,1.6,g);
 }
 // The painted crest hangs from the ridge between the two sign chains.
 if(timber){
  beam([0,4.03,1.49],[0,3.67,1.49],.013,.013,M.gold,g);
  const star=new T.Shape();
  for(let j=0;j<16;j++){
   const a=j*Math.PI/8,r=j%2?.092:j%4?.185:.256;
   star[j?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r);
  }
  star.closePath();mesh(new T.ExtrudeGeometry(star,{depth:.024,bevelSize:.005,bevelThickness:.004,bevelSegments:1}),M.gold,0,3.425,1.48,g);
  mesh(new T.SphereGeometry(.051,12,8),M.cream,0,3.425,1.512,g);
 }
}

export function marketDisplays(c,wood,wool,giving,crate){
 const {M,mesh,box,lathe}=c;
 const citrus=new T.MeshStandardMaterial({color:'#ef781c',roughness:.68});
 // Four by three base with a second layer resting in the gaps.
 for(let tier=0;tier<2;tier++)for(let row=0;row<3-tier;row++)for(let j=0;j<4-tier;j++){
  const x=(j-1.5+tier*.5)*.20,z=(row-1+tier*.5)*.20,y=.152+tier*.14;
  mesh(new T.SphereGeometry(.1,16,12),citrus,x,y,z,crate).scale.y=.974;
  if(tier){
   const leaf=mesh(new T.SphereGeometry(.02,8,6),M.pine,x+.017,y+.097,z,crate);
   leaf.scale.set(2,.24,.73);leaf.rotation.y=(j-row)*1.6;
  }
 }
 // Keep every piece within the clear inner radius of the moving wagons.
 mesh(new T.CylinderGeometry(.383,.396,.017,48),M.snow,-.5,1.296,.5,wood);
 for(const [x,z,h] of [[-.65,.47,.16],[-.43,.39,.215],[-.37,.61,.122]]){
  box(.145,h,.121,M.velvet,x,1.3045+h/2,z,wood);
  const gable=new T.Shape();gable.moveTo(-.072,0);gable.lineTo(.072,0);gable.lineTo(0,.052);gable.closePath();
  mesh(new T.ExtrudeGeometry(gable,{depth:.12,bevelEnabled:false}),M.velvet,x,1.3045+h,z-.06,wood);
  for(const side of [-1,1]){
   const roof=box(.118,.024,.157,M.snow,x+side*.044,1.3045+h+.023,z,wood);
   roof.rotation.z=-side*.62;
   box(.026,.04,.008,M.wax,x+side*.043,1.3045+h*.54,z+.063,wood);
  }
  box(.029,.065,.009,M.walnut,x,1.337,z+.063,wood);
  box(.025,.068,.03,M.oak,x+.047,1.3045+h+.054,z-.027,wood);
 }
 for(const [x,z,h] of [[-.53,.68,.209],[-.75,.62,.16],[-.235,.42,.25],[-.575,.27,.26]]){
  for(let i=0;i<3;i++){
   const y=1.305+h*(.27+.23*i),r=.068-.014*i;
   mesh(new T.ConeGeometry(r,h*.54,12),M.pine,x,y,z,wood);
   mesh(new T.ConeGeometry(r*.75,h*.43,12),M.snow,x,y+h*.078,z,wood);
  }
 }
 // Hand-wound balls and paired knitting needles at the end of the wool counter.
 lathe([[0,0],[.20,0],[.275,.11],[.28,.15],[.261,.15],[.248,.115],[.184,.023],[0,.023]],M.oak,1.4,1.235,.56,wool);
 for(const [x,y,z,i] of [[1.29,1.367,.48,0],[1.51,1.367,.48,1],[1.4,1.367,.67,2],[1.4,1.544,.55,1]]){
  mesh(new T.SphereGeometry(.11,20,14),c.wool[i],x,y,z,wool);
  for(let j=-2;j<=2;j++){
   const strand=mesh(new T.TorusGeometry(.11,.004,5,28),c.wool[i],x,y,z,wool);
   strand.rotation.set(.75+i,.6+j*.12,.4);
  }
 }
 for(const side of [-1,1]){
  c.beam([1.4,1.49,.53],[1.4+side*.16,1.93,.49],.012,.012,M.oak,wool);
  mesh(new T.SphereGeometry(.018,10,8),M.gold,1.4+side*.16,1.93,.49,wool);
 }
 // Ribbon spools beside the hamper.
 for(const side of [-1,1])for(let i=0;i<3;i++){
  const x=side*(1.04+i*.254),h=.17+.055*((i+(side+1))%3);
  lathe([[0,0],[.113,0],[.113,.018],[.07,.018],[.07,h],[.113,h],[.113,h+.018],[0,h+.018]],M.oak,x,1.235,.53,giving);
  mesh(new T.CylinderGeometry(.102,.102,h-.018,24),[M.velvet,M.pine,M.cream][i],x,1.235+(h+.018)/2,.53,giving);
  const fabric=[M.velvet,M.pine,M.cream][i];
  const tab=new T.Shape();
  tab.moveTo(-.078,0);tab.lineTo(.078,0);tab.lineTo(.078,-.30);
  tab.lineTo(0,-.245);tab.lineTo(-.078,-.30);tab.closePath();
  mesh(new T.ExtrudeGeometry(tab,{depth:.005,bevelEnabled:false}),fabric,x,1.235,.68,giving).rotation.x=-Math.PI/2;
  for(const edge of [-1,1])box(.004,.002,.284,M.gold,x+edge*.065,1.241,.822,giving);
  mesh(new T.SphereGeometry(.014,10,8),M.gold,x,1.24,.711,giving);
  for(const y of [1.266,1.235+h-.013])mesh(new T.TorusGeometry(.102,.003,5,32),M.gold,x,y,.53,giving).rotation.x=Math.PI/2;
 }
}
