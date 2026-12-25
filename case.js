'use strict';
function caseSummary(s){
 const f=s.flags, c=s.c, p=s.p,mode=s.mode;
 const at=(n,j=0)=>c+1>n||c+1===n&&p>=j;
 const done=n=>n-1<c||(n-1===c&&p===8&&(!getPage(s)[2]?.choices||mode==='after'));
 const notes=[];
 let goal='Start with what you saw at the Coliseum yesterday. Then look for someone who stayed after the cancellation.';
 if(at(1,1))notes.push(['Two Hong Kongs','A pipe burst at our Coliseum on Sunday. Our Ada watched from the wings. The concert on TV came from the other Hong Kong, where the other Ada sang to a full hall.']);
 if(at(1,2))goal='Find someone who saw the crew after the flood. The water ruined their time sheets.';
 if(at(1,3))goal='Ask Yan So why she attached 63 names to an ice bill. She ran the stage here and is your ex-wife.';
 if(at(1,4))notes.push(['The link','The two cities can exchange calls, pictures and payments through a cable in the harbour tunnel. People and physical objects can’t cross. Each city has its own Kit Lau.']);
 if(at(1,5))notes.push(['The sound on TV','A cough and whistle on the broadcast sound just like the stagehand you met in the lift. A cough alone can’t identify him.']);
 if(at(1,6)){
   goal='Check the ice receipt. What can it tell you about the work people did after the flood?';
   notes.push(['Who pays?','Your company covers emergency work here. The producer pays for work on the show. The TV station releases the final payment at four. Until then, the committee can ask the buyer to set aside disputed wages.'])
 }
 if(done(1)){
  goal='Check the loading record at Rook Ho’s dispatch office. Follow the ice to find the crew.';
  notes.push(['Gate C',f.docket?'The show was cancelled at 11:45. Yan accepted a tonne of ice at noon. The receipt doesn’t say what it was used for.':'The ice was ordered for a staircase on stage. Claude wants another record of what arrived after the 11:45 cancellation.']);
 }
 if(at(2,6))goal='Follow the driver’s second trip. Where did he take the rest of the ice?';
 if(at(2,8))goal='Check whether Wing’s factory could have filled the whole order by the driver’s stated loading time of 11:16.';
 if(done(2))notes.push(['Two trips inside Gate C',(f.relay?'The loading machine confirms':'The driver reported')+' a loading time of 11:16. He moved the blocks on Yan’s handcart, first up the ramp, then down towards the tunnel.']);
 if(at(3,7))goal='Identify the person who phoned Wing about the cooler and find out what he was recording.';
 if(done(3))notes.push(['The factory',(f.brine?'All twenty blocks could have been ready by eleven.':'The last five blocks still need a time check.')+' Wing took a call from someone using an ice cooler at our stadium. The fan was getting in the way of a recording.']);
 if(at(4))goal='Ask Paz Mercado why he called Wing from the Coliseum.';
 if(at(4,2))goal='Get a copy of the message Paz left for Wing. The voices in the background might help identify the room.';
 if(at(4,5))goal='Find sound engineer Paz Mercado in Kwun Tong. Why did he want seven seconds of quiet?';
 if(done(4))notes.push(['The message',(f.tiles?'You have a copy of Paz’s message and recognise Yan counting down.':'You have Wing’s account of the call. He kept the original.')+' He told Paz to leave the fan on.']);
 if(at(5,2))goal='Meet Paz in Unit 7C. Ask what he was recording at the Coliseum.';
 if(at(5,4))goal='Compare the dressing room sound with the concert on TV.';
 if(at(5,6))goal='Ask Paz for a copy you can play to Yan.';
 if(at(5,7))goal='Get a copy of the broadcast to Yan by eleven. Ask her who gave the order to record in the dressing room.';
 if(done(5))notes.push(['The rattle on TV','The rattle of the local fan seems to be on the broadcast. At 12:20 it disappears for seven seconds. You hear clapping before the front row on TV moves.']);
 if(at(6,5))goal=f.route?'Meet Yan at the listening booth. The disc is on its way.':'Meet Yan and play her the phone copy. Ask her what made the clicking sound.';
 if(done(6))goal='Ask Yan why she accepted the ice and get permission to use her account at the hearing.';
 if(done(6))notes.push(['Crossing the harbour',f.route?'You got the sealed disc to Central in time for Yan to hear the original.':'The transfer didn’t work out. Yan can only hear a phone copy with some of the quieter sounds missing.']);
 if(at(7,2))notes.push(['The dressing room','The flood trapped 63 people backstage. Yan used ice to cool the room where they waited. Being stranded there doesn’t tell you what work they did.']);
 if(at(7,4))notes.push(['Kit and Yan',at(11,6)?'Yan called the other Kit after Kit missed her show. She’d tried to reach her husband first.':'Years ago you missed Yan’s show. She spent that evening talking to the other Kit. You still don’t know who called first.']);
 if(at(7,7))goal='Find Nisha Vora in Central. See if her investment fund can give the crew more time to speak.';
 if(done(7))notes.push(['Yan’s account',f.deal?'Yan has signed a statement. You agreed to check with the workers before sharing anything private.':'Yan spoke to you but didn’t sign a statement. You’ll need other evidence.']);
 if(at(8,5))goal='Look through the accounts with Nisha. Which crew did the producer pay?';
 if(at(8,6))goal='Check what the producer counted as savings after the cancellation.';
 if(at(8,7))notes.push(['The two accounts','The TV station still owes the last instalment at four. Understudy, your company’s AI, counted 63 cancelled shifts as money saved. Who checked whether anyone worked again?']);
 if(done(8))goal='Call the other Kit from the Peak. Ask if our Coliseum sent sound to his theatre on Sunday.';
 if(done(8))notes.push(['The hearing',f.market?'Nisha won the crew twelve extra minutes. They have fifteen minutes to speak.':'The crew have three minutes to speak. You can submit a written account too.']);
 if(at(9,2))notes.push(['Your part in this','You wrote the rule that lets one performance meet the TV contract for both cities. Claude is checking your work.']);
 if(at(9,7))goal='Visit the switch room to trace the sound connection to the room it came from.';
 if(done(9))notes.push(['The noon test','The other Kit confirmed a line from our stadium was tested at noon. '+(f.cable?'You have his recorded reply.':'Your recording has gaps.')]);
 if(at(10,6))goal='Ask our Ada which room she heard first. She could listen to both theatres at once.';
 if(done(10))notes.push(['Room 204','This was the dressing room where the crew waited. '+(f.trap?'You verified a connection at noon.':'You found a link but couldn’t verify its time.')+' A connection by itself can’t tell you what went on air.']);
 if(at(11,3)){goal='Find out how that clap reached the other Hong Kong.';notes.push(['Ada’s account','Our Ada heard a clap from Room 204 first. A moment later she heard the same clap on the broadcast.'])}
 if(at(11,4))goal='Find out who made the call the night you missed Yan’s show.';
 if(at(11,6))goal='Decide how much to tell Yan. You still need the crew’s permission to hear the private recording.';
 if(at(11,6)&&mode==='after'&&c===10&&p===6)goal='Ask Ada why she pauses for seven seconds.';
 if(at(11,7))goal='Check which sounds left our Coliseum during the pause in Ada’s song.';
 if(done(11))goal='Meet Rook under the Coliseum. Check the receipt for the driver’s second trip.';
 if(at(12,4))goal='Match the builder’s missing water to the ice he used to make concrete.';
 if(at(12,7))goal='Decide who should pay for the driver’s second trip.';
 if(done(12)){notes.push(['Twenty blocks','Twelve blocks cooled Room 204. The other eight went into concrete to repair the base of the pipe. '+(f.melt?'The three batches match.':'The builder’s receipt gives the total but the batch figures need checking.')]);goal='Ask Paz to help you prove whether a sound from Room 204 went out on TV.'}
 if(at(13,3))notes.push(['Seven seconds','The fan kept running. Paz briefly switched to a microphone behind a screen that blocked the rattle.']);
 if(at(13,6)){
  notes.push(['A new job','The audience microphones in the other theatre failed. At 12:17 the producer hired the 63 people in Room 204 as a live audience for HK$480 each. Their applause was broadcast during the first song.']);
  goal='Find out how the producer used the crew’s applause.';
 }
 if(at(13,8))goal='Preserve the evidence of the paid job without exposing a private conversation.';
 if(done(13))goal=f.clipSeal?'Take the edited copy to the hearing. The crew hold the original.':'Keep your key. You and the representative can check the roll call together. The private minute stays off limits to anyone else.';
 if(at(14))goal='Check the director’s recording. What could the other Ada see while the crew were clapping?';
 if(at(14,6)){notes.push(['A question of consent','Yan sent a video of the crew to the other Ada and the director. The crew had agreed to share sound only. '+(f.feed?'You saved the video evidence.':'You have Yan’s account but the video evidence has gaps.')]);goal='Decide how to report the camera while protecting the people who were filmed.'}
 if(done(14))goal='Explain the unpaid job to Claude. Check the pay records and decide how to pursue the debt.';
 if(at(15,4)){notes.push(['The payroll error','The two slips both said Shift 7041. Understudy had reused the cancelled shift numbers for the new job. Payroll treated both jobs as cancelled. The producer owes the crew for their new work.']);goal='Check the pay records with Claude.'}
 if(at(15,5))goal='Check six payslips. Start at HK$480 each. Subtract only advances that worker received for live sound here.';
 if(at(15,6)){notes.push(['The six payslips',(f.audit||((mode==='closed'||mode==='ending')&&record(f,s.build).paper))?'HK$1,740 for the six, plus HK$27,360 for the other 57. The producer still owes HK$29,100.':'The other 57 are owed HK$27,360. The clerk is still checking the six disputed amounts.']);goal='Decide whether to ask for a review of earlier shows.'}
 if(at(15,7))goal='Check what the crew want before you sign.';
 if(done(15))goal='Decide whether to publish your findings, negotiate privately or ask for a new broadcast.';
 if(mode==='ending'||mode==='closed')goal='You chose to '+['publish your findings','negotiate privately','ask for a new broadcast'][Math.floor(s.end/3)]+'. '+(mode==='closed'?endingWhy(s):'Follow the consequences for the crew.');
 if(mode==='fit'||mode==='built')goal=(mode==='fit'?'Choose one room at the pier to open or improve. ':'Your pier office is ready. ')+goal;
 return {goal,notes}
}
// Explain the actual route. Do not credit a room or a recovered record the player never used.
function reviewReason(s){
 const f=s.flags,r=record(f,s.build);
 if(!f.selfReport)return 'You kept the hearing to Sunday. Nobody applied to reopen the older cases.';
 if(s.end===0)return 'Your request for a twelve-year review was approved.';
 if(s.end>=3)return 'You asked about older shows. Only a public ruling could reopen them, so the twelve-year review never went ahead.';
 if(s.end===2)return 'Without a ruling for the group, the committee could not reopen older shows.';
 if(!f.coSign)return 'You filed separately from Yan. The committee needed both signatures on one report to reopen older shows.';
 if(!r.review)return 'You requested a review, but the short hearing left no time. Signing the forecast yourself or putting a third clerk at the pier would have let you file separately.';
 if(!r.chain){
  const missed=[!f.relay&&'loading replay',!f.cable&&'call to the other Kit',!f.feed&&'director’s video'].filter(Boolean);
  return 'Reconstructed evidence can settle Sunday’s bill. A review needs all three original records intact. You were missing part of the '+missed.join(' and the ')+'.';
 }
 if(!r.delivery)return 'The review also covers emergency expenses. Nobody could verify the whole delivery. '+deliveryGap(s)+'';
 if(!r.consent)return 'An on-air witness was enough for Sunday. For the wider review, nobody could independently match the names on the order to the people in Room 204.';
 return 'The committee dealt with Sunday alone.';
}
function liveReason(s){
 const f=s.flags,r=record(f,s.build),[desk,ear]=s.build;
 if(!f.feed)return 'You missed frames of the director’s video. Without a complete record of who saw the crew, the station refused another live link.';
 if(!f.cable&&ear<2)return 'The station needed both theatres to confirm the test. The other Kit’s recorded answer broke up. A second recorder could have let a witness check his words.';
 if(!f.coSign)return 'You and Yan filed separately. The station wanted both signatures on the camera report before it would risk a live link.';
 if(!r.sound)return 'The station couldn’t verify when the applause went out. A second recorder at the pier could have checked the timing.';
 if(!r.consent)return 'The station couldn’t verify the list of people in Room 204 against the booking.';
 if(!r.witness)return 'The station needed somebody willing to speak on air. Neither Yan nor the other Kit had agreed.';
 if(!f.market&&ear<2)return 'Three minutes at the hearing left too little time for the second witness. A second recorder at the pier could have supplied the missing evidence.';
 return (f.roomOrder||f.ownFault?'Yan offered to go on air.':'The other Kit agreed to speak on air.')+' With the recordings and your joint report, the station agreed to a second live link.';
}
function roomEffect(s){
 const f=s.flags,b=s.build,method=Math.floor(s.end/3);
 // Compare against the very same facts with only that service omitted.
 const changes=b.map((level,i)=>level&&decide(method,f,b.map((n,j)=>j===i?0:n))!==s.end);
 if(changes[0]){
   if(method===0&&s.end===0&&b[0]===3&&!f.market&&!f.signRisk)return 'The third clerk filed your request even though the hearing was short.';
   return 'The pier clerks could match the crew to the payroll without publishing their names.';
 }
 if(changes[1]){
   if(!f.cable&&b[1]>=2&&s.end===6)return 'After the call broke up, the other office repeated its account for the second recorder at the pier.';
   if(s.end===7)return 'The crew could borrow recording gear from the pier for the tram.';
   return 'The listening room gave the crew a second check on the recording.';
 }
 if(changes[2])return s.end===7?'The repair shop fitted the microphone on the tram.':'The repair shop verified how the ice reached the stadium.';
 if(b[1]>=2&&method===1&&!f.clipSeal)return 'The pier staff could check the time. They had no permission to hand out a copy.';
 if(b[1]===3)return 'The crew kept the listening room. Its extra recordings didn’t change this decision.';
 if(b[0]===3&&method!==0)return 'The third clerk kept the older files ready for a public hearing.';
 if(b[2]===3)return 'The crew kept the repair shop. The delivery check didn’t change this decision.';
 return '';
}
function deliveryGap(s){
 const f=s.flags;
 if(!f.docket&&!f.brine&&!s.build[2])return 'Neither the receipt nor the factory figures were verified.';
 if(!f.relay&&f.melt&&!f.tracePour)return 'You missed the loading record. When you waived the second trip, the builder never signed the driver’s time sheet.';
 if(!f.relay&&!f.melt)return 'The loading record has gaps and the builder’s figures are unverified.';
 return 'The delivery still needs an independent check.'
}
function endingWhy(s){
 const r=record(s.flags,s.build),f=s.flags,[desk]=s.build;
 const missing=[[r.paper,'checked pay records'],[r.sound,'verified sound'],[r.consent||r.witness,'a witness to the job']].filter(([ok])=>!ok).map(([_,name])=>name);
 let account='';
 switch(s.end){
 case 0:account='You kept the loading record, the call and five frames, verified the pay and delivery, and signed with Yan. '+(f.market?'Nisha’s extra twelve minutes gave the committee time for your request.':f.signRisk?'Signing the forecast let you file the request even with a short hearing.':'The wage desk filed the request for you.')+'';break;
 case 1:account='The verified recording and pay records were enough to settle Sunday’s wages.';break;
 case 2:account='The group claim lacked '+missing.join(' and ')+'. The producer now deals with each worker separately.';break;
 case 3:account='The producer could check the paid minutes without hearing the private conversation. The crew had a way to collect privately and the clerk had the figures. By closing time everyone was square.';break;
 case 4:case 5:{
  let why=!r.paper?'The payroll needed a second check.':!r.consent?'There was no independent check of the names on the order.':!f.clipSeal?'Both keys were needed to hear the tape. The producer wanted a copy of just the paid minutes and you couldn’t give him one.':!(f.crewTrust||desk>=2)?'You chose to pay each worker separately. One clerk couldn’t clear 63 payments before four.':'The hearing ran out of time.';
  account=why+(s.end===4?' The dinner broke the deadlock. The full balance took six weeks.':' Negotiations failed. The staff loan helped with rent but left Sunday’s debt unpaid.');break
 }
 case 6:account=liveReason(s)+' The crew insisted on payment for Sunday before rehearsing for the second fee.';break;
 case 7:account=liveReason(s)+' '+(f.engineerCredit?'You gave Paz an engineering credit. That helped him pitch the tram show.':f.unit?'At 7C you saw both reels before Paz put them away. You could vouch for his work without naming him in the original file.':'Paz could still record the tram show with the equipment you installed at the pier.')+' It earned a new fee. Sunday’s claim is still open.';break;
 case 8:account=liveReason(s)+' The producer paid the archive for the repeat. The crew still have to recover Sunday’s wages.';break;
 }
 return [!f.audit&&r.paper?'The pier clerk checked the six payslips. Before the ruling, the total still owed was HK$29,100.':'',account,roomEffect(s),reviewReason(s)].filter(Boolean).join(' ')
}
function proposal(i,s){
 const f=s.flags,r=record(f,s.build),[desk,ear]=s.build;
 const text=i===0?(!r.paper?'The committee will question the payroll.':!r.sound?'The committee needs independent sound evidence.':!(r.consent||r.witness)?'The committee needs a witness to the job.':!f.selfReport?'You limited your application to Sunday.':!f.coSign?'You filed separately. A wider review needs a joint report.':!r.chain?'One of the three original records is incomplete. That limits the ruling to Sunday.':!r.review?'The hearing is short. You needed to sign the forecast yourself or put a third clerk at the pier to file for a review.':!r.delivery||!r.consent?'A wider review needs firmer evidence of the delivery and the booking.':'Your file also supports a review of earlier shows.'):
 i===1?(!r.paper?'The producer can dispute the figures until a clerk checks them.':!r.consent?'The list of workers in the room still needs checking against the order.':!f.clipSeal?'The producer wants his own copy of the paid minutes. The crew have locked away the whole tape.':!f.crewTrust&&desk<2?'You chose separate payments. You’ll need two clerks to check all 63 before four.':'You have a private way to pay the crew and a recording limited to their shift.'):
 (!f.feed?'The missing video frames make another live link unlikely.':!f.cable&&ear<2?'The switchboard can show a connection. The station needs the other office to confirm the test on tape. Your call broke up and you have no backup recording.':!f.coSign?'The station will want a joint camera report. You and Yan filed separately.':!r.sound||!r.witness||!r.consent?'The station needs a willing witness, verified sound and a checked list of the crew.':!f.market&&ear<2?'The hearing is short and the station will want a second recorder.':'The station can verify the evidence and speak to a witness.');
 return '<div class="details"><b>In your case</b>'+paragraphs(text)+'</div>'
}
function recap(){
 const {notes,goal}=caseSummary(S);
 const pitch=S.mode==='closed'||S.mode==='ending'?'You investigated a cancelled concert at Hung Hom. The crew had worked a second job, but their new fees disappeared from payroll.':'You’re Kit Lau, an insurance investigator. The concert here was cancelled, but 63 stagehands say they worked. You have until 4 pm to find out who should pay them.';
 show('Casebook · '+story[S.c].place,head('Story so far')+'<p>'+pitch+'</p><div class="details"><strong>Where you are now</strong>'+paragraphs(goal)+'</div>'+
 notes.reverse().map(([t,d])=>'<h3>'+esc(t)+'</h3>'+paragraphs(d)).join('')+acts(btn('evidence','Check your evidence')+link('journal','Casebook')+go('Return','close')))
}

function finalScene(s,text){
 if(s.end===0)return text;
 const f=s.flags;
 const tour=f.coSign?'At the camera inquiry a few days later, you sit beside Yan. She loses one show and you lose your next assignment.':'A few days later, Yan has to answer for the camera alone. She keeps her job but loses the next tour.';
 if(s.ep===0)return text+'|'+tour;
 if(s.ep!==3)return text;
 if(s.end===4||s.end===6){
   const bridge=f.ownFault?'Yan waits outside for you after work.': 'After work you wait outside the theatre for her. When she sees you, she slows her step so you can catch up.';
   return s.end===6?'The two of you slip into the wings to watch the last minute together.|'+text:bridge+'|'+text
 }
 return text;
}
