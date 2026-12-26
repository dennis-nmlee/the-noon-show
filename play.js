'use strict';
const app=document.querySelector('#app'), panel=document.querySelector('#panel');
const $=sel=>document.querySelector(sel), key='noon.hk.v1'+(ReadTest.active?'.study':''), pad=n=>String(n).padStart(2,'0');
const kinds=['read','after','challenge','result','fit','built','rule','ending','closed'];
let offline=false, recovered=false, cleanup=null, isHome=true, focusBefore, currentArt=8, ambience, fx, bed='', panelHistory=[];
let opts={sound:true,voices:true,city:true,effects:true,relaxed:false,still:matchMedia('(prefers-reduced-motion: reduce)').matches,large:false};
let gallery=[],S=null;
const savedIn=()=>ReadTest.isolated?sessionStorage:localStorage;
function read(k){
 try{return JSON.parse(savedIn().getItem(k))}catch(e){if(e.name!=='SyntaxError')offline=true;return undefined}
}
function put(k,v){
 try{savedIn().setItem(k,JSON.stringify(v));return true}catch{offline=true;return false}
}
function getPage(x=S){return story[x.c].pages[x.p]}
function validLog(log,c){return log&&typeof log==='object'&&!Array.isArray(log)&&Object.entries(log).every(([n,m])=>/^(?:[0-9]|1[0-4])$/.test(n)&&Number(n)<=c&&typeof m==='string')}
function validBuild(arr,n){return Array.isArray(arr)&&arr.length===3&&arr.every(j=>Number.isInteger(j)&&j>=0&&j<=3)&&arr.reduce((a,b)=>a+b,0)===n}
function valid(x){
 if(!x||x.v!==1||!Number.isInteger(x.c)||!story[x.c]||!Number.isInteger(x.p)||!getPage(x)||!kinds.includes(x.mode))return false;
 if(!x.flags||typeof x.flags!=='object'||!Object.values(x.flags).every(t=>typeof t==='boolean')||!Array.isArray(x.build)||x.build.length!==3||x.build.some(j=>!Number.isInteger(j)||j<0||j>3)||x.build.reduce((a,b)=>a+b,0)>3)return false;
 if(!Array.isArray(x.history)||x.history.length!==x.c||!x.history.every(h=>h&&Array.isArray(h.build)&&h.build.length===3&&h.flags&&h.log&&typeof h.log==='object'))return false;
 if(typeof x.log!=='object'||!x.log||!Object.values(x.log).every(t=>typeof t==='string'))return false;
 if(!validLog(x.log,x.c)||!x.history.every((h,i)=>validLog(h.log,i)&&validBuild(h.build,builds.filter(n=>n<=i).length)&&Object.values(h.flags).every(v=>typeof v==='boolean')))return false;
 if((x.mode==='fit'||x.mode==='built')&&(!builds.includes(x.c)||x.p!==8))return false;
 if(!validBuild(x.build,builds.filter(n=>n<x.c).length+Number(x.mode==='built')))return false;
 if(['rule','ending','closed'].includes(x.mode)&&(x.c!==14||x.p!==8))return false;
 if(['after','built'].includes(x.mode)&&!Number.isInteger(x.pick))return false;
 if(x.mode==='built'&&!x.build[x.pick]||['ending','closed'].includes(x.mode)&&!Number.isInteger(x.end))return false;
 if(x.mode==='after'&&!getPage(x)[2]?.choices?.[x.pick])return false;
 if((x.mode==='result'||x.mode==='challenge')&&!getPage(x)[2]?.game)return false;
 if(x.mode==='result'&&typeof x.msg!=='string')return false;
 if(x.mode==='built'&&!stations[x.pick])return false;
 if(['ending','closed'].includes(x.mode)&&(!endings[x.end]||!Number.isInteger(x.ep)||x.ep<0||x.ep>3))return false;
 return true
}
const last=read(key), spare=read(key+'.copy');
if(valid(last))S=last;
else if(valid(spare)){S=spare;recovered=true}
else if(last!==null||spare!==null)recovered=true;
if(S)migrateNotes(S);
let savedOpts=read(key+'.opts');
if(savedOpts)for(const k of Object.keys(opts))if(typeof savedOpts[k]==='boolean')opts[k]=savedOpts[k];
let unlocked=read(key+'.curtain');if(Array.isArray(unlocked))gallery=[...new Set(unlocked.filter(n=>Number.isInteger(n)&&endings[n]))];
// Store the most recently completed playthrough of each ending, independent of language.
const editions={};
function rememberEnding(s){
 if(!gallery.includes(s.end))gallery.push(s.end);
 editions[s.end]={flags:{...s.flags},build:s.build.slice()};
 put(key+'.editions',editions);
 put(key+'.curtain',gallery)
}
const earlier=read(key+'.editions');
for(let n=0;n<endings.length;n++){
 const run=earlier?.[n];
 if(run&&validBuild(run.build,3)&&run.flags&&typeof run.flags==='object'&&
   !Array.isArray(run.flags)&&Object.values(run.flags).every(v=>typeof v==='boolean')&&
   decide(Math.floor(n/3),run.flags,run.build)===n){
   editions[n]=run;
   if(!gallery.includes(n))gallery.push(n)
 }
}
// Recover the current completed route from old saves. Older unlocks only kept a title.
if(S?.mode==='closed'&&!editions[S.end])rememberEnding(S);
function save(){
 if(!S)return;
 if(put(key,S))put(key+'.copy',S);
}
function start(){
 heard.clear();
 S={v:1,mode:'read',c:0,p:0,flags:{},build:[0,0,0],history:[],log:{},task:{}};isHome=false;save();render()
}
function next(){
 S.mode='read';S.task={};delete S.pick;delete S.msg;
 if(S.p<8)S.p++;
 else if(S.c===14)S.mode='rule';
 else if(builds.includes(S.c)&&S.build.reduce((a,b)=>a+b,0)===builds.indexOf(S.c))S.mode='fit';
 else{
   S.history.push({flags:{...S.flags},build:[...S.build],log:{...S.log}});
   S.c++;S.p=0
 }
 save();render()
}
function rewind(c){
 if(c===0)return start();
 const h=S.history[c-1];
 S={v:1,mode:'read',c,p:0,flags:{...h.flags},build:[...h.build],log:{...h.log},history:S.history.slice(0,c),task:{}};
 isHome=false;save();render()
}
function esc(x){return String(x).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]))}
const paragraphs=x=>String(x).split('|').map(t=>'<p>'+esc(t)+'</p>').join('');
const path=n=>[171,239].includes(+n)?n+'.webp?v=17':'art/'+n+'.webp'+(n==='head'?'':[37,39,41,42,48,79,103,178,220,256,265].includes(n)?'?story=12':[23,32,81,110,133,177,179,183,198,213,240].includes(n)?'?story=11':n===159?'?story=10':'?story=8');
function scenePicture(c,p,f) {
 // A blank slip in the control room and a successful time check need different reactions.
 if(c===9&&p===5&&f.trap===false)return 260;
 return 9*(c+1)+p
}
function resultPicture(c,f) {
 if(c===1&&!f.relay)return 263;
 if(c===4&&!f.unit)return 259;
 if(c===6&&!f.deal)return 261;
 if(c===9&&!f.trap)return 264;
 if(c===14&&!f.audit)return 262;
 if(c===5&&!f.route)return 257;
 if(c===3&&!f.tiles)return 266;
 if(c===10)return f.bell?256:265;
 if(c===13&&!f.feed)return 258;
 return results[c]
}
const pic=(n,cls='',alt='')=>'<img class="'+cls+'" src="'+path(n)+'" alt="'+esc(alt&&plates[n]?plates[n]:alt)+'">';
const icon=id=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+({
 music:'<path d="M9 17V6l11-2v11M9 9l11-2"/><ellipse cx="5.9" cy="17.9" rx="3.1" ry="2.5"/><ellipse cx="16.9" cy="15.9" rx="3.1" ry="2.5"/>',
 menu:'<path d="M3 8h18M3 16h18"/>',
 book:'<path d="M4 3h14a2 2 0 0 1 2 2v16H6a2 2 0 0 1-2-2zM4 18q0-2 2-2h14M8 3v13M16 3v7l-2-1.5L12 10V3"/>',
 muted:'<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5"/>',
 sound:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9q2.5 3 0 6m3-9q5 6 0 12"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',
 gear:'<path d="M3 6h8m5 0h5M3 18h3m5 0h10M3 12h11m5 0h2"/><circle cx="13" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>'
})[id]+'</svg>';
function btn(action,label,cls='btn',attr=''){return '<button type="button" data-a="'+action+'" class="'+cls+'" '+attr+'>'+label+'</button>'}
const go=(label,action='next')=>btn(action,label,'btn primary');
const tool=(k,svg,title)=>btn(k,icon(svg),'','aria-label="'+title+'" title="'+title+'"');
const strip=(a)=>'<div class="strip">'+a.map(n=>pic(n)).join('')+'</div>';
const title=(t)=>'<h1 tabindex="-1">'+esc(t)+'</h1>';
function paySlips(t){
 const [intro,...rest]=t.split('|');
 return copy(intro)+L("<div class=\"printout\" role=\"group\" aria-label=\"One stagehand’s bookings on Sunday\">","<div class=\"printout\" role=\"group\" aria-label=\"一名舞台工人星期日的排班记录\">","<div class=\"printout\" role=\"group\" aria-label=\"一位舞台工友星期日嘅更表\">")+
   L("<div><time>11:45</time><strong>Shift 7041</strong><span>Stage crew · Cancelled</span></div>","<div><time>11:45</time><strong>班次7041</strong><span>舞台工作 · 已取消</span></div>","<div><time>11:45</time><strong>更次7041</strong><span>舞台工作 · 已取消</span></div>")+
   L("<div><time>12:17</time><strong>Shift 7041</strong><span>Live sound · HK$480</span></div></div>","<div><time>12:17</time><strong>班次7041</strong><span>现场声音 · 480港元</span></div></div>","<div><time>12:17</time><strong>更次7041</strong><span>現場聲音 · 480港元</span></div></div>")+copy(rest.join('|'))
}
const copy=(t)=>'<div class="storytext">'+paragraphs(t)+'</div>';
const acts=(s)=>'<div class="actions">'+s+'</div>';
const link=(a,s)=>btn(a,s,'link');
const mark=t=>'<div class="mark">'+esc(t)+'</div>';
// A location is heard once per visit. Repaints, menu changes and a resumed
// tab must not keep re-triggering the same passing horn or piece of dialogue.
const heard=new Set();
const moments={18:'port',36:'tiles',99:'cable',108:'tunnel'};
const streets=['','','works','', 'cable','port','','','cable','','','','','',''];
function cue(clip='click'){Foley.hit(clip)}
let fadeCity=0;
function leaveCity(){
 if(!bed)return;
 bed='';
 const a=ambience;
 clearTimeout(fadeCity);
 if(!a?.trim||!opts.sound||!opts.city||document.hidden){a?.pause();return}
 const p=a.trim.gain,t=a.trim.context.currentTime;
 p.cancelScheduledValues(t);p.setValueAtTime(p.value,t);p.linearRampToValueAtTime(0,t+.15);
 fadeCity=setTimeout(()=>{if(!bed)a.pause()},175)
}
function atmosphere(){
 Score.sync();
 if(!opts.effects||!opts.sound||document.hidden)Foley.cancel(true);
 if(!opts.sound||!opts.effects||document.hidden||Score.previewing())fx?.pause();
 const here=!isHome&&S.mode==='read'&&opts.sound&&opts.city&&!document.hidden&&!Score.previewing();
 const clip=here&&(moments[currentArt]||(S.p===0&&streets[S.c]));
 const tag=clip?S.c+'-'+clip:'';
 if(!tag||tag!==bed)leaveCity();
 if(!tag||heard.has(tag))return;
 if(!ambience)ambience=Score.output('city');
 const a=ambience;clearTimeout(fadeCity);
 if(a.trim)a.trim.gain.cancelScheduledValues(a.trim.context.currentTime);
 bed=tag;heard.add(tag);
 a.loop=false;Score.level(a,({tiles:.75,tunnel:.69,port:.27})[clip]||.4);
 a.src='audio/'+clip+'.mp3';
 a.play().catch(()=>{if(bed===tag){bed='';heard.delete(tag)}})
}
function look(){
 document.body.classList.toggle('large',opts.large);
 document.body.classList.toggle('still',opts.still);
 document.body.classList.toggle('film',!opts.still);
}
function home(){
 const sub=S?L("Resume · ","继续 · ","繼續 · ")+(S.mode==='closed'?L("Curtain call","谢幕","謝幕"):S.mode==='ending'?L("Finale","终场","終場"):story[S.c].place):L("Begin the story","开始故事","開始故事");
 return '<div class="shell titlepage"><div class="plate">'+pic('head','hero',L("A scarlet cable car crosses a second Hong Kong. An inverted arena hangs above the harbour.","红色缆车划过另一个香港。倒金字塔形的体育馆悬在海港上方。","架紅色纜車橫過另一個香港。倒金字塔形嘅體育館懸喺海港上面。"))+
 '</div><div class="page"><div class="copy">'+mark(L("Hong Kong   /   18 August","香港   /   8月18日","香港   /   8月18日"))+
 L("<h1 class=\"movie\" tabindex=\"-1\"><span><em>The</em>Noon<br>Show</span><b class=\"seal\" lang=\"zh-Hant\" aria-hidden=\"true\">午場</b></h1>","<h1 class=\"movie han\" tabindex=\"-1\"><span>午场</span><em lang=\"en\">The Noon Show</em></h1>","<h1 class=\"movie han\" tabindex=\"-1\"><span>午場</span><em lang=\"en\">The Noon Show</em></h1>")+
 L("<p class=\"pitch\">The concert was cancelled. Sixty-three workers say they did the job anyway. Who owes them a day’s pay?</p>","<p class=\"pitch\">演唱会取消了，63个工人却都说那天照常开了工。这一天的工钱，该谁给？</p>","<p class=\"pitch\">場演唱會取消咗，63個工友就話嗰日照樣有開工。嗰日份糧，邊個出？</p>")+
 acts(go(sub,'begin')+(S?'<div class="resume-links">'+link('recap',L("Story so far","前情回顾","前情提要"))+link('new',L("New investigation","重新调查","重新調查"))+'</div>':''))+
 Locale.picker()+'<div class="foot">'+btn('toggle:sound',icon(opts.sound?'sound':'muted')+L("Sound ","声音 · ","聲音 · ")+(opts.sound?L("on","开","開"):L("off","关","關")),'')+
 btn('guide',L("How to play","游戏指南","點樣玩"),'')+tool('album','music',L("Soundtrack","原声音乐","原聲音樂"))+tool('menu','gear',L("Settings and credits","设置与制作名单","設定同製作名單"))+'</div></div></div></div>';
}
// One full-size surface per scene. Decode from the original URL so a rapid page turn cannot leave a stale blob URL in WebKit.
// Local copies and browsers without bitmap decoding keep the native image path.
const useSurface=/^https?:$/.test(location.protocol)&&typeof Image.prototype.decode==='function'&&typeof AbortController==='function';
let frameRequest=null,sceneNumber=0;
function releaseScene(){
 frameRequest?.abort();frameRequest=null;
 const board=app.querySelector('canvas.sceneArt');
 if(board){board.width=1;board.height=1}
}
function sceneArt(n){
 sceneNumber=n;
 return useSurface?'<canvas width="504" height="333" class="sceneArt" role="img" aria-label="'+esc(plates[n])+'"></canvas>':pic(n,'',plates[n])
}
function paintScene(n){
 const panel=app.querySelector('.canvas'),surface=panel?.querySelector('canvas.sceneArt');
 if(!panel)return;
 sceneNumber=n;
 panel.setAttribute('aria-label',L("View illustration · ","放大插画 · ","放大插畫 · ")+plates[n]);
 if(!surface){
   const im=panel.querySelector('img');
   if(im&&im.getAttribute('src')!==path(n)){im.src=path(n);im.alt=plates[n];im.getAnimations?.().forEach(a=>{a.cancel();a.play()})}
   return
 }
 if(surface.dataset.art===String(n))return;
 frameRequest?.abort();const request=new AbortController();frameRequest=request;
 const signal=request.signal;
 surface.dataset.art=String(n);surface.setAttribute('aria-label',plates[n]);surface.removeAttribute('data-painted');
 surface.width=surface.width;
 surface.ready=(async()=>{
  let bmp;
  try{
    bmp=new Image();bmp.decoding='async';bmp.src=path(n);
    const cancel=()=>bmp.removeAttribute('src');
    signal.addEventListener('abort',cancel,{once:true});
    try{await bmp.decode()}finally{signal.removeEventListener('abort',cancel)}
    if(signal.aborted||!surface.isConnected)return;
    surface.width=bmp.width;surface.height=bmp.height;
    const brush=surface.getContext('2d',{alpha:false});
    if(!brush)throw Error('canvas');
    brush.drawImage(bmp,0,0);surface.dataset.painted=String(n);
    surface.getAnimations?.().forEach(a=>{a.cancel();a.play()})
  }catch{
   if(!signal.aborted&&surface.isConnected)surface.outerHTML=pic(n,'',plates[n])
  }finally{bmp=null}
 })()
}

