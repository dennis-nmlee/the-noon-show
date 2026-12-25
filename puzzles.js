/* All interactions are local to one mounted chapter. No hidden timers when disposed. */
(() => {
  'use strict';
  const nfmt = n => n.toLocaleString('en-HK');
  const pad = n => String(n).padStart(2, '0');
  const hhmm = m => pad(Math.floor(m / 60) % 24) + ':' + pad(m % 60);
  const row = (x,y) => '<div class="pb-row">'+x+y+'</div>';
  const grid = (n,x,style='') => '<div class="pb-grid '+style+'" style="--n:'+n+'">'+x+'</div>';
  const note = x => '<p class="pb-note">'+x+'</p>';
  const quote = x => '<p class="pb-quote">'+L('“','“','「')+x+L('”','”','」')+'</p>';
  const paper = x => '<div class="pb-sheet">'+x+'</div>';
  const fine = x => '<div class="pb-fine">'+x+'</div>';
  const wide = x => '<span class="pb-copy">'+x+'</span>';
  const large = x => '<span class="pb-big">'+x+'</span>';
  const stack = (title,description) => '<b>'+title+'</b><small>'+description+'</small>';
  const para = x => '<p>'+x+'</p>';
  const msg = x => '<div role="status" class="pb-note">'+x+'</div>';
  const btn = (id,label,cls='',disabled=false,chosen=null,alt='') =>
    '<button type="button" data-p="'+id+'" class="'+cls+'"'+(disabled?' disabled':'')+
    (chosen==null?'':' aria-pressed="'+!!chosen+'"')+(alt?' aria-label="'+alt+'"':'')+'>'+label+'</button>';
  const next = (label,disabled=false) => grid(1,btn('submit',label,'pb-next',disabled));
  const rest = (label,id='reset') => grid(1,btn(id,label,'pb-rest'));
  const ary = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
  const alphabet = 'ABCDEFGHIJKLMN';
  const saveCopy = x => JSON.parse(JSON.stringify(x));
  const copy = (x,get) => x.map(get).join('');
  const choices = (choices,selected,id='pick',cols=1) =>
    grid(cols,copy(choices,(x,i)=>btn(id+i,cols===1?wide(x):x,'',false,selected===i)));
  const board = (title,lead,content) => '<h2 tabindex="-1">'+title+'</h2>'+para(lead)+content;
  const qty = (label,id,n,min,max,step=1) =>
    L("<div class=\"pb-qty\"><span>Blocks</span>","<div class=\"pb-qty\"><span>冰块数</span>","<div class=\"pb-qty\"><span>冰磚數量</span>")+btn('minus'+id,'−','',n<=min,null,L("Reduce ","减少","減少")+label+L(" by ","，数量为","，數量係")+step)+
    '<b>'+n+'</b>'+btn('plus'+id,'+','',n>=max,null,L("Increase ","增加","增加")+label+L(" by ","，数量为","，數量係")+step)+'</div>';

  const initial=[12,14,24,25,27,37,39,39], wall=[16,13,26];
  // Allow recovery at the desk even if a browser restores an incomplete puzzle record.
  function restore(id,x) {
    const int=(a,lo,hi)=>Number.isInteger(a) && a>=lo && a<=hi;
    const arr=(a,min,max,lo,hi)=>Array.isArray(a) && int(a.length,min,max) && a.every(i=>int(i,lo,hi));
    const unique=a=>new Set(a).size===a.length;
    const rack=a=>Array.isArray(a) && a.length===8 && a.every(t=>initial.includes(t)||wall.includes(t));
    const triple=a=>arr(a,3,3,-1,2);
    if (!x || typeof x!=='object' || Array.isArray(x)) return {};
    const valid={
      docket:()=>int(x.doc,0,2)&&arr(x.read,1,3,0,2)&&unique(x.read)&&int(x.q,-1,2)&&int(x.answer,-1,2),
      brine:()=>arr(x.order,0,4,0,3)&&unique(x.order),
      tiles:()=>rack(x.hand)&&int(x.taken,0,3)&&Array.isArray(x.history)&&x.history.length===x.taken&&x.history.every(rack),
      unit:()=>int(x.unit,-1,15)&&int(x.clue,0,2),
      route:()=>triple(x.steps),
      deal:()=>arr(x.said,0,3,0,2),
      market:()=>arr(x.picks,0,3,0,5)&&unique(x.picks),
      trap:()=>int(x.line,0,2)&&int(x.pin,-1,11),
      bell:()=>typeof x.felt==='boolean',
      melt:()=>arr(x.blocks,3,3,0,8)&&x.blocks.reduce((a,b)=>a+b,0)<=8,
      splice:()=>triple(x.frame),
      audit:()=>triple(x.amount)
    };
    const timer=()=>x.active===true&&typeof x.free==='boolean'&&int(x.hits,0,4)&&Number.isFinite(x.until)&&(x.left===undefined||(Number.isFinite(x.left)&&x.left>0&&x.left<=3000))&&(x.paused===undefined||typeof x.paused==="boolean");
    return (valid[id]||timer)()?saveCopy(x):{};
  }

  function mountPuzzle(host, id, options={}) {
    const {sound=()=>{}, done=()=>{}, save=()=>{}, relaxed=false} = options;
    let imageWait=0,answerReady=0,s=restore(id,options.state), dead=false, raf=0, acting=false;
    const root=document.createElement('div');
    root.className='pb';
    root.dataset.game=id;
    host.replaceChildren(root);
    const part = sel => root.querySelector(sel);
    const addDefault = init => {
      for (const k in init) if (s[k]===undefined) s[k]=init[k];
    };
    const clean = () => {
      dead=true;
      clearTimeout(imageWait);
      cancelAnimationFrame(raf);
      root.removeEventListener('click',onClick);
      root.removeEventListener('keydown',onKey);
      dialog?.removeEventListener('close',focusSignal);
      document.removeEventListener('visibilitychange',onVisible);
      window.removeEventListener('pagehide',pause);
      window.removeEventListener('blur',pause);
      window.removeEventListener('orientationchange',pause);
      document.removeEventListener('puzzlepause',pause);
    };
    function finish(pass, text) {
      if (dead) return;
      clean();
      done(!!pass,text);
    }
    function render(content) {
      if (dead) return;
      const prev=document.activeElement;
      const key=prev?.dataset?.p;
      const focus=key && root.contains(prev) && prev.matches(':focus-visible');
      root.innerHTML=content;
      if (focus) {
        const tgt=part('[data-p="'+key+'"]:not(:disabled)') || part('button:not(:disabled)') || part('h2');
        tgt?.focus({preventScroll:true});
      }
    }
    function commit() {
      if (dead) return;
      save(saveCopy(s));
      draw();
    }
    function onClick(e) {
      const target=e.target.closest('button[data-p]');
      if (!dead && !acting && target && !target.disabled && root.contains(target)) {
        const id=target.dataset.p;
        // A double tap on an answer should not choose the next reply in the same position.
        if((id.startsWith('say')||id==='submit')&&e.detail>0&&performance.now()<answerReady)return;
        if(id.startsWith('say')&&e.detail>0)answerReady=performance.now()+240;
        press(id);
      }
    }
    function onKey(e) {
      if (timed && s.active && !s.paused && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && /^[1-5]$/.test(e.key)) {
        e.preventDefault();
        press('tap'+(Number(e.key)-1));
      }
    }
    function onVisible() { if(document.hidden)pause(); }
    function press(key) {
      if (dead || acting || dialog?.open) return;
      acting=true;
      try {
        const i=Number(key.match(/\d+$/)?.[0]||0);
        if(timed && s.active && !s.free && !s.paused && !remaining())return expire();
        if(timed&&s.paused&&key!=='start')return;
        if (!timed || !key.startsWith('tap') || activeTarget()===i) sound();
        play(key,i);
      } finally {acting=false;}
    }

    const timeSheets={
      relay:[L("When was the ice loaded?","冰是几点装车的？","啲冰幾點上車？"),L("Follow the lights on Rook’s replay to verify when the factory loaded the lorry.","跟着阿珞放的录像，按亮灯的顺序操作，查出冰厂几点装的车。","睇阿珞段翻播，跟住啲燈撳，查清楚冰廠幾點上貨。"),[2,0,4,1,3],
        'The last block went down the lorry chute at 11:16 on Sunday. The pipe burst 24 minutes later.',
        'The replay ended before you caught all five lights. The driver’s paperwork says 11:16 on Sunday. You still need a second source for that time.'],
      cable:[L("Keep the call connected","别让电话断线","唔好畀通電話斷線"),L("Switch channels as each cable car passes. You need a clear recording of the other Kit’s account.","每有一辆缆车经过就切换频道。你得把另一个阿杰的话录清楚。","每逢有架纜車經過就轉台。你要錄清楚另一個阿傑講嘅嘢。"),[1,4,2,0,3],
        'The other Kit’s voice comes through clearly. You can put a complete recording of his reply in the case file.',
        'A cable car cuts across the signal. The recording has gaps. You’ll have to ask the other Kit to repeat his answer.'],
      feed:[L("Who can Ada see?","阿达看得见谁？","阿達見到邊個？"),L("The archive has marked five frames from the director’s recording. Each lit key saves one frame.","档案馆从导播的录像里标出了五帧画面。每按一次亮起的键，就能保存一帧。","檔案館喺導播段片度揀咗五格畫面。每撳一下着燈嘅掣，就可以留低一格。"),[4,0,3,1,2],
        'You save all five frames for the investigation. They show the other Ada watching the crew in our dressing room. The pictures stay private.',
        'You missed part of the video. You can hear the pause in Ada’s song, but you’ll need Yan to tell you what Ada saw.']
    };
    const timed=timeSheets[id];
    const activeTarget=()=>timed[2][s.hits];
    const dialog=document.querySelector('#panel');
    let deadline=0;
    function focusSignal(){
      // A language change replaces the grid while the dialog is open.
      if(dead||!root.isConnected||dialog?.open||!s.active)return;
      const screen=part('.pb-screen');
      const target=s.paused?part('[data-p="start"]'):screen;
      target.focus({preventScroll:true});
      const rect=screen.getBoundingClientRect();
      if(rect.top<0||rect.bottom>innerHeight)screen.scrollIntoView({block:'center',behavior:'instant'});
    }
    function expire(){finish(false,timed[4])}
    // Save the remaining budget. Wall time spent behind a menu or off the page never counts.
    function remaining(){return Math.min(3000,Math.max(0,deadline-performance.now()))}
    function saveSignal(){
      s.left=s.free?3000:remaining();
      s.until=Date.now()+s.left;
      save(saveCopy(s));
    }
    function pause(){
      if(dead||!timed||!s.active||s.free||s.paused)return;
      cancelAnimationFrame(raf);
      if(!remaining())return expire();
      s.paused=true;
      saveSignal();
      paintSignal();
    }
    function tick(){
      cancelAnimationFrame(raf);
      if(dead||!s.active||s.paused||s.free)return;
      if(document.hidden||dialog?.open)return pause();
      const left=remaining();
      if(!left)return expire();
      part('.pb-clock i').style.transform='scaleX('+(left/3000)+')';
      raf=requestAnimationFrame(tick);
    }
    function paintSignal(){
      const free=s.active?s.free:relaxed, live=s.active&&!s.paused;
      const label=part('[data-p="start"]'),grid=part('.pb-screen');
      grid.classList.toggle('live',live);
      grid.classList.toggle('frozen',!!s.paused);
      part('.count').textContent=pad(s.hits)+' / 05';
      part('.phase').textContent=free?L("Untimed","不限时","不限時"):s.paused?L("Paused · ","已暂停 · ","已暫停 · ")+(Math.ceil(s.left/100)/10).toFixed(1)+L(" s"," 秒"," 秒"):live?L("Live","计时中","計時中"):L("3 seconds","3秒","3秒");
      part('.pb-clock i').style.transform='scaleX('+((free||!s.active)?1:s.left/3000)+')';
      root.querySelectorAll('.pb-pad').forEach((el,i)=>{
        const hit=timed[2].slice(0,s.hits).includes(i);
        const lit=live&&activeTarget()===i;
        const mode=lit?'lit':hit?'done':'idle';
        el.disabled=!live;
        if(el.dataset.state===mode)return;
        el.dataset.state=mode;
        el.className='pb-pad '+(lit?'pb-lit':hit?'pb-done':'');
        el.setAttribute('aria-label',L("Key ","按键","按鍵")+(i+1)+(lit?L(", tap now","，马上点","，即刻撳"):hit?L(", held","，已按下","，撳咗"):''));
        el.innerHTML='<span class="lens" aria-hidden="true">'+(lit?'✦':hit?'✓':i+1)+'</span>'
      });
      label.textContent=s.paused?L("Resume","继续","繼續"):live?L("Follow the star","跟着星号点","跟住粒星撳"):free?L("Begin untimed","开始 · 不限时","開始 · 不限時"):L("Begin · 3 seconds","开始 · 3秒","開始 · 3秒");
      label.disabled=live;
      part('.pb-signal-note').textContent=s.paused?L("Your taps are saved. Resume when you’re ready.","刚才点的都算数。准备好再继续。","頭先撳過嘅都計。準備好先繼續。"):live?L("Key ","按键","按鍵")+(activeTarget()+1)+L(" is lit.","亮了。","着咗。"):L("Tap the lit key. On a keyboard, keys 1–5 match the panel from left to right.","点亮起的按键，或按数字键1至5。","撳着燈嘅掣，或者用數字掣1至5。");
    }
    function drawTimer(){
      addDefault({hits:0,active:false});
      const free=s.active?s.free:relaxed;
      if(s.active&&!free){
        // Resuming a prior build with an absolute deadline keeps any time left on that attempt.
        if(!Number.isFinite(s.left))s.left=Math.max(0,Math.min(3000,s.until-Date.now()));
        if(s.left<=0)return expire();
        s.paused=true;
      }
      render(board(timed[0],timed[1]+' '+(free?L("Follow the star five times at your own pace.","跟着星号点五次，不限时。","跟住粒星撳五次，唔限時。"):L("Tap the star <b>five times in three seconds</b>. It moves after each hit.","<b>三秒内点中五次星号</b>。每点中一次，星号就会换位置。","<b>三秒內撳中粒星五次</b>。每撳中一次，粒星就會轉位。")),
        '<div class="pb-screen pb-'+id+'" tabindex="-1">'+
        row('<b class="count"></b>','<span class="phase pb-note"></span>')+
        '<div class="pb-clock" aria-hidden="true"><i></i></div>'+
        '<div class="machine"><img alt="" width="764" height="508" src="art/'+id+'.webp">'+grid(5,ary(5,i=>btn('tap'+i,String(i+1),'pb-pad',true)))+'</div>'+
        btn('start',L("Begin","开始","開始"),'pb-next')+'</div><div role="status" class="pb-note pb-signal-note"></div>'+
        (!s.active?grid(1,btn('pace',free?L("Use the three-second timer","改为限时三秒","改做限時三秒"):L("Play without a timer","改为不限时","改做不限時"),'pb-rest')):'')));
      paintSignal();
      // A slow image load should never spend the player's three seconds.
      const face=part('.machine img'), trigger=part('[data-p="start"]');
      const ready=()=>{
        clearTimeout(imageWait);
        if(dead||!face.isConnected)return;
        if(!s.active||s.paused)face.parentElement.classList.toggle('offline-panel',!face.naturalWidth);
        if(!s.active||s.paused)trigger.disabled=false;
      };
      trigger.disabled=true;
      imageWait=setTimeout(ready,3500);
      if(face.decode)face.decode().then(ready,ready);
      else if(face.complete)ready();
      else{
        face.addEventListener('load',ready,{once:true});
        face.addEventListener('error',ready,{once:true});
      }
    }
    function playTimer(k,i){
      if(k==='pace'&&!s.active){
        options.changePace?.();
        return;
      }
      if(k==='start'&&(!s.active||s.paused)){
        if(document.hidden||dialog?.open)return;
        if(!s.active){s.free=!!relaxed;s.left=3000}
        s.paused=false;s.active=true;
        const pace=part('[data-p="pace"]');
        if(pace)pace.style.visibility='hidden';
        paintSignal();
        focusSignal();
        deadline=performance.now()+s.left;
        saveSignal();tick();
      }else if(k.startsWith('tap')&&s.active&&!s.paused&&i===activeTarget()){
        if(++s.hits===5)return finish(true,timed[3]);
        saveSignal();paintSignal();
      }
    }
    function docket() {
      addDefault({doc:0,read:[0],q:-1,answer:-1});
      const docs=[
        [L("Order","订单","訂單"),L("Saturday · Concert office","星期六 · 演唱会办公室","星期六 · 演唱會辦事處"),L("One tonne (1,000 kg) of ice to build steps round Ada Mui’s piano. Deliver to Gate C on Sunday. Bill the concert producer.","订冰一吨（1,000公斤），用于在梅雅达的钢琴四周搭冰台阶。星期日送到C闸口，费用由演唱会制作人承担。","訂冰一噸（1,000公斤），用嚟圍住梅雅達部鋼琴砌樓梯。星期日送到C閘口，演唱會製作人埋單。")],
        [L("Notice","通知","通知"),L("Sunday · 11:45","星期日 · 11:45","星期日 · 11:45"),L("A cooling pipe burst at 11:40. The concert here in Hung Hom is off. Cancel all outstanding stage orders.","11:40，冷却水管爆裂。红磡这场演唱会取消。取消所有尚未交货的舞台订单。","11:40冷卻水喉爆裂。紅磡呢場演唱會取消。所有未交貨嘅舞台訂單一律取消。")],
        [L("Receipt","收货单","收貨單"),L("Sunday · Gate C","星期日 · C闸口","星期日 · C閘口"),L("12:00 · Lorry in, 6,420 kg. Signed by Y.S. The gate clerk added the exit weight later, 5,420 kg. The box for use of ice is blank.","12:00，货车进场，重6,420公斤。签收人 Y.S.。闸口职员后来补记离场重量，5,420公斤。用冰一栏空白。","12:00，貨車入場重6,420公斤。簽收人係 Y.S.。閘口職員之後補上出閘重量，5,420公斤。啲冰去咗邊嗰欄冇填。")]
      ];
      const questions=[L("Why take the ice after the show was cancelled?","演出取消了，为什么还要收冰？","場騷取消咗，點解仲收冰？"),L("Has the producer paid for the ice?","制作人付过冰钱了吗？","製作人畀咗冰錢未？"),L("Why order it in blocks?","为什么要订整块的冰？","點解要訂成磚嘅冰？")];
      const replies=[
        L("The air conditioning had gone. I had a roomful of people behind the stage. See the Y.S. there? I signed the moment he arrived.","空调停了，后台挤了满满一屋子人。看到 Y.S. 了吗？车一到我就签了。","冷氣壞咗，後台成間房都係人。見唔見到 Y.S.？架車一到我就簽咗。"),
        L("I only signed for the delivery. You’ll have to ask the producer about payment.","我只管签收。付没付钱你得问制作人。","我淨係簽收咋。畀咗錢未，你要問製作人。"),
        L("Ada wanted ice steps round the piano for the second half. Small blocks would have melted before the last song.","阿达想在下半场用冰块在钢琴旁垒台阶。冰块小了，唱不到最后一首歌就化了。","阿達想下半場喺鋼琴邊用冰砌級樓梯。細磚冰，未唱到最後一首就溶晒。")
      ];
      const doc=docs[s.doc];
      render(board(L("The ice bill","这笔冰钱","呢張冰單"),L("Read the order, notice and receipt. You can ask Yan one question. Decide what the documents prove so far.","看完订单、通知和收货单，再问阿欣一个问题。眼前的文件能证明什么？","睇齊訂單、通知同收貨單，再問阿欣一條問題。呢幾份文件證明到啲乜？"),
        grid(3,copy(docs,([name],i)=>btn('doc'+i,name+(s.read.includes(i)?' ✓':''),'',false,i===s.doc)))+
        paper(fine(doc[1])+para(doc[2]))+
        fine(L("Ask Yan","问阿欣","問阿欣"))+
        (s.q===-1?grid(1,copy(questions,(x,i)=>btn('ask'+i,wide(x)))):quote(replies[s.q]))+
        (s.read.length===3 && s.q!==-1?
          fine(L("What goes in your report?","报告里怎么写？","份報告點寫？"))+
          choices([L("The ice went on stage as ordered.","冰按订单要求送上了舞台。","批冰跟足張單，送咗上舞台。"),L("The cancellation stopped the delivery.","演唱会取消，冰也没送来。","場騷取消咗，批冰亦冇送到。"),L("The full tonne arrived. Its use is still unclear.","一吨冰全部送到了，用途还不清楚。","成噸冰送齊，仲未知用咗喺邊。")],s.answer)+
          next(L("File this finding","记录调查结果","記低調查結果"),s.answer<0):
          msg(s.read.length+L(" of 3 documents read."," / 3 份文件已读。"," / 3 份文件睇咗。")+(s.q===-1?L(" Ask Yan one question.","请问阿欣一个问题。","問阿欣一條問題。"):'')))));
    }
    function playDocket(k,i) {
      if (k.startsWith('doc')) { s.doc=i; if (!s.read.includes(i)) s.read.push(i); }
      if (k.startsWith('ask')) s.q=i;
      if (k.startsWith('pick')) s.answer=i;
      if (k==='submit') return finish(s.answer===2,s.answer===2?
        'The lorry left Gate C exactly 1,000 kg lighter. Yan’s initials confirm receipt at noon, 15 minutes after cancellation. Now you need to find out where that ice went.':
        (s.answer===0?'The order says where the ice was supposed to go. The receipt leaves its actual use blank.':'The cancellation went out at 11:45. At noon the lorry still unloaded 1,000 kg at Gate C.')+' Claude asks for more evidence before he accepts your report.');
      commit();
    }
    const racks=[
      ['A','16:15',L("18 h","18小时","18小時"),'—'],['B','18:00',L("15 h","15小时","15小時"),'—'],['C','17:00',L("17 h","17小时","17小時"),L("60 min","60分钟","60分鐘")],['D','17:30',L("16 h","16小时","16小時"),'—']
    ];
    function brine() {
      addDefault({order:[]});
      render(board(L("Ready by 11:16?","11:16前能冻好吗？","11:16前趕唔趕得切？"),L("Wing filled four rows of five blocks on Saturday. Tap them in the order they were ready on Sunday, <b>earliest first</b>.","荣叔星期六给四排冰模灌了水，每排五块。按星期日冻好的时间点选各排，<b>先点最早的</b>。","榮叔星期六入咗四排冰模，每排五磚。跟星期日結好冰嘅時間逐排撳，<b>最早嗰排撳先</b>。"),
        note(L("Add the freezing time to each start time. If the pump stopped, add the delay too.","从注水时间算起，加上冷冻时长。水泵停过的话，还要加上停泵时间。","由入水嗰刻計起，加埋結冰要用嘅時間。停過泵嘅話，停咗幾耐就要加返幾耐。"))+
        grid(2,copy(racks,([code,time,span,delay],i)=>{
          const pos=s.order.indexOf(i);
          return btn('rack'+i,stack(L("Row ","冰模","冰模")+code+(pos>=0?' · №'+(pos+1):''),time+' + '+span+'<br>'+(delay==='—'?L("No stop","未停泵","冇停泵"):L("Stop ","停泵","停泵")+delay)),'pb-square',false,pos>=0);
        }))+
        paper(row(fine(L("Lift order","起吊顺序","起吊次序")),large(ary(4,i=>alphabet[s.order[i]]||'·').split('').join('  ')))+
          msg(s.order.length?L("Tap a selected row to remove it.","再点一次就能移除。","再撳一次就可以取消。"):L("The crane lifts one row at a time.","起重机一次只能吊起一排。","天車一次只可以吊起一排。")))+
        next(L("Check the times","核对时间","核對時間"),s.order.length!==4)+rest(L("Start over","重新排列","重新排過"))));
    }
    function playBrine(k,i) {
      if (k==='submit') {
        const pass=s.order.join('')==='1302';
        return finish(pass,pass?'B at 09:00, D at 09:30, A at 10:15 and C at 11:00. All twenty blocks could have been ready 16 minutes before the loading time on the driver’s card. Wing signs your calculation.':
          'Wing checks your order. “B, D, A, then C. That hour without a pump put C last.” The ice could have been ready for 11:16, but Wing won’t sign the figures you gave him.');
      }
      if (k==='reset') s.order=[];
      else if (s.order.includes(i)) s.order.splice(s.order.indexOf(i),1);
      else s.order.push(i);
      commit();
    }

    // One exposed wall. Exact pair + two melds, including ambiguous decompositions.
    const suits=['',L("dots","筒","筒"),L("bamboo","条","索"),L("characters","万","萬")];
    function tile(t) {
      const suit=Math.floor(t/10), n=t%10;
      const dots=[
        [],[[12,12]],[[7,6],[17,18]],[[5,5],[12,12],[19,19]],[[6,6],[18,6],[6,18],[18,18]],
        [[4,4],[20,4],[12,12],[4,20],[20,20]],
        [[7,4],[17,4],[7,12],[17,12],[7,20],[17,20]],
        [[5,4],[12,4],[19,4],[7,12],[17,12],[7,20],[17,20]]
      ];
      const symbol=suit===3?'<text x="12" y="20" text-anchor="middle" font-size="20" fill="#9d3421">萬</text>':
        copy(dots[n],([x,y])=>suit===1?
          '<circle cx="'+x+'" cy="'+y+'" r="2.75" stroke="#255473" stroke-width="1.7" fill="none"/>':
          '<path d="M'+x+' '+(y-2.4)+'v4.8" stroke="#126457" stroke-width="3.5" stroke-linecap="round"/>');
      return '<span class="pb-tile" aria-label="'+n+' '+suits[suit]+'">'+'<span class="denom">'+(suit===3?['','一','二','三','四','五','六','七','八','九'][n]:n)+'</span><svg viewBox="0 0 24 24" aria-hidden="true">'+symbol+'</svg></span>';
    }
    function melds(hand) {
      if (!hand.length) return true;
      const t=hand[0];
      for (const rest of [[t,t],[t+1,t+2]]) {
        let h=hand.slice(1);
        for (const r of rest) { const ix=h.indexOf(r); if (ix<0) break; h.splice(ix,1); }
        if (h.length===hand.length-3 && melds(h)) return true;
      }
      return false;
    }
    function hasHand(h) {
      return h.some((t,i)=>h[i+1]===t && melds(h.filter((_,j)=>j!==i && j!==i+1)));
    }
    function tiles() {
      addDefault({hand:initial.slice(),taken:0,history:[],guide:false});
      const won=hasHand(s.hand);
      const drawn=wall[s.taken-1];
      const example=paper(fine(L("Example from another deal","用另一手牌举例","用另一副牌做例子"))+
        '<div class="pb-examples">'+
        copy([[L("A pair","一对","一對眼"),[37,37]],[L("A run","顺子","順子"),[22,23,24]],[L("Three alike","刻子","刻子"),[16,16,16]]],([label,values])=>
          '<div><small>'+label+'</small><div>'+copy(values,tile)+'</div></div>')+
        '</div>'+note(L("A run stays in the same suit. Bamboo 2, 3 and 4 work together. You can win with a pair and two runs, two triples or one of each.","顺子必须同一花色，比如二、三、四条。留一对，再凑两组顺子、两组刻子，或各一组就能胡。","順子一定要同一門，例如二、三、四索。留低一對眼，另外砌兩副順子、兩副刻子，或者各一副，就食得糊。"))+
        quote(L("I’d hang on to those two red nines.","那两张红色的九万，换了我就留着。","嗰兩隻紅色九萬，係我就留低喇。")));
      render(board(L("Mahjong with Wing","和荣叔打麻将","同榮叔打麻雀"),L("Win a copy of the voice message. Make <b>one matching pair</b> and <b>two groups of three</b>. Each group needs three identical tiles or three numbers in a row with the same symbol.","赢了就能拿到留言录音。凑齐<b>一对相同的牌</b>和<b>两组三张牌</b>。每组要么三张相同，要么同一花色的三个连续数字。","贏咗就可以攞到留言錄音。砌<b>一對眼</b>同<b>兩組牌，每組三隻</b>。每組要三隻一樣，或者同一門連住三個數字。"),
        (won?note(L("Your hand is complete.","胡了！","食糊喇！")):s.taken===3?note(L("You’ve used all three draws. You can still undo a discard.","三次摸牌机会都用完了，还可以撤回上一次出牌。","摸咗三次牌，仲可以收返上一隻。")):note(L("Tap a tile to throw it away. You get the leftmost tile under “Next draws”. Your hand sorts itself.","点一张牌打出去，自动摸入“接下来摸到的牌”中最左边的一张。手牌会自动排好。","撳一隻牌打出去，就會摸入「跟住摸嘅牌」最左邊嗰隻。手上啲牌會自動排好。")))+
        fine(L("Your hand","手牌","手上嘅牌"))+
        '<div class="pb-mah">'+grid(4,copy(s.hand,(t,i)=>btn('tile'+i,tile(t),'pb-piece'+(t===drawn?' pb-drawn':''),won||s.taken===3,null,L("Discard ","打出","打出")+t%10+' '+suits[Math.floor(t/10)])))+'</div>'+
        '<div class="pb-row" style="margin-top:14px">'+fine(s.taken===3?L("No draws left","摸牌次数已用完","冇得再摸牌"):L("Next draws","接下来摸到的牌","跟住摸嘅牌"))+
        '<div class="pb-row">'+copy(wall.slice(s.taken),tile)+'</div></div>'+
        (won?next(L("Show the winning hand","亮牌","攤牌食糊")):s.taken===3?next(L("Concede the hand","认输","認輸")):
          msg((drawn?L("Drew ","摸到","摸到")+drawn%10+' '+suits[Math.floor(drawn/10)]+L(". ","。","。"):'')+L("You have ","还可摸","仲可以摸")+(3-s.taken)+L(" draw","次","次")+(s.taken===2?'':L("s","",""))+L(" left.","。","。")))+
        (s.taken?rest(L("Take back the last discard","撤回上一次出牌","收返上一隻牌"),'undo'):'')+
        grid(1,btn('guide',s.guide?L("Hide examples","收起示例","收埋例子"):L("Show examples and a hint","看例子和提示","睇例子同提示")))+
        (s.guide?example:'')));
    }
    function playTiles(k,i) {
      if (k==='submit') {
        const won=hasHand(s.hand);
        return finish(won,won?'You win. Wing gives you a copy of the caller’s message. Now you can check the voice yourself.':
          'Wing wins. He shows you one way to do it. A pair of red nines, 2–3–4 dots and 4–5–6 bamboo. You get his account of the call. He keeps the recording.');
      }
      if (k==='guide') s.guide=!s.guide;
      else if (k==='undo') {s.hand=s.history.pop();s.taken--;}
      else {s.history.push(s.hand.slice());s.hand[i]=wall[s.taken++];s.hand.sort((a,b)=>a-b);}
      commit();
      if(k==='guide'){
        if(s.guide)part('.pb-examples')?.parentNode.scrollIntoView({block:'nearest'});
        else part('.pb-mah')?.scrollIntoView({block:'nearest'});
      }
    }

    function unit() {
      addDefault({unit:-1,clue:0});
      const hints=[
        L("Paz tells visitors, “If you reach the roof garden on floor 9, you’ve gone two floors too high.”","帕斯告诉访客，“要是到了9楼的屋顶花园，你就多上了两层。”","柏斯同訪客講，「去到9樓天台花園嘅話，你就上多咗兩層喇。」"),
        L("Paz gets direct morning sun at his desk. Only the two windows on the east side face the sunrise.","晨光直射帕斯的工作台。只有东侧的两扇窗正对着日出。","朝早啲陽光直射柏斯張工作枱。得東面嗰兩隻窗向住日出。"),
        L("He has to stop recording every time the freight hoist moves past his window. It runs between units B and C.","每次吊货机经过窗前，他都得暂停录音。吊货机在B室和C室之间升降。","每次吊貨機經過個窗，佢都要停低唔錄住。部機喺B室同C室中間上落。")
      ];
      render(board(L("Where does Paz work?","帕斯的录音棚在哪儿？","柏斯間錄音室喺邊？"),L("Use the three clues to find Paz’s window. Tap it, then ring the intercom.","看完三条线索，选一扇窗，再按对讲机呼叫。","睇晒三條線索，揀一隻窗，再撳對講機。"),
        choices([L("Garden","花园","花園"),L("Sunlight","阳光","陽光"),L("Hoist","吊货机","吊貨機")],s.clue,'clue',3)+
        '<div class="pb-sheet pb-hint" role="status">'+copy(hints,(v,i)=>'<span '+(i===s.clue?'':'aria-hidden="true" style="visibility:hidden"')+'>'+v+'</span>')+'</div>'+
        row(fine(L("← West","← 西","← 西")),fine(L("East →","东 →","東 →")))+
        '<div class="facade">'+grid(4,ary(16,i=>btn('flat'+i,'<b>'+flat(i)+'</b>','pb-window'+(i%4>=2?' pb-east':''),false,s.unit===i)))+'</div>'+
        next(s.unit<0?L("Ring the studio","按录音棚门铃","撳錄音室門鐘"):L("Ring ","呼叫 ","撳門鐘 ")+flat(s.unit),s.unit===-1)));
    }
    const flat=i=>(8-Math.floor(i/4))+alphabet[i%4];
    function playUnit(k,i) {
      if (k==='submit') return finish(s.unit===6,s.unit===6?'Paz answers at 7C. His studio is on the east side beside the hoist, two floors below the garden. You can go straight up.':
        'You ring '+flat(s.unit)+'. A neighbour points you to 7C. The garden puts Paz on floor 7. C is the only east window by the hoist. By now he’s had time to prepare for your visit.');
      if (k.startsWith('flat')) s.unit=i;
      else s.clue=i;
      commit();
    }

    // A consignment plan with a fee ceiling, not a speed race.
    const legs=[
      [L("Kowloon → Pier","九龙 → 码头","九龍 → 碼頭"),[[31,34,13],[32,36,6],[35,40,4]]],
      [L("Harbour ferry","过海渡轮","過海渡輪"),[[36,42,7],[38,45,5],[42,51,4]]],
      [L("Pier → Central","码头 → 中环","碼頭 → 中環"),[[44,49,5],[47,53,6],[53,61,4]]]
    ];
    function itinerary() {
      let prev=30,cost=0,tight=false,late=false;
      s.steps.forEach((k,i)=>{
        if(k<0) {prev=null;return;}
        const [start,end,price]=legs[i][1][k];
        if (i && prev!==null && start-prev<2) tight=true;
        prev=end;
        if (end>=60) late=true;
        cost+=price;
      });
      return {cost,tight,late};
    }
    function route() {
      addDefault({steps:[-1,-1,-1]});
      const r=itinerary(),count=s.steps.filter(n=>n>=0).length;
      const issue=r.tight?L("Leave two minutes at each change.","每次转运要预留两分钟。","每次轉運要預兩分鐘。"):r.late?L("The clerk closes the file at 11:00.","办事员11:00封存案卷。","職員11:00封存檔案。"):r.cost>18?L("Over budget by HK$","超出预算HK$","超出預算HK$")+(r.cost-18)+L(".","。","。"):count===3?L("Both transfers fit.","两次转运都来得及。","兩次轉運都夠時間。"):count+L(" of 3 trips chosen"," / 3 段行程已选"," / 3 段行程已揀");
      render(board(L("Get the disc to Yan","把光盘送到阿欣手上","送隻光碟畀阿欣"),L("Choose one trip in each row. Paz’s sealed recording must reach Central <b>before 11:00</b>. Allow two minutes or more between trips. Your limit is <b>HK$18</b>.","每行选一个班次。帕斯封好的录音必须在<b>11:00之前</b>送到中环。每次转运至少预留两分钟。预算上限为<b>HK$18</b>。","每行揀一班。柏斯封好嘅錄音要喺<b>11:00之前</b>送到中環。每次轉運最少要預兩分鐘。最多用<b>HK$18</b>。"),
        '<div class="sailing" aria-hidden="true"></div>'+copy(legs,([name,cars],i)=>fine((i+1)+' · '+name)+
          grid(3,copy(cars,([start,end,price],j)=>btn('leg'+(3*i+j),stack(hhmm(600+start),'↓ '+hhmm(600+end)+'<br>HK$'+price),'pb-square',false,s.steps[i]===j))))+
        '<div class="pb-sheet pb-meter" role="status">'+
          row('<b>HK$'+r.cost+' / 18</b>',s.steps[2]>=0?L("Arrive ","抵达时间 ","到達時間 ")+hhmm(600+legs[2][1][s.steps[2]][1]):L("Before 11:00","11:00前","11:00前"))+
          '<div class="'+(r.tight||r.late||r.cost>18?'pb-fail':'pb-good')+'">'+issue+'</div></div>'+
        next(L("Send the disc","寄送光盘","寄出光碟"),s.steps.includes(-1))));
    }
    function playRoute(k,i) {
      if (k==='submit') {
        const r=itinerary();
        if (r.tight) return finish(false,'There isn’t time to check the seal at one of the piers. The clerk can’t accept the disc. You and Yan will have to make do with a phone copy. Some quiet sounds are lost.');
        if (r.late) return finish(false,'The tin would arrive at 11:01. The file closes at eleven. You’ll have to use the phone clip without the two clicks.');
        if (r.cost>18) return finish(false,'That route costs HK$'+r.cost+'. The office only allows HK$18. You’ll have to use the phone clip without the two clicks.');
        return finish(true,'The fare is HK$17. With two minutes for each transfer, the sealed recording is due at 10:53. You can play Yan the full recording before the hearing.');
      }
      s.steps[Math.floor(i/3)]=i%3;
      commit();
    }

    const talks=[
      [L("I can tell you what I saw, Kit. Where will my words end up?","阿杰，我可以告诉你我看到了什么。可这些话最后会传到哪儿去？","阿傑，我見到啲乜，可以話畀你知。不過我講嘅嘢，最後會傳去邊？"),[
        [L("“If you sign, I can treat this as the crew’s account.”","“你签了字，我就能把这当成工人们的证词。”","「你簽咗名，我就可以當呢份係班工友嘅口供。」"),L("You’ll have to ask them yourself.","那你得自己去问他们。","咁你要自己去問佢哋。")],
        [L("“You can read my notes and choose what goes in the report.”","“笔记给你看。哪些能写进报告，你来定。”","「我寫低咗啲乜，你可以睇。邊啲寫落報告，你話事。」"),L("All right, let me see what you’ve written.","行，给我看看你写了什么。","好，畀我睇吓你寫咗啲乜。")],
        [L("“I can leave your name off the report.”","“我可以不在报告上写你的名字。”","「份報告我可以唔寫你個名。」"),L("Use my name. Just ask me first.","名字可以写，先问过我就行。","寫我個名得㗎，問過我先就得。")]]],
      [L("If the insurer asks for the private dressing room tape, what do you send?","保险公司要是来要化妆间那盘私人录音，你会交给他们什么？","保險公司問你攞化妝間嗰餅私人錄音帶，你會交啲乜畀佢哋？"),[
        [L("“Only the parts each person agrees to share. You keep the original.”","“每个人同意分享哪段，我就只交哪段。原带你留着。”","「佢哋各自肯交出邊段，我就淨係交嗰段。原帶你留住。」"),L("Good. I can ask them today.","好。我今天就能问他们。","好。我今日就可以問佢哋。")],
        [L("“I can send the entire recording on the private line.”","“我可以用专线把整盘录音传过去。”","「我可以用專線傳晒成段錄音過去。」"),L("Who’s listening at the other end?","线那头都有谁在听？","條線嗰頭有邊個聽緊？")],
        [L("“I can take the names out first.”","“我可以先把人名都剪掉。”","「我可以剪走晒啲人名先。」"),L("Kit, you’d know my voice anywhere.","阿杰，在哪儿你都听得出我的声音吧。","阿傑，去到邊你都認得我把聲啦。")]]],
      [L("What if someone needs the money but doesn’t want a public credit?","有人等着拿钱，却不想公开署名，怎么办？","有人等錢使，但唔想公開個名，咁點算？"),[
        [L("“I’ll wait until they decide about the credit before I put the claim in.”","“等他们想好要不要署名，我再递交申请。”","「等佢哋諗掂留唔留名，我先交申請。」"),L("Some of them have rent due tomorrow.","有的人明天就得交房租。","有人聽日就要交租喇。")],
        [L("“We’ll list them by their initials.”","“我们只列姓名的首字母。”","「我哋淨係寫低姓同名嘅英文縮寫。」"),L("Anyone with a crew list could work that out.","拿张工人名单，谁都能对出人来。","有張工友名單，邊個都對得返啦。")],
        [L("“They can prove their hours in private and still get paid.”","“他们可以私下核实工时，照样领钱。”","「佢哋可以私底下核實工時，照樣有糧出。」"),L("Write that down exactly as you said it.","就照你刚才说的，一字不差，写下来。","照你啱啱咁講，一隻字都唔好改，寫低佢。")]]]
    ];
    function deal() {
      addDefault({said:[]});
      const q=s.said.length, last=q?talks[q-1][1][s.said[q-1]][1]:'';
      render(board(L("Will Yan sign?","阿欣肯签字吗？","阿欣肯唔肯簽名？"),L("Yan wants control over her statement and protection for the crew. Answer her three questions before you ask her to sign.","阿欣想自己决定证词怎么用，也想保护工人。先回答她的三个问题，再请她签字。","阿欣想自己決定份口供點用，亦想保障班工友。答晒佢三條問題，再請佢簽名。"),
        '<div class="tabletalk" style="--portrait:url(art/'+[65,68,65,208][q]+'.webp?story=8)">'+fine(L("Yan So · ","苏欣 · ","蘇欣 · ")+Math.min(3,q+1)+' / 3')+
        (last?'<div class="pb-reply" role="status">'+last+'</div>':'')+
        (q<3?quote(talks[q][0]):'')+'</div>'+
        (q<3?grid(1,copy(talks[q][1],([text],i)=>btn('say'+i,wide(text)))):next(L("Ask Yan to sign","请阿欣签字","請阿欣簽名")))));
    }
    function playDeal(k,i) {
      if (k==='submit') {
        const ok=s.said[2]===2 && (s.said[0]===1 || s.said[1]===0);
        const amendment=s.said[1]!==0?"Yan crosses out your plan for the tape. “Even on a private line, they choose what goes out.” ":s.said[0]!==1?"Yan amends the first line. “I can only speak for myself. Show me the words you want to use.” ":'';
        return finish(ok,ok?amendment+'Yan reads the agreement. She can approve each quote from her statement. The crew decide what can leave the room on tape. You write in one last line about claiming wages privately. She signs.':
          ["Yan won’t let the applications wait while people decide about credits.", "Yan points to the crew list. Even initials could identify someone who asked for privacy.", "Yan needs you to clear quotes with her and ask the crew before sharing their voices."][s.said[2]]+' She’ll tell you what she saw. The statement stays unsigned.');
      }
      s.said.push(i);
      commit();
    }

    const forecasts=[
      [L("New concert season","新一季演唱会","新一季演唱會"),150,4],[L("Harbour expansion","港口扩建","港口擴建"),100,3],[L("New lorry leases","新增货车租约","新增貨車租約"),80,1],
      [L("Fuel rebate","燃油回扣","燃油回扣"),40,0],[L("Cold storage boom","冷库需求大增","凍倉需求大增"),160,4],[L("Three contracts renewed","三份合同续约","三份合約續期"),110,2]
    ];
    function mark() {
      let stress=0,price=820;
      const series=[840,810,820];
      for (const i of s.picks) {
        price+=forecasts[i][1];stress+=forecasts[i][2];
        series.push(price);
      }
      return {price,stress,series};
    }
    const hk=n=>'HK$'+(n/100).toFixed(2);
    function market() {
      addDefault({picks:[]});
      const {price,stress,series}=mark();
      render(board(L("Time for the crew","为工人争取发言时间","幫工友爭取發言時間"),L("Pick <b>three forecasts</b>. Reach <b>HK$11.50</b> or more and keep risk at or below <b>HK$7m</b>. Cold Front’s new lorry leases depend on the tour’s freight contract. If the tour is cancelled, the fund’s million shares fall to HK$6 each.","选<b>三项预测</b>，让股价达到<b>11.50港元</b>或以上，风险不超过<b>700万港元</b>。冷锋物流保住巡演货运合同，才会增租货车。巡演一旦取消，基金持有的100万股就会跌到每股6港元。","揀<b>三項預測</b>，推高股價到<b>11.50港元</b>或以上，風險唔好超過<b>700萬港元</b>。冷鋒物流保得住巡唱份貨運合約，先會租多幾架貨車。巡唱一取消，基金揸住嗰100萬股就會跌到每股6港元。"),
        paper(fine(L("Cold Front · Simulation only","冷锋物流 · 模拟交易","冷鋒物流 · 模擬交易"))+
          row(large(hk(price)),'<strong class="'+(stress>7?'pb-fail':'pb-good')+'">$'+(Locale.current?stress*100:stress)+L("m / $7m risk</strong>","万 / $700万风险上限</strong>","萬 / $700萬風險上限</strong>"))+
          '<div class="exchange" role="img" aria-label="'+L("Simulated prices ","模拟股价 ","模擬股價 ")+series.map(hk).join(', ')+'">'+
          '<svg viewBox="0 0 200 100" aria-hidden="true" preserveAspectRatio="none">'+
          '<path d="M0 25H200" stroke="#fbf0ba" stroke-dasharray="4 5"/>'+
          '<polyline fill="none" stroke="#ffb840" stroke-width="2.2" points="'+series.map((v,j)=>(4+j*38)+','+(100-(v-770)/5.1)).join(' ')+'"/>'+
          copy(series,(v,j)=>'<circle fill="#fff5c0" cx="'+(4+j*38)+'" cy="'+(100-(v-770)/5.1)+'" r="2.4"/>')+'</svg></div>'+
          '<div class="pb-meter" role="status">'+
          row(L("<span>Loss if cancelled</span>","<span>取消时的损失</span>","<span>取消時嘅損失</span>"),'<b>HK$'+L(((price-600)/100).toFixed(2)+'m', (price-600)+'万', (price-600)+'萬')+'</b>')+
          '<span class="'+(stress>7?'pb-fail':'pb-note')+'">'+(stress>7?L("Over the risk limit. Swap a forecast.","超过风险上限。换一项预测。","超過風險上限。換一項預測。"):s.picks.length+L(" of 3 chosen. Tap again to remove."," / 3 项已选。再点一次可取消。"," / 3 項揀咗。再撳一次可以取消。"))+'</span></div>')+
        grid(2,copy(forecasts,([name,move,risk],i)=>btn('assume'+i,'<span>'+name+'<br><small>+$'+(move/100).toFixed(2)+' · $'+(Locale.current?risk*100:risk)+L("m risk</small></span>","万风险</small></span>","萬風險</small></span>"),'',
          s.picks.length===3&&!s.picks.includes(i),s.picks.includes(i))))+
        next(L("Submit the forecast","提交预测","提交預測"),s.picks.length!==3)+rest(L("Decline the exercise","不做这次模拟","唔做今次模擬"),'decline')));
    }
    function playMarket(k,i) {
      if (k==='decline') return finish(false,'You decide against submitting a forecast. The crew keep their usual speaking time at the hearing.');
      if (k==='submit') {
        const {price,stress}=mark();
        if (stress>7) return finish(false,'Your forecast puts HK$'+stress+' million at risk. The fund’s limit is HK$7 million, so the crew get no extra time at the hearing.');
        if (price<1150) return finish(false,'Your forecast reaches '+hk(price)+'. The fund needed at least HK$11.50 to ask for extra speaking time for the crew.');
        return finish(true,'The model reaches '+hk(price)+' with HK$'+stress+' million at risk. Nisha can give the crew her fund’s speaking time at the hearing. The 16:00 deadline still stands.');
      }
      const pos=s.picks.indexOf(i);
      if (pos>=0) s.picks.splice(pos,1); else s.picks.push(i);
      commit();
    }

    const links=[
      [L("Concert","演唱会","演唱會"),'AEFGK'],[L("Local","本地","本地"),'BFGHL'],[L("Payroll","工资","薪金"),'CGHD']
    ];
    const pathPts=p=>p.split('').map(l=>{
      const i=alphabet.indexOf(l);
      return ((i%4)*25+12.5)+','+(Math.floor(i/4)*100/3+100/6);
    }).join(' ');
    function trap() {
      addDefault({line:0,pin:-1});
      const route=links[s.line][1];
      const track=(p,current)=>'<polyline fill="none" stroke="'+(current?'#ffb947':'#7baba1')+'" stroke-width="'+(current?4:1.5)+'" vector-effect="non-scaling-stroke" points="'+pathPts(p)+'"/>';
      render(board(L("Where do the lines meet?","两条线在哪儿交汇？","兩條線喺邊度交匯？"),L("Tap each route to see its path. Pick one junction used by <b>Concert</b> from the other Hong Kong and <b>Local</b> from our stadium. Avoid the private <b>Payroll</b> route.","点选线路查看走向。找出另一个香港的<b>演唱会</b>线路与我们红馆的<b>本地</b>线路共用的接点。避开保密的<b>工资</b>专线。","撳每條線睇走向。揀一個兩邊都用嘅接點，一邊係另一個香港嘅<b>演唱會</b>，另一邊係我哋紅館嘅<b>本地</b>線。避開保密嘅<b>薪金</b>專線。"),
        choices(links.map(([n])=>n),s.line,'line',3)+
        msg(links[s.line][0]+' · '+route.split('').join(' → '))+
        '<div class="pb-map"><svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">'+
        copy(['ABCD','EFGH','IJKL','AEI','BFJ','CGK','DHL'],p=>track(p,false))+track(route,true)+'</svg>'+
        ary(12,i=>'<div class="pb-pin">'+btn('pin'+i,alphabet[i],route.includes(alphabet[i])?'pb-mark':'',false,i===s.pin,L("Junction ","接点","接點")+alphabet[i]+(route.includes(alphabet[i])?L(", on route","，在线路上","，喺條線上面"):''))+'</div>')+'</div>'+
        next(s.pin<0?L("Place tracer","放置追踪器","放追蹤器"):L("Place tracer at ","放置追踪器 · ","放追蹤器 · ")+alphabet[s.pin],s.pin<0)));
    }
    function playTrap(k,i) {
      if (k==='submit') {
        const pin=alphabet[s.pin], bad=links[2][1].includes(pin);
        const pass=!bad&&links.slice(0,2).every(([,path])=>path.includes(pin));
        return finish(pass,pass?'At junction F both lines opened at noon on Sunday. Room 204 had a connection to the other concert. You still need to find out what went on air.':
          bad?'Junction '+pin+' carries private payroll records. The safety switch blocks your request. The map shows a connection, but you have no independent record of the time.':'Junction '+pin+' misses at least one sound route. You can see where the lines meet on the map, but you need a witness to tell you when.');
      }
      if (k.startsWith('pin')) s.pin=i; else s.line=i;
      commit();
    }

    function bell() {
      addDefault({felt:false});
      render(board(L("The tailor’s bell","裁缝的铃","裁縫個鐘"),L("A brass bell sits on a square of green felt. All five little lamps above it are lit. At the foot of the list inside the card, the tailor has written <b>PLEASE DO NOT RING.</b>","绿毡上放着一只铜铃。上方五盏小灯全亮着。裁缝在卡片内页的名单下写了四个字，<b>请勿按铃</b>。","塊綠氈上面放咗個銅鐘。上面五盞燈仔着晒。張卡入面，裁縫喺名單下面寫咗四個字，<b>請勿按鐘</b>。"),
        '<div class="bench">'+btn('ring','<span>'+L("Ring","按铃","撳鐘")+'</span>','pb-bell')+'</div>'+
        (s.felt?paper(fine(L("Under the felt","绿毡下面","綠氈底"))+para(L("A wire connects the bell to the telephone switchboard. The tailor has pencilled a name beside the claims extension. <b>Kit Lau · Other Hong Kong</b>.","一根电线把铜铃接到了电话总机。理赔部分机旁边，裁缝用铅笔写着<b>刘杰 · 另一个香港</b>。","有條電線由個鐘駁到電話總機。理賠部分機隔籬，裁縫用鉛筆寫住<b>劉傑 · 另一個香港</b>。"))):
          grid(1,btn('felt',L("Lift the edge of the felt","掀起绿毡一角","揭起綠氈一角"))))+
        grid(1,btn('leave',L("Keep the bell silent","不按铃","唔撳鐘")))));
    }
    function playBell(k) {
      if (k==='felt') {s.felt=true;commit();return;}
      return finish(k==='ring',k==='ring'?'The five little lamps go out. You hear a voice just like yours through the speaker. “Second House Mutual, Kit Lau speaking.” You can ask him to speak on air.':
        'All five lamps stay on. There’s a phone on the wall. You can ask Yan yourself about the night you sent flowers to the theatre.');
    }

    const batches=[[L("Batch 1","第1批","第1批"),140,40],[L("Batch 2","第2批","第2批"),215,65],[L("Batch 3","第3批","第3批"),180,30]];
    function melt() {
      addDefault({blocks:[0,0,0]});
      const used=s.blocks.reduce((a,b)=>a+b,0);
      render(board(L("The missing eight blocks","不见的八块冰","唔見咗嗰八磚冰"),L("Twelve blocks went to the dressing room. Could the concrete crew have used the other eight? Each crushed block supplied <b>50 kg</b> of water.","十二块冰送到了化妆间。混凝土班组用得完另外八块吗？每块冰打碎后能提供<b>50公斤</b>水。","十二磚冰送咗去化妝間。唧石屎嗰班師傅用唔用得晒另外八磚？每磚冰打碎之後有<b>50公斤</b>水。"),
        note(L("Subtract the water the meter recorded from the amount each batch needed. Use whole blocks to fill each gap.","每批的需水量减去水表读数。差多少水，就用整块冰补足。","每批要幾多水，減返水錶讀數。差幾多水，就用原磚冰補足。"))+
        copy(batches,([name,target,liquid],i)=>
          '<div class="pb-ledger"><span class="dial" aria-hidden="true"><i style="--angle:'+(s.blocks[i]*23-114)+'deg"></i></span>'+name+L(" · Needed "," · 需水 "," · 要水 ")+target+L(" kg · Meter "," 公斤 · 水表 "," 公斤 · 水錶 ")+liquid+L(" kg"," 公斤"," 公斤")+
          qty(name+L(" blocks","冰块","冰磚"),i,s.blocks[i],0,8-used+s.blocks[i])+'</div>')+
        paper(msg((8-used)+L(" blocks left · "," 块剩余 · 已分配 "," 磚未用 · 分咗 ")+(used*50)+L(" kg assigned"," 公斤"," 公斤")))+
        next(L("Check all three batches","核对三批用量","核對三批用量"),used!==8)));
    }
    function playMelt(k,i) {
      if (k==='submit') {
        const ok=batches.every(([,target,liquid],i)=>target-liquid===50*s.blocks[i]);
        return finish(ok,ok?'Two blocks in the first batch, three in the second, three in the last. Those eight blocks supplied all 400 kg of missing water in the concrete.':
          'The concrete crew can account for 400 kg of ice in total. Your split doesn’t match the meter readings. An engineer will need to check the batches individually.');
      }
      s.blocks[i]+=k.startsWith('plus')?1:-1;
      commit();
    }

    const reels=[
      [L("Dressing room","化妆间","化妝間"),-3,[719,717,723]],
      [L("Other concert","那边的演唱会","嗰邊場演唱會"),4,[724,716,722]],
      [L("Broadcast","电视转播","電視轉播"),-1,[718,721,719]]
    ];
    function splice() {
      addDefault({frame:[-1,-1,-1]});
      render(board(L("Find noon on three clocks","三台录音机的正午","三部錄音機嘅正午"),L("Each recorder’s clock was wrong by a few minutes. All three recorded a time signal at <b>11:45</b>. Choose the time each clock showed at the noon line test, 15 minutes later.","三台录音机的时钟都差了几分钟。<b>11:45</b>，三台机器都录到了报时信号。15分钟后正午试线，各台机器分别显示几点？","三部錄音機個鐘都差咗幾分鐘。<b>11:45</b>，三部機都錄到報時訊號。過咗15分鐘，正午試線嗰陣，每部機顯示幾點？"),
        copy(reels,([name,offset,frames],i)=>paper(
          '<div aria-hidden="true" class="deck-face"><i></i></div>'+
          row('<b>'+name+'</b>',L("<small>Signal at ","<small>报时时显示 ","<small>報時顯示 ")+hhmm(705+offset)+'</small>')+
          grid(3,copy(frames,(t,j)=>btn('frame'+(3*i+j),hhmm(t),'',false,s.frame[i]===j,name+' · '+hhmm(t))))))+
        next(L("Play the recordings together","同步播放三段录音","同步播三段錄音"),s.frame.includes(-1))));
    }
    function playSplice(k,i) {
      if (k==='submit') {
        const ok=reels.every(([,delta,f],i)=>f[s.frame[i]]-delta===720);
        return finish(ok,ok?'At noon the dressing room clock read 11:57, the other concert 12:04 and the broadcast 11:59. You can now compare what each microphone picked up during the first song at 12:20.':
          'Your recordings start at different moments. Paz lines them up by ear so you can listen to the first song. The timing is too rough for him to certify.');
      }
      s.frame[Math.floor(i/3)]=i%3;
      commit();
    }

    const packet=[
      [L("A · Two workers","A · 两人","A · 兩人"), L("Our producer paid each worker HK$480 for the live applause.","这边的制作人已为现场掌声付给每人480港元。","呢邊嘅製作人已經畀咗每人480蚊，係現場拍手嘅工錢。"), 0],
      [L("B · Three workers","B · 三人","B · 三人"), L("Three payments abroad carry the same names. No payment here. Check the signatures before closing the file.","另一边有三笔同名付款。这边没有付款记录，结案前须核对签名。","另一邊有三筆同名嘅付款。呢邊冇收過，埋檔前要對簽名。"),1440],
      [L("C · One worker","C · 一人","C · 一人"), L("She received HK$180 in advance for applause and HK$300 for running the cooler.","她预支了180港元掌声报酬，操作冷风机另收了300港元。","佢預支咗180蚊拍手費，另外開冷風機收咗300蚊。"),300]
    ];
    const amounts=[[0,480,960],[0,960,1440],[180,300,480]];
    function audit() {
      addDefault({amount:[-1,-1,-1]});
      const sum=s.amount.reduce((total,j,i)=>total+(j<0?0:amounts[i][j]),0);
      render(board(L("What does the producer owe?","制作人还欠多少？","製作人仲爭幾多錢？"),L("Each earned <b>HK$480</b> for applause. What is each group still owed? Count only money they received here for that job.","每人拍手该得<b>480港元</b>。每组还欠多少？只算本人在这边为拍手这份工作实收的钱。","每人拍手應收<b>480港元</b>。每組仲爭幾多？淨係計本人喺呢邊做拍手呢份工實收嘅錢。"),
        '<div class="printer" aria-hidden="true"></div>'+copy(packet,([title,detail],i)=>paper(fine(title)+para(detail)+
          grid(3,copy(amounts[i],(v,j)=>btn('pay'+(3*i+j),'$'+nfmt(v),'',false,s.amount[i]===j,title+' · HK$'+nfmt(v))))))+
        msg(s.amount.includes(-1)?s.amount.filter(n=>n!==-1).length+L(" of 3 groups checked · HK$"," / 3 组已核对 · HK$"," / 3 組對咗 · HK$")+nfmt(sum)+L(" so far"," 暂计"," 暫計"):L("Still owed · HK$","尚欠 · HK$","仲爭 · HK$")+nfmt(sum))+
        next(L("Submit the six pay records","提交六人的工资记录","交六個人嘅出糧紀錄"),s.amount.includes(-1))));
    }
    function playAudit(k,i) {
      if (k==='submit') {
        const pass=packet.every(([, ,owed],i)=>amounts[i][s.amount[i]]===owed);
        const breakdown='The first two have been paid in full. The next three are owed HK$1,440 between them. The last worker is still owed HK$300 for applause. Her cooling pay is separate.';
        return finish(pass,pass?'The producer still owes HK$1,740 for these six workers. '+breakdown:
          'Claude sends the figures back for a second check. '+breakdown+' That makes HK$1,740 in all.');
      }
      s.amount[Math.floor(i/3)]=i%3;
      commit();
    }

    const [draw,play]=timed?[drawTimer,playTimer]:({
      docket:[docket,playDocket],brine:[brine,playBrine],tiles:[tiles,playTiles],unit:[unit,playUnit],
      route:[route,playRoute],deal:[deal,playDeal],market:[market,playMarket],trap:[trap,playTrap],
      bell:[bell,playBell],melt:[melt,playMelt],splice:[splice,playSplice],audit:[audit,playAudit]
    })[id];
    root.addEventListener('click',onClick);
    root.addEventListener('keydown',onKey);
    if(timed){
      dialog?.addEventListener('close',focusSignal);
      document.addEventListener('visibilitychange',onVisible);
      window.addEventListener('pagehide',pause);
      window.addEventListener('blur',pause);
      window.addEventListener('orientationchange',pause);
      document.addEventListener('puzzlepause',pause);
    }
    draw();
    return clean;
  }
  window.mountPuzzle=mountPuzzle;
})();

