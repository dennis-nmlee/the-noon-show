'use strict';
(()=>{
const $=id=>document.getElementById(id),q=new URLSearchParams(location.search),a=L;
const txt=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const home=q.get('from')==='case',at=Math.max(9,Math.min(143,parseInt(q.get('at'),10)||9)),ending=q.has('end')&&endings[Number(q.get('end'))]?+q.get('end'):-1;
let partial=home,chapter=home&&ending>=0?3+ending:2,idx=ending>=0?Math.min(3,Math.max(0,parseInt(q.get('ep'))||0)):0,who='K',selected='',mode=0;
let runs,rows,dict,names,pins,days,options,events=[];
let save;
try{for(const k of ['noon.hk.v1','noon.hk.v1.copy']){
 try{const s=JSON.parse(localStorage.getItem(k));if(s?.v===1&&s.flags&&Array.isArray(s.build)&&s.build.length===3){save=s;break}}catch{}
}}catch{}
const base=Object.fromEntries(games.map(k=>[k,true]));
for(const c of story){const opts=c.pages.find(r=>r[2]?.choices)[2].choices;base[opts[0][1]]=true}
const alt=Object.fromEntries(games.map(k=>[k,false]));
for(const c of story){const opts=c.pages.find(r=>r[2]?.choices)[2].choices;alt[opts[1][1]]=true}
mode=home&&save?2:0;
let custom={...base},image=n=>[171,239].includes(n)?n+'.webp?v=17':'art/'+n+'.webp';
const codes='KYRNWPCA';
const lookup=(w,z)=>Object.fromEntries(Object.entries(w).map(([k,v])=>[k,v.includes('|')?v.split('|'):[z,v]]));
function init(){
 document.title=a("The Noon Show · Story map","午场 · 人物行踪图","午場 · 人物行蹤圖");
 $('language').selectedIndex=Locale.current;
 $('home').textContent='← '+a("The Noon Show","午场","午場");
 document.querySelector('h1').textContent=a("Story map","人物行踪图","人物行蹤圖");
 const district=i=>story[i-1].place;
 // The route follows the fictional transport network. The lower strip contains insets, not coordinates.
 pins={
 SS:[74,25,a('Sham Shui Po','深水埗','深水埗')],YM:[86,66,district(4)],JD:[70,111,a('Jordan','佐敦','佐敦')],
 TS:[104,155,a('Tsim Sha Tsui','尖沙咀','尖沙咀')],HH:[200,119,district(1)],KT:[316,48,district(5)],
 YT:[384,93,district(2)],LM:[421,138,district(3)],HZ:[314,171,a("Harbour","维港","維港"),1],
 TU:[216,192,a("Tunnel","海底隧道","海底隧道"),1],CP:[65,206,a("Central Pier","中环码头","中環碼頭"),1],
 CE:[114,239,district(8)],LK:[66,277,district(7)],GR:[184,274,a("Garden Road","花园道","花園道")],
 PK:[96,319,district(9)],MA:[232,323,district(10)],CB:[304,234,district(11)],WC:[234,248,a("Wan Chai","湾仔","灣仔")],NP:[403,214,a("North Point","北角","北角")],
 KP:[63,370,a("Ferry bays","码头摊位","碼頭檔位"),1],OH:[203,370,a("Other Hong Kong","另一香港","另一個香港"),1],
 OS:[325,370,a("Osaka","大阪","大阪"),1],RT:[419,370,a("Rotterdam","鹿特丹","鹿特丹"),1]};
 dict=Object.fromEntries(Object.entries(pins).map(([z,v])=>[z,v[2]]));dict.X=a("Unspecified","地点未明","地點未明");
 names=Object.fromEntries([...codes].map((k,i)=>[k,cast[i][0]]));
 Object.assign(names,{O:a("Foreman","工头","管工"),Z:a("Shipyard worker","船厂工人","船廠工人"),Q:a("Cashier","出纳","出納"),B:a("Other Kit","另一位阿杰","另一邊嘅阿傑"),D:a("Other Ada","另一位阿达","另一邊嘅阿達"),T:a("Stage crew","舞台工人","舞台工友"),V:a("Man in white","白衣工人","白衫工友"),I:a("Ice driver","送冰司机","送冰司機"),F:a("Producer","制作人","製作人"),G:a("Crew rep","工人代表","工友代表"),J:a("TV director","电视导播","電視導播"),H:a("Other crew","另一边的工人","另一邊嘅工友"),S:a("Committee","委员会","委員會"),M:a("Pier team","码头团队","碼頭同事"),E:a("Engineer","工程师","工程師"),U:a("Tailor","裁缝","裁縫"),L:a("Local clerks","各处职员","各處職員")});
 days=[a("Earlier","往事","往事"),a("Sunday","星期日","星期日"),a("Monday","星期一","星期一"),...endings.map(([t],i)=>a("Ending ","结局 ","結局 ")+(i+1)+' · '+t)];
 $('legend').innerHTML=[a('Scene','现场','場景'),a('Also located','其他人在场','其他人位置'),a('Last seen','最后位置','上次見到')].map(x=>'<span><i></i>'+x+'</span>').join('');
 for(const [k,v] of Object.entries({period:a('Day or ending','日期或结局','日子或結局'),jump:a('Jump to a scene','跳转到场景','跳去場景'),follow:a('Follow a person','追踪人物','跟住邊個'),prev:a('Previous event','上一幕','上一幕'),next:a('Next event','下一幕','下一幕'),slider:a('Story time','故事时间','故事時間')}))$(k).setAttribute('aria-label',v);
 $('roster').textContent=a("All people · last report","人物表 · 最后记录","人物表 · 上次出現");
 $('register').textContent=a("Place index","地点索引","地點索引");
 $('whatif').firstElementChild.textContent=a("Compare routes","比较路线","比較路線");
 $('scope').textContent=partial?a("Reveal full story · spoilers","展开全篇 · 含剧透","睇晒全篇 · 有劇透"):home?a("Return to my scene","回到当前一幕","返去而家嗰幕"):a("Return to 08:05","回到 08:05","返去 08:05");
 $('whatif').hidden=partial;$('register').closest('details').hidden=partial;footer();
}
function footer(){
 document.querySelector('footer').textContent=a("A schematic of the two Hong Kongs. Times follow the investigation, even when the picture cuts to a memory. The four insets below the city sit outside the route. Unplaced callers are left off the map. Earlier memories are grouped by subject. Endings are separate versions of events.","两座香港的示意图。周一按调查时间排列，画面闪回也不改变时钟。下方四处为独立示意。来电者位置不明时不落点。往事按主题归类，各结局独立。","兩個香港嘅示意圖。星期一跟調查時間排，畫面跳返去以前都唔改鐘。下面四格獨立顯示。唔知喺邊度打嚟就唔落點。往事按主題分，各個結局分開睇。");
}
function getData(){
 const f=mode===1?alt:mode===2&&save?save.flags:mode===3?custom:base;
 const b=mode===2&&save?save.build:[1,1,1];
 const mon=monday(f,b),ends=aftermath(),prior=before();
 // A simultaneous event has multiple points of view. Show both sides on every view.
 const simultaneous=(start,end)=>{const merged=Object.assign({},...prior[1].slice(start,end+1).map(r=>Object.fromEntries(Object.entries(lookup(r[3],r[2])).map(([k,v])=>[k,v.join('|')]))));
 for(let i=start;i<=end;i++)prior[1][i][3]={...merged,...prior[1][i][3]}};
 simultaneous(9,11);simultaneous(24,25);
 prior[1][24][3].K=a("HH|Watching beside Ada","HH|在阿达身边看电视","HH|喺阿達隔籬睇電視");prior[1][25][3].K=prior[1][24][3].K;
 
 if(f.trap===false)mon.find(r=>r[5]===95)[5]=260;
 if(f.clipLodge)mon.find(r=>r[5]===125)[3].G=a('Takes a key to the case','接过一把箱子钥匙','攞咗其中一條鎖匙');
 if(f.declare)mon.find(r=>r[5]===12)[5]=171;
 if(f.personal)mon.find(r=>r[5]===12)[5]=172;
 for(const [k,n] of Object.entries(ends))n.forEach((r,j)=>r[5]=216+Number(k)+j*9);
 // The method chosen in Lan Kwai Fong determines who handles the tagged envelopes.
 if(mode===2&&save&&save.end===3){
   const scene=ends[3][1];
   scene[3].G=f.crewTrust?a("Distributes the transfer at the pay window","在窗口分发统一转来的工钱","喺窗口派返一次過轉嚟嘅工錢"):a("Gives Rook the claim numbers without names","只把编号抄给阿珞","淨係抄低編號畀阿珞");
   if(!f.crewTrust)scene[3].M=a("Checking slips and sealing individual envelopes","核对工资单，逐人封装工钱","對糧單，逐份糧入信封");
 }
 if(home&&ending>=0&&save&&save.end===ending&&mode===2){
 if(ending===2&&!f.coSign)delete ends[2][1][3].K;
 if(ending===6)delete ends[6][2][3][f.roomOrder||f.ownFault?'B':'Y'];
 if(ending===7&&f.engineerCredit)delete ends[7][1][3].K;
 }
 runs=[...prior,mon,...ends];
 if(partial){
  if(at===12&&(!save||!f.declare&&!f.personal))delete mon[3][3].C;
  runs[2]=mon.filter(r=>r[5]===171||r[5]===172?at>=12:r[5]===260?at>=95:r[0]<=(at===58&&f.route!==undefined?'10:31':investigationTime[at]));
  if(ending>=0)runs[3+ending]=runs[3+ending].slice(0,1+(+q.get('ep')||0));
 }
 options=days.map((d,i)=>[i,d]).filter(([i])=>!partial||i===2||ending>=0&&i===3+ending);
 $('period').innerHTML=opts(options);
 events=options.flatMap(([c])=>runs[c].map((r,i)=>({c,i,r,m:lookup(r[3],r[2])})));
 let people=Object.keys(names).filter(k=>!partial||events.some(e=>e.m[k]));
 if(!people.includes(who))who='K';
 $('follow').innerHTML=opts(people.map(k=>[k,names[k]]));
 $('period').value=chapter;
 $('follow').value=who;
 if(!partial){directory();routes()}
}
function opts(data){return data.map(([k,l])=>'<option value="'+k+'">'+txt(l)+'</option>').join('')}
function load(c,i){
 const same=rows===runs[c];chapter=c;rows=runs[c];idx=Math.min(rows.length-1,Math.max(0,i));
 $('period').value=c;
 if(!same)$('jump').innerHTML=opts(rows.map(([time,where,z,w,title,id],j)=>[j,time+' · '+(c===2?title.split(' · ')[0]:where)]));
 $('slider').max=rows.length-1;$('slider').disabled=rows.length<2;
 draw();
}
function current(){return events.find(x=>x.c===chapter&&x.i===idx)}
function priorOf(k){
 if(chapter===0||k==='L')return;
 return events.filter(e=>e.c===chapter&&e.i<idx&&e.m[k]).at(-1)
}
function badge(k){return codes.includes(k)?'<img alt="" src="'+image(codes.indexOf(k))+'">':'<em aria-hidden="true">'+txt(names[k][0])+'</em>'}
function person(k,info,tag=''){
 let [z,detail]=info;
 return '<button class="person" data-who="'+k+'" aria-pressed="'+(who===k)+'">'+badge(k)+'<strong>'+txt(names[k])+'</strong><span>'+txt(tag+(z==='X'?dict.X:dict[z]))+'<br>'+txt(detail)+'</span></button>'
}
function jump(c,i,t,label,desc){
 return '<button class="stop" data-stop="'+c+','+i+'" aria-current="'+(chapter===c&&idx===i)+'"><time>'+txt(t)+'</time><span>'+txt(label)+'<small>'+txt(desc)+'</small></span></button>'
}
function draw(){
 const e=current(),[time,where,z,w,title,id]=e.r;
 $('jump').value=idx;$('slider').value=idx;
 $('slider').setAttribute('aria-valuetext',time+' · '+where);
 $('prev').disabled=idx===0;$('next').disabled=idx===rows.length-1;
 $('meter').innerHTML='<span>'+txt(time)+'</span><small>'+(idx+1)+' / '+rows.length+'</small>';
 let detail=chapter===2?story.find(c=>c.time<=time&&(!story[c.id]||story[c.id].time>time)):null;
 $('scene').innerHTML='<div><b>'+txt(detail?('0'+detail.id).slice(-2)+' · '+detail.title:days[chapter])+'</b><h2>'+txt(where)+'</h2></div><img src="'+image(id)+'" alt="'+txt(plates[id])+'"><p>'+txt(title)+'</p>';
 const last=priorOf(who);
 $('profileNote').hidden=partial||chapter!==2;
 updateHall(e);
 $('profileNote').textContent=partial?a('Through this scene','截至本幕','去到呢一幕'):chapter===2?[a('First choices · puzzles solved','首选项 · 全部解开','揀第一項 · 全部解到'),a('Second choices · missed clues','次选项 · 错过线索','揀第二項 · 錯過線索'),a('Saved choices','本机选择','呢部機嘅選擇'),a('Custom route','自选路线','自選路線')][mode]:chapter===0?a('Memories · some dates unknown','往事 · 部分日期不详','往事 · 部分日子未明'):chapter===1?a('Sunday reconstructed','周日事件还原','還原星期日經過'):days[chapter];
 let present=Object.keys(e.m),prev=Object.keys(names).filter(k=>!e.m[k]&&priorOf(k));
 $('cast').innerHTML=present.map(k=>person(k,e.m[k])).join('')+(present.length?'':'<p class="muted">'+a('No individual is placed here.','没有指明谁在这里。','冇講邊個喺度。')+'</p>');
 $('where').innerHTML=prev.map(k=>{let l=priorOf(k);return jump(l.c,l.i,l.r[0],names[k]+' · '+dict[l.m[k][0]],l.m[k][1])}).join('')+'<p class="muted">'+a('No other position recorded for this period.','这段时间没有其他行踪记录。','呢段時間冇其他行蹤紀錄。')+'</p>';
 $('roster').textContent=a('Last seen','最后出现','上次出現')+' · '+prev.length;
 let loc=e.m[who]||last?.m[who];
 if(!selected)$('picked').textContent=names[who]+' · '+(loc?(e.m[who]?'':a("Last seen ","最后记录 ","上次見到 ")+last.r[0]+' · ')+dict[loc[0]]+' — '+loc[1]:a("No location reported here.","此时没有位置记录。","呢一刻冇位置紀錄。"));
 else filterZone(selected);
 drawMap(e,loc);
 const path=events.filter(x=>x.m[who]&&(x.c<3||x.c===chapter||!events.some(v=>v.c<3&&v.m[who]))).filter((x,i,list)=>{let p=list[i-1];return !p||p.i!==x.i-1||p.c!==x.c||p.m[who].join()!==x.m[who].join()});
 $('trail').firstElementChild.textContent=names[who]+' · '+a('Route','路线','路線')+' ('+path.length+')';
 $('stops').innerHTML=path.map(({r,m,c,i})=>jump(c,i,r[0],days[c]+' · '+dict[m[who][0]],m[who][1])).join('')||a('No recorded stops.','没有行踪记录。','冇行蹤紀錄。');
 const n=path.filter(x=>x.c===chapter&&x.i<=idx).at(-1);
 if(n){let link=$('stops').querySelector('[data-stop="'+n.c+','+n.i+'"]');$('stops').scrollTop=link.offsetTop-$('stops').offsetTop}
}
function updateHall(e){
 const hall=$('hall'),p=e.r[5],day=e.c===2;
 hall.hidden=partial&&e.c===2&&e.r[0]<'15:15';
 hall.firstElementChild.textContent=a('Inside the Coliseum','红馆内部路线','紅館入面點行');
 if(hall.hidden)return;
 const zones=[a("Claims office","理赔部","理賠部"),a("Committee","听证室","聆訊室"),a("Projection room","放映室","放映室"),a("Sound booth","音控室","控制室"),a("Stage & wings","舞台与侧幕","舞台同側幕"),a("Room 204","204室","204室"),a("Hatch","传送窗","傳送窗"),a("Loading bay","装卸区","裝卸區"),a("Gate C","C闸口","C閘口"),a("Concrete plant","混凝土站","混凝土站")];
 const rooms=Array.from(zones,()=>[]);
 function mark(i,keys){for(const k of keys)if(e.m[k]?.[0]==='HH')rooms[i].push(k)}
 if(day){
  if(p>=12&&p<=13||p===171||p===172){mark(4,'KY');mark(0,'C')}
  if(p>=15&&p<=16)mark(0,'KYC');
  if(p===110){mark(8,'K');mark(9,'R')}
  if(p>=111&&p<=115)mark(9,'KRO');
  if(p===116)mark(3,'P');
  if(p===117){mark(4,'K');mark(3,'P')}
  if(p>=118&&p<=125){mark(p===119||p===120?5:3,'KPYG'.replace(p===125?'Y':'!',''))}
  if(p>=126&&p<=133){mark(2,'K'+(p===132?'':'Y')+(p<=131?'P':'')+(p===133?'G':''));if(p===132)mark(3,'P')}
  if(p>=135&&p<=143){mark(0,p===142?'KNG':'KNCG');mark(3,'P');mark(1,p===142?'SC':'S')}
 }else if(e.c===1){
  if(e.i===4)mark(4,'KY');
  if(e.i===7)mark(5,'T');
  if([9,10,11].includes(e.i)){mark(8,'IY');mark(5,'T');mark(4,'P')}
  if(e.i===13){mark(7,'YI');mark(5,'T')}
  if(e.i===14)mark(9,'I');
  if(e.i>=15&&e.i<=25){mark(5,'TV');mark(4,'AK');if(e.i===21)mark(4,'P');else mark(3,'P');if([18,22].includes(e.i))mark(7,'Y')}
  if(e.i===27)mark(8,'I')
 }
 const floor=(...set)=>'<div class="floor">'+set.map(k=>'<span class="'+(rooms[k].includes(who)?'at':rooms[k].length?'there':'')+'">'+zones[k]+(rooms[k].length?'<i>'+rooms[k].map(key=>names[key]).join(' · ')+'</i>':'')+'</span>').join('')+'</div>';
 const link=t=>'<div class="linker">'+t+'</div>';
 const full=!partial||p>=117;
 hall.lastElementChild.innerHTML=(full?floor(0,1)+link('↕')+floor(2)+link('↕')+floor(3,4)+link('↕'):'')+
 floor(5,6,7)+link('↗︎ '+(partial&&p<111?'':a('12 blocks','12块冰','12磚冰')))+floor(8)+link('↘︎ '+(partial&&p<111?'':a('8 blocks','8块冰','8磚冰')))+floor(9)+
 '<p>'+a("One lorry, two handcart trips. The ramps start at Gate C. Only ice fits through the hatch. The lift connects projection to Claims.","一辆货车进场，手推车运了两趟。两条坡道从C闸口出发。传送窗只能过冰块。放映室可乘电梯上理赔部。","一架貨車入場，手推車行兩轉。兩條斜路由C閘口出發。傳送窗淨係過到冰磚。放映室可以搭𨋢上理賠部。")+'</p>';
}
$('profileNote').onclick=()=>{if(partial){$('scope').focus();return}if(chapter===2){$('whatif').open=true;$('whatif').scrollIntoView({block:'start'});$('profile').focus()}else $('period').focus()};

function drawMap(e,loc){
 const z=e.r[2],colors=['#fff8e2','#ad3c21','#087463','#fff8e2'];
 let sequence=[];
 if(chapter===2||chapter===1){
  for(const v of events)if(v.c===chapter&&v.i<=idx&&v.m[who]&&pins[v.m[who][0]]&&v.m[who][0]!=='OH'&&v.m[who][0]!=='KP'){
   const code=v.m[who][0];if(sequence.at(-1)!==code)sequence.push(code)
  }
 }
 if(who==='L'||who==='M')sequence=[];
 let route=sequence.map(k=>pins[k].slice(0,2).join(',')).join(' ');
 if(chapter===10&&idx>=1&&['P','T'].includes(who))route='403,214 304,234 234,248';
 const city='<path fill="#dfdecb" d="M0 0H480V126L464 154 411 152 394 129 356 119 340 98 312 110 290 88 249 84 232 128 200 143 170 145 148 173 98 179 53 165 42 138 0 157Z M0 255L37 233 70 224 117 216 147 227 172 219 204 228 258 225 290 204 354 203 371 184 442 184 470 169 480 169V349H0Z"/>'+
 '<path d="M14 118L135 11M15 83L95 10M17 42L51 9M104 142L236 9M139 137L267 9M207 72L265 14M322 9L406 84 462 85M374 10L469 61M10 314L80 245M14 340L99 255M305 327L373 259 424 255 461 216M379 338L475 248M414 339L475 278" stroke="#d3d3bf" fill="none" stroke-width="1.5"/>'+
 '<path d="M74 25L86 66 70 111 104 155M86 66L200 119 316 48 384 93 421 138M86 66L316 48M200 119L384 93M96 319L184 274 114 239 66 277 65 206M96 319L232 323 304 234 234 248M304 234L403 214" fill="none" stroke="#83998b" stroke-width="1.8"/>'+
 '<path d="M304 234L216 192 200 119M65 206L316 48M421 138L86 66" stroke="#87aaa3" fill="none" stroke-dasharray="5 5" stroke-width="1.8"/>'+
 '<path stroke="#8eaca6" d="M0 351H480 M124 358V397M281 358V397M365 358V397" opacity=".65"/>';
 const points=Object.entries(pins).map(([k,[x,y,name,o]])=>{
 const hot=k===z,known=Object.values(e.m).some(([s])=>s===k),watch=loc?.[0]===k;
 const state=hot?1:known?2:watch?3:0;
 const radius=state?8:4.8;
 return '<g role="button" tabindex="0" data-zone="'+k+'" aria-label="'+txt(name)+'" class="'+(hot?'hot ':'')+(o?'water':'')+'" transform="translate('+x+','+y+')"><rect x="-28" y="-16" width="56" height="42" fill="transparent"/>'+
 (watch||k===selected?'<circle r="12" stroke="'+(o?'#fbb775':'#9d371b')+'" stroke-width="2.1" fill="none" '+(!e.m[who]?'stroke-dasharray="3 2"':'')+'/>':'')+
 '<circle r="'+radius+'" fill="'+colors[state]+'" stroke="'+(state&&state<3?'#ffefd6':'#325f5d')+'" stroke-width="2"/><text y="'+(k==='WC'?21:k==='CE'?20:22)+'" text-anchor="middle">'+txt(name)+'</text></g>'
 }).join('');
 $('map').innerHTML='<svg viewBox="0 0 480 405" role="group" aria-label="'+a('Hong Kong · route schematic','香港路线示意图','香港路線示意圖')+'">'+city+
 (route?'<polyline points="'+route+'" stroke="#c66235" stroke-width="3.4" opacity=".94" fill="none" stroke-linejoin="round"/>':'')+points+'</svg>';
}
function filterZone(z){
 const these=events.filter(e=>(e.c===10&&e.i===1&&['CB','NP'].includes(z))||e.r[2]===z||Object.values(e.m).some(([s])=>s===z));
 const subset=these.filter((v,j)=>{const p=these[j-1];return !p||p.c!==v.c||p.i!==v.i-1||p.r[1]!==v.r[1]||v.i===idx&&chapter===v.c});
 const descriptions={OH:a("The shipyard, the other Coliseum and the other Mutual are across the link. Only signals cross.","船厂、另一座红馆和另一家双城互保在线路彼端。只有信号能穿过。","船廠、另一座紅館同另一間雙城互保喺條線嗰邊。淨係訊號過到去。"),KP:a("The wage desk, listening room and repair shop share three bays. Their shore is unspecified.","工资核对处、听音室和维修铺共用码头的三个摊位。哪一岸未交代。","核薪處、試聽室同維修舖都喺碼頭，冇講邊一岸。"),HH:a("Gate C connects uphill to the loading hatch and downhill to the concrete plant. Room 204 is below the sound booth. The lift goes up to Claims.","从C闸口上坡到装卸窗，下坡到混凝土搅拌站。204室在录音间下方，电梯通往楼上的理赔部。","C閘上斜去裝卸窗，落斜去混凝土攪拌站。204室喺錄音室下面，搭𨋢上理賠部。")};
 $('picked').innerHTML='<button id="clear" style="float:right">×</button><strong>'+txt(dict[z])+'</strong><p>'+txt(!partial&&descriptions[z]||'')+'</p><div style="max-height:195px;overflow:auto">'+(subset.map(e=>{
 let remote=Object.keys(e.m).filter(k=>e.m[k][0]===z);
 return jump(e.c,e.i,e.r[0],days[e.c]+' · '+(e.r[2]===z||!remote.length?e.r[1]:e.m[remote[0]][1]),remote.map(k=>names[k]).join(' · '))
 }).join('')||a('No scene in this selection.','当前范围没有场景。','呢度暫時冇場景。'))+'</div>';
 $('clear').setAttribute('aria-label',a('Close','关闭','關閉'));
}
function directory(){
 $('places').innerHTML=Object.keys(dict).map(k=>'<button data-zone="'+k+'">'+txt(dict[k])+'</button>').join('')+
 '<p class="muted">'+a("Background reading only · The history notes also mention ice works at Aberdeen, Castle Peak and Tai Po, and radio reception at Mount Butler. No character visits those sites during the investigation.","背景资料另提及香港仔、青山和大埔的制冰厂，以及毕拿山的无线电接收站。调查中没有人前往这些地点。","背景資料仲提到香港仔、青山同大埔嘅冰廠，同埋畢拿山嘅無線電接收站。查案嗰陣冇人去過呢幾度。")+'</p>';
}
function routes(){
 let o=[[0,a("First choices · puzzles solved","首选项 · 全部解开","揀第一項 · 全部解到")],[1,a("Second choices · missed clues","次选项 · 错过线索","揀第二項 · 錯過線索")]];
 if(save)o.push([2,a('Saved choices','本机选择','呢部機嘅選擇')]);
 o.push([3,a('Custom route','自选路线','自選路線')]);
 let s='<label>'+a('Monday · locations by choice','周一 · 选择如何影响行踪','星期一 · 選擇點樣影響行蹤')+'<select id="profile">'+opts(o)+'</select></label>';
 const flags=mode===1?alt:mode===2?save.flags:mode===3?custom:base;
 if(mode===3)for(const k of ['route','deal','signDesk','bell','feed','clipLodge','market','trap']){
 let [x,y]={
 route:[a("Disc arrives","光盘送达","光碟送到"),a("Disc stays in Kowloon","光盘留在九龙","光碟留喺九龍")],
 deal:[a("Signed statement","证词已签","簽咗口供"),a("Unsigned statement","证词未签","冇簽口供")],
 signDesk:[a("Claude signs","方总签字","方生簽名"),a("Kit signs","阿杰签字","阿傑簽名")],
 bell:[a("Reach the other Kit","接通另一位阿杰","搵到另一邊阿傑"),a("Call Yan only","只打给阿欣","淨係打畀阿欣")],
 feed:[a("Five frames saved","保存五帧","留低五格"),a("Missing frames","缺少画面","漏咗幾格")],
 clipLodge:[a("Two keys","两把钥匙","兩條鎖匙"),a("Paid extract","计薪片段","計薪片段")],
 market:[a("15 minutes to speak","发言15分钟","發言15分鐘"),a("3 minutes to speak","发言3分钟","發言3分鐘")],
 trap:[a("Printed time","打印时间","印到時間"),a("Blank slip","空白纸条","白紙仔")]
 }[k];s+='<label>'+verbs[games.indexOf(k==='signDesk'?'market':k==='clipLodge'?'splice':k)]+'<select data-flag="'+k+'">'+opts([[1,x],[0,y]])+'</select></label>'
 }
 $('variants').innerHTML=s+'<small>'+a("Only this map changes. Your game and unlocked endings stay as they are.","只会改变地图显示，游戏存档和已解锁的结局保持不变。","淨係改幅圖，存檔同解鎖咗嘅結局都唔會變。")+'</small>';
 $('profile').value=mode;document.querySelectorAll('[data-flag]').forEach(el=>el.value=+!!flags[el.dataset.flag]);
}
function refresh(useAt=false){
 const clock=current()?.r[0];init();getData();
 if(chapter===2){
  let i=runs[2].findIndex(r=>r[0]===(useAt?investigationTime[at]:clock));idx=partial&&useAt?runs[2].length-1:i>=0?i:idx;
 }
 load(chapter,idx)
}
$('period').onchange=()=>{selected='';load(+$('period').value,0)};
$('jump').onchange=()=>load(chapter,+$('jump').value);
$('slider').oninput=()=>load(chapter,+$('slider').value);
$('next').onclick=()=>load(chapter,idx+1);
$('prev').onclick=()=>load(chapter,idx-1);
$('follow').onchange=()=>{selected='';who=$('follow').value;draw()};
$('language').onchange=()=>{Locale.select($('language').selectedIndex);refresh()};
$('scope').onclick=()=>{
 if(!partial){partial=home;chapter=home&&ending>=0?3+ending:2;idx=chapter===2?0:+q.get('ep')||0;mode=home&&save?2:0;selected='';who='K';refresh(true)}
 else {partial=false;refresh()}
};
$('variants').onchange=e=>{
 let k=e.target.dataset.flag;
 if(k){custom[k]=!!+e.target.value;if(k==='clipLodge')custom.clipSeal=!custom[k];if(k==='signDesk')custom.signRisk=!custom[k]}
 else {if(+e.target.value===3)custom={...(mode===1?alt:mode===2?{...base,...save.flags}:base)};mode=+e.target.value}
 refresh();$('whatif').open=true;
};
document.addEventListener('keydown',e=>{if(e.target.closest('svg [data-zone]')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
document.addEventListener('click',e=>{
 const item=e.target.closest('[data-who],[data-zone],[data-stop],#clear');if(!item)return;
 const d=item.dataset;
 if(d.zone){selected=selected===d.zone?'':d.zone;draw();if(!item.closest('svg'))$('map').scrollIntoView({block:'start'});else if(selected)$('picked').scrollIntoView({block:'nearest'});return}
 selected='';
 if(d.stop){let [c,i]=d.stop.split(',').map(Number);load(c,i);$('controls').scrollIntoView({block:'start'})}
 else if(d.who){who=d.who;$('follow').value=who;draw();$('map').scrollIntoView({block:'nearest'})}
 else draw();
});
init();getData();
if(chapter===2)idx=partial?runs[2].length-1:Math.max(0,runs[2].findIndex(r=>r[0]===investigationTime[at]));
load(chapter,idx);
})();
