import {FEEDER_COLORS} from './forest-feeder.js?v=spruce1';

export function fieldNotes(q,step=0,color='pine',completed=0){
 const ink='#32483e',rust='#92472e',wood='#754e30',trim=FEEDER_COLORS[color];
 const note=[
  'A dusting of snow on the sill.\nI left the seed scoop by the tray\non the workbench.',
  'The tray is full. A cedar roof\nwill keep the next snowfall\nout of the seed.',
  'The roof is snug. Time to hang\nthe feeder on the post beyond\nthe window.',
  'One small visitor in a russet bib.\nFrom the window seat I can see\nthe crumbs beneath the post.'
 ][step];
 function oval(x,y,a,b,c,t=0){
  q.fillStyle=c;q.beginPath();q.ellipse(x,y,a,b,t,0,Math.PI*2);q.fill();
 }
 function stroke(x,y,u,v,w,c){
  q.strokeStyle=c;q.lineWidth=w;q.beginPath();q.moveTo(x,y);q.lineTo(u,v);q.stroke();
 }
 function text(s,x,y,font,c=ink){
  q.fillStyle=c;q.font=font;q.textAlign='center';q.fillText(s,x,y,612);
 }
 q.save();q.lineCap='round';q.fillStyle='#f4e5c2';q.fillRect(0,0,1440,920);
 for(let i=0;i<8500;i++){q.fillStyle='#80532814';q.fillRect((i*71.35)%1440,(i*i*13.57)%920,2,2)}
 for(let i=0;i<50;i++){q.fillStyle='#663c1a06';q.fillRect(720-i,0,2*i,920)}
 for(const x of [360,1080]){
  for(const y of [102,816])stroke(x-284,y,x+284,y,2,'#b99a64');
  text(x===360?'PINE & FIELDNOTE    /    WINTER':'THE WINDOW POST    /    WINTER',x,74,'bold 25px Georgia',rust);
 }
 text('The woodland robin',360,180,'bold 52px Georgia');
 text('Feeder notes',1080,180,'bold 52px Georgia');
 // A robin perched on a berry twig.
 stroke(100,603,620,532,11,wood);
 for(const x of [335,403]){
  stroke(x,494,x-10,612-x*.135,6,wood);
  stroke(x-10,612-x*.135,x+16,610-x*.135,5,wood);
 }
 for(let i=0;i<3;i++)oval(215,477+i*11,122,12,'#595344',-.38);
 oval(354,409,151,119,'#84775d',-.45);
 oval(377,438,119,86,'#ddd1ae',-.4);
 oval(436,327,90,90,'#786c55');
 oval(459,357,75,94,'#b7542b',.18);
 oval(444,391,69,77,'#c66832',.43);
 for(let i=0;i<7;i++)oval(282+i*6,388+i*9,95-i*4,17,i%2?'#625844':'#74654c',-.53);
 oval(325,370,88,55,'#72654e',-.44);
 for(let i=0;i<34;i++)stroke(275+i*3,385+13*Math.sin(i),289+i*3,377+13*Math.sin(i),2,'#b29d7377');
 oval(473,303,17,17,'#d3b989');oval(473,303,14,14,'#241e19');oval(478,298,4,4,'white');
 q.fillStyle='#392d22';q.beginPath();q.moveTo(518,316);q.lineTo(580,337);q.lineTo(521,339);q.fill();
 stroke(513,546,600,474,5,wood);
 for(let i=0;i<5;i++){
  oval(548+i*13,503-i*9,31,9,'#496041',i%2?.14:-1.26);
  oval(566+i*11,530-i*9,11,11,'#ab3b2d');
 }
 text('A flash of red among the firs.',360,694,'italic 36px Georgia');
 text('Look for a little hop along the rail.',360,749,'30px Georgia');
 // The painted trim and assembly progress mirror the actual feeder.
 q.fillStyle=trim.color;q.fillRect(893,519,374,42);
 for(const x of [930,1230])stroke(x,518,x,361,19,wood);
 if(step>0)for(let i=0;i<110;i++)oval(939+(i*107)%282,515-Math.floor(i/37)*7-3*Math.sin(i*7),7,4,i%2?'#a87b3b':'#cfaa62',i);
 for(const d of [-1,1]){
  if(step===3)stroke(1080,216,1080+d*128,337,5,wood);
  q.globalAlpha=step<2?.26:1;
  stroke(1080,266,1080+d*220,388,35,wood);
  stroke(1080,266,1080+d*220,388,22,trim.color);
  q.globalAlpha=1;
 }
 text(trim.title+' trim',1080,609,'italic 30px Georgia',rust);
 note.split('\n').forEach((s,i)=>text(s,1080,676+45*i,'34px Georgia'));
 text('I    •    Field sketch',360,866,'italic 28px Georgia',rust);
 text('II    •    Feeders hung   '+completed,1080,866,'italic 28px Georgia',rust);
 q.restore();
 return 'The woodland robin. '+trim.title+' trim. '+note.replaceAll('\n',' ')+' Feeders hung '+completed+'.';
}
