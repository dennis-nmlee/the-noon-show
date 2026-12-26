'use strict';
// Results appear before Continue advances the page. Use the evidence the
// player has seen so far, even after a reload or a change of language.
function resultGoal(c,f){
 switch(c){
 case 0:return f.docket?
  L("The lorry left Gate C a tonne lighter. Where did the ice go?","货车出C闸口时轻了一吨。冰送到哪儿去了？","架貨車出C閘口嗰陣輕咗一噸。啲冰送咗去邊？"):
  L("The order gives the plan for the ice. Claude needs another record of the delivery.","订单只写了冰的原定用途。方总还要另一份送货记录。","張訂單淨係寫咗批冰原本用嚟做乜。方生仲要多份送貨紀錄。");
 case 1:return f.relay?
  L("The last block was loaded at 11:16. Why did one delivery cost two trips?","最后一块冰11:16装上车。一车冰怎么收两趟钱？","最後嗰磚冰11:16上車。一車冰點解收兩轉錢？"):
  L("The driver wrote down 11:16. Do the factory records agree?","司机写的是11:16。冰厂的记录对得上吗？","司機寫低11:16。冰廠嗰邊嘅紀錄對唔對得上？");
 case 2:return f.brine?
  L("Wing signed the figures. All twenty blocks could have been ready by eleven. Ask him about the Coliseum.","荣叔签字确认，二十块冰十一点就能备齐。问问他红馆的事。","榮叔簽咗名，確認二十磚冰十一點就可以齊。問吓佢紅館嘅事。"):
  L("Eleven is possible, but Wing won’t sign your figures. What can he confirm?","十一点可能来得及，但荣叔不肯在你的计算表上签字。他能确认什么？","十一點可能趕得切，不過榮叔唔肯簽名。佢可以證實啲乜？");
 case 3:return f.tiles?
  L("You won a copy of the message. Listen for voices behind Paz.","你赢得了留言副本。听听帕斯身后还有谁在说话。","你贏咗份留言錄音。聽吓柏斯背後仲有邊個講緊嘢。"):
  L("Wing kept the recording. What does he remember about the call?","荣叔留下了录音。他还记得电话里说了些什么？","榮叔自己留返段錄音。佢仲記唔記得柏斯講過啲乜？");
 case 4:return f.unit?
  L("Paz answered at 7C. Head up before he puts his work away.","帕斯在7C室接了对讲机。趁他还没收拾，赶快上楼。","柏斯喺7C室應咗門。趁佢未執好嘢，快啲上樓。"):
  L("A neighbour pointed you to 7C. Paz has had time to prepare. Ask him about the fan.","邻居指了路，帕斯已有时间准备。去7C室问他风扇的事。","街坊指咗路，柏斯有時間準備喇。去7C室問佢把風扇嘅事。");
 case 5:return f.route?
  L("The disc is due at 10:53. Ask Yan if she recognises the two clicks.","光盘预计10:53送到。问阿欣能不能听出那两声咔嗒是什么。","隻碟預計10:53送到。問阿欣聽唔聽得出嗰兩聲嗒嗒係乜。"):
  L("Only the phone copy can reach Yan in time. Can she place the sound if you describe it?","只有手机录音能及时送到。把声音描述给阿欣，她能分辨出来吗？","得手機嗰段錄音趕得切。講畀阿欣聽似咩聲，睇吓佢認唔認得。");
 case 6:return f.deal?
  L("Yan signed. Check with her before sharing any part of the statement.","阿欣签了字。引用证词前，先让她过目。","阿欣簽咗名。引用口供之前，畀佢過目先。"):
  L("Yan didn’t sign. Find a second source for her account.","阿欣只作了口头说明。还得另找证据印证她的话。","阿欣淨係口頭講咗。仲要搵多份證據印證佢嘅講法。");
 case 7:return f.market?
  L("Nisha won the crew twelve extra minutes. Who could speak for them at the hearing?","妮莎给工人多争取了十二分钟。听证会上可以请谁作证？","妮莎幫班工友爭取到多十二分鐘。聆訊嗰陣可以搵邊個做證？"):
  L("The crew still have only three minutes. Whose testimony matters most?","工人仍然只有三分钟。谁的证词最重要？","班工友仲係得三分鐘。邊個嘅證供最緊要？");
 case 8:return f.cable?
  L("You recorded the other Kit’s full reply. What does the theatre log confirm?","另一个阿杰的答复录全了。剧场日志能证实什么？","另一個阿傑嘅答覆錄齊晒。劇院本紀錄簿證實到啲乜？"):
  L("The call has gaps. Ask the other Kit to repeat the missing words for your notes.","通话录音有缺漏。请另一个阿杰再说一遍，把漏掉的话记下来。","通話錄音斷咗幾截。叫另一個阿傑講多次，記低漏咗嗰幾句。");
 case 9:return f.trap?
  L("Room 204 was connected at noon. What went on air?","204室中午接通了线路。究竟播出了什么？","204房中午駁通咗條線。究竟播咗啲乜出街？"):
  L("Room 204 had a connection to the concert. The station couldn’t verify the time. Who was listening?","204号化妆间接通过演唱会的线路，站里却没能核实时间。当时谁在听？","204號化妝間駁過去演唱會條線，不過站頭核實唔到時間。嗰陣邊個聽緊？");
 case 10:return f.bell?
  L("The other Kit picked up. Ask him to confirm the sound test on air.","另一个阿杰接了电话。问他愿不愿意上节目证实试音的事。","另一個阿傑聽咗電話。問佢肯唔肯上節目證實試音件事。"):
  L("You left the bell alone. Use the wall phone to ask Yan who called first.","你没按铃。用墙上的电话问阿欣，那晚是谁先打的电话。","你冇撳鐘。用牆上面部電話問阿欣，嗰晚邊個打先。");
 case 11:return f.melt?
  L("The builders used all eight blocks in the concrete. Who pays for the extra trip?","施工队把八块冰全用来拌混凝土了。多跑的那一趟，运费谁付？","師傅用晒八磚冰嚟撈石屎。行多嗰轉，邊個畀運費？"):
  L("The 400 kg total fits. The engineer needs to check how much went into each batch.","400公斤的总数对得上。每批用了多少，还得由工程师核对。","400公斤嘅總數啱。每批用咗幾多，仲要工程師對一對。");
 case 12:return f.splice?
  L("You’ve lined up the three recordings. Which one picked up the kettle first at 12:20?","三盘录音已经对齐。12:20，哪一盘最先录到水壶的响声？","三餅帶對齊咗。12:20，邊餅帶最先錄到個水煲響？"):
  L("Paz lined up the tapes by ear. Listen for the clicks, but the timing is uncertain.","帕斯凭耳朵对齐了录音。听听那两声咔嗒，先后顺序还不能确定。","柏斯靠耳仔對齊咗啲錄音。聽吓嗰兩聲嗒嗒，先後次序仲未肯定。");
 case 13:return f.feed?
  L("The five frames show the other Ada watching the crew. Who sent her the pictures?","五帧画面证实另一边的阿达看得见工人。是谁把画面传给她的？","五格畫面證實嗰邊個阿達睇到班工友。邊個傳畫面畀佢？"):
  L("The incomplete footage can’t establish what Ada saw. Ask Yan what happened.","画面不全，无法证实阿达看到了什么。问问阿欣当时的情况。","畫面唔齊，證實唔到阿達睇到啲乜。問吓阿欣當時點樣。");
 case 14:return f.audit?
  L("Four of the six were short HK$1,740 between them. What about the other 57?","六人中有四人没拿足工资，共差1,740港元。另57人呢？","六個人入面有四個未收齊糧，合共差1,740港元。其餘57個呢？"):
  L("Claude sent the six slips back for a second check. What can he confirm for the other 57?","方总把六张工资单退回复核。另57人的工资，他能确认多少？","方生退返六張糧單畀人覆核。其餘57個人嗰份糧，佢核實到幾多？");
 }
}
function payrollFinding(s){
 const decided=s.mode==='ending'||s.mode==='closed';
 const checked=s.flags.audit||(decided&&record(s.flags,s.build).paper);
 const paid=[0,1,3,4,6].includes(s.end);
 // The private settlements pay out in the second scene.
 const known=s.mode==='closed'||s.mode==='ending'&&(![3,4].includes(s.end)||s.ep>=1);
 if(known&&paid)return L("At Monday’s hearing, 61 workers were owed HK$29,100 between them. All 63 have now been paid in full for Sunday.","星期一听证时，还有61人没拿足工资，合计差29,100港元。现在63人都已领齐星期天的工资。","星期一聆訊嗰陣，仲有61個人未收齊糧，合共差29,100港元。依家63個人都已經收齊星期日份糧。");
 const balance=checked?
  L("Of the six workers whose slips were in dispute, two had been paid in full. The other four were owed HK$1,740 between them. Add HK$27,360 for the remaining 57 and Monday’s total came to HK$29,100 for 61 people.","六张有争议的工资单里，两人已领足，四人合计还差1,740港元。另57人还差27,360港元。星期一听证时，制作人共欠61人29,100港元。","六張有爭議嘅糧單入面，兩個人收足錢，四個人夾埋仲差1,740港元。其餘57個人仲差27,360港元。星期一聆訊嗰陣，製作人合共爭61個人29,100港元。"):
  L("The clerk set six payslips aside for another check. Claude counted two full payments and one of HK$180. By his figures, the producer still owed 61 people HK$29,100 at Monday’s hearing.","职员留下六张工资单复核。方总算下来，两人领足，一人只拿了180港元。按他的估算，星期一听证时，制作人还欠61人29,100港元。","職員留低六張糧單覆核。方生計過，兩個人收足錢，一個人淨係收咗180港元。照佢條數，星期一聆訊嗰陣，製作人仲爭61個人29,100港元。");
 if(!known)return balance;
 return balance+(s.end===7&&s.mode==='closed'?L(" The tram fee was separate. Sunday’s claim remains open.","电车演出另计酬劳。星期天的欠薪仍未结清。","電車嗰場騷另外計錢。星期日份糧仲未找清。"):L(" Sunday’s claim remains open.","星期天的欠薪仍未结清。","星期日份糧仲未找清。"));
}
function caseSummary(s){
 const f=s.flags, c=s.c, p=s.p,mode=s.mode;
 const at=(n,j=0)=>c+1>n||c+1===n&&p>=j;
 const done=n=>n-1<c||(n-1===c&&p===8&&(!getPage(s)[2]?.choices||mode==='after'));
 const notes=[];
 let goal=L("Start with what you saw at the Coliseum yesterday. Then look for someone who stayed after the cancellation.","先回想昨天在红馆亲眼看见的事，再找个演出取消后还留在场内的人。","先諗返尋日喺紅館親眼見到啲乜，再搵個演出取消之後仲留喺場內嘅人。");
 if(at(1,1))notes.push([L("Two Hong Kongs","两个香港","兩個香港"),L("Both Adas had a show booked for noon on Sunday. After a pipe burst at our Coliseum, you and our Ada watched the other Ada on TV. One broadcast pays both producers.","两个香港的阿达都定在星期天中午开唱。我们这边红馆爆了水管之后，你和这边的阿达一起在电视上看另一位阿达演出。按合同，播出一场，两边的制作人都能收钱。","兩邊嘅阿達都係星期日中午開騷。我哋呢邊紅館爆咗水喉之後，你同呢邊個阿達一齊睇電視，睇嗰邊個阿達唱歌。合約寫明，播到一場，兩邊嘅製作人都有錢收。")]);
 if(at(1,2))goal=L("Find someone who saw the crew after the flood. The water ruined their time sheets.","工时表泡坏了。找一个水管爆裂后见过工人们的人。","工時表浸壞晒。搵個浸水之後見過班工友嘅人。");
 if(at(1,3))goal=L("Yan So ran the stage yesterday. She’s also your ex-wife. Tell your boss, then check her account against the paperwork.","苏欣是昨天的舞台监督，也是你的前妻。告诉上司你们的关系，再用单据核实她的话。","蘇欣係尋日嘅舞台監督，亦係你前妻。話畀上司知你哋嘅關係，再對吓啲單據，睇吓佢講嘅嘢啱唔啱。");
 if(at(1,4)||c===0&&p===3&&mode==='after')goal=L("Take Yan’s ice bill and the list of 63 names to Claude upstairs.","带上阿欣的冰单和63人名单，去楼上找方总。","拎埋阿欣張冰單同嗰63個人嘅名單，上樓搵方生。");
 if(at(1,4))notes.push([L("The link","两城之间的线","兩個香港之間條線"),L("The two cities can exchange calls, pictures and payments through a cable in the harbour tunnel. People and physical objects can’t cross. Each city has its own Kit Lau.","两座城靠海底隧道里的一条电缆通话、传图、转账。人和实物过不去。两个香港各有一个刘杰。","兩個香港靠海底隧道入面條電纜通電話、傳相、過數。人同實物就過唔到去。兩邊各有一個劉傑。")]);
 if(at(1,5))notes.push([L("The sound on TV","电视里的声音","電視入面把聲"),L("A cough and whistle on the broadcast sound just like the stagehand you met in the lift. A cough alone can’t identify him.","转播里的咳嗽声和尖细的吸气声，像极了你在电梯里遇见的那个舞台工人。光凭咳嗽声还认不准人。","轉播入面咳嗽同吸氣嗰吓尖聲，好似你喺𨋢入面撞到嗰個舞台工友。淨憑咳聲仲認唔實係佢。")]);
 if(at(1,6)){
   goal=L("Check the ice receipt. What can it tell you about the work people did after the flood?","核对冰的收据。光看收据，能知道大水过后大家干了什么活吗？","核對批冰張收據。淨係睇張單，知唔知浸水之後大家做過啲咩工夫？");
   notes.push([L("Who pays?","谁来付钱？","邊個畀錢？"),L("Your company covers emergency work here. The producer pays for the show. Monday at four is the committee’s deadline to ask the station to set disputed wages aside.","应急工作由你们公司赔付，演出用工由制作人付钱。理赔委员会须在星期一下午四点前请电视台预留有争议的工资。","應急嗰份由你哋公司賠，做騷嗰份由製作人畀。理賠委員會要喺星期一下晝四點前叫電視台留起有爭議嗰筆糧。")])
 }
 if(done(1)){
  goal=L("Check the loading record at Rook Ho’s dispatch office. Follow the ice to find the crew.","去何珞的调度室查装车记录。顺着这批冰的去向找工人。","去何珞嘅調度室查裝車紀錄。跟住批冰搵班工友。");
  notes.push([L("Gate C","C闸口","C閘口"),f.docket?L("The show was cancelled at 11:45. Yan accepted a tonne of ice at noon. The receipt doesn’t say what it was used for.","11:45演出取消。中午阿欣签收了一吨冰。收据没写冰的用途。","11:45個騷取消。中午阿欣簽收咗一噸冰。張收據冇寫啲冰用嚟做乜。"):L("The ice was meant for steps around Ada’s piano. The show was cancelled at 11:45. Claude wants a second record of what arrived at noon.","冰原本是用来在阿达的钢琴旁搭台阶的。演出11:45取消。中午到底送来了什么，方总要你另找记录核实。","批冰本來用嚟圍住阿達部鋼琴砌樓梯。11:45個騷取消咗。中午究竟送咗啲乜嚟，方生叫你搵多份紀錄核實。")]);
 if(at(2,1))notes.push([L("The weighbridge","地磅","地磅"),L("Rook’s two weight slips confirm that the lorry unloaded a tonne at Gate C.","阿珞的两张磅单证实，货车在C闸口卸了一吨货。","阿珞嗰兩張磅單證實，架貨車喺C閘口卸低咗一噸貨。")]);
 }

 if(at(2,4))goal=L("Check the driver’s loading time against the switches on the ice chute.","查看滑槽开关的记录，核实司机写下的装车时间。","睇吓冰槽啲掣嘅紀錄，核實司機寫低嘅裝車時間。");
 if(at(2,5))goal=resultGoal(1,f);
 if(at(2,6))goal=L("Follow the driver’s second trip. Where did he take the rest of the ice?","追查司机的第二趟。剩下的冰送去了哪儿？","追查司機第二轉。剩低啲冰送咗去邊？");
 if(at(2,8))goal=L("Check whether Wing’s factory could have filled the whole order by the driver’s stated loading time of 11:16.","司机说11:16装车。查查荣叔的冰厂能不能在那之前备齐整批冰。","司機話11:16裝車。查吓榮叔間冰廠係咪趕得切喺嗰陣整齊成批冰。");
 if(done(2))notes.push([L("Two trips inside Gate C","C闸口内的两趟运送","C閘口入面嗰兩轉"),(f.relay?L("The factory log confirms","冰厂的记录证实，","冰廠嘅紀錄證實，"):L("The driver reported","据司机说，","司機話，"))+L(" the lorry was loaded at 11:16. Until then the producer could have cancelled for free. Inside Gate C the driver took Yan’s cart up the ramp, then made a second trip towards the tunnel.","货车11:16装货。装车前制作人可以免费退订。进了C闸口，司机用阿欣的手推车运了两趟，先上坡，再往隧道方向走。","架貨車11:16裝貨。裝車之前，製作人取消張單都唔使畀錢。入咗C閘口，司機用阿欣架手推車行咗兩轉，先上斜，再向隧道嗰邊行。")]);
 if(at(3,6))goal=resultGoal(2,f);
 if(at(3,7))goal=L("Identify the person who phoned Wing about the cooler and find out what he was recording.","查出谁为了冷风机打给荣叔，弄清他当时在录什么。","查出邊個為咗部冷風機打畀榮叔，搞清楚佢嗰陣錄緊乜。");
 if(done(3))notes.push([L("The factory","制冰厂","冰廠"),(f.brine?L("Wing signed your calculation. The last five blocks could have frozen by eleven, leaving sixteen minutes to load them.","荣叔签字确认，按你的计算，最后五块冰十一点就能冻好，还剩十六分钟装车。","榮叔對過你條數，簽咗名。最後五磚冰十一點就可以結好，仲有十六分鐘裝車。"):L("Wing wouldn’t certify the time for the last five blocks.","荣叔不肯签字确认最后五块冰的时间。","榮叔唔肯簽名確認最後五磚冰嘅時間。"))+L(" Wing took a call from someone using an ice cooler at our stadium. The fan was getting in the way of a recording.","有人在我们红馆用冷风机加冰降温，给荣叔打过电话。风扇的声音妨碍了录音。","有人喺我哋紅館用緊部加冰嘅冷風機，打過電話畀榮叔。把風扇嘈住佢錄音。")]);
 if(at(4))goal=L("Try the number on Wing’s scorecard. Why did the sound engineer call an ice maker?","试试荣叔计分纸上的号码。音响师找制冰师傅做什么？","試吓打榮叔張計分紙上面個電話。音響師搵造冰師傅做乜？");
 if(at(4,2))goal=L("Try to win a copy of Paz’s message. Do you recognise anyone in the background?","争取赢下帕斯的留言录音。你能听出背景里是谁在说话吗？","試吓贏返柏斯段留言錄音。你認唔認得背景有邊個講緊嘢？");
 if(at(4,5))goal=L("Find sound engineer Paz Mercado in Kwun Tong. Why did he want seven seconds of quiet?","去观塘找录音师帕斯·梅尔卡多。他为什么需要七秒钟的安静？","去觀塘搵錄音師柏斯·麥卡度。佢點解要靜七秒？");
 if(done(4))notes.push([L("The message","电话留言","電話留言"),(f.tiles?L("You have a copy of Paz’s message and recognise Yan counting down.","你拿到了帕斯的留言副本，认出倒数的人是阿欣。","你攞到柏斯嘅留言副本，認得倒數嗰個係阿欣。"):L("Wing kept his copy. You wrote down what he remembered.","荣叔留下了录音。你记下了他转述的留言。","榮叔自己留返段錄音。佢講返柏斯留咗咩言，你就抄低咗。"))+L(" He told Paz to leave the fan on.","荣叔当时叮嘱帕斯别关风扇。","榮叔嗰陣叫柏斯唔好熄風扇。")]);
 if(at(5,2))goal=L("Meet Paz in Unit 7C. Ask what he was recording at the Coliseum.","去7C室找帕斯，问他在红馆录什么。","去7C室搵柏斯，問佢喺紅館錄乜。");
 if(at(5,4))goal=L("Compare the dressing room sound with the concert on TV.","对比化妆间的录音和电视上播出的演唱会。","對比化妝間段錄音同電視播出街嘅演唱會。");
 if(at(5,6))goal=L("Ask Paz for a copy you can play to Yan.","向帕斯要一份可以放给阿欣听的录音。","問柏斯攞份可以播畀阿欣聽嘅錄音。");
 if(at(5,7))goal=L("Get the broadcast disc to the listening booth in Central before eleven. Yan knows the sounds of the dressing room.","十一点前把转播光盘送到中环的试听间。阿欣最熟悉化妆间的声音。","十一點前將轉播光碟送到中環嘅試聽室。化妝間啲聲，阿欣最熟。");
 if(done(5))notes.push([L("The rattle on TV","转播里的啪嗒声","轉播入面嘅啪嗒聲"),L("The rattle of the local fan seems to be on the broadcast. At 12:20 it disappears for seven seconds. You hear clapping before the front row on TV moves.","转播里似乎能听见这边风扇的啪嗒声。12:20，这声音消失了七秒。画面里第一排的人还没动，掌声就响了。","轉播好似收到呢邊把風扇嘅啪嗒聲。12:20，嗰把聲唔見咗七秒。畫面入面第一行啲人都未郁，掌聲已經響起。")]);
 if(at(6,5))goal=f.route?L("Meet Yan at the listening booth. The disc is on its way.","去试听间见阿欣。光盘已经在路上了。","去試聽室見阿欣。隻碟已經送緊過去。"):L("Tell Yan about the two clicks the phone clip lost.","手机上的片段少了两声咔嗒。把这件事告诉阿欣。","手機嗰段少咗兩聲「嗒」。同阿欣講返。");
 if(c===5&&p===8&&f.route)goal=L("Meet Yan at the listening booth before lunch.","午饭前，先去试听间和阿欣听录音。","食晏之前，同阿欣去試聽室聽咗段錄音先。");
 if(at(7))goal=L("Ask Yan why she accepted the ice and get permission to use her account at the hearing.","问阿欣为什么收下那批冰，征得她同意在听证会上引用她的证词。","問阿欣點解收嗰批冰，再問佢可唔可以喺聆訊引用佢份口供。");
 if(at(7))notes.push([L("Crossing the harbour","过海","過海"),f.route?L("The disc reached Central at 10:53. You played the start of the song for Yan.","光盘10:53送到中环。你把歌曲开头放给阿欣听了。","隻碟10:53送到中環。你播咗首歌開頭嗰段畀阿欣聽。"):L("The disc stayed with Paz in Kowloon. The two clicks were missing from the clip you sent Yan.","光盘留在九龙，由帕斯保管。你发给阿欣的手机录音里，两声咔嗒都没了。","隻碟留咗喺九龍，柏斯幫手保管。你傳畀阿欣嘅手機錄音，兩聲嗒嗒都冇晒。")]);
 if(at(7,1))goal=f.route?L("Yan recognised the dressing room kettle. Who was in the room?","阿欣听出了化妆间水壶的响声。当时谁在房里？","阿欣認得係化妝間個水煲響。嗰陣邊個喺房入面？"):L("Yan thinks the clicks could be the dressing room kettle. Who was in the room?","阿欣猜那是化妆间水壶的响声。当时谁在房里？","阿欣估係化妝間個水煲響。嗰陣邊個喺房入面？");
 if(at(7,2))notes.push([L("The dressing room","化妆间","化妝間"),L("All 63 workers were trapped backstage. Yan was outside in the loading bay, passing ice through the hatch for the cooler.","63名工人都困在后台。阿欣在外面的装卸区，隔着传送窗把冰递进去，供冷风机降温。","63個工友困晒喺後台。阿欣喺出面落貨區，隔住個傳送窗遞啲冰入去，畀部冷風機用。")]);
 if(at(7,2))goal=L("Ask Yan if you can use her account at the hearing. How can the crew claim pay privately?","问阿欣能否在听证会上引用她的证词。工人怎样才能不公开姓名就领到工资？","問吓阿欣聆訊嗰陣可唔可以用佢份口供。班工友點先可以唔公開個名都有糧收？");
 if(at(7,4))notes.push([L("Kit and Yan","阿杰和阿欣","阿傑同阿欣"),at(11,6)?L("You missed Yan’s first show as stage manager. She tried you at work and at home before calling the other Kit.","阿欣第一次当舞台监督的那晚，你失约了。她先打到你的办公室，又打回家，最后才找另一个阿杰。","阿欣第一次做舞台監督嗰晚，你失咗約。佢先打去你公司，再打返屋企，最後先搵另一個阿傑。"):L("Years ago you missed Yan’s show. She spent that evening talking to the other Kit. You still don’t know who called first.","多年前你错过了阿欣的演出。那晚她和另一个阿杰聊了很久。你还不知道是谁先拨的电话。","好多年前你錯過咗阿欣個騷。嗰晚佢同另一個阿傑傾咗好耐。你仲未知邊個打畀邊個。")]);
 if(at(7,6))goal=L("Find out what the other theatre put in its call log.","查查另一边剧场的通话日志记了什么。","查吓嗰邊劇院本通話紀錄簿寫咗啲乜。");
 if(at(7,7))goal=L("Find Nisha Vora in Central. See if her investment fund can give the crew more time to speak.","去中环找妮莎·沃拉。看她的投资基金能不能为工人争取更多发言时间。","去中環搵妮莎·禾拉。睇吓佢隻基金可唔可以幫工友爭取多啲時間發言。");
 if(done(7))notes.push([L("Yan’s account","阿欣的证词","阿欣嘅口供"),f.deal?L("Yan signed a statement confirming who was in the room and why she took the ice. She gets to approve any part you quote.","阿欣签字证实了当时谁在化妆间、她为什么收冰。要引用哪一段，得先让她同意。","阿欣簽咗名，證實當時有邊個喺化妝間，同埋點解要收嗰批冰。想引用邊段，先要佢點頭。"):L("Yan spoke to you but didn’t sign a statement. Her account alone couldn’t prove the claim.","阿欣说了情况，但没在证词上签字。仅凭口述不足以证明索赔成立。","阿欣講咗畀你聽，不過冇簽口供。淨靠口供唔夠證明索償成立。")]);
 if(at(8,3))goal=L("Can Nisha claim the investors’ twelve minutes for the crew?","妮莎能为工人争取到投资人的十二分钟吗？","妮莎可唔可以幫工友爭取到投資人嗰十二分鐘？");
 if(at(8,5))goal=L("Look through the accounts with Nisha. Which crew did the producer pay?","和妮莎一起查账。制作人付钱给了哪班人？","同妮莎一齊查數。製作人畀咗錢邊班人？");
 if(at(8,6))goal=L("Check what the producer counted as savings after the cancellation.","查查演出取消后，制作人把哪些款项算成了节省的开支。","查吓個騷取消之後，製作人當自己慳咗邊幾筆錢。");
 if(at(8,7))notes.push([L("The two accounts","两本账","兩本數簿"),L("The producer is due the full TV fee. All 63 names appear under “Savings”. Understudy, your company’s booking system, lists Shift 7041 as cancelled at 11:45. Payroll shows nobody went back to work.","制作人能拿到全额转播费。账上却把63人的工资全列为节省的开支。你们公司的派工系统“替角”显示，7041班次在11:45取消。工资记录里，没人再开过工。","製作人照收足轉播費。嗰63個人份糧就當慳咗。你哋公司套派工系統「替角」寫住，7041嗰更11:45取消咗。睇出糧紀錄，冇人再開過工。")]);
 if(done(8))goal=L("Call the other Kit from the Peak. Ask if our Coliseum sent sound to his theatre on Sunday.","在山顶打给另一个阿杰。问他星期天我们红馆有没有把声音传到那边的剧场。","喺山頂打畀另一個阿傑，問吓星期日我哋紅館有冇傳聲去佢嗰邊嘅劇院。");
 if(done(8))notes.push([L("The hearing","听证会","聆訊"),f.market?L("Nisha gave the crew her twelve minutes. With their own three, they have the full quarter hour from 3:45 to four.","妮莎把她的十二分钟让给了工人。加上原有的三分钟，从3:45到4点，整整一刻钟都归他们。","妮莎讓咗十二分鐘畀班工友。加埋原本嗰三分鐘，三點九個字到四點，足足十五分鐘都畀佢哋講。"):L("The committee gave the crew three minutes to speak and accepted written evidence too.","委员会给了工人三分钟发言时间，也接受书面陈述。","委員會畀咗班工友三分鐘發言，亦收書面陳述。")]);
 if(at(9,2))notes.push([L("Your part in this","你在这件事里的责任","你喺呢件事上嘅責任"),L("Twelve years ago you wrote the clause that protects both TV fees if one theatre has to cancel. Claude has told the committee who wrote it.","十二年前，你写下条款。一边停演，另一边顶上，两边照收转播费。方总已经告诉委员会，这条是你写的。","十二年前，你寫咗條款。一邊停騷，另一邊頂上，兩邊都照收轉播費。方生已經話咗畀委員會知，呢條係你寫嘅。")]);
 if(at(9,6))goal=L("Keep the line open long enough to record the other Kit’s reply.","保持线路畅通，录下另一个阿杰的答复。","保持條線暢通，錄低另一個阿傑嘅答覆。");
 if(at(9,7))goal=L("Visit the switch room to trace the sound connection to the room it came from.","去交换机房，查出音频线是从哪间房接出来的。","去交換機房，查條聲音線由邊間房駁出嚟。");
 if(done(9))notes.push([L("The noon test","中午的线路测试","中午試線"),L("The other Kit confirmed a line from our stadium was tested at noon. ","另一个阿杰证实，中午测试过一条从我们红馆接出的线。","另一個阿傑證實，中午試過一條由我哋紅館駁出去嘅線。")+(f.cable?L("You have his recorded reply.","他的答复已完整录下。","佢嘅答覆完整錄低晒。"):L("Your recording has gaps.","录音有几处中断。","段錄音斷咗幾截。"))]);
 if(at(10,3))goal=L("Find where the concert and local sound lines meet. Keep the payroll private.","找出转播和本地两条音频线的交会处。避开保密的工资线路。","搵出轉播同本地兩條聲音線喺邊度交匯。避開保密嘅出糧線。");
 if(at(10,5))goal=L("Who was in Room 204 when the first song began?","第一首歌开始时，谁在204室？","第一首歌開始嗰陣，邊個喺204房？");
 if(at(10,6))goal=L("Ask our Ada where she heard the applause first. Her headphones carried sound from both theatres.","我们这边的阿达能用耳机同时听见两边剧场的声音。问她先在哪边听到掌声。","我哋呢邊個阿達戴住耳筒，兩邊劇院啲聲都聽到。問佢先喺邊邊聽到掌聲。");
 if(done(10))notes.push([L("Room 204","204号化妆间","204號化妝間"),L("This was the dressing room where the crew waited. ","工人们当时就在这间化妆间等候。","班工友嗰陣就喺呢間化妝間等。")+(f.trap?L("You verified a connection at noon.","你核实了线路在中午接通过。","你查實咗條線中午駁通過。"):L("You found a link but couldn’t verify its time.","你查到线路接通过，但没能核实时间。","你查到條線駁通過，但係核實唔到時間。"))+L(" A connection by itself can’t tell you what went on air.","光凭线路接通过，还不能确定播出了什么。","淨係知條線駁通過，仲未知道播咗啲乜出街。")]);
 if(at(11,3)){goal=L("Find out how that clap reached the other Hong Kong.","查清那一声拍手是怎么传到另一个香港的。","查清楚嗰一下拍手聲點樣傳去另一個香港。");notes.push([L("Ada’s account","阿达的证词","阿達嘅口供"),L("Our Ada heard a man clap in her right ear, from Room 204. A fraction of a second later she heard the same clap in her left ear, on TV.","我们这边的阿达先从右耳听见204号化妆间里有人拍了一下手。紧接着，左耳的电视转播里传来了同一声拍手。","呢邊個阿達右耳先聽到204號化妝間有人拍咗一下手。跟住左耳就喺電視直播聽到同一下拍手聲。")])}
 if(at(11,4))goal=L("The other Kit could confirm the sound test on air. Will you ring him from the tailor’s?","另一个阿杰可以上节目证实试音的事。你要借裁缝店的专线找他吗？","另一個阿傑可以上節目證實試音件事。你會唔會借裁縫舖條專線搵佢？");
 if(at(11,5))goal=L("Ask Yan who called first that night. Back then, the caller paid.","问阿欣那晚是谁先打的电话。那时，谁拨号谁付钱。","問阿欣嗰晚邊個打先。嗰陣邊個打出，邊個畀錢。");
 if(at(11,6))goal=L("Decide how much to tell Yan. You still need the crew’s permission to hear the private recording.","决定跟阿欣说多少。要听私人录音，仍得先征得工人同意。","諗清楚同阿欣講幾多。要聽私人錄音，仲要等班工友點頭。");
 if(at(11,6)&&mode==='after'&&c===10&&p===6)goal=L("Ask Ada why she pauses for seven seconds.","问阿达为什么停顿七秒。","問阿達點解要停七秒。");
 if(at(11,7))goal=L("Check which sounds left our Coliseum during the pause in Ada’s song.","查明阿达唱到停顿时，有哪些声音从我们红馆传了出去。","查吓阿達唱到停一停嗰陣，有啲咩聲由我哋紅館傳咗出去。");
 if(done(11))goal=L("Meet Rook under the Coliseum. Check the receipt for the driver’s second trip.","去红馆底下见阿珞，核对司机第二趟的收据。","去紅館下面見阿珞，核對司機第二轉張收據。");
 if(done(11)&&(f.bell||f.roomOrder||f.ownFault))notes.push([L("A witness for the broadcast","直播证人","上節目做證"),f.ownFault||f.roomOrder?L("Yan agreed to go on air to explain what she did at the Coliseum.","阿欣同意上节目说明她在红馆做了什么。","阿欣應承上節目講清楚，佢喺紅館做過啲乜。"):L("The other Kit agreed to confirm Sunday’s sound test over the live link.","另一个阿杰答应在直播时通过专线证实星期天试音的事。","另一個阿傑應承喺直播嗰陣用專線證實星期日試音件事。")]);
 if(at(12,4))goal=L("For each batch, subtract the meter reading from the water in the recipe. Does the difference account for eight blocks of ice?","每批用配方要求的水量减去水表记下的用量。三批的差额加起来，够八块冰吗？","每批用配方寫嘅水量減返水錶記低嘅用量。三批加埋，相差嘅水量係咪啱啱好八磚冰？");
 if(at(12,6))goal=resultGoal(11,f);
 if(c===11&&p===7&&mode!=='after')goal=L("Decide who should pay for the driver’s second trip.","决定司机第二趟的运费该谁付。","決定司機第二轉嘅運費應該邊個畀。");
 if(c===11&&p===7&&mode==='after')goal=L("Follow the first load back to the dressing room.","顺着第一趟冰的去向，回化妆间查证。","跟住第一轉啲冰，返去化妝間查清楚。");
 if(done(12)){notes.push([L("Twenty blocks","二十块冰","二十磚冰"),L("Twelve blocks cooled Room 204. The other eight went into concrete to repair the base of the pipe. ","十二块冰给204号化妆间降温。另八块用来拌混凝土，修补水管底座。","十二磚冰用嚟幫204號化妝間降溫。其餘八磚就用嚟撈石屎，補水喉底座。")+(f.melt?L("The three batches match.","三批用量都对得上。","三批嘅用量都對得上。"):L("The builder’s receipt gave the total. You asked an engineer to check each batch.","施工队的收据上有总数。你请工程师逐批复核。","師傅張收據有總數。你叫咗工程師逐批覆核。"))]);goal=L("Ask Paz to help you prove whether a sound from Room 204 went out on TV.","请帕斯帮你核实，204号化妆间里的声音有没有上电视。","搵柏斯幫手查實，204號化妝間啲聲有冇喺電視播出街。")}
 if(at(13,3))notes.push([L("Seven seconds","七秒钟","七秒鐘"),L("Paz left the fan running. During the pause he switched to the mic behind a felt screen. The crew could still be heard, but the loose label on the fan fell silent on TV.","风扇一直开着。歌声停下的七秒里，帕斯切到毡屏风后面的话筒。电视里还能听到工人的声音，风扇上那张松动的标签却听不见了。","把風扇一路開住。阿達停低嗰七秒，柏斯轉用氈屏風後面支咪。電視仲聽到班工友把聲，聽唔到風扇上面張標籤拍吓拍吓。")]);
 if(at(13,5))goal=L("Use the 11:45 time signal to line up the three recordings. Where do the two clicks turn up?","用11:45的报时信号对齐三盘录音。哪几盘录到了两声咔嗒？","用11:45嘅報時訊號對齊三餅帶。邊幾餅錄到兩聲嗒嗒？");
 if(at(13,6)){
  notes.push([L("The kettle","水壶","水煲"),f.splice?
   L("The kettle Yan mentioned clicked twice in Room 204. Both clicks came through on TV a moment later. The delay matched what Ada heard when a man clapped.","阿欣说的水壶响了两声，先在204号化妆间，接着在电视里。中间的间隔和阿达听到拍手声时一样。","阿欣講嗰個水煲喺204房響咗兩聲，隔一陣電視又聽到。阿達聽到人拍手嗰陣，都係差咁少少。"):
   (s.build[1]>=2&&at(15)?L("The pier technician aligned the clicks. They reached Room 204’s recorder first and the TV sound a moment later.","码头技术员重新对齐了两声咔嗒。204室先录到，电视转播稍晚。","碼頭技術員對返兩聲「嗒」。204室先錄到，電視遲少少。"):L("The two clicks were on the room tape and on TV. Paz couldn’t tell which came first.","房间录音和电视里都有两声咔嗒。帕斯分不出哪边在先。","房入面段錄音同電視都有兩聲嗒嗒。柏斯分唔出邊邊先響。"))]);
  notes.push([L("A new job","一份新活","一份新工"),L("Both audience mics failed in the other Hong Kong. To keep the show on air, our producer hired all 63 workers as a live audience at 12:17. The offer says HK$480 each, Shift 7041.","另一边观众席的两支话筒都坏了。为了让直播继续，12:17，我们这边的制作人雇了63个工人当现场观众。聘用单上写着每人480港元，班次7041。","嗰邊觀眾席兩支咪都壞咗。為咗繼續直播，12:17我哋呢邊嘅製作人請晒63個工友做現場觀眾。聘用單寫住每人480港元，更次7041。")]);
  goal=L("Find out how the producer used the crew’s applause.","查明制作人是怎么用工人们的掌声的。","查清楚製作人點用班工友嘅掌聲。");
 }
 if(at(13,7)){notes.push([L("The first clap","第一声拍手","第一吓拍手聲"),L("During the first song, one man clapped. The others joined in. The director added the arena echo for TV.","第一首歌里，一个人先拍手，其他人跟着拍。导播给电视里的掌声加上了场馆的回声。","唱第一首歌嗰陣，有個人拍咗一下手，其他人跟住拍。導播幫電視入面啲掌聲加咗場館嘅回音。")]);goal=L("Check which part of the recording the crew will let you file.","问清工人同意把哪段录音交给听证会。","問清楚班工友肯畀你交邊段錄音去聆訊。")}
 if(at(13,8))goal=L("Preserve the evidence of the paid job without exposing a private conversation.","保留受雇工作的证据，同时保护那段私人谈话。","留低受聘開工嘅證據，同時保住嗰段私人對話唔外洩。");
 if(done(13))goal=f.clipSeal?L("Take the edited copy to the hearing. The crew hold the original.","带剪辑过的副本去听证会。原带由工人保管。","拎剪好嘅副本去聆訊。原帶由班工友保管。"):L("Keep your key. You and the representative can check the roll call together. The private minute stays off limits to anyone else.","保管好你的钥匙。你和工人代表可以一起核对点名录音。其他人无权听那一分钟的私人谈话。","收好你條鎖匙。你可以同工友代表一齊核對點名錄音。其他人唔可以聽嗰一分鐘私人對話。");
 if(done(13))notes.push([L("The private tape","私人录音","私人錄音"),f.clipSeal?L("You filed a copy starting at 12:17. The producer can check the paid work. The roll call and the private minute stay with the crew.","你提交了从12:17开始的副本，制作人可以核对计薪时段。点名和那一分钟的私人录音留在工人手里。","你交咗份由12:17開始嘅副本，製作人可以核對計糧嗰段。點名同嗰一分鐘私人錄音就留喺班工友手上。"):L("You and the crew’s representative each hold a key. Together you can check the roll call. The producer has no copy.","你和工人代表各持一把钥匙。两人到齐才能核对点名录音。制作人没有副本。","你同工友代表一人一條鎖匙。兩個人一齊先對到點名嗰段錄音。製作人冇副本。")]);
 if(at(14))goal=L("Watch the director’s recording. What was on the other Ada’s monitor when the crew clapped?","查看导播的录像。工人们鼓掌时，另一边的阿达在监视器上看到了什么？","睇返導播段錄影。工友拍手嗰陣，另一邊嘅阿達喺個芒見到咩？");
 if(at(14,6)){notes.push([L("A question of consent","谁同意了拍摄？","邊個同意拍片？"),L("Yan sent a video of the crew to the other Ada and the director. The crew had agreed to share sound only. ","阿欣把拍到工人们的画面传给了另一边的阿达和导播。工人只同意传声音。","阿欣將影到班工友嘅畫面傳咗畀嗰邊個阿達同導播。班工友淨係應承傳聲。")+(f.feed?L("You saved all five frames of Ada’s monitor.","你保存了拍到阿达监视器的五帧画面。","影到阿達個螢幕嘅五格畫面，你留低晒。"):L("Yan has told you what she did. You couldn’t save all five frames to check her account.","阿欣讲了事情的经过。你没能留齐五帧画面来核实她的话。","阿欣講咗件事嘅經過。你留唔齊五格畫面去核實佢嘅講法。"))]);goal=L("Decide how to report the camera while protecting the people who were filmed.","决定怎么报告摄像机的事，才能保护被拍到的人。","諗清楚點匯報拍攝件事，先可以保障畀人影到嗰班人。")}
 if(c===13&&p===7&&mode==='after')goal=L("Take the report to the hearing. Why do the payslips say zero?","带报告去听证会。工资单上的金额为什么是零？","拎份報告去聆訊。點解糧單銀碼係零？");
 if(done(14))goal=L("Explain the unpaid job to Claude. Check the pay records and decide how to pursue the debt.","向方总说明那份没发工资的活。核对工资记录，决定怎么追讨。","同方生講清楚嗰份做咗冇糧出嘅工。對清楚出糧紀錄，決定點追數。");
 if(at(15,4)){notes.push([L("The payroll error","工资系统出了错","出糧系統出錯"),L("Your cancellation checklist said “Release all crew.” Understudy reused Shift 7041 when the producer hired them back at the same address. Payroll saw the cancellation and struck out both jobs.","你在停演核对表上写着“全体工作人员下班”。制作人在原址重新雇人，“替角”沿用了7041这个班次编号。工资系统一看7041已经取消，两份活都划掉了。","你張停演核對表寫住「全體工作人員收工」。製作人喺原地請返同一班人，「替角」沿用7041呢個更次編號。出糧系統見7041取消咗，兩份工都劃走晒。")]);goal=L("Check the pay records with Claude.","和方总核对工资记录。","同方生核對出糧紀錄。")}
 if(at(15,5))goal=L("Start at HK$480 per worker. Deduct only cash that person received here for applause. Cooling pay is separate, and so is anything paid to a double.","每人从480港元算起，只扣本人在这边鼓掌已经领到的现金。降温的工钱和另一边分身领到的钱都另算。","每人由480港元起計，淨係扣返本人喺呢邊拍手已經收到嘅現金。降溫嗰份糧同嗰邊個分身收嘅錢都另計。");
 if(at(15,6)){notes.push([L("The six payslips","六张工资单","六張糧單"),payrollFinding(s)]);goal=L("Decide whether to ask for a review of earlier shows.","决定是否申请复查以往的演出。","決定申唔申請覆查以前啲演出。")}
 if(at(15,7)||c===14&&p===6&&mode==='after')goal=L("Check what the crew want before you sign.","签字前，先问清工人们的意愿。","簽名前，問清楚班工友想點做。");
 if(done(15))goal=L("Decide whether to publish your findings, negotiate privately or ask for a new broadcast.","决定公开调查结果、私下协商，还是申请再做一场直播。","決定公開調查結果、私下傾，定係申請再做一場直播。");
 if(mode==='ending'||mode==='closed')goal=L("You chose to ","你选择了","你揀咗")+[L("publish your findings","公开调查结果","公開調查結果"),L("negotiate privately","私下协商","私下傾"),L("ask for a new broadcast","申请再做一场直播","申請再做一場直播")][Math.floor(s.end/3)]+L(". ","。","。")+(mode==='closed'?endingWhy(s):L("Follow the consequences for the crew.","看看工人们接下来会怎样。","睇吓班工友之後點樣。"));
 if(mode==='fit'||mode==='built')goal=(mode==='fit'?L("Choose one room at the pier to open or improve. ","在码头选一间房，新开或升级。","喺碼頭揀一間房，開新房或者升級。"):L("Your pier office is ready. ","你的码头办公室已经就绪。","你間碼頭辦公室準備好喇。"))+goal;
 if(mode==='result')goal=resultGoal(c,f);
 return {goal,notes}
}
// Explain the actual route. Do not credit a room or a recovered record the player never used.
function reviewReason(s){
 const f=s.flags;
 if(!f.selfReport)return L("You kept the hearing to Sunday. Nobody applied to reopen the older cases.","你把听证会限定在星期天这一场。没人申请重查旧案。","你要求聆訊淨係處理星期日嗰場。冇人申請翻查舊案。");
 if(s.end===0)return L("Your request for a twelve-year review was approved.","你申请复查过去十二年的演出，获准了。","你申請覆查過去十二年嘅演出，批咗喇。");
 if(s.end>=3)return L("You asked about older shows. Only a public ruling could reopen them, so the twelve-year review never went ahead.","你提到了以往的演出。只有公开裁决才能重查旧案，十二年的复查没能启动。","你提過以前啲演出。要有公開裁決先可以翻查舊案，結果冇查到嗰十二年。");
 if(s.end===2)return L("Without a ruling for the group, the committee could not reopen older shows.","没有集体索赔的裁决，理赔委员会无法重查以往的演出。","集體索償冇裁決，理賠委員會翻查唔到以前啲演出。");
 const {review}=rulingGaps(0,s);
 if(review.length)return L("To reopen older cases the committee needed ","要重查旧案，理赔委员会还需要","要翻查舊案，理賠委員會仲要")+gapList(review)+L(".","。","。");
 return L("The committee dealt with Sunday alone.","理赔委员会只处理了星期天的演出。","理賠委員會淨係處理咗星期日嗰場。");
}
function soundGap(f,b){
 const timing=!(f.splice||b[1]>=2);
 const source=!(f.trap||f.route||b[1]||f.tiles);
 if(timing&&source)return L("The committee needs to check the clocks and confirm where the applause came from.","委员会还须核对时钟，查证掌声的来源。","委員會仲要對鐘，同埋查清楚啲掌聲喺邊度傳嚟。");
 if(timing)return L("The committee still needs to check when each recorder picked up the clicks.","委员会还须核对各台机器录下咔嗒声的时间。","委員會仲要對返各部機幾點錄到兩聲「嗒」。");
 return L("The committee needs a second source to identify the room where the applause began.","委员会还须另找旁证，确认掌声从哪间房传来。","委員會仲要搵多份證據，確認啲掌聲喺邊間房傳嚟。");
}
function liveReason(s){
 const f=s.flags,r=record(f,s.build),[desk,ear]=s.build;
 if(!f.feed)return L("You missed frames of the director’s video. Without a complete record of who saw the crew, the station refused another live link.","你漏存了导播录像里的几帧画面。谁看见过工人，记录不全，电视台拒绝再次直播连线。","導播段錄影有幾格你冇儲低。邊個見過班工友，紀錄唔齊，電視台唔肯再做直播連線。");
 if(!f.cable&&ear<2)return L("The station needed both theatres to confirm the test. The other Kit’s recorded answer broke up. A second recorder could have let a witness check his words.","电视台要两边剧场都确认试音结果。另一个阿杰的答复录得断断续续。多一台录音机，就能请证人核实他的话。","電視台要兩邊劇院都確認試音結果。另一個阿傑嘅答覆錄得斷斷續續。多部錄音機，就可以搵證人核實佢講過啲乜。");
 if(!f.coSign)return L("You and Yan filed separately. The station wanted both signatures on the camera report before it would risk a live link.","你和阿欣分开交了报告。电视台要你们在同一份摄像机使用报告上签字，才肯再冒险直播连线。","你同阿欣分開交報告。電視台要你哋簽同一份攝錄機使用報告，先肯冒險再做直播連線。");
 if(!r.sound&&!f.splice)return L("The station couldn’t verify when the sounds were recorded. The second recorder at the pier could have helped check the timing.","电视台核实不了录音时间。码头多一台录音机，就能帮忙核对。","電視台核實唔到錄音時間。碼頭多一部錄音機，就可以幫手對鐘。");
 if(!r.sound)return L("The tapes lined up, but the station needed another record linking the sound to Room 204.","三盘录音对齐了，电视台还需要另一份记录，证实声音来自204号化妆间。","三餅帶對齊咗，電視台仲要多份紀錄，證實啲聲係由204號化妝間傳出嚟。");
 if(!r.consent)return L("The station couldn’t verify the list of people in Room 204 against the booking.","电视台没能核实204号化妆间的人员名单是否与派工记录相符。","電視台核實唔到204號化妝間份名單同開工紀錄係咪相符。");
 if(!r.witness)return L("The station needed somebody willing to speak on air. Neither Yan nor the other Kit had agreed.","电视台需要一位愿意上节目作证的人。阿欣和另一个阿杰都没答应。","電視台要搵個肯上節目做證嘅人。阿欣同另一個阿傑都冇應承。");
 if(!f.market&&ear<2)return L("Three minutes at the hearing left too little time for the second witness. A second recorder at the pier could have supplied the missing evidence.","听证会只有三分钟，来不及请第二位证人。码头要是有第二台录音机，就能补上缺的证据。","聆訊得三分鐘，唔夠時間請第二個證人。如果碼頭有第二部錄音機，就可以補返欠咗嘅證據。");
 return (f.roomOrder||f.ownFault?L("Yan offered to go on air.","阿欣主动提出上节目作证。","阿欣主動話肯上節目做證。"):L("The other Kit agreed to speak on air.","另一个阿杰同意上节目作证。","另一個阿傑應承上節目做證。"))+L(" With the recordings and your joint report, the station agreed to a second live link.","有了录音和你们联名提交的报告，电视台同意再做一次直播连线。","有埋錄音同你哋聯名交嘅報告，電視台肯再做一次直播連線。");
}
function roomEffect(s){
 const f=s.flags,b=s.build,method=Math.floor(s.end/3);
 // Compare against the very same facts with only that service omitted.
 const changes=b.map((level,i)=>level&&decide(method,f,b.map((n,j)=>j===i?0:n))!==s.end);
 if(changes[0]){
   if(method===0&&s.end===0&&b[0]===3&&!f.market&&!f.signRisk)return '';
   if(s.end===4&&b[0]===1)return L("One clerk got the disputed slips to the producer for negotiation.","码头的一名职员把有争议的工资单交给制作人，双方才有得谈。","碼頭有個職員將有爭議嘅糧單交畀製作人，雙方先有得傾。");
   if(!f.audit)return '';
   return L("The pier clerks could match the crew to the payroll without publishing their names.","码头职员可以对照工资记录核实工人身份，无须公开姓名。","碼頭職員可以對住出糧紀錄核實工友身份，唔使公開姓名。");
 }
 if(changes[1]){
   if(!f.cable&&b[1]>=2&&s.end===6)return L("After the call broke up, the other office repeated its account for the second recorder at the pier.","通话中断后，那边办公室又说了一遍，码头的第二台录音机录了下来。","通電話斷咗之後，嗰邊寫字樓再講多次，碼頭第二部錄音機錄低咗。");
   if(s.end===7&&!f.engineerCredit&&!f.unit)return '';
   if(s.end===7)return L("The crew could borrow recording gear from the pier for the tram.","工人们能从码头借录音设备去电车上用。","班工友可以喺碼頭借錄音器材上電車用。");
   if(s.end===6&&f.splice&&!f.market&&b[1]>=2)return L("The second recorder helped the station check the evidence during the short hearing.","听证时间虽短，第二台录音机帮电视台核实了证据。","聆訊時間雖然短，第二部錄音機幫電視台核實咗證據。");
   return L("The listening room gave the crew a second check on the recording.","工人们可以在听音室再核对一遍录音。","班工友可以喺試聽室再對多次錄音。");
 }
 if(changes[2]&&s.end===7)return '';
 if(changes[2])return L("The repair shop verified how the ice reached the Coliseum.","维修铺核实了冰是怎么送到红馆的。","維修舖查實咗批冰點樣送到紅館。");

 if(b[1]===3)return L("The crew kept the listening room. Its extra recordings didn’t change this decision.","工人们留下了听音室。多录下来的内容没改变这次决定。","班工友保留咗試聽室。多錄嗰啲內容冇改變今次決定。");
 if(b[0]===3&&method!==0&&f.selfReport)return L("The third clerk kept the older files ready for a public hearing.","第三名职员备好了旧档案，留待公开听证时用。","第三個職員備好晒啲舊檔案，留返公開聆訊嗰陣用。");
 if(b[2]===3)return L("The crew kept the repair shop for work between tours.","工人们留下了维修铺，在巡演间隙接活。","班工友保留咗維修舖，趁巡唱空檔接吓生意。");
 return '';
}
function tramReason(s){
 const f=s.flags;
 if(s.end===8){
   if(!f.engineerCredit&&!f.unit&&!s.build[1])return L(" The disc carried a studio number. You hadn’t seen the reels on the intercom, and there was no listening room at the pier for Paz to make a new sample.","没有帕斯的署名，你也没看清他桌上的两盘带子。码头又没有听音室，没法帮他另做一个节目。","冇柏斯個名，又睇唔清佢枱面兩餅帶，碼頭亦冇聽音室。你幫唔到佢另開一個節目。");
   return L(" The disc missed its deadline and Wing kept his copy. Without a recommendation from Yan or help fitting the tram, Paz couldn’t get a trial run.","帕斯想在电车上做节目，但手头既没有送达的光盘，也没有荣叔的留言副本。阿欣和维修铺都没能帮他一把。","柏斯想喺電車做節目，但隻碟送唔切，榮叔段留言又冇副本。阿欣同維修舖都幫唔到手。")
 }
 if(f.route)return L(" The receipt from Central let a broadcaster check that his disc had arrived intact.","中环的签收记录也能证明他的光盘原封送到。","中環張簽收紙亦證明佢隻碟原封送到。");
 if(f.tiles)return L(" Wing’s copy of the message confirmed that Paz had been in charge of the sound.","荣叔留下的留言副本，也能证明当天是帕斯负责音响。","榮叔嗰份留言副本亦證明當日係柏斯做音響。");
 if(f.ownFault)return L(" After you finally told Yan why you’d missed her show, you could ask her to help Paz get a hearing.","你终于告诉阿欣那晚为什么没来。现在你开得了口，请她帮帕斯争取一次试播。","你終於同阿欣講咗嗰晚點解冇嚟。依家你開到口，請佢幫柏斯爭取一次試播。");
 return L(" The pier repair shop fitted the microphone on the tram.","码头维修铺帮忙把话筒装上了电车。","碼頭間維修舖幫手裝咗支咪上電車。")
}
function endingWhy(s){
 const r=record(s.flags,s.build),f=s.flags,[desk]=s.build;
 const missing=[[r.paper,L("checked pay records","核对过的工资记录","核對過嘅出糧紀錄")],[r.sound,L("verified sound","核实过的录音","核實過嘅錄音")],[r.consent||r.witness,L("independent confirmation of attendance in Room 204","204室出勤情况的旁证","204室出勤嘅旁證")]].filter(([ok])=>!ok).map(([_,name])=>name);
 let account='';
 switch(s.end){
 case 0:account=L("You kept the loading record, the call and five frames, verified the pay and delivery, and signed with Yan. ","你保留了装车记录、通话录音和五帧画面，核实了工资和送货情况，也和阿欣一起签了报告。","你留低咗裝車紀錄、通話錄音同五格畫面，核實咗糧數同送貨情況，亦同阿欣一齊簽咗份報告。")+(f.market?L("Nisha’s extra twelve minutes gave the committee time for your request.","妮莎多争取的十二分钟，让理赔委员会有时间处理你的申请。","妮莎爭取到多十二分鐘，理賠委員會先有時間處理你份申請。"):f.signRisk?L("Signing the proposal let you file the request even with a short hearing.","有你亲自签署的提案，听证会时间再短也能递交申请。","你自己簽咗份建議書，聆訊時間短都交到申請。"):L("The wage desk filed the request for you.","工资核对处替你递交了申请。","核薪處幫你交咗申請。"))+'';break;
 case 1:account=L("The recording established that the room was on air. The committee could match the people who worked to the pay records and rule on the whole group at once.","录音证实了204室的声音上了电视。委员会能把出勤情况和工资记录对上，63个人的申请就能一起裁决。","錄音證實204房啲聲出咗街。委員會對得返出勤同糧單，就可以一次過處理晒63個人嘅申請。");break;
 case 2:account=L("The group claim lacked ","集体索赔缺少","集體索償欠咗")+gapList(missing)+L(". Each worker still owed money must claim it separately.","。还没拿足工资的工人得各自去追讨。","。仲未收齊糧嘅工友要逐個自己去追。");break;
 case 3:account=L("The chimes on the copy matched the time on the signed offer. The producer could hear the crew at work without hearing their private conversation. The amounts had been checked, so the station could release the money before closing time.","副本里手机响起的时间和签过字的开工单吻合。制作人能听见工人干活的那段，听不到之前的私下谈话。金额也核实了，电视台赶在下班前放了款。","副本入面電話響嘅時間對得上張開工單。製作人聽到班工友開工嗰段，聽唔到之前啲私房話。銀碼又對好晒，電視台趕得切收工前放款。");break;
 case 4:case 5:{
  let why=!r.paper?L("The payroll needed a second check.","当时工资记录还需要复核。","嗰陣出糧紀錄仲要再對。"):!r.consent?L("The producer required a written check of attendance against the order.","制作人要求提供与聘用单相符的书面出勤证明。","製作人要有同聘用單對得上嘅書面出勤證明。"):!f.clipSeal?L("You and the representative could check the full tape together. The producer wanted his own copy starting at 12:17, which you couldn’t give him.","听原带要凑齐两把钥匙。制作人想单独拿一份计酬时段的录音，你没法给他。","要齊兩條鎖匙先聽到餅帶。製作人想要份淨係錄咗計糧時段嘅副本，你畀唔到佢。"):!(f.crewTrust||desk>=2)?L("You chose to pay each worker separately. There weren’t enough clerks to check 63 payslips before four.","你选择逐人发薪。人手不足，四点前来不及核完63张工资单。","你揀咗逐個出糧。人手唔夠，趕唔切四點前對晒63張糧單。"):L("The hearing ran out of time.","听证会时间用完了。","聆訊夠鐘喇。");
  account=why+(s.end===4?L(" The dinner broke the deadlock. The full balance took six weeks.","一顿晚饭打破了僵局。六个星期后，余款全部结清。","一餐飯打破咗僵局。過咗六個禮拜，尾數先找清。"):L(" Negotiations failed. The staff loan covered two weeks of groceries. The producer still owed the crew for Sunday.","协商破裂。职员们借出的钱够工人们买两个星期的菜。星期天的工钱，制作人仍然欠着。","傾唔掂。班同事借出嚟筆錢夠買兩個禮拜餸。星期日份糧，製作人仲未找。"));break
 }
 case 6:account=liveReason(s)+L(" The crew made the producer pay Sunday’s balance before they would perform again. They earned a separate fee for the new show.","工人们要求制作人先结清星期天的欠薪，才肯再上台。新演出另计酬劳。","班工友要製作人找清星期日條尾數，先肯再上台。新嗰場騷另外計錢。");break;
 case 7:account=liveReason(s)+' '+(f.engineerCredit?L("You gave Paz an engineering credit. That helped him pitch the tram show.","你为帕斯署了录音师的名。这帮他争取到了电车演出的机会。","你畀柏斯以錄音師身份署名，幫佢爭取到喺電車做騷嘅機會。"):f.unit?L("Downstairs at the intercom you saw both reels on Paz’s desk in 7C. You could vouch for his work without naming him in the original file.","在楼下，你从对讲机的画面里看到了7C室帕斯桌上的两盘录音带。即使最初的案卷上没写他的名字，你也能证明是他做的录音。","你喺樓下部對講機見到7C室柏斯枱面嗰兩餅帶。就算原本份檔案冇寫佢個名，你都可以證明係佢錄嘅。"):L("Paz could still record the tram show with the equipment you installed at the pier.","有你在码头添置的设备，帕斯还是能录下电车上的演出。","有你喺碼頭添置嘅器材，柏斯仲可以錄低電車嗰場騷。"))+tramReason(s)+L(" An overseas station paid the crew for the tram show. Sunday’s claim is still open.","海外电视台给工人们付了电车演出的酬劳。星期天的索赔仍未结案。","海外電視台畀咗班工友電車嗰場騷嘅酬勞。星期日單索償仲未結案。");break;
 case 8:account=liveReason(s)+tramReason(s)+L(" The producer paid the archive for the repeat. The crew still have to recover Sunday’s wages.","制作人把重播费付给了档案馆。星期天的工资，工人们还得继续追讨。","製作人將重播費畀咗檔案館。星期日份糧，班工友仲要繼續追。");break;
 }
 // Keep the camera inquiry with the consequences so it never interrupts a scene.
 const inquiry=s.end===0?'':f.coSign?
  L("You signed the camera report with Yan. At the inquiry you sat beside her. She lost one show and you lost your next assignment.","你和阿欣在摄像报告上联署。调查会上，你就坐在她身边。她丢了一场演出，你丢了下一个案子。","你同阿欣一齊簽咗份攝錄報告。開調查會嗰日，你坐喺佢隔籬。佢冇咗一場騷，你就冇咗下一單案。"):
  L("Yan faced the camera inquiry alone. She kept her job but lost the next tour.","阿欣独自面对摄像机一事的调查。她保住了工作，却丢了下一轮巡演。","阿欣要自己一個交代攝錄機件事。份工保得住，不過下次巡唱冇佢份。");
 return [!f.audit&&r.paper?L("The wage desk verified the six disputed slips.","工资核对处核实了六张有争议的工资单。","核薪處對清楚六張有爭議嘅糧單。"):'',account,roomEffect(s),reviewReason(s)].filter(Boolean).join('|')+(inquiry?'|'+inquiry:'')
}
// A replacement can support the Sunday claim or a live link. A wider audit
// still requires the originals, so list missing originals independently.
function rulingGaps(i,s){
 const f=s.flags,r=record(f,s.build),[desk,ear]=s.build;
 const pay=!r.paper&&L("a payroll check (Chapter 15)","工资复核（第15章）","糧單覆核（第15章）");
 const timing=!r.sound&&!f.splice&&L("verified recording times (Chapter 13)","核实录音时间（第13章）","核實錄音時間（第13章）");
 const source=!r.sound&&!f.trap&&!f.route&&!ear&&!f.tiles&&L("a second source for the sound (Chapter 4, 6 or 10)","声音来源的旁证（第4、6或10章）","聲音來源嘅旁證（第4、6或10章）");
 const booking=!r.consent&&L("a check of the Room 204 names against the booking (Chapter 7, 10 or 13)","核对204室名单和聘用单（第7、10或13章）","核對204房名單同聘用單（第7、10或13章）");
 const joint=!f.coSign&&L("a joint camera report (Chapter 14)","联名摄像报告（第14章）","聯名拍攝報告（第14章）");
 const call=L("the recording of the call to the other Kit (Chapter 9)","与另一个阿杰的通话录音（第9章）","同另一個阿傑嘅通話錄音（第9章）");
 const video=!f.feed&&L("five frames showing the other Ada’s monitor (Chapter 14)","拍到另一边阿达监视器的五帧画面（第14章）","影到另一邊阿達個螢幕嘅五格畫面（第14章）");
 if(i===0){
  const sunday=[pay,timing,source,booking&&!r.witness&&L("independent confirmation of who worked in Room 204","谁在204室工作的独立证明","證明邊個喺204室做過嘢嘅旁證")].filter(Boolean);
  const review=[
   !f.selfReport&&L("a request to reopen earlier shows (Chapter 15)","复查旧案的申请（第15章）","翻查舊案嘅申請（第15章）"),
   joint,
   !f.relay&&(!r.delivery&&(f.docket||f.brine||s.build[2])?
    L("the original factory loading record to confirm the delivery (Chapter 2)","用来核实送货情况的冰厂装车原始记录（第2章）","用嚟核實送貨嘅冰廠裝車原始紀錄（第2章）"):
    L("the original factory loading record (Chapter 2)","冰厂的装车原始记录（第2章）","冰廠嘅裝車原始紀錄（第2章）")),
   !f.cable&&call,video,
   !r.delivery&&!f.docket&&!f.brine&&!s.build[2]&&L("a delivery check against the receipt or the factory figures (Chapter 1 or 3)","依据收据或冰厂数据核实送货情况（第1或3章）","用收據或者冰廠啲數核實送貨情況（第1或3章）"),
   booking,
   !f.market&&!f.signRisk&&desk<3&&L("extra hearing time, your signed proposal or a third clerk","额外发言时间、你签名的提案或第三名职员","額外發言時間、你簽名嘅建議書或者第三個職員")
  ].filter(Boolean);
  return {sunday,review};
 }
 if(i===1)return [pay,booking,
  !f.clipSeal&&L("a copy of the recording from 12:17 for the producer (Chapter 13)","供制作人核对的录音副本，从12:17开始（第13章）","一份由12:17開始嘅錄音副本畀製作人核對（第13章）"),
  !f.crewTrust&&desk<2&&L("a crew representative to handle payment or two clerks to check individual slips","工人代表代领，或两名职员逐张核对工资单","工友代表代收，或者兩個職員逐張對糧單")
 ].filter(Boolean);
 return [video,!f.cable&&ear<2&&L("the other Kit’s reply on tape (Chapter 9 or a second recorder)","另一个阿杰的答复录音（第9章或第二台录音机）","另一個阿傑嘅答覆錄音（第9章或者第二部錄音機）"),joint,timing,source,booking,
  !(f.bell||f.ownFault||f.roomOrder)&&L("a willing on-air witness (Chapter 10 or 11)","愿意上节目作证的人（第10或11章）","肯上節目做證嘅人（第10或11章）"),
  !f.market&&ear<2&&L("extra hearing time or a second recorder","额外发言时间或第二台录音机","額外發言時間或者第二部錄音機")
 ].filter(Boolean);
}
function gapList(items){
 if(items.length<2)return items.join('');
 return items.slice(0,-1).join(L(', ','、','、'))+L(items.length===2?' and ':', and ','和','同')+items[items.length-1];
}
function proposal(i,s){
 const gaps=rulingGaps(i,s);
 const need=(lead,items)=>lead+gapList(items)+L(".","。","。");
 let text;
 if(i===0){
  text=gaps.sunday.length?need(L("For Sunday’s group claim, the committee still needs ","星期天的集体索赔还缺","星期日嘅集體索償仲欠"),gaps.sunday):
    L("The evidence supports Sunday’s group claim.","证据足以支持星期天的集体索赔。","證據足夠支持星期日嘅集體索償。");
  text+='|'+(gaps.review.length?need(L("To review earlier shows, the committee also needs ","复查以往演出还需要","覆查以前啲演出仲要"),gaps.review):
    gaps.sunday.length?L("Earlier shows can only be reviewed once the group claim is supported.","要先有足够证据支持集体索赔，才能复查以往的演出。","要有足夠證據支持集體索償，先可以覆查以前啲演出。"):L("Your file also supports a review of earlier shows.","你手上的证据也足以支持复查以往演出。","你手頭啲證據亦都足夠支持覆查以前啲演出。"));
 }else if(i===1){
  text=gaps.length?need(L("For payment today, you still need ","要今天结清工资，还需要","要今日找清條數，仲要"),gaps):
   L("You can check the paid minutes and settle privately today.","可以单独核对计酬时段，今天就能私下结清。","可以淨係核對計糧時段，今日就可以私下找清。");
 }else{
  text=gaps.length?need(L("For a live link, the station still needs ","要直播连线，电视台还需要","要直播連線，電視台仲要"),gaps):
   L("The station has the evidence and a witness willing to speak on air.","电视台有了所需的证据，也有人愿意上节目作证。","電視台有齊證據，亦有人肯上節目做證。");
 }



 return L("<div class=\"details\"><b>In your case</b>","<div class=\"details\"><b>你这起案子的情况</b>","<div class=\"details\"><b>你呢單案嘅情況</b>")+paragraphs(text)+'</div>'
}
function recap(){
 const {notes,goal}=caseSummary(S);
 const pitch=S.mode==='closed'||S.mode==='ending'?L("You investigated a cancelled concert at Hung Hom. The crew had worked a second job, but their new fees disappeared from payroll.","你调查了红磡一场取消的演唱会。工人们又接了第二份活，工资记录里却找不到这笔钱。","你查過紅磡一場取消咗嘅演唱會。班工友做咗第二份工，出糧紀錄就唔見咗呢筆錢。"):L("You’re Kit Lau, an insurance investigator. The concert here was cancelled, but 63 stagehands say they worked. You have until 4 pm to find out who should pay them.","你是保险调查员刘杰。这里的演唱会取消了，63个舞台工人却说他们干了活。你得在下午四点前查清该谁付钱。","你係保險調查員劉傑。呢邊場演唱會取消咗，63個舞台工友就話佢哋有開工。你要喺下晝四點前查清楚邊個應該畀錢。");
 show(L("Casebook · ","调查手册 · ","調查手冊 · ")+story[S.c].place,head(L("Story so far","前情回顾","前情提要"))+'<p>'+pitch+L("</p><div class=\"details\"><strong>Where you are now</strong>","</p><div class=\"details\"><strong>当前进展</strong>","</p><div class=\"details\"><strong>查到邊度</strong>")+paragraphs(goal)+'</div>'+
 notes.reverse().map(([t,d])=>'<h3>'+esc(t)+'</h3>'+paragraphs(d)).join('')+acts(btn('evidence',L("Check your evidence","查看证据","睇證據"))+link('journal',L("Casebook","调查手册","調查手冊"))+go(L("Return","返回","返回"),'close')))
}

