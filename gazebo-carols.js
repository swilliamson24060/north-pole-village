// Quarter-note beats. Each row is one bar, including the pickup and
// complementary closing bar in We Wish You a Merry Christmas.
const jingle = [
 [48, [64,1],[64,1],[64,2]],
 [48, [64,1],[64,1],[64,2]],
 [48, [64,1],[67,1],[60,1.5],[62,.5]],
 [48, [64,4]],
 [53, [65,1],[65,1],[65,1.5],[65,.5]],
 [48, [65,1],[64,1],[64,1.5],[64,.5]]
];
const deck = [
 [48, [67,1.5],[65,.5],[64,1],[62,1]],
 [48, [60,1],[62,1],[64,1],[60,1]],
 [55, [62,.5],[64,.5],[65,.5],[62,.5],[64,1.5],[62,.5]],
 [55, [60,1],[59,1],[60,2]]
];
function arrange(id,title,bpm,bars){
 const notes=[];
 for(const [bass,...bar] of bars){
  bar.forEach(([midi,beats],i)=>notes.push({midi,beats,bass:i===0?bass:null}));
 }
 return {id,title,bpm,notes};
}
export const GAZEBO_CAROLS=[
 arrange('bells','Jingle Bells',168,[
  // First ending leads back to the refrain. The repeat goes straight to G.
  ...jingle,[50,[64,1],[62,1],[62,1],[64,1]],[55,[62,2],[67,2]],
  ...jingle,[55,[67,1],[67,1],[65,1],[62,1]],[48,[60,4]]
 ]),
 arrange('halls','Deck the Halls',144,[...deck,...deck]),
 arrange('wish','We Wish You a Merry Christmas',132,[
  [null,[67,1]],
  [48,[72,1],[72,.5],[74,.5],[72,.5],[71,.5]],
  [53,[69,1],[69,1],[69,1]],
  [50,[74,1],[74,.5],[76,.5],[74,.5],[72,.5]],
  [55,[71,1],[67,1],[67,1]],
  [52,[76,1],[76,.5],[77,.5],[76,.5],[74,.5]],
  [53,[72,1],[69,1],[67,.5],[67,.5]],
  [55,[69,1],[74,1],[71,1]],
  [48,[72,2]]
 ])
];
export function carolPlan(id){
 const song=GAZEBO_CAROLS.find(s=>s.id===id)||GAZEBO_CAROLS[0];
 const beat=60/song.bpm;
 let cursor=0;
 const notes=song.notes.map((n,index)=>{
  const at=cursor*beat;
  cursor+=n.beats;
  return {...n,at,index,duration:n.beats*beat,voice:Math.max(0,Math.min(5,Math.round((n.midi-59)/3)))};
 });
 return {...song,notes,duration:cursor*beat+2.1};
}
