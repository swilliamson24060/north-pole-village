// Report selection-to-first-render latency separately from the first two
// seconds of real gameplay. Menu frames never count as playable frames.
export function travelTiming(canvas){
 let trip,turn;
 return {
  begin(key){turn=null;delete canvas.dataset.firstTurn;trip={key,start:performance.now()}},
  arrive(){trip.wait=Math.round(performance.now()-trip.start)},
  frame(){
   // Keep a separate continuous sample through the walk in and first
   // rotation. A later trip replaces this record; no frame history is kept.
   if(turn){
    const now=performance.now(),gap=now-turn.last;
    turn.last=now;turn.frames++;turn.max=Math.max(turn.max,gap);
    if(gap>100)turn.over100++;
    if(now-turn.start>=15000){
     canvas.dataset.firstTurn=JSON.stringify({frames:turn.frames,max:Math.round(turn.max),over100:turn.over100});
     turn=null;
    }
   }
   if(trip?.wait===undefined)return;
   const now=performance.now();
   if(!trip.last){
    if(trip.key.startsWith("assembly"))turn={start:now,last:now,frames:0,max:0,over100:0};
    Object.assign(trip,{last:now,first:Math.round(now-trip.start),frames:0,max:0,over100:0,peakAt:0,playing:now});
    return;
   }
   const gap=now-trip.last;
   trip.last=now;trip.frames++;
   if(gap>100)trip.over100++;
   if(gap>trip.max){trip.max=Math.round(gap);trip.peakAt=trip.frames}
   const elapsed=now-trip.playing;
   if(elapsed>=2000){
    const {key,wait,first,max,over100,peakAt,frames}=trip;
    canvas.dataset.travel=JSON.stringify({key,wait,first,max,over100,peakAt,fps:Math.round(frames*1000/elapsed)});
    trip=null;
   }
  }
 };
}
