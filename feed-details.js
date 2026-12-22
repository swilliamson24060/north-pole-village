import * as T from './vendor/three.module.js';

export function drawLedger(q,teams,marks=[],active,step){
 const paper=q.createLinearGradient?.(0,0,1024,768);
 if(paper){
  paper.addColorStop(0,'#d4b882');paper.addColorStop(.45,'#f9edce');paper.addColorStop(1,'#e1c79a');
 }
 q.fillStyle=paper||'#ead7a8';q.fillRect(0,0,1024,768);
 q.strokeStyle='#884331';q.lineWidth=4;q.strokeRect(22,22,980,724);q.lineWidth=1;q.strokeRect(31,31,962,706);
 q.fillStyle='#25483e';q.textAlign='center';q.font='bold 58px Georgia';q.fillText('The Keeper’s Ledger',512,109);
 q.font='bold 25px Georgia';q.fillText('PINE  &  PROVENDER     ✦     WINTER FEED',512,157);
 for(const [i,[id,name]] of Object.entries(teams).entries()){
  const y=196+i*110,done=marks.includes(id),working=id===active&&step>0&&step<3;
  q.fillStyle=i%2?'#76512b0b':'#76512b17';q.fillRect(62,y,900,108);
  q.fillStyle='#804134';q.font='italic 34px Georgia';q.textAlign='center';q.fillText('0'+(i+1),121,y+66);
  q.fillStyle='#283e35';q.font='bold 41px Georgia';q.textAlign='left';q.fillText(name,188,y+68,460);
  q.fillStyle=working?'#81412f':done?'#305747':'#d5c29c';q.fillRect(669,y+21,264,66);
  q.fillStyle=working||done?'#fff2cb':'#504432';q.font='bold 28px Georgia';q.textAlign='center';
  q.fillText(working?(step===1?'Measured':'Mixed'):done?'✓ Prepared':'Awaiting pail',801,y+64);
 }
 q.font='italic 34px Georgia';q.fillStyle='#78362a';
 q.fillText(marks.length===4?'All eight ready for Christmas Eve!':marks.length+' of 4 pairs supplied',512,704);
}
export function dressBench(c,green,basket,hay){
 const {M,mesh,box,lathe,tube,staticRoot}=c;
 // Sturdy aprons behind the two signs and recessed drawers on runners.
 for(const [x,w,z,n] of [[-.9,4.46,1.24,4],[3.5,1.62,.915,2]]){
  box(w,.65,.16,green,x,.765,z-.088);
  box(w+.04,.052,.19,M.walnut,x,1.063,z-.087);
  box(w+.04,.055,.19,M.oak,x,.444,z-.087);
  const width=(w-.12)/n;
  for(let i=0;i<n;i++){
   const dx=x+width*(i-(n-1)/2);
   box(width-.026,.166,.04,M.oak,dx,.565,z+.005);
   box(.16,.076,.018,M.walnut,dx,.565,z+.028);
   tube([[dx-.058,.565,z+.032],[dx-.049,.565,z+.066],[dx+.049,.565,z+.066],[dx+.058,.565,z+.032]],.009,M.gold);
  }
 }
 // Broad, shallow mound with loose cut hay in the wicker basket.
 mesh(new T.SphereGeometry(1,24,10),hay,0,.187,0,basket).scale.set(.241,.084,.241);
 const stem=new T.BoxGeometry(1,1,1);
 const grasses=[0xc79d55,0x968b44,0xe0c783].map(color=>new T.MeshStandardMaterial({color,roughness:1}));
 for(let i=0;i<180;i++){
  const a=i*2.39996,r=.21*Math.sqrt(i/180);
  const blade=mesh(stem,grasses[i%3],Math.cos(a)*r,.186+.084*Math.sqrt(1-(r/.241)**2),Math.sin(a)*r,basket);
  blade.scale.set(.054+.032*Math.sin(i*17),.005,.009);blade.rotation.set(.1,a*5,.24*Math.sin(i));
 }
 // A keeper's stamping block, pad, punched tags and a spool of red cord.
 const desk=new T.Group();staticRoot.add(desk);desk.position.set(.69,1.23,.87);desk.rotation.y=-.10;
 box(.86,.032,.40,M.walnut,0,.016,0,desk);
 for(let i=0;i<6;i++){
  const tag=new T.Group();desk.add(tag);tag.position.set(-.246,.035+i*.004,.008);tag.rotation.y=.08*Math.sin(i);
  box(.28,.004,.168,M.cream,0,0,0,tag);
  if(i===5){
   mesh(new T.TorusGeometry(.012,.003,6,16),M.gold,-.112,.003,0,tag).rotation.x=Math.PI/2;
   for(const z of [-.034,.01,.041])box(.17,.001,.003,green,.025,.0025,z,tag);
  }
 }
 box(.191,.028,.155,M.gold,.018,.046,.04,desk);
 box(.176,.012,.14,M.velvet,.018,.061,.04,desk);
 box(.131,.036,.099,M.oak,.02,.084,.045,desk);
 lathe([[0,0],[.039,0],[.022,.03],[.020,.068],[.041,.099],[.039,.119],[.025,.133],[0,.135]],M.russet,.02,.102,.045,desk);
 lathe([[0,0],[.079,0],[.08,.019],[.052,.02],[.052,.142],[.08,.145],[.08,.161],[0,.161]],M.oak,.284,.033,-.018,desk);
 for(let j=0;j<13;j++)mesh(new T.TorusGeometry(.062+.003*Math.sin(j),.005,6,24),M.velvet,.284,.059+j*.009,-.018,desk).rotation.x=Math.PI/2;
 tube([[.285,.063,.044],[.32,.038,.076],[.25,.037,.134],[.15,.037,.12]],.004,M.velvet,desk);
}
