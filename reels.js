'use strict';
// Keep the page illustration first. The other view is always chosen by the reader.
// Each caption identifies its own place and time, including when the story cuts back.
let reels;
Locale.bind(()=>{reels={
 9:[[9,L("Monday · Hung Hom","星期一 · 红磡","星期一 · 紅磡")],[11,L("Sunday · The flood","星期日 · 场馆进水","星期日 · 紅館水浸")]],
 11:[[11,L("11:40 · The pipe bursts","11:40 · 水管爆裂","11:40 · 爆水喉")],[254,L("After the cancellation · The lift","取消演出后 · 货梯","取消演出之後 · 貨𨋢")]],
 12:[[12,L("Monday · Yan calls the gate","星期一 · 阿欣打给闸口","星期一 · 阿欣打去閘口")],[8,L("Sunday · Ice arrives at Gate C","星期日 · 冰送到C闸口","星期日 · 啲冰送到C閘口")]],
 13:[[13,L("1972 · The first call","1972年 · 第一通电话","1972年 · 第一個電話")],[155,L("Earlier · Building the tunnel","早些年 · 修建海底隧道","早幾年 · 起海底隧道")]],
 27:[[27,L("09:00 · The quarry path","09:00 · 石矿场小路","09:00 · 石礦場小路")],[26,L("Earlier · The boat to Lei Yue Mun","来时 · 去鲤鱼门的小艇","嚟嗰陣 · 去鯉魚門嘅街渡")]],
 43:[[43,L("The street below the market","市场楼下的街道","街市樓下條街")],[179,L("On the way down · Wing’s case","下楼时 · 荣叔的麻将箱","落樓嗰陣 · 榮叔個麻雀箱")]],
 54:[[54,L("10:30 · Victoria Harbour","10:30 · 维多利亚港","10:30 · 維多利亞港")],[53,L("Earlier · On the studio roof","刚才 · 录音室天台","頭先 · 錄音室天台")]],
 63:[[63,L("11:00 · Lan Kwai Fong","11:00 · 兰桂坊","11:00 · 蘭桂坊")],[62,L("On the way · Central Pier","途中 · 中环码头","途中 · 中環碼頭")]],
 81:[[81,L("12:10 · Up the Peak","12:10 · 缆车上山","12:10 · 搭纜車上山")],[80,L("Before boarding · Garden Road","上车前 · 花园道","上車前 · 花園道")]],
 102:[[102,L("Monday · Ada’s demonstration","星期一 · 阿达用茶杯示范","星期一 · 阿達用茶杯示範")],[253,L("Sunday · What Ada heard","星期日 · 阿达在后台听到的声音","星期日 · 阿達喺後台聽到嘅聲")]],
 108:[[108,L("14:00 · The lowest road","14:00 · 最底层的车道","14:00 · 最底嗰層行車線")],[109,L("Beside the road · The copper line","车道旁 · 那根铜线","行車線旁邊 · 嗰條銅線")]],
 124:[[124,L("Sunday · The first clap","星期日 · 第一声掌声","星期日 · 第一吓掌聲")],[119,L("Monday · Room 204","星期一 · 204号化妆间","星期一 · 204號化妝間")]],
 135:[[135,L("15:45 · The hearing","15:45 · 听证会","15:45 · 聆訊")],[252,L("Paz joins Claude by video","帕斯与方总视频连线","柏斯同方生視像連線")]]
}});

