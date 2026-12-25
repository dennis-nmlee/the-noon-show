'use strict';
const app=document.querySelector('#app'), panel=document.querySelector('#panel');
const $=sel=>document.querySelector(sel), key='noon.hk.v1'+(ReadTest.active?'.study':''), pad=n=>String(n).padStart(2,'0');
const kinds=['read','after','challenge','result','fit','built','rule','ending','closed'];
let offline=false, recovered=false, cleanup=null, isHome=true, focusBefore, currentArt=8, ambience, fx, bed='', panelHistory=[];
let opts={sound:true,relaxed:false,still:matchMedia('(prefers-reduced-motion: reduce)').matches,large:false};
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
function save(){
 if(!S)return;
 if(put(key,S))put(key+'.copy',S);
}
function start(){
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
const path=n=>'art/'+n+'.webp'+(changedArt.has(n)?'?story=6':'');
const changedArt=new Set([10,13,23,24,114,123,130,140,161,208,211,214,215,224]);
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
 if(c===10)return 256;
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
 return copy(intro)+'<div class="printout" role="group" aria-label="One stagehand’s bookings on Sunday">'+
   '<div><time>11:45</time><strong>Shift 7041</strong><span>Stage crew · Cancelled</span></div>'+
   '<div><time>12:17</time><strong>Shift 7041</strong><span>Live sound · HK$480</span></div></div>'+copy(rest.join('|'))
}
const copy=(t)=>'<div class="storytext">'+paragraphs(t)+'</div>';
const acts=(s)=>'<div class="actions">'+s+'</div>';
const link=(a,s)=>btn(a,s,'link');
const mark=t=>'<div class="mark">'+esc(t)+'</div>';
function cue(clip='click'){
 if(!opts.sound||document.hidden||Score.previewing())return;
 if(!fx)fx=new Audio();
 fx.src='audio/'+clip+'.mp3';fx.volume=clip==='bell'?.75:.54;fx.play().catch(()=>{})
}
function atmosphere(){
 Score.sync();
 if(Score.previewing()){ambience?.pause();bed='';return}
 if(document.hidden)fx?.pause();
 let a=isHome?'':S.mode==='closed'||S.mode==='ending'&&S.ep===3?'':(['port','works','works','', 'cable','port','','works','cable','cable','','works','works','','port'][S.c]);
 if(!isHome&&S.mode==='read')a=({9:'audience',10:'house',14:'house',36:'tiles',40:'tiles',108:'tunnel',109:'tunnel',118:'house',124:'audience',130:'audience',142:'house'})[currentArt]||a;
 if(!opts.sound||document.hidden||!a){ambience?.pause();bed='';return}
 if(bed===a)return;
 if(!ambience)ambience=new Audio();
 bed=a;ambience.src='audio/'+a+'.mp3';ambience.loop=['port','works','cable','tunnel'].includes(a);ambience.volume=a==='house'?.7:a==='tiles'?.38:.52;ambience.play().catch(()=>{bed=''})
}
function look(){
 document.body.classList.toggle('large',opts.large);
 document.body.classList.toggle('still',opts.still);
 document.body.classList.toggle('film',!opts.still);
}
function home(){
 const sub=S?'Resume · '+(S.mode==='closed'?'Curtain call':S.mode==='ending'?'Finale':story[S.c].place):'Begin the story';
 return '<div class="shell titlepage"><div class="plate">'+pic('head','hero','A scarlet cable car crosses a second Hong Kong. An inverted arena hangs above the harbour.')+
 '</div><div class="page"><div class="copy">'+mark('Hong Kong   /   18 August')+
 '<h1 class="movie" tabindex="-1"><span><em>The</em>Noon<br>Show</span><b class="seal" lang="zh-Hant" aria-hidden="true">午場</b></h1>'+
 '<p class="pitch">The concert was cancelled. Sixty-three workers say they did the job anyway. Who owes them a day’s pay?</p>'+
 acts(go(sub,'begin')+(S?'<div class="resume-links">'+link('recap','Story so far')+link('new','New investigation')+'</div>':''))+
 '<div class="foot">'+btn('toggle:sound',icon(opts.sound?'sound':'muted')+'Sound '+(opts.sound?'on':'off'),'')+
 btn('guide','How to play','')+tool('album','music','Soundtrack')+tool('menu','gear','Settings and credits')+'</div></div></div></div>';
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
 panel.setAttribute('aria-label','View illustration · '+plates[n]);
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

function frame(n,html,where,time,foot,progress,alt,extra=''){
 currentArt=n;
 return '<div class="shell '+extra+'"><div class="plate"><header class="top"><div class="where"><span class="clock">'+time+'</span><span class="mark">'+esc(where)+'</span></div><div class="right">'+
 tool('toggle:sound',opts.sound?'sound':'muted',opts.sound?'Mute sound':'Enable sound')+tool('journal','book','Casebook')+tool('menu','menu','Menu')+'</div></header>'+
 btn('zoom',sceneArt(n),'canvas','aria-label="View illustration · '+esc(plates[n]||alt)+'"')+
 '<div class="track"><i style="width:'+progress+'%"></i></div><div class="folio"><em>The Noon Show</em><span>'+esc(foot)+'</span></div></div>'+
 '<div class="page"><section class="copy">'+html+'</section></div></div>'
}
const phrase=(t,f)=>typeof t==='function'?t(f):t;
function trait(i,f){
 if(i===0){if(f.selfReport)return 'Answerable';if(f.ownFault)return 'Candid';if(f.signRisk)return 'Daring';if(f.declare)return 'Forthright';if(f.personal)return 'Curious'}
 if(i===1&&f.coSign)return 'Unburdened';
 if(i===1&&f.deal)return 'Trusting';
 if(i===2&&f.tracePour)return 'Vindicated';
 if(i===3&&f.market)return 'Intrigued';
 if(i===4&&f.apprentice)return 'Delighted';
 if(i===5&&f.engineerCredit)return 'Ambitious';
 if(i===6&&f.signDesk)return 'Wary';
 if(i===7&&f.feed)return 'Vulnerable';
 return cast[i][3]
}
function person(i){return btn('cast:'+i,pic(i)+'<span><b>'+cast[i][0]+'</b><small>'+cast[i][2]+' · '+trait(i,S.flags)+'</small></span>','nameplate')}
function storyLinks(c,p){
 const prev=p>0?[c,p-1]:c?[c-1,8]:null;
 return '<nav class="story-tools" aria-label="Story help">'+(prev?link('read:'+prev.join('-'),'Previous scene'):'')+link('recap','Story so far')+'</nav>'
}
function openingNum(c,p){return pad(c+1)+' / '+story[c].title}
function scene(){
 let {c,p,mode,flags:f,build:b,pick}=S,chapter=story[c],[label,prose,meta={}]=getPage(),n=scenePicture(c,p,f);
 let content='',heading=openingNum(c,p),where=chapter.place,time=chapter.time,foot='Chapter '+pad(c+1)+'   /   15',chapterProgress=(c*9+p+1)/135*100;
 const act=body=>acts(body);
 if(c===14)time=['15:45','15:46','15:48','15:50','15:52','15:54','15:56','15:58','15:59'][p];
 if(mode==='challenge')return frame(n,'<div id="puzzle"></div>',where,time,heading,chapterProgress,label,'puzzling');
 if(mode==='read'){
   const choice=meta.choices;
   let commands=choice?choice.map(([text],i)=>btn('pick:'+i,'<span class="no">'+(i?'B':'A')+'</span>'+esc(text),'btn option')).join(''):
   meta.game?go(verbs[c],'game'):go(p<8?'Continue':c===14?'Consider the ruling':builds.includes(c)?'Take the call from the pier':'Next · '+story[c+1].place);
   if(p===8)commands+=link('note:'+c,'Field note · '+chapter.note[0]);
   content=title(label)+(Number.isInteger(meta.who)?person(meta.who):'')+(c===14&&p===4?paySlips:copy)(phrase(prose,f)+(c===14&&p===0&&b[1]>=2&&(!f.cable||!f.splice)?'|'+(!f.cable?'The technician at the pier has the other Kit’s statement on her second recorder. It fills in the words you missed. The auditors will still need the original call.':'The technician sends up a strip of paper. She’s checked the time signals on both recorders. The two clicks line up, with the broadcast a fraction behind.') :''))+act(commands)+storyLinks(c,p)
 }else if(mode==='after'){
   let row=meta.choices[pick];n=branches[c]+pick;heading='Your decision';label=row[0];
   content=title(label)+person(row[3])+copy(phrase(row[2],f))+act(go('Continue')+(p===8?link('note:'+c,'Read field note'):''));
 }else if(mode==='result'){
   n=resultPicture(c,f);heading=f[games[c]]?'Evidence confirmed':'What you still know';content=title(label)+copy(S.msg)+act(go('Continue'))+storyLinks(c,p)
 }else if(mode==='fit'){
   n=255;where='Pier · Morning photo';heading='Pier office · '+['Morning','Midday','Afternoon'][builds.indexOf(c)];
   label='Help the crew';
   content=title(label)+'<p>Claude sends a picture of the three booths before work began. His team has time for one job. Tell him which service the crew need most. Check your evidence if you’re unsure.</p>'+act(stations.map(([name,about,...steps],i)=>btn('build:'+i,pic(roomImg(i,b[i]+1))+'<span>'+(b[i]?'Improve ':'Open ')+name.toLowerCase()+'<small>'+(b[i]?steps[b[i]]:about)+'</small></span>','btn tile')).join('')+link('evidence','Check your evidence'));
 }else if(mode==='built'){
   n=roomImg(pick,b[pick]);if(b[pick]===3&&pick>0)time='This evening';where='The ferry bays';heading='Pier office · '+['','Open','Expanded','Independent'][b[pick]];label=stations[pick][0];
   content=title(label)+copy(stations[pick][1+b[pick]])+act(go('Next · '+story[c+1].place)+link('pier','Visit the pier office'))
 }else if(mode==='rule'){
   n=143;time='15:59';where='Hung Hom';heading='The last minute';label='Who speaks for the crew?';
   content=title(label)+copy('The producer still owes money for Sunday’s applause. At four the TV station will pay him unless the committee intervenes. Your report can persuade them to hold money back, but you can’t order him to pay.|Choose a proposal to see how your evidence affects it. You can still change your mind. The video stays sealed.')+
    act(rulings.map((r,i)=>btn('preview:'+i,pic(i+168)+esc(r[0]),'btn tile')).join('')+link('record','Review your evidence'))
 }else if(mode==='ending'){
   let e=endings[S.end];n=(24+S.ep)*9+S.end;where='Hong Kong';time=S.ep===0?'16:00':'Later';heading='Final scene   /   '+(S.ep+1)+' of 4';label=e[0];foot='The decision   /   '+rulings[Math.floor(S.end/3)][0];
   content=title(label)+copy(finalScene(S,e[1+S.ep]))+(S.ep===3?'<aside class="details decision-note"><b>What your choice changed</b>'+paragraphs(endingWhy(S))+'</aside>':'')+act(go(S.ep===3?'Curtain call':'Continue','ep'))
 }else if(mode==='closed'){
   n=(27*9+S.end);heading='Curtain call';time='Later';where='Hong Kong';label=endings[S.end][0];
   content=title(label)+copy('You chose to '+['publish your findings','negotiate in private','ask for another broadcast'][Math.floor(S.end/3)]+'. '+['All 63 have their full pay. The committee reopened twelve years of shows.','Everyone has their full Sunday pay. No earlier shows were reopened.','Each worker now has to file a claim alone.','All 63 were paid by closing time. They share a single credit.','After six weeks all 63 received their wages. The credits never changed.','The staff made a loan. Sunday’s wages are still in dispute.','All 63 were paid for both performances.','The tram show paid a new fee. Sunday’s debt is still open.','Only the archive was paid for the repeat. Sunday’s claim remains open.'][S.end])+'<div class="storytext"><p class="small">'+gallery.length+' of nine endings seen. Your casebook keeps each ending you uncover.</p></div>'+act(
    go('What shaped this ending?','outcome')+btn('retry','Reconsider the ruling')+btn('chapters','Replay from a chapter')+link('archives','Visit the reading room')+link('home','Return to title'))
 }
 return frame(n,mark(heading)+content,where,time,foot,chapterProgress,label,mode==='read'&&c===0&&p===0?'opening':'')
}
function leave(){
 releaseScene();stopReel();
 if(cleanup)cleanup();cleanup=null;
}
function render(){
 leave();look();
 const warning=offline?'Saving is unavailable in this browser. Keep this tab open.':recovered?(S?'Your last working save was restored.':'The previous save was unreadable. Start a new investigation.'):'';
 app.innerHTML=(warning?'<div class="flag" role="status">'+warning+'</div>':'')+(isHome?home():scene());
 if(!isHome)paintScene(opts.still||S.mode!=='read'?currentArt:(reels[currentArt]?.[0]?.[0]??currentArt));
 runReel();
 if(!isHome&&S.mode==='challenge'){
   const id=games[S.c];
   const dispose=mountPuzzle($('#puzzle'),id,{state:S.task,relaxed:opts.relaxed,changePace:()=>toggle('relaxed'),sound:()=>cue('click'),save:t=>{S.task=t;save()},done:(pass,msg)=>{
     if(panel.open)panel.close();S.flags[id]=pass;S.log[S.c]=msg;S.msg=msg;S.mode='result';S.task={};save();cue(id==='bell'&&pass?'bell':pass?'high':'click');render()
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
 if(!panel.open)document.dispatchEvent(new Event('puzzlepause'));
 if(!panel.open)focusBefore=document.activeElement;
 panel.className=light?'lightbox':'';
 panel.innerHTML='<div class="dialogbar"><span class="mark" id="panelTitle">'+esc(title)+'</span>'+tool('close','close','Close')+'</div>'+(light?body:'<div class="dialogbody">'+body+'</div>');
 if(!panel.open)panel.showModal();panel.scrollTop=0;panel.querySelector('button')?.focus({preventScroll:true})
}
const line=(a,t,d='',r='')=>btn(a,'<span><strong>'+t+'</strong>'+(d?'<small>'+d+'</small>':'')+'</span><span class="tag">'+r+'</span>','line');
function option(k,t,d){
 return btn('toggle:'+k,'<span><strong>'+t+'</strong><small>'+d+'</small></span><span class="tag '+(opts[k]?'on':'')+'">'+(opts[k]?'On':'Off')+'</span>','line','aria-pressed="'+!!opts[k]+'"')
}
function journal(){
 show('Casebook',person(0)+
 line('recap','Story so far',esc(caseSummary(S).goal))+
 line('chapters','Your route','Read earlier scenes or replay a chapter',pad(S.c+1)+' / 15')+
 line('evidence','Evidence','What you proved and what still needs checking')+
 line('notes','Field notes','Illustrated pages from the city')+
 line('pier','The ferry bays','A place for the crew')+
 line('people','People','Portraits and histories')+
 line('curtains','Endings','Revisit the final scenes',gallery.length+' / 9'))
}
const head=(x)=>'<h2>'+esc(x)+'</h2>';
function menu(){
 let inClock=!isHome&&S.mode==='challenge'&&S.task?.active;
 show('The Noon Show',head('Settings')+ReadTest.menu()+
 option('sound','Sound','Master switch for music, city and effects')+Score.controls()+
 (inClock?'<p class="details">Your taps are saved. You can change the timer for the next signal.</p>':option('relaxed','Untimed signals','Keep the five targets and remove the three-second deadline'))+
 option('large','Larger text','Enlarge story and puzzle prose')+
 option('still','Reduced motion','Use still cuts between scenes')+
 line('guide','How to play')+
 (S?line('journal','Casebook','Return to an earlier chapter, notes or endings'):'')+
 line('archives','Reading room','Behind the story and credits')+
 (!isHome?line('home','Return to title',offline?'This session only':'Progress saved on this browser'):''))
}
function receipt(){
 const r=record(S.flags,S.build);
 return [
 ['Wages',r.paper?'Your records show how to check each person’s outstanding pay.':'A clerk still needs to verify the payroll.'],
 ['Recording',r.sound?'Independent evidence backs the timing and source of the applause.':'The committee needs another way to confirm where the sound came from.'],
 ['Who was there',r.consent?'An independent record links the crew list to Room 204.':'You have the order but no second check of the names in Room 204.'],
 ['Ice delivery',r.delivery?'You can trace the ice from the plant to the stadium.':'Part of the delivery still needs an independent check.'],
 ['The original records',r.chain?'You saved the loading replay, the call and five frames of video.':'At least one of the loading record, call or video has gaps. A wider review requires all three originals.'],
 ['Earlier shows',S.mode==='closed'?(S.end===0?'The committee reopened twelve years of files.':!S.flags.selfReport?'Your report covered Sunday alone.':S.end>=3?'You requested a review, but your final proposal left earlier cases closed.':'The public ruling didn’t reopen the old files.'):!S.flags.selfReport?'You asked for a ruling on Sunday alone.':!r.review?'Your review request needs your signature on the forecast, extra hearing time or a third wage clerk.':decide(0,S.flags,S.build)===0?'Only a public ruling can open the twelve-year review. You have the records and signatures it needs.':'You have time to ask, but the review still needs a complete file and a joint report.'],
 ['A witness for a new show',r.witness?'You have a witness and the video to back their account.':'You’re missing a witness or the full recording needed to support a live broadcast.']
 ].map(([t,d])=>'<div class="details"><b>'+t+'</b><p>'+d+'</p></div>').join('')
}
function journalNote(i){
 const [t,s]=story[i].note;
 show('Field note   /   '+pad(i+1),pic(144+i,'wide',t)+head(t)+paragraphs(s)+acts(link('notes','All field notes')))
}
function contents(c){
 const ch=story[c],lim=c<S.c?8:S.p,haveChoice=ch.pages.find(q=>q[2]?.choices)[2].choices.findIndex(a=>S.flags[a[1]]);
 const cards=ch.pages.slice(0,lim+1).map(([t,_,m],i)=>btn('read:'+c+'-'+i,pic(scenePicture(c,i,S.flags))+'<span>'+esc(t)+'</span>','line')+(m?.choices&&haveChoice>=0?line('branch:'+c,m.choices[haveChoice][0],'Your decision'):'')).join('');
 show(ch.place,mark(ch.time)+head(ch.title)+cards+acts(btn('restart:'+c,'Replay from here')+link('chapters','Return to route')))
}
function notes(){
 let count=S.c+Number(S.p===8);
 show('Casebook',head('Field notes')+(count?story.slice(0,count).map((h,i)=>btn('note:'+i,pic(144+i)+esc(h.note[0]),'line')).join(''):'<p>You’ll find a new illustrated note at the end of each chapter.</p>')+acts(link('journal','Return to casebook')))
}
function updateSoundIcons(){
  const homeBtn=app.querySelector('.foot button');
  if(homeBtn)homeBtn.innerHTML=icon(opts.sound?'sound':'muted')+'Sound '+(opts.sound?'on':'off');
  const soundBtn=app.querySelector('.top .right button');
  if(soundBtn){soundBtn.innerHTML=icon(opts.sound?'sound':'muted');const a=opts.sound?'Mute sound':'Enable sound';soundBtn.title=a;soundBtn.setAttribute('aria-label',a)}
}
function toggle(k){
 if(k==='music')Score.change();
 else{opts[k]=!opts[k];put(key+'.opts',opts);look()}
 if(k==='sound'){if(opts.sound)cue('high');else fx?.pause();atmosphere()}
 if(k==='still'&&!isHome&&S.mode==='read')render();
 if(k==="relaxed"&&!isHome&&S.mode==="challenge"&&!S.task?.active)render();
 if(k==='sound')updateSoundIcons();
 if(panel.open){let top=panel.scrollTop;menu();panel.scrollTop=top;panel.querySelector('[data-a="toggle:'+k+'"]')?.focus({preventScroll:true})}
 else if(isHome&&k!=='sound')render();
 
}
function action(a){
 if(ReadTest.action(a))return;
 let [cmd,s='']=a.split(':'),[i,j]=s.split('-').map(Number);
 if(cmd==='toggle')return toggle(s);
 if(cmd==='album')return Score.album();
 if(cmd==='listen')return Score.play(s);
 if(cmd==='skip')return Score.skip(i);
 if(cmd==='playScore')return Score.transport();
 if(cmd==='menu'||cmd==='close')Score.back();
 const f=S?.flags;
 if(cmd!=='close'&&cmd!=='toggle'&&cmd!=='begin')cue('click');
 switch(cmd){
 case 'close':panel.close();return;
 case 'menu':menu();return;
 case 'journal':journal();return;
 case 'recap':recap();return;
 case 'guide':
 show('How to play',pic(8,'wide','The ice delivery')+head('Who should pay the crew?')+
 '<p>You’re Kit Lau, an insurance investigator. A flood cancelled a concert at Hung Hom. By 4 pm, find out what 63 people did after the cancellation and who owes them money. The office needs your help with a tonne of ice that arrived after the show was cancelled. Only the three signal games have a real timer.</p><h3>Follow the evidence</h3><p>Read, ask questions and make your own decisions. A mistake changes the evidence you can rely on. You can keep investigating even if you get a puzzle wrong. Choose what to build at the pier to make up for missing evidence.</p><h3>Three brief signals</h3><p>After you start each signal, touch the five lit squares in succession within three seconds total. Use the number keys 1–9 from top left or turn the timer off before you begin. The clock pauses if you leave the game or open the menu. The other games have no deadline.</p><h3>Come back at any time</h3><p>Tap Story so far for a recap. Previous scene lets you reread without changing a decision. The book holds your evidence, portraits and chapter replays. Tap an illustration to enlarge it. In Settings, open Soundtrack to hear the music on its own. Progress saves in this browser. Clearing site data or using a different browser separates your saves.</p>'+acts(btn('menu','Settings')+go('Back','close')));return;
 case 'archives':
 show('Reading room',head('The city underneath')+'<p>The Noon Show · 午場 is an original story about a cancelled concert and a disputed day’s pay. The setting and people are fictional. The following notes include discoveries from the later chapters.</p>'+$('#reading').innerHTML+'<h3>Production</h3><p>Story, design and programming by ChatGPT. Original illustrations created with OpenAI image generation. The original score, environmental sounds and effects were generated with Sound. Listen to all 18 tracks in Settings. All game assets run locally in the browser. No microphone, location, trading or account access.</p>'+acts(link('close','Close reading room')));return;
 case 'zoom':show($('.where .mark').textContent,btn('close',pic(sceneNumber,'',plates[sceneNumber]),'gallery','aria-label="Close illustration · '+esc(plates[sceneNumber])+'"'),true);return;
 case 'cast':
 {let [name,age,job,,bio]=cast[i];show('People',pic(i,'wide',name)+head(name)+mark(age+'   /   '+job+'   /   '+trait(i,f))+paragraphs(bio)+acts(link('people','View all portraits')));return}
 case 'people':
 show('Casebook',head('People')+'<div class="faces">'+cast.map(([name],k)=>firstSeen[k]<=S.c?btn('cast:'+k,pic(k)+name+'<small>'+cast[k][2]+' · '+trait(k,f)+'</small>',''):'').join('')+'</div>'+acts(link('journal','Return to casebook')));return;
 case 'notes':notes();return;
 case 'note':journalNote(i);return;
 case 'pier':
 show('Casebook',head('The ferry bays')+'<p>You can open or improve one room after chapters 3, 8 and 12. Pick a room that can help you check the evidence you’re missing.</p>'+
 stations.map(([t,d,...st],k)=>'<h3>'+t+'</h3>'+(S.build[k]?pic(roomImg(k,S.build[k]),'wide',t)+mark(['','Open','Expanded','Independent'][S.build[k]])+paragraphs(st.slice(0,S.build[k]).join('|')):'<p class="small">Closed</p><p>'+d+'</p>')).join('')+acts(link('journal','Return to casebook')));return;
 case 'chapters':
 show('Casebook',head('Your route')+story.slice(0,S.c+1).map((h,k)=>line('contents:'+k,pad(k+1)+' &nbsp; '+h.title,h.place,h.time)).join('')+acts(link('journal','Return to casebook')));return;
 case 'contents':contents(i);return;
 case 'read':
 {let [t,prose]=story[i].pages[j];show(story[i].place,pic(scenePicture(i,j,f),'wide',t)+head(t)+paragraphs(phrase(prose,f))+acts((j<8&&(i<S.c||j<S.p)?btn('read:'+i+'-'+(j+1),'Read next'):'')+go('Return to game','close')+(j?link('read:'+i+'-'+(j-1),'Read previous'):'')+link('contents:'+i,'Chapter index')));return}
 case 'branch':
 {let q=story[i].pages.find(q=>q[2]?.choices)[2].choices,k=q.findIndex(x=>f[x[1]]);show('Your decision',pic(branches[i]+k,'wide',q[k][0])+head(q[k][0])+paragraphs(phrase(q[k][2],f))+acts(link('contents:'+i,'Chapter index')));return}
 case 'evidence':
 show('Casebook',head('Evidence')+(Object.keys(S.log).length?Object.entries(S.log).map(([k,v])=>'<h3>'+story[k].place+'</h3>'+paragraphs(v)).join(''):'<p>Your first finding will go here after you inspect the delivery ticket.</p>')+acts(link('journal','Return to casebook')));return;
 case 'record':case 'outcome':
 show('Case summary',head(cmd==='record'?'What will hold up?':endings[S.end][0])+(cmd==='outcome'?paragraphs(endingWhy(S)):'')+receipt()+acts(go('Return','close')));return;
 case 'preview':
 show('One signature',pic(168+i,'wide',rulings[i][0])+head(rulings[i][0])+paragraphs(rulings[i][1])+proposal(i,S)+acts(go('Sign the ruling','sign:'+i)+link('close','Think again')));return;
 case 'curtains':
 show('Casebook',head('Endings')+endings.map(([t],k)=>gallery.includes(k)?btn('film:'+k,pic(216+k)+esc(t),'line'):'<div class="line small">'+pad(k+1)+' &nbsp; Unseen</div>').join('')+acts(link('journal','Return to casebook')));return;
 case 'film':
 {let z=endings[i];show('Finale   /   '+pad(i+1),head(z[0])+z.slice(1).map((txt,k)=>'<div style="margin-top:22px">'+pic(216+9*k+i,'wide',z[0])+paragraphs(txt)+'</div>').join('')+acts(link('curtains','All endings')));return}
 case 'restart':case 'new':
 show('A fresh start',head(cmd==='new'?'Start again?':'Replay '+story[i].title+'?')+'<p>Your saved route from this point will be replaced. Endings already seen stay in the casebook.</p>'+acts(go('Replay','yes:'+i)+link('close','Keep this route')));return;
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
 if(S.ep===3){S.mode='closed';if(!gallery.includes(S.end))gallery.push(S.end);put(key+'.curtain',gallery)}else S.ep++;
 break;
 case 'retry':S.mode='rule';break;
 default:return
 }
 save();render()
}
document.addEventListener('click',e=>{
 const target=e.target.closest('button[data-a]');if(!target||target.disabled)return;
 action(target.dataset.a)
});
document.addEventListener('keydown',e=>{
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.matches('textarea,input'))return;
 if(!panel.open&&e.key==='Escape'){e.preventDefault();menu();return}
 if(!panel.open&&e.key==='ArrowRight'){
  const btn=app.querySelector('[data-a="next"],[data-a="ep"]');if(btn){e.preventDefault();btn.click()}
 }
});
Score.init();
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
