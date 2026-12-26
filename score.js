'use strict';
// The score follows the current scene. The player's place in the story never depends on playback.
const Score=(()=>{
 let tracks; Locale.bind(()=>{tracks={"main":[L("An Empty House","空场","空場"),99],"ice":[L("Five Teeth","五齿","五齒"),92],"brine":[L("The Feather","羽毛","羽毛"),62],"pier":[L("Three Ferry Bays","三个渡轮泊位","三個渡輪泊位"),78],"tiles":[L("Under the Flyover","天桥底下","天橋底"),84],"booth":[L("Room Tone","录音室的底噪","錄音室底噪"),56],"harbour":[L("Facing the Stern","面向船尾","望住船尾"),61],"yan":[L("A Table Above the Street","临街的楼上桌位","樓上臨街嗰張枱"),97],"market":[L("The Price of Shade","树荫的价格","樹蔭值幾錢"),88],"peak":[L("An Inclination","斜坡","斜路"),101],"wire":[L("One Pair Spare","备用线对","後備線對"),92],"tunnel":[L("Six Floors Below","地下六层","地底六層"),91],"reel":[L("The Seventh Count","第七拍","第七拍"),102],"feed":[L("The Reverse Angle","反打镜头","反打鏡頭"),105],"ruling":[L("One Signature","一个签名","一個簽名"),95],"afterglow":[L("A Place in the Credits","字幕里的一席之地","字幕留位"),112],"night":[L("Last Cabin","末班缆车","尾班纜車"),97],"mirror":[L("The Other Side of the Glass","玻璃那头","玻璃嗰邊"),30]}});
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
 let completed=false;
 let musicBus=null,accentTimer=0;
 const dips={voice:1,effect:1,clue:1};
 function ramp(param,to,seconds){
  const now=ctx.currentTime,from=param.value;
  param.cancelScheduledValues(now);param.setValueAtTime(from,now);
  param.linearRampToValueAtTime(to,now+seconds)
 }
 // Fade the shared score bus once. Both sides of a crossfade respect the same dialogue.
 function dip(reason,to){
  const old=Math.min(dips.voice,dips.effect,dips.clue);
  dips[reason]=to;
  const target=Math.min(dips.voice,dips.effect,dips.clue);
  if(musicBus&&target!==old)ramp(musicBus.gain,target,target<old?(reason==='effect'?.024:.085):reason==='effect'?.29:.54)
 }
 function accent(clip){
  if(!musicBus)return;
  clearTimeout(accentTimer);
  dip('effect',clip==='bell'?.36:clip==='high'?.52:.76);
  accentTimer=setTimeout(()=>dip('effect',1),clip==='bell'?1450:clip==='high'?430:135)
 }
 function output(bus){
  wake();
  const a=new Audio();a.playsInline=true;
  if(ctx)try{
   const g=ctx.createGain();g.noonBus=bus;g.connect(ctx.destination);
   ctx.createMediaElementSource(a).connect(g);a.trim=g
  }catch{}
  return a
 }
 function level(a,v){if(a.trim)a.trim.gain.value=v;else a.volume=Math.min(1,v)}
 function context(){wake();return ctx}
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
   if(ctx&&ctx.state!=='running'&&!document.hidden&&opts.sound)ctx.resume().catch(()=>{});
   if(current?.audio.paused&&!held&&!document.hidden&&!muted()&&!unseen&&(!isHome||preview))sync()
  };
  document.addEventListener('pointerup',unlock,true);
  document.addEventListener('keydown',unlock,true);
 }
 function scene(){
  if(isHome||!S)return ['',[]];
  if(S.mode==='closed')return ['curtain',[]];
  if(S.mode==='ending')return ['end'+S.end,finales[S.end]];
  if(S.mode==='fit'||S.mode==='built')return ['pier'+S.c,['pier','harbour','tiles']];
  if(S.mode==='rule')return ['rule',['mirror','ruling']];
  if(S.c===10&&S.p>=4)return ['call',['wire','yan','mirror']];
  if(S.c===4&&S.p>=6)return ['join',['wire','main']];
  return ['chapter'+S.c,chapters[S.c]]
 }
 function mix(){
  if(preview)return .92;
  if(!S)return 0;
  if(S.mode==='ending')return .79;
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
    try{
     ctx=new Context();
     musicBus=ctx.createGain();musicBus.noonBus='music';musicBus.connect(ctx.destination)
    }catch{ctx=null;musicBus=null}
   }
   channel=true
  }
  if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{})
 }
 function deck(){
  const audio=new Audio();audio.preload='none';audio.playsInline=true;
  let gain=null,opening=null;
  if(ctx){
   try{
    const g=ctx.createGain();g.gain.value=0;g.connect(musicBus);
    opening=ctx.createGain();opening.connect(g);
    ctx.createMediaElementSource(audio).connect(opening);gain=g
   }catch{}
  }
  const d={audio,gain,opening,id:'',raf:0,serial:0,target:0};
  if(!gain)audio.volume=0;
  audio.addEventListener('timeupdate',()=>{
   if(d!==current)return;
   // The opening piano sits far below the orchestra that enters later.
   if(d.opening&&d.id==='afterglow'&&playingAs==='story'){
    const desired=1+1.25*Math.min(1,Math.max(0,(21-audio.currentTime)/6));
    if(Math.abs(d.opening.gain.value-desired)>.002)ramp(d.opening.gain,desired,.24)
   }
   stamp()
  });
  audio.addEventListener('playing',()=>{if(d===current){failed='';update()}});
  audio.addEventListener('ended',()=>{
   if(d!==current||document.hidden||held||unseen||muted())return;
   if(preview){
    const i=list.indexOf(preview);
    if(i===list.length-1){held=true;update();return}
    preview=list[i+1]
   }else if(idx+1<order.length)idx++;
   else{completed=true;return}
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
  if(next!==state){completed=false;state=next;idx=0;order=seq;bookmark=null}
  const id=preview||order[idx],as=preview?'album':'story';
  // Let the existing ending score resolve once. No next track on the end card.
  if(state==='curtain'&&!preview&&!unseen&&!document.hidden&&!muted()&&!held){
   token++;
   for(const d of slots){
    if(!d.audio.paused&&!(d.raf&&d.target===0)){
     d.serial++;gainTo(d,0,playingAs==='album'?.32:3.6,true)
    }
   }
   update();return
  }
  if(unseen||document.hidden||muted()||!id||held||(!preview&&completed)){
   hush();update();return
  }
  wake();
  // Apply the boost after scene ducking. Direct media playback is clamped in gainTo.
  const trim=preview?1:({feed:.68,night:.78,yan:.87,wire:.91,mirror:.88})[id]||1;
  const volume=1.25*mix()*settings.level/100*trim;
  if(current&&current.id===id&&playingAs===as&&!current.audio.ended&&!current.audio.paused){
   gainTo(current,volume,volume===0?.115:.42);update();return
  }
  const prev=current,prevMode=playingAs;
  let d=slots.find(s=>s===current&&s.id===id&&playingAs===as);
  if(!d)d=slots.find(s=>s!==current)||deck();
  const fresh=d!==prev||d.id!==id||prevMode!==as;
  if(fresh){
   d.serial++;gainTo(d,0,0,true);
   if(d.opening){d.opening.gain.cancelScheduledValues(ctx.currentTime);
    d.opening.gain.setValueAtTime(as==='story'&&id==='afterglow'&&!(bookmark?.time>15)?2.25:1,ctx.currentTime)}
   d.id=id;d.audio.src='music/'+id+'.mp3';
   if(as==='story'&&bookmark?.key===state&&bookmark.id===id){
    const point=bookmark.time;
    if(point>0&&point<tracks[id][1]-.25)try{d.audio.currentTime=point}catch{}
    bookmark=null
   }
  }
  current=d;playingAs=as;failed='';
  if(prev&&prev!==d)gainTo(prev,0,!volume?.12:preview||prevMode==='album'?.33:1.45,true);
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
  return L("<label class=\"score-level\"><span>Music volume</span><output>","<label class=\"score-level\"><span>音乐音量</span><output>","<label class=\"score-level\"><span>音樂音量</span><output>")+settings.level+'%</output><input type="range" min="0" max="100" step="1" value="'+settings.level+L("\" data-score-level aria-label=\"Music volume\"></label>","\" data-score-level aria-label=\"音乐音量\"></label>","\" data-score-level aria-label=\"音樂音量\"></label>")
 }
 function musicInfo(){
  return !opts.sound?L("Master sound is off","总声音已关闭","已經靜音"):!settings.enabled?L("Soundtrack off","配乐已关闭","配樂已關閉"):settings.level===0?L("Volume is at zero","音量为零","音量係零"):failed?L("Playback interrupted. Try the soundtrack again.","播放中断。请再试一次。","播放中斷。請再試一次。"):!isHome&&order[idx]?L("Now scoring · ","正在播放 · ","播放緊 · ")+tracks[order[idx]][0]:L("Follows the story and your decisions","配乐随剧情和你的决定而变化","配樂跟住劇情同你嘅決定變化");
 }
 function controls(){
  const info=musicInfo();
  return btn('toggle:music',L("<span><strong>Music</strong><small data-score-info>","<span><strong>音乐</strong><small data-score-info>","<span><strong>音樂</strong><small data-score-info>")+esc(info)+'</small></span><span class="tag '+(settings.enabled?'on':'')+'">'+(settings.enabled?L("On","开","開"):L("Off","关","關"))+'</span>','line','aria-pressed="'+settings.enabled+'"')+
  volumeControl()+line('album',L("Soundtrack","原声音乐","原聲音樂"),L("Listen to the full score","欣赏完整配乐","聽晒全套配樂"),list.length+L(" tracks"," 首"," 首"))
 }
 function stamp(){
  if(!view)return;
  const time=panel.querySelector('[data-elapsed]'),pos=panel.querySelector('[data-score-pos]');
  if(!time||!pos)return;
  const id=preview||order[idx]||'main',t=preview&&current&&playingAs==='album'?current.audio.currentTime:0;
  time.textContent=format(t)+' / '+format(tracks[id][1]);pos.max=tracks[id][1];pos.value=Math.min(t,tracks[id][1]);pos.disabled=!preview;pos.setAttribute('aria-valuetext',format(t)+L(" of "," / "," / ")+format(tracks[id][1]))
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
  note.textContent=!opts.sound?L("Master sound is off","总声音已关闭","已經靜音"):!settings.enabled?L("Music is off","音乐已关闭","音樂已關閉"):settings.level===0?L("Raise the volume to listen","调高音量即可收听","較大聲就聽到"):failed?L("Unable to play. Tap to retry.","无法播放，点按重试。","播唔到，撳一下再試。"):!preview?list.length+L(" tracks · "," 首 · "," 首 · ")+format(duration):L("Track ","曲目 ","曲目 ")+pad(i+1)+' / '+list.length+(held?L(" · Paused"," · 已暂停"," · 已暫停"):'');
  const b=panel.querySelector('[data-a="playScore"]');
  b.textContent=!opts.sound||!settings.enabled?L("Enable sound","开启声音","開聲"):failed?L("Retry","重试","再試"):busy?L("Pause","暂停","暫停"):held?L("Resume","继续播放","繼續播放"):L("Play","播放","播放");
  b.disabled=settings.level===0&&!busy&&opts.sound&&settings.enabled;
  panel.querySelectorAll('.song').forEach(e=>{
   const selected=e.dataset.a==='listen:'+id&&!!preview;
   e.setAttribute('aria-pressed',String(selected));e.querySelector('.song-no').textContent=selected&&busy?'Ⅱ':e.dataset.no;
   e.setAttribute('aria-label',(selected&&busy?L("Pause ","暂停 ","暫停 "):L("Play ","播放 ","播放 "))+tracks[e.dataset.a.slice(7)][0]);
   e.disabled=muted()
  });
  panel.querySelectorAll('.skip').forEach(e=>e.disabled=muted());stamp()
 }
 function album(){
  view=true;
  const rows=list.map((k,i)=>btn('listen:'+k,'<span class="song-no">'+pad(i+1)+'</span><span>'+tracks[k][0]+'</span><small>'+format(tracks[k][1])+'</small>','song','data-no="'+pad(i+1)+L("\" aria-label=\"Play ","\" aria-label=\"播放 ","\" aria-label=\"播放 ")+esc(tracks[k][0])+'"')).join('');
  show(L("Original soundtrack","原创配乐","原創配樂"),'<section class="album"><div class="turntable">'+
   '<div class="now"><img alt=""><div><small data-status></small><h2 data-title aria-live="polite"></h2></div></div>'+
   L("<div class=\"score-seek\"><input type=\"range\" min=\"0\" step=\"0.1\" value=\"0\" data-score-pos aria-label=\"Track position\"><span data-elapsed></span></div>","<div class=\"score-seek\"><input type=\"range\" min=\"0\" step=\"0.1\" value=\"0\" data-score-pos aria-label=\"播放进度\"><span data-elapsed></span></div>","<div class=\"score-seek\"><input type=\"range\" min=\"0\" step=\"0.1\" value=\"0\" data-score-pos aria-label=\"播放進度\"><span data-elapsed></span></div>")+
   '<div class="deck">'+btn('skip:0',L("Previous","上一首","上一首"),'btn skip')+btn('playScore',L("Play","播放","播放"),'btn primary')+btn('skip:1',L("Next","下一首","下一首"),'btn skip')+'</div></div>'+
   volumeControl()+L("<p class=\"small\">Play any track. Close to return to the story.</p><div class=\"songs\">","<p class=\"small\">选择曲目试听。关闭后回到故事。</p><div class=\"songs\">","<p class=\"small\">揀首歌試聽。閂咗就返到故事。</p><div class=\"songs\">")+rows+'</div>'+acts(link('menu',L("Back to settings","返回设置","返設定")))+'</section>');
  update()
 }
 function play(id){
  if(!tracks[id]||muted())return;
  if(!preview){
   if(!isHome&&current&&playingAs==='story')bookmark={key:state,id:current.id,time:current.audio.currentTime};
   ambience?.pause();bed='';fx?.pause();Foley.cancel(true)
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
 return {init,sync,context,output,level,accent,dip,controls,change,album,back,play,transport,skip,previewing:()=>!!preview}
})();
