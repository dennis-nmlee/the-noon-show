'use strict';
// The score follows the current scene. The player's place in the story never depends on playback.
const Score=(()=>{
 const tracks={"main":["An Empty House",99],"ice":["Five Teeth",92],"brine":["The Feather",62],"pier":["Three Ferry Bays",78],"tiles":["Under the Flyover",84],"booth":["Room Tone",56],"harbour":["Facing the Stern",61],"yan":["A Table Above the Street",97],"market":["The Price of Shade",88],"peak":["An Inclination",101],"wire":["One Pair Spare",92],"tunnel":["Six Floors Below",91],"reel":["The Seventh Count",102],"feed":["The Reverse Angle",105],"ruling":["One Signature",95],"afterglow":["A Place in the Credits",112],"night":["Last Cabin",97],"mirror":["The Other Side of the Glass",30]};
 const list=Object.keys(tracks),duration=list.reduce((n,k)=>n+tracks[k][1],0);
 const covers=[117,22,31,255,35,50,59,64,72,81,86,108,122,126,137,235,251,233];
 const chapters=[
  ['main','booth','ruling'],['ice','brine','reel'],['brine','ice','pier'],
  ['tiles','booth','pier'],['booth','wire','main'],['harbour','pier','peak'],
  ['yan','tiles','harbour'],['market','reel','tunnel'],['peak','harbour','brine'],
  ['wire','market','reel'],['yan','main','mirror'],['tunnel','ice','reel'],
  ['reel','wire','booth'],['feed','tunnel','main'],['ruling','main','wire']
 ];
 const finales=[
  ['afterglow','yan'],['harbour','afterglow'],['night','ruling'],
  ['pier','night'],['yan','harbour'],['mirror','night'],
  ['peak','afterglow'],['afterglow','pier'],['night','mirror']
 ];
 const format=secs=>Math.floor(secs/60)+':'+String(Math.floor(secs%60)).padStart(2,'0');
 let settings={enabled:true,level:65},ctx=null,channel=null,slots=[],state='',order=[],idx=0,view=false,preview='',held=false,unseen=false;
 let failed='',bookmark=null,playingAs='',current=null,token=0;
 const muted=()=>!opts.sound||!settings.enabled||settings.level===0;
 const store=()=>put(key+'.score',settings);
 function init(){
  const raw=read(key+'.score');
  if(typeof raw?.enabled==='boolean')settings.enabled=raw.enabled;
  if(Number.isInteger(raw?.level)&&raw.level>=0&&raw.level<=100)settings.level=raw.level;
  document.addEventListener('input',e=>{
   const el=e.target;
   if(el.matches('[data-score-level]')){
    settings.level=Number(el.value);store();
    const out=el.closest('label').querySelector('output');
    out.textContent=settings.level+'%';sync();update();
   }
   if(el.matches('[data-score-pos]')&&current&&preview){
    const end=Number.isFinite(current.audio.duration)?current.audio.duration:tracks[preview][1];
    current.audio.currentTime=Math.min(+el.value,end-.1);stamp()
   }
  });
  panel.addEventListener('close',()=>{if(!panel.open&&view)back()});
  window.addEventListener('pagehide',()=>{unseen=true;sync();ambience?.pause();fx?.pause();bed=''});
  window.addEventListener('pageshow',()=>{if(unseen){unseen=false;atmosphere()}});
  // A resumed iPhone tab can require a fresh user gesture before the media graph wakes up.
  const unlock=()=>{
   if(ctx&&ctx.state!=='running'&&!document.hidden&&!muted())ctx.resume().catch(()=>{});
   if(current?.audio.paused&&!held&&!document.hidden&&!muted()&&!unseen&&(!isHome||preview))sync()
  };
  document.addEventListener('pointerup',unlock,true);
  document.addEventListener('keydown',unlock,true);
 }
 function scene(){
  if(isHome||!S)return ['',[]];
  if(S.mode==='ending'||S.mode==='closed')return ['end'+S.end,finales[S.end]];
  if(S.mode==='fit'||S.mode==='built')return ['pier'+S.c,['pier','harbour','tiles']];
  if(S.mode==='rule')return ['rule',['mirror','ruling']];
  if(S.c===10&&S.p>=4)return ['call',['wire','yan','mirror']];
  if(S.c===4&&S.p>=6)return ['join',['wire','main']];
  return ['chapter'+S.c,chapters[S.c]]
 }
 function mix(){
  if(preview)return .92;
  if(!S)return 0;
  if(S.mode==='ending'||S.mode==='closed')return .79;
  if(S.mode==='challenge')return ['relay','cable','feed'].includes(games[S.c])?.22:.38;
  if(S.mode==='read'){
   // Let telltale fragments of applause and room tone through.
   if([118,124,130,142].includes(currentArt))return 0;
   if([9,14,36,40,49,103,108,121].includes(currentArt))return .28;
   if(S.p===0)return .72
  }
  return .53
 }
 function wake(){
  if(!channel){
   // Local file URLs are opaque origins in some browsers. Leave those on direct playback.
   const Context=window.AudioContext||window.webkitAudioContext;
   if(Context&&/^https?:$/.test(location.protocol)){
    try{ctx=new Context()}catch{}
   }
   channel=true
  }
  if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{})
 }
 function deck(){
  const audio=new Audio();audio.preload='none';audio.playsInline=true;
  let gain=null;
  if(ctx){
   try{
    const g=ctx.createGain();g.gain.value=0;g.connect(ctx.destination);
    ctx.createMediaElementSource(audio).connect(g);gain=g
   }catch{}
  }
  const d={audio,gain,id:'',raf:0,serial:0,target:0};
  if(!gain)audio.volume=0;
  audio.addEventListener('timeupdate',()=>{if(d===current)stamp()});
  audio.addEventListener('playing',()=>{if(d===current){failed='';update()}});
  audio.addEventListener('ended',()=>{
   if(d!==current||document.hidden||held||unseen||muted())return;
   if(preview){
    const i=list.indexOf(preview);
    if(i===list.length-1){held=true;update();return}
    preview=list[i+1]
   }else idx=(idx+1)%order.length;
   sync()
  });
  slots.push(d);return d
 }
 function gainTo(d,level,seconds,stop=false){
  if(!stop&&d.target===level&&d.raf)return;
  d.target=level;cancelAnimationFrame(d.raf);d.raf=0;
  const param=d.gain?.gain,start=param?param.value:d.audio.volume,time=performance.now();
  if(param){
   const now=ctx.currentTime;
   param.cancelScheduledValues(now);param.setValueAtTime(start,now);
   if(seconds)param.linearRampToValueAtTime(level,now+seconds);
   else param.setValueAtTime(level,now)
  }
  const ramp=()=>{
   const t=seconds?Math.min(1,(performance.now()-time)/1000/seconds):1;
   if(!param)d.audio.volume=Math.max(0,Math.min(1,start+(level-start)*t));
   if(t<1&&(stop||!param))d.raf=requestAnimationFrame(ramp);
   else{d.raf=0;if(stop)d.audio.pause()}
  };
  ramp()
 }
 function hush(){
  token++;
  for(const d of slots){d.serial++;gainTo(d,0,0,true)}
 }
 function sync(){
  const [next,seq]=scene();
  if(next!==state){state=next;idx=0;order=seq;bookmark=null}
  const id=preview||order[idx],as=preview?'album':'story';
  if(unseen||document.hidden||muted()||!id||held){
   hush();update();return
  }
  wake();
  const volume=mix()*settings.level/100;
  if(current&&current.id===id&&playingAs===as&&!current.audio.ended&&!current.audio.paused){
   gainTo(current,volume,.42);update();return
  }
  const prev=current,prevMode=playingAs;
  let d=slots.find(s=>s===current&&s.id===id&&playingAs===as);
  if(!d)d=slots.find(s=>s!==current)||deck();
  const fresh=d!==prev||d.id!==id||prevMode!==as;
  if(fresh){
   d.serial++;gainTo(d,0,0,true);
   d.id=id;d.audio.src='music/'+id+'.mp3';
   if(as==='story'&&bookmark?.key===state&&bookmark.id===id){
    const point=bookmark.time;
    if(point>0&&point<tracks[id][1]-.25)try{d.audio.currentTime=point}catch{}
    bookmark=null
   }
  }
  current=d;playingAs=as;failed='';
  if(prev&&prev!==d)gainTo(prev,0,preview||prevMode==='album'?.33:1.65,true);
  const playId=++token,serial=++d.serial;
  const fail=()=>{
   if(d.serial!==serial||playId!==token||current!==d)return;
   failed=id;d.audio.pause();update()
  };
  try{
   const promise=d.audio.play();
   if(promise)promise.catch(fail);
   gainTo(d,volume,fresh?(preview?.22:prev?1.35:.65):.24)
  }catch{fail()}
  update()
 }
 function change(){
  settings.enabled=!settings.enabled;store();sync()
 }
 function volumeControl(){
  return '<label class="score-level"><span>Music volume</span><output>'+settings.level+'%</output><input type="range" min="0" max="100" step="1" value="'+settings.level+'" data-score-level aria-label="Music volume"></label>'
 }
 function musicInfo(){
  return !opts.sound?'Master sound is off':!settings.enabled?'Keep the city sounds and effects':settings.level===0?'Volume is at zero':failed?'Playback interrupted. Try the soundtrack again.':!isHome&&order[idx]?'Now scoring · '+tracks[order[idx]][0]:'Follows the story and your decisions';
 }
 function controls(){
  const info=musicInfo();
  return btn('toggle:music','<span><strong>Music</strong><small data-score-info>'+esc(info)+'</small></span><span class="tag '+(settings.enabled?'on':'')+'">'+(settings.enabled?'On':'Off')+'</span>','line','aria-pressed="'+settings.enabled+'"')+
  volumeControl()+line('album','Soundtrack','Listen to the full score',list.length+' tracks')
 }
 function stamp(){
  if(!view)return;
  const time=panel.querySelector('[data-elapsed]'),pos=panel.querySelector('[data-score-pos]');
  if(!time||!pos)return;
  const id=preview||order[idx]||'main',t=preview&&current&&playingAs==='album'?current.audio.currentTime:0;
  time.textContent=format(t)+' / '+format(tracks[id][1]);pos.max=tracks[id][1];pos.value=Math.min(t,tracks[id][1]);pos.disabled=!preview;pos.setAttribute('aria-valuetext',format(t)+' of '+format(tracks[id][1]))
 }
 function update(){
  if(!view){
   const info=panel.querySelector('[data-score-info]');
   if(info)info.textContent=musicInfo();
   return
  }
  const h=panel.querySelector('[data-title]');
  if(!h)return;
  const id=preview||order[idx]||'main',i=list.indexOf(id),busy=preview&&!held&&!failed&&!muted();
  if(h.textContent!==tracks[id][0]){
   h.textContent=tracks[id][0];
   panel.querySelector('.now img').src=path(covers[i])
  }
  const note=panel.querySelector('[data-status]');
  note.textContent=!opts.sound?'Master sound is off':!settings.enabled?'Music is off':settings.level===0?'Raise the volume to listen':failed?'Unable to play. Tap to retry.':!preview?list.length+' tracks · '+format(duration):'Track '+pad(i+1)+' / '+list.length+(held?' · Paused':'');
  const b=panel.querySelector('[data-a="playScore"]');
  b.textContent=!opts.sound||!settings.enabled?'Enable sound':failed?'Retry':busy?'Pause':held?'Resume':'Play';
  b.disabled=settings.level===0&&!busy&&opts.sound&&settings.enabled;
  panel.querySelectorAll('.song').forEach(e=>{
   const selected=e.dataset.a==='listen:'+id&&!!preview;
   e.setAttribute('aria-pressed',String(selected));e.querySelector('.song-no').textContent=selected&&busy?'Ⅱ':e.dataset.no;
   e.setAttribute('aria-label',(selected&&busy?'Pause ':'Play ')+tracks[e.dataset.a.slice(7)][0]);
   e.disabled=muted()
  });
  panel.querySelectorAll('.skip').forEach(e=>e.disabled=muted());stamp()
 }
 function album(){
  view=true;
  const rows=list.map((k,i)=>btn('listen:'+k,'<span class="song-no">'+pad(i+1)+'</span><span>'+tracks[k][0]+'</span><small>'+format(tracks[k][1])+'</small>','song','data-no="'+pad(i+1)+'" aria-label="Play '+esc(tracks[k][0])+'"')).join('');
  show('Original soundtrack','<section class="album"><div class="turntable">'+
   '<div class="now"><img alt=""><div><small data-status></small><h2 data-title aria-live="polite"></h2></div></div>'+
   '<div class="score-seek"><input type="range" min="0" step="0.1" value="0" data-score-pos aria-label="Track position"><span data-elapsed></span></div>'+
   '<div class="deck">'+btn('skip:0','Previous','btn skip')+btn('playScore','Play','btn primary')+btn('skip:1','Next','btn skip')+'</div></div>'+
   volumeControl()+'<p class="small">Play any track. Close to return to the story.</p><div class="songs">'+rows+'</div>'+acts(link('menu','Back to settings'))+'</section>');
  update()
 }
 function play(id){
  if(!tracks[id]||muted())return;
  if(!preview){
   if(!isHome&&current&&playingAs==='story')bookmark={key:state,id:current.id,time:current.audio.currentTime};
   ambience?.pause();bed='';fx?.pause()
  }
  if(preview===id&&!failed)held=!held;else held=false;
  preview=id;sync()
 }
 function transport(){
  if(!opts.sound||!settings.enabled){
   opts.sound=true;settings.enabled=true;put(key+'.opts',opts);store();updateSoundIcons();
   if(settings.level===0){update();return}
  }
  play(preview||order[idx]||'main')
 }
 function skip(dir){
  const i=list.indexOf(preview||order[idx]||'main');
  play(list[(i+(dir?1:-1)+list.length)%list.length])
 }
 function back(){
  if(!view)return;
  const active=!!preview;
  view=false;preview='';held=false;
  if(active)atmosphere()
 }
 return {init,sync,controls,change,album,back,play,transport,skip,previewing:()=>!!preview}
})();
