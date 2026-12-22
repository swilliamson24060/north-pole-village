export const MUSIC_NOTES=[['C',261.6256],['D',293.6648],['E',329.6276],['G',391.9954],['A',440],['High C',523.2511]];
export const WINTER_SCORE=[2,2,3,4,3,2,1,0];
export const NOTE_STEP=.46;
export function validScore(value){return Array.from({length:8},(_,i)=>Array.isArray(value)&&Number.isInteger(value[i])&&value[i]>=-1&&value[i]<MUSIC_NOTES.length?value[i]:WINTER_SCORE[i])}
export function scorePlan(value){return validScore(value).map((note,i)=>({note,at:i*NOTE_STEP,duration:NOTE_STEP*.82}))}
export function scoreLabel(note){return note===-1?'Rest':MUSIC_NOTES[note]?.[0]||'Rest'}

export const SONGS=[
 {title:'Winter Welcome',notes:WINTER_SCORE},
 {title:'Robin’s Reply',notes:[3,5,4,3,-1,2,3,1]},
 {title:'Sleigh Bells',notes:[0,3,2,3,4,-1,3,5]}
];
export function restoreSongbook(saved){
 const page=Number.isInteger(saved?.page)&&SONGS[saved.page]?saved.page:0;
 const pages=SONGS.map(({notes},i)=>{
  const source=saved?.pages?.[i]??(i===0?saved?.notes:null);
  return Array.from(notes,(fallback,j)=>Array.isArray(source)&&Number.isInteger(source[j])&&source[j]>=-1&&source[j]<MUSIC_NOTES.length?source[j]:fallback);
 });
 return {pages,page,plays:Number.isFinite(saved?.plays)?Math.max(0,saved.plays):0};
}
