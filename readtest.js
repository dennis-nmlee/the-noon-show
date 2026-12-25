'use strict';
// Optional, separate first-read session. No answer, event or identifier leaves this browser.
const ReadTest=(()=>{
 const params=new URLSearchParams(location.search),active=params.get('readtest')==='1';
 const isolated=active&&params.get('session')==='fresh';
 const storage=()=>isolated?sessionStorage:localStorage;
 if(!active)return {active,check(){},menu:()=>'',action:()=>false};
 const prompts=[
  ['Opening page','Who are you playing, and what do you need to do?'],
  ['After chapter 1','How would you explain what happened yesterday? What are you going to check next, and why?'],
  ['After chapter 5','What have you found out so far? What would you do next?'],
  ['After chapter 10','What do you know for sure, what are you still unsure of, and who would you ask next?'],
  ['Before the decision','How do you think this happened? What are you about to decide, and who will it affect?'],
  ['After the ending','How did the story end for you? Which of your choices do you think mattered, and why?']
 ];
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
  if(localOnly)notice('Saving is unavailable. Copy your notes before closing this tab.')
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
  if(mark)mark.textContent=isolated?'First read · Single tab':'First read · Playtest';
  if(pitch){
   pitch.classList.add('rt-intro');
   pitch.textContent=S?'Resume your separate playtest. Your notes stay in this browser.':'Try the opening in about three minutes or stay for the full story. At each pause, speak or type in your own words. Your notes stay in this browser.'
  }
  if(isolated&&pitch)pitch.textContent='Answer in your own words at each pause. This session is private to this tab. Copy your notes before closing it.';
  box.insertAdjacentHTML('beforeend','<div class="rt-links">'+(answers.some(Boolean)?link('study:notes','Playtest notes'):'')+link('study:exit','Leave playtest')+'</div>')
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
  open('First read · '+label,'<h2 id="rt-question">'+esc(prompt)+'</h2>'+
   '<p id="rt-guide">Answer aloud or type below. It’s fine to be unsure. Please leave out personal details.</p>'+
   '<textarea rows="4" maxlength="'+limit+'" class="rt-answer" aria-labelledby="rt-question" aria-describedby="rt-guide" autocomplete="off" autocorrect="off" spellcheck="false"></textarea>'+
   '<p role="status" class="rt-notice"></p>'+
   acts(go(view?'Save and view notes':'Save and continue','study:answer')+link('study:skip','I answered aloud or prefer to skip'))+
   '<p class="rt-small">'+(i===1?'Four questions remain. Continue the story after viewing your notes.':'Review your notes in Settings. Copy them before you close this tab.')+'</p>');
  focusBefore=app.querySelector('h1,h2')||focusBefore;
  const input=panel.querySelector('.rt-answer'),save=panel.querySelector('[data-a="study:answer"]');
  save.disabled=true;
  input.addEventListener('input',()=>{
   if(current!==i)return;
   answers[i].text=input.value.slice(0,limit);
   save.disabled=!answers[i].text.trim();
   panel.querySelector('[data-a="study:skip"]').textContent=save.disabled?'I answered aloud or prefer to skip':'Discard my answer and skip';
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
  return 'The Noon Show · First read\n\n'+prompts.map(([label,q],i)=>{
   const a=answers[i];if(!a)return '';
   const detail=a.state==='skipped'?'[Spoken or skipped]':a.state==='draft'?'[Interrupted] '+a.text:a.text;
   return label+'\n'+q+'\n'+detail
  }).filter(Boolean).join('\n\n')
 }
 function notes(at=-1){
  const any=answers.some(Boolean);
  const title=at===1?'Opening test · 2 of 6':at===5?'Playtest complete':'Playtest notes';
  open('First read',head(title)+
   '<p>'+(at===1?'The short test ends here. Continue the story for four more questions, including one after your ending. ':at===5?'Thank you for playing. ':'')+
   (any?'Only you choose whether to share these notes.':'Your answers will appear here as you play.')+'</p>'+
   (at===1?acts(go('Continue to chapter 2','close')):'')+(any?'<textarea class="rt-transcript" readonly rows="9" aria-label="Playtest notes" spellcheck="false"></textarea>'+
    '<div class="rt-export">'+btn('study:copy','Copy notes')+btn('study:download','Download .txt')+'</div>':'')+
   '<p class="rt-notice" role="status"></p>'+
   acts((at===1?'':go(isHome?'Back to title':at===5?'View ending summary':'Continue story','close'))+link('study:exit','Leave playtest')+link('study:clear','Erase playtest data')) );
  if(any)panel.querySelector('.rt-transcript').value=transcript();
  if(localOnly||offline)notice('Saving is unavailable. Copy your notes before closing this tab.')
 }
 async function copyNotes(){
  const output=panel.querySelector('.rt-transcript');
  if(!output)return;
  try{await navigator.clipboard.writeText(output.value);if(output.isConnected)notice('Notes copied.')}
  catch{
   if(!output.isConnected)return;
   output.focus();output.select();output.setSelectionRange(0,output.value.length);
   notice('Your notes are selected. Use Copy on your device or download the text file.')
  }
 }
 function download(){
  const a=document.createElement('a');
  try{
   const url=URL.createObjectURL(new Blob([transcript()+'\n'],{type:'text/plain;charset=utf-8'}));
   a.href=url;a.download='The-Noon-Show-First-Read.txt';panel.appendChild(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(url),60000)
  }catch{a.remove();notice('This browser could not save the file. Try Copy notes.')}
 }
 function exit(){
  const url=new URL(location.href);url.searchParams.delete('readtest');url.searchParams.delete('session');location.replace(url.href)
 }
 function clear(){
  if(!key.endsWith('.study')){notice('This test cannot be erased safely from the current page.');return}
  try{
   for(const suffix of ['.notes','.copy','.curtain','.opts','.score',''])storage().removeItem(key+suffix)
  }catch{notice('This browser blocked storage access. You can still leave the playtest.');return}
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
    open('First read',head('Erase this playtest?')+
     '<p>This removes the playtest notes, progress and settings from this browser. Your regular game stays as it is.</p><p class="rt-notice" role="status"></p>'+
     acts(go('Keep my notes','study:notes')+link('study:confirm','Erase and leave playtest')+link('study:exit','Leave without erasing')));break;
   case 'study:confirm':clear();break
  }
  return true
 }
 return {active,isolated,check,action,menu:()=>line('study:notes','Playtest notes','View, copy or erase your responses')}
})();
