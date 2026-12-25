'use strict';
// Keep saved choices and puzzle inputs independent of language.
const Locale=(()=>{
 const codes=['en','zh','yue'],tags=['en','zh-Hans','yue-Hant-HK'],listeners=[];
 const key='noon.hk.language',params=new URLSearchParams(location.search);
 const storage=()=>params.get('session')==='fresh'&&params.get('readtest')==='1'?sessionStorage:localStorage;
 let current=codes.indexOf(params.get('lang'));
 function sync(){
   document.documentElement.lang=tags[current];
   document.title=['The Noon Show · 午場','午场 · The Noon Show','午場 · The Noon Show'][current];
 }
 function remember(){try{storage().setItem(key,codes[current])}catch{}}
 if(current<0){
   try{current=codes.indexOf(storage().getItem(key))}catch{}
   if(current<0)current=0
 }else remember();
 sync();
 function select(i){
   if(!codes[i]||i===current)return;
   current=i;sync();remember();
   try{
     const url=new URL(location.href);
     if(url.searchParams.has('lang')){
       url.searchParams.set('lang',codes[i]);history.replaceState(history.state,'',url)
     }
   }catch{}
   listeners.forEach(fn=>fn())
 }
 function picker(){
   const label=['Language','语言','語言'][current];
   return '<div class="languages" role="group" aria-label="'+label+'">'+
    ['English','简体中文','廣東話（繁體）'].map((t,i)=>btn('lang:'+i,t,'language','lang="'+tags[i]+'" aria-pressed="'+(i===current)+'"')).join('')+'</div>'
 }
 return {select,picker,get current(){return current},bind(fn){listeners.push(fn);fn()}}
})();
function L(en,zh,yue){return Locale.current===0?en:Locale.current===1?zh:yue}
