'use strict';
const story=[];
function chapter(id,title,place,time,pages,note){story[id-1]={id,title,place,time,pages,note}}
const cast=[
 ['Kit Lau',48,'Insurance investigator','Watchful','You work for Second House Mutual. You check what happened after an accident and recommend who should pay. You keep a blue pen for signatures. The cap has teeth marks from the first time you signed a figure large enough to buy a flat.'],
 ['Yan So',43,'Stage manager','Exacting','Your ex-wife runs the stage at the Coliseum. She times a show by ear. The red cord is long enough to let her raise her whistle without stooping. People have learnt to watch her hand.'],
 ['Rook Ho',36,'Ice dispatcher','Blunt','Her office in Yau Tong keeps the loading records for several factories. She bleaches her hair the colour of the brass hoops she wears on the quay. In a yard of identical blue shirts the crane driver can find her in a second.'],
 ['Nisha Vora',39,'Fund manager','Shrewd','She manages a Rotterdam fund that owns part of Ada’s tour. Her father sold cut lengths of cloth in Tsim Sha Tsui. She still makes a little fold at the end of every contract before she tells you what it will cost to let it out.'],
 ['Wing Ma',80,'Ice maker','Mischievous','Rook’s uncle makes block ice in Lei Yue Mun. He owns two indigo jackets, one with a chalk pocket and one for funerals. When a friend goes he wears the one with the pocket. They played together.'],
 ['Paz Mercado',25,'Sound engineer','Attentive','He ran sound at the cancelled show. Born above a piano school in Jordan. His first profitable job was finding the hour of the day when all six teachers stopped for lunch.'],
 ['Claude Fong',66,'Claims director','Pragmatic','Your boss at Second House Mutual checks your report before the hearing. He orders six mustard polos each spring. The board think he works every day of the week. He suspects the board have only one shirt between them too.'],
 ['Ada Mui',58,'Singer','Imperious','This is the Ada from your Hong Kong. Her double sang on TV. She buys her sequins loose in Sham Shui Po. The last inch of each sleeve is plain. A singer should be able to put her hand on a piano without making a sound.']
];
const firstSeen=[0,0,1,7,2,4,0,10];
const games=['docket','relay','brine','tiles','unit','route','deal','market','cable','trap','bell','melt','splice','feed','audit'];
const verbs=['Check the delivery receipt','Check the dispatch time','Check the freezing times','Play Wing at mahjong','Find the studio','Choose a crossing','Negotiate terms','Enter the simulation','Connect the call','Trace the two lines','Examine the bell','Account for the ice','Match the three clocks','Secure the footage','Check the wages'];
const branches=[171,173,175,177,180,182,184,186,188,190,192,194,196,198,200];
const results=[202,203,204,205,206,207,208,209,210,211,256,212,213,214,215];
const stations=[
 ['Wage desk','One clerk can check pay if Yan signs. A second can check it without her.','The clerk sets a stool outside the booth. The first man asks if he can bring a friend. He comes back with her and a carrier bag full of payslips.|The clerk can check wages against a signed statement from Yan.','There are two chairs at the booth now. One clerk checks the full payroll. The other can verify each job without putting a name on the public record.','The queue spills out along the pier. A third clerk starts a separate file for people who worked on older shows. You can now file for a review even if the hearing is short and Claude signed the forecast.'],
 ['Listening room','Get a witness to verify a recording if other sound evidence is missing.','A technician borrows the quietest chair in the terminal. She spends five minutes with a screwdriver making it quieter.|A witness can sit here and identify a voice or sound on a recording. That gives you a second source when a recording is hard to verify.','Two recorders let the crew check the timing of the sound themselves. If the call breaks up, a witness can record a second statement here. The two tapes also let the crew check the clocks.','The crew buy the equipment together. You stay for the sound check, then leave them to take statements in private. The first paying customer wants to record rain.'],
 ['Repair shop','A mechanic can check the ice shipment if the factory records are incomplete.','A mechanic sets up a bench in the parcel office. On it sits the copper coil from an ice cooler. She can check the delivery against the capacity of the equipment and the cart.','An apprentice brings in an identical handcart. The pair can reconstruct the trip even if the loading recorder failed. That will help settle Sunday’s bill. A review of older shows still needs the original records.','By evening there will be room for six people at the concrete bench. The crew can run a repair shop between tours. Rook has already booked the cart with the wobbly wheel in for Tuesday.']
];
const builds=[2,7,11];
const roomImg=(i,level)=>158+i*3+level;
function record(f,b) {
 const [desk,ear,shop]=b;
 const paper=!!(f.audit||desk>=2||(desk&&f.deal));
 const sound=!!((f.splice||ear>=2)&&(f.trap||f.route||ear||f.tiles));
 const consent=!!(f.deal||f.roomOrder||desk>=2||f.clipLodge);
 const delivery=!!((f.docket||f.brine||shop)&&(f.relay||shop>=2||f.melt&&f.tracePour));
 const chain=!!(f.relay&&f.cable&&f.feed);
 const review=!!(f.selfReport&&(f.market||f.signRisk||desk>=3));
 const witness=!!(f.feed&&(f.cable||ear>=2)&&(f.bell||f.ownFault||f.roomOrder));
 return {paper,sound,consent,delivery,chain,review,witness};
}
function decide(m,f,b) {
 const {paper,sound,consent,delivery,chain,review,witness}=record(f,b);
 if(m===0){
   if(review&&chain&&sound&&consent&&paper&&delivery&&f.coSign)return 0;
   return sound&&(consent||witness)&&paper?1:2;
 }
 if(m===1){
   if(paper&&consent&&(f.crewTrust||b[0]>=2)&&f.clipSeal)return 3;
   return (paper||b[0]||f.deal)&&(sound||consent||f.audit)?4:5;
 }
 if(sound&&witness&&consent&&f.coSign&&(f.market||b[1]>=2))return 6;
 return (f.engineerCredit||f.unit||b[1])&&(f.route||f.tiles||f.ownFault||b[2])?7:8;
}
const rulings=[
 ['Publish your findings','Ask the committee for a public ruling. With enough evidence it can reopen earlier shows. If the committee refuses, each worker will have to make a separate claim. Only people who want a credit will be named.'],
 ['Negotiate a private settlement','Meet the producer behind closed gates and settle without publishing any names. He’ll pay today if he can check the paid minutes and clear the payroll in one go. The broadcast might never acknowledge their work and earlier cases will stay closed.'],
 ['Give the crew a broadcast','Ask the station at the ferry pier to give the crew a live programme. They need willing witnesses, a verified recording and someone to take responsibility for the live link. The producer wants the contract for the new show. The crew could use that to demand payment before they perform again. Sunday’s money is still at risk. Only a public ruling can reopen older cases.']
];
const endings=[
 ['The Long List','Your report is accepted. The producer pays the outstanding balance for all 63 workers. The station holds back his fee until the last transfer clears. The committee opens twelve years of files.|So many people bring old payslips that the first public hearing has to move to the basketball court by the harbour.',
 'Nisha reads out the estimated cost. Nobody speaks. Then somebody at the back asks if that includes interest. Nisha takes off her glasses and laughs so hard she has to sit down.|When she gets her breath back she leans into the microphone. “It does now.”',
 'On Friday the board dismisses you. They show you your old checklist. Under “Release all crew” there was never a box to tick for anyone hired back. Yan is suspended for six months for sending the pictures without consent. On Monday the Mutual issues a new rule. Every job gets its own pay record, even if the same person works twice.|You spend your mornings helping other crews go through their claims.',
 'At dusk Yan brings two boxes of rice to the pier. “How far have you got?”|“Finished the As.”|She cuts a pear into four, slides you half and takes off her shoes. “You missed one. I know a man called Au.”'],
 ['In Order of Appearance','The committee agrees that the crew had a second job at 12:17. The producer pays the outstanding balance for all 63. The station has sold a film of the concert to cinemas overseas. Before the first screening he has to correct the credits. Only then does the station release the rest of his fee. The decision covers Sunday alone.|At a printer’s in Yau Ma Tei, an old man starts setting the names in type.',
 'Paz asks how much it costs to set one name. Then he wants to know how much for a space exactly as long as a name.|The printer measures his thumb against the type. It turns out the space costs exactly as much.',
 'At the Hong Kong premiere, a wall of little brass plates goes up beside the cinema stairs. People who wanted their names printed can bring their families to see. The others have a blank plate, polished so bright you can see your face in it.',
 'Yan lends the cinema the red wheel from the ice cart. You stand together in front of the glass case.|“Tell them it came from Osaka,” you say.|She takes a pen from your pocket and adds a line to the label. “Carried home by Kit Lau, in the middle seat.”'],
 ['Under Separate Cover','The committee won’t accept one claim for the whole group on the evidence you have. The Mutual pays for emergency cooling. Anyone still owed money for the applause must now apply individually to the producer.|At four the station releases the producer’s fee in full. The ticket office shuts. People are still queuing.',
 'At the inquiry the touring company asks Yan who had access to the camera. She gives them the two names. Then she pushes a sheet of paper under the glass.|“I’ve answered your questions. Could someone tell me whether these people have been paid?”',
 'Wing starts a loan fund at the mahjong table under the railway. Whenever a payment comes through, the worker returns the loan and Wing calls the next person on the list. By the seventh month the same five hundred dollars has gone round the table nineteen times.',
 'The rains come. Someone’s put a microphone at the edge of the theatre awning. People can record a claim even after the office closes.|Two coughs. There’s the man from the lift, trying to hold his umbrella and unfold his notes with one hand. You take the umbrella. He smooths out the paper and starts again.'],
 ['The Discreet Entrance','In return for keeping the settlement private, the producer lets the station pay the balance straight to the crew. Behind a half-drawn blind at the pier, Nisha checks the totals on a list with the names left off. The crew check each payment. By closing time all 63 have the full fee they were promised.|Only the crew at the desk can match a name to a receipt.',
 'Rook borrows brass tags from a laundry. They come in pairs. You hand in one at the window, keep the other as proof. A stagehand in a clean white shirt asks for an envelope. He wants to send the tag home to his father.',
 'A freight cabin carries the last load of ice across the harbour. The broadcast sells again in three countries. You watch the credits for the line you approved. “Audience by arrangement.”|It takes less than a second to go past.',
 'A year later you still spend your Friday lunch break serving rice at the crew’s canteen. You told Wing you could help out for one week. A woman puts a brass tag on the counter. “When I said I didn’t want my name up, I didn’t know I couldn’t change my mind.”|You turn off the gas and get your pen. “How would you like it spelt?”'],
 ['Table for Sixty-Four','Your evidence gets the producer to the table. He offers a single payment without admitting he hired the crew a second time. The 63 turn him down. At four the station releases his fee.|They invite him to dinner instead. He’s almost an hour late. They keep a seat for him anyway.',
 'Wing asks the crew to read their starting times aloud between courses. By the fish, the producer has heard “twelve seventeen” 63 times. He agrees to check each payslip and pay the difference.|It takes six weeks. Everyone gets paid. The public credits stay as they were.',
 'The restaurant refuses to put a table that size together again. The crew meet on boats after that, tied together in the shelter. Every August they invite one new person to sit at the end and explain how their trade works. You’ve learnt a lot about lifts.',
 'On the ferry home, Yan swings the seat round. “Do you know what his job was before he produced shows?”|You shake your head.|“They paid him to sit in the front row on opening nights.” She puts her feet up on either side of you. “Imagine forgetting a thing like that.”'],
 ['Without Prejudice','The clock strikes four. The station releases the money. The producer refuses a private settlement. Your file leaves too much for him to dispute. The insurer pays for cooling, but the crew still have to chase the balance of their sound fees.|Claude opens an envelope. It contains the names of the people who can’t wait until payday.',
 'The staff vote to lend the crew the money set aside for the annual outing. Claude opens the safe. There’s enough for two weeks.|He puts his own name first on the list of people who will cover the loan if the producer never pays.',
 'The two theatres let their shared contract expire. At sunset a fitter cuts the private line where it enters the Coliseum. Nobody can use it to book another substitute show.|The debt survives. You and Claude spend Thursday mornings asking for it.',
 'You take a folding chair down to the pier to wait for the first ferry. The water is dark and almost still. Just as you start to doze off, two little taps come up through the legs of the chair.|You tap twice on the handrail and wait.'],
 ['Two Encores','The committee approves a live broadcast run by the crew. The man in the white shirt takes the microphone. “You want us back on stage? Pay us for Sunday first.”|The station offers the producer a contract for the new show, provided the crew agree to appear. He pays the outstanding balances that afternoon. Yan gives the crew the main stage.',
 'Our Ada buys a ticket. She has to queue with everybody else. It takes her three goes to find the right entrance. When she sits down in the fourth row she bursts into applause, all by herself, before the work lights even go down.',
 'On stage the crew describe what happened in Room 204. Each empty seat holds a pair of gloves for someone watching by video in the other Hong Kong. Halfway through, the people who fixed the microphones in the other Hong Kong take over.|Both crews get paid for tonight. This time each booking has its own number.',
 'The director brings both skylines up together. For a moment the two Coliseums face each other across one harbour. Yan tells you she has a free hour before the next show.|“Have you eaten?” you ask.|She looks at the clock. “We can have noodles if we go now.”|You go now.'],
 ['A Moving House','The broadcaster won’t risk another live link between the two cities. The station releases the producer’s fee at four. Paz gets a permit for a local tram show instead. He fixes a microphone to the top deck and asks the 63 to pick a route. They choose the one that passes most of their homes.',
 'You collect a cough in North Point, the sound of an iron being set down in Causeway Bay and a small sigh from a woman in Wan Chai when she sees who’s got on at the back. Paz asks each person before he lets the sound go out.',
 'A second tram starts at the other end. At the passing point the passengers hear one another live, a few feet across the rails.|An overseas station buys the programme. The crew get paid for the tram show. They put some of the money aside to pursue the unpaid balance from Sunday.',
 'High above the line someone begins to clap. A balcony answers, then a scaffold, then a building under repair. Paz takes off his headphones.|For the last two stops he lets the tape run out.'],
 ['The Perfect Audience','You can’t persuade the broadcaster to risk another live link. The station pays the producer. He buys a recording of applause for the overseas repeat. Understudy finds one in the archive that lasts exactly seven seconds.|Nobody from Room 204 gets to speak.',
 'The other Kit calls from his office. His face in the glass looks almost like your reflection. He holds up the permission he signed for the repeat.|“You know whose applause they bought?” he asks. “Listen to the third row. I was in that audience when I was twenty.”',
 'The producer passes the repeat fee on to the archive. As the cutting head drops onto the master disc, the 63 file a claim for the balance of their wages.|When the record comes out, you listen to the first song with the lights off. Right before the applause, a young man draws breath. For a moment you’d swear you were the one on that tape.',
 'You catch the last cabin. The lights in the other cars go out one by one. In the black glass you see yourself turn to say something an instant before you’ve decided what it is.|This time you let him go first.']
];