function shotButton(){
 const glyph='<svg aria-hidden="true" viewBox="0 0 22 18" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="6" y="1" width="15" height="12" rx="1"/><path d="M1 5v12h15M8 11l4-4 3 3 2-2 2 2"/></svg>';
 return btn('shots:1',glyph+L('2 shots','两幅画面','兩幅畫面'),'transport','aria-haspopup="dialog" aria-label="'+L('View the second shot','查看第二幅画面','睇第二幅畫面')+'"')
}
function showShots(index){
 const frames=reels[currentArt];
 if(!frames?.[index]||S.mode!=='read')return;
 // Keep the controls mounted while switching. The inactive shot is hidden even
 // on a slow connection, so a new caption can never accompany the wrong image.
 if(!panel.open){
   const views=frames.map(([n,caption],j)=>btn('close',pic(n,'',plates[n]),'gallery','data-frame="'+j+'" hidden aria-label="'+esc(L('Close illustration · ','关闭插图 · ','關閉插圖 · ')+plates[n])+'"')).join('');
   const controls=frames.map(([n,caption],j)=>btn('shots:'+j,pic(n)+'<span>'+esc(caption)+'</span>','shotChoice','aria-pressed="false"')).join('');
   show('', '<div class="viewer">'+views+'<div class="shotList" role="group" aria-label="'+L('Choose a shot','选择画面','揀畫面')+'">'+controls+'</div></div>',true);
   panel.querySelector('#panelTitle').setAttribute('aria-live','polite');
 }
 const viewer=panel.querySelector('.viewer');
 if(!viewer)return;
 viewer.querySelectorAll('[data-frame]').forEach((el,j)=>el.hidden=index!==j);
 viewer.querySelectorAll('.shotChoice').forEach((el,j)=>el.setAttribute('aria-pressed',String(index===j)));
 panel.querySelector('#panelTitle').textContent=frames[index][1]
}
function replayShot(n){
 if(!reels[n])return '';
 const [id,caption]=reels[n][1];
 return '<details class="otherShot"><summary>'+L('Second shot','第二幅画面','第二幅畫面')+' · '+esc(caption)+'</summary>'+pic(id,'wide',plates[id])+'</details>'
}
// Use the displayed plate, including decisions and reel cuts. Always pass
// the original chapter clock and place so a cut cannot inherit a flashback.
function sceneHeader(id,when,where){
 switch(id){
  // Sunday's concert and delivery. The flood scene spans 11:40–11:45.
  case 8: return [L('Sun 12:00','周日 12:00','星期日 12:00'),L('Gate C','C闸口','C閘口')];
  case 10: case 253: return [L('Sunday','星期日','星期日'),L('Backstage','后台','後台')];
  case 11: return [L('Sunday','星期日','星期日'),L('Hung Hom','红磡','紅磡')];
  case 254: return [L('Sunday','星期日','星期日'),L('Service lift','货梯','貨𨋢')];
  case 23: return [L('Sunday','星期日','星期日'),L('Lei Yue Mun','鲤鱼门','鯉魚門')];
  case 24: case 25: return [L('Sunday','星期日','星期日'),L('Gate C replay','C闸口录像','C閘口錄影')];
  case 202: return [L('Sunday','星期日','星期日'),L('Gate C','C闸口','C閘口')];

  // Earlier events. The tunnel construction shot predates the first call.
  case 155: return [L('Then','当年','當年'),L('Tunnel works','隧道施工','起隧道')];
  case 13: return ['1972',L('Harbour tunnel','海底隧道','海底隧道')];
  case 67: return [L('Years ago','多年前','多年前'),L('Stage door','后台入口','後台門口')];
  case 188: case 189: return [L('Years ago','多年前','多年前'),L('Dinner with Yan','和阿欣吃晚饭','同阿欣食晚飯')];
  case 192: return [L('Years ago','多年前','多年前'),L('Theatre car park','剧场停车场','劇院停車場')];

  // The photographs have no capture time in the record.
  case 75: return [L('Photo','照片','相片'),L('Committee room','委员会会议室','委員會會議室')];
  case 88: return [L('Photo','照片','相片'),L('Other Coliseum','另一座红馆','另一邊嘅紅館')];
  case 190: return [L('Photo','照片','相片'),L('Coliseum door','红馆房门','紅館房門')];

  // Travel and live calls retain the investigation clock.
  case 17: return [when,L('To Yau Tong','前往油塘','去油塘')];
  case 26: return [when,L('To Lei Yue Mun','前往鲤鱼门','去鯉魚門')];
  case 35: return [when,L('To Yau Ma Tei','前往油麻地','去油麻地')];
  case 44: case 53: return [when,L('Kwun Tong','观塘','觀塘')];
  case 61: case 62: return [when,L('Central Pier','中环码头','中環碼頭')];
  case 80: return [when,L('Garden Road','花园道','花園道')];
  case 81: case 82: case 83: case 84: return [when,L('Super Peak Tram','超级山顶缆车','超級山頂纜車')];
  case 92: return [when,L('Lan Kwai Fong','兰桂坊','蘭桂坊')];
  case 97: case 98: return [when,L('To Causeway Bay','前往铜锣湾','去銅鑼灣')];
  case 105: case 193: return [when,L('Yan backstage','阿欣在后台','阿欣喺後台')];
  case 187: return [when,L('Claude’s office','方总办公室','方生辦公室')];

  // The taxi has left the tunnel. These include both delivery decisions
  // and the batch result, as well as the scenes surrounding the puzzle.
  case 110: return [when,L('Hung Hom Coliseum','红馆','紅館')];
  case 111: case 112: case 113: case 114: case 115:
  case 194: case 195: case 212: return [when,L('Concrete plant','混凝土搅拌站','混凝土攪拌站')];
  case 116: return [when,L('Stage door','后台入口','後台門口')];
  case 119: return [when,L('Room 204','204号化妆间','204號化妝間')];

  // Only the archived views change day. Keep the live projection room
  // clock for the controls and the damaged recording.
  case 124: case 130: return [L('Sun 12:20','周日 12:20','星期日 12:20'),L('Room 204','204号化妆间','204號化妝間')];
  case 127: return [L('Sun AM','周日上午','星期日朝早'),L('Other Hung Hom','另一个红磡','另一個紅磡')];
  case 128: case 129: return [L('Sun 12:00','周日 12:00','星期日 12:00'),L('Other Coliseum','另一座红馆','另一邊嘅紅館')];
  case 214: return [L('Sun 12:20','周日 12:20','星期日 12:20'),L('Ada’s screen','阿达的屏幕','阿達個螢幕')];
  case 199: return [when,L('Coliseum stairs','红馆楼梯','紅館樓梯')];
  case 134: return [when,L('Glass lift','玻璃电梯','玻璃𨋢')];
  default: return [when,where]
 }
}
