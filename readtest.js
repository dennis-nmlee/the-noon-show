'use strict';
// Optional, separate first-read session. No answer, event or identifier leaves this browser.
const ReadTest=(()=>{
 const params=new URLSearchParams(location.search),active=params.get('readtest')==='1';
 const isolated=active&&params.get('session')==='fresh';
 const storage=()=>isolated?sessionStorage:localStorage;
 if(!active)return {active,check(){},menu:()=>'',action:()=>false};
 let prompts; Locale.bind(()=>{prompts=[
  [L("Opening page","开场页","開場頁"),L("Who are you playing, and what do you need to do?","你扮演的是谁？你要做什么？","你扮緊邊個？你要做啲乜？")],
  [L("After chapter 1","第1章后","第1章後"),L("How would you explain what happened yesterday? What are you going to check next, and why?","你会怎么讲昨天发生的事？接下来你打算查什么？为什么？","你會點講尋日發生嘅事？跟住你打算查啲乜？點解？")],
  [L("After chapter 5","第5章后","第5章後"),L("What have you found out so far? What would you do next?","到现在为止，你查出了什么？下一步你会怎么做？","到而家為止，你查到啲乜？下一步你會點做？")],
  [L("After chapter 10","第10章后","第10章後"),L("What do you know for sure, what are you still unsure of, and who would you ask next?","哪些事你已经能确定？哪些还拿不准？接下来你会去问谁？","有邊啲嘢你已經肯定？邊啲仲未肯定？跟住你會搵邊個問？")],
  [L("Before the decision","做决定前","做決定之前"),L("How do you think this happened? What are you about to decide, and who will it affect?","你觉得事情是怎么发生的？你马上要做什么决定？会影响到谁？","你覺得件事係點發生嘅？你就嚟要做咩決定？會影響到邊個？")],
  [L("After the ending","结局后","結局之後"),L("How did the story end for you? Which of your choices do you think mattered, and why?","你玩到的故事是怎么收尾的？你觉得自己做的哪些选择影响了结局？为什么？","你玩到嘅故事最後點收場？你覺得自己做過邊啲選擇影響咗結局？點解？")]
 ]});
 const limit=3000;
 let answers=null,current=-1,localOnly=false;
 const noteKey=()=>key+'.notes';
 function init(){
  if(answers)return;
  const previous=read(noteKey());
  answers=prompts.map((_,i)=>{
   const a=Array.isArray(previous)&&previous[i];
   return a&&typeof a.text==='string'&&['draft','saved','skipped'].includes(a.state)
    ?{state:a.state,text:a.text.slice(0,limit)}:null
  });
  panel.addEventListener('cancel',e=>{
   if(current>=0){e.preventDefault();finish(false,true)}
  });
  panel.addEventListener('close',()=>{
   if(panel.open)return;
   panel.classList.remove('rt-modal');current=-1
  })
 }
 function persist(){
  localOnly=!put(noteKey(),answers);
  if(localOnly)notice(L("Saving is unavailable. Copy your notes before closing this tab.","目前无法保存。关闭这个标签页前，请先复制笔记。","而家儲存唔到。閂呢個分頁之前，請先複製筆記。"))
 }
 function checkpoint(){
  if(S.mode==='closed')return 5;
  if(S.mode==='rule')return 4;
  if(S.mode!=='read')return -1;
  if(S.c===0&&S.p===1)return 0;
  return S.p===0?({1:1,5:2,10:3}[S.c]??-1):-1
 }
 function intro(){
  const box=app.querySelector('.titlepage .copy');
  if(!box||box.querySelector('.rt-intro'))return;
  const mark=box.querySelector('.mark'),pitch=box.querySelector('.pitch');
  if(mark)mark.textContent=isolated?L("First read · Single tab","初读体验 · 仅限此标签页","初讀體驗 · 只限呢個分頁"):L("First read · Playtest","初读体验 · 试玩","初讀體驗 · 試玩");
  if(pitch){
   pitch.classList.add('rt-intro');
   pitch.textContent=S?L("Resume your separate playtest. Your notes stay in this browser.","继续上次的独立试玩。笔记只保存在这个浏览器里。","繼續上次嘅獨立試玩。筆記淨係儲喺呢個瀏覽器度。"):L("Try the opening in about three minutes or stay for the full story. At each pause, speak or type in your own words. Your notes stay in this browser.","花三分钟左右试试开场，也可以一路玩到结局。每次暂停时，用自己的话说出或写下答案。笔记只保存在这个浏览器里。","用三分鐘左右試玩開場，亦可以一路玩到結局。每次停低，用自己嘅話講出嚟或者打字答。筆記淨係儲喺呢個瀏覽器度。")
  }
  if(isolated&&pitch)pitch.textContent=L("Answer in your own words at each pause. This session is private to this tab. Copy your notes before closing it.","每次暂停时，请用自己的话回答。这次试玩的记录只在当前标签页里保留。关闭前请先复制笔记。","每次停低，請用自己嘅話答。今次試玩嘅紀錄淨係留喺呢個分頁。閂之前請先複製筆記。");
  box.insertAdjacentHTML('beforeend','<div class="rt-links">'+(answers.some(Boolean)?link('study:notes',L("Playtest notes","试玩笔记","試玩筆記")):'')+link('study:exit',L("Leave playtest","退出试玩","離開試玩"))+'</div>')
 }
 function open(label,html){
  show(label,'<section class="rt-content">'+html+'</section>');
  panel.classList.add('rt-modal');
  const heading=panel.querySelector('.rt-content h2');
  if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
 }
 function notice(text){
  const n=panel.querySelector('.rt-notice');if(n)n.textContent=text
 }
 function check(){
  init();
  if(isHome){intro();return}
  if(!S||panel.open)return;
  const i=checkpoint();
  if(i<0||answers[i])return;
  current=i;
  answers[i]={state:'draft',text:''};
  const [label,prompt]=prompts[i],view=i===1||i===5;
  open(L("First read · ","初读体验 · ","初讀體驗 · ")+label,'<h2 id="rt-question">'+esc(prompt)+'</h2>'+
   L("<p id=\"rt-guide\">Answer aloud or type below. It’s fine to be unsure. Please leave out personal details.</p>","<p id=\"rt-guide\">可以说出答案，也可以在下方打字。拿不准也没关系。请别写个人信息。</p>","<p id=\"rt-guide\">可以講出嚟，或者喺下面打字答。唔肯定都冇問題。請唔好提供個人資料。</p>")+
   '<textarea rows="4" maxlength="'+limit+'" class="rt-answer" aria-labelledby="rt-question" aria-describedby="rt-guide" autocomplete="off" autocorrect="off" spellcheck="false"></textarea>'+
   '<p role="status" class="rt-notice"></p>'+
   acts(go(view?L("Save and view notes","保存并查看笔记","儲存並查看筆記"):L("Save and continue","保存并继续","儲存並繼續"),'study:answer')+link('study:skip',L("I answered aloud or prefer to skip","我已口头回答，或想跳过","我口頭答咗，或者想跳過")))+
   '<p class="rt-small">'+(i===1?L("Four questions remain. Continue the story after viewing your notes.","还有四个问题。看完笔记就可以继续故事。","仲有四條問題。睇完筆記就可以繼續玩。"):L("Review your notes in Settings. Copy them before you close this tab.","可以在“设置”里查看笔记。关闭标签页前，请先复制笔记。","可以喺「設定」睇返筆記。閂分頁之前，請先複製筆記。"))+'</p>');
  focusBefore=app.querySelector('h1,h2')||focusBefore;
  const input=panel.querySelector('.rt-answer'),save=panel.querySelector('[data-a="study:answer"]');
  save.disabled=true;
  input.addEventListener('input',()=>{
   if(current!==i)return;
   answers[i].text=input.value.slice(0,limit);
   save.disabled=!answers[i].text.trim();
   panel.querySelector('[data-a="study:skip"]').textContent=save.disabled?L("I answered aloud or prefer to skip","我已口头回答，或想跳过","我口頭答咗，或者想跳過"):L("Discard my answer and skip","放弃这次回答并跳过","放棄今次答案，跳過呢題");
   persist()
  });
  persist()
 }
 function finish(skip,dismiss=false){
  if(current<0)return;
  const i=current;
  const text=skip?'':(panel.querySelector('.rt-answer')?.value||'').trim().slice(0,limit);
  answers[i]={state:text?'saved':'skipped',text};
  current=-1;persist();
  if(!dismiss&&(i===1||i===5||localOnly))notes(i);else panel.close()
 }
 function transcript(){
  return L("The Noon Show · First read\n\n","午场 · 初读体验\n\n","午場 · 初讀體驗\n\n")+prompts.map(([label,q],i)=>{
   const a=answers[i];if(!a)return '';
   const detail=a.state==='skipped'?L("[Spoken or skipped]","[已口头回答或跳过]","[已口頭作答或跳過]"):a.state==='draft'?L("[Interrupted] ","[回答中断] ","[回答中斷] ")+a.text:a.text;
   return label+'\n'+q+'\n'+detail
  }).filter(Boolean).join('\n\n')
 }
 function notes(at=-1){
  const any=answers.some(Boolean);
  const title=at===1?L("Opening test · 2 of 6","开场试玩 · 第2题，共6题","開場試玩 · 第2題，共6題"):at===5?L("Playtest complete","试玩完成","試玩完成"):L("Playtest notes","试玩笔记","試玩筆記");
  open(L("First read","初读体验","初讀體驗"),head(title)+
   '<p>'+(at===1?L("The short test ends here. Continue the story for four more questions, including one after your ending. ","开场试玩到此结束。继续玩还有四个问题，最后一个在结局之后。","開場試玩到呢度完。繼續玩仲有四條問題，最後一條喺結局之後。"):at===5?L("Thank you for playing. ","谢谢你来试玩。","多謝你嚟試玩。"):'')+
   (any?L("Only you choose whether to share these notes.","是否分享这些笔记，由你自己决定。","分唔分享啲筆記，由你自己決定。"):L("Your answers will appear here as you play.","试玩时，你的回答会陆续出现在这里。","試玩嗰陣，你嘅答案會陸續喺呢度出現。"))+'</p>'+
   (at===1?acts(go(L("Continue to chapter 2","继续第2章","繼續第2章"),'close')):'')+(any?L("<textarea class=\"rt-transcript\" readonly rows=\"9\" aria-label=\"Playtest notes\" spellcheck=\"false\"></textarea>","<textarea class=\"rt-transcript\" readonly rows=\"9\" aria-label=\"试玩笔记\" spellcheck=\"false\"></textarea>","<textarea class=\"rt-transcript\" readonly rows=\"9\" aria-label=\"試玩筆記\" spellcheck=\"false\"></textarea>")+
    '<div class="rt-export">'+btn('study:copy',L("Copy notes","复制笔记","複製筆記"))+btn('study:download',L("Download .txt","下载 .txt","下載 .txt"))+'</div>':'')+
   '<p class="rt-notice" role="status"></p>'+
   acts((at===1?'':go(isHome?L("Back to title","返回标题页","返回標題頁"):at===5?L("View ending summary","查看结局摘要","查看結局摘要"):L("Continue story","继续故事","繼續故事"),'close'))+link('study:exit',L("Leave playtest","退出试玩","離開試玩"))+link('study:clear',L("Erase playtest data","清除试玩数据","清除試玩資料"))) );
  if(any)panel.querySelector('.rt-transcript').value=transcript();
  if(localOnly||offline)notice(L("Saving is unavailable. Copy your notes before closing this tab.","目前无法保存。关闭这个标签页前，请先复制笔记。","而家儲存唔到。閂呢個分頁之前，請先複製筆記。"))
 }
 async function copyNotes(){
  const output=panel.querySelector('.rt-transcript');
  if(!output)return;
  try{await navigator.clipboard.writeText(output.value);if(output.isConnected)notice(L("Notes copied.","笔记已复制。","筆記已複製。"))}
  catch{
   if(!output.isConnected)return;
   output.focus();output.select();output.setSelectionRange(0,output.value.length);
   notice(L("Your notes are selected. Use Copy on your device or download the text file.","已选中笔记。请使用设备上的复制功能，或下载文本文件。","已經揀好晒啲筆記。請用裝置嘅複製功能，或者下載文字檔。"))
  }
 }
 function download(){
  const a=document.createElement('a');
  try{
   const url=URL.createObjectURL(new Blob([transcript()+'\n'],{type:'text/plain;charset=utf-8'}));
   a.href=url;a.download='The-Noon-Show-First-Read.txt';panel.appendChild(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(url),60000)
  }catch{a.remove();notice(L("This browser could not save the file. Try Copy notes.","浏览器无法保存文件。请试试“复制笔记”。","瀏覽器儲存唔到檔案。請試吓「複製筆記」。"))}
 }
 function exit(){
  const url=new URL(location.href);url.searchParams.delete('readtest');url.searchParams.delete('session');location.replace(url.href)
 }
 function clear(){
  if(!key.endsWith('.study')){notice(L("This test cannot be erased safely from the current page.","无法在当前页面安全清除这次试玩的记录。","喺呢一頁無法安全清除今次試玩嘅紀錄。"));return}
  try{
   for(const suffix of ['.notes','.copy','.curtain','.editions','.opts','.score',''])storage().removeItem(key+suffix)
  }catch{notice(L("This browser blocked storage access. You can still leave the playtest.","浏览器阻止了对存储空间的访问。你仍可退出试玩。","瀏覽器唔畀存取儲存空間。你仍然可以離開試玩。"));return}
  exit()
 }
 function action(a){
  if(a==='close'&&current>=0){finish(false,true);return true}
  if(!a.startsWith('study:'))return false;
  init();
  switch(a){
   case 'study:answer':finish(false);break;
   case 'study:skip':finish(true);break;
   case 'study:notes':notes();break;
   case 'study:copy':copyNotes();break;
   case 'study:download':download();break;
   case 'study:exit':exit();break;
   case 'study:clear':
    open(L("First read","初读体验","初讀體驗"),head(L("Erase this playtest?","清除这次试玩的记录？","清除今次試玩嘅紀錄？"))+
     L("<p>This removes the playtest notes, progress and settings from this browser. Your regular game stays as it is.</p><p class=\"rt-notice\" role=\"status\"></p>","<p>将从这个浏览器中清除试玩笔记、进度和设置。正式游戏不受影响。</p><p class=\"rt-notice\" role=\"status\"></p>","<p>呢個瀏覽器入面嘅試玩筆記、進度同設定都會清除。正式遊戲唔會受影響。</p><p class=\"rt-notice\" role=\"status\"></p>")+
     acts(go(L("Keep my notes","保留我的笔记","保留我嘅筆記"),'study:notes')+link('study:confirm',L("Erase and leave playtest","清除记录并退出试玩","清除紀錄並離開試玩"))+link('study:exit',L("Leave without erasing","直接退出，保留记录","保留紀錄，直接離開"))));break;
   case 'study:confirm':clear();break
  }
  return true
 }
 return {active,isolated,check,action,menu:()=>line('study:notes',L("Playtest notes","试玩笔记","試玩筆記"),L("View, copy or erase your responses","查看、复制或清除你的回答","查看、複製或清除你嘅答案"))}
})();