const endLabel=()=>L("The End","剧终","劇終");
function endCard(){
 // The suspended apron and roof truss echo the Coliseum on the opening page.
 return '<span class="end-card" aria-hidden="true">'+
   '<span class="end-title">'+L('<i>The</i> End','剧终','劇終')+'</span>'+
   '<span class="end-emblem"><svg viewBox="0 0 84 36" width="84" height="36" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.4">'+
   '<path d="M4 9 42 2l38 7-19 16-19 5-19-5Z M4 9l38 9 38-9 M42 18v12 M19 12l10 14 M65 12 55 26 M31 15l5 13 M53 15l-5 13 M28 27v6h28v-6 M16 33h52"/></svg></span></span>'
}
function frame(n,html,where,time,foot,progress,alt,extra=''){
 currentArt=n;
 [time,where]=sceneHeader(n,time,where);
 const pair=S.mode==='read'&&reels[n];
 const byline=S.mode==='closed'?'<em>'+L('The Noon Show','午场','午場')+'</em>':
  '<span class="clock">'+time+'</span><span class="mark">'+esc(where)+'</span>';
 return '<div class="shell '+extra+'"><div class="plate"><header class="top"><div class="where">'+byline+'</div><div class="right">'+
 tool('toggle:sound',opts.sound?'sound':'muted',opts.sound?L("Mute sound","静音","靜音"):L("Enable sound","开启声音","開聲"))+tool('journal','book',L("Casebook","调查手册","調查手冊"))+tool('menu','menu',L("Menu","菜单","選單"))+'</div></header>'+
 (pair?'<div class="shotstage">':'')+btn('zoom',sceneArt(n)+(S.mode==='closed'?endCard():''),'canvas',L("aria-label=\"View illustration · ","aria-label=\"放大插画 · ","aria-label=\"放大插畫 · ")+esc(plates[n]||alt)+'"')+(pair?shotButton()+'</div>':'')+
 '<div class="track"><i style="width:'+progress+L("%\"></i></div><div class=\"folio\"><em>The Noon Show</em><span>","%\"></i></div><div class=\"folio\"><em>午场</em><span>","%\"></i></div><div class=\"folio\"><em>午場</em><span>")+esc(foot)+'</span></div></div>'+
 '<div class="page"><section class="copy">'+html+'</section></div></div>'
}
const phrase=(t,f)=>typeof t==='function'?t(f):t;
function trait(i,f){
 if(i===0){if(f.selfReport)return L("Answerable","有担当","有擔當");if(f.ownFault)return L("Candid","坦诚","坦白");if(f.signRisk)return L("Daring","大胆","夠膽");if(f.declare)return L("Forthright","直率","直率");if(f.personal)return L("Curious","好奇","好奇")}
 if(i===1&&f.coSign)return L("Unburdened","释然","釋懷");
 if(i===1&&f.deal)return L("Trusting","信任","信任");
 if(i===2&&f.tracePour)return L("Vindicated","扬眉吐气","揚眉吐氣");
 if(i===3&&f.market)return L("Intrigued","好奇","好奇");
 if(i===4&&f.apprentice)return L("Delighted","欣喜","開心");
 if(i===5&&f.engineerCredit)return L("Ambitious","有抱负","有抱負");
 if(i===6&&f.signDesk)return L("Wary","警觉","警覺");
 if(i===7&&f.feed)return L("Vulnerable","脆弱","脆弱");
 return cast[i][3]
}
function person(i){return btn('cast:'+i,pic(i)+'<span><b>'+cast[i][0]+'</b><small>'+cast[i][2]+' · '+trait(i,S.flags)+'</small></span>','nameplate')}
function storyLinks(c,p){
 const prev=p>0?[c,p-1]:c?[c-1,8]:null;
 return L("<nav class=\"story-tools\" aria-label=\"Story help\">","<nav class=\"story-tools\" aria-label=\"故事导览\">","<nav class=\"story-tools\" aria-label=\"故事導覽\">")+(prev?link('read:'+prev.join('-'),L("Previous scene","上一幕","上一幕")):'')+link('recap',L("Story so far","前情回顾","前情提要"))+'</nav>'
}
function openingNum(c,p){return pad(c+1)+' / '+story[c].title}
function sceneText(c,p,prose,f,b){
 const renderText=c===14&&p===4?paySlips:copy;
 let text=phrase(prose,f);
 if(c===14&&p===0&&b[1]>=2){
   if(!f.cable)text+='|'+L("By phone from the pier, the technician plays the other Kit’s follow-up statement. It fills the gaps for today. A wider audit still needs his first reading of the log.","码头技术员在电话里播放了另一个阿杰补录的证词。今天的听证会可以采信。要查往年的账，仍须有他第一次宣读记录的原声。","碼頭個技術員喺電話度播返另一個阿傑補錄嗰段口供。今日聆訊用得，但要查舊帳，仍然要有佢第一次讀紀錄嗰段原聲。");
   if(!f.splice)text+='|'+L("Paz sends the pier the clicks and clock readings he saved from Room 204 and the TV broadcast. The technician phones back. “I lined them up with the 11:45 signal. The clicks in the room come first.” No private voices left the booth.","帕斯把先前从204室和电视转播录音中截取的水壶声和时间读数发到码头。技术员回电说：“按11:45的报时信号对齐了。204室先响。”没有一句私下的谈话传出录音间。","柏斯將之前喺204室同電視直播錄音剪低嗰兩段水煲聲，連埋時間紀錄傳去碼頭。技術員打返嚟話：「我跟11:45報時訊號對齊咗。204室先響。」私底下講嗰啲嘢，一句都冇傳出去。");
 }
 if(c===14&&p===8){
   const lines=text.split('|');
   lines.splice(2,0,attendance(f,b));
   text=lines.join('|')
 }
 if(c===14&&p===1){
   const lines=text.split('|');
   lines.splice(-1,0,iceAccount(f,b));
   text=lines.join('|')
 }
 return renderText(text)
}
// The other office can rule out payment. Attendance needs local evidence.
function attendance(f,b){
 if(f.roomOrder)return L("You check the private list attached to Yan’s socket order. All three signed in at Room 204.","你核对了插座使用许可所附的保密名单。三个人都在204室签过到。","你對返插座許可單附住嗰份保密名單，三個人都喺204室簽過到。");
 if(f.clipLodge)return L("You and the crew’s representative put on headphones and unlock the case. You check three names on the roll call. All three answered in Room 204. You turn both keys again.","你和工人代表戴上耳机，打开上锁的箱子，核对点名录音。三个人都在204室答了到。你们各自转动钥匙，重新锁好。","你同工友代表戴上耳筒，開鎖對返點名錄音。三個人都喺204室應過到。你哋一人一條鎖匙，鎖返個箱。");
 if(f.deal)return L("You check the three local claim numbers against Yan’s signed statement. She had all three in Room 204.","你拿三个本地索赔编号核对阿欣签过字的证词。她确认三个人都在204室。","你攞三個本地索償編號對返阿欣簽過名份口供。佢確認三個人都喺204室。");
 if(b[0]>=2)return L("You ring the wage desk at the pier. One clerk reads the three claim numbers. The other checks the statements. All three worked in Room 204.","你打给码头的工资核对处。一名职员念出三个索赔编号，另一人核对出勤证词。三人都在204室工作过。","你打去碼頭核薪處。一個職員讀出三個索償編號，另一個對返出勤口供。三個人都喺204室做過嘢。");
 if(record(f,b).witness)return L("The representative picked out all three in the five frames. A witness can confirm the link between the theatres. The committee will accept that as proof of attendance. The producer still wants a written record for a private settlement.","工人代表从五帧画面中认出了这三人，还有证人能确认两座剧场当时接通了。委员会认可这份出勤证明。要私下和解，制作人仍要求有书面记录。","工友代表喺五格畫面認得晒三個人，仲有證人確認當時兩邊駁通咗。委員會接受呢份出勤證明。要私下和解，製作人仲要書面紀錄。");
 if(f.feed)return L("You and the representative recognised all three on the monitor. To accept those pictures as proof of attendance, the committee needs both ends of the link confirmed on the record. You couldn’t get that last check.","你和工人代表都在监视器上认出了这三个人。委员会要用画面证明出勤，还得有两边的证词，确认当时接通了专线。你没能凑齐这份证明。","你同工友代表喺個芒度認得晒嗰三個人。委員會要用畫面證明佢哋開過工，仲要有齊兩邊嘅證供，確認當時駁通咗條線。你未攞齊。");
 return L("That settles who got paid on the other side. The offer proves the three here took the job. You still need someone to confirm they were in Room 204.","另一边的钱付给了谁，已经清楚了。这边三个人接了活，聘用单上有记录。可还得有人证明他们当时确实在204室。","另一邊筆錢畀咗邊個，清楚喇。呢邊三個接咗份工，張聘用單寫明。但仲要有人證實佢哋當時真係喺204室。");
}
// A departure stamp can corroborate the driver but cannot replace the original for an audit.
function iceAccount(f,b){
 const cleared=record(f,b).delivery;
 if(!cleared){
   const missing=f.relay?L("The last block went down at 11:16. The gate slips show what arrived. Can anyone verify that the whole tonne was loaded before cancellation?","最后一块冰在11:16上车。闸口磅单只能说明送到了多少。谁能证明停演之前已经装足了一吨？","最後嗰磚冰11:16上車。閘口張磅單淨係話到畀我哋知送咗幾多。邊個可以證明停騷之前已經裝夠一噸？"):L("The driver wrote 11:16. Nobody has confirmed that loading time.","司机写的是11:16，装车时间还没有旁证。","司機填咗11:16，仲未有旁證。");
   return missing+(f.bank?L(" Claude releases the undisputed amount. The rest of the price of the ice stays on hold.","方总先批了没有争议的款项。冰钱的余款暂缓支付。","方生先批咗冇爭議嗰部分。冰錢條尾數要等吓。"):L(" The producer is still holding back the price of the ice.","制作人还扣着这批冰的钱。","製作人仲扣住筆冰錢。"))
 }
 const check=f.docket?L(" The signed receipt matches both weights.","签收单和两次过磅的差额吻合。","簽收單同兩次過磅差嗰個數對得上。"):f.brine?L(" Wing signed for all four rows.","荣叔签字确认了四排冰的出冰时间。","榮叔簽名確認晒四排冰嘅出冰時間。"):L(" The mechanic checked both cartloads against the order.","维修师傅对照订单核实了两趟手推车运的数量。","維修師傅對過張單，核實咗兩轉手推車送嘅數量。");
 const source=f.relay?L("The factory replay confirms 11:16. The gate slips show a tonne arrived.","冰厂回放证实了11:16的装车时间。闸口磅单也对得上一吨。","冰廠重播證實11:16裝完車，閘口張磅單對得上一噸。"):f.melt&&f.tracePour?L("The builder’s file includes the plant’s stamped exit pass. The loaded lorry left at 11:18, two minutes after the driver says he finished.","施工队的单据里有冰厂盖章的出门证。满载的货车11:18离厂，距离司机报的装完车时间只有两分钟。","工程公司份文件有張冰廠蓋印嘅出閘紙。架車載住冰11:18出廠，啱啱係司機話裝完車嘅兩分鐘之後。"):L("After retracing the cart’s two trips, the mechanic asks the plant for its gate log. There’s the loaded lorry, leaving at 11:18. It was on the road well before the cancellation.","维修师傅重走了两趟手推车路线，又向冰厂要了门卫记录。载着冰的车11:18就出厂了，早于停演通知。","維修師傅跟手推車條路行咗兩轉，再問冰廠攞閘口紀錄。架車載住冰11:18就出咗廠，早過停騷通知。");
 return source+check+L(" Claude clears Rook’s invoice for payment by the producer. She texts you. “Just in time for the crane payment.”","方总核准了阿珞的账单，交给制作人付款。她发来短信。“刚好赶上交吊车的分期款。”","方生批咗阿珞張單，交畀製作人找數。佢傳短訊嚟。「啱啱趕得切供吊機。」");
}
function scene(){
 let {c,p,mode,flags:f,build:b,pick}=S,chapter=story[c],[label,prose,meta={}]=getPage(),n=scenePicture(c,p,f);
 let content='',heading=openingNum(c,p),where=chapter.place,time=chapter.time,foot=L("Chapter ","第","第")+pad(c+1)+L('   /   15','章   /   15','章   /   15'),chapterProgress=(c*9+p+1)/135*100;
 const act=body=>acts(body);
 if(mode==='fit'||mode==='built')time=investigationTime[9*(c+1)+8];
 if(mode==='challenge')return frame(n,'<div id="puzzle"></div>',where,time,heading,chapterProgress,label,'puzzling');
 if(mode==='read'){
   const choice=meta.choices;
   let commands=choice?choice.map(([text],i)=>btn('pick:'+i,'<span class="no">'+(i?'B':'A')+'</span>'+esc(text),'btn option')).join(''):
   meta.game?go(verbs[c],'game'):go(p<8?L("Continue","继续","繼續"):c===14?L("Consider the ruling","考虑裁决方案","考慮裁決方案"):builds.includes(c)?L("Take the call from the pier","接听码头来电","接碼頭打嚟嘅電話"):L("Next · ","下一站 · ","下一站 · ")+story[c+1].place);
   if(p===8)commands+=link('note:'+c,L("Field note · ","走访笔记 · ","走訪筆記 · ")+chapter.note[0]);
   content=title(label)+(Number.isInteger(meta.who)?person(meta.who):'')+sceneText(c,p,prose,f,b)+act(commands)+storyLinks(c,p)
 }else if(mode==='after'){
   let row=meta.choices[pick];n=branches[c]+pick;heading=L("Your decision","你的决定","你嘅決定");label=row[0];
   content=title(label)+person(row[3])+copy(phrase(row[2],f))+act(go(L("Continue","继续","繼續"))+(p===8?link('note:'+c,L("Read field note","阅读走访笔记","睇走訪筆記")):''));
 }else if(mode==='result'){
   if(c===8&&f.cable)label=L("Every word on tape","一字不漏","一隻字都冇漏");
   n=resultPicture(c,f);heading=f[games[c]]?L("Evidence confirmed","已核实的证据","核實咗嘅證據"):L("What you still know","目前能确定的事","而家肯定到嘅事");content=title(label)+copy(localFinding(S.msg))+act(go(L("Continue","继续","繼續")))+storyLinks(c,p)
 }else if(mode==='fit'){
   n=255;where=L("Pier · Morning photo","码头 · 早上的照片","碼頭 · 朝早張相");heading=L("Pier office · ","码头办公室 · ","碼頭辦事處 · ")+[L("Morning","上午","朝早"),L("Midday","中午","中午"),L("Afternoon","下午","下晝")][builds.indexOf(c)];
   label=L("Help the crew","给工人搭把手","幫工友一把");
   content=title(label)+L("<p>Claude sends a picture of the three booths before work began. His team has time for one job. Tell him which service the crew need most. Check your evidence if you’re unsure.</p>","<p>方总发来一张开工前拍的照片，三个摊位都在里面。他的人只够做一件事。工人最需要什么服务？拿不准的话，先看看证据。</p>","<p>方生傳咗張開工前影嘅相過嚟，三個攤位都影齊。佢班人淨係夠時間做一樣嘢。工友最需要邊樣服務？未諗掂就睇吓手上啲證據先。</p>")+act(stations.map(([name,about,...steps],i)=>btn('build:'+i,pic(roomImg(i,b[i]+1))+'<span>'+(b[i]?L("Improve ","扩充","擴充"):L("Open ","开设","開設"))+name.toLowerCase()+'<small>'+esc(b[i]?steps[b[i]]:about).replaceAll('|','<br>')+'</small></span>','btn tile')).join('')+link('evidence',L("Check your evidence","查看证据","睇證據")));
 }else if(mode==='built'){
   n=roomImg(pick,b[pick]);where=L("The ferry bays","码头的三个摊位","碼頭三個攤位");heading=L("Pier office · ","码头办公室 · ","碼頭辦事處 · ")+['',L("Open","已开设","已開設"),L("Expanded","已扩充","已擴充"),L("Independent","独立运营","獨立運作")][b[pick]];label=stations[pick][0];
   content=title(label)+copy(stations[pick][1+b[pick]])+act(go(L("Next · ","下一站 · ","下一站 · ")+story[c+1].place)+link('pier',L("Visit the pier office","去码头办公室看看","去碼頭辦事處睇吓")))
 }else if(mode==='rule'){
   n=143;time='15:59';where=L("Hung Hom","红磡","紅磡");heading=L("The last minute","最后一分钟","最後一分鐘");label=L("Who speaks for the crew?","谁替工人说话？","邊個幫工友出聲？");
   content=title(label)+copy(L("The producer still owes money for Sunday’s applause. At four the TV station will pay him unless the committee intervenes. Your report can persuade them to hold money back, but you can’t order him to pay.|Choose a proposal to see how your evidence affects it. You can still change your mind. The video stays sealed.","制作人还欠着星期日的掌声报酬。除非理赔委员会出面，否则电视台四点就会把钱付给他。你的报告可以说服委员会暂扣一笔款，但你无权命令制作人付钱。|先选个方案，看看手里的证据够不够。签字前还可以改主意。录像会继续封存。","製作人仲爭住星期日嗰筆拍手費。除非理賠委員會出面，否則電視台四點就會過數畀佢。你份報告可以說服委員會扣起一筆錢，但係你冇權叫製作人一定要畀錢。|揀個方案先，睇吓手上啲證據夠唔夠。未簽名都仲可以改。段片會繼續封存。"))+
    act(rulings.map((r,i)=>btn('preview:'+i,pic(i+168)+esc(r[0]),'btn tile')).join('')+link('record',L("Review your evidence","复核证据","翻查證據")))
 }else if(mode==='ending'){
   let e=endings[S.end];n=(24+S.ep)*9+S.end;where=L("Hong Kong","香港","香港");time=S.ep===0?L("From 16:00","16:00起","16:00起"):L("Later","后来","之後");heading=L("Final scene   /   ","终场   /   ","終場   /   ")+(S.ep+1)+L(" of 4"," / 4"," / 4");label=e[0];foot=L("The decision   /   ","裁决   /   ","裁決   /   ")+rulings[Math.floor(S.end/3)][0];
   content=title(label)+copy(finalScene(S,e[1+S.ep]))+(S.ep===3?L("<aside class=\"details decision-note\"><b>What your choice changed</b>","<aside class=\"details decision-note\"><b>你的选择改变了什么</b>","<aside class=\"details decision-note\"><b>你嘅選擇改變咗啲乜</b>")+paragraphs(endingWhy(S))+'</aside>':'')+act(go(S.ep===3?L("Curtain call","谢幕","謝幕"):L("Continue","继续","繼續"),'ep'))
 }else if(mode==='closed'){
   n=(27*9+S.end);heading=L("Curtain call","谢幕","謝幕");time=L("Later","后来","之後");where=L("Hong Kong","香港","香港");label=endings[S.end][0];
   foot=heading;
   content='<h1 tabindex="-1" aria-label="'+esc(endLabel()+' · '+label)+'">'+esc(label)+'</h1>'+copy(L("You chose to ","你选择","你揀咗")+[L("publish your findings","公开调查结果","公開調查結果"),L("negotiate in private","私下协商","私下和解"),L("ask for another broadcast","申请再直播一次","申請再直播一次")][Math.floor(S.end/3)]+L(". ","。","。")+[L("All 63 have their full pay. The committee reopened twelve years of shows.","63人都拿到了全额报酬。委员会重查过去十二年的演出。","63個人全部收足錢。委員會翻查過去十二年嘅演出。"),L("Everyone has their full Sunday pay. No earlier shows were reopened.","所有人都拿到了星期日的全额报酬。以前的演出没有重查。","個個都收足星期日嗰份工錢。之前啲騷就冇翻查。"),L("The 61 still owed money must file individual claims.","还有61人没领齐工钱，得分别提出索赔。","仲有61個人未收足工錢，要逐個提出索償。"),L("All 63 were paid by closing time. They share a single credit.","下班前，63人都领到了钱。字幕上只有一个集体署名。","收工前，63個人都收到錢。字幕淨係出咗個集體名。"),L("After six weeks all 63 received their wages. The credits never changed.","六个星期后，63人都拿到了工资。字幕一直没改。","六個星期後，63個人都出咗糧。字幕一路冇改。"),L("The staff made a loan. Sunday’s wages are still in dispute.","职员借了笔钱给工人。星期日的工钱仍有争议。","班職員借咗筆錢畀工友。星期日嗰份糧仲未傾掂。"),L("All 63 were paid for both performances.","两场的报酬，63人都领齐了。","兩場嘅工錢，63個人都收足。"),L("The tram show paid a new fee. Sunday’s debt is still open.","电车上的那场演出另付了酬劳。星期日的欠款仍未结清。","電車嗰場騷另外畀咗錢。星期日嗰筆數仲未清。"),L("Only the archive was paid for the repeat. Sunday’s claim remains open.","重播费只付给了档案馆。星期日的索赔仍未结案。","重播費淨係畀咗檔案館。星期日嘅索償仲未結案。")][S.end])+'<div class="storytext"><p class="small">'+gallery.length+L(" of nine endings seen. Your casebook keeps each ending you uncover.</p></div>"," / 9 个结局已解锁。调查手册里可以重温每个看过的结局。</p></div>"," / 9 個結局睇過。調查手冊入面可以重溫睇過嘅結局。</p></div>")+act(
    go(L("What shaped this ending?","为什么是这个结局？","點解會係呢個結局？"),'outcome')+btn('retry',L("Reconsider the ruling","重新考虑裁决","再諗吓點裁決"))+btn('chapters',L("Replay from a chapter","选择章节重玩","揀一章重玩"))+link('archives',L("Visit the reading room","去阅览室","去閱覽室"))+link('home',L("Return to title","回到首页","返首頁")))
 }
 return frame(n,mark(heading)+content,where,time,foot,chapterProgress,label,mode==='closed'?'curtain':mode==='read'&&c===0&&p===0?'opening':'')
}
function leave(){
 releaseScene();
 if(cleanup)cleanup();cleanup=null;
}
function render(){
 leave();look();
 const warning=offline?L("Saving is unavailable in this browser. Keep this tab open.","这个浏览器无法保存进度。请保持当前页面打开。","呢個瀏覽器儲存唔到進度。請唔好閂呢個分頁。"):recovered?(S?L("Your last working save was restored.","已恢复上一次可用的存档。","已經還原上一次用到嘅存檔。"):L("The previous save was unreadable. Start a new investigation.","无法读取之前的存档。请重新调查。","之前嘅存檔讀唔到。請重新調查。")):'';
 app.innerHTML=(warning?'<div class="flag" role="status">'+warning+'</div>':'')+(isHome?home():scene());
 if(!isHome)paintScene(currentArt);
 Dialogue.enter();Foley.scene();
 if(!isHome&&S.mode==='challenge'){
   const id=games[S.c];
   const dispose=mountPuzzle($('#puzzle'),id,{state:S.task,relaxed:opts.relaxed,changePace:()=>toggle('relaxed'),sound:()=>cue(id==='tiles'?'tile':['relay','cable','feed'].includes(id)&&S.task.active?'relay':'click'),save:t=>{S.task=t;save()},done:(pass,msg)=>{
     if(panel.open)panel.close();S.flags[id]=pass;S.log[S.c]=msg;S.msg=msg;S.mode='result';S.task={};save();cue(id==='bell'&&pass?'bell':pass?'high':'low');render()
   }});
   if(S.mode==='challenge')cleanup=dispose;else dispose()
 }
 window.scrollTo(0,0);
 if(!isHome&&S.mode==='challenge'&&S.task?.active)document.querySelector('.pb-screen')?.scrollIntoView({block:'center',behavior:'instant'});
 ReadTest.check();
 if(!panel.open)app.querySelector('h1,h2')?.focus({preventScroll:true});atmosphere();
 if(!isHome&&useSurface&&S.mode==='read'&&S.p<8&&S.p!==4&&!navigator.connection?.saveData){
   const nextArt=scenePicture(S.c,S.p+1,S.flags);
   fetch(path(nextArt),{priority:'low'}).then(r=>r.blob()).catch(()=>{})
 }
}
function show(title,body,light=false){
 Dialogue.stop();Foley.cancel();
 if(!panel.open)document.dispatchEvent(new Event('puzzlepause'));
 if(!panel.open)focusBefore=document.activeElement;
 panel.className=light?'lightbox':'';
 panel.innerHTML='<div class="dialogbar"><span class="mark" id="panelTitle">'+esc(title)+'</span>'+tool('close','close',L("Close","关闭","關閉"))+'</div>'+(light?body:'<div class="dialogbody">'+body+'</div>');
 if(!panel.open)panel.showModal();panel.scrollTop=0;panel.querySelector('button')?.focus({preventScroll:true})
}
const line=(a,t,d='',r='')=>btn(a,'<span><strong>'+t+'</strong>'+(d?'<small>'+d+'</small>':'')+'</span><span class="tag">'+r+'</span>','line');
function option(k,t,d){
 return btn('toggle:'+k,'<span><strong>'+t+'</strong><small>'+d+'</small></span><span class="tag '+(opts[k]?'on':'')+'">'+(opts[k]?L("On","开","開"):L("Off","关","關"))+'</span>','line','aria-pressed="'+!!opts[k]+'"')
}
function journal(){
 show(L("Casebook","调查手册","調查手冊"),person(0)+
 line('recap',L("Story so far","前情回顾","前情提要"),esc(caseSummary(S).goal.split("|")[0]))+
 '<a class="line" style="text-decoration:none;color:inherit" target="_blank" rel="noopener" href="atlas.html?v=18&amp;from=case&amp;lang='+['en','zh','yue'][Locale.current]+'&amp;at='+(9*(S.c+1)+S.p)+(['ending','closed'].includes(S.mode)?'&amp;end='+S.end+'&amp;ep='+S.ep:'')+'"><span><strong>'+L("Where is everyone?","人物行踪图","大家喺邊？")+'</strong><small>'+L("Open the map at this scene in a new tab","在新标签页查看这一幕的地图","另開分頁睇呢一幕嘅地圖")+'</small></span><span class="tag" aria-hidden="true">↗</span></a>'+
 line('chapters',L("Your route","调查路线","調查路線"),L("Read earlier scenes or replay a chapter","重读之前的场景，或选择一章重玩","重溫之前嘅場景，或者揀一章重玩"),pad(S.c+1)+' / 15')+
 line('evidence',L("Evidence","证据","證據"),L("What you proved and what still needs checking","已证实的事和有待核实的线索","查實咗嘅事同有待核實嘅線索"))+
 line('notes',L("Field notes","走访笔记","走訪筆記"),L("Illustrated pages from the city","香港街头的图文记录","香港街頭嘅圖文紀錄"))+
 line('pier',L("The ferry bays","码头的三个摊位","碼頭三個攤位"),L("A place for the crew","工人办事的地方","工友辦事嘅地方"))+
 line('people',L("People","人物","人物"),L("Portraits and histories","肖像与生平","相貌同經歷"))+
 line('curtains',L("Endings","结局","結局"),L("Revisit the final scenes","重温终场","重溫終場"),gallery.length+' / 9'))
}
const head=(x)=>'<h2>'+esc(x)+'</h2>';
function menu(){
 let inClock=!isHome&&S.mode==='challenge'&&S.task?.active;
 show(L("The Noon Show","午场","午場"),head(L("Settings","设置","設定"))+Locale.picker()+ReadTest.menu()+
 option('sound',L("Sound","声音","聲音"),L("All audio, including voices","控制所有声音，包括配音","控制所有聲音，包括配音"))+
 option('voices',L("Voice acting","角色配音","角色配音"),L("Short English lines with subtitles. Tap a line to play it again.","英语短句配中文字幕，轻点字幕可重听。","英文對白配中文字幕，撳字幕可以再聽。"))+
 option('city',L("City sounds","环境声","環境聲"),L("Harbour, traffic and room sounds","海港、车流和室内环境声","海港、車聲同室內環境聲"))+
 option('effects',L("Sound effects","操作音效","操作音效"),L("Recorded clues, switches and bells","录音线索、开关和铃声","錄音線索、開關同鐘聲"))+Score.controls()+
 (inClock?L("<p class=\"details\">Your taps are saved. You can change the timer for the next signal.</p>","<p class=\"details\">已记下你点中的次数。下一轮信号开始前可以更改计时设置。</p>","<p class=\"details\">撳中咗幾多次已經記低咗。下一輪開始前可以改計時設定。</p>"):option('relaxed',L("Untimed signals","信号挑战不限时","訊號挑戰不限時"),L("Keep the five targets and remove the three-second deadline","仍要点中五次，取消三秒时限","一樣要撳中五次，取消三秒時限")))+
 option('large',L("Larger text","大号字","大字"),L("Enlarge story and puzzle prose","放大故事和谜题中的文字","放大故事同謎題嘅文字"))+
 option('still',L("Reduced motion","减少动态效果","減少動態效果"),L("Use still cuts between scenes","以静态画面切换场景","用靜止畫面轉場"))+
 line('guide',L("How to play","游戏指南","點樣玩"))+
 (S?line('journal',L("Casebook","调查手册","調查手冊"),L("Return to an earlier chapter, notes or endings","重玩章节，查看笔记或结局","重玩章節、睇筆記或者結局")):'')+
 line('archives',L("Reading room","阅览室","閱覽室"),L("Behind the story and credits","故事背景与制作名单","故事背景同製作名單"))+
 (!isHome?line('home',L("Return to title","回到首页","返首頁"),offline?L("This session only","仅本次有效","只限今次"):L("Progress saved on this browser","进度已保存在当前浏览器","進度已經儲存喺呢個瀏覽器")):''))
}
function receipt(){
 const r=record(S.flags,S.build);
 return [
 [L("Wages","工资","薪金"),S.mode==='closed'?payrollFinding(S):r.paper?L("Your records show how to check each person’s outstanding pay.","有了这些记录，可以逐一核对每人还差多少工资。","有呢啲紀錄，就可以逐個對返仲爭幾多糧。"):L("A clerk still needs to verify the payroll.","还得找文员核实工资表。","仲要搵文員對糧單。")],
 [L("Recording","录音","錄音"),r.sound?L("Independent evidence backs the timing and source of the applause.","有独立证据能确认掌声从哪里传来、何时响起。","有獨立證據證實啲掌聲喺邊度傳嚟、幾時響起。"):soundGap(S.flags,S.build)],
 [L("Who was there","谁在场","邊個喺度"),r.consent?L("An independent record links the crew list to Room 204.","另一份独立记录证明名单上的工人去过204号化妆间。","有另一份獨立紀錄證明名單上嘅工友去過204號化妝間。"):r.witness?L("The representative can identify the three workers in the frames. A private settlement still requires a written record.","工人代表可以从画面中认出三人。私下和解仍须书面出勤记录。","工友代表認得畫面入面嗰三個人。私下和解仲要書面出勤紀錄。"):S.flags.feed?L("Pictures alone can’t verify the link. The committee still needs an independent check of attendance.","只有画面，还不能核实连线。委员会仍需要独立的出勤证明。","淨係有畫面，未核實到條線。委員會仲要獨立嘅出勤證明。"):L("The offer shows who accepted. Attendance in Room 204 still needs checking.","聘用单上有接活的名单。还须核对谁到了204室。","聘用單寫低咗邊個接咗份工。仲要對返邊個去咗204室。")],
 [L("Ice delivery","送冰记录","送冰紀錄"),S.mode==='closed'?iceAccount(S.flags,S.build):r.delivery?L("You can trace the ice from the plant to the stadium.","从冰厂到红馆，冰的去向都查清楚了。","由冰廠到紅館，成程點送都查清楚喇。"):L("Part of the delivery still needs an independent check.","运送途中有一段还需要另找证据核实。","運送途中仲有一段要搵多份證據核實。")],
 [L("The original records","原始记录","原始紀錄"),r.chain?L("You saved the loading replay, the call and five frames of video.","你保存了装车回放、通话录音和五帧画面。","你留低咗上貨翻播、通話錄音同五格畫面。"):L("A wider review requires all three originals. You missed ","扩大调查需要三份原始记录。还缺","擴大調查要有齊三份原始紀錄。仲欠")+gapList([
  !S.flags.relay&&L("the loading replay (Ch. 2)","装车回放（第2章）","裝車段片（第2章）"),
  !S.flags.cable&&L("the recorded call (Ch. 9)","通话录音（第9章）","通話錄音（第9章）"),
  !S.flags.feed&&L("the five camera frames (Ch. 14)","五帧画面（第14章）","五格畫面（第14章）")
 ].filter(Boolean))+L(".","。","。")],
 [L("Earlier shows","以前的演出","以前啲演出"),S.mode==='closed'?(S.end===0?L("The committee reopened twelve years of files.","委员会重查了过去十二年的档案。","委員會翻查咗過去十二年嘅檔案。"):!S.flags.selfReport?L("Your report covered Sunday alone.","你的报告只涉及星期日的演出。","你份報告淨係講星期日嗰場。"):S.end>=3?L("You requested a review, but your final proposal left earlier cases closed.","你申请过复查，但最后选的方案没有重启旧案。","你申請過翻查，但最後揀嗰個方案冇重開舊案。"):L("The public ruling didn’t reopen the old files.","公开裁决没有重启旧案。","公開裁決冇重開舊案。")):!S.flags.selfReport?L("You asked for a ruling on Sunday alone.","你只要求委员会就星期日的演出作出裁决。","你淨係要求委員會裁決星期日嗰場。"):!r.review?L("Your review request needs your signature on the proposal, extra hearing time or a third wage clerk.","要申请复查，得由你签署提案，或争取更多发言时间，或在码头增派第三名核薪文员。","要申請翻查，你要親自簽份建議書、爭取多啲發言時間，或者派第三個核薪文員去碼頭。做到一樣就得。"):decide(0,S.flags,S.build)===0?L("Only a public ruling can open the twelve-year review. You have the records and signatures it needs.","只有公开裁决能启动十二年的复查。你已经拿到了所需的记录和签名。","要翻查十二年嘅檔案，一定要公開裁決。需要嘅紀錄同簽名你都攞齊喇。"):L("You have time to ask, but the review still needs a complete file and a joint report.","时间够你提出申请，但复查还需要完整的档案和联名报告。","夠時間提出申請，不過要翻查，仲要有齊檔案同一份聯名報告。")],
 [L("A witness for a new show","新演出的证人","新一場演出嘅證人"),r.witness?L("You have a witness and the video to back their account.","你找到了证人，也有录像印证证词。","你搵到證人，亦有段片做佐證。"):L("You’re missing a witness or the full recording needed to support a live broadcast.","想再直播，还缺证人或完整的录像。","想再做直播，仲欠證人或者完整嘅錄影。")]
 ].map(([t,d])=>'<div class="details"><b>'+t+'</b><p>'+d+'</p></div>').join('')
}
function journalNote(i){
 const [t,s]=story[i].note;
 show(L("Field note   /   ","走访笔记   /   ","走訪筆記   /   ")+pad(i+1),pic(144+i,'wide',t)+head(t)+paragraphs(s)+acts(link('notes',L("All field notes","全部走访笔记","全部走訪筆記"))))
}
function contents(c){
 const ch=story[c],lim=c<S.c?8:S.p,haveChoice=ch.pages.find(q=>q[2]?.choices)[2].choices.findIndex(a=>S.flags[a[1]]);
 const cards=ch.pages.slice(0,lim+1).map(([t,_,m],i)=>btn('read:'+c+'-'+i,pic(scenePicture(c,i,S.flags))+'<span>'+esc(t)+'</span>','line')+(m?.choices&&haveChoice>=0?line('branch:'+c,m.choices[haveChoice][0],L("Your decision","你的决定","你嘅決定")):'')).join('');
 show(ch.place,mark(ch.time)+head(ch.title)+cards+acts(btn('restart:'+c,L("Replay from here","从这里重玩","由呢度重玩"))+link('chapters',L("Return to route","返回调查路线","返調查路線"))))
}
function notes(){
 let count=S.c+Number(S.p===8);
 show(L("Casebook","调查手册","調查手冊"),head(L("Field notes","走访笔记","走訪筆記"))+(count?story.slice(0,count).map((h,i)=>btn('note:'+i,pic(144+i)+esc(h.note[0]),'line')).join(''):L("<p>You’ll find a new illustrated note at the end of each chapter.</p>","<p>每章结束时，你都会得到一篇新的图文笔记。</p>","<p>每章完結，你都會收到一篇新嘅圖文筆記。</p>"))+acts(link('journal',L("Return to casebook","返回调查手册","返調查手冊"))))
}
function updateSoundIcons(){
  const homeBtn=app.querySelector('.foot button');
  if(homeBtn)homeBtn.innerHTML=icon(opts.sound?'sound':'muted')+L("Sound ","声音 · ","聲音 · ")+(opts.sound?L("on","开","開"):L("off","关","關"));
  const soundBtn=app.querySelector('.top .right button');
  if(soundBtn){soundBtn.innerHTML=icon(opts.sound?'sound':'muted');const a=opts.sound?L("Mute sound","静音","靜音"):L("Enable sound","开启声音","開聲");soundBtn.title=a;soundBtn.setAttribute('aria-label',a)}
}
function toggle(k){
 if(k==='music')Score.change();
 else{opts[k]=!opts[k];put(key+'.opts',opts);look()}
 if(k==='sound'){if(opts.sound)cue('high');else fx?.pause();atmosphere()}
 if(k==='city'||k==='effects')atmosphere();
 if(k==='still'&&!isHome&&S.mode==='read')render();
 if(k==="relaxed"&&!isHome&&S.mode==="challenge"&&!S.task?.active)render();
 if(k==='sound'||k==='voices')Dialogue.settings();
 if(['effects','sound'].includes(k)){Foley.settings();if(opts.sound&&opts.effects)Foley.prime()}
 if(k==='sound')updateSoundIcons();
 if(panel.open){let top=panel.scrollTop;menu();panel.scrollTop=top;panel.querySelector('[data-a="toggle:'+k+'"]')?.focus({preventScroll:true})}
 else if(isHome&&k!=='sound')render();
 
}
function action(a){
 if(ReadTest.action(a))return;
 let [cmd,s='']=a.split(':'),[i,j]=s.split('-').map(Number);
 if(cmd==='listenClue')return Foley.replay();
 if(cmd==='say')return Dialogue.replay();
 if(cmd==='lang'){
   if(i===Locale.current)return;
   const open=panel.open,top=panel.scrollTop;
   Locale.select(i);render();
   if(open){menu();panel.scrollTop=top}
   (open?panel:app).querySelector('[data-a="lang:'+i+'"]')?.focus({preventScroll:true});
   return
 }
 if(cmd==='toggle')return toggle(s);
 if(cmd==='album')return Score.album();
 if(cmd==='listen')return Score.play(s);
 if(cmd==='skip')return Score.skip(i);
 if(cmd==='playScore')return Score.transport();
 if(cmd==='menu'||cmd==='close')Score.back();
 const f=S?.flags;
 const curtain=cmd==='ep'&&S.mode==='ending'&&S.ep===3;
 if(!curtain&&!['close','toggle','begin','sign','build'].includes(cmd))cue('click');
 switch(cmd){
 case 'close':panel.close();return;
 case 'menu':menu();return;
 case 'journal':journal();return;
 case 'recap':recap();return;
 case 'guide':
 show(L("How to play","游戏指南","點樣玩"),pic(8,'wide',plates[8])+head(L("Who should pay the crew?","工钱该由谁付？","邊個出糧畀班工友？"))+
 L("<p>You’re Kit Lau, an insurance investigator. A flood cancelled a concert at Hung Hom. By 4 pm, find out what 63 people did after the cancellation and who owes them money. The office needs your help with a tonne of ice that arrived after the show was cancelled. Only the three signal games have a real timer.</p><h3>Follow the evidence</h3><p>Read, ask questions and make your own decisions. A mistake changes the evidence you can rely on. You can keep investigating even if you get a puzzle wrong. Choose what to build at the pier to make up for missing evidence.</p><h3>Three brief signals</h3><p>Tap the control with a glowing star. It moves after each tap. Catch all five within three seconds, or turn the timer off before you start. On a keyboard, use 1–5 from left to right. The clock pauses if you leave the game or open the menu. The other games have no deadline.</p><h3>Come back at any time</h3><p>Tap Story so far for a recap. Previous scene lets you reread without changing a decision. The book holds your evidence, portraits and chapter replays. Tap an illustration to enlarge it. Where you see “2 shots”, tap to see the other view. Switch between them at your own pace. In Settings, open Soundtrack to hear the music on its own. Progress saves in this browser. Clearing site data or using a different browser separates your saves.</p>","<p>你是保险调查员刘杰。红磡的一场演唱会因场馆进水而取消。下午4点前，你要查清演出取消后，63名工人做了什么，谁欠他们工钱。理赔部还想请你查一吨冰，演出取消后才送到的。只有三次信号挑战会实际倒计时。</p><h3>跟着证据查下去</h3><p>读故事，问问题，自己做决定。出了差错，能用的证据就会变。即使解错了谜题，调查也能继续。选好在码头开设哪些工作间，有助于补齐缺失的证据。</p><h3>三次信号挑战</h3><p>每次开始后，依次点中五个亮起星号的按键，五次合计限时三秒。也可以用数字键1–5，按键从左到右编号。想取消时限，可以在开始前关闭计时。切出游戏或打开菜单，倒计时就会暂停。其他谜题不限时。</p><h3>随时回来继续</h3><p>点“前情回顾”重温案情。点“上一幕”可以重读，不会改变之前的决定。在“调查手册”里可以查看证据和人物肖像，也能选择章节重玩。点插图可放大。点“两幅画面”可以查看另一幅，随时切换。在“设置”里打开“原声音乐”，可以单独听配乐。进度保存在当前浏览器中。清除网站数据会清掉存档，换浏览器则无法读取这里的存档。</p>","<p>你係保險調查員劉傑。紅磡有場演唱會因為場館水浸取消咗。下晝4點前，你要查清楚取消之後，63個工友做過啲乜，邊個爭佢哋工錢。理賠部仲想你查吓嗰噸冰，場騷取消咗先送到。成隻遊戲得三次訊號挑戰會真係倒數。</p><h3>跟住證據查落去</h3><p>睇故事、問問題，自己做決定。行錯一步，手上用得着嘅證據就會唔同。就算解錯謎題，都可以繼續查。喺碼頭揀啱工作間開張，可以幫你補返欠咗嘅證據。</p><h3>三次訊號挑戰</h3><p>每次開始之後，跟次序撳中五個着起星號嘅掣，五吓加埋限時三秒。亦可以用數字掣1–5，由左至右數。唔想限時，可以喺開始前熄咗計時。切去第二個畫面或者打開選單，倒數就會暫停。其他謎題冇時限。</p><h3>隨時返嚟繼續</h3><p>撳「前情提要」重溫案情。撳「上一幕」可以睇多次，之前嘅決定唔會變。喺「調查手冊」可以睇證據、人物肖像，仲可以揀章節重玩。撳幅插圖就可以放大。撳「兩幅畫面」就睇到另一幅，想幾時轉都得。喺「設定」打開「原聲音樂」，可以淨係聽配樂。進度儲存喺而家呢個瀏覽器。清除網站資料會清埋存檔，轉用第二個瀏覽器就讀唔到呢度嘅存檔。</p>")+acts(btn('menu',L("Settings","设置","設定"))+go(L("Back","返回","返回"),'close')));return;
 case 'archives':
 show(L("Reading room","阅览室","閱覽室"),head(L("The city underneath","故事背后的城市","故事背後嘅城市"))+L("<p>The Noon Show · 午場 is an original story about a cancelled concert and a disputed day’s pay. The setting and people are fictional. The following notes include discoveries from the later chapters.</p>","<p>《午场》讲的是一场取消的演唱会和一天工钱引发的争议。故事为原创，背景及人物均属虚构。以下笔记会透露后续章节的调查结果。</p>","<p>《午場》係一個原創故事，講一場取消咗嘅演唱會，同一日工錢引起嘅爭拗。故事背景同人物純屬虛構。以下筆記會透露後面幾章查到嘅嘢。</p>")+$('#reading'+(Locale.current||'')).innerHTML+L("<h3>Production</h3><p>Story, design and programming by ChatGPT. Original illustrations created with OpenAI image generation. The original score, environmental sounds and effects were generated with Sound. Listen to all 18 tracks in Settings. All game assets run locally in the browser. No microphone, location, trading or account access.</p>","<h3>制作名单</h3><p>故事、设计与程序由ChatGPT创作。原创插图使用OpenAI图像生成工具绘制。原创配乐、环境声和音效由Sound生成。在“设置”里可以听到全部18首配乐。游戏素材均在浏览器本地运行。游戏不会使用麦克风、获取位置、执行交易或访问账户。</p>","<h3>製作名單</h3><p>故事、設計同程式由ChatGPT創作。原創插圖用OpenAI圖像生成工具繪製。原創配樂、環境聲同音效由Sound生成。喺「設定」可以聽齊18首配樂。所有遊戲素材都喺瀏覽器本機運行。遊戲唔會用你支咪、讀取你嘅位置、進行交易或者存取戶口資料。</p>")+acts(link('close',L("Close reading room","关闭阅览室","離開閱覽室"))));return;
 case 'shots':return showShots(i);
 case 'zoom':if(S.mode==='read'&&reels[currentArt])return showShots(0);
 show(S.mode==='closed'?endings[S.end][0]:$('.where .mark').textContent,btn('close',pic(sceneNumber,'',plates[sceneNumber]),'gallery',L("aria-label=\"Close illustration · ","aria-label=\"关闭插图 · ","aria-label=\"關閉插圖 · ")+esc(plates[sceneNumber])+'"'),true);return;
 case 'cast':
 {let [name,age,job,,bio]=cast[i];show(L("People","人物","人物"),pic(i,'wide',name)+head(name)+mark(age+'   /   '+job+'   /   '+trait(i,f))+paragraphs(bio)+acts(link('people',L("View all portraits","查看全部肖像","睇晒所有肖像"))));return}
 case 'people':
 show(L("Casebook","调查手册","調查手冊"),head(L("People","人物","人物"))+'<div class="faces">'+cast.map(([name],k)=>firstSeen[k]<=S.c?btn('cast:'+k,pic(k)+name+'<small>'+cast[k][2]+' · '+trait(k,f)+'</small>',''):'').join('')+'</div>'+acts(link('journal',L("Return to casebook","返回调查手册","返調查手冊"))));return;
 case 'notes':notes();return;
 case 'note':journalNote(i);return;
 case 'pier':
 show(L("Casebook","调查手册","調查手冊"),head(L("The ferry bays","码头的三个摊位","碼頭三個攤位"))+L("<p>You can open or improve one room after chapters 3, 8 and 12. Pick a room that can help you check the evidence you’re missing.</p>","<p>第3、8、12章结束后，各有一次机会开设或升级一个工作间。看你还缺什么证据，选一个能帮你核实的地方。</p>","<p>玩完第3、8、12章，每次都可以開設或者升級一間工作間。睇吓你仲差啲乜證據，揀間幫到你查證嘅。</p>")+
 stations.map(([t,d,...st],k)=>'<h3>'+t+'</h3>'+(S.build[k]?pic(roomImg(k,S.build[k]),'wide',t)+mark(['',L("Open","已开设","已開設"),L("Expanded","已扩充","已擴充"),L("Independent","独立运营","獨立運作")][S.build[k]])+paragraphs(st.slice(0,S.build[k]).join('|')):L("<p class=\"small\">Closed</p><p>","<p class=\"small\">尚未开放</p><p>","<p class=\"small\">未開放</p><p>")+d+'</p>')).join('')+acts(link('journal',L("Return to casebook","返回调查手册","返調查手冊"))));return;
 case 'chapters':
 show(L("Casebook","调查手册","調查手冊"),head(L("Your route","调查路线","調查路線"))+story.slice(0,S.c+1).map((h,k)=>line('contents:'+k,pad(k+1)+' &nbsp; '+h.title,h.place,h.time)).join('')+acts(link('journal',L("Return to casebook","返回调查手册","返調查手冊"))));return;
 case 'contents':contents(i);return;
 case 'read':
 {let [t,prose]=story[i].pages[j];const n=scenePicture(i,j,f),stamp=sceneHeader(n,story[i].time,story[i].place);show(stamp.join(' · '),pic(n,'wide',t)+replayShot(n)+head(t)+sceneText(i,j,prose,f,S.build)+acts((j<8&&(i<S.c||j<S.p)?btn('read:'+i+'-'+(j+1),L("Read next","下一幕","下一幕")):'')+go(L("Return to game","返回游戏","返遊戲"),'close')+(j?link('read:'+i+'-'+(j-1),L("Read previous","上一幕","上一幕")):'')+link('contents:'+i,L("Chapter index","章节目录","章節目錄"))));return}
 case 'branch':
 {let q=story[i].pages.find(q=>q[2]?.choices)[2].choices,k=q.findIndex(x=>f[x[1]]);show(sceneHeader(branches[i]+k,story[i].time,story[i].place).join(' · '),pic(branches[i]+k,'wide',q[k][0])+head(q[k][0])+paragraphs(phrase(q[k][2],f))+acts(link('contents:'+i,L("Chapter index","章节目录","章節目錄"))));return}
 case 'evidence':
 show(L("Casebook","调查手册","調查手冊"),head(L("Evidence","证据","證據"))+
 (S.mode==='closed'?'<div class="details"><b>'+L("Sunday’s pay","星期日的工资","星期日份糧")+'</b>'+paragraphs(payrollFinding(S))+'</div>':'')+
 (Object.keys(S.log).length?L('<p class="small">Notes from the investigation, before the ruling.</p>','<p class="small">以下记录写于调查期间，早于最终裁决。</p>','<p class="small">以下係調查嗰陣寫低嘅紀錄，當時仲未有裁決。</p>')+Object.entries(S.log).map(([k,v])=>'<h3>'+story[k].place+'</h3>'+paragraphs(localFinding(v))).join(''):L("<p>Your first finding will go here after you inspect the delivery ticket.</p>","<p>查过送货单后，你的第一条调查结果就会记在这里。</p>","<p>查完張送貨單，你第一個發現就會記喺呢度。</p>"))+acts(link('journal',L("Return to casebook","返回调查手册","返調查手冊"))));return;
 case 'record':case 'outcome':
 show(L("Case summary","案情摘要","案情摘要"),head(cmd==='record'?L("What will hold up?","哪些证据站得住脚？","邊啲證據企得住腳？"):endings[S.end][0])+(cmd==='outcome'?paragraphs(endingWhy(S)):'')+receipt()+acts(go(L("Return","返回","返回"),'close')));return;
 case 'preview':
 show(L("One signature","只差一个签名","爭一個簽名"),pic(168+i,'wide',rulings[i][0])+head(rulings[i][0])+paragraphs(rulings[i][1])+proposal(i,S)+acts(go(L("Sign your recommendation","签署建议书","簽署建議書"),'sign:'+i)+link('close',L("Think again","再想想","再諗吓"))));return;
 case 'curtains':
 show(L("Casebook","调查手册","調查手冊"),head(L("Endings","结局","結局"))+endings.map(([t],k)=>gallery.includes(k)?btn('film:'+k,pic(216+k)+esc(t),'line'):'<div class="line small">'+pad(k+1)+L(" &nbsp; Unseen</div>"," &nbsp; 尚未看过</div>"," &nbsp; 未睇過</div>")).join('')+acts(link('journal',L("Return to casebook","返回调查手册","返調查手冊"))));return;
 case 'film':
 {
   const z=endings[i],saved=editions[i];
   const run=saved?{...saved,end:i,mode:'closed'}:null;
   const caption=run?'':'<p class="small">'+L("Original synopsis. This earlier save kept the title but not your decisions.","结局梗概。旧存档只保留了结局名称，没有保存当时的选择。","結局簡介。舊存檔淨係留低結局個名，冇記低你當時點揀。")+'</p>';
   const pages=z.slice(1).map((txt,k)=>{
     const prose=run?finalScene({...run,ep:k},txt):txt;
     return '<div style="margin-top:22px">'+pic(216+9*k+i,'wide',z[0])+paragraphs(prose)+'</div>'
   }).join('');
   const why=run?'<aside class="details decision-note"><b>'+L("What your choice changed","你的选择改变了什么","你嘅選擇改變咗乜嘢")+'</b>'+paragraphs(endingWhy(run))+'</aside>':'';
   show(L("Finale   /   ","终场   /   ","終場   /   ")+pad(i+1),head(z[0])+caption+pages+why+acts(link('curtains',L("All endings","全部结局","全部結局"))));return
 }
 case 'restart':case 'new':
 show(L("A fresh start","重新开始","重新開始"),head(cmd==='new'?L("Start again?","从头再来吗？","由頭再嚟？"):L("Replay ","重玩章节 · ","重玩章節 · ")+story[i].title+L('?','？','？'))+L("<p>Your saved route from this point will be replaced. Endings already seen stay in the casebook.</p>","<p>从这里起，新的调查路线将覆盖原有存档。已看过的结局仍会保留在调查手册里。</p>","<p>由呢度開始，新嘅調查路線會取代原有存檔。睇過嘅結局會留喺調查手冊入面。</p>")+acts(go(L("Replay","重玩","重玩"),'yes:'+i)+link('close',L("Keep this route","保留当前路线","保留呢條路線"))));return;
 case 'yes':panel.close();recovered=false;rewind(i);return;
 case 'home':panel.close();isHome=true;render();return;
 case 'begin':recovered=false;if(!S)start();else {isHome=false;render()}return;
 case 'next':next();return;
 case 'pick':
 {let entry=getPage()[2].choices[i];S.flags[entry[1]]=true;S.mode='after';S.pick=i;break}
 case 'game':S.mode='challenge';S.task={};break;
 case 'build':S.build[i]++;S.pick=i;S.mode='built';cue('bell');break;
 case 'sign':
 panel.close();S.end=decide(i,f,S.build);S.ep=0;S.mode='ending';cue('bell');break;
 case 'ep':
 if(S.ep===3){S.mode='closed';rememberEnding(S)}else S.ep++;
 break;
 case 'retry':S.mode='rule';break;
 default:return
 }
 save();render();if(curtain)Foley.finish()
}
document.addEventListener('click',e=>{
 const target=e.target.closest('button[data-a]');if(!target||target.disabled)return;
 action(target.dataset.a)
});
document.addEventListener('keydown',e=>{
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.matches('textarea,input'))return;
 if(panel.open&&panel.querySelector('.viewer')&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();const i=Number(e.key==='ArrowRight');showShots(i);panel.querySelectorAll('.shotChoice')[i].focus({preventScroll:true});return
 }
 if(!panel.open&&e.key==='Escape'){e.preventDefault();menu();return}
 if(!panel.open&&e.key==='ArrowRight'){
  const btn=app.querySelector('[data-a="next"],[data-a="ep"]');if(btn){e.preventDefault();btn.click()}
 }
});
Score.init();Dialogue.init();Foley.init();
document.addEventListener('visibilitychange',atmosphere);
panel.addEventListener('close',()=>{if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true})});
render()

let touch;
app.addEventListener('touchstart',e=>{
 touch=e.touches.length===1&&!e.target.closest('button:not(.canvas)')?e.touches[0]:null;
},{passive:true});
app.addEventListener('touchend',e=>{
 if(!touch||panel.open||isHome)return;
 const end=e.changedTouches[0],advance=app.querySelector('[data-a="next"],[data-a="ep"]');
 if(advance&&touch.clientX-end.clientX>78&&Math.abs(touch.clientY-end.clientY)<40){e.preventDefault();advance.click()}
 touch=null;
},{passive:false});
