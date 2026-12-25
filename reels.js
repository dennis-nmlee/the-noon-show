'use strict';
// Silent cuts carry all of the clues, whether sound is enabled or not.
let reels; Locale.bind(()=>{reels={
 9:[[9,L("Hung Hom · Monday","红磡 · 星期一","紅磡 · 星期一")],[11,L("Yesterday · The burst pipe","昨天 · 水管爆裂","尋日 · 爆水喉")],[9,L("08:05 · The morning after","08:05 · 第二天早上","08:05 · 第二朝")]],
 11:[[11,L("Sunday · 11:40","星期日 · 11:40","星期日 · 11:40")],[254,L("In the service lift","货梯里","貨𨋢入面")],[11,L("11:45 · Concert cancelled","11:45 · 演唱会取消","11:45 · 演唱會取消")]],
 12:[[8,L("Sunday · Noon at Gate C","星期日中午 · C闸口","星期日中午 · C閘口")],[12,L("Monday · Yan calls the gate","星期一 · 阿欣打给闸口","星期一 · 阿欣打去閘口")]],
 13:[[155,L("The tunnel under construction","海底隧道兴建时","起緊海底隧道嗰陣")],[13,L("One copper line · Two cities","一根铜线 · 两座城","一條銅線 · 兩座城")]],
 27:[[26,L("The launch to Lei Yue Mun","去鲤鱼门的小艇","去鯉魚門嘅街渡")],[27,L("The quarry path · 09:00","石矿场小路 · 09:00","石礦場小路 · 09:00")]],
 43:[[179,L("Leaving the mahjong table","离开麻将桌","離開麻雀枱")],[43,L("The delivery street","送货的街道","送貨嗰條街")]],
 54:[[53,L("Above the studio","录音室楼上","錄音室樓上")],[54,L("Victoria Harbour · 10:30","维多利亚港 · 10:30","維多利亞港 · 10:30")]],
 63:[[62,L("From Central Pier","从中环码头出发","由中環碼頭出發")],[63,L("Lan Kwai Fong · 11:00","兰桂坊 · 11:00","蘭桂坊 · 11:00")]],
 81:[[80,L("Garden Road","花园道","花園道")],[81,L("The Super Peak Tram · 12:10","超级山顶缆车 · 12:10","超級山頂纜車 · 12:10")]],
 102:[[102,L("Causeway Bay · The fitting","铜锣湾 · 试衣","銅鑼灣 · 試衫")],[253,L("Sunday · Ada listens backstage","星期日 · 阿达在后台听","星期日 · 阿達喺後台聽")],[102,L("Two cups · Two earpieces","两只杯子 · 两只耳机","兩隻杯 · 兩隻耳機")]],
 108:[[108,L("The lowest road under the harbour","海港下最深的车道","海港底最深嗰條路")],[109,L("The original copper line","最初的铜线","最早嗰條銅線")],[108,L("Hung Hom Tunnel · 14:00","红磡海底隧道 · 14:00","紅磡海底隧道 · 14:00")]],
 124:[[119,L("The dressing room today","今天的化妆间","今日嘅化妝間")],[124,L("Sunday · The first clap","星期日 · 第一声掌声","星期日 · 第一吓掌聲")]],
 135:[[135,L("The hearing · 15:45","听证会 · 15:45","聆訊 · 15:45")],[252,L("Paz joins Claude by video","帕斯与方总视频连线","柏斯同方生視像連線")],[135,L("The view from the office","从办公室望出去","由辦事處望出去")]]
}});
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
 btnPause.type='button';btnPause.className='transport';btnPause.textContent=L("Pause","暂停","暫停");
 btnPause.setAttribute('aria-label',L("Pause cinematic","暂停过场","暫停過場"));
 const caption=document.createElement('span');caption.className='subtitle';caption.setAttribute('aria-hidden','true');
 el.appendChild(caption);el.insertAdjacentElement('afterend',btnPause);
 function tick(){
  if(!el.isConnected||stopped)return;
  if(panel.open||document.hidden){dissolve=setTimeout(tick,500);return}
  if(frameNo===frames.length){caption.remove();btnPause.remove();return}
  const [n,txt]=frames[frameNo++];
  paintScene(n);
  caption.textContent=txt;
  el.setAttribute('aria-label',L("View illustration · ","放大插画 · ","放大插畫 · ")+plates[n]);
  btnPause.textContent=frameNo===frames.length?L("End","结束","結束"):L("Pause","暂停","暫停");
  btnPause.setAttribute('aria-label',frameNo===frames.length?L("End cinematic","结束过场","結束過場"):L("Pause cinematic","暂停过场","暫停過場"));
  if(useSurface&&frameNo<frames.length&&!navigator.connection?.saveData)fetch(path(frames[frameNo][0]),{priority:'low'}).then(r=>r.blob()).catch(()=>{});
  dissolve=setTimeout(tick,frameNo===frames.length?1900:3000);
 }
 btnPause.onclick=()=>{
  if(frameNo===frames.length){stopReel();caption.remove();btnPause.remove();return}
  if(!stopped){stopReel();stopped=true;btnPause.textContent=L("Play","播放","播放");btnPause.setAttribute('aria-label',L("Resume cinematic","继续播放过场","繼續播放過場"))}
  else{stopped=false;tick()}
 };
 tick()
}
