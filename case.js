'use strict';
// Results appear before Continue advances the page. Use the evidence the
// player has seen so far, even after a reload or a change of language.
function resultGoal(c,f){
 switch(c){
 case 0:return f.docket?
  L("The lorry left Gate C a tonne lighter. Where did the ice go?","货车出C闸口时轻了一吨。冰送到哪儿去了？","架貨車出C閘口嗰陣輕咗一噸。啲冰送咗去邊？"):
  L("The order gives the plan for the ice. Claude needs another record of the delivery.","订单只写了冰的原定用途。方总还要另一份送货记录。","張訂單淨係寫咗批冰原本用嚟做乜。方生仲要多份送貨紀錄。");
 case 1:return f.relay?
  L("The recorder confirms an 11:16 loading. Why did the driver bill for two trips?","装车记录证实，装车时间是11:16。司机为什么收了两趟运费？","記錄儀證實架車喺11:16裝貨。點解司機收兩轉車錢？"):
  L("The driver wrote down 11:16. Can Rook confirm it another way?","司机写的是11:16。阿珞还有别的办法核实吗？","司機寫低11:16。阿珞仲有冇其他辦法核實？");
 case 2:return f.brine?
  L("Wing signed the figures. All twenty blocks could have been ready by eleven. Ask him about the Coliseum.","荣叔签字确认，二十块冰十一点就能备齐。问问他红馆的事。","榮叔簽咗名，確認二十磚冰十一點就可以齊。問吓佢紅館嘅事。"):
  L("Eleven is possible, but Wing won’t sign your figures. What can he confirm?","十一点可能来得及，但荣叔不肯在你的计算表上签字。他能确认什么？","十一點可能趕得切，不過榮叔唔肯簽名。佢可以證實啲乜？");
 case 3:return f.tiles?
  L("You won a copy of the message. Listen for voices behind Paz.","你赢得了留言副本。听听帕斯身后还有谁在说话。","你贏咗份留言錄音。聽吓柏斯背後仲有邊個講緊嘢。"):
  L("Wing kept the recording. Ask him to repeat Paz’s message.","荣叔留下了录音。请他复述帕斯的留言。","榮叔留低咗段錄音。請佢講返柏斯留咗咩話。");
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
  L("Nisha can give the crew twelve more minutes. Whom should the committee hear?","妮莎能让工人多说十二分钟。该请谁作证？","妮莎可以畀班工友多十二分鐘發言。應該搵邊個做證？"):
  L("The crew still have only three minutes. Whose testimony matters most?","工人仍然只有三分钟。谁的证词最重要？","班工友仲係得三分鐘。邊個嘅證供最緊要？");
 case 8:return f.cable?
  L("You recorded the other Kit’s full reply. What does the theatre log confirm?","另一个阿杰的答复录全了。剧场日志能证实什么？","另一個阿傑嘅答覆錄齊晒。劇院本紀錄簿證實到啲乜？"):
  L("The call has gaps. Ask the other Kit to repeat the missing words for your notes.","通话录音有缺漏。请另一个阿杰再说一遍，把漏掉的话记下来。","通話錄音斷咗幾截。叫另一個阿傑講多次，記低漏咗嗰幾句。");
 case 9:return f.trap?
  L("Room 204 was connected at noon. What went on air?","204室中午接通了线路。究竟播出了什么？","204房中午駁通咗條線。究竟播咗啲乜出街？"):
  L("The map shows a link, but the station couldn’t confirm the time. Trace the line back to its source.","图上能看出两地连过线，站里却核实不了时间。顺着线路找源头。","睇幅圖知道駁過線，不過站頭核實唔到時間。跟住條線搵源頭。");
 case 10:return f.bell?
  L("The other Kit picked up. Ask him to confirm the sound test on air.","另一个阿杰接了电话。问他愿不愿意上节目证实试音的事。","另一個阿傑聽咗電話。問佢肯唔肯上節目證實試音件事。"):
  L("The private line stayed quiet. Use the wall phone to ask Yan who called first.","专线没接通。用墙上的电话问阿欣，那晚是谁先打的电话。","專線冇駁通。用牆上面部電話問阿欣，嗰晚邊個打先。");
 case 11:return f.melt?
  L("Eight blocks account for all 400 kg. Which bill should cover the second trip?","八块冰正好补足400公斤。第二趟运费该算在哪张账单上？","八磚冰啱啱補足400公斤。第二轉車錢應該入邊張單？"):
  L("The 400 kg total fits. The engineer needs to check how much went into each batch.","400公斤的总数对得上。每批用了多少，还得由工程师核对。","400公斤嘅總數啱。每批用咗幾多，仲要工程師對一對。");
 case 12:return f.splice?
  L("The clocks now agree. Compare the clicks across the three tapes at 12:20.","三台时钟已经对准。对比三盘录音里12:20的咔嗒声。","三個鐘對準咗。比對三餅帶喺12:20嗰幾聲嗒嗒。"):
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
 // The dinner settlement only comes through in its second scene.
 const known=s.mode==='closed'||s.mode==='ending'&&(s.end!==4||s.ep>=1);
 if(known&&paid)return L("At Monday’s hearing, 61 workers were owed HK$29,100 between them. All 63 have now been paid in full for Sunday.","星期一听证时，还有61人没拿足工资，合计差29,100港元。现在63人都已领齐星期天的工资。","星期一聆訊嗰陣，仲有61個人未收齊糧，合共差29,100港元。依家63個人都已經收齊星期日份糧。");
 const balance=checked?
  L("At Monday’s hearing, four of the six were short HK$1,740 between them. The other 57 were short HK$27,360. That left HK$29,100 for 61 workers.","星期一听证时，六人中有四人合计还差1,740港元，另57人还差27,360港元。共61人，差29,100港元。","星期一聆訊嗰陣，六個入面有四個夾埋仲差1,740港元，另外57個差27,360港元。合共61個人，差29,100港元。"):
  L("At Monday’s hearing, the clerk set six slips aside for a second check. The other 57 workers were owed HK$27,360.","星期一听证时，职员留下六张工资单复核。另57人当时还差27,360港元。","星期一聆訊嗰陣，職員留起六張糧單覆核。其餘57個工友嗰陣仲差27,360港元。");
 if(!known)return balance;
 return balance+(s.end===7&&s.mode==='closed'?L(" The tram fee was separate. Sunday’s claim remains open.","电车演出另计酬劳。星期天的欠薪仍未结清。","電車嗰場騷另外計錢。星期日份糧仲未找清。"):L(" Sunday’s claim remains open.","星期天的欠薪仍未结清。","星期日份糧仲未找清。"));
}
function caseSummary(s){
 const f=s.flags, c=s.c, p=s.p,mode=s.mode;
 const at=(n,j=0)=>c+1>n||c+1===n&&p>=j;
 const done=n=>n-1<c||(n-1===c&&p===8&&(!getPage(s)[2]?.choices||mode==='after'));
 const notes=[];
 let goal=L("Start with what you saw at the Coliseum yesterday. Then look for someone who stayed after the cancellation.","先回想昨天在红馆亲眼看见的事，再找个演出取消后还留在场内的人。","先諗返尋日喺紅館親眼見到啲乜，再搵個演出取消之後仲留喺場內嘅人。");
 if(at(1,1))notes.push([L("Two Hong Kongs","两个香港","兩個香港"),L("A pipe burst at our Coliseum on Sunday. Our Ada watched from the wings. The concert on TV came from the other Hong Kong, where the other Ada sang to a full hall.","星期天，我们这边的红馆爆了水管。我们的阿达在侧台看着。电视上的演唱会来自另一个香港，那边的阿达面对满场观众唱歌。","星期日，我哋呢邊嘅紅館爆水喉。呢邊個阿達喺台側睇住。電視播緊嘅係另一個香港嘅演唱會，嗰邊個阿達開騷，全場爆滿。")]);
 if(at(1,2))goal=L("Find someone who saw the crew after the flood. The water ruined their time sheets.","工时表泡坏了。找一个水管爆裂后见过工人们的人。","工時表浸壞晒。搵個浸水之後見過班工友嘅人。");
 if(at(1,3))goal=L("Ask Yan So why she attached 63 names to an ice bill. She ran the stage here and is your ex-wife.","问苏欣，为什么把63个人的名字附在冰的账单上。她是这里的舞台监督，也是你的前妻。","問蘇欣點解張冰單附咗63個名。佢係呢度嘅舞台監督，亦係你前妻。");
 if(at(1,4))notes.push([L("The link","两城之间的线","兩個香港之間條線"),L("The two cities can exchange calls, pictures and payments through a cable in the harbour tunnel. People and physical objects can’t cross. Each city has its own Kit Lau.","两座城靠海底隧道里的一条电缆通话、传图、转账。人和实物过不去。两个香港各有一个刘杰。","兩個香港靠海底隧道入面條電纜通電話、傳相、過數。人同實物就過唔到去。兩邊各有一個劉傑。")]);
 if(at(1,5))notes.push([L("The sound on TV","电视里的声音","電視入面把聲"),L("A cough and whistle on the broadcast sound just like the stagehand you met in the lift. A cough alone can’t identify him.","转播里的咳嗽声和尖细的吸气声，像极了你在电梯里遇见的那个舞台工人。光凭咳嗽声还认不准人。","轉播入面咳嗽同吸氣嗰吓尖聲，好似你喺𨋢入面撞到嗰個舞台工友。淨憑咳聲仲認唔實係佢。")]);
 if(at(1,6)){
   goal=L("Check the ice receipt. What can it tell you about the work people did after the flood?","核对冰的收据。光看收据，能知道大水过后大家干了什么活吗？","核對批冰張收據。淨係睇張單，知唔知浸水之後大家做過啲咩工夫？");
   notes.push([L("Who pays?","谁来付钱？","邊個畀錢？"),L("Your company covers emergency work here. The producer pays for the show. Monday at four is the committee’s deadline to ask the station to set disputed wages aside.","应急工作由你们公司赔付，演出用工由制作人付钱。理赔委员会须在星期一下午四点前请电视台预留有争议的工资。","應急嗰份由你哋公司賠，做騷嗰份由製作人畀。理賠委員會要喺星期一下晝四點前叫電視台留起有爭議嗰筆糧。")])
 }
 if(done(1)){
  goal=L("Check the loading record at Rook Ho’s dispatch office. Follow the ice to find the crew.","去何珞的调度室查装车记录。顺着这批冰的去向找工人。","去何珞嘅調度室查裝車紀錄。跟住批冰搵班工友。");
  notes.push([L("Gate C","C闸口","C閘口"),f.docket?L("The show was cancelled at 11:45. Yan accepted a tonne of ice at noon. The receipt doesn’t say what it was used for.","11:45演出取消。中午阿欣签收了一吨冰。收据没写冰的用途。","11:45個騷取消。中午阿欣簽收咗一噸冰。張收據冇寫啲冰用嚟做乜。"):L("The ice was ordered for a staircase on stage. After the 11:45 cancellation, Claude asked for a second record of the delivery.","这批冰原本用来搭舞台上的楼梯。11:45演出取消后到底送来了什么，方总当时要求另找记录核实。","批冰本來用嚟砌台上面條樓梯。11:45個騷取消咗之後究竟送咗啲乜嚟，方生嗰陣要求搵多份紀錄核實。")]);
 }

 if(at(2,5))goal=resultGoal(1,f);
 if(at(2,6))goal=L("Follow the driver’s second trip. Where did he take the rest of the ice?","追查司机的第二趟。剩下的冰送去了哪儿？","追查司機第二轉。剩低啲冰送咗去邊？");
 if(at(2,8))goal=L("Check whether Wing’s factory could have filled the whole order by the driver’s stated loading time of 11:16.","司机说11:16装车。查查荣叔的冰厂能不能在那之前备齐整批冰。","司機話11:16裝車。查吓榮叔間冰廠係咪趕得切喺嗰陣整齊成批冰。");
 if(done(2))notes.push([L("Two trips inside Gate C","C闸口内的两趟运送","C閘口入面嗰兩轉"),(f.relay?L("The loading machine confirms","装车机的记录证实，","裝車機嘅紀錄證實，"):L("The driver reported","据司机说，","司機話，"))+L(" a loading time of 11:16. He moved the blocks on Yan’s handcart, first up the ramp, then down towards the tunnel.","装车时间是11:16。司机用阿欣的手推车运冰，先上坡，再往下推向隧道。","裝車時間係11:16。司機用阿欣架手推車運冰，先上斜，再向隧道嗰邊落斜。")]);
 if(at(3,6))goal=resultGoal(2,f);
 if(at(3,7))goal=L("Identify the person who phoned Wing about the cooler and find out what he was recording.","查出谁为了冷风机打给荣叔，弄清他当时在录什么。","查出邊個為咗部冷風機打畀榮叔，搞清楚佢嗰陣錄緊乜。");
 if(done(3))notes.push([L("The factory","制冰厂","冰廠"),(f.brine?L("All twenty blocks could have been ready by eleven.","二十块冰有可能在十一点前全部冻好。","二十磚冰有可能喺十一點前全部結好。"):L("Wing wouldn’t certify the time for the last five blocks.","荣叔不肯签字确认最后五块冰的时间。","榮叔唔肯簽名確認最後五磚冰嘅時間。"))+L(" Wing took a call from someone using an ice cooler at our stadium. The fan was getting in the way of a recording.","有人在我们红馆用冷风机加冰降温，给荣叔打过电话。风扇的声音妨碍了录音。","有人喺我哋紅館用緊部加冰嘅冷風機，打過電話畀榮叔。把風扇嘈住佢錄音。")]);
 if(at(4))goal=L("Ask Paz Mercado why he called Wing from the Coliseum.","问帕斯·梅尔卡多，为什么从红馆打电话给荣叔。","問柏斯·麥卡度，點解喺紅館打電話畀榮叔。");
 if(at(4,2))goal=L("Get a copy of the message Paz left for Wing. The voices in the background might help identify the room.","拿到帕斯给荣叔那段留言的副本。背景里的人声也许能帮你认出房间。","拎返柏斯留畀榮叔嗰段錄音嘅副本。聽背景啲人聲，或者認得出係邊間房。");
 if(at(4,5))goal=L("Find sound engineer Paz Mercado in Kwun Tong. Why did he want seven seconds of quiet?","去观塘找录音师帕斯·梅尔卡多。他为什么需要七秒钟的安静？","去觀塘搵錄音師柏斯·麥卡度。佢點解要靜七秒？");
 if(done(4))notes.push([L("The message","电话留言","電話留言"),(f.tiles?L("You have a copy of Paz’s message and recognise Yan counting down.","你拿到了帕斯的留言副本，认出倒数的人是阿欣。","你攞到柏斯嘅留言副本，認得倒數嗰個係阿欣。"):L("You have Wing’s account of the call. He kept the original.","荣叔向你转述了通话内容。原录音还在他手里。","榮叔講返個電話嘅內容畀你聽。原本段錄音仲喺佢手。"))+L(" He told Paz to leave the fan on.","荣叔当时叮嘱帕斯别关风扇。","榮叔嗰陣叫柏斯唔好熄風扇。")]);
 if(at(5,2))goal=L("Meet Paz in Unit 7C. Ask what he was recording at the Coliseum.","去7C室找帕斯，问他在红馆录什么。","去7C室搵柏斯，問佢喺紅館錄乜。");
 if(at(5,4))goal=L("Compare the dressing room sound with the concert on TV.","对比化妆间的录音和电视上播出的演唱会。","對比化妝間段錄音同電視播出街嘅演唱會。");
 if(at(5,6))goal=L("Ask Paz for a copy you can play to Yan.","向帕斯要一份可以放给阿欣听的录音。","問柏斯攞份可以播畀阿欣聽嘅錄音。");
 if(at(5,7))goal=L("Get a copy of the broadcast to Yan by eleven. Ask her who gave the order to record in the dressing room.","十一点前把转播录音送到阿欣手里。问她谁下令在化妆间录音。","十一點前將轉播錄音交畀阿欣。問佢邊個落指令喺化妝間錄音。");
 if(done(5))notes.push([L("The rattle on TV","转播里的啪嗒声","轉播入面嘅啪嗒聲"),L("The rattle of the local fan seems to be on the broadcast. At 12:20 it disappears for seven seconds. You hear clapping before the front row on TV moves.","转播里似乎能听见这边风扇的啪嗒声。12:20，这声音消失了七秒。画面里第一排的人还没动，掌声就响了。","轉播好似收到呢邊把風扇嘅啪嗒聲。12:20，嗰把聲唔見咗七秒。畫面入面第一行啲人都未郁，掌聲已經響起。")]);
 if(at(6,5))goal=f.route?L("Meet Yan at the listening booth. The disc is on its way.","去试听间见阿欣。光盘已经在路上了。","去試聽室見阿欣。隻碟已經送緊過去。"):L("Describe the two clicks to Yan. She couldn’t hear them on the phone copy.","阿欣在手机录音里听不见那两声咔嗒。见面时把声音描述给她听。","阿欣喺手機段錄音聽唔到嗰兩聲嗒嗒。見到佢就講畀佢聽似咩聲。");
 if(done(6))goal=L("Ask Yan why she accepted the ice and get permission to use her account at the hearing.","问阿欣为什么收下那批冰，征得她同意在听证会上引用她的证词。","問阿欣點解收嗰批冰，再問佢可唔可以喺聆訊引用佢份口供。");
 if(done(6))notes.push([L("Crossing the harbour","过海","過海"),f.route?L("You got the sealed disc to Central in time for Yan to hear the original.","封好的光盘按时送到中环。阿欣赶上听了原音质的录音。","封好咗嘅光碟準時送到中環。阿欣趕得切聽原本音質嗰份錄音。"):L("The transfer didn’t work out. Yan heard only the phone copy, which lost the quieter sounds.","光盘没赶上转运。阿欣当时只听了手机里的版本，有些细微的声音已经没了。","隻碟轉運唔切。阿欣嗰陣淨係聽到手機嗰段，有啲細聲嘅地方已經聽唔到。")]);
 if(at(7,2))notes.push([L("The dressing room","化妆间","化妝間"),L("The flood trapped 63 people backstage. Yan used ice to cool the room where they waited. That explained the emergency expense.","大水把63个人困在后台。阿欣用冰给他们等候的房间降温。这就解释了那笔应急支出。","浸水困住咗63個人喺後台。阿欣用冰幫佢哋等候嗰間房降溫。嗰筆應急開支就係咁嚟嘅。")]);
 if(at(7,2))goal=L("Ask Yan if you can use her account at the hearing. How can the crew claim pay privately?","问阿欣能否在听证会上引用她的证词。工人怎样才能不公开姓名就领到工资？","問吓阿欣聆訊嗰陣可唔可以用佢份口供。班工友點先可以唔公開個名都有糧收？");
 if(at(7,4))notes.push([L("Kit and Yan","阿杰和阿欣","阿傑同阿欣"),at(11,6)?L("Yan called the other Kit after Kit missed her show. She’d tried to reach her husband first.","阿杰错过了阿欣的演出。她先试着联系丈夫，后来才打给另一个阿杰。","阿傑錯過咗阿欣個騷。佢先搵過自己老公，之後先打畀另一個阿傑。"):L("Years ago you missed Yan’s show. She spent that evening talking to the other Kit. You still don’t know who called first.","多年前你错过了阿欣的演出。那晚她和另一个阿杰聊了很久。你还不知道是谁先拨的电话。","好多年前你錯過咗阿欣個騷。嗰晚佢同另一個阿傑傾咗好耐。你仲未知邊個打畀邊個。")]);
 if(at(7,6))goal=L("Find out what the other theatre put in its call log.","查查另一边剧场的通话日志记了什么。","查吓嗰邊劇院本通話紀錄簿寫咗啲乜。");
 if(at(7,7))goal=L("Find Nisha Vora in Central. See if her investment fund can give the crew more time to speak.","去中环找妮莎·沃拉。看她的投资基金能不能为工人争取更多发言时间。","去中環搵妮莎·禾拉。睇吓佢隻基金可唔可以幫工友爭取多啲時間發言。");
 if(done(7))notes.push([L("Yan’s account","阿欣的证词","阿欣嘅口供"),f.deal?L("Yan has signed a statement. You agreed to check with the workers before sharing anything private.","阿欣签了证词。你答应，涉及隐私的内容要先问过工人才能给别人看。","阿欣簽咗份口供。你應承咗，涉及私隱嘅嘢要問過班工友先可以畀人睇。"):L("Yan spoke to you but didn’t sign a statement. Her account alone couldn’t prove the claim.","阿欣说了情况，但没在证词上签字。仅凭口述不足以证明索赔成立。","阿欣講咗畀你聽，不過冇簽口供。淨靠口供唔夠證明索償成立。")]);
 if(at(8,3))goal=L("Can Nisha claim the investors’ twelve minutes for the crew?","妮莎能为工人争取到投资人的十二分钟吗？","妮莎可唔可以幫工友爭取到投資人嗰十二分鐘？");
 if(at(8,5))goal=L("Look through the accounts with Nisha. Which crew did the producer pay?","和妮莎一起查账。制作人付钱给了哪班人？","同妮莎一齊查數。製作人畀咗錢邊班人？");
 if(at(8,6))goal=L("Check what the producer counted as savings after the cancellation.","查查演出取消后，制作人把哪些款项算成了节省的开支。","查吓個騷取消之後，製作人當自己慳咗邊幾筆錢。");
 if(at(8,7))notes.push([L("The two accounts","两本账","兩本數簿"),L("The contract sets the final payment for four on Monday. Understudy, your company’s AI, counted 63 cancelled shifts as money saved. The accounts showed no new shifts.","合同约定电视台星期一下午四点付尾款。你们公司的人工智能系统“替角”把63个取消的班次算成了节省的开支。账上没有人重新开工。","合約寫明電視台星期一下晝四點畀尾數。你哋公司套人工智能系統「替角」將取消咗嗰63更當慳咗錢。睇本數簿，冇人再開過工。")]);
 if(done(8))goal=L("Call the other Kit from the Peak. Ask if our Coliseum sent sound to his theatre on Sunday.","在山顶打给另一个阿杰。问他星期天我们红馆有没有把声音传到那边的剧场。","喺山頂打畀另一個阿傑，問吓星期日我哋紅館有冇傳聲去佢嗰邊嘅劇院。");
 if(done(8))notes.push([L("The hearing","听证会","聆訊"),f.market?L("Nisha won the crew twelve extra minutes. Their slot was fifteen minutes long.","妮莎为工人多争取了十二分钟。发言时间延长到十五分钟。","妮莎幫班工友爭取到多十二分鐘。佢哋有咗十五分鐘發言時間。"):L("The committee gave the crew three minutes to speak and accepted written evidence too.","委员会给了工人三分钟发言时间，也接受书面陈述。","委員會畀咗班工友三分鐘發言，亦收書面陳述。")]);
 if(at(9,2))notes.push([L("Your part in this","你在这件事里的责任","你喺呢件事上嘅責任"),L("You wrote the rule that lets one performance meet the TV contract for both cities. Claude took on the task of checking your work.","一场演出就能履行两座城的电视转播合同，这条规定是你写的。方总负责复核你的工作。","做一場騷就可以履行兩邊嘅電視轉播合約，呢條規矩係你寫嘅。方生負責覆核你做過嘅嘢。")]);
 if(at(9,6))goal=L("Keep the line open long enough to record the other Kit’s reply.","保持线路畅通，录下另一个阿杰的答复。","保持條線暢通，錄低另一個阿傑嘅答覆。");
 if(at(9,7))goal=L("Visit the switch room to trace the sound connection to the room it came from.","去交换机房，查出音频线是从哪间房接出来的。","去交換機房，查條聲音線由邊間房駁出嚟。");
 if(done(9))notes.push([L("The noon test","中午的线路测试","中午試線"),L("The other Kit confirmed a line from our stadium was tested at noon. ","另一个阿杰证实，中午测试过一条从我们红馆接出的线。","另一個阿傑證實，中午試過一條由我哋紅館駁出去嘅線。")+(f.cable?L("You have his recorded reply.","他的答复已完整录下。","佢嘅答覆完整錄低晒。"):L("Your recording has gaps.","录音有几处中断。","段錄音斷咗幾截。"))]);
 if(at(10,3))goal=L("Find where the concert and local sound lines meet. Keep the payroll private.","找出转播和本地两条音频线的交会处。避开保密的工资线路。","搵出轉播同本地兩條聲音線喺邊度交匯。避開保密嘅出糧線。");
 if(at(10,5))goal=L("Find out who was in Room 204 when the line opened.","查查接通线路时谁在204室。","查吓駁通條線嗰陣有邊個喺204房。");
 if(at(10,6))goal=L("Ask our Ada which room she heard first. She could listen to both theatres at once.","我们这边的阿达能同时听见两边剧场的声音。问她先听到的是哪间房。","我哋呢邊個阿達可以同時聽到兩邊劇院嘅聲。問佢先聽到邊間房。");
 if(done(10))notes.push([L("Room 204","204号化妆间","204號化妝間"),L("This was the dressing room where the crew waited. ","工人们当时就在这间化妆间等候。","班工友嗰陣就喺呢間化妝間等。")+(f.trap?L("You verified a connection at noon.","你核实了线路在中午接通过。","你查實咗條線中午駁通過。"):L("You found a link but couldn’t verify its time.","你查到线路接通过，但没能核实时间。","你查到條線駁通過，但係核實唔到時間。"))+L(" A connection by itself can’t tell you what went on air.","光凭线路接通过，还不能确定播出了什么。","淨係知條線駁通過，仲未知道播咗啲乜出街。")]);
 if(at(11,3)){goal=L("Find out how that clap reached the other Hong Kong.","查清那一声拍手是怎么传到另一个香港的。","查清楚嗰一下拍手聲點樣傳去另一個香港。");notes.push([L("Ada’s account","阿达的证词","阿達嘅口供"),L("Our Ada heard a clap from Room 204 first. A moment later she heard the same clap on the broadcast.","我们这边的阿达先听到204号化妆间里有人拍了一下手。片刻之后，转播里又传来同一声拍手。","我哋呢邊個阿達先聽到204號化妝間有人拍咗一下手。隔咗一陣，轉播又聽到同一下拍手聲。")])}
 if(at(11,4))goal=L("Find out who made the call the night you missed Yan’s show.","查清你错过阿欣演出的那晚，是谁先打的电话。","搞清楚你錯過阿欣個騷嗰晚，究竟邊個打畀邊個。");
 if(at(11,5))goal=L("Ask Yan who paid for the call that night.","问阿欣那晚是谁付的电话费。","問阿欣嗰晚邊個畀電話錢。");
 if(at(11,6))goal=L("Decide how much to tell Yan. You still need the crew’s permission to hear the private recording.","决定跟阿欣说多少。要听私人录音，仍得先征得工人同意。","諗清楚同阿欣講幾多。要聽私人錄音，仲要等班工友點頭。");
 if(at(11,6)&&mode==='after'&&c===10&&p===6)goal=L("Ask Ada why she pauses for seven seconds.","问阿达为什么停顿七秒。","問阿達點解要停七秒。");
 if(at(11,7))goal=L("Check which sounds left our Coliseum during the pause in Ada’s song.","查明阿达唱到停顿时，有哪些声音从我们红馆传了出去。","查吓阿達唱到停一停嗰陣，有啲咩聲由我哋紅館傳咗出去。");
 if(done(11))goal=L("Meet Rook under the Coliseum. Check the receipt for the driver’s second trip.","去红馆底下见阿珞，核对司机第二趟的收据。","去紅館下面見阿珞，核對司機第二轉張收據。");
 if(at(12,4))goal=L("Match the builder’s missing water to the ice he used to make concrete.","算算施工队拌混凝土时少用的水，能不能用加进去的冰补足。","計吓師傅撈石屎用少咗啲水，同加落去啲冰啱唔啱數。");
 if(at(12,6))goal=resultGoal(11,f);
 if(at(12,7))goal=L("Decide who should pay for the driver’s second trip.","决定司机第二趟的运费该谁付。","決定司機第二轉嘅運費應該邊個畀。");
 if(done(12)){notes.push([L("Twenty blocks","二十块冰","二十磚冰"),L("Twelve blocks cooled Room 204. The other eight went into concrete to repair the base of the pipe. ","十二块冰给204号化妆间降温。另八块用来拌混凝土，修补水管底座。","十二磚冰用嚟幫204號化妝間降溫。其餘八磚就用嚟撈石屎，補水喉底座。")+(f.melt?L("The three batches match.","三批用量都对得上。","三批嘅用量都對得上。"):L("The builder’s receipt gave the total. You asked an engineer to check each batch.","施工队的收据上有总数。你请工程师逐批复核。","師傅張收據有總數。你叫咗工程師逐批覆核。"))]);goal=L("Ask Paz to help you prove whether a sound from Room 204 went out on TV.","请帕斯帮你核实，204号化妆间里的声音有没有上电视。","搵柏斯幫手查實，204號化妝間啲聲有冇喺電視播出街。")}
 if(at(13,3))notes.push([L("Seven seconds","七秒钟","七秒鐘"),L("The fan kept running. Paz briefly switched to a microphone behind a screen that blocked the rattle.","风扇一直开着。帕斯短暂切到了屏风后的话筒，屏风挡住了啪嗒声。","把風扇一直開住。柏斯轉咗一陣用屏風後面支咪，幅屏風隔住咗啲啪嗒聲。")]);
 if(at(13,6)){
  notes.push([L("The kettle","水壶","水煲"),f.splice?
   L("The kettle Yan mentioned clicked twice in Room 204. Both clicks came through on TV a moment later. The delay matched what Ada heard when a man clapped.","阿欣说的水壶响了两声，先在204号化妆间，接着在电视里。中间的间隔和阿达听到拍手声时一样。","阿欣講嗰個水煲喺204房響咗兩聲，隔一陣電視又聽到。阿達聽到人拍手嗰陣，都係差咁少少。"):
   L("The two clicks were on the room tape and on TV. Paz couldn’t tell which came first.","房间录音和电视里都有两声咔嗒。帕斯分不出哪边在先。","房入面段錄音同電視都有兩聲嗒嗒。柏斯分唔出邊邊先響。")]);
  notes.push([L("A new job","一份新活","一份新工"),L("The audience microphones in the other theatre failed. At 12:17 the producer hired the 63 people in Room 204 as a live audience for HK$480 each.","另一边剧场观众席的话筒坏了。12:17，制作人以每人480港元雇了204号化妆间里的63个人当现场观众。","嗰邊劇院觀眾席啲咪壞咗。12:17，製作人出每人480港元，請204號化妝間嗰63個人做現場觀眾。")]);
  goal=L("Find out how the producer used the crew’s applause.","查明制作人是怎么用工人们的掌声的。","查清楚製作人點用班工友嘅掌聲。");
 }
 if(at(13,7)){notes.push([L("The first clap","第一声拍手","第一吓拍手聲"),L("During the first song, one man clapped. The others joined in. The director added the arena echo for TV.","第一首歌里，一个人先拍手，其他人跟着拍。导播给电视里的掌声加上了场馆的回声。","唱第一首歌嗰陣，有個人拍咗一下手，其他人跟住拍。導播幫電視入面啲掌聲加咗場館嘅回音。")]);goal=L("Find out what the crew will let you share.","问清工人允许你分享哪些内容。","問清楚班工友肯畀你公開啲乜。")}
 if(at(13,8))goal=L("Preserve the evidence of the paid job without exposing a private conversation.","保留受雇工作的证据，同时保护那段私人谈话。","留低受聘開工嘅證據，同時保住嗰段私人對話唔外洩。");
 if(done(13))goal=f.clipSeal?L("Take the edited copy to the hearing. The crew hold the original.","带剪辑过的副本去听证会。原带由工人保管。","拎剪好嘅副本去聆訊。原帶由班工友保管。"):L("Keep your key. You and the representative can check the roll call together. The private minute stays off limits to anyone else.","保管好你的钥匙。你和工人代表可以一起核对点名录音。其他人无权听那一分钟的私人谈话。","收好你條鎖匙。你可以同工友代表一齊核對點名錄音。其他人唔可以聽嗰一分鐘私人對話。");
 if(at(14))goal=L("Check the director’s isolated camera feed. What could the other Ada see while the crew were clapping?","查看导播专线录像。工人们拍手时，另一边的阿达能看见什么？","睇導播專線錄影。班工友拍手嗰陣，嗰邊個阿達睇到啲乜？");
 if(at(14,6)){notes.push([L("A question of consent","谁同意了拍摄？","邊個同意拍片？"),L("Yan sent a video of the crew to the other Ada and the director. The crew had agreed to share sound only. ","阿欣把拍到工人们的画面传给了另一边的阿达和导播。工人只同意传声音。","阿欣將影到班工友嘅畫面傳咗畀嗰邊個阿達同導播。班工友淨係應承傳聲。")+(f.feed?L("You saved the video evidence.","你保存了录像证据。","你保留咗錄影證據。"):L("You have Yan’s account but the video evidence has gaps.","你有阿欣的证词，录像证据却缺了几帧。","你有阿欣份口供，不過段錄影證據缺咗幾格。"))]);goal=L("Decide how to report the camera while protecting the people who were filmed.","决定怎么报告摄像机的事，才能保护被拍到的人。","諗清楚點匯報拍攝件事，先可以保障畀人影到嗰班人。")}
 if(c===13&&p===7&&mode==='after')goal=L("Take the report to the hearing. Why do the payslips say zero?","带报告去听证会。工资单上的金额为什么是零？","拎份報告去聆訊。點解糧單銀碼係零？");
 if(done(14))goal=L("Explain the unpaid job to Claude. Check the pay records and decide how to pursue the debt.","向方总说明那份没发工资的活。核对工资记录，决定怎么追讨。","同方生講清楚嗰份做咗冇糧出嘅工。對清楚出糧紀錄，決定點追數。");
 if(at(15,4)){notes.push([L("The payroll error","工资系统出了错","出糧系統出錯"),L("The two slips both said Shift 7041. Understudy had reused the cancelled shift numbers for the new job. Payroll treated both jobs as cancelled. That was why the new fees disappeared.","两张单子都写着“班次7041”。“替角”派新活时沿用了已取消的班次编号，工资系统把两份活都当成取消了。第二份工钱就这样从账上消失了。","兩張單都寫住「更次7041」。「替角」派新工用返取消咗嘅更次編號，出糧系統當兩份工都取消咗。第二份糧就係咁喺本數簿消失咗。")]);goal=L("Check the pay records with Claude.","和方总核对工资记录。","同方生核對出糧紀錄。")}
 if(at(15,5))goal=L("Check six payslips. Start at HK$480 each. Subtract only advances that worker received for live sound here.","核对六张工资单。每人从480港元算起，只扣本人为这边现场鼓掌这份工作领过的预付款。","核對六張糧單。每人由480港元起計，淨係扣返本人喺呢邊為咗拍手預支咗嘅錢。");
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
function liveReason(s){
 const f=s.flags,r=record(f,s.build),[desk,ear]=s.build;
 if(!f.feed)return L("You missed frames of the director’s video. Without a complete record of who saw the crew, the station refused another live link.","你漏存了导播录像里的几帧画面。谁看见过工人，记录不全，电视台拒绝再次直播连线。","導播段錄影有幾格你冇儲低。邊個見過班工友，紀錄唔齊，電視台唔肯再做直播連線。");
 if(!f.cable&&ear<2)return L("The station needed both theatres to confirm the test. The other Kit’s recorded answer broke up. A second recorder could have let a witness check his words.","电视台要两边剧场都确认试音结果。另一个阿杰的答复录得断断续续。多一台录音机，就能请证人核实他的话。","電視台要兩邊劇院都確認試音結果。另一個阿傑嘅答覆錄得斷斷續續。多部錄音機，就可以搵證人核實佢講過啲乜。");
 if(!f.coSign)return L("You and Yan filed separately. The station wanted both signatures on the camera report before it would risk a live link.","你和阿欣分开交了报告。电视台要你们在同一份摄像机使用报告上签字，才肯再冒险直播连线。","你同阿欣分開交報告。電視台要你哋簽同一份攝錄機使用報告，先肯冒險再做直播連線。");
 if(!r.sound)return L("The station couldn’t independently verify the recording. A second recorder at the pier could have helped.","电视台没法独立核实录音。码头要是有第二台录音机，就能复核。","電視台冇法獨立核實段錄音。碼頭有第二部錄音機就可以覆核。");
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
 if(changes[2]&&s.end===7&&!f.engineerCredit&&!f.unit)return '';
 if(changes[2])return s.end===7?L("The repair shop fitted the microphone on the tram.","维修铺帮忙在电车上装了麦克风。","維修舖幫手喺電車上面裝咗支咪。"):L("The repair shop verified how the ice reached the stadium.","维修铺核实了冰是怎么送到红馆的。","維修舖查實咗批冰點樣送到紅館。");

 if(b[1]===3)return L("The crew kept the listening room. Its extra recordings didn’t change this decision.","工人们留下了听音室。多录下来的内容没改变这次决定。","班工友保留咗試聽室。多錄嗰啲內容冇改變今次決定。");
 if(b[0]===3&&method!==0&&f.selfReport)return L("The third clerk kept the older files ready for a public hearing.","第三名职员备好了旧档案，留待公开听证时用。","第三個職員備好晒啲舊檔案，留返公開聆訊嗰陣用。");
 if(b[2]===3)return L("The crew kept the repair shop for work between tours.","工人们留下了维修铺，在巡演间隙接活。","班工友保留咗維修舖，趁巡唱空檔接吓生意。");
 return '';
}
function endingWhy(s){
 const r=record(s.flags,s.build),f=s.flags,[desk]=s.build;
 const missing=[[r.paper,L("checked pay records","核对过的工资记录","核對過嘅出糧紀錄")],[r.sound,L("verified sound","核实过的录音","核實過嘅錄音")],[r.consent||r.witness,L("a witness to the job","能证明工人受雇的证人","證實班工友受聘嘅證人")]].filter(([ok])=>!ok).map(([_,name])=>name);
 let account='';
 switch(s.end){
 case 0:account=L("You kept the loading record, the call and five frames, verified the pay and delivery, and signed with Yan. ","你保留了装车记录、通话录音和五帧画面，核实了工资和送货情况，也和阿欣一起签了报告。","你留低咗裝車紀錄、通話錄音同五格畫面，核實咗糧數同送貨情況，亦同阿欣一齊簽咗份報告。")+(f.market?L("Nisha’s extra twelve minutes gave the committee time for your request.","妮莎多争取的十二分钟，让理赔委员会有时间处理你的申请。","妮莎爭取到多十二分鐘，理賠委員會先有時間處理你份申請。"):f.signRisk?L("Signing the forecast let you file the request even with a short hearing.","有你亲自签署的预测书，听证会时间再短也能递交申请。","你自己簽咗份預測，聆訊時間短都交到申請。"):L("The wage desk filed the request for you.","工资核对处替你递交了申请。","核薪處幫你交咗申請。"))+'';break;
 case 1:account=L("The committee accepted the recording and pay records for Sunday.","委员会采纳了星期天的录音和工资记录。","委員會接納咗星期日嘅錄音同出糧紀錄。");break;
 case 2:account=L("The group claim lacked ","集体索赔缺少","集體索償欠咗")+gapList(missing)+L(". The producer now deals with each worker separately.","。制作人现在要和每位工人分别处理。","。依家製作人要同工友逐個傾。");break;
 case 3:account=L("The producer could check the paid minutes without hearing the private conversation. The crew had a way to collect privately and the clerk had the figures. By closing time everyone was square.","制作人能单独核对计酬时段的录音，听不到私人谈话。工人们能保密领薪，职员手上也有核对过的数目。下班前，账全结清了。","製作人可以淨係核對計糧時段嘅錄音，聽唔到私人對話。班工友可以保密出糧，職員手上又有齊條數。收工前，條數找清晒。");break;
 case 4:case 5:{
  let why=!r.paper?L("The payroll needed a second check.","当时工资记录还需要复核。","嗰陣出糧紀錄仲要再對。"):!r.consent?L("There was no independent check of the names on the order.","没人独立核对过聘用单上的姓名。","冇人獨立對過聘用單上面啲名。"):!f.clipSeal?L("Both keys were needed to hear the tape. The producer wanted a copy of just the paid minutes and you couldn’t give him one.","听原带要凑齐两把钥匙。制作人想单独拿一份计酬时段的录音，你没法给他。","要齊兩條鎖匙先聽到餅帶。製作人想要份淨係錄咗計糧時段嘅副本，你畀唔到佢。"):!(f.crewTrust||desk>=2)?L("You chose to pay each worker separately. There weren’t enough clerks to check 63 payslips before four.","你选择逐人发薪。人手不足，四点前来不及核完63张工资单。","你揀咗逐個出糧。人手唔夠，趕唔切四點前對晒63張糧單。"):L("The hearing ran out of time.","听证会时间用完了。","聆訊夠鐘喇。");
  account=why+(s.end===4?L(" The dinner broke the deadlock. The full balance took six weeks.","一顿晚饭打破了僵局。六个星期后，余款全部结清。","一餐飯打破咗僵局。過咗六個禮拜，尾數先找清。"):L(" Negotiations failed. The staff loan helped with rent but left Sunday’s debt unpaid.","协商破裂。员工借款帮工人们交了房租，星期天的工资仍然没着落。","傾唔掂。職員借出嚟筆錢幫班工友交到租，星期日份糧仲未有着落。"));break
 }
 case 6:account=liveReason(s)+L(" The crew insisted on payment for Sunday before rehearsing for the second fee.","工人们坚持先结清星期天的工资，才肯排练下一场另计酬劳的演出。","班工友堅持要收齊星期日份糧，先肯為下一場另外收錢嘅演出綵排。");break;
 case 7:account=liveReason(s)+' '+(f.engineerCredit?L("You gave Paz an engineering credit. That helped him pitch the tram show.","你为帕斯署了录音师的名。这帮他争取到了电车演出的机会。","你畀柏斯以錄音師身份署名，幫佢爭取到喺電車做騷嘅機會。"):f.unit?L("At 7C you saw both reels before Paz put them away. You could vouch for his work without naming him in the original file.","在7C室，帕斯收起两盘录音带前，你都看见了。即使最初的案卷上没有他的名字，你也能证明是他做的录音。","喺7C室，柏斯收埋嗰兩卷帶之前，你兩卷都見過。就算原本份檔案冇佢個名，你都可以證明係佢錄嘅。"):L("Paz could still record the tram show with the equipment you installed at the pier.","有你在码头添置的设备，帕斯还是能录下电车上的演出。","有你喺碼頭添置嘅器材，柏斯仲可以錄低電車嗰場騷。"))+L(" It earned a new fee. Sunday’s claim is still open.","这场演出另有一份酬劳。星期天的索赔仍未结案。","呢場騷另外有錢收。星期日單索償仲未結案。");break;
 case 8:account=liveReason(s)+L(" The producer paid the archive for the repeat. The crew still have to recover Sunday’s wages.","制作人把重播费付给了资料库。星期天的工资，工人们还得继续追讨。","製作人將重播費畀咗資料庫。星期日份糧，班工友仲要繼續追。");break;
 }
 // Keep the camera inquiry with the consequences so it never interrupts a scene.
 const inquiry=s.end===0?'':f.coSign?
  L("You signed the camera report with Yan. At the inquiry you sat beside her. She lost one show and you lost your next assignment.","你和阿欣在摄像报告上联署。调查会上，你就坐在她身边。她丢了一场演出，你丢了下一个案子。","你同阿欣一齊簽咗份攝錄報告。開調查會嗰日，你坐喺佢隔籬。佢冇咗一場騷，你就冇咗下一單案。"):
  L("You filed separate reports. Yan faced the camera inquiry alone. She kept her job but lost the next tour.","你们各自交了报告。阿欣独自面对摄像机一事的调查。她保住了工作，却丢了下一轮巡演。","你哋各自交咗份報告。阿欣要自己一個交代攝錄機件事。份工保得住，不過下次巡唱冇佢份。");
 return [!f.audit&&r.paper?L("The wage desk verified the six disputed slips.","工资核对处核实了六张有争议的工资单。","核薪處對清楚六張有爭議嘅糧單。"):'',account,roomEffect(s),reviewReason(s)].filter(Boolean).join(L(' ', '', ''))+(inquiry?L(' ','','')+inquiry:'')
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
 const video=!f.feed&&L("all five frames from the director’s isolated camera feed (Chapter 14)","导播专线录像的完整五帧画面（第14章）","導播專線錄影齊五格畫面（第14章）");
 if(i===0){
  const sunday=[pay,timing,source,booking&&!r.witness&&L("a verified booking or a witness to the job","核实过的聘用单或能证明受雇的证人","查實咗嘅聘用單或者證明受聘嘅證人")].filter(Boolean);
  const review=[
   !f.selfReport&&L("a request to reopen earlier shows (Chapter 15)","复查申请（第15章）","覆查申請（第15章）"),
   joint,
   !f.relay&&(!r.delivery&&(f.docket||f.brine||s.build[2])?
    L("the original loading replay to verify the delivery (Chapter 2)","用于核实送货情况的装车回放原件（第2章）","核實送貨用嘅原裝車片段（第2章）"):
    L("the original loading replay (Chapter 2)","原始装车回放（第2章）","原本段裝車重播（第2章）")),
   !f.cable&&call,video,
   !r.delivery&&!f.docket&&!f.brine&&!s.build[2]&&L("a delivery check against the receipt or the factory figures (Chapter 1 or 3)","依据收据或冰厂数据核实送货情况（第1或3章）","用收據或者冰廠啲數核實送貨情況（第1或3章）"),
   booking,
   !f.market&&!f.signRisk&&desk<3&&L("extra hearing time, your signed forecast or a third clerk","额外发言时间、你签名的预测书或第三名职员","額外發言時間、你簽名嘅預測書或者第三個職員")
  ].filter(Boolean);
  return {sunday,review};
 }
 if(i===1)return [pay,booking,
  !f.clipSeal&&L("a copy of the paid minutes for the producer (Chapter 13)","供制作人核对的计酬时段录音副本（第13章）","畀製作人核對計糧時段嘅錄音副本（第13章）"),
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
 if(s.ep!==3)return text;
 if(s.end===4||s.end===6){
   const bridge=f.ownFault?L("Yan waits outside for you after work.","下班后，阿欣在外面等你。","收工之後，阿欣喺出面等你。"): L("After work you wait outside the theatre for her. When she sees you, she slows her step so you can catch up.","下班后，你在剧场外等她。她看见你，放慢脚步，让你赶上来。","收工之後，你喺劇院出面等佢。佢見到你，放慢腳步，等你追上嚟。");
   return s.end===6?L("The two of you slip into the wings to watch the last minute together.|","你们俩悄悄溜到侧台，一起看完最后一分钟。|","你哋兩個靜靜雞行入台側，一齊睇埋最後一分鐘。|")+text:bridge+'|'+text
 }
 return text;
}
