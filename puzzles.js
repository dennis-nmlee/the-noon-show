/* All interactions are local to one mounted chapter. No hidden timers when disposed. */
(() => {
  'use strict';
  const nfmt = n => n.toLocaleString('en-HK');
  const pad = n => String(n).padStart(2, '0');
  const hhmm = m => pad(Math.floor(m / 60) % 24) + ':' + pad(m % 60);
  const row = (x,y) => '<div class="pb-row">'+x+y+'</div>';
  const grid = (n,x,style='') => '<div class="pb-grid '+style+'" style="--n:'+n+'">'+x+'</div>';
  const note = x => '<p class="pb-note">'+x+'</p>';
  const quote = x => '<p class="pb-quote">“'+x+'”</p>';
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
    '<div class="pb-qty"><span>Blocks</span>'+btn('minus'+id,'−','',n<=min,null,'Reduce '+label+' by '+step)+
    '<b>'+n+'</b>'+btn('plus'+id,'+','',n>=max,null,'Increase '+label+' by '+step)+'</div>';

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
    let answerReady=0,s=restore(id,options.state), dead=false, raf=0, acting=false;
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
      cancelAnimationFrame(raf);
      root.removeEventListener('click',onClick);
      root.removeEventListener('keydown',onKey);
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
      if (timed && s.active && !s.paused && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && /^[1-9]$/.test(e.key)) {
        e.preventDefault();
        press('tap'+(Number(e.key)-1));
      }
    }
    function onVisible() { if(document.hidden)pause(); }
    function press(key) {
      if (dead || acting) return;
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
      relay:['When was the ice loaded?','Follow the lights on Rook’s replay to verify when the factory loaded the lorry.',[4,0,6,2,5],
        'The factory recorder confirms the lorry took on the ice at 11:16 on Sunday. The pipe burst 24 minutes later.',
        'The replay ended before you caught all five lights. The driver’s paperwork says 11:16 on Sunday. You still need a second source for that time.'],
      cable:['Keep the call connected','Switch channels as each cable car passes. You need a clear recording of the other Kit’s account.',[3,2,7,0,5],
        'The other Kit’s voice comes through clearly. You can put a complete recording of his reply in the case file.',
        'A cable car cuts across the signal. The recording has gaps. You’ll have to ask the other Kit to repeat his answer.'],
      feed:['Who can Ada see?','Save five frames from the director’s private video before the machine records over them.',[8,1,6,4,2],
        'You save all five frames for the investigation. They show the other Ada watching the crew in our dressing room. The pictures stay private.',
        'You missed part of the video. You can hear the pause in Ada’s song, but you’ll need Yan to tell you what Ada saw.']
    };
    const timed=timeSheets[id];
    const activeTarget=()=>timed[2][s.hits];
    const dialog=document.querySelector('#panel');
    let deadline=0;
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
      part('.count').textContent=s.hits+' / 5 taps';
      part('.phase').textContent=free?'Untimed':s.paused?'Paused · '+(Math.ceil(s.left/100)/10).toFixed(1)+' s':live?'Live':'3 seconds';
      part('.pb-clock i').style.transform='scaleX('+((free||!s.active)?1:s.left/3000)+')';
      root.querySelectorAll('.pb-pad').forEach((el,i)=>{
        const hit=timed[2].slice(0,s.hits).includes(i);
        const lit=live&&activeTarget()===i;
        const mode=lit?'lit':hit?'done':'idle';
        el.disabled=!live;
        if(el.dataset.state===mode)return;
        el.dataset.state=mode;
        el.className='pb-pad '+(lit?'pb-lit':hit?'pb-done':'');
        el.setAttribute('aria-label','Pad '+(i+1)+(lit?', tap now':hit?', held':''));
        el.innerHTML=lit?'<b>✦</b><small>'+(i+1)+'</small>':hit?'✓':String(i+1)
      });
      label.textContent=s.paused?'Resume':live?'Follow the star':free?'Begin untimed':'Begin · 3 seconds';
      label.disabled=live;
      part('.pb-signal-note').textContent=s.paused?'Your taps are saved. Resume when you’re ready.':live?'Pad '+(activeTarget()+1)+' is lit.':'Tap the star or press the matching number key.';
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
      render(board(timed[0],timed[1]+' '+(free?'Follow the star five times at your own pace.':'Tap the star <b>five times in three seconds</b>. It moves after each hit.'),
        '<div class="pb-screen pb-'+id+'" tabindex="-1">'+
        row('<b class="count"></b>','<span class="phase pb-note"></span>')+
        '<div class="pb-clock" aria-hidden="true"><i></i></div>'+
        grid(3,ary(9,i=>btn('tap'+i,String(i+1),'pb-pad',true)))+
        btn('start','Begin','pb-next')+'</div><div role="status" class="pb-note pb-signal-note"></div>'+
        (!s.active?grid(1,btn('pace',free?'Use the three-second timer':'Play without a timer','pb-rest')):'')));
      paintSignal();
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
        const screen=part('.pb-screen');
        screen.focus({preventScroll:true});
        const rect=screen.getBoundingClientRect();
        if(rect.top<0||rect.bottom>innerHeight)screen.scrollIntoView({block:'center',behavior:'instant'});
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
        ['Order','Saturday · Concert office','One tonne (1,000 kg) of ice for Ada Mui’s stage. Deliver to Gate C on Sunday. Bill the concert producer.'],
        ['Notice','Sunday · 11:45','A cooling pipe burst at 11:40. The concert here in Hung Hom is off. Cancel all outstanding stage orders.'],
        ['Receipt','Sunday · 12:00 · Gate C','Ice lorry on arrival 6,420 kg. On departure 5,420 kg. Signed Y.S. The space for “How was the ice used?” is blank.']
      ];
      const questions=['Did you sign for the ice?','Has the producer paid for the ice?','Why order it in blocks?'];
      const replies=[
        'Yes. Those are my initials. We’d lost the air conditioning by then. I wanted that ice inside.',
        'I only signed for the delivery. You’ll have to ask the producer about payment.',
        'Ada likes an ice staircase round her piano. We need big blocks to last until the second half.'
      ];
      const doc=docs[s.doc];
      render(board('The ice bill','Read the order, notice and receipt. You can ask Yan one question. Decide what the documents prove so far.',
        grid(3,copy(docs,([name],i)=>btn('doc'+i,name+(s.read.includes(i)?' ✓':''),'',false,i===s.doc)))+
        paper(fine(doc[1])+para(doc[2]))+
        fine('Ask Yan')+
        (s.q===-1?grid(1,copy(questions,(x,i)=>btn('ask'+i,wide(x)))):quote(replies[s.q]))+
        (s.read.length===3 && s.q!==-1?
          fine('What goes in your report?')+
          choices(['The ice went on stage as ordered.','The cancellation stopped the delivery.','The full tonne arrived. Its use is still unclear.'],s.answer)+
          next('File this finding',s.answer<0):
          msg(s.read.length+' of 3 documents read.'+(s.q===-1?' Ask Yan one question.':'')))));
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
      ['A','16:15','18 h','—'],['B','18:00','15 h','—'],['C','17:00','17 h','60 min'],['D','17:30','16 h','—']
    ];
    function brine() {
      addDefault({order:[]});
      render(board('Ready by 11:16?','Wing filled four rows of five blocks on Saturday. Tap them in the order they were ready on Sunday, <b>earliest first</b>.',
        note('Add the freezing time to each start time. If the pump stopped, add the delay too.')+
        grid(2,copy(racks,([code,time,span,delay],i)=>{
          const pos=s.order.indexOf(i);
          return btn('rack'+i,stack('Row '+code+(pos>=0?' · №'+(pos+1):''),time+' + '+span+'<br>'+(delay==='—'?'No stop':'Stop '+delay)),'pb-square',false,pos>=0);
        }))+
        paper(row(fine('Lift order'),large(ary(4,i=>alphabet[s.order[i]]||'·').split('').join('  ')))+
          msg(s.order.length?'Tap a selected row to remove it.':'The crane lifts one row at a time.'))+
        next('Check the times',s.order.length!==4)+rest('Start over')));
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
    const suits=['','dots','bamboo','characters'];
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
      return '<span class="pb-tile" aria-label="'+n+' '+suits[suit]+'">'+n+'<svg viewBox="0 0 24 24" aria-hidden="true">'+symbol+'</svg></span>';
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
      const example=paper(fine('Example from another deal')+
        '<div class="pb-examples">'+
        copy([['A pair',[37,37]],['A run',[22,23,24]],['Three alike',[16,16,16]]],([label,values])=>
          '<div><small>'+label+'</small><div>'+copy(values,tile)+'</div></div>')+
        '</div>'+note('A run stays in the same suit. Bamboo 2, 3 and 4 work together. You can win with a pair and two runs, two triples or one of each.')+
        quote('I’d hang on to those two red nines.'));
      render(board('Mahjong with Wing','Win a copy of the voice message. Make <b>one matching pair</b> and <b>two groups of three</b>. Each group needs three identical tiles or three numbers in a row with the same symbol.',
        (won?note('Your hand is complete.'):s.taken===3?note('You’ve used all three draws. You can still undo a discard.'):note('Tap a tile to throw it away. You get the leftmost tile under “Next draws”. Your hand sorts itself.'))+
        fine('Your hand')+
        '<div class="pb-mah">'+grid(4,copy(s.hand,(t,i)=>btn('tile'+i,tile(t),'pb-piece'+(t===drawn?' pb-drawn':''),won||s.taken===3,null,'Discard '+t%10+' '+suits[Math.floor(t/10)])))+'</div>'+
        '<div class="pb-row" style="margin-top:14px">'+fine(s.taken===3?'No draws left':'Next draws')+
        '<div class="pb-row">'+copy(wall.slice(s.taken),tile)+'</div></div>'+
        (won?next('Show the winning hand'):s.taken===3?next('Concede the hand'):
          msg((drawn?'Drew '+drawn%10+' '+suits[Math.floor(drawn/10)]+'. ':'')+'You have '+(3-s.taken)+' draw'+(s.taken===2?'':'s')+' left.'))+
        (s.taken?rest('Take back the last discard','undo'):'')+
        grid(1,btn('guide',s.guide?'Hide examples':'Show examples and a hint'))+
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
        'Paz tells visitors, “If you reach the roof garden on floor 9, you’ve gone two floors too high.”',
        'Paz gets direct morning sun at his desk. Only the two windows on the east side face the sunrise.',
        'He has to stop recording every time the freight hoist moves past his window. It runs between units B and C.'
      ];
      render(board('Where does Paz work?','Check all three clues. Pick a window, then ring the intercom.',
        choices(['Garden','Sunlight','Hoist'],s.clue,'clue',3)+
        '<div class="pb-sheet pb-hint" role="status">'+copy(hints,(v,i)=>'<span '+(i===s.clue?'':'aria-hidden="true" style="visibility:hidden"')+'>'+v+'</span>')+'</div>'+
        row(fine('← West'),fine('East →'))+
        grid(4,ary(16,i=>btn('flat'+i,flat(i),'pb-window'+(i%4>=2?' pb-east':''),false,s.unit===i)))+
        next(s.unit<0?'Ring the studio':'Ring '+flat(s.unit),s.unit===-1)));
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
      ['Kowloon → Pier',[[31,34,13],[32,36,6],[35,40,4]]],
      ['Harbour ferry',[[36,42,7],[38,45,5],[42,51,4]]],
      ['Pier → Central',[[44,49,5],[47,53,6],[53,61,4]]]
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
      const issue=r.tight?'Leave two minutes at each change.':r.late?'The clerk closes the file at 11:00.':r.cost>18?'Over budget by HK$'+(r.cost-18)+'.':count===3?'Both transfers fit.':count+' of 3 trips chosen';
      render(board('Get the disc to Yan','Choose one trip in each row. Paz’s sealed recording must reach Central <b>before 11:00</b>. Allow two minutes or more between trips. Your limit is <b>HK$18</b>.',
        copy(legs,([name,cars],i)=>fine((i+1)+' · '+name)+
          grid(3,copy(cars,([start,end,price],j)=>btn('leg'+(3*i+j),stack(hhmm(600+start),'↓ '+hhmm(600+end)+'<br>HK$'+price),'pb-square',false,s.steps[i]===j))))+
        '<div class="pb-sheet pb-meter" role="status">'+
          row('<b>HK$'+r.cost+' / 18</b>',s.steps[2]>=0?'Arrive '+hhmm(600+legs[2][1][s.steps[2]][1]):'Before 11:00')+
          '<div class="'+(r.tight||r.late||r.cost>18?'pb-fail':'pb-good')+'">'+issue+'</div></div>'+
        next('Send the disc',s.steps.includes(-1))));
    }
    function playRoute(k,i) {
      if (k==='submit') {
        const r=itinerary();
        if (r.tight) return finish(false,'There isn’t time to check the seal at one of the piers. The clerk can’t accept the disc. You and Yan will have to make do with a phone copy. Some quiet sounds are lost.');
        if (r.late) return finish(false,'The disc would reach Central at 11:01. The clerk seals the file at eleven sharp. Paz sends a phone copy that loses some of the quieter sounds.');
        if (r.cost>18) return finish(false,'That route costs HK$'+r.cost+'. The office only allows HK$18. Paz sends a phone copy that loses some of the quieter sounds.');
        return finish(true,'The fare is HK$17. With two minutes for each transfer, the sealed recording is due at 10:53. You can play Yan the full recording before the hearing.');
      }
      s.steps[Math.floor(i/3)]=i%3;
      commit();
    }

    const talks=[
      ['I can tell you what I saw, Kit. Where will my words end up?',[
        ['“If you sign, I can treat this as the crew’s account.”','You’ll have to ask them yourself.'],
        ['“You can read my notes and choose what goes in the report.”','All right, let me see what you’ve written.'],
        ['“I can leave your name off the report.”','Use my name. Just ask me first.']]],
      ['If the insurer asks for the private dressing room tape, what do you send?',[
        ['“Only the parts each person agrees to share. You keep the original.”','Good. I can ask them today.'],
        ['“I can send the entire recording on the private line.”','Who’s listening at the other end?'],
        ['“I can take the names out first.”','Kit, you’d know my voice anywhere.']]],
      ['What if someone needs the money but doesn’t want a public credit?',[
        ['“I’ll wait until they decide about the credit before I put the claim in.”','Some of them have rent due tomorrow.'],
        ['“We’ll list them by their initials.”','Anyone with a crew list could work that out.'],
        ['“They can prove their hours in private and still get paid.”','Write that down exactly as you said it.']]]
    ];
    function deal() {
      addDefault({said:[]});
      const q=s.said.length, last=q?talks[q-1][1][s.said[q-1]][1]:'';
      render(board('Will Yan sign?','Yan wants control over her statement and protection for the crew. Answer her three questions before you ask her to sign.',
        fine('Yan So · '+Math.min(3,q+1)+' / 3')+
        (last?'<div class="pb-reply" role="status">'+last+'</div>':'')+
        (q<3?quote(talks[q][0]):'')+
        (q<3?grid(1,copy(talks[q][1],([text],i)=>btn('say'+i,wide(text)))):next('Ask Yan to sign'))));
    }
    function playDeal(k,i) {
      if (k==='submit') {
        const ok=s.said[2]===2 && (s.said[0]===1 || s.said[1]===0);
        return finish(ok,ok?'Yan adds one condition. She must approve any part of her statement or the recording you share. Once you put the crew’s right to claim pay privately in writing, she signs.':
          (s.said[2]!==2?'Yan won’t link a worker’s pay to a public credit.':'Yan wants a say in who can use her words or the crew’s voices.')+' She’ll tell you what she saw, but you leave without a signed statement.');
      }
      s.said.push(i);
      commit();
    }

    const forecasts=[
      ['New concert season',150,4],['Harbour expansion',100,3],['New lorry leases',80,1],
      ['Fuel rebate',40,0],['Cold storage boom',160,4],['Three contracts renewed',110,2]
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
      render(board('Time for the crew','Pick <b>three forecasts</b>. Reach <b>HK$11.50</b> or more and keep risk at or below <b>HK$7m</b>. Nisha holds a million shares. Cancellation drops each one to HK$6.',
        paper(fine('Cold Front · Simulation only')+
          row(large(hk(price)),'<strong class="'+(stress>7?'pb-fail':'pb-good')+'">$'+stress+'m / $7m risk</strong>')+
          '<div class="pb-bars" role="img" aria-label="Simulated prices '+series.map(hk).join(', ')+'">'+
          copy(series,v=>'<i style="height:'+Math.max(1,(v-770)/5.1)+'%"></i>')+'</div>'+
          '<div class="pb-meter" role="status">'+
          row('<span>Loss if cancelled</span>','<b>HK$'+((price-600)/100).toFixed(2)+'m</b>')+
          '<span class="'+(stress>7?'pb-fail':'pb-note')+'">'+(stress>7?'Over the risk limit. Swap a forecast.':s.picks.length+' of 3 chosen. Tap again to remove.')+'</span></div>')+
        grid(2,copy(forecasts,([name,move,risk],i)=>btn('assume'+i,'<span>'+name+'<br><small>+$'+(move/100).toFixed(2)+' · $'+risk+'m risk</small></span>','',
          s.picks.length===3&&!s.picks.includes(i),s.picks.includes(i))))+
        next('Submit the forecast',s.picks.length!==3)+rest('Decline the exercise','decline')));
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
      ['Concert','AEFGK'],['Local','BFGHL'],['Payroll','CGHD']
    ];
    const pathPts=p=>p.split('').map(l=>{
      const i=alphabet.indexOf(l);
      return ((i%4)*25+12.5)+','+(Math.floor(i/4)*100/3+100/6);
    }).join(' ');
    function trap() {
      addDefault({line:0,pin:-1});
      const route=links[s.line][1];
      const track=(p,current)=>'<polyline fill="none" stroke="'+(current?'#ae3923':'#83928a')+'" stroke-width="'+(current?4:1.5)+'" vector-effect="non-scaling-stroke" points="'+pathPts(p)+'"/>';
      render(board('Where do the lines meet?','Tap each route to see its path. Pick one junction used by <b>Concert</b> from the other Hong Kong and <b>Local</b> from our stadium. Avoid the private <b>Payroll</b> route.',
        choices(links.map(([n])=>n),s.line,'line',3)+
        msg(links[s.line][0]+' · '+route.split('').join(' → '))+
        '<div class="pb-map"><svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">'+
        copy(['ABCD','EFGH','IJKL','AEI','BFJ','CGK','DHL'],p=>track(p,false))+track(route,true)+'</svg>'+
        ary(12,i=>'<div class="pb-pin">'+btn('pin'+i,alphabet[i],route.includes(alphabet[i])?'pb-mark':'',false,i===s.pin,'Junction '+alphabet[i]+(route.includes(alphabet[i])?', on route':''))+'</div>')+'</div>'+
        next(s.pin<0?'Place tracer':'Place tracer at '+alphabet[s.pin],s.pin<0)));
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
      render(board('The tailor’s bell','A brass bell sits on a square of green felt. All five little lamps above it are lit. The tailor has left a card beside the bell. <b>PLEASE DO NOT RING.</b>',
        '<div class="pb-lamps" aria-label="Five lamps, all lit"><i></i><i></i><i></i><i></i><i></i></div>'+
        btn('ring','Ring','pb-bell')+
        (s.felt?paper(fine('Under the felt')+para('A wire connects the bell to the telephone switchboard. The tailor has pencilled a name beside the claims extension. <b>Kit Lau · Other Hong Kong</b>.')):
          grid(1,btn('felt','Lift the edge of the felt')))+
        grid(1,btn('leave','Keep the bell silent'))));
    }
    function playBell(k) {
      if (k==='felt') {s.felt=true;commit();return;}
      return finish(k==='ring',k==='ring'?'The five little lamps go out. You hear a voice just like yours through the speaker. “Second House Mutual, Kit Lau speaking.” You can ask him to speak on air.':
        'All five lamps stay on. There’s a phone on the wall. You can ask Yan yourself about the night you sent flowers to the theatre.');
    }

    const batches=[['Batch 1',140,40],['Batch 2',215,65],['Batch 3',180,30]];
    function melt() {
      addDefault({blocks:[0,0,0]});
      const used=s.blocks.reduce((a,b)=>a+b,0);
      render(board('The missing eight blocks','Twelve blocks went to the dressing room. Could the concrete crew have used the other eight? Each crushed block supplied <b>50 kg</b> of water.',
        note('Subtract the water the meter recorded from the amount each batch needed. Use whole blocks to fill each gap.')+
        copy(batches,([name,target,liquid],i)=>
          '<div class="pb-ledger">'+name+' · Needed '+target+' kg · Meter '+liquid+' kg'+
          qty(name+' blocks',i,s.blocks[i],0,8-used+s.blocks[i])+'</div>')+
        paper(msg((8-used)+' blocks left · '+(used*50)+' kg assigned'))+
        next('Check all three batches',used!==8)));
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
      ['Dressing room',-3,[719,717,723]],
      ['Other concert',4,[724,716,722]],
      ['Broadcast',-1,[718,721,719]]
    ];
    function splice() {
      addDefault({frame:[-1,-1,-1]});
      render(board('Find noon on three clocks','Each recorder’s clock was wrong by a few minutes. All three recorded a time signal at <b>11:45</b>. Choose the time each clock showed at the noon line test, 15 minutes later.',
        copy(reels,([name,offset,frames],i)=>paper(
          row('<b>'+name+'</b>','<small>Signal at '+hhmm(705+offset)+'</small>')+
          grid(3,copy(frames,(t,j)=>btn('frame'+(3*i+j),hhmm(t),'',false,s.frame[i]===j,name+' · '+hhmm(t))))))+
        next('Play the recordings together',s.frame.includes(-1))));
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
      ['A · Two workers', 'Our producer paid each worker HK$480 for the live applause.', 0],
      ['B · Three workers', 'Their doubles were paid in the other city. These three received nothing.',1440],
      ['C · One worker', 'She received HK$180 in advance for applause and HK$300 for running the cooler.',300]
    ];
    const amounts=[[0,480,960],[0,960,1440],[180,300,480]];
    function audit() {
      addDefault({amount:[-1,-1,-1]});
      const sum=s.amount.reduce((total,j,i)=>total+(j<0?0:amounts[i][j]),0);
      render(board('What does the producer owe?','Each earned <b>HK$480</b> for applause. What is each group still owed? Count only money they received here for that job.',
        copy(packet,([title,detail],i)=>paper(fine(title)+para(detail)+
          grid(3,copy(amounts[i],(v,j)=>btn('pay'+(3*i+j),'$'+nfmt(v),'',false,s.amount[i]===j,title+' · HK$'+nfmt(v))))))+
        msg(s.amount.includes(-1)?s.amount.filter(n=>n!==-1).length+' of 3 groups checked · HK$'+nfmt(sum)+' so far':'Still owed · HK$'+nfmt(sum))+
        next('Submit the six pay records',s.amount.includes(-1))));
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