// Translate historical and current findings at display time. Some sentences include variable prices, addresses and junctions.
const findingText=[
 ["Yan crosses out your plan for the tape. “Even on a private line, they choose what goes out.” ", "阿欣划掉了你建议的录音处理办法。“就算走专线，能传哪一段也得由他们说了算。”", "阿欣劃走你寫嗰個錄音安排。「就算用專線，傳邊段都要佢哋話事。」"],
 ["Yan amends the first line. “I can only speak for myself. Show me the words you want to use.” ", "阿欣改了第一行。“我只能代表自己。你要引用哪几句，先给我看。”", "阿欣改咗第一行。「我淨係代表自己。你想用邊幾句，畀我睇咗先。」"],

 ["Yan won’t let the applications wait while people decide about credits.", "阿欣不愿让工人为了考虑署名耽误领钱。", "阿欣唔想工友為咗諗留唔留名，拖住出唔到糧。"],
 ["Yan points to the crew list. Even initials could identify someone who asked for privacy.", "阿欣指着工人名单。只写首字母，也可能认出不愿公开姓名的人。", "阿欣指住張工友名單。就算淨係寫英文縮寫，都可能估到人哋係邊個。"],
 ["Yan needs you to clear quotes with her and ask the crew before sharing their voices.", "阿欣要你先和她核对引文。用到工人们的声音，还得问他们自己。", "阿欣要你引用之前同佢對清楚。要用工友把聲，仲要問過佢哋。"],
 ["The last block went down the lorry chute at 11:16 on Sunday. The pipe burst 24 minutes later.", "星期日11:16，最后一块冰滑进了装车的滑道。24分钟后，水管爆裂。", "星期日11:16，最後嗰磚冰跣咗落裝車條槽。過咗24分鐘先爆喉。"],
 ["The tin would arrive at 11:01. The file closes at eleven. You’ll have to use the phone clip without the two clicks.", "铁盒11:01才到，案卷十一点就封存。只能用手机上的片段，里面少了两声咔嗒。", "個鐵盒11:01先到，十一點就封卷。唯有用手機嗰段，少咗兩聲「嗒」。"],
 [". The office only allows HK$18. You’ll have to use the phone clip without the two clicks.", "。公司只批了HK$18。只能用手机上的片段，里面少了两声咔嗒。", "。公司淨係批咗HK$18。唯有用手機嗰段，少咗兩聲「嗒」。"],
 ["Yan reads the agreement. She can approve each quote from her statement. The crew decide what can leave the room on tape. You write in one last line about claiming wages privately. She signs.", "阿欣看了一遍协议。引用她的证词，须由她逐句过目。录音哪些部分能带出去，由工人决定。你添上最后一条，工人可以私下讨薪。她签了字。", "阿欣睇咗一次份協議。引用佢份口供，每一句都要佢過目。錄音邊段帶得走，由班工友話事。你加多一條，寫明可以私底下追討工錢。佢簽咗名。"],
 ["The five little lamps go out. You hear a voice just like yours through the speaker. “Second House Mutual, Kit Lau speaking.” You’ve just rung your office in the other Hong Kong.","五盏小灯全灭了。一个和你一模一样的声音说：“双城互保，我是刘杰。”你打到了另一个香港的办公室。","五盞燈仔熄晒。一把同你一模一樣嘅聲話：「雙城互保，我係劉傑。」你打咗去另一個香港嗰間辦事處。"],
 ["B at 09:00, D at 09:30, A at 10:15 and C at 11:00. All twenty blocks could have been ready 16 minutes before the loading time on the driver’s card. Wing signs your calculation.","B排09:00，D排09:30，A排10:15，C排11:00。20块冰最早能在司机记录的装车时间前16分钟全部冻好。荣叔在你的计算表上签了字。","B排09:00，D排09:30，A排10:15，C排11:00。照計，20磚冰可以早過司機寫低嘅上貨時間16分鐘全部結好。榮叔喺你張計算表上簽咗名。"],
 ["At noon the dressing room clock read 11:57, the other concert 12:04 and the broadcast 11:59. You can now compare what each microphone picked up during the first song at 12:20.","正午那一刻，化妆间显示11:57，那边的演唱会显示12:04，电视转播显示11:59。现在可以对比12:20第一首歌响起时，各支麦克风录到了什么。","正午嗰刻，化妝間顯示11:57，嗰邊場演唱會12:04，電視轉播11:59。依家可以對吓12:20唱第一首歌嗰陣，每支咪錄到啲乜。"],
 ["Yan adds one condition. She must approve any part of her statement or the recording you share. Once you put the crew’s right to claim pay privately in writing, she signs.","阿欣加了一个条件。你要把她的证词或录音交给别人，哪怕只是一小段，也得先经她同意。你把工人有权私下追讨工资写进条款，她就签了字。","阿欣加咗個條件。你想將佢份口供或者段錄音交畀人，就算淨係一小段，都要先問准佢。你寫明工友有權私底下追討工錢，佢就簽咗名。"],
 ["There isn’t time to check the seal at one of the piers. The clerk can’t accept the disc. You and Yan will have to make do with a phone copy. Some quiet sounds are lost.","有一处码头没留够时间检查封条，办事员不能收下光盘。你和阿欣只能将就听手机版，有些细微的声音已经听不到了。","其中一個碼頭唔夠時間查封條，職員唔收得隻碟。你同阿欣唯有聽手機嗰份，有啲好細嘅聲已經聽唔到。"],
 ["Wing checks your order. “B, D, A, then C. That hour without a pump put C last.” The ice could have been ready for 11:16, but Wing won’t sign the figures you gave him.","荣叔看了看。“B、D、A，最后是C。停泵那一小时，耽误的就是C排。”冰确实能赶上11:16装车，但他不肯在你的计算表上签字。","榮叔望咗一眼。「B、D、A，跟住先到C。停咗一個鐘泵，搞到C排最遲。」批冰趕得切11:16上車，不過你張計算表佢唔肯簽。"],
 ["The lorry left Gate C exactly 1,000 kg lighter. Yan’s initials confirm receipt at noon, 15 minutes after cancellation. Now you need to find out where that ice went.","货车离开C闸口时正好轻了1,000公斤。阿欣的签名证实，中午收了货，离演出取消已过了15分钟。接下来得查冰去了哪儿。","貨車駛走嗰陣，喺C閘口一磅，啱啱輕咗1,000公斤。阿欣簽咗名，中午收貨，嗰陣場騷已經取消咗15分鐘。跟住要查批冰去咗邊。"],
 ["The first two have been paid in full. The next three are owed HK$1,440 between them. The last worker is still owed HK$300 for applause. Her cooling pay is separate.","前两人已领足工资。接下来三人合计还差1,440港元。最后一人的掌声报酬还差300港元，操作冷风机的钱另算。","頭兩個收足錢。跟住三個加埋仲爭1,440蚊。最後嗰位拍手仲未收足，差300蚊，開冷風機嗰份另計。"],
 ["The concrete crew can account for 400 kg of ice in total. Your split doesn’t match the meter readings. An engineer will need to check the batches individually.","混凝土班组总共用了400公斤冰。不过你的分配和水表读数对不上，需要工程师逐批核查。","石屎班師傅總共用咗400公斤冰。不過你嘅分法同水錶讀數對唔上，要搵工程師逐批核對。"],
 ["The five little lamps go out. You hear a voice just like yours through the speaker. “Second House Mutual, Kit Lau speaking.” You can ask him to speak on air.","五盏小灯全灭了。扬声器里传来一个和你一模一样的声音。“双城互保，我是刘杰。”你可以请他在直播里开口。","五盞燈仔熄晒。喇叭傳出一把同你一模一樣嘅聲。「雙城互保，我係劉傑。」你可以請佢喺直播度講兩句。"],
 [". A neighbour points you to 7C. The garden puts Paz on floor 7. C is the only east window by the hoist. By now he’s had time to prepare for your visit.","的门铃。邻居告诉你该去7C。根据花园的位置，帕斯在7楼。东侧只有C室的窗紧挨吊货机。这会儿他已经有时间准备好迎接你了。","嘅門鐘。街坊話畀你知係7C。睇花園個位置，就知柏斯喺7樓。東面得C室隻窗貼住吊貨機。依家佢有時間準備好等你上嚟喇。"],
 ["Your recordings start at different moments. Paz lines them up by ear so you can listen to the first song. The timing is too rough for him to certify.","三段录音起点没对上。帕斯凭耳朵把它们对齐，让你听了第一首歌。时间还不够准，他不肯签字作证。","三段錄音開頭對唔齊。柏斯靠耳仔對返啱，播咗第一首歌畀你聽。時間唔夠準，佢唔肯簽名作實。"],
 ["Wing wins. He shows you one way to do it. A pair of red nines, 2–3–4 dots and 4–5–6 bamboo. You get his account of the call. He keeps the recording.","荣叔赢了。他给你摆了一手牌，一对九万，二三四筒，四五六条。他把来电内容告诉你，录音自己留着。","榮叔贏咗。佢砌咗副牌畀你睇，一對九萬、二三四筒、四五六索。佢話你知通電話講過乜，段錄音就自己留返。"],
 ["The fare is HK$17. With two minutes for each transfer, the sealed recording is due at 10:53. You can play Yan the full recording before the hearing.","运费共HK$17。两次转运各留了两分钟，封好的录音预计10:53送达。听证会前，你能给阿欣放完整的录音了。","運費一共HK$17。兩次轉運各預咗兩分鐘，封好嘅錄音預計10:53送到。聆訊之前，你可以播成段錄音畀阿欣聽喇。"],
 [" carries private payroll records. The safety switch blocks your request. The map shows a connection, but you have no independent record of the time.","传输的是保密的工资记录。安全开关挡下了请求。图上看得见线路相连，但没有独立的接通时间记录。","傳送緊保密嘅薪金紀錄。安全掣截住咗你嘅要求。幅圖見到兩條線接得埋，但係冇獨立紀錄證明幾點接通。"],
 ["At junction F both lines opened at noon on Sunday. Room 204 had a connection to the other concert. You still need to find out what went on air.","星期日中午，两条线在F接点同时接通。204号化妆间连上了那边的演唱会。究竟播出了什么，还得查。","星期日中午，兩條線喺F接點同時接通。204號化妝間連上咗嗰邊場演唱會。究竟播咗乜，仲要查。"],
 ["Two blocks in the first batch, three in the second, three in the last. Those eight blocks supplied all 400 kg of missing water in the concrete.","第一批两块，第二批和第三批各三块。配料单上的用水总量比水表读数多出400公斤，正好来自这八块冰。","第一批兩磚，第二、第三批各三磚。配方要用嘅水比水錶記低嘅多400公斤，啱啱就係呢八磚冰。"],
 ["The replay ended before you caught all five lights. The driver’s paperwork says 11:16 on Sunday. You still need a second source for that time.","录像放完了，你没能按完五盏灯。司机的单上写着星期日11:16。你还得找另一份记录核实。","段片播完，你未撳齊五盞燈。司機張單寫住星期日11:16。仲要搵多份紀錄對一對。"],
 ["The disc would reach Central at 11:01. The clerk seals the file at eleven sharp. Paz sends a phone copy that loses some of the quieter sounds.","光盘要到11:01才能送达中环。办事员十一点整就封存案卷了。帕斯发来手机版，有些细微的声音丢失了。","隻碟要11:01先送到中環。職員十一點正就封存檔案。柏斯傳咗一份去你手機，有啲好細嘅聲冇咗。"],
 ["You save all five frames for the investigation. They show the other Ada watching the crew in our dressing room. The pictures stay private.","你保存了五帧画面，留作调查用。那边的阿达正看着我们化妆间里的工人。画面不会公开。","你留低咗五格畫面做調查。嗰邊嘅阿達望住我哋化妝間入面班工友。啲畫面唔會公開。"],
 ["A transfer leaves less than two minutes to move the disc. You and Yan will have to make do with a phone copy. Some quiet sounds are lost.","有一次换乘不够两分钟，来不及交接光盘。你和阿欣只好听手机版，有些轻微的声音听不见了。","有一次轉乘唔夠兩分鐘，交收唔切。你同阿欣得手機嗰份聽，有啲細聲嘅位聽唔到。"],
 ["The disc would reach Central at 11:01, after your appointment starts. Paz sends a phone copy that loses some of the quieter sounds.","光盘要到11:01才能送达中环。办事员十一点整就封存案卷了。帕斯发来手机版，有些细微的声音丢失了。","隻碟要11:01先送到中環。職員十一點正就封存檔案。柏斯傳咗一份去你手機，有啲好細嘅聲冇咗。"],
 ["All five lamps stay on. There’s a phone on the wall. You can ask Yan yourself about the night you sent flowers to the theatre.","五盏灯依然亮着。墙上有部电话。那晚你送花到剧院的事，可以自己打给阿欣问问。","五盞燈仲着住。牆上有部電話。嗰晚你送花去劇院件事，可以自己打畀阿欣問吓。"],
 ["Paz answers at 7C. His studio is on the east side beside the hoist, two floors below the garden. You can go straight up.","帕斯在7C接了对讲机。录音棚在东侧，紧挨吊货机，比花园低两层。你可以直接上楼了。","柏斯喺7C聽對講機。錄音室喺東面，貼住吊貨機，喺花園對落兩層。你可以直接上樓喇。"],
 [" misses at least one sound route. You can see where the lines meet on the map, but you need a witness to tell you when.","没经过其中至少一条音频线路。图上能看见交汇点，至于何时接通，还得找人作证。","至少有一條聲音線路唔經呢度。幅圖見到交匯點，幾點接通就要搵人作證。"],
 [" million at risk. Nisha can give the crew her fund’s speaking time at the hearing. The 16:00 deadline still stands.","万港元。妮莎能把基金在听证会上的发言时间让给工人。截止时间仍是16:00。","萬港元。妮莎可以將基金喺聆訊嘅發言時間讓畀班工友。限期照舊係16:00。"],
 ["You rang the wrong unit. A neighbour directed you to Paz’s studio in 7C, giving him time to prepare for your visit.","你按错了门铃。邻居指了指帕斯的录音室7C。他有时间准备怎么应付你了。","你撳錯鐘。街坊指一指柏斯間錄音室7C。佢有時間諗定點應付你喇。"],
 ["A cable car cuts across the signal. The recording has gaps. You’ll have to ask the other Kit to repeat his answer.","一辆缆车干扰了信号。录音断断续续，你得请另一个阿杰再说一遍。","有架纜車經過，阻住咗訊號。段錄音窒吓窒吓，要請另一個阿傑再講一次。"],
 ["You missed part of the video. You can hear the pause in Ada’s song, but you’ll need Yan to tell you what Ada saw.","有些画面没能存下来。你听得出阿达唱到一半停了一下，但她看见了什么，还得问阿欣。","有幾格畫面留唔切。你聽得出阿達唱唱吓停咗一停。至於佢見到乜，要問阿欣先知。"],
 ["The receipt confirms that a tonne arrived at noon. Claude asks for more evidence before accepting your report.","收货单证实中午送到了一吨冰。方总要你补些证据才肯收下报告。","張單證實中午送咗一噸冰嚟。方生要你搵多啲證據先肯收份報告。"],
 ["The factory recorder confirms the lorry took on the ice at 11:16 on Sunday. The pipe burst 24 minutes later.","冰厂的记录证实，货车星期日11:16装上了冰。24分钟后，水管爆了。","冰廠嘅紀錄證實，架貨車星期日11:16上咗冰。過咗24分鐘就爆水喉。"],
 ["The other Kit’s voice comes through clearly. You can put a complete recording of his reply in the case file.","另一个阿杰的声音很清楚。他的回答一字没漏，都能录进案卷。","另一個阿傑把聲好清楚。佢嘅答覆一句都冇漏，成段錄音可以入檔。"],
 ["You and Yan couldn’t agree on how to protect the crew and use her words. She gave a verbal account only.","你和阿欣没谈妥怎么保护工人、怎么用她的证词。她只肯口头作证。","點保障班工友、佢份口供點用，你同阿欣都傾唔掂。佢淨係肯口頭作證。"],
 ["The forecast exceeded the insurer’s HK$7 million risk limit. The crew kept their usual speaking time.","预测超出了保险公司700万港元的风险上限。工人的发言时间不变。","預測超出保險公司700萬港元嘅風險上限。工友嘅發言時間照舊。"],
 ["You decide against submitting a forecast. The crew keep their usual speaking time at the hearing.","你决定不提交预测。工人在听证会上的发言时间不变。","你決定唔交預測。工友喺聆訊嘅發言時間照舊。"],
 [" million at risk. The fund’s limit is HK$7 million, so the crew get no extra time at the hearing.","万港元的风险。基金的上限是700万港元，工人没能争取到额外的发言时间。","萬港元風險。基金上限係700萬港元，工友爭取唔到額外發言時間。"],
 ["The trip would cost more than HK$18. Paz sent a phone copy that lost some of the quieter sounds.","全程超过18港元。帕斯用手机发来一份，有些轻微的声音听不见了。","全程超過18蚊。柏斯用手機傳咗份過嚟，有啲細聲嘅位聽唔到。"],
 ["You leave without submitting a forecast. The crew keep their usual speaking time at the hearing.","你决定不提交预测。工人在听证会上的发言时间不变。","你決定唔交預測。工友喺聆訊嘅發言時間照舊。"],
 ["You win. Wing gives you a copy of the caller’s message. Now you can check the voice yourself.","你赢了。荣叔给了你一份来电留言的录音。这下可以自己听听是谁的声音了。","你贏咗。榮叔畀咗份電話留言錄音你。今次可以自己聽吓係邊個把聲。"],
 [". The office only allows HK$18. Paz sends a phone copy that loses some of the quieter sounds.","。公司只批了HK$18。帕斯发来手机版，有些细微的声音丢失了。","。公司淨係批咗HK$18。柏斯傳咗一份去你手機，有啲好細嘅聲冇咗。"],
 ["The private payroll line blocked your request. You have no independent record of the time.","工资专线拦下了你的请求。你没有独立的接通时间记录。","薪金專線截住咗你嘅要求。你冇獨立紀錄證明幾點接通。"],
 ["The order says where the ice was supposed to go. The receipt leaves its actual use blank.","订单上写的是原来的计划。收货单上，实际用途那一栏是空的。","訂單寫嘅係原先打算點用。收貨單上面，實際用途嗰欄係吉嘅。"],
 ["The junction missed at least one sound route. You have no independent record of the time.","这个接点至少漏了一条音频线路。你没有独立的接通时间记录。","呢個接點漏咗至少一條聲音線路。你冇獨立紀錄證明幾點接通。"],
 ["The cancellation went out at 11:45. At noon the lorry still unloaded 1,000 kg at Gate C.","11:45发出了取消通知。到了中午，货车还是在C闸口卸下了1,000公斤冰。","11:45出咗取消通知。到中午，架車照樣喺C閘口卸低咗1,000公斤冰。"],
 [". The fund needed at least HK$11.50 to ask for extra speaking time for the crew.","。至少要达到11.50港元，基金才能替工人争取更多发言时间。","。要去到11.50港元，基金先可以幫工友爭取多啲時間發言。"],
 [" She’ll tell you what she saw. The statement stays unsigned.","她愿意告诉你当时看到了什么。证词上没签名。","佢肯話你知當時見到啲乜。份口供就冇簽名。"],
 [" She’ll tell you what she saw, but you leave without a signed statement.","她愿意告诉你自己看到了什么，证词上没签名。","佢肯話你知佢見到啲乜，份口供就冇簽名。"],
 ["Yan wants a say in who can use her words or the crew’s voices.","谁能引用她的话，谁能用工人们的声音，阿欣都要有发言权。","邊個可以引用佢嘅說話，邊個可以用班工友把聲，阿欣都要有份話事。"],
 [" Claude asks for more evidence before he accepts your report.","方总要你再找些证据才肯收下报告。","方生話要有多啲證據先肯收份報告。"],
 ["The producer still owes HK$1,740 for these six workers. ","制作人还欠这六人1,740港元。","製作人仲爭呢六個人1,740蚊。"],
 ["Claude sends the figures back for a second check. ","方总把账退回来，让你再核对一遍。","方生退返盤數畀你，叫你再對一次。"],
 ["Yan won’t link a worker’s pay to a public credit.","阿欣不肯把领工钱和公开署名绑在一起。","阿欣唔接受要公開個名先有糧出。"],
 [" That makes HK$1,740 in all.","总共还欠1,740港元。","加埋仲爭1,740蚊。"],
 ["Your forecast puts HK$","你的预测让基金承担了","你份預測令基金要承擔"],
 ["Your forecast reaches ","你预测的股价是","你預測嘅股價係"],
 ["That route costs HK$","这条路线要花HK$","呢條路線要用HK$"],
 ["The model reaches ","模拟股价达到","模擬股價去到"],
 ["You ring ","你按了","你撳咗"],
 [" with HK$","，风险为","，風險係"],
 ["Junction ","接点","接點"]
];

function localFinding(value){
 if(!Locale.current)return value.replace('She’ll tell you what she saw, but you leave without a signed statement.','She’ll tell you what she saw. The statement stays unsigned.');
 const message=value.replace(/(Your forecast puts HK\$| with HK\$)(\d+)(?= million at risk)/g,(all,prefix,n)=>prefix+(Number(n)*100));
 let text=message;
 for(const row of findingText)if(text.includes(row[0]))text=text.split(row[0]).join(row[Locale.current]);
 return text
}
