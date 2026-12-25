'use strict';
// Silent cuts carry all of the clues, whether sound is enabled or not.
const reels={
 9:[[9,'Hung Hom · Monday'],[11,'Yesterday · The burst pipe'],[9,'08:05 · The morning after']],
 11:[[11,'Sunday · 11:40'],[254,'In the service lift'],[11,'11:45 · Concert cancelled']],
 12:[[8,'Sunday · Noon at Gate C'],[12,'Monday · Yan calls the gate']],
 13:[[155,'The tunnel under construction'],[13,'One copper line · Two cities']],
 27:[[26,'The launch to Lei Yue Mun'],[27,'The quarry path · 09:00']],
 43:[[179,'Leaving the mahjong table'],[43,'The delivery street']],
 54:[[53,'Above the studio'],[54,'Victoria Harbour · 10:30']],
 63:[[62,'From Central Pier'],[63,'Lan Kwai Fong · 11:00']],
 81:[[80,'Garden Road'],[81,'The Super Peak Tram · 12:10']],
 102:[[102,'Causeway Bay · The fitting'],[253,'Sunday · Ada listens backstage'],[102,'Two cups · Two earpieces']],
 108:[[108,'The lowest road under the harbour'],[109,'The original copper line'],[108,'Hung Hom Tunnel · 14:00']],
 124:[[119,'The dressing room today'],[124,'Sunday · The first clap']],
 135:[[135,'The hearing · 15:45'],[252,'Paz joins Claude by video'],[135,'The view from the office']]
};
let dissolve=null;
function stopReel(){
 clearTimeout(dissolve);dissolve=null;
}
function runReel(){
 stopReel();
 if(isHome||!S||S.mode!=='read'||opts.still)return;
 const el=app.querySelector('.canvas'),frames=reels[currentArt];
 if(!el||!frames)return;
 let frameNo=0,stopped=false;
 const btnPause=document.createElement('button');
 btnPause.type='button';btnPause.className='transport';btnPause.textContent='Pause';
 btnPause.setAttribute('aria-label','Pause cinematic');
 const caption=document.createElement('span');caption.className='subtitle';caption.setAttribute('aria-hidden','true');
 el.appendChild(caption);el.insertAdjacentElement('afterend',btnPause);
 function tick(){
  if(!el.isConnected||stopped)return;
  if(panel.open||document.hidden){dissolve=setTimeout(tick,500);return}
  if(frameNo===frames.length){caption.remove();btnPause.remove();return}
  const [n,txt]=frames[frameNo++];
  paintScene(n);
  caption.textContent=txt;
  el.setAttribute('aria-label','View illustration · '+plates[n]);
  btnPause.textContent=frameNo===frames.length?'End':'Pause';
  btnPause.setAttribute('aria-label',frameNo===frames.length?'End cinematic':'Pause cinematic');
  if(useSurface&&frameNo<frames.length&&!navigator.connection?.saveData)fetch(path(frames[frameNo][0]),{priority:'low'}).then(r=>r.blob()).catch(()=>{});
  dissolve=setTimeout(tick,frameNo===frames.length?1900:3000);
 }
 btnPause.onclick=()=>{
  if(frameNo===frames.length){stopReel();caption.remove();btnPause.remove();return}
  if(!stopped){stopReel();stopped=true;btnPause.textContent='Play';btnPause.setAttribute('aria-label','Resume cinematic')}
  else{stopped=false;tick()}
 };
 tick()
}
