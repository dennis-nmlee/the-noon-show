'use strict';
// A single small reel is decoded at the first gesture. Each tap has its own transport.
const Foley=(()=>{
 const tracks={"click": [0.23, 0.214], "high": [0.634, 0.39], "bell": [1.214, 2.163], "relay": [3.567, 0.184], "tile": [3.941, 0.222], "low": [4.353, 0.64292], "cough": [5.18592, 2.69], "clap": [8.06592, 5.46], "tv": [13.71592, 6.26], "shirt": [20.16592, 3.38], "album": [23.73592, 4.89], "first": [28.81592, 1.544], "answer": [30.54992, 2.448], "pier": [33.18792, 1.678], "glass": [35.05592, 0.96], "fan": [36.20592, 3.46], "room": [39.85592, 3.46], "show": [43.50592, 3.46], "kettle": [47.15592, 3.799], "sync": [51.14492, 2.726], "slip": [54.06092, 2.996], "tick": [57.24692, 0.323], "dress": [57.75992, 0.66], "hall": [58.60992, 7.0]};
 let ac,bus,story,loaded,pending,next=0,place='',stamp=0,lastClick=-Infinity,timeout;
 const running=new Set();
 const enabled=()=>opts.sound&&opts.effects&&!document.hidden&&!Score.previewing();
 function prime(){
  if(!enabled())return;
  if(!ac){
   ac=Score.context();
   if(!ac)return;
   bus=ac.createGain();bus.noonBus='fx';bus.connect(ac.destination);
   story=ac.createGain();story.noonBus='clue';story.connect(ac.destination)
  }
  if(!pending){
   const ctrl=new AbortController(),expiry=setTimeout(()=>ctrl.abort(),12000);
   pending=fetch('foley.mp3?v=21',{signal:ctrl.signal}).then(r=>{
    if(!r.ok)throw Error('foley');
    return r.arrayBuffer()
   }).then(b=>new Promise((yes,no)=>ac.decodeAudioData(b,yes,no))).then(b=>loaded=b)
     .catch(()=>{pending=null}).finally(()=>clearTimeout(expiry))
  }
  return pending
 }
 function fade(item){
  const {src,g}=item,now=ac.currentTime;
  g.gain.cancelScheduledValues(now);g.gain.setValueAtTime(g.gain.value,now);
  g.gain.linearRampToValueAtTime(0,now+.045);
  try{src.stop(now+.05)}catch{}
 }
 // Load the single curtain cue only on the last page of an ending.
 let curtain;
 function prepareCurtain(){
  if(curtain||!enabled())return;
  curtain=Score.output('fx');
  curtain.loop=false;curtain.preload='auto';curtain.src='curtain.mp3?v=23'
 }
 function finish(){
  if(!enabled()||panel.open||isHome||S?.mode!=='closed')return;
  prepareCurtain();
  curtain.currentTime=0;
  curtain.play().catch(()=>{})
 }
 function cancel(all=false){
  next++;clearTimeout(timeout);curtain?.pause();
  for(const item of running)if(all||item.clue)fade(item);
  Score.dip('clue',1)
 }
 function sound(id,clue=false,gain=1,delay=0){
  const [at,len]=tracks[id],src=ac.createBufferSource(),g=ac.createGain();
  const item={src,g,clue};
  src.buffer=loaded;src.connect(g);g.connect(clue?story:bus);
  g.gain.value=gain;
  src.onended=()=>{
   running.delete(item);src.disconnect();g.disconnect();
   if(clue&&![...running].some(x=>x.clue))Score.dip('clue',1)
  };
  src.start(ac.currentTime+delay,at,len);running.add(item);
  if(clue)Score.dip('clue',.46);else Score.accent(id)
 }
 function hit(id){
  if(!enabled())return;
  prime();
  if(!loaded){
   // Cold cache or a browser without Web Audio. Do not queue late taps.
   if(!fx)fx=Score.output('fx');
   const clip=id==='bell'||id==='high'?id:'click';
   fx.loop=false;fx.src='audio/'+clip+'.mp3';Score.level(fx,1);
   fx.play().catch(()=>{});return
  }
  let level=id==='bell'?.81:id==='relay'?.82:1;
  // A calculator run has one strong attack, then quieter detents. Keep relay hits distinct.
  if(id==='click'){
   const now=performance.now(),gap=now-lastClick;
   lastClick=now;
   level=.38+.62*Math.min(1,Math.max(0,(gap-180)/110))
  }
  sound(id,false,level,['low','high'].includes(id)?.07:0)
 }
 function entry(){
  if(isHome||!S)return;
  if(S.mode==='result'&&games[S.c]==='splice')return S.flags.splice?'sync':'slip';
  if(!['read','after','ending'].includes(S.mode))return;
  const n=currentArt;
  if(n===50)return S.flags.near?'show':'room';
  return ({11:'cough',14:'tv',180:'room',181:'show',61:'dress',64:'glass',102:'glass',
   109:'first',118:'cough',121:'kettle',122:'tick',124:'clap',130:'shirt',135:'hall',
   142:'answer',231:'dress',240:'first',242:'album',248:'pier',250:'clap'})[n]
 }
 function scene(){
  button();
  const key=isHome?'home':S.mode+'-'+currentArt;
  if(place!==key){cancel();place=key;stamp=performance.now()}
  else return;
  if(isHome||!enabled())return;
  prime();
  if(S.mode==='ending'&&S.ep===3)prepareCurtain();
  const clip=entry();if(!clip)return;
  const mine=next;
  const valid=()=>mine===next&&enabled()&&!panel.open;
  const schedule=()=>{
   if(!valid())return;
   const speaking=app.querySelector('.voice-line')?.dataset.state;
   if(currentArt!==142&&['speaking','loading'].includes(speaking)){
    if(performance.now()-stamp<8500)timeout=setTimeout(schedule,65);
    return
   }
   if(loaded)sound(clip,true,1,.035)
  };
  pending?.then(()=>{if(valid())timeout=setTimeout(schedule,currentArt===142?65:S.mode==='result'?460:300)})
 }
 function replay(){
  const key=entry();
  if(!key||!enabled()||panel.open)return;
  Dialogue.stop();cancel();
  const mine=next;
  prime()?.then(()=>{if(mine===next&&loaded&&enabled()&&!panel.open)sound(key,true,1,.035)})
 }
 function button(){
  if(!entry()||![11,14,50,180,181,64,102,109,118,121,122,124,130,142,213,240,242,248,250].includes(currentArt))return;
  const actions=app.querySelector('.page .actions');
  if(!actions)return;
  const label=L("Replay the sound","重听这段声音","再聽一次聲音");
  actions.insertAdjacentHTML('beforebegin',btn('listenClue',icon('sound')+' '+label,'link clue-link'));
  settings()
 }
 function settings(){
  const control=app.querySelector('.clue-link');
  if(control)control.hidden=!opts.sound||!opts.effects
 }
 function init(){
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel(true)});
  window.addEventListener('pagehide',()=>cancel(true))
 }
 return {hit,scene,prime,init,cancel,replay,settings,finish}
})();