function finalScene(s,text){
 if(s.end===0)return text;
 const f=s.flags;
 if(s.end===3&&s.ep===1){
   const handover=f.crewTrust?
    L("The station sends the full balance to the crew’s representative in one transfer. He takes over the pay window for the evening.","电视台一次把余款转给工人代表。今晚他就在窗口给大家发钱。","電視台一次過將條尾數轉畀工友代表。今晚由佢喺窗口派錢。"):
    L("At the pier, the two clerks check each slip against its number and seal each worker’s pay in a separate envelope.","码头的两名职员按编号逐张核对工资单。每个人的工钱单独封进一个信封。","碼頭兩個職員照住編號逐張對糧單。每個人嗰份錢分開入信封封好。");
   return handover+'|'+text
 }
 if(s.end===7&&s.ep===1){
   const reply=f.engineerCredit?L("Paz sends a photograph of the disc label. There’s his name, in your handwriting.","帕斯发去一张光盘标签的照片。上面是你亲手写下的名字。","柏斯傳咗張碟面標籤嘅相過去。上面個名係你親手寫嘅。"):L("Paz rings your office. “You can give them my name now.” You close the door and call the station. “That studio number belongs to Paz Mercado.”","帕斯打到你办公室。“现在可以告诉他们我的名字了。”你关上门，给电视台回电话。“那个录音棚编号是帕斯·梅尔卡多的。”","柏斯打到嚟你公司。「依家可以話佢哋知我個名喇。」你閂埋門，覆電話畀電視台。「嗰個錄音室編號係柏斯·麥卡度嘅。」");
   return text.replace('|','|'+reply+'|');
 }
 if(s.end===6&&s.ep===2){
   const speaker=f.roomOrder||f.ownFault?L("Yan","阿欣","阿欣"):L("Over the line from his Coliseum, the other Kit","另一个阿杰从那边红馆连线过来，","另一個阿傑喺嗰邊紅館駁條專線過嚟，");
   const opening=text.replace(L("The witness","证人","證人"),speaker);
   return f.roomOrder||f.ownFault?opening:opening.replace(L("Two taps come back.","那头传来两下轻敲声。","另一邊傳返嚟兩下敲擊聲。"),L("On our stage a worker taps the microphone twice.","这边台上的工人轻轻敲了两下话筒。","我哋呢邊台上個工友輕輕敲咗兩吓支咪。"));
 }
 if(s.ep!==3)return text;
 if(s.end===4||s.end===6){
   const bridge=f.ownFault?L("After work you find Yan waiting for you outside the theatre.","下班后，你走到剧场外，阿欣已经在那里等你了。","你收工行到劇院門口，阿欣已經喺度等緊你。"): L("After work you wait for Yan outside the theatre. She spots you and slows down so you can catch up.","下班后，你在剧场外等阿欣。她看见你，放慢脚步，让你赶上来。","收工之後，你喺劇院出面等阿欣。佢見到你，放慢腳步，等你追上嚟。");
   return s.end===6?L("You and Yan slip into the wings to watch the last minute together.|","你和阿欣悄悄溜到侧台，一起看完最后一分钟。|","你同阿欣靜靜雞行入台側，一齊睇埋最後一分鐘。|")+text:bridge+'|'+text
 }
 return text;
}
