'use strict';
// Each cue refers to a cut of the English performance and three subtitle texts.
const Dialogue=(()=>{
 const cues={"9":[0,0,0.25,2.73,"I've got until four to sort this out.","我得在四点前把这事弄清楚。","我最遲四點要查清楚。"],
"10":[0,0,3.33,2.23,"She was standing right beside me.","她当时就站在我身边。","佢嗰陣就企喺我隔籬。"],
"12":[1,0,5.91,2.58,"No, I've got the bill here.","不是，账单就在我手上。","唔係，張單喺我手度。"],
"13":[0,0,8.84,2.62,"I could call the other Kit Lau.","我可以给另一个刘杰打电话。","我可以打畀另一個劉傑。"],
"14":[1,0,11.81,2.99,"We cut the sound. So explain this.","我们把声音都切断了。那你说，这是怎么回事？","我哋閂晒啲聲。咁呢段點解釋？"],
"15":[6,0,15.15,2.77,"After four, they'll have to chase him.","过了四点，工人就得自己找他讨钱了。","過咗四點，班工友就要自己搵佢追數喇。"],
"16":[1,0,18.27,2.15,"My lot were still upstairs.","我的人当时还在楼上。","我班人嗰陣仲喺樓上。"],
"17":[1,0,20.77,2.93,"Ask Rook Ho. She sent the lorry.","找何珞问问，送冰车是她派的。","問何珞吖，架車係佢派嘅。"],
"19":[2,0,24.05,2.97,"Sunday. Coliseum, Gate C. One tonne.","星期日。红馆C闸口。一吨。","星期日，紅館C閘，一噸。"],
"20":[2,0,27.37,3.19,"One lorry. One delivery. Two trips.","一辆车，送一次货，算了两趟。","一架車，送一次貨，收兩轉錢。"],
"21":[2,0,30.91,2.46,"We send the blocks out whole.","我们的冰都是整块运出去的。","我哋啲冰成磚送出去㗎。"],
"22":[2,0,33.72,3.16,"Three seconds. That's how fast it goes.","就三秒。冰块滑下去就这么快。","得三秒，磚冰跣落去就係咁快。"],
"23":[2,0,37.23,2.38,"Twenty blocks, fifty kilos each.","二十块，每块五十公斤。","二十磚，每磚五十公斤。"],
"24":[2,0,39.96,2.21,"That second run costs extra.","第二趟得另算。","第二轉要另計。"],
"25":[0,0,42.52,2.38,"I'd know that red wheel anywhere.","那个红轮子，我在哪儿都认得。","嗰個紅轆，去到邊我都認得。"],
"26":[6,0,45.25,2.75,"I've borrowed three shops at the pier.","我在码头借了三间铺子。","我喺碼頭借咗三間舖。"],
"28":[0,0,48.35,2.33,"Five at a time. Four rows.","一次吊五个模子，一共四排。","一次吊五個模，一共四排。"],
"29":[4,0,51.03,2.84,"Salt water outside. Fresh on the inside.","外头是盐水，里头是淡水。","出面係鹽水，入面係淡水。"],
"30":[4,0,54.22,2.82,"Did she tell you when we started?","她说没说我们几点开工？","咁佢有冇講我哋幾點開工？"],
"31":[4,0,57.39,2.24,"That tells me it froze through.","看见这个，我就知道冻透了。","見到呢樣嘢，就知成磚結晒冰。"],
"32":[0,0,59.98,2.05,"Row C lost an hour.","C排耽搁了一个小时。","C排慢咗一個鐘。"],
"33":[4,0,62.38,2.32,"Watch how they come out together.","你看，几块冰一起就出来了。","你睇吓，幾磚冰一齊甩晒出嚟。"],
"34":[4,0,65.05,2.78,"He wanted the fan off. In August!","他居然想关风扇。大热天的，八月啊！","佢話想熄風扇喎。八月呀！"],
"35":[4,0,68.18,2.3,"Hang on. I wrote it down.","等一下，我记下来了。","等陣，我寫低咗。"],
"171":[6,0,70.83,2.26,"I covered your shift, remember?","那天是我替你顶的班，忘了？","嗰日我幫你頂更㗎，唔記得喇？"],
"172":[1,0,73.44,2.16,"I tried three other people.","我问过另外三个人。","我問過另外三個人。"],
"173":[2,0,75.95,2.49,"Look how close the times are.","你看，这两个时间挨得多近。","你睇吓，兩個時間差咁少。"],
"174":[2,0,78.79,2.54,"Try loading a trawler by hand.","你试试徒手给渔船装冰。","你試吓靠對手搬冰上漁船吖。"],
"175":[4,0,81.68,3.04,"My first week, I tried wiping it off.","头一个礼拜，我还拿布去擦过呢。","返工頭一個禮拜，我仲想抹走佢添。"],
"176":[4,0,85.07,2.69,"Remember to add that hour back in.","记得把那一小时加回去。","記得加返嗰個鐘落去。"],
"36":[4,1,0.25,0.99,"Sound engineer.","音响师。","音響師。"],
"37":[4,1,1.59,2.31,"You've got time for one hand.","打一局的工夫你总有吧。","打一鋪你實有時間啦。"],
"38":[4,1,4.25,2.69,"Beat me and you get a copy.","赢了我，你就能拷一份带走。","贏咗我，就畀你拎走一份錄音。"],
"39":[4,1,7.29,2.07,"Seven seconds. Exactly seven.","七秒。一秒不多，一秒不少。","七秒。啱啱好七秒。"],
"40":[4,1,9.71,3.11,"Take them in order, starting on the left.","从左往右，挨个儿摸。","由左手邊開始，順住嚟摸。"],
"41":[0,1,13.17,2.08,"A woman was counting down.","当时有个女人在倒数。","嗰陣有個女人喺度倒數。"],
"42":[4,1,15.6,1.88,"I meant it, Kit.","阿杰，我是说真的。","阿傑，我講真㗎。"],
"43":[4,1,17.83,1.87,"Ignore the old unit number.","旧房号用不上了。","舊門牌唔使睇喇。"],
"45":[0,1,20.05,2.43,"The hoist is on the recording.","吊机声是录音里的。","吊機聲係錄低咗嘅。"],
"48":[0,1,22.83,3.3,"I'm here about the fan at Hung Hom.","我来问问红磡那台风扇的事。","我想問吓紅磡嗰把風扇嘅事。"],
"49":[5,1,26.48,2.33,"You've spoken to Wing, then?","这么说，你找过荣叔了？","咁你搵過榮叔喇？"],
"50":[5,1,29.16,2.37,"Ask Yan who gave the order.","谁下的指令，你得问阿欣。","邊個落指示，你要問阿欣。"],
"51":[5,1,31.88,2.8,"I promised I'd let them tell you.","我答应过他们，让他们自己告诉你。","我應承咗佢哋，等佢哋自己話你知。"],
"52":[1,1,35.03,2.11,"Bring the broadcast to Central.","把转播录音带到中环来。","你帶埋轉播嗰段錄音嚟中環吖。"],
"53":[5,1,37.49,3.12,"I'll send a clip to your phone too.","我再发一小段到你手机上。","我發多一小段去你部手機度。"],
"54":[0,1,40.96,2.69,"Did the fan stop, or the mike?","停的是风扇，还是话筒？","停咗嘅係把風扇，定係支咪？"],
"55":[5,1,44.0,2.94,"I start with a new tour next week.","下星期我要跟另一个团去巡演。","下個禮拜我要跟另一團去巡唱喇。"],
"56":[5,1,47.29,1.82,"Play yours after mine.","先放我的，再放你的。","播完我嗰段，先播你嗰段。"],
"57":[0,1,49.46,2.6,"What if I carry it across myself?","我自己带过海呢？","我自己帶過海呢？"],
"58":[0,1,52.41,2.3,"And if it’s a minute late?","晚一分钟才到呢？","遲一分鐘先到又點呀？"],
"60":[1,1,55.06,2.76,"I could’ve sworn we’d just left here.","奇怪，我记得刚从这儿开出去呀。","咦，頭先我哋唔係啱啱喺度開船咩？"],
"61":[5,1,58.17,2.59,"Watch the front row. Nobody’s moving.","看前排，一个人都没动。","睇吓前排，一個人都未郁。"],
"177":[4,1,61.11,2.86,"The whole factory. Be there by five.","全厂。五点前到冰厂。","成間廠。五點前要到喇。"],
"178":[0,1,64.32,2.7,"Breakfast for the table if I lose.","我要是输了，全桌的早餐我请。","我輸，成枱人嘅早餐我請。"],
"180":[5,1,67.37,2.17,"I promised him I'd ask first.","我答应过他，得先问他。","我應承咗佢，要問過佢先。"],
"181":[5,1,69.89,2.02,"Ours had a loose label.","我们那台风扇上有张标签松了。","我哋嗰把風扇有張招紙甩甩哋。"],
"182":[5,1,72.26,1.96,"Hold the label up for me, will you?","帮我把标签举高点，行吗？","幫我舉高張標籤少少，唔該。"],
"183":[5,1,74.57,2.32,"They stamp our number on everything.","什么都要印上我们的编号。","乜都要印埋我哋個編號。"],
"64":[1,2,0.25,2.47,"The handle’s loose on our kettle.","我们那把水壶的把手松了。","我哋嗰個水煲個柄鬆咗。"],
"65":[1,2,3.07,3.38,"All sixty-three of them. They couldn’t get out.","六十三个人全在，谁也出不去。","六十三個人都喺晒度，冇人出得返去。"],
"66":[1,2,6.8,2.38,"I promised him I’d ask first.","我答应过他，得先问他。","我應承過要先問過佢。"],
"67":[0,2,9.53,2.58,"I sent flowers. I should’ve gone.","我送了花。那天我该去的。","我送咗花。嗰晚我應該去㗎。"],
"68":[1,2,12.46,3.16,"Let’s talk when you’ve put your pen down.","等你把笔放下再聊吧。","等你放低支筆先講啦。"],
"69":[1,2,15.97,2.8,"The other theatre keeps a call log.","另一边的红馆有通话记录。","嗰邊紅館有通話紀錄㗎。"],
"70":[0,2,19.12,2.13,"Less than three seconds each.","每人还分不到三秒。","每人分唔到三秒。"],
"71":[1,2,21.6,2.26,"I’ve got some calls to make.","我还得打几个电话。","我仲有幾個電話要打。"],
"72":[3,2,24.21,1.91,"I’ll need your help first.","得先请你帮个忙。","不過要你先幫我個忙。"],
"74":[3,2,26.47,2.91,"Rotterdam. Two shows. Both sold out.","鹿特丹，两场的票都卖光了。","鹿特丹，兩晚啲飛都賣晒喇。"],
"75":[3,2,29.73,2.44,"The bank wants to talk about refunds.","银行要谈的是退票。","銀行想講嘅係退飛。"],
"76":[3,2,32.52,2.43,"My fund owns a million shares.","我的基金持有一百万股。","我隻基金揸住一百萬股。"],
"77":[3,2,35.3,2.68,"I want them back on the tour.","我想请他们回来继续巡演。","我想請佢哋返嚟繼續巡唱。"],
"78":[3,2,38.33,3.17,"Let me show you where we saved money.","我让你看看，这笔钱是从哪儿省出来的。","我畀你睇吓，呢筆錢喺邊度慳返嚟。"],
"79":[0,2,41.85,2.45,"They saved money on the crew?","省的是工人的钱？","慳咗嘅係班工友份糧？"],
"82":[0,2,44.65,1.85,"How have you been?","最近还好吧？","近排點呀？"],
"83":[0,2,46.85,2.85,"I wrote that clause twelve years ago.","那条款是我十二年前写的。","呢一條係我十二年前寫嘅。"],
"86":[0,2,50.05,2.57,"Second House Mutual, Kit Lau speaking.","双城互保，我是刘杰。","雙城互保，我係劉傑。"],
"87":[0,2,52.97,2.3,"I’ll read from the log now.","我现在照着记录念。","我而家照住份紀錄讀。"],
"88":[0,2,55.62,2.52,"We tested the line at noon.","我们中午试过那条线。","我哋中午試過嗰條線。"],
"89":[0,2,58.49,1.07,"You can drop that now.","行了，这回省了吧。","得喇，今次慳返句啦。"],
"184":[1,2,59.91,2.19,"You’ll need two clerks, Kit.","得有两名办事员啊，阿杰。","記得要兩個職員呀，阿傑。"],
"185":[1,2,62.45,2.9,"Are you paying for yesterday’s lunch too?","昨天的午饭你们也给报吗？","尋日餐晏你哋包唔包埋呀？"],
"186":[3,2,65.7,2.78,"Keep a copy. I might have questions.","自己留一份。到时候我可能有话要问。","自己留返份底。到時我可能有嘢問你。"],
"187":[6,2,68.83,2.83,"I’ll sign. Send me your questions first.","我来签。先把你的问题发给我。","我簽。你啲問題先傳畀我睇吓。"],
"188":[1,2,72.01,1.56,"Dinner at eight.","八点，一起吃晚饭。","八點，一齊食晚飯。"],
"189":[1,2,73.92,2.58,"One seat held until eight fifteen.","给你留个座，留到八点一刻。","留個位畀你，留到八點三個字。"],
"92":[1,3,0.25,2.53,"Yes. I said he could record.","对，是我同意他录音的。","係呀，錄音係我話得嘅。"],
"93":[1,3,3.13,2.9,"Some of them want to go on TV.","有些工人想上电视。","有幾個工友想上電視。"],
"94":[5,3,6.38,2.4,"Find where the two lines meet.","找到这两条线的交点。","搵吓兩條線喺邊度交接。"],
"95":[5,3,9.13,2.52,"Finally, a clock we can trust.","终于有个信得过的钟了。","終於有個信得過嘅鐘喇。"],
"96":[1,3,12.0,3.46,"Ask our Ada. She could hear both theatres.","问问我们这边的雅达。两边她都听得见。","問吓我哋呢邊個雅達，兩邊佢都聽到。"],
"98":[7,3,15.81,3.37,"I had a different Hong Kong in each ear.","我左耳一个香港，右耳一个香港。","我左耳一個香港，右耳一個香港。"],
"99":[0,3,19.53,2.81,"I can still feel my teeth rattling.","我还记得牙齿跟着打颤的感觉。","我仲記得棚牙震到格格聲。"],
"101":[7,3,22.69,2.85,"Even my sister asked about the shoes.","连我亲姐姐都问起那双鞋。","連我家姐都問起嗰對鞋。"],
"102":[7,3,25.89,3.27,"Right ear first. I'd put money on it.","右耳先听见的。我敢打赌。","右耳先聽到。我夠膽同你賭。"],
"104":[0,3,29.51,2.74,"That night I sent the orange flowers…","我送橙色花的那晚……","我送橙色花嗰晚……"],
"105":[1,3,32.6,2.0,"I called him, Kit.","阿杰，是我打给他的。","阿傑，係我打畀佢㗎。"],
"106":[7,3,34.95,2.81,"I wrote that pause for the audience.","那段停顿，是我留给观众的。","嗰幾秒，係我留畀觀眾㗎。"],
"107":[2,3,38.11,2.88,"Look up when you leave the tunnel.","一出隧道，抬头看。","一出隧道就擰高頭望。"],
"108":[0,3,41.34,2.67,"Where did he take the second load?","第二趟，他把冰送去了哪里？","第二轉，佢送咗去邊呢？"],
"110":[0,3,44.36,3.41,"Even empty, that cart would take some pushing.","就是辆空车，推上去也够呛。","就算架吉車，要推上去都唔容易。"],
"111":[2,3,48.12,2.37,"Why would a builder buy ice?","施工队买冰干什么？","承建商買冰做乜？"],
"112":[2,3,50.84,3.23,"Every kilo of ice means less tap water.","每加一公斤冰，就得少放点自来水。","每落一公斤冰，就要放少啲水喉水。"],
"114":[2,3,54.42,2.75,"See those eight marks on the pallet?","看见托盘上那八个湿印子了吗？","見唔見到卡板上面嗰八個水印？"],
"115":[2,3,57.52,2.6,"Either way, I pay my driver.","不管怎样，司机的工资我照发。","點都好，我照出糧畀司機。"],
"116":[0,3,60.47,2.7,"That leaves twelve for the dressing room.","还剩十二块冰，送去了化妆间。","淨返十二磚冰，送咗去化妝間。"],
"190":[1,3,63.52,0.85,"Thank you.","谢谢你。","多謝你。"],
"191":[1,3,64.72,2.54,"Put me down as a witness.","把我列为证人吧。","填我個名做證人啦。"],
"192":[1,3,67.61,4.28,"Every time I heard the lift, I thought it was you.","电梯一响，我就以为是你来了。","部𨋢一響，我就以為你到喇。"],
"193":[1,3,72.24,1.87,"Right. Back to work.","好。说回公事。","好。講返公事。"],
"194":[2,3,74.46,2.88,"At least he can prove he went.","至少他能证明自己跑过这一趟。","起碼佢證明到自己行過呢一轉。"],
"195":[2,3,77.69,3.5,"Next time, I'll quote you a different rate.","下回可就不是这个价了。","下次就唔係呢個價喇。"],
"260":[5,3,81.54,3.13,"My recorders can’t agree on the time either.","我那两台录音机的时间也对不上。","我嗰兩部錄音機都對唔啱時間。"],
"117":[0,4,0.25,2.7,"No wonder she listens for a reply.","难怪她要等着听观众回应。","唔怪得佢要等台下啲人應佢。"],
"119":[5,4,3.3,3.01,"I could open the mics from the booth.","我在音控室就能开话筒。","我喺控制室就開到啲咪。"],
"120":[5,4,6.66,2.78,"Turn off their only fan? No chance.","关掉他们唯一的风扇？我可做不到。","熄咗佢哋唯一嗰把風扇？我先唔會。"],
"121":[5,4,9.79,2.48,"Go on. Boil it once more.","来，再烧一次。","嚟，再煲多次。"],
"122":[5,4,12.62,2.03,"Line up the first tick.","把第一声嘀对齐。","對齊第一聲嗶。"],
"123":[1,4,15.0,2.5,"Look at the time on that offer.","看看聘用单上的时间。","睇吓張聘用單上面個時間。"],
"125":[5,4,17.85,2.98,"Twice he's asked who gets to hear this.","他问了两次，谁能听到这段。","佢問咗兩次，邊個會聽到呢段？"],
"126":[5,4,21.18,2.25,"Remember that camera between the mics?","记得两支话筒中间那台摄像机吗？","記唔記得兩支咪中間部攝錄機？"],
"127":[0,4,23.78,2.7,"Over there, they opened the doors.","那边的红馆，开门迎客了。","嗰邊嘅紅館，開咗門畀人入場。"],
"128":[5,4,26.83,2.13,"This is the welcome. Listen.","这是开场问候。听。","呢度係出嚟打招呼。聽吓。"],
"129":[0,4,29.31,2.74,"One loose cable. Both audience mics.","一根线松了。观众席两支话筒都没声了。","鬆咗一條線，觀眾席兩支咪都冇聲。"],
"131":[0,4,32.4,2.6,"What could she see on that screen?","她在那块屏幕上能看到什么？","佢喺嗰個芒度睇到啲咩？"],
"132":[1,4,35.35,2.42,"He thought nobody could see him.","他以为没人会看见他。","佢以為冇人睇到佢㗎。"],
"133":[1,4,38.12,1.69,"Write it down, Kit.","阿杰，写进去吧。","阿傑，寫落去啦。"],
"134":[1,4,40.16,3.18,"Call me next time. I still eat supper.","下次给我打电话。我现在也吃宵夜。","下次打畀我。我而家都仲食宵夜㗎。"],
"135":[0,4,43.69,2.54,"Sixty-three pay records. Fifteen minutes.","六十三份工资记录，十五分钟。","六十三份出糧紀錄，十五分鐘。"],
"136":[6,4,46.58,2.47,"One thing at a time, Kit.","阿杰，咱们一件一件来。","阿傑，一樣一樣嚟。"],
"137":[6,4,49.4,2.29,"Remember signing off on this bit?","还记得你签批过这个吗？","記唔記得你簽批過呢樣嘢？"],
"138":[3,4,52.04,1.65,"You ordered the applause.","请人鼓掌的，是你。","請人拍手嗰個係你。"],
"139":[6,4,54.04,2.46,"Read me the shift numbers, Kit.","阿杰，念念班次编号。","阿傑，讀吓兩個更次編號。"],
"140":[6,4,56.85,1.99,"What was each payment for?","每一笔钱，付的是什么？","每一筆錢，係畀嚟做乜嘅？"],
"141":[0,4,59.19,2.04,"How often has this happened?","这种事发生过多少次？","呢啲事發生過幾多次？"],
"143":[6,4,61.58,2.31,"What shall I tell the station?","你想让我怎么跟电视台说？","你想我點同電視台講？"],
"196":[5,4,64.24,2.69,"First thing you hear is a phone.","开头第一声就是手机铃。","一開聲係電話響。"],
"197":[0,4,67.28,2.16,"Give him my name too.","把我的名字也告诉他。","話埋我個名畀佢知。"],
"198":[1,4,69.79,2.83,"Make sure they get that page too.","那一页也得交给他们。","嗰頁記得交埋畀佢哋。"],
"199":[1,4,72.97,2.43,"Can I have a copy, Kit?","阿杰，能给我一份副本吗？","阿傑，畀份副本我得唔得？"],
"200":[6,4,75.75,3.17,"You'll want to keep a copy of everything.","每样东西都留个副本吧。","樣樣嘢都留返份副本啦。"],
"201":[0,4,79.27,2.32,"Put those calls through to me.","那些电话，就转给我吧。","嗰啲電話，就駁畀我啦。"],
"1134":[1,4,81.94,3.53,"How did it sound? Our bit of the show.","我们那一段，听起来怎么样？","我哋做嗰段，聽落點呀？"],
"216":[0,5,0.25,2.46,"Twelve years. Where do we start?","十二年的账，从哪儿查起？","十二年條數，由邊度查起？"],
"217":[0,5,3.06,3.02,"Only sign if you want your name up.","想署名的才签。","想喺字幕見到個名先好簽。"],
"218":[0,5,6.43,2.27,"Sixty-one forms. The same story.","六十一张表，同一件事。","六十一張表，同一件事。"],
"220":[1,5,9.05,1.61,"Bring the payslips.","把工资单带上。","帶埋糧單。"],
"221":[6,5,11.01,2.43,"These people can't wait till payday.","这些人等不到发薪日了。","佢哋等唔到出糧嗰日喇。"],
"223":[5,5,13.79,3.4,"What if the audience could hop on and off?","要是观众能随时上下车呢？","如果觀眾可以隨時上落車呢？"],
"225":[3,5,17.54,1.53,"It does now.","现在算上了。","而家計埋喇。"],
"226":[5,5,19.42,2.66,"Leave a space for each of them.","给他们每人留个空位。","每人留返個位。"],
"227":[1,5,22.43,2.15,"Have these people been paid?","这些人拿到钱了吗？","佢哋收到錢未？"],
"228":[2,5,24.93,2.89,"Keep the other tag. That's your proof.","另一块牌子留好，拿它做凭证。","另一塊牌留低做憑據。"],
"229":[4,5,28.17,1.94,"Let's go round the table.","咱们挨个儿说。","我哋逐個講。"],
"230":[6,5,30.46,1.84,"Put my name down first.","第一个写我的名字。","第一個寫我個名。"],
"231":[7,5,32.65,1.97,"Which way to the stalls?","请问楼下观众席怎么走？","唔該，樓下觀眾席點行？"],
"232":[5,5,34.97,2.63,"You can give them my name now.","现在可以告诉他们我叫什么了。","而家可以話我個名畀佢哋知喇。"],
"233":[0,5,37.95,2.92,"Third row, seat six. I was twenty.","第三排，六号。我那年二十岁。","第三行，六號。嗰年我二十歲。"],
"234":[0,5,41.22,1.55,"I've got time.","我有时间。","我得閒。"],
"235":[1,5,43.12,2.46,"That's the order they walked in.","这就是他们进门的顺序。","佢哋就係咁排住入去。"],
"236":[4,5,45.93,1.88,"Who's next on the list?","名单上下一个是谁？","張名單下一個係邊個？"],
"237":[0,5,48.16,1.52,"Audience by arrangement.","观众由专人安排。","觀眾由專人安排。"],
"239":[6,5,50.03,2.57,"It's Thursday. Time to call again.","星期四了，该再打一次电话了。","星期四喇，又要打去追數。"],
"240":[1,5,52.95,1.93,"Can you hear me?","听得见吗？","聽唔聽到我講嘢？"],
"244":[0,5,55.23,2.37,"Tell them it came from Osaka.","告诉他们，是从大阪带回来的。","話畀佢哋知係大阪帶返嚟嘅。"],
"246":[0,5,57.95,2.36,"How would you like it spelt?","你想怎么拼你的名字？","你個名想點串？"],
"247":[1,5,60.66,2.58,"Imagine forgetting a thing like that.","这种事他居然也能忘。","咁嘅事佢都可以唔記得。"],
"249":[1,5,63.59,3.07,"We can have noodles if we go now.","现在走，还来得及去吃碗面。","而家走，仲趕得切去食碗麵。"],
"1240":[0,5,67.01,1.78,"Can you hear me?","听得见吗？","聽唔聽到我講嘢？"]};
 let node=null,active=0,request=0,timer,ctx,voiceBus,cache=new Map(),button=null;
 function init(){
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  window.addEventListener('pagehide',stop)
 }
 function id(){
  if(isHome||!S||!['read','after','ending'].includes(S.mode))return 0;
  const f=S.flags,n=currentArt;
  if(n===142)return 1240;
  if(n===134&&!f.ownFault)return 1134;
  if(n===240&&!f.roomOrder&&!f.ownFault)return 1240;
  return cues[n]?n:0
 }
 function possible(){return opts.sound&&opts.voices&&!document.hidden&&!panel.open&&!Score.previewing()}
 function status(phase){
  if(!button)return;
  button.dataset.state=phase;
  button.disabled=!opts.sound||!opts.voices||phase==='unavailable';
  const action=phase==='speaking'||phase==='loading'?L('Stop voice','停止播放','停止播放'):
   phase==='retry'?L('Retry voice','重试配音','再試播放'):
   L('Replay voice','重听配音','重聽對白');
  const label=button.disabled?L('Subtitles','字幕','字幕'):action;
  button.title=label;
  button.querySelector('.line-note').textContent=phase==='retry'?action:'';
  button.setAttribute('aria-label',label+' · '+button.textContent.trim())
 }
 function stop(){
  clearTimeout(timer);request++;
  if(node){
   const old=node;node=null;old.source.onended=null;
   const now=ctx.currentTime;
   old.gain.gain.cancelScheduledValues(now);
   old.gain.gain.setValueAtTime(old.gain.gain.value,now);
   old.gain.gain.linearRampToValueAtTime(0,now+.035);
   old.source.onended=()=>{old.source.disconnect();old.gain.disconnect()};
   try{old.source.stop(now+.04)}catch{}
   Score.dip('voice',1)
  }
  status('')
 }
 // Keep at most the last two reels. Fetching is independent of saving or turning a page.
 function reel(part){
  let entry=cache.get(part);
  if(entry)return entry;
  const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),14000);
  entry=fetch('dialogue-'+part+'.mp3?v=21',{signal:abort.signal}).then(r=>{
   if(!r.ok)throw Error('audio');return r.arrayBuffer()
  }).then(bytes=>new Promise((done,fail)=>ctx.decodeAudioData(bytes,done,fail)))
   .finally(()=>clearTimeout(timeout)).catch(err=>{if(cache.get(part)===entry)cache.delete(part);throw err});
  if(cache.size>=2)cache.delete(cache.keys().next().value);
  cache.set(part,entry);return entry
 }
 async function play(manual){
  if(!active||!possible())return;
  const serial=++request,which=active;
  const valid=()=>serial===request&&active===which&&id()===which&&possible();
  const [,part,offset,duration]=cues[which];
  try{
   ctx=Score.context();
   if(!ctx){status('unavailable');return}
   if(!voiceBus){voiceBus=ctx.createGain();voiceBus.noonBus='voice';voiceBus.connect(ctx.destination)}
   status('loading');
   const image=app.querySelector('.canvas canvas')?.ready;
   const limit=manual?15500:6000;
   timer=setTimeout(()=>{if(serial===request){request++;status('retry')}},limit);
   const [audio]=await Promise.all([reel(part),manual?null:image,new Promise(done=>setTimeout(done,manual?0:currentArt===142&&opts.effects?2750:S.mode==='ending'&&S.ep===0?720:210))]);
   if(!valid())return;
   clearTimeout(timer);
   if(ctx.state!=='running'||audio.duration<offset+duration){status('retry');return}
   const source=ctx.createBufferSource(),gain=ctx.createGain();
   source.buffer=audio;source.connect(gain);gain.connect(voiceBus);
   node={source,gain};
   source.onended=()=>{
    source.disconnect();gain.disconnect();
    if(node?.source!==source)return;
    node=null;Score.dip('voice',1);status('')
   };
   Score.dip('voice',.36);
   source.start(ctx.currentTime+.055,offset,duration);
   status('speaking')
  }catch{if(valid()){stop();status('retry')}}
 }
 function replay(){
  if(!possible()||!active)return;
  if(node||button?.dataset.state==='loading'){stop();return}
  Foley.cancel();play(true)
 }
 function settings(){
  if(!opts.sound||!opts.voices)stop();
  if(!button)return;
  button.hidden=!opts.voices;status('')
 }
 function enter(){
  const next=id(),changed=next!==active;
  if(changed)stop();
  active=next;button=null;
  if(!active)return;
  const [role,,,,...text]=cues[active];
  const name=[86,87,88,233,1240].includes(active)?L('The other Kit','另一个阿杰','另一個阿傑'):cast[role][0];
  const copy=app.querySelector('.copy');
  const target=copy.querySelector('.nameplate')||copy.querySelector('h1');
  const wave='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 10v4M7.5 6v12M12 3v18M16.5 7v10M21 11v2"/><path d="M8 6v12M16 6v12" stroke-width="3.5"/></svg>';
  target.insertAdjacentHTML('afterend',btn('say',wave+'<span><b>'+esc(name)+'</b> “'+esc(text[Locale.current])+'” <small class="line-note"></small></span>','voice-line'));
  button=copy.querySelector('.voice-line');settings();
  if(changed)play(false)
 }
 return {enter,init,replay,stop,settings}
})();
