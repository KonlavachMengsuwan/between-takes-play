(()=>{
"use strict";
const raw={};
const gameName='Between Takes';
const cast={
jiho:{first:'Jiho',name:'Han Jiho',gender:'m',age:29,job:'Leading actor',city:'Seoul',
bio:'His smile sells out theaters. Off camera, he rehearses every voicemail twice. He has never missed the last bus to visit his grandmother.',
line:'If I look at you for another second, they’ll think I’m acting again.',
intro:'Jiho steps between you and the lenses. His famous smile stays in place. The hand he offers you is shaking.',
dance:'He is an atrocious dancer. You steer him around a waiter and feel him laughing against your cheek.',
sing:'Jiho chooses a power ballad in a key well beyond his reach. On the high note he hands you the mic. “Save my career.”',
book:'A book slides into your hands. Inside is his first headshot, complete with braces. “The owner used to let me rehearse here.”',
secret:'My contract pays a bonus if people believe I’m single. I gave it back today. I’d like the freedom to disappoint a few people.',
memory:'you spent an hour feeding lines to the trembling extra everyone else ignored',
pier:'Jiho keeps looking for cameras until you put your sunglasses on him, upside down. He wears them all the way across the river.',
night:'He peels a mangosteen for you. “This is the closest I’ve come to a normal date in six years.”',
gift:'a jasmine ring, solemnly slipped over your little finger',dish:'a lopsided omelet with a ketchup heart',
fear:'I know how to make a roomful of people believe me. It’s terrifying how little that helps with you.',
vow:'At a bus stop in Seoul, Jiho takes your hand in full view of the morning commuters. An old lady taps his shoulder. It’s his grandmother, asking if you’re free for lunch.',
later:'He leaves you a voicemail, stumbles over the word “date” and sends it anyway. You keep the first take.',
friend:'Jiho calls every Thursday to practice lines. You still get the parts with the best insults.',
away:'On screen, Jiho catches the last bus. You remember his hand shaking on the rooftop and let the credits roll.'},
mira:{first:'Mira',name:'Choi Mira',gender:'f',age:28,job:'Leading actress',city:'Seoul',
bio:'A former child star who can cry on cue and never does it in private. She writes scenes on hotel stationery and signs them with a little moon.',
line:'Shall we give them a story, or keep the best part to ourselves?',
intro:'Mira kisses the air beside your cheek for the cameras. The public smile vanishes the instant she turns her back to them.',
dance:'Mira leads, her fingertips tucked under your collar. “Now they’ll have to guess which of us asked first.”',
sing:'Mira selects a villain’s anthem from an old musical. She gives you the crown from her costume bag. “You play the wicked one tonight.”',
book:'She slides a book of screenplays between you. On the flyleaf is a tiny ink moon. “I wrote one of these. Guess which.”',
secret:'I wrote the first draft of Last Ferry. They bought it on the condition I’d never tell the press. I miss seeing my name on a page.',
memory:'you read the whole draft aloud to an empty room because the dialogue deserved an audience',
pier:'Mira makes up secret lives for every passenger. When she gets to you, she falls silent. “Yours I’d like to hear firsthand.”',
night:'She pulls a paper fan up to hide both your faces. Behind it, the two of you share a tiny conspiratorial world.',
gift:'a moon-shaped spray of white orchids',dish:'two sticky rice stars on a pool of coconut cream',
fear:'Sometimes I play people braver than I am. I want to be that brave when I’m with you.',
vow:'On your kitchen table lie two scripts. One has Mira’s name on the cover. The other is a menu for your housewarming dinner, revised eleven times and signed with two tiny moons.',
later:'Mira sends you a page headed “First date, take two.” The second half is blank. You pick up a pen.',
friend:'Mira dedicates her first credited screenplay to you. You give a terrible speech at the reading. She cries for real.',
away:'A moon appears after the final credit. It’s Mira’s quiet way of saying goodbye.'},
doy:{first:'Doyun',name:'Kang Doyun',gender:'m',age:31,job:'Cinematographer',city:'Busan',
bio:'He shoots love stories on old glass and lives above a camera repair shop. A missing year in his filmography is the only question he refuses to answer.',
line:'You always look for the exit first. Me too.',
intro:'Doyun folds his jacket over the nearest camera. In the sudden pocket of privacy, he looks straight into your eyes.',
dance:'He counts under his breath until you interrupt. “I’m better at shooting these scenes,” he murmurs, pulling you a fraction closer.',
sing:'Doyun queues a trot song. His deep, beautiful voice fills the little booth. You forget to come in on the chorus.',
book:'Doyun finds a photo annual. Someone has cut a square out of page 31. “That used to be my favorite photograph.”',
secret:'I lost a year of work after I refused to film a real breakup. The man who asked for it is paying for this movie.',
memory:'you turned every monitor away while I told my father I’d lost my job',
pier:'He gives you his viewfinder. Through the glass you see the temple, a passing bird and then his open palm reaching for yours.',
night:'Doyun lays his camera face down between the chopsticks. “I want to remember this at the wrong exposure for once.”',
gift:'one blue orchid tucked behind your ear',dish:'a perfect bowl of peppery rice soup from his night-shift days',
fear:'If I stop trying to protect everyone, will you still want me in the room?',
vow:'A year later you find a new page in his photo annual. It’s a self-timer shot of the two of you, laughing and just out of focus. He has made six prints.',
later:'Doyun asks to walk you home. The walk takes three hours, two coffees and a detour neither of you needed.',
friend:'You start a crew fund together. On the first day someone actually uses it, Doyun hugs you so hard your feet leave the ground.',
away:'You return the viewfinder. Years later, you still frame sunsets with your fingers the way Doyun taught you.'},
haeun:{first:'Haeun',name:'Seo Haeun',gender:'f',age:30,job:'Costume designer',city:'Seoul',
bio:'She can cut a suit from memory. Her red jacket has a hidden pocket over the heart where she keeps train tickets and carefully folded secrets.',
line:'Hold still. I need an excuse to stay this close.',
intro:'Haeun straightens your press badge with cool, sure hands. A flash goes off. “That one won’t make the papers. My elbow was in the way.”',
dance:'Haeun threads your hand through hers, then takes a bold step backward. “Trust me. I know where every hem ends.”',
sing:'Haeun takes off her glasses, shakes her hair loose and launches into a girl-group dance. “You promised no cameras.”',
book:'Haeun opens a book of antique patterns. She sketches you in the margin of her notebook, concentrating very hard on the shape of your lips.',
secret:'I used my apartment deposit to pay my stitchers. The studio owes us three months. I’m done pretending the clothes make themselves.',
memory:'you stayed past midnight sewing crooked buttons back onto thirty school uniforms',
pier:'A gust sends her scarf over your shoulder. Haeun keeps hold of the other end. “Convenient,” she says, and leaves it there.',
night:'Haeun measures the span of your hand against hers. “For a glove pattern,” she says. You both know better.',
gift:'a string of jasmine tied with a scrap of red silk',dish:'a plate of dumplings with meticulous pleats',
fear:'I can ask a stranger to undress for a fitting. I can barely ask you to stay for breakfast.',
vow:'On opening day at her new atelier you find a key in the pocket of your jacket. Haeun has stitched a tiny label underneath it. “Come home whenever you like.”',
later:'A week later she brings a picnic blanket sewn from fabric scraps. You spend a long Sunday learning the story of each square.',
friend:'Every year Haeun makes you a jacket. You pay full price and always check the hidden pocket for a note.',
away:'A red thread catches on your sleeve as Haeun leaves. You wind it around the last ticket and put it away.'},
niran:{first:'Niran',name:'Niran Arun',gender:'m',age:28,job:'Chef & food stylist',city:'Bangkok',
bio:'Bangkok’s most charming night cook has a stubborn streak and a restaurant on the brink. He remembers what you ordered the first day you met.',
line:'My kitchen has a back door. Very useful on nights like this.',
intro:'Niran rescues two glasses of lime soda from a tray. He presses a cold one into your palm, his thumb tracing the condensation.',
dance:'Niran spins you past the dessert trolley and narrowly saves a whole wedding cake. He looks wildly pleased with himself.',
sing:'Niran turns the tambourine into a frying pan and sings a devastatingly sincere love song to it. Then he turns to you for the last verse.',
book:'He finds a Thai cookbook and points to a handwritten correction. “My mother wrote that. She did it in every shop she visited.”',
secret:'They promised to film in my mother’s restaurant. Yesterday I saw plans for a replica on a soundstage. She’s already paid for new tables.',
memory:'you took my mother’s call at four in the morning and listened until her breathing slowed',
pier:'Niran waves to a ferry captain who promptly hollers something in Thai. He goes crimson. “He wants to know if I’ve finally asked you out.”',
night:'A vendor shouts his childhood nickname. Niran bargains for her silence with a bowl of noodles, then tells you the whole embarrassing story.',
gift:'a little garland made exactly the way his mother taught him',dish:'two bowls of his mother’s curry, one marked with a basil leaf',
fear:'I feed people when I’m scared they’ll leave. I’m trying to ask for what I want instead.',
vow:'The new tables fill every night. After closing, you turn one out toward the river. Niran serves breakfast at midnight, and his mother keeps an extra key for you.',
later:'A handwritten recipe arrives with a time and a place. Under “serves two” he’s written “I hope.” You show up early.',
friend:'The two of you open a late-night crew canteen. Niran names a truly ridiculous dessert after you.',
away:'He wraps a piece of cake for the taxi ride. You eat half and save the rest until morning.'},
mali:{first:'Mali',name:'Mali Kwan',gender:'f',age:27,job:'Music producer',city:'Bangkok',
bio:'She collects the sounds of cities before breakfast. Onstage she’s fearless. Offstage she has thirty-seven unsent messages and a one-way ticket.',
line:'Come closer. I need to hear you over my heartbeat.',
intro:'Mali slips one side of her headphones over your ear. For a moment all you hear is rainfall and a bass line like a second pulse.',
dance:'She drums a new rhythm into your shoulder with two fingertips. Halfway through, the whole dance floor falls into step with you.',
sing:'Mali harmonizes with the room’s startup jingle. The machine awards her 42 out of 100. She demands an immediate rematch.',
book:'In the back of a record sleeve Mali discovers a love letter from 1989. You read alternate lines aloud until both of you are whispering.',
secret:'I’m going deaf in my left ear. I still know exactly how I want the score to sound. I’m scared the studio won’t let me finish it.',
memory:'you learned to sit on my right without ever asking me to explain why',
pier:'Mali leans out to catch the ferry bell on her recorder. She plays it back. Under the bell, clear as day, is the sound of you laughing.',
night:'She slides a napkin across the table. On it, a little musical stave follows the rise and fall of your voice.',
gift:'a garland of marigolds bright enough to light the studio',dish:'chili noodles with a rhythm tapped out on the wok',
fear:'I’m very good at making a room feel something. I’m trying to get better at saying what I feel myself.',
vow:'You wake to the click of the kettle in your shared apartment. On the radio, Mali’s first solo record opens with a ferry bell and, with your permission, your laugh.',
later:'Mali sends one of the thirty-seven drafts. It’s a three-second invitation to breakfast. You send back a recording of your coffee machine.',
friend:'Your Sunday sound walks become a small radio show. Mali lets you choose the theme tune, then remixes it immediately.',
away:'She gives you a final mix. For the first time, you listen all the way to the silence at the end.'}
};
const jobs={
photo:{name:'Set photographer',short:'Photographer',icon:'camera',desc:'Catch what the official cameras miss.',
task:'Your first assignment is the cast portrait. You’ve spent three weeks getting six people to stand still together.',
ask:'Zoom in on the reflection in a window.',find:'In the glass, a sponsor’s assistant is already filming your reaction before the voice starts.',
work:'In the darkroom, a contact sheet blooms under the red light. One shot shows producer Sun at the voice booth with a borrowed key.',
skill:'Print the whole sequence, including the clock.',proof:'The contact sheet places Sun inside the locked booth at 01.14.',
offer:'a solo exhibition of your set photography', win:'Your first solo show opens in Seongsu. Every person in it chose their own portrait.',quiet:'You rent a tiny darkroom and start a series about the last people to leave a film set.'},
writer:{name:'Screenwriter',short:'Writer',icon:'pen',desc:'Read between the lines of a stolen scene.',
task:'You wrote the new ending. After three weeks of rewrites, you know exactly which line always makes the director cry.',
ask:'Check the subtitles against your script.',find:'The captions include your name in a typeface used only in the sponsor’s pitch deck. Someone wrote this scene in advance.',
work:'A revised script lands on your desk. Producer Sun has added a kiss to the ferry scene. The actors’ names have been replaced by yours and a blank space.',
skill:'Compare the revision dates on the two drafts.',proof:'Sun scheduled your “real romance” before the first day of rehearsal.',
offer:'sole writing credit on the sequel',win:'Your first original screenplay goes into production. Every writer gets a line on the opening card.',quiet:'You spend the winter writing a small, stubborn play about a boat that refuses to leave.'},
sound:{name:'Sound editor',short:'Sound editor',icon:'music',desc:'Find the secrets hidden in a recording.',
task:'You’ve spent three weeks recording quiet rooms for the sound mix. Tonight you were supposed to be off duty.',
ask:'Listen for a cut in the background noise.',find:'Halfway through your name the rain stops dead. Someone stitched recordings from two different nights together.',
work:'At the mixing desk you hear the same elevator chime on six private tracks. Only the producer’s suite has that lift. Sun has been copying files.',
skill:'Isolate the chime and match the timecodes.',proof:'The isolated lift chime and the studio log put producer Sun at the recorder after hours.',
offer:'a year running the studio’s sound department',win:'Your new sound lab in Bangkok hires its first two apprentices. On quiet days you record the river.',quiet:'A tiny radio station buys your sound portrait of Seoul at four in the morning.'}
};
const episodes=[
 ['The hot mic','roof'],['After the last train','alley'],['The other script','studio'],['The space between','river'],
 ['One-way ticket','pier'],['A table for two','market'],['Do not disturb','hotel'],['The final cut','cinema']
];
const locations={roof:'Itaewon · Seoul',alley:'Ikseon-dong · Seoul',studio:'Seongsu-dong · Seoul',river:'Banpo Bridge · Seoul',pier:'Tha Tien · Bangkok',market:'Yaowarat · Bangkok',hotel:'Riverside · Bangkok',cinema:'Chungmuro · Seoul',books:'Ikseon-dong · Seoul',karaoke:'Jongno · Seoul',flowers:'Pak Khlong Talat · Bangkok',kitchen:'Yaowarat · Bangkok'};
const looks={f:['Midnight waves','Honey bob','Espresso curls'],m:['Curtain fringe','Honey crop','Midnight curls']};
const clothes={a:['Ivory blazer','Camel jacket'],b:['Mulberry satin','Midnight suit'],c:['Light denim','Indigo denim']};
const wardrobe=p=>p.gender+p.face+p.outfit;
const eligible=p=>Object.keys(cast).filter(k=>p.pref==='all'||cast[k].gender===p.pref);

// Personal subplots. A private choice, a risk the player can share, and a later callback.
const privateScene={
 jiho:{title:'The bachelor clause',bg:'hotel',
 opening:'Jiho’s agent is waiting in the hotel bar with a new contract. This time they want him to promise six more years without a public relationship.',
 problem:'“My grandmother already ironed a shirt for the signing. She thinks this is the only way I’ll get to keep acting.”',
 quiet:'Take him outside and call his grandmother together.',
 reply:'“I ironed it for a date, you fool.” You hear Jiho’s laugh turn into a sob.',
 quietEnd:'Jiho’s grandmother sets out a clean shirt for his first day at a new agency.',
 action:'Ask Jiho to test for an independent film tonight.',
 task:'An indie director sends a single instruction. “Show me the moment a man stops smiling for a living.” Jiho props a phone on a book. “Would you read opposite me?”',
 direction:'Improvise a breakup with his public persona.',
 result:'Jiho looks at the empty chair for a long time. “I’m going to miss you,” he says at last. “You kept me fed.”',
 win:'Jiho wins the smallest role he’s ever played and his first standing ovation.'},
 mira:{title:'The missing credit',bg:'pier',
 opening:'A courier has brought Mira the first printed poster. A famous screenwriter has his name where hers should be.',
 problem:'“That was my mother’s last evening out of hospital. We took the ferry together. I built this entire film around that night.”',
 quiet:'Wait with her for the last ferry. Read the scene aloud.',
 reply:'Mira knows every word. When the bell rings she finishes the last line in her mother’s voice.',
 quietEnd:'Mira dedicates her next script to the woman who taught her to love night boats.',
 action:'Help her prove she wrote the original draft.',
 task:'On an old phone you find a recording of her mother giving notes on the first draft. Mira wants the date on file, but her mother’s voice is too precious to share.',
 direction:'Use the dated title page and her mother’s written notes.',
 result:'She lays the handwritten pages over the poster. Every revision is there in blue ink.',
 win:'The next poster credits Choi Mira for the original story. She mails the first copy home.'},
 doy:{title:'A year out of frame',bg:'hotel',
 opening:'The sponsor’s director is laughing in the hotel bar. Doyun’s hand freezes on the railing. He recognizes the man who once tried to make him film a real breakup.',
 problem:'“I walked away and lost a year of work. Now he’s asked my camera assistant to do the same thing to us.”',
 quiet:'Get the assistant safely out of the bar.',
 reply:'The three of you hide in the laundry room. An enormous dryer drowns out the first few words of thanks.',
 quietEnd:'Doyun’s assistant earns a first camera credit with him beside her.',
 action:'Help Doyun organize the camera crew.',
 task:'Five operators gather around a table. Nobody can afford to miss a paycheck. Doyun flips a lens cap over and over. “What do I say to them?”',
 direction:'“Show them what the sponsor asked her to shoot.”',
 result:'The request is absurdly specific, down to the angle of your tears. All five camera operators sign the refusal.',
 win:'Doyun and his crew negotiate the right to put the camera down. It’s printed on every call sheet.'},
 haeun:{title:'The price of silk',bg:'flowers',
 opening:'A late delivery arrives at the flower stall. Inside a garment box is a handmade gown and a note from Haeun’s stitchers. They’ve gone on strike.',
 problem:'“Three months without pay. I used the deposit for my apartment to buy them time. I should have been standing out there with them.”',
 quiet:'Help her pack the gown away and join the strike.',
 reply:'Haeun walks into the crew meeting empty-handed. Six people move their chairs to make room for a seventh.',
 quietEnd:'The stitchers open a cooperative. The first seven names on the door are all the same size.',
 action:'Offer to stage a midnight fashion show for the crew.',
 task:'The stitchers insist on modeling the clothes themselves. You’ve found an empty aisle among the orchids. The runway needs a finale.',
 direction:'Have everyone turn the seams out and show their signatures.',
 result:'Seven names, seven different stitches. Haeun’s is the tiniest. The flower sellers applaud until she takes another bow.',
 win:'The studio pays every invoice before the premiere. Haeun gets her deposit back.'},
 niran:{title:'His mother’s tables',bg:'kitchen',
 opening:'At his mother’s restaurant, Niran finds twelve brand-new tables stacked against the wall. The studio has canceled the shoot. They’ve built a copy of her kitchen in Seoul.',
 problem:'“I was so proud when they asked. Now she’s paying for a room full of empty seats.”',
 quiet:'Ask his mother what she wants to do with the tables.',
 reply:'“Feed the neighborhood.” She hands you a bucket and a cloth. “Starting with the people who delivered them.”',
 quietEnd:'A neighborhood supper club fills the restaurant every Tuesday. His mother saves a seat for you.',
 action:'Shoot a tiny film in the real kitchen with her permission.',
 task:'His mother agrees to one take before the rice burns. Niran reaches for a pressed apron. “What do you want people to see?”',
 direction:'“Your hands making the same dish, side by side.”',
 result:'At the last moment his mother steals a bite. Niran laughs so hard he has to put the knife down.',
 win:'A little film about two cooks fills every table before the premiere.'},
 mali:{title:'The right channel',bg:'hotel',
 opening:'Mali’s laptop lights up. The studio has hired another composer to finish her score. Someone passed on a private email about the hearing loss in her left ear.',
 problem:'“I asked for a different monitor setup. Apparently that sounded like a resignation.”',
 quiet:'Ask what she needs, then find the equipment together.',
 reply:'At three in the morning she plays you the cue exactly as she imagined it. This time nobody interrupts.',
 quietEnd:'Mali opens an accessible recording room and names it after the first song she played for you.',
 action:'Help her arrange a blind listening session.',
 task:'The director will listen to two anonymous cuts of the same scene. Mali can bring only one of her mixes. “Which version made you feel something?”',
 direction:'“The ferry bell and the silence right after it.”',
 result:'The room stays silent well after the music stops. The director asks to hear Mali’s cut twice more.',
 win:'The score plays under Mali’s name. She picks the sound team herself.'}
};

const postcards={
 roof:['Above the Han','The wind steals half the toast. At the other end of the rooftop, somebody is saving you a glass.'],
 alley:['After the rain','Water drips from the curved eaves. You could take the wide street back. Neither of you suggests it.'],
 studio:['A world on wheels','Behind the whole beautiful illusion, three sheets of plywood and someone holding up a lamp.'],
 river:['Half past blue','In the space between two songs at the fountain, you hear the river for the first time.'],
 books:['Pressed flowers','An old ginkgo leaf falls out of the last book you touch. You keep it between the pages of the call sheet.'],
 karaoke:['The encore','A disco light sends a thousand pink stars spinning over a room just big enough for two.'],
 pier:['Across the water','From Tha Tien, Wat Arun catches the last gold of the afternoon. A deckhand tosses out the rope.'],
 market:['Open all night','Red light from the shopfronts ripples through a bowl of soup. You keep this night long after the tickets fade.'],
 hotel:['The city below','At this height the boat lights move slowly enough to follow all the way around the bend.'],
 flowers:['A little before dawn','Even at this hour, there are more colors in the flower market than you have names for.'],
 kitchen:['After closing','From the back door of the kitchen comes the clatter of a wok and a very off-key duet.'],
 cinema:['House lights','Dust spins in the projector beam. Somewhere in the dark a stranger laughs at exactly the right moment.']
};

const clues={
launch:'A planned broadcast',booth:'The booth key',contract:'A second contract',draft:'A paper trail',splice:'The uncut take',ferry:'A paid audience',receipt:'The sponsor’s bill',proof:'A scheduled post'
};
const jobsList=Object.keys(jobs);
const playIds=Object.keys(cast);
const startRun=p=>({p:{...p},node:'launch',who:null,first:null,r:Object.fromEntries(playIds.map(id=>[id,{h:0,t:0}])),career:0,evidence:[],f:{},last:'',gain:'',ending:null});
const chapterStarts=['launch','rain','work','bridge','ferry','supper','knock','premiere'];
const recordTypes={vow:'All the mornings',later:'A second take',friend:'In your corner',away:'Fade to black',solo:'Your own credits'};
function advance(s,c){
 let x=JSON.parse(JSON.stringify(s)),f=c.fx||{},g=[];
 if(f.who){x.who=f.who;if(!x.first)x.first=x.who}
 if(f.flag)Object.assign(x.f,f.flag)
 if(f.outfit)x.p.outfit=f.outfit;
 if(f.career){x.career=Math.max(0,x.career+f.career);if(x.career!==s.career)g.push(f.career>0?'Career +'+f.career:'Career −1')}
 const id=f.target||x.who;
 if(id)for(const [k,n] of [['h','Chemistry'],['t','Trust']]){
   const v=f[k]||0,prev=x.r[id][k];
   x.r[id][k]=Math.max(0,prev+v);const d=x.r[id][k]-prev;
   if(d)g.push((id!==x.who?cast[id].first+' · ':'')+n+(d>0?' +':' −')+Math.abs(d));
 }
 if(f.clue&&!x.evidence.some(a=>a.id===f.clue)){x.evidence.push({id:f.clue,body:f.find||c.after});g.push('Clue found')}
 x.last=c.after||'';x.gain=g.join('  ·  ');x.node=c.to;
 if(f.continue)x.ending=null;
 if(f.end)x.ending=f.end;
 feelings(s,c,x);phoneAdvance(s,c,x);
 if(!c.phone&&typeof usAdvance==='function')usAdvance(s,x);
 if(!c.phone&&typeof ftStory!=='undefined')ftStory.arrive(s,x);
 return x;
}
function baseScene(s){
 const {node,who,first,p,f,r,career}=s,C=cast[who]||{},A=cast[first]||{},u=p.name,n=C.first,v=A.first,j=jobs[p.job],proof=s.evidence.length;
 const {h,t}=r[who]||{},people=eligible(p),stayed=who===first;
 const Q=(label,to,fx={},after='',icon='')=>({label,to,fx,after,icon});
 const D=(ep,bg,title,body,options,actor=who,picker=false)=>({ep,bg,title,body,options,actor,picker});
 const pick=(to,why)=>people.map(id=>{const a=cast[id];return {...Q(a.first,to,{who:id,flag:{previous:who},...(why===1?{h:1}:id===who?{t:1}:{h:1})},why===1?'':id===who?'“I was hoping you’d pick me again.”':(why===2?'You send '+n+' an honest message before you go. ':'')+a.first+' replies almost before you hit send. “See you there.”'),person:id}});
 const style=clothes[p.outfit][p.gender==='m'?1:0].toLowerCase()+(p.outfit==='c'?' jacket':p.gender==='f'&&p.outfit==='b'?' dress':'');
 const old=f.previous&&f.previous!==who?cast[f.previous].first:null;
 const stamp=(id,desc)=>({clue:id,find:desc});
 const publicLine= f.live==='joke'?'Your joke has become a meme.':f.live==='wait'?'The room heard the entire clip.':'The internet got eleven seconds before the screen went black.';
 const time=()=>f.secondKiss?'Your pulse still hasn’t slowed.':f.promise===who?'On the bridge, you promised you’d tell the truth.':f.kiss===who?'You’re still thinking about the kiss.':f.friends===who?'You’re glad you said you wanted a friend tonight.':'Your phone vibrates twice.';
 
 const whoReply=stayed?'“I’ll tell you the rest. In Bangkok. Please let me find the words first.”':'“Whatever '+v+' meant to say, you deserve to hear it uncut.”';
 const together=who&&readyAtPremiere(s);
 const kit={Q,D,pick,stamp,C,A,u,n,v,j,proof,h,t,together,stayed,old};
 if(node==='end'&&s.ending?.part===2)return D(16,'tracks',s.ending.name,[s.ending.body,s.ending.arcAfter,s.ending.jobText].filter(Boolean).join('|'),[],s.ending.person||'me');
 if(node.startsWith('arc_'))return personalArc(s,kit);
 if(node.startsWith('cross_')||['pledge','promiseCheck','rumorRoom','sides','noAnswer','makingGood','decideTogether'].includes(node))return heartsScene(s,kit);
 if(f.wrap)return busan(s,kit);
 if(['minute','overpass','wake','jetty','stayUp','envelope'].includes(node))return firstExtras(s,kit);
 switch(node){
 case 'launch':return D(1,'roof','An open microphone',
 'You’re '+u+', 27, the '+j.name.toLowerCase()+' on Last Ferry. '+j.task+'|At the launch party, the rooftop screen cuts to black. A low, distorted voice fills the air.|“'+u+'… I want one night with you where nobody calls cut.”|Every camera swings toward you.',[
 Q(j.ask,'approach',{career:1,...stamp('launch',j.find),flag:{live:'wait'}},j.find,'search'),
 Q('Pull the plug before anyone hears more.','approach',{flag:{live:'cut'}},'The screen dies. So does the music. Someone in the front row starts clapping.','bolt'),
 Q('Raise a glass. “At least buy me dinner first.”','approach',{career:1,flag:{live:'joke'}},'The crowd roars. Producer Sun quietly tells the camera operator to keep rolling.','spark')
 ],'me');
 case 'approach':return D(1,'roof','Across the rooftop',publicLine+' A folded note arrives on a tray. “I know whose voice that is. Find me.”|Six people recorded private diary entries for the film. Whose eyes do you look for?',pick('meet',1),null,true);
 case 'meet':return D(1,'roof','A familiar voice',C.intro+'|“'+C.line+'”|Then '+n+' says the words you were afraid to hear. “That was my voice. But I never said your name.”',[
 Q('“Dance with me. Let them wonder.”','note',{h:2,flag:{dance:who}},C.dance,'heart'),
 Q('“You don’t owe me an explanation. Are you okay?”','note',{t:2},'A tight breath escapes. “You’re the first person who’s asked.”','heart'),
 Q('“Who had access to those diaries?”','note',{...stamp('booth','A brass key went missing during the press rehearsal.'),career:1},'“Someone borrowed the only key this morning. It came back tied to a red ribbon.”','search')
 ]);
 case 'note':return D(1,'roof','The first lie','“I put that note on the tray. Sun told us those recordings would be destroyed after rehearsal.”|A reporter asks if you and '+n+' are secretly together. You feel a fingertip brush the fabric of your '+style+'.',[
 Q('“You’ll have to watch the movie.” Slip away together.','rain',{h:1,flag:{rumor:true}},'An hour later, your almost-answer is already a headline.'),
 Q('“It was a private recording. Please don’t share it.”','rain',{t:1,flag:{respect:true}},n+' quietly sends you a photo of two umbrellas. “Pick a color.”'),
 Q('Ask the reporter for the original press kit.','rain',{career:1,...stamp('contract','The press kit includes a bonus for an unscripted romance.')},'The reporter sends a screenshot. There’s a sponsor bonus for an “unscripted romance.”')
 ]);
 case 'rain':return D(2,'alley','Rain check',(f.rumor?'Your phone is full of heart emojis from strangers.':'Raindrops gather on the eaves of a hanok. Your phone lights up.')+'|It’s '+n+'. “I thought you might want company. We have three hours before the next call. Where shall we go?”',[
 Q('Sing badly in a private karaoke room.','sing',{flag:{date:'song'}},'You order two honey teas and find the smallest room in Jongno.','music'),
 Q('Browse the late-night bookshop together.','books',{flag:{date:'books'}},'A crew message arrives with a photo of the booth key tied to a red ribbon. You save it, then silence your phone.','book'),
 Q('Skip the date and check the studio with '+n+'.','overtime',{flag:{date:'work'}},'The wardrobe light is still on. Nobody answers when you knock.','camera')
 ],who);
 case 'sing':return D(2,'karaoke','One more song',C.sing+'|The next song is a duet. On the monitor, a pair of strangers run straight into the sea.',[
 Q('Sing the last verse inches from '+n+'’s lips.','confide',{h:2},'The applause track plays to an audience of two. Neither of you turns to look.','heart'),
 Q('Put the mic down. “What would you say if it was off?”','confide',{t:2},'The little red light fades. So does the performance.'),
 Q('Check the rehearsal playlist the crew shared.','confide',{...stamp('booth','The last booking on the booth calendar belongs to producer Sun.')},'Producer Sun is the last person on the voice booth calendar. It was booked as a “duet.”')
 ]);
 case 'books':return D(2,'books','In the margins',C.book+'|The owner turns the sign to CLOSED and gives you five minutes. Outside, the last train rattles overhead.',[
 Q('Write your number beside a favorite love poem.','confide',{h:2},'“I already have your number.” '+n+' buys the book anyway.','heart'),
 Q('Share the story of your first heartbreak.','confide',{t:2},'Halfway through, you realize you haven’t thought about your ex in months.'),
 Q('Ask the owner about the ribbon in the photo.','confide',{...stamp('booth','The studio key was returned with ribbon from a sponsor’s purchase.')},'The owner recognizes the ribbon from a set of gift boxes she wrapped for the sponsor.')
 ]);
 case 'overtime':return D(2,'studio','A light left on','You spot a pile of promotional photos. In every shot, someone has drawn a heart around your face. '+n+' picks up a draft contract. “You should see this.”',[
 Q('Keep a copy of the sponsor clause.','confide',{...stamp('contract','The studio is being paid for turning the crew’s private lives into a romance campaign.'),career:1},'A bonus is due after one confirmed relationship. The signature line is blank.'),
 Q('“Let’s go before someone catches us.”','confide',{t:1,h:1},'You hide behind a rack of coats until the guard passes. A hand finds yours in the dark.'),
 Q('Leave a warning for the rest of the crew.','confide',{t:2},'Six quiet replies come back, one after another. “Thank you.”')
 ]);
 case 'confide':return D(2,f.date==='work'?'studio':f.date==='song'?'karaoke':'books','Something to lose','“'+C.secret+'”|'+n+' steals a glance at you. “You won’t put that in your notes, will you?”',[
 Q('Put your phone away and promise.','minute',{t:2,flag:{kept:true}},'You walk home sharing a pocket for warmth. Neither of you mentions a cab.'),
 Q('“Let me tell you something I’m scared of, too.”','minute',{h:1,t:1},'You admit how badly you want this film to mean something. “I think it already does.”'),
 Q('“Let me speak to Sun for you.”','minute',{career:1,t:-1,flag:{push:true}},'“I wanted you to listen.” The way home is very quiet.')
 ]);
 case 'work':return D(3,'studio','The day shift',j.work+'|Today’s call sheet lists a new department. “Real Love Unit.” Your name is at the top.',[
 Q(j.skill,'offer',{career:2,...stamp('draft',j.proof)},j.proof,'search'),
 Q('Bring '+n+' into the room before you do anything.','offer',{t:2,flag:{team:true}},'Together you find the list of six names. All have a price beside them.'),
 Q('Pitch a fictional scene to replace the campaign.','rewrite',{career:1,flag:{alt:true}},'Sun gives you ten minutes and a very expensive camera.')
 ],'me');
 case 'rewrite':return D(3,'studio','Ten minutes','Your stand-in cancels. '+n+' offers to step in. “You’re directing. Where should I look?”',[
 Q('“At me. Like I’m the last train home.”','offer',{h:2,career:1},'For nine astonishing seconds, the whole studio holds its breath.'),
 Q('“Look right down the lens and say no.”','offer',{t:1,career:1},'One by one the crew step into frame. Everyone wants to deliver the line.'),
 Q('Film two empty chairs instead.','offer',{career:2},'One moves slightly in the breeze. You leave the sound of people laughing offscreen.')
 ]);
 case 'offer':return D(3,'studio','Terms of affection','Producer Sun slides an offer across the desk. A staged relationship through the premiere, in return for '+j.offer+'.|“Nobody has to fall in love,” Sun says. “They just have to believe you did.”',[
 Q('Take the draft to read. Don’t sign it.','reply',{career:1,...stamp('contract','The draft promises a promotion in exchange for staged dates.'),flag:{offer:'copy'}},'One paragraph gives the sponsor access to the unused voice recordings.'),
 Q('“Give the whole crew a raise instead.”','reply',{t:2,flag:{offer:'no'}},'Someone cheers behind a wall that turns out to be much thinner than it looks.'),
 Q('Agree to a photo call, subject to both of you saying yes.','reply',{career:2,flag:{offer:'pose'}},'A wardrobe assistant arrives with matching coats before you’ve left the room.')
 ],'me');
 case 'reply':return D(3,'studio','Between the racks',(f.push?'“Please don’t decide for me again.” ':f.kept?'“I trust you with this.” ':'')+'“Sun asked me first,” '+n+' admits. “I signed for one publicity still. I never agreed to the voice clip.”|'+(f.offer==='pose'?'You look down at the matching coats.':'A camera flash leaks through the curtains.'),[
 Q('“Then we tear up both offers, together.”','bridge',{t:2,flag:{deal:'tear'}},'You send matching refusals to the office. Someone there leaves you both on read.'),
 Q('“One picture, with our own caption.”','bridge',{h:1,career:1,flag:{deal:'photo'}},'You choose a photo of your shoes, pointing in opposite directions. The caption reads “Still deciding.”'),
 Q('“Why didn’t you tell me?” Walk out alone.','bridge',{t:-1,flag:{deal:'walk'}},'You spend the next hour checking your phone for an apology.')
 ]);
 case 'bridge':return D(4,'river','The night before Bangkok',(f.deal==='walk'?n+' has sent you a long apology. You read it twice.':f.deal==='photo'?'The photo sparks a ridiculous debate about your shoes.':'Your refusal has made the crew group chat unusually lively.')+'|It’s your last evening in Seoul. The rainbow fountain starts up over the Han. Who gets your spare picnic blanket?',pick('picnic',2),null,true);
 case 'picnic':return D(4,'river','Two cans of peach soda',(old?'“I don’t want to be a way of getting back at '+old+',” '+n+' says. “I’d rather be a choice.”':f.dance===who?'“I’ve been practicing.” '+n+' pulls you up for another dance. This time there’s no audience.':n+' pulls the blanket over your knees. “I saved you a seat on the flight. Is that too obvious?”')+'|Across the water a photographer raises a long lens.',[
 Q('Offer your hand under the blanket.','water',{h:2},'Fingers curl through yours where nobody can see.','heart'),
 Q('Face the camera together and ask for privacy.','water',{t:2},'The photographer lowers the camera and apologizes. You both exhale.'),
 Q('Look at the photo brief hanging from the camera bag.','water',{...stamp('ferry','The photographer has instructions to follow the crew to a ferry in Bangkok.')},'The shot list includes a kiss on a ferry in Bangkok. It even specifies a time.')
 ]);
 case 'water':return D(4,'river','A question in the dark',whoReply+'|A ribbon of green light travels across the water. “I’d like to kiss you,” '+n+' says softly. “Would that be okay?”',[
 Q('“Yes.” Meet halfway.','overpass',{h:2,flag:{kiss:who}},'Cool lips, sweet soda, the catch of a breath. The fountain stops halfway through the second kiss.','heart'),
 Q('“I want to take this slowly.” Rest your head on a shoulder.','overpass',{t:2,h:1,flag:{promise:who}},'“Slowly sounds good.” You promise each other the whole truth, even the difficult parts.'),
 Q('“Just friends tonight.” Stay for the view.','overpass',{t:2,flag:{friends:who}},'“Then as your friend I’m telling you, your soda is leaking.” You both dissolve into laughter.')
 ]);
 case 'boarding':return D(4,'river','Boarding call',time()+' A private link arrives from a number with a paper boat for a profile picture.|I have the original. Sun lied to us both.|You can listen once. Then the link disappears.',[
 Q('Ask '+v+' for permission to listen together.','ferry',{t:1,target:first,...stamp('splice','In the original, the name is missing. A sponsor’s jingle follows the last line.'),flag:{permission:true}},v+' texts “Yes.” The uncut track starts with a breath where your name should be.'),
 Q('Save the sender’s contact and let the link expire.','ferry',{t:1,flag:{sender:true}},'The paper boat appears next to a new name in your contacts. You call it “Last Ferry.”'),
 Q('Play it alone before the link vanishes.','ferry',{t:-1,target:first,...stamp('splice','You hear the uncut track and the sponsor’s jingle at the end.'),flag:{listen:true}},'Your name is missing. The sponsor’s jingle chimes over the last second of audio.')
 ]);
 default:return abroad(s,{Q,D,pick,stamp,C,A,u,n,v,j,proof,h,t,together,stayed,old});
 }
}

function abroad(s,{Q,D,pick,stamp,C,A,u,n,v,j,proof,h,t,together,stayed,old}){
 const {node,p,who,first,r,f,career}=s;
 const source=stayed?'“I was thinking about you.”':v+'’s message ends with a small, unsteady laugh. “I was thinking about you.”';
 const witnessed='Back in Yaowarat, '+(f.memento===who?'you still have '+C.gift+'.':f.supper===who?'you’re still laughing about '+C.dish+'.':'a red lantern paints your hands the color of cherries.');
 const stage=f.plan==='expose'?'You have the paper trail to show what Sun did.':f.plan==='ensemble'?'The crew have recorded a new ending together.':f.plan==='deal'?'Sun’s new cut has no private audio. Your promotion is in writing.':'The premiere has been delayed a week. You gave up your bonus to return the diaries.';
 const line=f.balcony===who?'“Can I have one more minute? I miss that balcony. I miss you.”':f.homeTalk===who?'“Remember the pin I sent you? I want to take you there.”':h>=5?'“I keep wondering what we could be when the film is over.”':t>=4?'“I trust you more than anyone on this film. What comes next?”':'“We still have a lot to learn about each other.”';
 const closing=f.public==='truth'?'The clip is taken down. Sun resigns before the morning papers arrive.':f.public==='duet'?'Every member of the crew gets a bow. For the first time, their names fill the whole screen.':f.public==='silent'?'You leave the questions unanswered. The headlines last three days.':'The producer reads the correction twice. Nobody can pretend you agreed to be in the clip.';
 const side=privateScene[who],callback=f.side==='win'||f.side==='gentle'?side.win:f.side==='quiet'?side.quietEnd:'';
 const jobText=(career>=4?j.win:j.quiet);
 const ending=(kind,solo=false)=>({end:{kind,id:kind+'-'+(solo?p.job:who),name:recordTypes[kind],person:solo?null:who,closing,jobText,side:callback,body:solo?['You buy a ticket without checking anyone else’s schedule. You take a window seat. The first sunrise over the water is yours alone.','You put your own name on the first page. For once you have no idea how the story ends. You can hardly wait to find out.','You wake before dawn to a city full of sounds you’ve never heard. You press Record and head out alone, happy.'][jobsList.indexOf(p.job)]:C[kind]}});
 switch(node){
 case 'ferry':return D(5,'pier','The other bank','The next afternoon, the crew lands in Bangkok. At dusk, Wat Arun glows across the river.|'+C.pier+'|Your call sheet says “Kiss, 18.20.” The actors’ scene wrapped three hours ago.',[
 Q('Take the public ferry with '+n+' instead.','boat',{h:1,flag:{boat:true}},'The film crew recedes into the crowd. You are two ordinary passengers.'),
 Q('Find the person holding the second camera.','boat',{career:1,...stamp('ferry','The sponsor hired extras to pretend they caught a kiss on camera.')},'A student shows you a day rate and a list of instructions. Twelve “fans” have been paid to stand on the boat.','search'),
 Q('Stage a scene with two empty seats.','boat',{t:1,career:1},'The assistant director laughs. By the time Sun can object, the ferry is moving.')
 ]);
 case 'boat':return D(5,'pier','The missing name',(f.listen?'You confess to listening alone. “I wish you’d asked,” '+v+' says. ':f.permission?'The original recording is still in your head. ':'')+(stayed?'At the rail, '+v+' finally explains.':'A private message arrives from '+v+'.')+'|“The prompt in the booth was simple. Say what you’d never dare to say. I recorded that line the night '+A.memory+'. '+(stayed?'I meant it.”':'I never sent it.”')+'|'+source,[
 Q(stayed?'“I wanted it to be me.”':'“You mattered to me, too.”','wake',{target:first,h:2,flag:{answer:'yes'}},stayed?'A palm settles over your heart, as if to check.':'Three little dots appear, disappear, then return. “Maybe there’s still time.”','heart'),
 Q(stayed?'“Let’s see who we are without a camera.”':'“I’m getting close to someone else.”','wake',{target:first,t:2,flag:{answer:'time'}},'“Thank you for telling me the truth.” For the first time, the voice sounds at peace.'),
 Q('“Who gave Sun the recording?”','wake',{career:1,flag:{answer:'case'},...stamp('splice','Sun used a fake permission form to collect the diaries from the booth attendant.')},'“The booth attendant thought we’d signed release forms. We hadn’t.”')
 ],first);
 case 'reel':return D(5,'pier','An impossible choice','Bee, the production assistant, sends you a clip. '+(f.sender?'Her profile photo is the paper boat. ':'')+'The trailer uses all six diaries.|I put your name into the first edit. Sun said it was a private test.|If you tell them it was me, I’ll never work again.',[
 Q('Protect Bee. Ask for the instructions in writing.','supper',{t:1,...stamp('proof','Sun ordered Bee to splice your name into an anonymous diary and publish the test.'),flag:{bee:'safe'}},'Bee sends the email, including the instruction to film your reaction.'),
 Q('Get all six people to sign a joint complaint.','supper',{t:2,flag:{bee:'crew'}},'You have six signatures by midnight. One is in bright purple eyeliner.'),
 Q('Bring the clip to the studio head.','office',{career:2,flag:{bee:'studio'}},'You’re offered a private meeting. Sun is already there.')
 ]);
 case 'office':return D(5,'hotel','The price of a favor','“Give me a name and I’ll pull the trailer,” the studio head says. Sun keeps turning a wedding ring around and around.',[
 Q('Name Sun as the person in charge.','supper',{career:-1,t:1},'The meeting ends abruptly. In the corridor Bee squeezes your hand.'),
 Q('Show the call sheet but cover Bee’s name.','supper',{...stamp('proof','A signature from the studio head proves the fake candid shoot was approved.')},'The studio head goes very quiet at the sight of her own signature.'),
 Q('Ask them to record that promise first.','supper',{career:1},'Nobody will go on record. You now know exactly how much that promise is worth.')
 ],'me');
 case 'supper':return D(6,'market','Dinner after midnight','A free evening in Yaowarat. A tuk-tuk rattles by, trailing music. '+(stayed?'Your phone fills with dinner invitations.':v+' sends a simple “Dinner?” So does '+n+'.')+'|Who do you want beside you for the last nights of the shoot?',pick('order',3),null,true);
 case 'order':return D(6,'market','Under red lanterns',C.night+'|'+(old?'“I know about '+old+'. Can we start fresh?”':f.kiss===who?'“I’ve been thinking about the bridge. Have you?”':'“We’ve got until sunrise. Where to?”'),[
 Q('Go to the flower market and buy each other a gift.','flowers',{flag:{memento:who}},'At Pak Khlong Talat the air is thick with roses and wet leaves.'),
 Q('Talk your way into a closed kitchen.','kitchen',{flag:{supper:who}},'A chef with a soft spot for movie people tosses you an apron.'),
 Q('Follow the sponsor’s assistant into the crowd.','trail',{flag:{trail:true}},'You keep a table between you and the assistant all the way down the street.','search')
 ]);
 case 'flowers':return D(6,'flowers','Something to keep',n+' buys you '+C.gift+'.|“Your turn. What did you get me?”',[
 Q('A single rose. Kiss the inside of a waiting wrist.','personal',{h:2,flag:{['gift_6_'+who]:'rose|'}},'Your lips brush warm skin. For a moment neither of you remembers the question.','heart'),
 Q('Potted jasmine for the next place you call home.','personal',{h:1,t:1,flag:{['gift_6_'+who]:'jasmine|'}},'“You’re going to have to come over and water this.”'),
 Q('Two peony bouquets. One is for Bee.','personal',{t:2,career:1,flag:{['gift_6_'+who]:'peonies|'}},'Bee’s thank-you selfie comes with a promise to speak up at the premiere.')
 ]);
 case 'kitchen':return D(6,'kitchen','A recipe for two','Together you make '+C.dish+'. A spoon hovers in the air between you. “Careful,” '+n+' says. “It’s hot.”',[
 Q('“I know.” Keep eye contact and taste it.','personal',{h:2},'A shy grin. A second spoonful. This one you feed to '+n+'.','heart'),
 Q('Pack a plate for the night crew.','personal',{t:2,career:1},'The crew text back a photo of a perfectly clean plate.'),
 Q('Trade childhood stories while you wash up.','personal',{t:1,h:1},'By the time you run out of dishes you know each other’s most embarrassing nicknames.')
 ]);
 case 'trail':return D(6,'market','The paper envelope','The assistant hands a photographer an envelope with your name on it. “What do you think is inside?” '+n+' whispers.',[
 Q('Ask the photographer directly.','personal',{career:1,...stamp('receipt','A receipt ties the paid “fans” directly to the studio.')},'The photographer hands you a receipt. They haven’t been paid either.'),
 Q('Ask '+n+' to distract the assistant while you talk.','personal',{t:1,...stamp('receipt','Sun’s shot list included two different versions of your future breakup.')},'You get a copy of the shot list. A breakup is scheduled for November.'),
 Q('Let them go. Pull '+n+' onto the dance floor.','personal',{h:2},'A passing band is playing a love song. You stay for the encore.')
 ]);
 case 'personal':{
 const a=privateScene[who];
 return D(6,a.bg,a.title,a.opening+'|'+a.problem,[
 Q(a.quiet,'promise',{t:2,flag:{side:'quiet'}},a.reply,'heart'),
 Q(a.action,'risk',{flag:{side:'risk'}},'“You really mean it?” '+n+' asks. You roll up your sleeves.','spark'),
 Q('Give '+n+' space to decide. Stay nearby.','promise',{t:1,flag:{side:'space'}},'Twenty minutes later a text arrives. “Thank you for letting me do this my way.”')
 ]);
 }
 case 'risk':{
 const a=privateScene[who];
 return D(6,a.bg,'One chance',a.task,[
 Q(a.direction,'promise',{career:2,flag:{side:'win'}},a.result,'clap'),
 Q('“Come here first. Let me steady your nerves.”','promise',{h:2,t:1,flag:{side:'gentle'}},'You touch foreheads and breathe together. When you let go, '+n+' knows exactly what to do.','heart'),
 Q('Offer your place to a junior crew member.','promise',{t:2,flag:{side:'quiet'}},'Bee steps forward, her face suddenly bright with possibility. The two of them get right to work.')
 ]);
 }
 case 'promise':return D(6,'market','What we call this',witnessed+'|“'+C.fear+'”|A courier hands you an envelope. Inside are two hotel keys and a note promising “a perfect last night.”',[
 Q('“Come to my room, just to talk.” Choose a different room.','knock',{t:2,flag:{room:'talk'}},'The desk clerk swaps the keys. You order tea for two.'),
 Q('“I’d love a date. Let’s plan our own.”','knock',{h:2,flag:{room:'date'}},'You hand the keys back and ask for a room with a balcony.','heart'),
 Q('“No more set-ups. Meet me in the lobby.”','knock',{career:1,flag:{room:'lobby'}},'You return the keys. The night manager looks relieved.')
 ]);
 case 'knock':return D(7,'hotel','A room with a view',(f.room==='lobby'?'From the hotel lounge balcony, you watch the boats.':f.room==='talk'?'The tea is going cold on the windowsill.':'A breeze lifts the curtains as you open the balcony doors.')+'|'+n+' shows you an offer from Sun. “They’ll save my job if I tell the press the whole thing was your idea.”|“I said no. I’m still scared.”',[
 Q('“I’m scared too.” Reach for a hand.','closer',{h:1,t:2},'The fingers folded around yours are trembling a little.'),
 Q('“Did they put that in writing?”','closer',{...stamp('proof','A message from Sun asks a witness to blame you for the entire campaign.'),career:1},'A screenshot goes straight to your inbox. “I had a feeling you’d want it.”'),
 Q('“I need a moment alone.”','envelope',{flag:{intimacy:'space'}},n+' leaves you with the view and a promise to answer on the first ring.')
 ]);
 case 'closer':return D(7,'hotel','When the city goes quiet',(f.friends===who?'“I remember what you said at the bridge. I’m still happy to be your friend.”':f.kiss===who?f.secondKiss?'“I think we owe that bus driver an apology.”':'“I’d like to pick up where we left off by the Han.”':'“We could stay here until the river turns gold.”')+'|You’re shoulder to shoulder. '+n+' turns, close enough that you feel a warm breath on your cheek. “What do you want, '+u+'?”',[
 Q('“Kiss me.” Wait for a yes.','stayUp',{h:2,flag:{intimacy:'kiss'}},'“Yes.” A hand cups your jaw. The kiss starts softly, then deepens until you’re both breathless, laughing against each other’s lips.','heart'),
 Q('“Hold me. That’s all I need tonight.”','stayUp',{t:2,h:1,flag:{intimacy:'hold'}},'You settle into a slow, steady heartbeat. The city goes on glittering without you.'),
 Q('“I’d rather stay friends.”','envelope',{t:2,flag:{intimacy:'friends'}},'“Then help me finish these very expensive peanuts.” The tension breaks into laughter.')
 ]);
 case 'call':return D(7,'hotel','The last edit','At two in the morning, Bee calls. “Sun just locked the trailer. The premiere is in six days. What do we do?”|You have '+proof+' of 8 clues, '+t+' trust with '+n+' and '+career+' career points.',[
 proof>=3?Q('Send the evidence to an independent reporter.','premiere',{career:2,flag:{plan:'expose'}},'Bee checks the article for private details before it runs. The studio pulls the trailer at dawn.','search'):null,
 t>=4||f.bee==='crew'?Q('Ask everyone to film a replacement together.','premiere',{h:f.intimacy==='friends'?0:1,t:1,flag:{plan:'ensemble'}},'For six hours, everybody works for free. At sunrise, the actors refuse to attend unless the new cut screens.'):null,
 career>=3?Q('Use your promotion to negotiate a clean edit.','premiere',{career:1,flag:{plan:'deal'}},'The studio accepts. Bee makes them delete the diaries while she watches.'):null,
 Q('Give up your bonus to stop the screening.','premiere',{career:-1,t:1,flag:{plan:'delay'}},'The delay buys enough time for Bee to get the recordings back.'),
 Q('Call an emergency crew meeting.','vote',{},'Twelve sleepy faces appear on your laptop. Someone is still in a face mask.')
 ].filter(Boolean));
 case 'vote':return D(7,'hotel','The deciding vote','Half the crew want to walk. The others have rent due. Bee turns the laptop toward you. “What can you give us before sunrise?”',[
 Q('“A cut we can all sign off on.” Work through the night.','premiere',{career:1,t:1,flag:{plan:'ensemble'}},'You film a new ending in the hotel lift. Everyone gets a veto. Nobody uses it.'),
 Q('“My share of the bonus.” Buy the team more time.','premiere',{t:2,career:-1,flag:{plan:'delay'}},'Your bank account aches. By the end of the week, the recordings are safe.')
 ],'me');
 case 'premiere':return D(8,'cinema','The question everyone asks',stage+'|Back in Seoul, a reporter catches you on the red carpet. “That recording with your name in it, '+u+'… was any of it true?”|'+n+' is waiting in the wings.',[
 proof>=3?Q('Show the timeline and protect the private words.','curtain',{career:1,t:1,flag:{public:'truth'}},'The room watches the timestamps line up. Sun’s microphone goes quiet.'):null,
 Q('Pass the microphone down the whole row.','curtain',{t:2,flag:{public:'duet'}},'Starting with Bee, each person describes one thing they chose to share.'),
 Q('“Ask the producer who put my name in it.”','curtain',{career:1,flag:{public:'sun'}},'The studio head walks onstage with a signed statement.'),
 Q('Smile and slip out through the side door.','curtain',{h:f.intimacy==='friends'?0:1,flag:{public:'silent'}},'Someone is holding the door open. You’d know that hand anywhere.')
 ].filter(Boolean),'me');
 case 'curtain':return D(8,'cinema','After the credits',closing+'|'+(f.intimacy==='friends'?'“Best friend privileges include stealing your popcorn, right?”':f.pledged==='yes'&&!f.honored?'“I waited for you. I’m willing to try a date, but I need time before we make another promise.”':!together?'“I like you. I’d like to find out what we’re like away from all this first.”':line)+'|The house lights come up. For once, nobody is pointing a camera at you.',[
 ...(f.intimacy==='friends'?[]:[
 together?Q('“I want an ordinary life with you.”','end',ending('vow'),'','heart'):null,
 Q(h>=3?'Ask '+n+' out again. Take it slowly.':'Ask for one date, away from the set.','end',ending('later'),'','heart')]),
 Q('Keep '+n+' in your life as a friend.','end',ending('friend')),
 Q('Leave one last message and say goodbye.','end',ending('away')),
 Q('Take the next job on your own terms.','end',ending('solo',true))
 ].filter(Boolean));
 case 'end':return D(8,'cinema',s.ending.name,[s.ending.body,s.ending.side,s.ending.jobText].filter(Boolean).join('|'),[],s.ending.person||'me');
 default:throw Error('Missing story scene '+node)
 }
}


// The crew's silent film. Existing saves without these scenes use the original two-cup take.
const stills={
 cups:['two paper cups in the rain','One tips on its side. A hand comes back for it just before the film runs out.'],
 shadows:['two shadows on a wall','The shadows lean in. For three frames, they share a single heartbeat.'],
 door:['a door held open','Nobody steps through it. The strip ends on a hand still holding the door.']
};
const wishes={
 stay:'I want someone to stay past the good part.',
 choose:'I want to know what I’d choose if nobody needed me.',
 see:'I want to be seen by someone who knows when to look away.'
};
const quietTake={
 jiho:['Jiho ducks under the awning. “I’ve spent my whole life waiting for somebody to tell me where to stand.” He edges closer. “Can I try here?”','Jiho misses his mark by a mile. You feel his smile against your temple. He stays there for the whole take.'],
 mira:['Mira shields the lens with her hand. “One rule. You get one take, and if I laugh, you have to laugh too.”','Mira gets the hiccups. You’re so close you can feel each one, and then neither of you can stand up straight.'],
 doy:['Doyun feeds the film into the gate. “Here.” He guides your fingers to the spool. “Feel that? Now you can load one in the dark.”','His fingertips travel up your wrist. “There’s a second lesson, if you want one.” You forget how to count to ten.'],
 haeun:['Haeun drapes her jacket over the camera to keep the rain off it. Underneath, you’re close enough to count the tiny gold pins in her cuff.','You feel a brush of hair against your jaw. Haeun whispers, “I’m going to want this jacket back with you still in it.”'],
 niran:['Niran brought a snack for the walk back. The two halves of the warm bun are decidedly unequal. He hands you the bigger one.','Niran steals a bite from your half. You reach for his. He brings it to your lips, and for a moment you both forget the rain.'],
 mali:['Mali peers at the little camera. “Silent movie?” She takes a pencil from her bag. “Then I’m doing live accompaniment.”','She taps out a waltz on your shoulder. By the time the reel stops, the two of you have danced halfway down the alley.']
};
const nights={
 jiho:['Jiho tries to get a glass of water without letting go of your hand. It takes three attempts and a very wet sleeve.','“You’ll have to come with me to the sink. I’m not ready to let go.”'],
 mira:['Mira traces a crescent moon on the misted glass. Under it she writes both your initials and immediately blushes.','“I can take a kiss in front of two hundred extras. Why am I suddenly shy?”'],
 doy:['Doyun lifts both hands to frame the view. When you lean sideways he adjusts the frame until you’re back in it.','“I’m trying to imagine this place after you leave.”'],
 haeun:['A button has come loose at your collar. Haeun slips a needle out of her cuff, then lays it down.','“I keep finding little jobs to do so I can stay next to you.”'],
 niran:['Niran has saved one perfectly ripe piece of mango. He puts it on the windowsill between you, along with two forks.','“I’m officially out of things to feed you. Can I stay anyway?”'],
 mali:['Mali takes off her headphones and puts them into your hands. The cushions are still warm from her cheeks.','“I wanted to remember exactly what this feels like. I almost reached for Record out of habit.”']
};
function firstExtras(s,{D,Q,n,u,who=s.who,v}){
 const {node,f,first}=s,shot=stills[f.shot||'cups'],a=quietTake[who],b=nights[who];
 switch(node){
 case 'minute':return D(2,'alley','Sixty seconds of rain',
 'On the way back, Bee, a production assistant, lends you a battered Super 8 camera. The six diary keepers are each filming a silent minute for a private crew screening. You get the seventh.|'+a[0],[
 Q('Film your shadows. “Come a little closer.”','work',{h:2,flag:{shot:'shadows'}},a[1],'heart'),
 Q('Set down two paper cups and let the rain direct.','work',{t:1,flag:{shot:'cups'}},'The wind knocks one over. '+n+' reaches out to rescue it. You decide to keep that part.'),
 Q('Film the open door. Leave the ending up to the audience.','work',{career:1,flag:{shot:'door'}},'“How do you know if someone comes back?” You rewind the empty spool. “You don’t.”','film')
 ]);
 case 'overpass':{
 const switched=first!==who;
 const tender=f.kiss===who;
 return D(4,'river',switched?'The person you left behind':'The walk back',
 switched?'Your phone lights up with a picture of '+shot[0]+'. '+v+' has seen the developed film.|“I know you’re with '+n+'. I keep trying to write something generous. I’m doing a lousy job.”|'+n+' offers you a little privacy.':
 'Bee sends a still from your silent minute. There it is, '+shot[0]+'.|'+(tender?'“I just kissed you and all I can think about is whether I get to do it again.”':f.promise===who?'“Can I tell you the first difficult thing? I’m much better at leaving than being left.”':'“Want to hear the worst part of being my friend? I’m a menace on long flights.”'),switched?[
 Q('“I won’t keep you waiting for me.”','boarding',{target:first,t:2,flag:{triangle:'clear'}},'“It stings. But now I know what to do with my spare boarding pass.”'),
 Q('“I still have feelings for you.” Tell '+n+' too.','boarding',{target:first,h:2,flag:{triangle:'open'}},n+' takes the news quietly. “I can work with honest. I can’t live on maybe.”'),
 Q('Put the phone away. You’re here with '+n+'.','boarding',{h:1,flag:{triangle:'unread'}},'By the time you look again, the message has been unsent.')
 ]:[
 tender?Q('“Yes.” Pull '+n+' back by the sleeve.','boarding',{h:2,flag:{secondKiss:true}},'The second time, you get to feel the smile just before your mouths meet. You miss the last bus.','heart'):
 Q('“Then sit next to me all the way to Bangkok.”','boarding',{t:1,flag:{seat:who}},'Two boarding passes appear. “Window or aisle?”'),
 Q('Tell '+n+' what scared you about the recording.','boarding',{t:2,flag:{frank:true}},'You admit you’re afraid nobody will ever believe you if you fall for someone for real. “I will.”'),
 Q('Save the still and check the lab stamp.','boarding',{career:1,flag:{lab:true}},'The print shop stamps every frame with a tiny violet fish. You draw one on the back of your ticket.','search')
 ]);
 }
 case 'wake':{
 const split=who!==first;
 return D(5,'pier',split?'Two names on the screen':'Under the ferry bell',
 split?(f.triangle==='open'?'You warned '+n+' that things felt unfinished. ':f.triangle==='clear'?'You thought you’d already said goodbye. ':'')+n+' sees the name on your phone. “If I step away, will you go after '+v+'?”|The ferry noses into the pier. In the crush of passengers you catch sight of '+v+' waiting on the other side.':
 (f.seat===who?'On the flight you fell asleep on the same tiny pillow. Now you’re wide awake. ':'')+'The last of the paid crowd gets off. '+n+' waits at the foot of the ramp. “If we had met on this boat today, with no cameras and no history, what would you have said to me?”',split?[
 Q('Go straight to '+v+'. “Five minutes. Just us.”','jetty',{who:first,flag:{leftAtPier:who}},n+' steps aside to let you through. You wish it didn’t feel so much like a goodbye.'),
 Q('“I’m staying.” Step off the boat with '+n+'.','reel',{t:2,flag:{choiceAtPier:who}},'You don’t turn around when you hear someone call your name.'),
 Q('“I owe both of you some honesty.” Talk together.','reel',{t:1,flag:{choiceAtPier:'all'}},'Three people sit on a curb for twenty awkward minutes. It’s a relief to be a little ridiculous together.')
 ]:[
 Q('“Can I stay on until you ask for my number?”','reel',{h:2},'“Terrible news.” '+n+' waves to the deckhand. “This is a very short crossing.”','heart'),
 Q('“You look a little lonely. Want to talk?”','reel',{t:2},'You ride back across the river and learn what '+n+' does on a bad day. The answer now includes calling you.'),
 Q('“Do you see the same people following us?”','reel',{career:1},'Two extras have stayed behind, waiting to collect their money. One is trying to reach Bee.')
 ]);
 }
 case 'jetty':return D(5,'pier','Five minutes',
 v+' walks you to a shaded bench. A line of water darkens the wood beneath your cold drinks.|“I wanted you to come over. Now I’m terrified I’m just the person you feel sorry for.”',[
 Q('“I came because I missed you.”','reel',{h:2,flag:{choiceAtPier:who}},'A tentative hand turns palm up on the bench. You set yours into it.','heart'),
 Q('“Then let’s be friends first. No guessing games.”','reel',{t:2,flag:{choiceAtPier:'all'}},'You stay on the bench an extra minute, watching the boats ease out.'),
 Q('Go back to '+cast[f.leftAtPier].first+'. Say why.','reel',{who:f.leftAtPier,t:1,flag:{choiceAtPier:f.leftAtPier}},'You arrive out of breath. “Next time,” comes the answer, “let me come with you.”')
 ]);
 case 'stayUp':return D(7,'hotel','Five minutes to two',b[0]+'|'+b[1],[
 ...(f.intimacy==='kiss'?[Q('“Stay a little longer.” Lean in for another kiss.','envelope',{h:2,flag:{balcony:who}},'“I’d like that.” A thumb traces your lower lip. This time the kiss is slow enough for the glass to mist over.','heart')]:[]),
 Q('“Will you tell me something you love about home?”','envelope',{t:2,flag:{homeTalk:who}},'You trade directions to the places you go when you’re homesick. There’s a new pin in your map.'),
 Q('Share the view, your fingers loosely entwined.','envelope',{h:1,t:1},'When a barge slips behind the bend, you make the same wish without saying it aloud.'),
 Q('“I need a quiet moment before I sleep.”','envelope',{t:1},'“Of course.” The door shuts gently behind '+n+'.')
 ]);
 case 'envelope':return D(7,'hotel','A letter to next year',
 (f.intimacy==='friends'?n+' helps finish the peanuts. ':'')+'Bee delivers a blue tin marked SEVEN MINUTES. Inside you find your film of '+shot[0]+'. Everyone gets to add a handwritten title card.|For the crew’s eyes only, one year from now. What do you write?',[
 ...Object.entries(wishes).map(([id,line])=>Q('“'+line+'”','call',{flag:{wish:id}},'You sign the card. Bee winds red thread around the tin seven times and seals it with a blob of wax.','pen'))
 ],'me');
 }
}

// The same person can be a new crush, an old love or a friend.
// Each half of the evening leaves an object or a phrase to bring back later.
function dateScene(s,{D,Q,C,n,u}){
 const {node,who,f}=s;
 const friends=f.tone==='friend';
 const steady=f.partner===who&&f.wrap==='vow'&&f.tone==='love';
 const tender=(romance,friend)=>friends?friend:romance;
 const pace=(old,slow,newLove)=>steady?old:f.tone==='slow'?slow:newLove;
 const bond=friends?{t:1}:{h:1};
 const beach=(title,body,options)=>D(10,'beach',title,body,options);
 const inn=(title,body,options)=>D(13,'inn',title,body,options);
 const fork=(label,path,after,reward={})=>Q(label,'date_'+path,{...reward,flag:{shorePath:path}},after);
 const souvenir=(label,item,after,reward=bond)=>Q(label,'date_tide',{...reward,flag:{keepsake:item}},after);
 const word=(label,shoreWord,after,reward=bond)=>Q(label,'dispatch',{...reward,flag:{shoreWord}},after);
 const open=(label,stormPath,after)=>Q(label,'date_'+stormPath,{flag:{stormPath}},after);
 const turn=(label,after,reward={t:1})=>Q(label,'date_window',reward,after);
 const finish=(label,close,after)=>Q(label,'knell',{flag:{close},...({kiss:{h:2},stay:{t:1,h:1},friend:{t:2}}[close])},after,close==='friend'?'':'heart');

 if(node==='shore'||['date_play','date_walk','date_tide'].includes(node)){
  switch(who){
  case 'jiho':
   if(node==='shore')return beach('A terrible disguise',
    'On the promenade Jiho slips on a pair of glasses with a rubber nose. A group of students immediately points at him.|“Quick. There’s a photo booth and a very long stretch of sand. How fast can you run?”',[
     fork('Pull him behind the photo booth curtain.','play','Jiho can barely fit his knees inside. The machine wants to know if you’re a party of six.'),
     fork('“Last one to the water buys ice cream.”','walk','He breaks into a sprint. A very short dog beats you both.'),
     fork('Let the students speak.','walk','“You dropped your wallet, sir.” Jiho takes his wallet and walks straight toward the sea.',{t:1})
    ]);
   if(node==='date_play')return beach('Four flashes',
    'Jiho selects the most expensive border, a row of cartoon potatoes. Three flashes catch him doing his most famous death scenes.|“Last frame, '+u+'. Give me a direction.”',[
     souvenir(tender('“Look at me the way you do when I’m not looking.”','“Pretend you’ve just tasted your own cooking.”'),'a strip of potato photos',tender('He turns to you. You spend the next ten minutes looking at his eyes in a picture the size of a stamp.','His face is so stricken you have to sit down. You keep the strip.')),
     souvenir('“Take off the nose. Just breathe.”','a strip of four portraits','A little crease between his eyes disappears. “Could I have the other copy?”',{t:1}),
     souvenir('Duck out. Let the potatoes take the spotlight.','a photo of an empty booth','The empty frame looks like a tiny theater. Jiho signs the back as an understudy.',{career:1})
    ]);
   if(node==='date_walk')return beach('The wrong audience',
    'A little dog delivers a stick to Jiho and waits expectantly. Jiho gets down on one knee and delivers a devastating monologue about loss.|The dog drops a second stick.',[
     souvenir('Read the part of the unfaithful dog.','a tiny piece of driftwood','You get as far as “I met a spaniel” before Jiho falls backward onto the sand. You pocket the stick.'),
     souvenir('Ask for the story behind the speech.','a pale driftwood twig','“My grandmother wrote it for my first audition.” He draws her house with the twig, then gives it to you.',{t:1}),
     souvenir('Give the dog a proper chase.','a mint ice cream wrapper','An hour later, shoes in hand, you split a mint ice cream while the dog sleeps on its owner’s lap.')
    ]);
   return beach('Off the clock',
    tender(pace('“Remember that lunch with my grandmother? I was so nervous I ate the paper under the bun.”','“I keep trying to think of a casual way to ask for a second evening.”','“I know a place that serves breakfast all night. The owner thinks I’m a dentist.”'),'“Thursday rehearsals are getting harder. How’s your pirate?”')+
    '|Jiho is tracing a word in the sand. “What would you say if I asked for a whole month off?”',[
     word(tender('“Save a Tuesday for me. Wear the nose.”','“Tuesdays. Pirate lessons.”'),'Tuesday','He puts a repeating appointment in his calendar. The alert sound is a duck.'),
     word('“What’s the first thing you’d do?”','sleep','“Sleep.” He looks startled at how badly he wants it.',{t:2}),
     word('“I’ll teach you to dance before you go back.”','dance',f.dance===who?'He still remembers your first three steps on the rooftop. The fourth remains a problem.':'The first lesson costs you a sandal. He wades in and retrieves it.')
    ]);
  case 'mira':
   if(node==='shore')return beach('The moon’s understudy',
    'Mira has bought a roll of paper tickets and a fat blue marker. On one ticket she writes ADMIT TWO. She tears it off with her teeth.|“Welcome to the smallest theater in Busan. What’s playing?”',[
     fork('“A heist. We’re stealing the bridge.”','play','Mira pulls her hood up and assigns you the getaway bicycle.'),
     fork('“A ghost story. Tell it by the water.”','walk','She leads you to the tide line and slips off her shoes.'),
     fork('“Something from your childhood.”','walk','“I know just the one. You have to take your shoes off for it.”',{t:1})
    ]);
   if(node==='date_play')return beach('Partners in crime',
    'Mira pinches the far end of the bridge between two fingers. “It’s smaller than I expected.”|A patrol car crawls by. A terrible fit of giggles seizes you both. “Hide the evidence!”',[
     souvenir(tender('“In my pocket.” Guide her hand into yours.','“Swallow it!” Mime a terrible stomachache.'),'a paper ticket stamped with a blue moon',tender('“Excellent hiding place.” Her hand stays in your pocket long after the siren fades.','Mira solemnly diagnoses you with a suspension bridge. She writes the prescription on your ticket.')),
     souvenir('Fold the ticket into a safe.','a folded paper safe','She draws a tiny combination dial on the paper. You both pick the same four digits.',{t:1}),
     souvenir('Write the sequel on the back of your ticket.','a ticket for the sequel','You call it The Bridge Strikes Back. Mira immediately demands a speaking role.',{career:1})
    ]);
   if(node==='date_walk')return beach('The barefoot ghost',
    '“Mum made this up. A ghost goes to the beach every night and steals one shoe from anyone who’s about to leave.”|Mira looks down. One of her shoes is gone. You spot the bulge under her coat. “What does the ghost want?”',[
     souvenir('“Company. Let’s invite her to sit.”','a ticket for three','You make room. Mira writes out a third ticket. The two of you sit with the empty space between you.',{t:2}),
     souvenir('“A matching pair.” Surrender one of yours.','a tiny cardboard slipper','She produces a second shoe with a flourish, then folds a replacement out of the ticket.'),
     souvenir('“An ending.” Ask how her mother finished it.','a ticket with a little ghost on it','“She always fell asleep before me.” Mira smiles. “I got to make up the end.”',{t:1})
    ]);
   return beach('House seats',
    tender(pace('Mira draws two moons, the way she signed your housewarming menu.','She checks your expression before she draws a second moon.','Mira draws a second moon and nudges it up against the first.'),'Mira appoints you artistic director of the theater. The salary is a packet of shrimp crackers.')+
    '|“I’m working on a comedy. Every time I tell someone, they ask if I’ve stopped missing my mother.”',[
     word('“What made her laugh?”','hiccups','“Hiccups during a serious speech.” Mira demonstrates a royal abdication. You nearly choke.',{t:2}),
     word(tender('“Can I audition for the love interest?”','“Can I play the villain?”'),'audition',tender('“You’re overqualified.” She taps the marker against your knee, leaving a crescent of blue.','“Evil laugh, please.” She hires you before the second cackle.')),
     word('“Start with this evening. I’ll waive my fee.”','comedy','She writes the first line on her forearm so the wind can’t steal it.',{career:1})
    ]);
  case 'doy':
   if(node==='shore')return beach('Local knowledge',
    'Doyun points to a little booth on the promenade. “Dad used to fix cameras in there. I was in charge of cleaning the glass.”|He reaches into his bag. “I brought his old slide viewer. There’s still one slide stuck in it.”',[
     fork('Help him ease the slide free.','play','A bent paper clip, a held breath, a click. A square of sky slips into your palm.'),
     fork('Walk along the beach and find the exact view.','walk','Doyun holds the viewer up to the fading light. “My dad was a lot shorter than I remember.”'),
     fork('“Can we look at it together first?”','play','You pass it back and forth. A dog, two towels, a blue sky. A child in a yellow raincoat.',{t:1})
    ]);
   if(node==='date_play')return beach('Out of frame',
    'At the edge of the slide, the sleeve of a yellow raincoat. “That’s me,” Doyun says. “I thought he missed the shot.”|Then you notice a reflection in the shop window. His father is holding a little boy on his shoulders.',[
     souvenir('Show him where his father’s hand rests.','a paper frame from the slide viewer','“Right over my ankle.” His thumb stays on the glass until the square fogs up.',{t:2}),
     souvenir('Draw the two of them on a café napkin.','a napkin sketch','“Dad will love that you gave him hair.” He takes a photo of your drawing and sends it.'),
     souvenir('Help him make a little frame for the slide.','a spare paper frame','“One for the shop and one for you.” You spend a long time trimming the corners.',{career:1})
    ]);
   if(node==='date_walk')return beach('Six steps left',
    'Doyun slips off his shoes and crouches in the sand. The old lamppost on the slide lines up exactly with the real one.|“All these years and I can still find the spot.” He offers you the viewer. “What’s changed?”',[
     souvenir(tender('“There’s a very handsome man in the way.”','“The local guide is missing his shoes.”'),'a brass token from the old booth',tender('His ears go pink. He digs out an old brass token. “Your fee for the compliment.”','He pays you a brass token to retrieve his shoes. The tide has beaten you to one of them.')),
     souvenir('Point out the little café where the shop stood.','a café loyalty card','Inside, the owner remembers him. She hands you a loyalty card with twenty years of stamps already filled in.',{t:1}),
     souvenir('Show him the new lights on the bridge.','a postcard of the bridge','You buy the brightest postcard from a stand and he marks your spot with a pinprick.')
    ]);
   return beach('The way home',
    tender(pace('“I know where I want to put print number six. Above my father’s workbench.”','“I’ve never brought anyone here on purpose,” he admits.','He turns to you. “This is the part where I hope you like my hometown.”'),'“If Dad asks, I was a model employee.” You’ve seen the state of the glass on the viewer.')+
    '|His father texts. Is the sea still there?',[
     word('Help Doyun send back the sound of the waves.','waves','A voice message comes back. His father is doing a pretty good impression of a gull.',{t:2}),
     word('“Tell him to come check himself next time.”','invitation','His father sends a single thumbs-up, followed by a very detailed lunch order.'),
     word('“Say the tide stole it.”','tide','Doyun types your answer with a straight face. His father replies, Again?')
    ]);
  case 'haeun':
   if(node==='shore')return beach('A small emergency',
    'A paper kite lands on Haeun’s head. A woman sprints up, apologizing. Her retirement gift from the office has survived exactly one flight.|Haeun pulls a tiny sewing kit from her pocket. “Thank goodness. I was in danger of having a day off.”',[
     fork('“Pass me the needle. I’ll do the repair.”','play','Haeun puts on her glasses. “I’d like to observe this historic occasion.”'),
     fork('“Can we borrow it for a test flight?”','walk','The owner hands you the reel. Two strips of tape later you’re in business.'),
     fork('Sit with her and untangle the tail.','play','The long silk tail is embroidered with the names of everyone in the office.',{t:1})
    ]);
   if(node==='date_play')return beach('Running stitch',
    'Haeun spreads the kite across your knees. You thread the needle on the third try. “What shall we put over the tear?”|The owner calls out, “Anything except the company logo!”',[
     souvenir('Sew a little door for her escape.','a scrap of blue kite silk','Haeun stitches a brass doorknob in yellow thread. You keep the blue offcut.'),
     souvenir('Ask the owner to sign her own kite.','a bobbin of green thread','Haeun sews over the signature in green. The owner asks you both to sign the tail.',{t:2}),
     souvenir(tender('“Two hearts. Can you guide my hands?”','“A terrible drawing of our boss.”'),'a piece of red ribbon',tender('Her fingers slide under yours. Your first heart comes out very crooked. “I like that one,” she whispers.','The owner laughs until her mascara runs. Haeun hands you the extra ribbon.'))
    ]);
   if(node==='date_walk')return beach('Permission to fly',
    'Haeun races down the sand. The kite climbs so quickly she almost trips over her own feet.|“I used to think I’d be a pilot!” she shouts. “Then I saw the uniform and got distracted!”',[
     souvenir('Give her the reel and let her steer.','a loop of kite string','The owner cuts you a piece of string for luck. Haeun steers the kite in a perfect circle.',{t:1}),
     souvenir('Race her back to the owner.','a little silk pennant','The winner gets a pennant off the tail. Haeun demands a rematch without shoes.'),
     souvenir('Ask the owner for a photo with her instant camera.','a photo of two windblown fools','Haeun’s hair flies sideways across your face. The owner catches the exact second you sneeze.',{career:1})
    ]);
   return beach('The hidden pocket',
    tender(pace('She pats the pocket where you keep the key to her atelier.','“Can I?” She points to a loose thread on your sleeve and waits for your nod.','Haeun catches the edge of your sleeve with one finger. “Walk a little slower?”'),'Haeun finds sand in her sewing kit. You spend a productive ten minutes naming the grains.')+
    '|“The owner gave me an idea. What should I get myself when I retire?”',[
     word('“Flying lessons. Start this year.”','flying','She actually looks up the price. You watch her lips move as she works it out.',{t:2}),
     word(tender('“A house with enough space for my clothes.”','“Matching tracksuits for our walking club.”'),'wardrobe',tender('“So, one drawer?” She grins when you protest.','“Velour,” she decides. “And a very aggressive stripe.”')),
     word('“One entire day without a needle.”','holiday','She folds the kit into your hand. “Let’s try an hour.”')
    ]);
  case 'niran':
   if(node==='shore')return beach('A night off',
    'Niran has brought six tiny picnic boxes to Gwangalli. You lift the lid on the first. Empty. So are the others.|“I took a night off. My hands packed them anyway.” He looks as bewildered as you feel.',[
     fork('“Then tonight I’m feeding you.”','play','You march him to a line of food stalls. He has to sit on his hands to keep from pointing.'),
     fork('Build a castle with the boxes.','walk','He labels the largest box GRAND BALLROOM with a fountain pen.'),
     fork('Ask what he ate on his last day off.','play','“Does testing dumplings for a wedding count?” You steer him toward the stalls.',{t:1})
    ]);
   if(node==='date_play')return beach('Chef’s day off',
    'Niran is forbidden to critique anything until dinner is over. He holds up one finger. “A question about the sauce?”|You shake your head. The finger goes down. He looks extraordinarily happy.',[
     souvenir(tender('Offer him the crisp edge of your hotteok.','Order one of each and make him guess the fillings.'),'a paper sleeve from the hotteok stall',tender('He closes his eyes at the first bite. “That was the best part. You sure?” His eyes open when you say you’re sure.','He confuses a walnut with a sunflower seed. You promise to take the secret to your grave.')),
     souvenir('“Okay, one question.”','a recipe on a napkin','“Did you know Mum taught me to make this because I was scared to eat at school?” He writes her recipe down.',{t:2}),
     souvenir('Let him eat without having to say a word.','a stamped dinner receipt','His shoulders sink by degrees. He folds the receipt into a tiny chef’s hat and presents it to you.',{t:1})
    ]);
   if(node==='date_walk')return beach('The sand hotel',
    'Niran packs wet sand into the last box and turns it over. A perfect tower. He starts digging a moat with a spoon.|“First guest is arriving. What should we charge?” A crab the size of your thumbnail approaches the gate.',[
     souvenir('“One shell, breakfast included.”','a tiny striped shell','The crab checks out immediately. You collect a shell from the empty suite and leave a five-star review.'),
     souvenir('“Nothing. The staff are on holiday.”','a little blue picnic spoon','He gives you the spoon as severance pay. You lie in the sand until the tower crumbles.',{t:2}),
     souvenir('Draw a sign advertising room service.','a handwritten hotel menu','Niran contributes a menu. Every dish on it is a different kind of sand.',{career:1})
    ]);
   return beach('One more box',
    tender(pace('“Remember that table we turned toward the river? Mum still calls it your table.”','“I was nervous you’d find this dull,” he admits, brushing sand off his ankles.','Niran’s knee bumps yours and stays there.') ,'“I think my mother likes you best,” Niran says. “She asks me how you are before she says hello.”')+
    '|He stacks the empty boxes. “Sometimes I wish somebody would pack my lunch.”',[
     word('“What would be inside?”','mango','“Unripe mango. Salt. A note saying I’m allowed to go home early.”',{t:2}),
     word(tender('“I’d leave a kiss under every lid.”','“I’d hide a rubber spider in the rice.”'),'surprise',tender('“Good thing I bought six.” He touches his lips to a lid and offers it to you.','“Then I’d have to put it in your shoe.” You agree on a ceasefire.')),
     word('“Bring me a box tomorrow.”','lunch','He hands you the smallest one. “Start easy.”')
    ]);
  case 'mali':
   if(node==='shore')return beach('The wrong tempo',
    'Mali has been conducting the lights of the bridge with a drinking straw. Every time her hand comes down, the lights change a beat late.|“Either someone in the control room hates me, or I’m losing it. Your turn.”',[
     fork('Take the straw and conduct a waltz.','play','Three couples on the promenade copy your extravagant arm movements.'),
     fork('“Let’s give the waves a try.”','walk','She leads you to the tide line, stopping to roll her trousers just below the knee.'),
     fork('Invent a new sign for “too slow.”','play','Mali doubles over. “That’s a very accurate turtle.”',{t:1})
    ]);
   if(node==='date_play')return beach('A brass section',
    'A saxophonist near the rail spots the straw and offers to join in. Mali counts him in with her fingers. The opening notes are gloriously off-key.|“We need a name before we get famous.”',[
     souvenir('“The Municipal Turtles.”','a paper straw in a silver wrapper','The saxophonist requests a costume budget. Mali makes him a shell out of her backpack.'),
     souvenir(tender('“Two Fools in Love and a Saxophone.”','“The Off-Duty Orchestra.”'),'a hand-drawn concert ticket',tender('“Bit ambitious,” she says, grinning. When she draws the ticket, she underlines Love twice.','Mali issues a lifetime pass on the back of a receipt. The band goes on break.')),
     souvenir('Ask Mali what she called her first band.','a signed paper program','“Mali and the Rest.” She winces. The saxophonist has already written it down.',{t:2})
    ]);
   if(node==='date_walk')return beach('Low frequencies',
    'With each wave a low thud comes up through your heels. Mali buries her feet in the wet sand.|“When I get stuck on a song, sometimes it helps to find a different way in. What can you feel?”',[
     souvenir(tender('Offer your wrist. “A very unreliable beat.”','“My socks getting wetter by the second.”'),'a piece of blue sea glass',tender('She takes your pulse, then lets you feel hers. One blue chip of glass lies between your footprints.','She fishes your sock out of a puddle. A blue chip of glass tumbles out onto your palm.')),
     souvenir('Trace the rhythm in the sand.','a sketch of the tide','She adds a bass line with her toe. You copy it onto a page from her notebook.',{career:1}),
     souvenir('“A little less afraid than yesterday.”','a folded paper star','She makes a star out of a straw wrapper. “I used to wish for that on every birthday.”',{t:2})
    ]);
   return beach('The thirty-eighth draft',
    tender(pace('“I still have a message I wrote you the day we moved in.”','“I wrote you a message on the train. It seemed too forward.”','“I wrote something for you. It sounded better on the train.”'),'“I have thirty-seven unsent messages and a new one for you,” she says. “It’s a complaint about your timing.”')+
    '|Mali tilts her screen away from you. “How do you know when something’s finished?”',[
     word('“When you want someone else to hear it.”','listen','She slips the phone away. “Then I think I’m almost there.”',{t:2}),
     word('“When the deadline arrives.”','deadline','She sets an alarm labeled COURAGE. She won’t show you the time.'),
     word('“Play it badly once. See what survives.”','encore','Her first attempt at a sour note is gorgeous. The second scares a gull.')
    ]);
  }
 }

 // What you asked for on the beach changes what happens in the dark.
 const night={
  jiho:{
   echo:{Tuesday:'A duck quacks in Jiho’s pocket. “I may have set that for the wrong day.”',sleep:'Jiho is so tired he’s been trying to find his phone with its own flashlight.',dance:'Somewhere in the dark Jiho is practicing a dance step. You recognize the sound of the fourth one going wrong.'},
   game:'See who can make the other laugh first.',
   play:'Jiho tells the tragic story of a man who spends his last coin on a vending machine coffee and forgets to put a cup in.|He gets to the bit where the man makes a bowl with his hands. His voice cracks. “That was my first day in Seoul.”',
   say:'“How long did it take to feel at home?”',
   answer:'“Until the woman at the corner shop started slipping me the bruised pears.”',
   truth:tender('“I rehearse saying goodnight to you. Sometimes I do it badly so you’ll stay on the line and tell me to try again.”','“I’ve spent a fortune on acting classes so I could get through one interview without stammering. I still can’t.”'),
   confess:tender('“Sometimes I call you with absolutely nothing to say.”','“I used to throw up before job interviews.”'),
   confession:tender('“Call me tomorrow. We can have nothing to say together.”','“We should do interviews as a team. You get us to the desk, I’ll do the talking.”'),
   cue:'A streak of lightning turns his face white for a second. He has a dimple on one cheek that only appears when he’s nervous.',
   kiss:'“Can I kiss you without a rehearsal?”',yes:'“Please.” His laugh catches halfway through the kiss. The second time you feel that little dimple under your thumb.',
   stay:'“Read me something until I fall asleep in your arms.”',hold:'He finds a room service menu. You fall asleep somewhere between the seaweed soup and the extra pillows.',
   pal:'Help him record a ridiculous message for his grandmother.',palEnd:'You supply the voice of a vending machine. His grandmother replies in character as a very angry coin.'
  },
  mira:{
   echo:{hiccups:'A clap of thunder gives Mira the hiccups. For a second, in the dark, you hear her laugh the way her mother must have.',audition:'“You’re still hired,” Mira tells you in the dark. “The theater is having a minor electrical problem.”',comedy:'Rain has washed the ink off Mira’s arm. “Good thing I know the first line by heart.”'},
   game:'Make a shadow theater with the emergency lamp.',
   play:'Mira’s rabbit greets your slightly less accomplished rabbit in the voice that made her famous at eleven. She stops in the middle of a sentence.|“Sorry. That little girl turns up whenever I’m scared.”',
   say:'“What would she have wanted to hear?”',answer:'Mira makes the rabbit whisper. “You can go home now. School’s out.”',
   truth:tender('“I wrote a fight between us once. Then I gave you the cruelest line and got mad at you for saying it.”','“I worry about running out of things to say when I’m with you. It’s why I make up all those games.”'),
   confess:tender('“I’ve argued with you in the shower. I always win.”','“I’ve been saving a truly terrible joke for a year.”'),
   confession:tender('“In my version you come back with flowers. I might have cheated a little.”','Halfway through the joke, she remembers the punchline. Her version is much worse.'),
   cue:'Mira takes down her hair. A pin skitters across the floor. She lets it go.',
   kiss:'“I’d really like to kiss you, Mira.”',yes:'“Here.” She touches her cheek. “Here.” The corner of her mouth. By the third kiss she has forgotten to give directions.',
   stay:'Ask to lie beside her and invent a happy ending.',hold:f.shorePath==='walk'?'Your head on her shoulder, you give the barefoot ghost a little shoe shop. Mira gives her Sundays off.':'Your head on her shoulder, you put the bridge back under cover of darkness. Mira buys the getaway bicycle a bell.',
   pal:'Write the first scene of a comedy about two friends.',palEnd:'“Two guests walk into an inn.” “Ow,” you add. Mira laughs until she gets the hiccups.'
  },
  doy:{
   echo:{waves:'Doyun’s phone makes a sound like a furious gull. He forgot he set his father’s message as his ringtone.',invitation:'Another lunch order arrives from his father. Doyun leans over the lamp to show you. “He’s invited my aunts.”',tide:'The sea thumps against the wall below the window. “Dad was right,” Doyun says. “The tide brought it all back.”'},
   game:'Try to make a camera out of the room.',
   play:'Doyun pulls the curtains almost shut. Through a pinhole in a scrap of card, a bright sign across the street falls upside down on your white pillow.|“There. The first moving picture my dad ever showed me.”',
   say:'“What did you see the first time?”',answer:'“A bicycle riding across my ceiling. I thought I’d finally figured out how to dream awake.”',
   truth:tender('“I keep picturing the day you leave. I know where I’ll stand, how far I’ll follow you. I could draw it for you.”','“I keep a list of people I can call if things go wrong. For years I left the page blank.”'),
   confess:tender('“When I picture it, I’m waiting for you to catch up.”','“I’d like to put you on my list too.”'),
   confession:tender('“How far back am I?” You show him with two fingers, barely apart.','“Use the shop number if you can’t get me. Dad always picks up.”'),
   cue:'Doyun turns the lamp to face the wall. The soft gold comes back to you reflected in his eyes.',
   kiss:'“Will you kiss me while I’m still brave?”',yes:'“Yes.” You feel the careful press of his lips, then his fingers in your hair as you draw him back, a little less careful.',
   stay:'“Will you hold me here by the window?”',hold:'He wraps his arms around you from behind. A bus passes, its headlights traveling up your wrists in two bright bands.',
   pal:'Trade numbers for emergencies.',palEnd:'You both add the same tiny lighthouse beside each other’s names.'
  },
  haeun:{
   echo:{flying:'Haeun has a flying school brochure open on her phone. “They let you wear your own clothes,” she whispers, appalled.',wardrobe:'Haeun has sketched an outfit on the back of a receipt. “You’ll have to imagine the color.”',holiday:'Haeun searches her pockets for a needle. Then she remembers the holiday and sits on her hands.'},
   game:'Let her teach you to tie a silk scarf in the dark.',
   play:'“Left over right. Now left under.” Your wrist is tied to hers. Haeun considers the knot with professional interest.|“I think I’ve invented a new sport.”',
   say:'“First one free gets breakfast in bed.”',answer:'Her hand is out in a second. “I like my eggs with very crisp edges.”',
   truth:tender('“You know what I’m afraid of? A morning when you get dressed very quietly so you can leave before I wake up.”','“I used to go to bed in my work clothes. Just in case somebody needed me before morning.”'),
   confess:tender('“I’m a little afraid you’ll be up working before I can say good morning.”','“I’ve slept with my phone under my pillow for years.”'),
   confession:tender('“I could put the scissors away for one morning.” She considers it. “Maybe two.”','Together you place both phones in the sock drawer.'),
   cue:'Her glasses have steamed over. She folds them on the table and waits for you to come back into focus.',
   kiss:'“May I?” Touch the corner of your mouth.',yes:'“Closer.” She draws you in by the collar. When you pause for breath, you feel her smile against your throat.',
   stay:'“Can we share a blanket and plan breakfast?”',hold:'Her toes find yours under the quilt. You plan an extravagant breakfast, down to the last spoonful of jam.',
   pal:'Help her turn a spare sheet into a blanket fort.',palEnd:'The fort has a guest wing by midnight. You occupy it proudly, with a pillow for a door.'
  },
  niran:{
   echo:{mango:'“I can smell green mango,” Niran says. He checks the shelf. “Shampoo. This place is cruel.”',surprise:'Niran has lined up six little boxes on the table. “Anyone hiding anything in these should come forward now.”',lunch:'The little lunch box rattles in your bag. Niran catches the sound. “Still saving room for tomorrow.”'},
   game:'Trade the worst reviews you’ve ever had.',
   play:'“One star. The chef looked sad.” Niran sits cross-legged on the rug. “I remember that table. They left me an enormous tip.”|He looks down. “Mum was ill that week. I called her between every course.”',
   say:'“Who made sure you ate?”',answer:'“The dishwasher. He’d put a bowl right where I’d knock it over if I tried to ignore it.”',
   truth:tender('“I get jealous of the new crew. They get to see you reach for a pen the second you have a good idea and dip it in your tea.”','“I’m scared I’ll be the only one at the table someday. It’s why I always make too much.”'),
   confess:tender('“I get jealous of the person who ties your apron.”','“I sometimes eat with the TV on for company.”'),
   confession:tender('“You’re in luck. That position just opened.” He tries to look solemn and utterly fails.','“How about dinner by video the next time we’re both eating alone?”'),
   cue:'He sits very still for a man who usually has three things in his hands. One thumb rubs a patch of flour on his knee.',
   kiss:'“Niran, can I kiss you?”',yes:'“Yes.” His hand settles at the small of your back. You taste ginger, then the salt of a tear. “Happy one,” he whispers.',
   stay:'“Hold me and tell me what you’ll make tomorrow.”',hold:'You tuck yourself into the curve of his arm. Halfway through a recipe for rice porridge he falls asleep on your head.',
   pal:'Start a standing dinner club for two friends.',palEnd:'You schedule the first three dinners. The rules require pajamas and forbid washing up until morning.'
  },
  mali:{
   echo:{listen:'Mali clicks a lamp on between you. “I think I’m ready for you to hear it.”',deadline:'A phone buzzes on the table. COURAGE, says the screen. Mali sets the emergency lamp between you.',encore:'Mali sings a deliberately terrible note. It’s so familiar you both laugh. She sets the emergency lamp between you.'},
   game:'Play a duet on the window and the radiator.',
   play:'You tap the beat on the radiator. Mali puts one palm on the metal and plays a counterpoint on the glass.|“This is the best part,” she says, grinning. “Before someone asks me how it’ll sell.”',
   say:'“One more verse for us, then?”',answer:'The rain comes in exactly on the downbeat. She awards it a solo.',
   truth:tender('“The message said I miss you. Pretty embarrassing when you’re sitting right here, isn’t it?”','“The complaint was a joke. I wanted to say thank you for sitting on my right. Even when you’re furious with me.”'),
   confess:tender('“I miss you at really stupid times. Shopping for soap.”','“I like that you tell me what you need.”'),
   confession:tender('“Waiting for the laundry.” She smiles. “The spin cycle takes years.”','“Right now? For you to stop beating me at every single rhythm game.”'),
   cue:'You sit to her right. The warm pool of light is just wide enough for you to see each other’s faces.',
   kiss:'“I want to kiss you. Do you want that too?”',yes:'She nods. “Very much.” Her palm slides up your spine. The rain goes on tapping against the glass long after you lose the beat.',
   stay:'“Can we dance? Just hold me for one song.”',hold:'You sway together in your socks. She gives the song six extra verses and a key change.',
   pal:'Let her choose a new alarm sound for you.',palEnd:'Tomorrow you’ll wake up to your best friend doing a note-perfect imitation of a malfunctioning train door.'
  }
 }[who];
 const echo=night.echo[f.shoreWord];
 switch(node){
  case 'blackout':return inn('When the lights go',
   'The guesthouse loses power mid-thunderclap. Outside, rain turns the street into a long silver ribbon.|'+echo+'|“What would help right now, '+u+'?”',[
    open('“Tell me the thing you keep almost saying.”','truth','You turn the emergency lamp up and sit down on the floor, facing each other.'),
    open(night.game,'game','You clear a space by the window. For a little while the rest of the world can wait.'),
    open('“Ten minutes alone. Then come back?”','room','“Ten minutes.” The door shuts gently. You let your shoulders drop.')
   ]);
  case 'date_truth':return inn('A small admission',night.truth+'|The emergency light flickers. You reach over and steady the loose battery cover.',[
   turn(night.confess,night.confession,friends?{t:2}:{h:1,t:1}),
   turn('“How long have you wanted to tell me?”','“Since the beach.” A pause. “It feels like we’ve lived a year since then.”',{t:2}),
   turn('Let the words settle. Pour two glasses of water.','You take turns drinking. For once you let a silence run all the way to its end.')
  ]);
  case 'date_game':return inn('A borrowed hour',night.play,[
   turn(night.say,night.answer,{t:2}),
   turn(tender('“Can I sit closer?”','Offer the last dry pair of socks.'),tender('“I was hoping you’d ask.” You sit so close the lamp throws a single shadow on the wall.','They’re a terrible color and far too big. You immediately regret giving them up.'),bond),
   turn('“I needed this. I hope you did too.”','“I did.” Outside, a gutter overflows with the roar of a distant crowd.')
  ]);
  case 'date_room':return inn('Ten minutes',
   'You empty your pockets onto the bed. A key, two coins and '+f.keepsake+'. It takes you a minute to remember the sound of your own laugh that evening.|A knock. “It’s me. Can I come in?”',[
    turn('“Yes. Look what I kept.”','You retell the evening in fragments until one of you starts laughing. This time you recognize the sound.',{t:2}),
    turn('“Come in. Can we open a window?”','The window sticks. It takes both of you to wrestle it open wide enough to smell the sea.'),
    turn('“Yes, but I’m still upset. Can you sit with that?”','“I can.” You talk until the tea the owner left outside your door is cold.',{t:2})
   ]);
  case 'date_window':{
   const moment=f.stormPath==='room'?'You watch the water spill down the window.':night.cue;
   const farewell=finish('Say goodnight. Take the rest of the night for yourself.','friend','You close the door. For a while you listen to the soft hiss of tires on wet pavement.');
   if(friends)return inn('A friend in a storm',moment+'|“Can we do one last thing before bed?”',[
    finish(night.pal,'friend',night.palEnd),
    finish('Ask for a hug. “I’m glad you’re my friend.”','friend','It’s a good, solid hug. The kind that puts you back on your feet with a little room to breathe.'),
    farewell
   ]);
   if(conflictOpen(s)||f.restored==='wait')return inn('Goodnight for now',moment+'|“I’d like to stop here for tonight.” '+n+' sets a candle outside your door. “So you can see your way.”',[
    Q('“Goodnight. I’ll see you in the morning.”','knell',{t:1,flag:{close:'pause'}},'You hear the next door close. This time you sleep.'),
    Q('“Can we start over as friends?”','knell',{t:1,flag:{close:'friend'}},'“Yes. Breakfast downstairs, then?”')
   ]);
   return inn('The distance between us',moment+'|'+pace('“I know how you like your coffee. I still want to ask what you want tonight.”','“We can take all the time we need. What feels right?”','“Tell me how close you want me, '+u+'.”'),[
    finish(night.kiss,'kiss',night.yes),
    finish(night.stay,'stay',night.hold),
    finish(steady?'“I care about you. I want us to be friends instead.”':'“I want to keep this a friendship.”','friend',steady?'It takes a long time to find the words for goodbye. You agree to give each other space.':'“Thank you for telling me.” You decide to get separate breakfasts and meet again for coffee.')
   ]);
  }
 }
 throw Error('Missing date scene '+node);
}

// Each pair gives a title and two paragraphs for the final scene and the journal.
const futures={
 jiho:{
  key:['The missing line',
   'Halfway through your wedding vows, Jiho forgets what comes next. His grandmother, who has been running lines with him for a month, cups her hands around her mouth.|“I know, Grandma.” He turns back to you, eyes bright. “I just wanted to stand here for a little longer.” So you do.'],
  miles:['The good pillow',
   'Three months on different sets. Every night Jiho calls from a hotel bed and thumps the empty pillow beside him. “Still got your spot.”|On your first night off, you fly in. He opens the door with a crease down his cheek. You kiss it. “You’ve been sleeping on my side.”'],
  return:['Half a lap',
   'You agree to walk once around the block. Halfway down the first street, Jiho says, “I keep trying to say the thing that’ll make you forgive me.”|You stop outside a shop that sells rice cakes. For the next hour he listens to what hurt. When the shutters come down, you ask him to finish the walk.'],
  kindred:['Grandma’s favorite',
   'Jiho’s grandmother keeps a photograph of you on top of the television. His latest acting trophy holds the bathroom door open.|“I was an only child once,” he tells you as you both sit on her kitchen floor shelling peas. He flicks a pod into your lap. “Best thing I ever gave up.”'],
  break:['A seat on the aisle',
   'For a year you take the long way home to avoid the cinema. Then a rainy afternoon finds you in the back row of a Jiho comedy.|He does a spectacularly bad waltz. You laugh with a hundred strangers, and when the lights come up, for the first time in a year, you take the short way home.'],
  film:['The last passenger',
   'You and Jiho make a short about a lonely bus driver. It takes his grandmother two lines as the last passenger to steal the whole picture.|At the festival she gets a standing ovation. Jiho leans into your neck. “I think our next film can get her.” You feel his smile against your skin.']
 },
 mira:{
  key:['The long table',
   'You have to take out a window to get Mira’s dream table into the house you bought together. By midnight you’re both curled up on top of it, counting the lights on the hill.|“My desk ends here,” she whispers, drawing a line down the middle. By morning you’ve worn it away.'],
  miles:['Blue ink, black ink',
   'A notebook travels between your location shoots and Mira’s dressing rooms. You write in blue, she writes in black. There’s a whole winter in those pages.|In spring you open it on the train. “Look up.” Mira stands in the aisle, out of breath, a black pen still tucked behind her ear.'],
  return:['A table by the till',
   'For your first date back, Mira picks a café with a bus stop outside. “If either of us wants to leave, there’s one every seven minutes.”|You miss four buses getting through the difficult part. On the fifth, her little finger brushes yours. You let the sixth go by on purpose.'],
  kindred:['The emergency contact',
   'Mira lists you as family on her new studio paperwork. The first emergency comes at four in the morning. The heroine has married the wrong twin.|You arrive in pajamas with two coffees and a solution. By sunrise you’ve killed off both twins and given the heroine a boat.'],
  break:['For the next reader',
   'Mira asks for her books back. You spend a Sunday lifting your little paper flags from all the lines you wanted to read aloud to her.|Years later you lend someone new a battered collection of poems. A blue flag falls out. You read the line aloud this time.'],
  film:['A thief among the roses',
   'Mira wants to play a jewel thief. You give her a shovel and a garden full of identical rosebushes. By the time the two of you finish your comedy, she’s dug up half of Seoul.|At the premiere she puts your hand over her racing heart. The first big laugh comes through your palm.']
 },
 doy:{
  key:['Upstairs, forever',
   'The camera repair shop comes up for sale, apartment included. You pool your savings. Doyun spends the first evening painting both your names on the bell upstairs.|There’s a smudge between the names where you caught him around the waist. Even after the third coat, he leaves it there.'],
  miles:['One roll between us',
   'On separate jobs, you and Doyun take turns mailing a little film camera back and forth. One exposure each, whenever you miss the other most.|On the contact sheet, a hand reaches out of a sleeper train window. In the very next frame, under a different sky, your hand reaches back.'],
  return:['The weight of a bag',
   'Doyun waits at the station with a bag of lenses. “I could use a hand,” he says. It’s such a small thing to ask. You know how much practice it took.|Over dinner, he tells you what else he needs. You tell him where you’re still sore. On the walk home you take a handle each.'],
  kindred:['The spare chair',
   'The first time you spend a holiday with Doyun’s family in Busan, his father borrows a folding chair from downstairs.|The second time, there’s a wooden one with your name carved under the seat. “Check the spelling,” Doyun whispers. “He’s been worrying about it since April.”'],
  break:['At the edge of the frame',
   '“I’d like one last picture,” Doyun says on the platform. You shake your head. He puts the camera away and stays until the train pulls out.|Time takes the color of his coat, then the weather, then the sound of his voice. You keep the way he lowered the camera.'],
  film:['Light leaks',
   'A crack in Doyun’s oldest lens sends a streak of gold through every scene of your first film together. You persuade him to let the actors chase it.|At the outdoor screening, a child tries to catch it on the sheet. Doyun pulls you close. “There,” he whispers. “That’s our sequel.”']
 },
 haeun:{
  key:['Room in the lining',
   'You’ve been hiding a ring in your winter coat for weeks. On the first cold morning Haeun slips a hand into the same pocket as yours. Two little boxes knock together.|“I had a whole dinner planned,” she says. You get engaged in the hallway, both of you still in your slippers.'],
  miles:['Six centimeters',
   'Haeun sends a scarf from each city on her theater tour. Each one is six centimeters longer than the last. You measure them on your hotel floor after work.|By the time you meet on a snowy platform, the final scarf wraps twice around you both. “Perfect,” she says, drawing you in by the ends.'],
  return:['Breakfast at nine',
   'A message from Haeun arrives on a Thursday. “I still want you to stay for breakfast.” Your thumb hovers over the screen. “Could I just come for breakfast?”|At nine on Saturday she opens the door with a spatula in her hand. You do it again the next Saturday. Then she comes to yours.'],
  kindred:['Best dressed',
   'Your date cancels ten minutes before the awards. Haeun commandeers the spare ticket and arrives in red silk, carrying a bag of sweet potatoes.|When a reporter asks who dressed you, you point to your best friend. She has a mouthful of potato and gives the camera a royal wave.'],
  break:['The winter coat',
   'After you say goodbye to Haeun, you give the coat she made you to a secondhand shop. For two winters you wonder where it went.|Then a stranger on the subway reaches into the secret pocket and pulls out a tiny bag of sweets. It still fits somebody beautifully. You let the doors close.'],
  film:['Seven names in silk',
   'In the film you make with Haeun, seven stitchers build a wedding gown for a runaway bride. At the last minute the skirt opens into a sail.|On opening night the front row erupts. Six women are on their feet. The seventh is in your arms, laughing so hard her glasses slip.']
 },
 niran:{
  key:['A wedding for twelve',
   'By the morning of your wedding, twelve guests have turned into eighty. Niran’s mother has confiscated his apron. He hovers by the kitchen door until you pull him into a dance.|“Who’s watching the rice?” he whispers. Eighty people shout back, “We are!”'],
  miles:['A table on the phone',
   'Niran props his phone against the fish sauce after closing. You set yours on a stack of call sheets. For six months, whatever the hour, you share one meal a day.|The night you get back, he calls. Your phone rings three stools away. You’ve never seen a man vault a counter so fast.'],
  return:['An empty plate',
   'When you ask Niran why he wanted to see you again, he starts peeling a mango. You wait. He puts down the knife halfway around the fruit.|“I miss you. I’m scared you’re still angry with me.” You are. You miss him too. By the time you finish talking, the mango is warm and wonderfully sweet.'],
  kindred:['The family discount',
   'On your birthday Niran finally gives you the family discount. It turns out to mean free supper and two hours washing dishes with his cousins.|At midnight his mother adds you to the family chat. There are already sixty messages about the surprise party you’re apparently attending tomorrow.'],
  break:['Something different',
   'On your last evening together, Niran writes down exactly how you like your noodles. “In case the next cook needs a little help.” You tuck the paper behind your train pass.|One day, in a city he’s never been to, you order something you can’t pronounce. You ask for seconds.'],
  film:['Please eat the props',
   'You and Niran shoot a midnight cooking show for people with one pan and no money. In the pilot he flips an omelet clean out of the window.|He insists you keep the part where he begs you to stop laughing and kiss him. By episode ten, viewers have sent you forty-three spatulas.']
 },
 mali:{
  key:['The first dance',
   'Mali spends three months working on your wedding music. Then the speakers blow halfway through the first dance.|She takes your hand and taps the beat against your wrist. One by one the guests stamp the rhythm through the wooden floor. You dance until the flowers come loose from her hair.'],
  miles:['A small weather report',
   'Every morning on tour Mali sends you ten seconds of weather. Rain on a tin awning. Wind in a field of dry corn. You send back the view from wherever you’re working.|One morning you recognize the rattle of your own loose window. You nearly trip over the cat getting to the door.'],
  return:['Draft thirty-eight',
   'Mali sends you a voice message. “I’ve spent all week trying to make this sound less desperate. Could we try again?”|You record six answers, hate every one and call her. For a while you can only manage hello. Then she asks if you’re free on Sunday, and the rest comes easily.'],
  kindred:['Forty-two out of a hundred',
   'Every year on the anniversary of your friendship, you and Mali book a karaoke booth and try to get the lowest score in Seoul.|At seventy, she still insists you cheated the year you scored a perfect zero. You did. You unplugged her microphone.'],
  break:['The last track',
   'Mali asks which of you gets to keep the little record shop where you used to spend Sundays. You give it to her. She gives you the café next door.|You move away in May. Years later, a song of hers comes on in a taxi and you let the driver turn it up.'],
  film:['The color of bass',
   'For your first concert film together, Mali wires a hundred lamps to a drum kit. Each kick turns the ceiling of an old warehouse the color of ripe peaches.|At the wrap party she pulls you onto the empty stage. You find the pedal with your heel and kiss her in the light.']
 }
};

// A final exchange with the first person on the rooftop. Each envelope is optional.
const lastWords={
 jiho:['I did eleven takes of that confession. In the first ten I said all the right things. In the last one I forgot the microphone was on.','When you laughed I got that little bit of paper stuck to my shoe and walked the whole way home with it. I thought I could keep you laughing for the rest of my life.','I still want to make you laugh when you’re eighty. I’ve been practicing the dance.'],
 mira:['I sat in the booth with a page of dialogue. My mother had crossed out the clever part in blue ink. “What do you actually want?”','I wanted to be in the audience with you. To watch you fall in love with a story before you knew it was mine.','I’ve left a blank page on the kitchen table. Tomorrow we’ll read it over breakfast and make something up.'],
 doy:['There’s a photograph missing from my old annual. I tore it out myself. It’s my father waiting for me outside the shop the day I lost my job.','He waited until the last bus. I remember thinking that one day I wanted to be the person who waited for you.','Look out the window on the way home. I’ll be the idiot at the end of the platform with both hands in the air.'],
 haeun:['I had a ticket in my pocket the night I recorded that line. A one-way ticket home. I was planning to quit at first light.','That morning I found a button sewn on so badly it had five good years of comedy in it. I stayed to see what you’d do next.','I have two tickets now. You can pick which pocket you want yours in.'],
 niran:['You once asked what you ordered the day we met. I always say lime soda. It was hot water. You had a sore throat.','I made the lime soda anyway and stood in the kitchen until all the ice melted. I wanted another reason to go out and see you.','I have a whole drawer of reasons now. Take your time getting here.'],
 mali:['There’s half a second missing at the end of my recording. I went back to the booth in the morning and cut it off myself.','You were outside, knocking to ask if I wanted breakfast. I wanted the sound of that knock to belong to me.','Tomorrow, knock twice. I’ll be awake. I’ll be on the other side of the door.']
};
function letterFor(s,kind){
 const {first,who,f}=s;
 if(f.listen && !(f.trailBee==='protect'&&countNew(s)>=2))return null;
 const [start,middle,future]=lastWords[first];
 const held=kind==='key'||kind==='miles'||kind==='film';
 const ending=first!==who?'Whatever came after, I’m glad it was you on the other side of that rooftop. I hope the next year is kind to you.':
  held?future:kind==='kindred'?'You know the part I never even dared to wish for? That a friend could know all of this about me and still pick up the phone.':
  kind==='return'?'There’s a lot I’d like to try again. I’ll let you choose the day.':
  'You don’t owe me an answer. I just wanted you to have the ending in my own words.';
 const opening=f.listen?'I needed time before I could tell you this myself.':f.permission?'You asked me first. A year later I still think about how much that meant.':'You let the recording disappear. I wanted you to hear the rest from me.';
 return {from:first,to:s.p.name,lines:[opening,start,middle,ending]};
}

// Part two is a continuation of any premiere ending, including an original-edition save.
episodes.push(['The seventh minute','tracks'],['Low tide','beach'],['The other finalist','inn'],['What you stood to gain','booth'],['A room by the sea','inn'],['The empty envelope','booth'],['One night only','beach'],['The first train','tracks']);
chapterStarts.push('arrival','shore','dispatch','terms','blackout','knell','openAir','depart');
Object.assign(locations,{tracks:'Busan Station · Busan',beach:'Gwangalli · Busan',inn:'Gwangan-dong · Busan',booth:'Nampo-dong · Busan'});
Object.assign(postcards,{
 tracks:['The first train','Someone has drawn a heart in the steam on a carriage window. It travels north before the sun comes up.'],
 beach:['Borrowed light','The bridge switches on a section at a time. We try to guess which light will be the last.'],
 inn:['A room lit by candles','A squall comes in off the water. In a room under the eaves, the rain takes care of the silences.'],
 booth:['The projectionist’s window','Behind a little square of dusty glass, two people can see everything that happens in the dark.']
});
const festivalClues={seal:'A broken seal',carbon:'A second signature',spliceMark:'A replacement reel',ballot:'The jury’s choice'};
Object.assign(clues,festivalClues);
const countNew=s=>s.evidence.filter(c=>c.id in festivalClues).length;
const countOld=s=>s.evidence.length-countNew(s);
const canContinue=s=>s?.node==='end'&&s.ending?.part!==2;
const sequelChoice=s=>({label:'One year later · Busan',to:'arrival',fx:{continue:true,flag:{partner:s.who,wrap:s.ending.kind,recall:!s.f.shot||!s.f.wish}}});
const nextJob={
 photo:['The Night Shift','a series of portraits shot just after the crew clocked off','Check the light reflected in the winner’s plaque.','The plaque reflects your portrait of a sleeping stagehand. You know that bent thumb.','At your first outdoor show, a night watchman brings his daughter straight to his portrait. “That’s my dad,” she tells everyone. You give her a stack of postcards.'],
 writer:['The Wrong Passenger','a script about a woman who gets off a boat at the wrong stop','Read the juror’s scribbles in the program margin.','She’s circled a line about a boat going the wrong way. You wrote it on a napkin last January.','At your first table read, an actor asks to change the ending. You give her a pencil. Three hours later the boat finally comes in.'],
 sound:['Rooms at Four','a sound portrait of a city just before dawn','Play the recording of the last jury session.','The first three notes are the sound of your own kettle boiling at four in the morning.','Your new radio piece goes out at four in the morning. A cab driver calls to say he pulled over to listen. The meter ran the whole time.']
};
const needYear={
 jiho:['a silent comedy','“A year where nobody asks me to say I love you on command. I even practiced falling down stairs.”'],
 mira:['a comedy in her own name','“The studio offered me another daughter in mourning. In Bangkok I could finally write a mother who gets to grow old.”'],
 doy:['a film school with his father','“Dad’s lease runs out in December. I thought I could send the money home and bring my students to his shop next year.”'],
 haeun:['a paid apprenticeship for her stitchers','“I told seven women I might be able to give them a year of steady work. All seven have already asked for dates.”'],
 niran:['a cookbook with his mother','“She calls it our book. She’s stopped taking the early shift to write the recipes. I don’t know how to tell her to start again.”'],
 mali:['a recording studio on wheels','“There’s a van for sale by the river. I measured the back for a mixing desk. I even picked a stupid name for it.”']
};
const wrapEcho={
 jiho:['His grandmother insists you take a bag of pears.','He still ends his voicemails with a hopeful little cough.','The two of you have read forty scripts by phone.','You thought you’d seen his face for the last time on a screen.'],
 mira:['You left two tiny moons on the grocery list at home.','You keep a page from your second date in your wallet.','She still teases you about your speech at her reading.','You’ve looked for a tiny moon at the end of every movie since.'],
 doy:['The sixth print of the two of you is still waiting for a frame.','He still takes you home the long way.','The crew fund paid for three operations last winter.','You still frame the horizon with your fingers sometimes.'],
 haeun:['Your key to the atelier is tucked inside your jacket.','You’re still finding scraps of that picnic blanket in your bag.','Her annual jacket arrives two days before your trip.','A red thread still circles a ticket hidden in your wallet.'],
 niran:['His mother asks if you’ve remembered your key.','You still have that recipe for two on your fridge.','The dessert named after you outsells the rest of the menu.','You never did ask him what was in that cake.'],
 mali:['Your laugh on her record follows you into the station café.','She still answers your coffee machine with the sound of a kettle.','You’re three seasons into your Sunday radio show.','You kept the last mix she made for you.']
};
const soloPages={
 photo:['The only passenger','Your new series starts with an empty seat on a train. For the last print you hand the shutter release to a stranger and sit down.|You look a little windblown, a little scared and entirely delighted. For once you hang the picture without asking what anyone thinks.'],
 writer:['A room of your own','You rent a room over a bakery. Every morning at five the floor warms up, and you write until the first tray of bread sells out.|When you type the last line, the baker taps twice on the ceiling. You tap back. You’ve always wanted a neighbor who knows when to applaud.'],
 sound:['Anywhere with a window','You spend a month recording the view from open windows. In a fishing village you meet a woman who has whistled the same tune all her life.|“For a lover?” you ask. She shakes her head. “The dog.” You leave your laugh in the finished piece.']
};
const futureKinds=['key','miles','film','return','break','kindred'];
const endingCount=Object.keys(cast).length*(4+futureKinds.length)+Object.keys(jobs).length*2;
const wrapText=f=>f.wrap==='solo'?'For the first time in months you have a weekend on your calendar with no work penciled in.':wrapEcho[f.partner][['vow','later','friend','away'].indexOf(f.wrap)];
const boundary=f=>f.close==='friend'||f.tone==='friend';
function futureOptions(s){
 const {f,who,r,career}=s,{h,t}=r[who],friends=boundary(f);
 const repaired=rebuilt(s)&&!f.slowDown;
 const rooted=(f.arcResult!=='healed'||f.partner===who)&&h>=6&&t>=6&&bondOf(s).a>=4&&repaired&&f.vowPlan==='roots';
 const directing=career>=5&&f.show==='create'&&f.vowPlan==='work'&&repaired;
 const options=[];
 if(!friends){
   if(rooted)options.push(['key','“Pick a place with me. I want to come home to you.”']);
   if(directing)options.push(['film','“Let’s make that film together. And keep dating.”']);
   if(f.vowPlan==='road'&&t>=3&&repaired)options.push(['miles','“We can make two cities work. Call me tonight.”']);
   if(!conflictOpen(s)&&(f.vowPlan==='mend'||!options.length))options.push(['return','“Can we start again, one date at a time?”']);
   options.push(['break','Say goodbye, even though it hurts.']);
 }
 options.push(['kindred',friends?'“You’re family now. Save me a chair.”':'“I want us to be friends. Can we try that?”']);
 options.push(['solo2','Take the next train alone and start over.']);
 return options;
}
function busan(s,ctx){
 const {D,Q,n,u,v,stamp}=ctx,{p,f,node,who,career,r,first}=s;
 if(node==='shore'||node==='blackout'||node.startsWith('date_'))return dateScene(s,ctx);
 const O=cast[f.partner],N=O.first,original=who===f.partner,lover=f.wrap==='vow'||f.wrap==='later';
 const former=original&&lover,firstAgain=first===who,steady=former&&f.wrap==='vow';
 const paper=stills[f.shot],wish=wishes[f.wish],job=nextJob[p.job],ambition=needYear[who],{h,t}=r[who];
 const S=(id,description)=>stamp(id,description);
 const oldProof=countOld(s),newProof=countNew(s);
 const mobile=(d,sender,time)=>({...d,thread:{sender,time}});
 const repaired=f.repair!=='apart';
 const remembered=firstAgain&&f.secondKiss?'You still remember missing that bus for a second kiss. ':firstAgain&&f.frank?'On the bridge, you worried nobody would believe your feelings were real. One person did. ':f.choiceAtPier===who&&f.leftAtPier?'You remember an extra minute on a bench in Bangkok. It was worth running for. ':'';
 const oldTrail=f.public==='truth'?'The reporter who exposed Sun sends you the claim slip.':f.public==='duet'?'The crew find the clerk who checked Bee’s bag.':f.public==='sun'?'The studio head sends a second signed statement.':'Bee brings the luggage clerk to the hearing.';
 const screening=f.lastFrame==='dance'?'Your calves still ache from the dance. ':f.lastFrame==='run'?'You’re still finding sand inside your collar. ':f.lastFrame==='sit'?'You can still hear a stranger catch their breath. ':f.boatLesson?'A tiny boat bobs in a paper cup beside you. ':'';
 const pressure=f.ticket==='true'?'The honest words on your ticket have left a dent in the paper. ':f.ticket==='job'?'Your next project is still wet ink. ':'';

 const appeal=(newProof>=2||newProof>=1&&oldProof>=3||f.bee==='safe'&&f.trailBee==='protect');
 const openers={vow:'You’ve made it to the Last Ferry reunion. '+N+' is waiting at the station.',later:'You and '+N+' have been trying to find a weekend off together for months.',friend:'You and '+N+' have become the sort of friends who can tell each other almost anything.',away:'This is the first time in a year you’ll be in the same room as '+N+'.',solo:'It’s been a year since you chose your career over the chaos of Last Ferry.'};
 function oldCard(){
  return D(9,'tracks','The card inside the tin',
   'Then Bangkok. You see the seven strips of film coiled together. A tin tied with red thread, to be opened among friends at the reunion a year later.|Bee gave you a card for your minute. You wrote the one thing you wanted most. What did you write?',
   Object.entries(wishes).map(([id,line])=>Q('“'+line+'”','reunion',{flag:{wish:id}},'The train slows. A voice on the intercom welcomes you to Busan.','pen')),'me');
 }
 function arrival(){return D(9,'tracks','A year after the premiere',
 'Busan, 6.12 a.m. '+openers[f.wrap]+' '+wrapText(f)+'|You entered '+job[0]+', '+job[1]+', for a paid year in Bangkok. The festival program says you won.|Under your name is a film you never entered. Seven Minutes.',[
 Q('Check the page with your name on it.','program',{career:1,flag:{firstLook:'program'}},'The photo shows '+paper[0]+'. Underneath, in your handwriting, are words meant only for the crew.','search'),
 Q('Call Bee. She kept the crew’s private film.','program',{flag:{firstLook:'bee',trailBee:'protect'}},'You hear the rasp of a zipper. “I brought the blue tin. Please tell me you’re joking.”'),
 Q('Tell '+N+' before anybody else sees it.','program',{t:1,flag:{firstLook:'close'}},'For a while all you hear is the rustle of turning pages. “They’re selling tickets for tomorrow night.”')
 ],'me');}
 switch(node){
 case 'arrival':{
  // Catch up on the two decisions that didn't exist in the eight-episode edition.
  if(f.recall&&!f.shot)return D(9,'tracks','What the camera kept',
   'The train to Busan is nearly empty. The window catches your reflection and, for a moment, you’re back in Seoul with '+v+'.|That rainy night, Bee lent you a Super 8 camera. Each of the six diary keepers filmed a silent minute for the crew. You shot the seventh.|What was in your frame?',
   Object.entries(stills).map(([id,[subject,echo]])=>Q(subject[0].toUpperCase()+subject.slice(1)+'.',f.wish?'reunion':'titleCard',{flag:{shot:id}},echo,'film')),'me');
  if(f.recall&&!f.wish)return oldCard();
  return arrival();
 }
 case 'titleCard':return oldCard();
 case 'reunion':return arrival();
 case 'program':return D(9,'tracks','The red thread',
 '“'+wish+'”|Your title card. Seven private minutes, one from each of you, meant for a reunion behind closed doors. Now they’re advertising a beach screening.|Bee gets back from the distributor’s luggage desk and sets the tin on a bench. The wax seal looks perfect. She makes you feel how light it is.',[
 Q('Cut the thread. Check the lid for a second seal.','invites',{...S('seal','A second layer of wax covers the impression of a distribution office key.'),flag:{tin:'open'}},'Empty. There’s an impression in the wax. A key, with the distributor’s initials.','search'),
 Q('Get the crew together before opening it.','invites',{flag:{tin:'crew',allies:true}},'Seven hands lift the lid. Inside, a circle of dust where the film should be. Nobody lets Bee take the blame.'),
 Q('Ask the festival to freeze tomorrow’s screening.','invites',{career:1,flag:{tin:'call'}},'The festival hotline gives you until noon tomorrow to challenge the entry. Bee opens the tin. The reel is gone.')
 ],'me');
 case 'invites':return D(9,'tracks','One spare ticket',
 (lover?'The distance has been hard on you and '+N+'. You promised to decide today. If you ask someone else, you’ll say goodbye to '+N+' first.':f.wrap==='friend'?N+' is your closest friend. Today you can stay friends or tell the truth about a change of heart.':'All six invitations to the reunion have been accepted.')+'|There’s a free evening before the festival office opens. Who do you want to spend it with?',eligible(p).map(id=>{
 const same=id===f.partner,a=cast[id].first;
 return {...Q(a,'platform',{who:id,...(same?{t:1}:{}),flag:{parted:!same&&lover}},!same&&lover?'You and '+N+' talk until the tea goes cold. It hurts to end it. You wait until you’ve said goodbye before you call '+a+'.':same&&f.wrap==='away'?'The phone rings six times. “I didn’t think you’d ever call.”':a+' texts you a picture of two paper boats. “Meet at the station?”'),person:id}
 }),null,true);
 case 'platform':{
 const past=steady?'“You left your toothbrush in my bag again.” A pause. “I like finding it there. I hate how often we’re packing.”':former?'“How many times did we cancel dinner last month? I’ve stopped counting. I miss you.”':original&&f.wrap==='friend'?'“Your best friend is here with emergency snacks. Do I need the serious ones?”':firstAgain&&f.answer==='yes'?'“Do you remember what you told me on the ferry? I do. I remember every word.”':firstAgain?'“I didn’t expect to be the one you called. Especially after what I said on the ferry.”':'“At the launch party, I waited half an hour for a chance to talk to you. Then I lost my nerve.”';
 return D(9,'tracks','Two stops before the sea',n+' finds you by the platform clock. '+remembered+past+'|The next train leaves without you. For the first time all day, you’re glad to have missed something.',[
 Q(former?'“I’m still in love with you. Can we fight for this?”':'“I’d like tonight to be a date. Would you?”','shore',{h:2,flag:{tone:'love'}},former?'“Yes.” You feel a cheek against your hair. “But I need to tell you something tonight.”':'“I’d love that.” By the time you get to the sea, neither of you has a free hand.','heart'),
 Q(former?'“Let’s take some pressure off. Just one date.”':'“I feel something. Can we go slowly?”','shore',{h:1,t:1,flag:{tone:'slow'}},'“One evening at a time.” '+n+' buys two bus tickets to the beach.'),
 Q(former?'“I think we should let go and be friends.”':'“I want a friend beside me tonight.”','shore',{t:2,flag:{tone:'friend'}},former?'It takes a long walk to find the words for what you can keep. You agree to start with a quiet evening as friends.':'“Then you’ve got one.” You make a solemn pact to split the last of the snacks.')
 ]);
 }
 case 'dispatch':return mobile(D(11,'inn','A name in the envelope',
 'You step into the guesthouse as an email arrives from the festival office. '+n+' is still outside, talking on the phone.|The Bangkok award is suspended. If we uphold the objection, we’ll give the year to the runner-up.|The person who objected and the runner-up are one and the same. '+cast[who].name+'.',[
 Q('Go outside. “Were you going to tell me?”','answerDoor',{flag:{response:'ask'}},'The call ends. '+n+' looks at you and slowly puts the phone away.'),
 Q('Ask for the full form, including the back.','carbon',{flag:{response:'check'}},'A second scan arrives. You hurry to the cinema to check the original with the projectionist.','search'),
 Q('Call '+v+' about the night of the confession.','oldCall',{flag:{response:'first'}},first===who?'You hear the ringtone through the wet glass.':'You dial '+v+' before you can change your mind.')
 ],'me'),'Night Window · Awards office','21.09');
 case 'oldCall':return D(11,'inn',firstAgain?'Through the glass':'A voice you remember',
 firstAgain?'You watch '+n+' put the phone to one ear. “I can see you. Is it easier if we talk this way?”|You nod. “Then ask me anything.”':
 (f.triangle==='unread'?'“This time I’m leaving the message up.” ':f.parted&&first===f.partner?'“I meant what I said this morning. It doesn’t mean I stopped caring.” ':'')+v+' answers over a burst of applause. “They asked us to check the prize film earlier today. I thought it was yours until I saw the opening frame.”',[
 Q(firstAgain?'“Were you next in line when you objected?”':'“What did you see?”','terms',{t:1,flag:{known:true}},firstAgain?'“Yes. I knew.” You lower the phone. The two of you take a taxi to the cinema.':'“Your title card over somebody else’s logo.” You ask '+n+' to meet you in the projection booth.'),
 Q('“Come with me to check the paperwork.”','carbon',{flag:{witness:true}},'A festival clerk meets you at the cinema with a carbon copy of the complaint.'),
 Q('“I need you to let me handle this.”','answerDoor',{flag:{alone:true}},'You hang up before the tears change your voice.')
 ],first);
 case 'answerDoor':return D(11,'inn','In the doorway',
 '“I filed it at four.”|Hours before you went down to the sea. You find '+f.keepsake+' in your pocket. It feels ridiculous now.|“I kept trying to tell you. Every time you laughed, I thought, just five more minutes.”',[
 Q('“Show me what you signed.”','carbon',{t:1},'You walk to the old cinema together, a whole umbrella’s width apart.'),
 Q('“Don’t touch me. Meet me at the booth.”','terms',{t:-1,flag:{distance:true}},'You take separate cabs to the cinema. Yours arrives first.'),
 Q('“Tell it to the whole crew.”','terms',{flag:{allies:true}},'Bee brings everyone onto a call as you leave for the old cinema. All six stay on the line.')
 ]);
 case 'carbon':return D(11,'booth','Under the coffee stain',
 (f.witness?'The clerk':'The projectionist')+' holds the copies up to the lamp. The first page says “Suspend exhibition.” The carbon underneath says “Disqualify the winner.”|There are two signatures. One belongs to '+n+'. The other is almost invisible.',[
 Q('Turn the lamp sideways to read the dents.','terms',{career:1,...S('carbon','The distribution chief countersigned a request to stop the show, changing it to disqualification.')},'The pressing pen has left a name. Ms. Han, distribution chief for Last Ferry.','search'),
 Q('Ask '+n+' to read the first page with you.','terms',{t:2},'“I checked the box to stop the screening. That much I swear.”'),
 Q('Put a copy in Bee’s hands for safekeeping.','terms',{flag:{trailBee:'protect'}},'Bee slips the paper into her boot. You remember why the crew always put her in charge of the passports.')
 ],'me');
 case 'terms':return D(12,'booth','Second place',
 (f.known&&firstAgain?'On the drive here you couldn’t bring yourself to look across the seat. ':'')+'“I objected to showing our film. I knew I was the runner-up. When the office called to ask if I could take the year instead, I said yes.”|The projector fan clicks out a slow, uneven rhythm. You ask what the money would buy. '+n+' tells you about '+ambition[0]+'.|'+ambition[1],[
 Q('“Did you hope I’d lose?” Make them answer.','truth',{flag:{asked:true}},'The old projector throws a rectangle of white across the wall. Neither of you looks away.'),
 Q('Show the two of you the minute that started it.','leader',{flag:{inspect:true}},'The projectionist locks the door for you. “They sent this print down from the festival office.”','film'),
 Q('“Who offered you my place?” Follow the call.','offerBack',{career:1},'The incoming call is from the distributor of Last Ferry. Why would a distributor choose a prizewinner?')
 ]);
 case 'leader':return D(12,'booth','Frame by frame',
 'There’s your shot of '+paper[0]+'. '+paper[1]+'|Then, in place of everyone else’s work, six solid minutes of black. The reel is a bluff. '+(f.lab?'You remember the little violet fish on the original print.':'At the very edge of the strip you notice a faint stamp.'),[
 Q('Compare the edges under a loupe.','truth',{...S('spliceMark','Your excerpt is a lab copy joined to black leader. The distributor ordered it after the jury met.'),career:1},'A tiny violet fish. Inside its tail, yesterday’s date. The jury voted last week.','search'),
 Q('Ask the projectionist where the original is.','truth',{flag:{vault:true}},'She gives you a locker number. “I couldn’t stand the thought of throwing it away.”'),
 Q('Cut the lamp and sit with '+n+'.','truth',{t:2},'“Part of me was hoping you’d never ask what happened,” '+n+' says in the dark.')
 ]);
 case 'offerBack':return mobile(D(12,'booth','An offer in writing',
 'Ms. Han, the distribution chief, answers before the first ring finishes. Her text arrives while you’re still talking.|We can reinstate you tonight. Sign the release and the year is yours.|No need to trouble the jury with another vote.',[
 Q('Request the unedited release form.','truth',{...S('carbon','The release requires you to secure permission from all six other filmmakers.'),flag:{form:true}},'You’d have to persuade all six friends to sign away their films for a Last Ferry anniversary campaign.'),
 Q('Make her repeat the offer to Bee.','truth',{flag:{allies:true}},'“I’m listening,” Bee says. The line goes dead.'),
 Q('“You can’t buy my answer.” Hang up.','truth',{t:1},'The screen goes dark. You can see '+n+' reflected in it, still waiting to tell you something.')
 ],'me'),'Ms. Han · Distribution','22.18');
 case 'truth':return D(12,'booth','The ugly part',
 (f.asked?'“You asked if I hoped you’d lose. For about a minute, I did.”':'“I have to say this before we go. For a minute I hoped you’d lose.”')+'|“I could have called you at four. Instead I phoned home and told everyone I’d won. And then I went to the beach with you.”|Rain drums on the metal roof. '+(f.tone==='friend'?'Your friend waits for an answer.':'You’re furious at how badly you still want to touch that face.'),[
 Q('“Call them back now. Tell them what happened.”','family',{flag:{repair:'admit'}},'The number is already on speed dial. You hear someone at the other end call for quiet.'),
 Q('“I need the truth, even when it’s ugly. Work with me.”','storm',{t:2,flag:{repair:'together'}},'“Okay.” '+n+' sends you the entire correspondence, including the reply accepting your place.'),
 Q('“That was my dream too. I need space.”','storm',{t:-2,flag:{repair:'apart'}},'Nobody tries to change your mind. You ride back to the guesthouse alone.')
 ]);
 case 'family':return D(12,'booth','The call home',
 'The call takes seven minutes. At the end, '+n+' says, “I’m sorry I made you promise to keep good news a secret.”|For a while there’s just the sound of people moving around a kitchen. Then a voice says, “Come home anyway. Bring your friend.”',[
 Q('Stay until the last voice says goodnight.','storm',{t:2},'You give the kitchen a shy wave. Someone waves back with a dish towel.'),
 Q('Give '+n+' privacy and check the festival ledger.','storm',{career:1,flag:{repair:'private'},...S('spliceMark','The incoming print is dated six days after the prize vote.')},'The print under your name hadn’t even arrived when the jury voted.','search')
 ]);
 case 'storm':return D(12,'inn','No boats tonight',
 'At the guesthouse, a gust sends a row of umbrellas rattling down the stairs. The lights flicker all the way down the street.|'+(repaired?n+' finds two candles at the desk.':'A knock. '+n+' has left a candle and a box of matches outside your room.')+' The owner has opened the upstairs sitting room to anyone who can’t sleep.',[
 Q(repaired?'Carry the candles upstairs together.':'“I’m ready to talk. Meet me upstairs?”','blackout',{t:1,flag:{repair:repaired?f.repair:'private'}},'Two little flames turn the dark window into a mirror.'),
 Q('Write down what you need before you go upstairs.','blackout',{flag:{wrote:true}},'You fold the page twice. When you reach the sitting room, '+n+' is waiting by the window.'),
 Q('Ask Bee to secure the prints while you rest.','blackout',{flag:{trailBee:'protect'}},'Bee texts back a photo of a very large padlock. You join '+n+' in the sitting room.')
 ],repaired?who:'me');
 case 'knell':return mobile(D(14,'inn','The morning bell',
 'A ship’s horn wakes the guesthouse. '+(f.wrote?'Your folded page is still under your pillow. ':'')+'Bee sends a video from the booth. A woman holds up a torn envelope.|The jury chair says she never saw Seven Minutes. She wants to meet you before noon.|Ms. Han is on her way here too. Please hurry.',[
 Q('Go straight to the jury chair.','jury',{career:1},'The chair has brought a thermos of soup and the minutes of last week’s vote.','search'),
 Q('Let Ms. Han make the first move.','finePrint',{flag:{dealRoom:true}},'She sends everyone out of the booth. “I can give you everything you wanted.”'),
 Q('Ask Bee to bring the crew and open the lockers.','locker',{flag:{allies:true}},'You gather under the booth stairs. Seven seats on the bench, six filmmakers. Someone’s missing.')
 ],'me'),'Bee · Before the hearing','06.04');
 case 'jury':return D(14,'booth','What they voted for',
 'The envelope is empty. The winner’s slip has been torn out. “We voted by number,” the chair says. “I remember entry twenty-six. I cried into my soup. I don’t know its title.”|You have twenty minutes and a table covered in the jury’s belongings.',[
 Q(job[2],'swap',{...S('ballot','A record of the vote links entry 26 to '+job[0]+'.'),career:2},job[3],'search'),
 Q('“Please tell me exactly what made you cry.”','swap',{t:1,flag:{chair:true}},'She describes the moment you nearly cut from '+job[0]+'. You have to sit down.'),
 Q('Ask to see every item in the lost property box.','locker',{flag:{lost:true}},'You find a locker key in a velvet pouch labeled 26. The crew are already waiting downstairs.')
 ],'me');
 case 'finePrint':return D(14,'booth','A price for every minute',
 '“The year is yours. In exchange, get your friends to sell us their seven little films.” Ms. Han puts a pen on the desk.|“And if I refuse?”|“Then the other finalist gets a year in Bangkok. I understand the two of you are close.”',[
 Q('“I’ll need a copy with your name on it.”','swap',{...S('carbon','A signed offer trades the award for the seven private films.'),career:1},'She signs without blinking. It takes real effort to keep your hands steady.'),
 Q('Open the door. Let the whole crew hear.','locker',{flag:{allies:true}},'“We’ve got one more thing you need to see,” Bee says, pulling you downstairs.'),
 Q('“What if we both decline?” Call '+n+'.','swap',{t:2,flag:{both:true}},'“Then they can keep the money,” '+n+' says. For the first time, Ms. Han seems frightened.')
 ],'me');
 case 'locker':{
 const witness=first!==who?first:playIds.find(a=>a!==who);
 return D(14,'booth','The seventh person',
 (f.vault?'The number is the one the projectionist gave you. ':'')+cast[witness].first+' appears behind you with a projectionist’s apron full of keys. “Sorry. I had to borrow these from the projectionist.”|Inside the locker are the original film, a stack of sales flyers and a small square of cream paper torn from an envelope.',[
 Q('Fit the torn paper to the awards envelope.','swap',{...S('ballot','The missing vote slip names '+job[0]+' as the winner.'),flag:{vault:true}},'A perfect fit. Your own title in the jury chair’s fountain pen.','search'),
 Q('Get the original into the hands of all seven owners.','swap',{t:2,flag:{vault:true,allies:true}},'For a long minute everyone just looks at the reel. Then someone starts to clap.'),
 Q('Read the flyers. Find out what they planned to sell.','swap',{flag:{vault:true},...S('spliceMark','A sales flyer advertises seven private clips in a package prepared after the jury’s vote.')},'“Last Ferry. One year later. Seven true stories.” They’ve already sold ads.')
 ],witness);
 }
 case 'swap':return D(14,'booth','The film that won',
 'The chair brings out the backup register. Alongside the winning number, 26, you read '+job[0]+'.|You won on your own work. '+oldTrail+' Ms. Han’s office took the reel and switched the film after the vote. To get your prize back, you’d have to get all seven signatures for her campaign.|'+n+' takes the microphone. “I withdraw my acceptance.”',[
 appeal?Q('File the evidence together. Ask for the original award.','ruling',{career:2,flag:{ruling:'award'}},'The chair puts the vote to the board. Bee counts the raised hands twice.','search'):null,
 f.allies||t>=6||f.bee==='crew'||f.both?Q('Ask for the money to fund a crew workshop instead.','ruling',{t:2,flag:{ruling:'share'}},'Everyone offers one skill to teach. The youngest assistant offers a van with a working clutch.'):null,
 career>=5?Q('Take your original work straight to a Bangkok producer.','ruling',{career:1,flag:{ruling:'indie'}},'The producer offers a small budget and an empty editing room. You say yes before she can name the hours.'):null,
 Q('Walk away from the prize. Get the film back.','ruling',{t:1,flag:{ruling:'free'}},'You won’t sign a thing. One by one the other filmmakers get up and stand beside you.')
 ].filter(Boolean),'me');
 case 'ruling':return D(14,'booth','Seven signatures',
 festivalResult(f)+'|'+(f.vault?'Bee puts the original back into its blue tin.':'The projectionist returns the original from a locked cupboard downstairs.')+' The festival strikes Ms. Han’s program. A blank beach screen is yours until midnight.|What will you do with it?',[
 Q('Make a new short with '+n+' before sunset.','openAir',{career:1,flag:{show:'create'}},'You’ve got three hours, two phones, and the most overqualified crew on the coast.','film'),
 Q('Watch the old film in private, just the seven of you.','openAir',{t:2,flag:{show:'private'}},'The beach screen stays dark. The projectionist locks the booth and finds seven folding chairs.'),
 Q('Give the screen to the person behind the camera.','openAir',{t:1,flag:{show:'bee'}},'Bee’s first film is on a thumb drive in her shoe. “Nobody ever thinks to look in the other one.”')
 ],'me');
 case 'openAir':{
 if(f.show==='create')return D(15,'beach','Three hours of daylight',
 '“We’re short a lead,” Bee says. Six very expensive professionals point at you.|'+n+' has an idea for a film about two people who meet on the beach on the last day of the world. “We’ve got one shot before we lose the light. How does it end?”',[
 Q('“Give them one last, glorious dance.”','afterShow',{h:boundary(f)?0:2,career:1,flag:{lastFrame:'dance'}},'You dance so fiercely the gulls fly up. The crowd on the sand joins in when the shot plays back.'),
 Q('“Let them watch the sun go down together.”','afterShow',{t:2,flag:{lastFrame:'sit'}},'For sixty seconds nobody moves. As the screen goes dark a stranger behind you takes the longest breath.'),
 Q('“The world keeps turning. They’re late for work.”','afterShow',{career:2,flag:{lastFrame:'run'}},'You run in opposite directions and collide twice. The audience demands an encore.')
 ]);
 if(f.show==='private')return D(15,'booth','Seven folding chairs',
 'The lights go down. Onscreen, the year-old image of '+paper[0]+' shivers into focus. '+paper[1]+'|Then your own handwriting fills the wall.|“'+wish+'”',[
 Q('“I still want that.” Say it to '+n+'.','afterShow',{t:2,flag:{read:'hope'}},'Nobody looks at you while you speak. Under the armrest, a hand finds yours.'),
 Q('“Let’s make another one, for next year.”','afterShow',{career:1,flag:{read:'again'}},'Seven chairs scrape the floor at once. Bee already has a camera.'),
 Q('Leave the original with the projectionist for safekeeping.','afterShow',{flag:{read:'keep'}},'She opens a drawer full of family films. “It’ll be in very good company.”')
 ]);
 return D(15,'beach','The girl with the paper boat',
 'Bee has made a six-minute film about an old woman who folds paper boats at a Bangkok pier. In the last shot the woman waves directly at you.|“My grandmother,” Bee says. “She thinks I’m still selling tickets.”|You hear the ring of an international call.',[
 Q('Turn Bee’s phone around to show the crowd.','afterShow',{t:2},'Her grandmother waves exactly the way she did in the film. Two hundred strangers wave back.'),
 Q('Ask her grandmother for a folding lesson.','afterShow',{flag:{boatLesson:true}},'By the time the last light fades, a paper fleet covers the front row.'),
 Q('Offer to work on Bee’s next film.','afterShow',{career:2},'“Good. Next Monday morning. Bring waterproof shoes.” You’ve never been hired so fast.')
 ]);
 }
 case 'afterShow':
 if(!boundary(f)&&!mutual(s))return D(15,'beach','Five steps into the sea',n+' walks to the water’s edge. “Can we take a breath? I don’t want to rush past what happened just because the credits rolled.”|A wave steals one of your socks.',[
 Q('“Of course.” Walk side by side for a while.','moon',{t:1},'You set an easy pace. Without a word, '+n+' slows down to match it.'),
 Q('“Can we keep this a friendship?”','moon',{t:1,flag:{close:'friend'}},'“I’d like that.” The tide brings back your sock.'),
 Q('“Can I have one minute alone?”','moon',{},'You watch the waves until your shoulders relax. Then you walk back.')
 ]);
 return D(15,'beach','Five steps into the sea',
 (f.show==='private'?'After the screening, the two of you take a bus to the beach. ':'The crew take down the screen. '+screening)+n+' stands ankle-deep in the surf, trousers rolled high. “Do you know the best thing about the last day of a shoot?”|“What?”|“Tomorrow I can call you and you’ll know it’s because I wanted to.”',[
 ...(mutual(s)?[
 Q('“Call me now.” Pick up on the first ring.','voice',{h:2},'Your phones are five steps apart. '+n+' turns toward the open water to hide a smile.','heart'),
 Q('“I want to kiss you. May I?”','moon',{h:2,flag:{shoreKiss:true}},'“Please.” A wave breaks against your calves. You’re still kissing when the next one comes.','heart')
 ]:[]),
 Q('Wade in and ask what happens tomorrow.','moon',{t:2},'The water is freezing. You both pretend it’s lovely for almost ten seconds.'),
 Q('Lend '+n+' one dry sock. Keep the other.','moon',{t:1},'You limp up the beach like two sailors who’ve forgotten how to walk on land.')
 ]);
 case 'voice':{
 if(mutual(s)&&f.arcResult==='shared'&&f.restored!=='wait'&&f.tone==='love'){
  const confession={
   jiho:'I’ve spent all day trying to work out how to say this without an audience. Now there’s one person listening and I’m terrified.',
   mira:'I wrote this down in case I forgot it. Then the paper got wet. Good. It was three pages long.',
   doy:'I set the camera down. It’s going to miss the best part of the evening.',
   haeun:'There’s a thing I sew inside every coat I make for someone I love. A little white star. Look inside your cuff.',
   niran:'My mum asked me which end of the table you like. I told her the one next to me. She went very quiet. Then she said, finally.',
   mali:'I made you a whole mix of songs to say this for me. But the voice I want you to hear is mine.'
  }[who];
  return D(15,'beach','The voice I wanted you to hear','“'+confession+'”|The wind drops for just long enough.|“'+u+', I love you.”',[
   Q('“I love you too.” Walk the five steps to the water.','moon',{h:2,t:1,flag:{declared:true}},'Two phones go into one coat pocket. “Say it once more,” '+n+' asks. This time you whisper it.','heart'),
   Q('“I want to say it when I’m ready. Can we take our time?”','moon',{t:2,flag:{slowDown:true}},'“Yes. I’m glad I said it. I can wait to hear it.”'),
   Q('“I care about you. But I only want a friendship.”','moon',{flag:{close:'friend'}},'“I’ll need a little time.” You stay on the line until the sun disappears.')
  ]);
 }
 return D(15,'beach','Say it first',
 '“Hi, '+u+'. I heard you were in Busan. Are you seeing anyone?”|A year ago, someone else chose the words that played on the rooftop in Seoul. This time the line is clear. You can hear the sea twice.',[
 Q('“I’m looking at the person I love.”','moon',{h:2,t:1,flag:{declared:true}},'The call ends. '+n+' crosses the five steps in two. “I love you too.”','heart'),
 Q('“I’m still angry about four o’clock.”','moon',{t:2,flag:{repair:'admit'}},'“I know. Tomorrow I’ll call the board again and tell them exactly when I knew. You can listen.”'),
 Q('“Can we stay on the line a little longer?”','moon',{h:1,t:1},'A small laugh reaches you twice, once on the wind and once against your ear.')
 ]);
 }
 case 'moon':{
 const friend=boundary(f);
 if(f.slowDown&&!friend)return D(15,'beach','The next small thing','“What about tomorrow?” '+n+' asks. “Just tomorrow. What would feel right?”',[
 Q('“Breakfast at the station. We’ll take it from there.”','depart',{flag:{vowPlan:'mend'}},'You decide to meet somewhere with a window seat and endless refills.'),
 Q('“Some time to think on my own.”','depart',{flag:{vowPlan:'alone'}},'You agree to catch separate trains.')
 ]);
 if(conflictOpen(s)&&!friend)return D(15,'beach','The last light','“I can’t make plans tonight. But I don’t want to leave without saying thank you for the good parts.”|Across the bay, the bridge goes dark.',[
 Q('“No promises tonight. Just walk me back?”','depart',{t:1,flag:{vowPlan:'distance'}},'The walk to the bus stop takes the long way round.'),
 Q('“I’d like to go on my own.”','depart',{flag:{vowPlan:'alone'}},'You watch the last lights of the food stalls blink off as you walk home.')
 ]);
 return D(15,'beach','After the good part',
 (f.read?'You remember what you wrote.':'You turn over a copy of the old title card.')+' “'+wish+'”|'+(friend?'“The best thing about a friendship like this is getting to plan for it. Where do you want to be next year?”':'“If I’d told you the whole truth at four, what would we be planning right now?”')+'|Over the bridge the last lights go out.',friend?[
 Q('Plan a reunion, same night every year.','depart',{t:1,flag:{vowPlan:'annual'}},'You give the evening its own name in your calendars.'),
 Q('“Let’s find out who we are on our own first.”','depart',{career:1,flag:{vowPlan:'alone'}},'Two train reservations, going different ways. You both choose windows.')
 ]:[
 Q('“A place to come home to.”','depart',{flag:{vowPlan:'roots'}},'You draw a floor plan in damp sand. Each of you puts the kettle in the same place.'),
 Q('“Different cities. An awful lot of phone calls.”','depart',{flag:{vowPlan:'road'}},'You compare schedules until you’ve found a week in March.'),
 f.show==='create'?Q('“A second film. This time we make it together.”','depart',{flag:{vowPlan:'work'}},'The first production meeting lasts until the stalls open for breakfast.','film'):null,
 Q('“I’m still hurt. I’d want to rebuild slowly.”','depart',{flag:{vowPlan:'mend'}},'“I can do slowly.” '+n+' takes a step back so you can set the pace.')
 ].filter(Boolean));
 }
 case 'depart':{
 const friend=boundary(f);
 const line={distance:'You wake with sand in both pockets. You meet again under the station clock.',roots:'You still have sand in your shoes from that impossible floor plan.',road:'The week in March is circled on both your phones.',work:'Your first draft is on the back of a bus ticket.',mend:'Your promise to go slowly survived the night.',annual:'A year from now, both your calendars say BUSAN.',alone:'The departure board puts you on different trains.'}[f.vowPlan];
 return D(16,'tracks','The platform clock',line+'|You find '+f.keepsake+' in your pocket. '+n+' reaches for a pen. “Give me one last minute. What should we put on the back of our tickets?”',[
 Q(f.slowDown?'“One morning at a time.”':conflictOpen(s)&&!friend?'“For the good parts. Thank you.”':friend?'“You can always call me.”':'“I want you, even on the ordinary days.”','platformEnd',{...(friend||conflictOpen(s)?{t:2}:{h:2}),flag:{ticket:'want'}},'The letters come out crooked. You keep them that way.',friend||conflictOpen(s)?'':'heart'),
 Q('“Tell me the hard things first.”','platformEnd',{t:2,flag:{ticket:'true'}},'“I was jealous. And I’m proud of you. I’m going to get better at telling you both.”'),
 Q('Write the title of your next project.','platformEnd',{career:2,flag:{ticket:'job'}},'“Keep that somewhere safe. I want to see it ten feet high one day.”','pen')
 ]);
 }
 case 'platformEnd':{
 const opts=futureOptions(s),friend=boundary(f);
 const missed=opts[0][0]==='return'&&f.vowPlan!=='mend';
 const line=friend?'“I didn’t know you could choose a family until I met you.”':conflictOpen(s)?'“I care about you. But I need some distance. I can’t promise you a relationship.”':missed?'“I meant what we said on the beach. I need to build a little more trust before I can promise that much.”':f.declared?'“I love you. I’d like you to hear that somewhere dry for once.”':'“If you want me in the next part, this is me saying yes.”';
 return D(16,'tracks','Before the doors close',line+'|'+pressure+'The first train pulls in. The announcement says you have a minute. You know exactly how much can happen in one.',opts.map(([kind,label])=>{
 const solo=kind==='solo2',pair=solo?soloPages[p.job]:futures[who][kind];
 const chapter={kind,id:kind+'-'+(solo?p.job:who),name:pair[0],person:solo?null:who,part:2,arcAfter:f.arcAfter||'',letter:letterFor(s,kind),closing:festivalResult(f),body:pair[1],side:festivalResult(f),jobText:solo?job[4]:''};
 return Q(label,'end',{end:chapter},'',!solo&&kind!=='break'&&kind!=='kindred'?'heart':'');
 }));
 }
 default:throw Error('Missing Busan scene '+node);
 }
}
function festivalResult(f){
 return {award:'The board restores your prize. A year of paid work in Bangkok begins in May.',share:'The board funds a traveling workshop for the entire crew. The first class in Bangkok fills in an hour.',indie:'You trade the prize for a small independent production in Bangkok, with your name above the title.',free:'The prize goes back into next year’s fund. All seven of you get your films back.'}[f.ruling];
}

// Each route spans three episodes. Each promise has its own follow-through.
// Reconsidering together and breaking a promise have different costs and aftermaths.
function personalArc(s,{D,Q,n,u,C}){
 const {node,who,f}=s;
 const friends=f.tone==='friend'||f.close==='friend'||f.close==='pause'||f.arcResult==='apart';
 const near=(romance,pal)=>friends?pal:romance;
 const close=near({a:1,h:1},{a:1,t:1});
 const fork=(label,path,echo,fx={})=>Q(label,'arc_pact',{...fx,flag:{arcPath:path}},echo);
 const pact=(label,task,echo)=>Q(label,'dispatch',{k:1,flag:{arcPact:task}},echo);
 const keep=(label,echo)=>Q(label,'arc_action',{v:1,t:1,flag:{arcMove:'kept'}},echo);
 const change=(label,echo)=>Q(label,'arc_action',{flag:{arcMove:'change'}},echo);
 const breakWord=(label,echo,fx={})=>Q(label,'arc_action',{b:2,t:-1,...fx,flag:{arcMove:'broke'}},echo);
 const kept=f.arcMove==='kept',changed=f.arcMove==='change';
 const decide=(label,outcome,echo,fx)=>Q(label,'truth',{...fx,flag:{arcResult:outcome}},echo);
 const commit=(label,echo)=>kept?decide(label,'shared',echo,{t:1,a:1,k:1,v:1}):decide(label,'healed',echo,{t:1,a:1,v:1,b:-1});
 const ease=(label,echo)=>decide(label,'healed',echo,{t:1,b:-1});
 const leave=(label,echo)=>decide(label,'apart',echo,{b:1,t:-1});
 const beach=(title,body,options)=>D(10,'beach',title,body,options);
 const booth=(title,body,options)=>D(12,'booth',title,body,options);
 const later=(title,body,options)=>D(14,'booth',title,body,options);
 const oldSave=!f.arcPact;
 const pre=oldSave?'':f.asked?'Before '+n+' can answer, ':'';
 const result=f.arcResult;
 const outcome=(shared,healed,apart)=>result==='shared'?shared:result==='healed'?healed:apart;
 const final=(label,echo,after,fx={})=>Q(label,'openAir',{...fx,flag:{arcResult:result||'healed',arcAfter:after}},echo);
 const tender=(label,echo,after)=>final(label,echo,after,close);
 const space=(label,echo,after)=>final(label,echo,after,{v:1});
 const help=(label,echo,after)=>final(label,echo,after,{career:1});
 const promise=f.arcPact;
 // A 2.0 save might already be at the hearing. Let it pick up here without
 // manufacturing an earlier crisis, breach or commitment.
 if(node==='arc_payoff'&&!result){
  const [detail,a,b]={
   jiho:['a contract that would put his private life back on billboards','Help him rehearse a polite refusal.','Jiho turns down the campaign and gets his first full weekend off in a year.'],
   mira:['a writing credit she owes a friend','Offer to proofread her dedication.','Mira’s new comedy opens with two names, each under a little moon.'],
   doy:['a job in Lisbon with an old flame','Ask what he wants to bring back to Busan.','Doyun gives his first class in his father’s shop. The lesson is how to look at your own street again.'],
   haeun:['a bridal campaign that wants to hire her whole workshop','Ask the stitchers how they want to be paid.','The shop’s first bridal commission pays for seven sets of new shears.'],
   niran:['a family restaurant about to change hands','Help him draft a proposal for the staff.','The cooks take over the restaurant’s lunch service. Niran learns to sit at a table.'],
   mali:['a tour manager who wants to choose her opening song','Offer to listen to her version.','Mali opens the tour with sixty seconds of Busan rain.']
  }[who];
  return later('While the reel rewinds',n+' pulls up a chair. The two of you have ten minutes to talk about '+detail+'.|“Could I borrow a little courage?”',[
   help(a,'You get right to work.',b),
   tender('“You can borrow my ten minutes. Tell me the whole thing.”','You listen until the reel clicks to a stop.',b),
   space('“Sleep on it. We’ve had a long night.”','“I might take a week.”',n+' sleeps through the first alarm in months and makes a decision over breakfast.')
  ]);
 }

 if(who==='jiho'){
  const cue=promise==='cue', back=promise==='back';
  if(node==='arc_offer')return beach('The uninvited third wheel',
   'Jiho stops tying his shoe. Behind you, a long lens vanishes into a beach umbrella.|His agent calls. “We can buy the pictures. But the new campaign gets a year of Sunday breakfasts with Han Jiho.”|“At Grandma’s place,” he says. “They want a camera in her kitchen.”',[
    fork('“What if you build them a fake kitchen?”','set','“Can I get a fake grandson too?” He laughs, then asks what a set would cost.',{career:1}),
    fork('Kneel to tie the other shoe. “What do you want?”','kitchen','“One Sunday where I can fight with her about the crossword.” You finish the knot.',close),
    fork('Find out what the photographer actually caught.','set','It’s Jiho on one knee with you in front of him. The shoelace is just outside the frame.')
   ]);
  if(node==='arc_pact')return beach('Sunday at nine',
   (f.arcPath==='kitchen'?'His grandmother sends a picture of the crossword. The clue is “a man paid to pretend.” She’s written GRANDSON in the margin.':'The agent turns down a replica. “Authenticity,” Jiho repeats. “That’s a lot of syllables for a kitchen.”')+
   '|“If they call back, I’m going to smile and agree out of habit. Will you help?”',[
    pact('“I’ll get you a minute alone before you answer.”','back','You agree on a signal. If he touches his cuff, clear the room.'),
    pact('“I’ll play your stand-in. We could offer a sketch.”','sketch','He casts you as a possessive rice cooker. He’ll be the toast.'),
    pact('“I’ll hold up one cue card. You choose the words.”','cue','He writes four words on the back of a receipt. SUNDAYS ARE MY GRANDMOTHER’S.')
   ]);
  if(node==='arc_cost')return booth('An audience of one',
   pre+(pre?'his':'His')+' agent appears on a video call. The breakfast deal would finance that silent comedy. A producer is waiting to hear him say yes.|'+
   (oldSave?'Jiho scribbles a sketch about a rice cooker. “Can we offer this instead?”':cue?'Jiho is smiling. His eyes drop to the receipt in your hand.':back?'Jiho touches his cuff. Even the projectionist is leaning in.':'“Rice cooker,” Jiho mouths. “You’re on.”'),[
    breakWord('Take the phone. “Sunday at nine. I’ll get you in.”','“You don’t have a key,” Jiho says quietly. The producer starts writing.'),
    keep(cue?'Lift the receipt where only he can see it.':back?'Take everyone out and close the door for a minute.':'Pop up behind him with a terrific impression of boiling rice.',
     cue?'He reads his own sentence aloud, stumbles and finishes it anyway.':back?'A minute later he opens the door himself. “I said no. Now what?”':'He mimes a jealous slice of toast. The producer laughs hard enough to drop her phone.'),
    change('“Could we take a still of the kitchen instead?”','“It’s her house,” he says. “I wish we’d asked her first.”')
   ]);
  if(node==='arc_action')return booth('A very expensive laugh',
   (kept?'“We could try a comedy spot,” the producer concedes.':changed?'Jiho sends a quick apology to his grandmother.':'Jiho corrects the producer. “Nobody’s coming into that kitchen.”')+
   '|His grandmother texts him a voice note. “Ask if they’ll take an old woman on a soundstage. I’ve always wanted the work.”|The producer holds out for a sample.',[
    leave('Forward the whole voice note without asking.','He stops the upload. “How many times do we have to learn this?” He ends the call.'),
    ease('Ask if she’d like a separate audition tomorrow.','She demands a proper hairdresser. He asks for a second appointment for himself.'),
    commit(kept?'Put your shoe on your hand. Play the grandson.':'“I got ahead of you. Can I help with a fresh take?”',
     kept?'“Are those your good socks?” Jiho croaks in a perfect imitation of his grandmother. The producer asks for a budget.':'“You get one line.” He gives you the best one. Together you pitch an audition in the studio.')
   ]);
  return later('A seat at Sunday lunch',outcome(
   'The studio wants a pilot with two generations of the Han family. Grandma negotiates twice Jiho’s rate.',
   'His grandmother books her own screen test. Jiho gets a text from her new agent asking him to stay in the car.',
   'Jiho pulls out of the deal. A small grocery chain hires his grandmother directly. She sends back a crate of pears.')+
   '|“You know what this makes me, '+u+'?”',[
    help('“Her driver. Shall I draw you a map?”','He mimes backing into a hedge.','Jiho turns the journey to his grandmother’s first shoot into a three-minute silent comedy.'),
    tender(near('“Free on Sundays. Want to spend one with me?”','“Working for free. Six letters.”' ),near('“Several,” he says before he can rehearse it.','“Unpaid,” he says. “Grandma’s best rate.”'),'Jiho keeps one square in his calendar blank every week. His grandmother fills it in with a pencil.'),
    space('“The second most famous Han.”','“Third. You should meet our dog.”','His grandmother’s first fan letter comes from Jiho, signed in his best schoolboy handwriting.')
   ]);
 }

 if(who==='mira'){
  const draft=promise==='draft',mic=promise==='mic';
  if(node==='arc_offer')return beach('An accusation in blue ink',
   'A post about Mira’s new comedy is climbing the charts. Somebody has put her scene of a bride stuck in a lift beside a drama student’s sketch. The dialogue matches down to the hiccup.|“I know the student,” Mira says. “We shared a dressing room for eight years.”',[
    fork('“Will you read both parts for me?”','lines','She plays the bride with an astonishingly good moustache made of seaweed.',{a:1}),
    fork('“Are you going to lose the part?”','studio','“They’ll let me keep the part. They’d be delighted if I stopped writing.”',{career:1}),
    fork('“Did you take her words?”','lines','“I think I did.” Mira grips your sleeve. “I think she took mine too.”')
   ]);
  if(node==='arc_pact')return beach('The girl in the lift',
   (f.arcPath==='lines'?'In the sketch, the lift operator is a little girl. Mira can still do the voice. “I was twelve. Yejin was thirteen.”':'Mira opens an old photo. Two child actors in matching wigs are taking turns at a battered typewriter.')+
   '|“We wrote it together. I remembered the joke as mine.” Her studio wants a statement before midnight. “What can you do while I call Yejin?”',[
    pact('“I’ll ask them to hold the microphones.”','mic','“An hour. Give us that long without anybody listening.”'),
    pact('“I’ll find the oldest page with both your names.”','draft','She gives you access to a folder containing several thousand pages and one photo of a very fat cat.'),
    pact('“I’ll get a copy of the press statement first.”','press','“If they mention Yejin, read it to me before they send it.”')
   ]);
  if(node==='arc_cost')return booth('Two little moons',
   pre+(pre?'a':'A')+' publicist sends you a draft accusing Yejin of extortion. A reporter is already on hold. Mira is still trying to get her old friend on the phone.|'+
   (oldSave?'“Can you read the draft to me? I need to know what they’ve said.”':draft?'You find the original. Two names, two moons. On the back is Yejin’s childhood address.':mic?'She shows you the time. The hour you promised her is up in three minutes.':'They want to distribute the statement in thirty seconds.'),[
    change('Ask the reporter to hear Mira’s side right now.','Mira closes her phone. “I haven’t heard Yejin’s side yet.”'),
    breakWord('Approve the statement to protect Mira’s role.','Mira cancels the release with seconds to spare. “Do you know what that would have done to her?”'),
    keep(draft?'Cover the address. Give Mira the signed page.':mic?'Get the reporter to wait until the hour is up.':'Stop distribution. Read the accusation to Mira.',
     draft?'“She drew her moon upside down. She always said it was a boat.”':mic?'The reporter agrees. You can hear the furious clatter of a keyboard over the line.':'“Extortion? She asked me for a credit and a coffee.”')
   ]);
  if(node==='arc_action')return booth('The next line',
   (kept?'Yejin finally calls.':'Mira asks you to stay off the line until she invites you back. A few minutes later she does.')+
   '|“I’d like my name on the joke,” Yejin says. “But I’d also like to change the last line. I was thirteen. It was awful.”|Mira looks at you. “We need an audience of one.”',[
    commit(kept?'Read the stage directions. Give them their cue.':'Apologize to both women and offer to take their notes.',
     kept?'Two voices jump in on the same syllable. The bride delivers the punch line just as the doors finally open.':'You type until they agree on every comma. You put both names at the top and wait for permission to send.'),
    leave('Tell them to fight about the credit after the release.','Yejin goes quiet. Mira puts her headphones in and finishes the call without you.'),
    ease('Cancel the call with the reporter. Give them the night.','The studio objects. Mira turns her phone face down, picks up a pencil and keeps writing.')
   ]);
  return later('Going up',outcome(
   'Mira has a new title page with two names. Under them, in very small type, Yejin has put “Lift operator still available for hire.”',
   'The studio postpones the reading. Yejin and Mira send each other a line every hour until they have an entirely new scene.',
   'Mira withdraws the scene. The next draft begins with a bride and twelve flights of stairs.')+
   '|The cinema lift dings. “We’ve got four floors to get a laugh out of somebody.”',[
    tender(near('Offer your arm. “I seem to have misplaced my bride.”','Make the worst possible lift music with your mouth.'),near('“Check the lost property box.” Her hand slips into yours.','Mira joins you in harmony. A startled usher asks if you do weddings.'),'Mira tries out material in lifts all winter. Her first comedy gets a standing ovation on the fifth floor.'),
    help('Offer to play an unreasonable building inspector.','Mira fails your inspection by laughing.','An inspector with your exact taste in shoes turns up in the third act of Mira’s comedy.'),
    space('“I think you’ve earned four floors off.”','She presses the button for the scenic route.','Mira and Yejin eventually get that coffee. They stay until the chairs go up on the tables.')
   ]);
 }

 if(who==='doy'){
  const plan=promise==='plan',quiet=promise==='quiet';
  if(node==='arc_offer')return beach('A key on a silver chain',
   'A woman steps out of the crowd and drops a little key into Doyun’s hand. “Your father’s darkroom. I kept meaning to give it back.”|Doyun forgets to introduce you. She does it herself. “I’m Sori. We were engaged once.”',[
    fork(near('“How long have you two been meeting?”','“Were you ever going to tell me?”'),'key','“This is the first time in three years.” He drops the key twice before it goes into his pocket.',near({j:1},{})),
    fork('Step away so they can talk.','key','Before you reach the rail he’s beside you. “You can stay. I’d actually like it if you did.”'),
    fork('Shake her hand. “You must have stories.”','work','“He proposed with a light meter.” Doyun looks at the sky as if asking it to open.',close)
   ]);
  if(node==='arc_pact')return beach('The second camera',
   (f.arcPath==='key'?'“We broke it off because we never saw each other,” Doyun says. “Then we missed each other so much we went on working together.”':'Sori opens a portfolio of Portuguese fishing boats. A corner of one picture is burned away. “There’s only one person I trust to finish these.”')+
   '|Sori wants him in Lisbon for six weeks. The fee could keep his father’s shop open. “If she calls tonight, will you do me a favor?”',[
    pact('“I’ll help you ask for a schedule that leaves time for home.”','plan','“I want to be here when Dad hands over his tools. The first Saturday in December.”'),
    pact('“I’ll give you the room to take the call alone.”','quiet','“And I’ll tell you what we decide, even if it’s an answer you hate.”'),
    pact('“I’ll tell you when I’m scared instead of disappearing.”','say','He turns the little key in his pocket. “I could stand to learn that one too.”')
   ]);
  if(node==='arc_cost')return booth('Six weeks in Lisbon',
   pre+(pre?'the':'The')+' screen lights up with Sori’s name. She needs an answer by dawn. There’s a photo of two plane tickets, their seats side by side.|'+
   (oldSave?'Doyun sees you hesitate. “What worries you most about that?”':plan?'On the first Saturday in December, the cameras are due at sea.':quiet?'He reaches for his headphones. A second pair is lying on the desk.':'You feel the old urge to go somewhere he can’t find you.'),[
    keep(plan?'Find a relief operator for that first Saturday.':quiet?'Step into the corridor. Leave the headphones.':near('“I’m afraid you’ll go and remember why you loved her.”','“I’m afraid you’ll leave your dad to handle the shop alone.”'),
     plan?'A former student of his father’s offers to take the camera for two days.':quiet?'Through the glass, you see Doyun lift the little key to the camera.':near('“I remember already. I also remember why we ended it.”','“Me too. Let’s see if Dad has an opinion.”')),
    breakWord('Take the call yourself. “He’s staying.”','Sori asks to speak to the man whose name is on the ticket.',near({j:2},{})),
    change('Make him a counteroffer. “Stay and shoot here with me.”','“I’d love to. Would your budget cover Dad’s rent?”')
   ]);
  if(node==='arc_action')return booth('A second pair of hands',
   (kept?'Doyun sets the call to speaker and invites you back in.':changed?'Sori offers to move one week of the shoot to Busan.':'“I decide where I go,” Doyun says. Sori waits.')+
   '|“I left something out,” Sori admits. “The client wants your father to teach a workshop for us. Could we put him on the payroll directly?”',[
    leave('Refuse to be involved while Sori’s in the picture.','Doyun steps away with the phone. For the first time this evening he takes the key off its chain.'),
    commit(kept?'Hand Doyun a pencil. “Let’s ask your dad what he charges.”':'“I spoke for you. I’m sorry. Would you like me to call your dad?”',
     kept?'The price comes back in three currencies and an astonishing number of custard tarts.':'Doyun nods. You dial his father, say hello and let the two of them work out the dates.'),
    ease('Offer to cover the shop while they talk it over.','“Can you fix a lens?” You admit you could probably sweep a floor. A brief smile.')
   ]);
  return later('The price of a ticket',outcome(
   'The workshop sells out. His father agrees to teach if the first class can be in Busan. Doyun books a shorter trip and a seat by the window.',
   'Sori pushes the shoot back a month. Doyun’s father agrees to try one class. When he asks for a piece of chalk, Doyun finds him a whole box.',
   'Doyun passes on Lisbon. Sori hires his father for the workshop anyway. His father sends him a photograph of the deposit slip.')+
   '|Doyun opens his hand. A square of paper, smaller than a stamp. “My first ticket to Dad’s darkroom. It cost me one molar.”',[
    space('“Tell him to update his prices.”','“He did. The second year it was a week of washing socks.”','His father starts a scholarship for students willing to sweep a darkroom. It fills in a day.'),
    help('Offer to design a ticket for the new class.','Doyun suggests a little tooth in the corner.','Everyone in the workshop gets a ticket stamped with one perfectly square molar.'),
    tender(near('“How much for a seat next to you?”','“Do you give a discount to very old friends?”'),near('“On the house.” He takes a little longer than necessary to place the ticket in your palm.','He squints at you. “Can you still lift a broom?”'),'Doyun keeps a spare stool beside his at every class, even when the classroom is a boat.')
   ]);
 }

 if(who==='haeun'){
  const button=promise==='button', shop=promise==='shop';
  if(node==='arc_offer')return beach('A proposal in a garment bag',
   'A motorcycle courier nearly sinks into the sand getting a dress to Haeun. An open ring box tumbles out of the pocket.|“Oh, Minseok.” She closes it with one finger. “My old boyfriend. His family owns the mill that supplies half the workshops in Seoul.”',[
    fork(near('“Do I need to start worrying?”','“Should I be planning a party?”'),'old','“You should be finding the other earring. I think the tide took it.”',near({j:1},{})),
    fork('Read the card tied to the hanger.','mill','A single line in immaculate print. “I’ve reserved the stage for us tomorrow.”'),
    fork('“What do you wish was in the box?”','old','“A thimble.” Her voice wobbles on the last syllable. “I know what to do with one of those.”',close)
   ]);
  if(node==='arc_pact')return beach('The cost of a yes',
   (f.arcPath==='old'?'“His mother once made me try this dress on at dinner. They’d already had the waist taken in.”':'The mill has reserved the last ten minutes of its bridal show for a marriage proposal.')+
   '|“They’ve offered us two years of cheap silk for a yes on stage. He actually wants to marry me. I’m saying no to both.” Her workshop asks about the discount. “What do I do about my team?”',[
    pact('“I’ll put another mill on the phone for you.”','mill','Haeun rattles off a list of fabrics. You get as far as the second silk before you ask her to slow down.'),
    pact('“I’ll help you call a workshop vote on the fabric budget.”','shop','“No one votes on the ring.” You underline that twice.'),
    pact('“I’ll help you return the dress on your terms.”','button','“With the changes I’d have made.” She snaps a single pearl button into your hand. “Hang on to this.”')
   ]);
  if(node==='arc_cost')return booth('The runaway button',
   pre+(pre?'a':'A')+' photograph arrives from the mill. A banner above tomorrow’s stage reads CONGRATULATIONS, HAEUN. Someone has sent a copy to her entire workshop.|'+
   (oldSave?'Haeun hands you the number of a different supplier. “Any chance we can switch?”':button?'She opens the bag and hands you a seam ripper. “I want my name off the lining.”':shop?'Seven worried faces appear on her phone. The price of silk has just doubled.':'The new mill can deliver for less if the whole workshop changes patterns.'),[
    change('Offer to pay the difference out of your own pocket.','“I know what it costs to be the one who pays for everybody.” Haeun closes your wallet.'),
    keep(button?'Unpick the label. Fasten the pocket with her pearl.':shop?'Show the team the new costs. Let each person speak.':'Ask the new mill for sample lengths and a written price.',
     button?'She tucks a hand-stitched NO inside the pocket. “He’ll know where to look.”':shop?'One stitcher has an aunt with a roomful of unsold silk. A second offers a van.':'Two meters of silk are already on a motorbike. The driver asks whether to bring snacks.'),
    breakWord('Ask Minseok to leave the banner up until the discount clears.','“Take it down,” she tells him over your shoulder. She doesn’t look at you.',near({j:1},{}))
   ]);
  if(node==='arc_action')return booth('What the dress was worth',
   (kept?'A stitcher calls with a suggestion.':changed?'Haeun turns down the money. Her phone buzzes again.':'“When I say no, I mean now.” She lets you sit with that before she takes another call.')+
   '|The team want to open a mending stall in the space Minseok reserved. “A whole bridal show full of dresses that don’t fit,” says a voice. “We’ll make a fortune.”',[
    commit(kept?'“Could I be your first customer?” Offer up a cuff.':'Withdraw the offer and ask the team what help they want.',
     kept?'She folds your sleeve up one turn. “That’s my entire hourly rate. Is this a good time to mention it?”':'They need a price board and somebody to hold it. You volunteer. Haeun hands you the chalk.'),
    ease('Rent a little table outside the show for one day.','The team agree to give it one afternoon. Haeun draws up a list of everything they can borrow.'),
    leave('“Let Minseok sort this out. He owes you.”','Haeun folds the dress away. “I don’t want any more favors from that family.”')
   ]);
  return later('A dress with room to breathe',outcome(
   'A video arrives from the mending stall. The first bride has paid double so she can take a deep breath and still eat cake.',
   'The stitchers take over a borrowed table beside the bridal show. By lunch they’ve let out five waistbands and fixed a magician’s cape.',
   'Haeun sends the ring back. The stitchers rent a room over a bakery to mend dresses on Saturdays.')+
   '|She makes a thimble out of the foil on her chocolate. “There. Exactly what I wanted.”',[
    tender(near('Offer your hand. “Do they come in pairs?”','Make a matching one for her other thumb.'),near('“I’ll need a fitting.” She runs a thumb over your knuckles, very slowly.','She salutes you with both thumbs. “Now I can retire.”'),'Haeun keeps the foil thimble in her best sewing box. New apprentices always ask what it cost.'),
    space('“What did you tell Minseok?”','“I wished him well. Then I sent his mother a bill for alterations.”','Haeun charges the mill for every hour her team spent fixing its mistakes. The invoice is paid in full.'),
    help('Write a sign for the next mending stall.','“Weddings, funerals, awkward reunions.” She adds “and capes.”','A magician recommends the stall to his friends. By spring Haeun knows exactly how to sew a pocket for a dove.')
   ]);
 }

 if(who==='niran'){
  const chair=promise==='chair',cook=promise==='cook';
  if(node==='arc_offer')return beach('Table twelve for sale',
   'Niran’s mother sends a photo of a smiling stranger measuring the restaurant. Under it, a message for her son. “Excellent news. If we sell this week I can finally take you to Italy.”|“She hates flying.” He counts the little lunch boxes twice. “She hates being on a stepladder.”',[
    fork('“When did she last get a day off?”','rest','“We were closed three days last year.” He thinks. “She spent them painting the ceiling.”',{a:1}),
    fork('“Can the staff afford to take it over?”','staff','He draws a seating plan in the sand. Half the names belong to people who taught him to cook.',{career:1}),
    fork('Ask which part he would miss most.','staff','“The argument about the fan. Every table wants it pointing the other way.”')
   ]);
  if(node==='arc_pact')return beach('The family discount',
   (f.arcPath==='rest'?'His mother calls back. “I’d like to have my knees for another twenty years.”':'The night cook has wanted to buy a share for a decade. Niran has never let her see the books.')+
   '|A chain wants the family name and every recipe. His mother is ready to sell the lease. “Can you help me get through one conversation without offering to work another shift?”',[
    pact('“I’ll save your mother the first word.”','chair','“And the last, if you know her.” He turns one box over and writes MUM on the lid.'),
    pact('“I’ll get the night cook a seat at the table.”','cook','He sends her an invitation. She replies with a photograph of her own chair.'),
    pact('“I’ll separate the price of the lease from the recipes.”','books','His mother sends the offer in twelve photos. Half of them include a very handsome thumb.')
   ]);
  if(node==='arc_cost')return booth('An offer before closing',
   pre+(pre?'the':'The')+' restaurant calls. The buyer has taken a seat at table twelve. He wants the handwritten recipe book on the table before the soup arrives.|'+
   (oldSave?'Niran shows you the offer. “Can we separate the lease from the recipes?”':chair?'His mother leans toward the phone. Niran opens his mouth to volunteer for mornings.':cook?'You recognize the night cook’s chair at the edge of the picture. She’s still in the kitchen.':'Page seven lists the price of a lifetime of recipes. It’s less than the cost of the new tables.'),[
    change('Make the buyer a different offer. One signature dish.', 'Niran looks at you. “Which one could we do without?” You discover you have no idea.'),
    breakWord('Volunteer Niran to take over the early shift.','His mother laughs. Niran doesn’t. “I asked you for one thing.”'),
    keep(chair?'Tap the lid marked MUM. Ask her to speak first.':cook?'Ask them to bring the night cook into the conversation.':'Read out the two prices separately. Wait for a response.',
     chair?'“I want to sleep until the market closes,” she says. “And I’d like my son to eat breakfast sitting down.”':cook?'She arrives carrying a pot and a plan. The buyer slides over.':'The buyer suddenly develops an intense interest in the soup. His mother slips the book under her apron.')
   ]);
  if(node==='arc_action')return booth('What the soup costs',
   (kept?'His mother opens the recipe book to the first page.':changed?'“You can buy a bowl of soup,” his mother says. “I’ll show you what else is in that book.”':'“Nobody’s signing my son up for anything.” His mother holds a page up to the phone.')+
   '|The margins are full of small, spidery names. “Everybody who worked here changed something. That’s why it tastes like this.”',[
    ease('Help her request a week to talk to everyone.','The buyer agrees to come back next Tuesday. Niran’s mother gets him to pay for the soup.'),
    leave('“Those names would make wonderful advertising.”','His mother shuts the book. “Some of those people came here for a fresh start.”'),
    commit(kept?'Suggest a staff supper to decide what stays.':'“I spoke out of turn. Can I take everyone’s order instead?”',
     kept?'The night cook shouts the first vote from the kitchen. “The soup stays. The fan goes.”':'You write down seven different requests for the same soup. When you get to Niran, he asks for a chair.')
   ]);
  return later('Room at the table',outcome(
   'The staff offer to rent the kitchen in shifts. Niran’s mother gets a morning off and spends it in bed watching a four-hour documentary about noodles.',
   'They put the sale on hold. The night cook sends a photo of Niran’s mother eating the first breakfast somebody else has cooked her in years.',
   'The chain walks away. Niran’s mother puts the lease back on the market and takes the recipe book home.')+
   '|Niran opens the last box. “I seem to have packed nothing again.”',[
    space('Ask when his mother plans to go to Italy.','“Next April. She’s been practicing with a stepladder.”','Niran receives a postcard of Rome. In the margin his mother has corrected a recipe for spaghetti.'),
    tender(f.shoreWord==='mango'?'Fill it with green mango, salt and a note.':near('Fold a paper heart into the empty box.','Put in a note giving him the afternoon off.'),
     f.shoreWord==='mango'?'He keeps reading the note long after he’s finished the mango.':near('“Very low in protein,” he murmurs. “Can I have one for tomorrow?”','“I’d better get this laminated.” He slides it behind his driver’s license.'),'Niran starts putting a note in every staff lunch box. The cooks leave their replies under his plate.'),
    help('Draw the first page of the staff cookbook inside the lid.','He dictates. “First, argue about the fan.”','The first printing of the cookbook sells out in an hour. Every cook is credited by name or by a nickname of their choosing.')
   ]);
 }

 if(who==='mali'){
  const drums=promise==='drums',bell=promise==='bell';
  if(node==='arc_offer')return beach('Ten cities, one downbeat',
   'Mali offers you an earbud. A hundred drums rattle your teeth. The music stops. A man’s voice shouts, “Now scream!”|“That’s the opening of my first arena tour. Ten cities.” She passes you the other earbud. “This is the one I wrote.”',[
    fork('Listen to both at once.','drums','Between two enormous drum hits you hear a tiny bell and the unmistakable sound of a ticket being punched.'),
    fork('Sit on her right and listen to her whole version.','bell','The ferry bell seems to swing all the way across the bay. By the end you can hear the boat pulling in.',close),
    fork('“Do you have to do what the man says?”','drums','Mali screams, very politely. A couple passing with a dog hurry away.')
   ]);
  if(node==='arc_pact')return beach('Sixteen bars',
   (f.arcPath==='bell'?'“That ticket punch was the ferryman’s last shift. He let me record it because he wanted to hear the crowd stamp along.”':'“The tour manager says my opening won’t fill an arena. I told him he should come to the pier at rush hour.”')+
   '|She gets sixteen bars at a remote rehearsal tonight. If her cue fails, a substitute will play the whole set to a backing track. “Will you help me try something?”',[
    pact('“I’ll mark the beat for the touring drummer.”','drums','She draws four dots on your hand. “Four beats. I have unreasonable faith in you.”'),
    pact('“I’ll flash a light on the bell, right where you can see it.”','bell','Mali taps out the signal against your wrist. You do it again until she’s satisfied.'),
    pact('“I’ll play the crowd. Teach me to stamp.”','feet','“Others have tried.” She shows you how to catch the second beat on the heel of your shoe.')
   ]);
  if(node==='arc_cost')return booth('Four bars to spare',
   pre+(pre?'a':'A')+' rehearsal feed opens on Mali’s laptop. A row of musicians wait under blue lights. The manager cuts her test to four bars.|'+
   (oldSave?'Mali points down. “Could you stand in for the crowd? Stamp on the second beat.”':drums?'The drummer is watching your hands. The four ink dots are smearing into a single blue cloud.':bell?'Mali looks to her right. The bell will ring only once.':'The booth floor is carpeted. Only a narrow strip under the door is bare wood.'),[
    keep(drums?'Count her in with four fingers against the light.':bell?'Flash the lamp exactly as the bell rings.':'Wedge the door open and stamp on the wood.',
     drums?'The drummer catches your count. A little ripple of snare rolls under the ferry bell.':bell?'Mali hits a low note so precisely the projectionist looks out of the window for a ship.':'The drummer stamps back. One by one the others get to their feet.'),
    breakWord('Run the manager’s backing track to keep the job.','Mali pulls the cable. “That wasn’t my cue.” The video freezes on a roomful of startled musicians.'),
    change('Ask them to slow the whole thing down.','“We’ve got four bars,” says the manager. “Do you want me to play them for you?”')
   ]);
  if(node==='arc_action')return booth('The sound of a full house',
   (kept?'Mali catches the last note on a loop. The musicians are grinning.':changed?'Mali shakes her head. “I know my own tempo.”':'Mali reconnects the cable herself. “I get to decide when I leave the stage.”')+
   '|The drummer has one question. “What do you want the crowd to do when we stop?”',[
    leave('Give the manager his scream.','Your shout comes back through the monitor. Mali lowers the volume and puts her headphones on.'),
    commit(kept?'Hold up a ticket and punch it in time.':'“I got it wrong. Could you show me the beat again?”',
     kept?'The drummer punches a hole in the set list with his stick. Mali misses the last beat because she’s laughing.':'Mali gives you the signal. You follow her all the way to the end of the phrase. The drummer asks for another run.'),
    ease('Ask the drummer to give Mali the room for one more take.','“From the top,” he says. You take a seat with the projectionist and let her conduct.')
   ]);
  return later('Admit one',outcome(
   'The band votes to play Mali’s arrangement live. Her first technical request is ten thousand pieces of perforated cardboard.',
   'The tour agrees to a trial concert in Bangkok. The drummer sends a diagram for a lighting cue he’s named “the little boat.”',
   'Mali walks away from the tour. Before lunch the drummer books her for a midnight set in a room that holds forty.')+
   '|She tears a receipt into two little tickets. “There’s a seat for you if you want it.”',[
    help('Offer to make a short film for the opening.','“Only if you can find me a dog in a captain’s hat.”','At Mali’s next concert, a dog in a captain’s hat gets the second biggest cheer of the night.'),
    space('“May I give mine to the ferryman?”','She turns the ticket over. “He’s got the good seat. I’m making you stand.”','The ferryman comes out of retirement for a single night to collect tickets at the door.'),
    tender(near('“How close to you can I sit?”','“Will you need someone to shout in the wrong place?”'),near('“Here.” She tucks the ticket behind your ear. “That should do.”','“You’re overqualified.” She stamps your ticket with the end of her pen.'),'Mali keeps one little ticket from Busan in the pocket of her favorite stage jacket.')
   ]);
 }
 throw Error('Unknown personal arc '+who+' / '+node);
}

// Unspoken Hearts. Old saves have only chemistry and trust.
// Reconstruct the other traits conservatively from their recorded history.
function bondOf(s,id=s.who){
 const b=s.r[id]||{h:0,t:0}, f=s.f;
 return {a:Math.min(5,Math.floor((b.h+b.t)/4)),v:Math.min(4,Math.floor(b.t/3)),k:id===f.partner&&f.wrap==='vow'?3:Math.min(2,Math.floor(b.t/4)),b:0,j:0,...b}
}
const limitBond=(value,max=12)=>Math.min(max,Math.max(0,value));
function feelings(s,c,x){
 const fx=c.fx||{},f=x.f,id=fx.target||x.who;
 if(!id)return;
 const b=bondOf(s,id), next=x.r[id];
 const adjust=d=>{for(const key of ['a','v','k','j','b'])if(d[key])b[key]=limitBond(b[key]+d[key])};
 adjust(fx);
 if(!c.phone){
  if(fx.h>0&&fx.t>0)adjust({a:1});
  if(['meet','confide','picnic','sing','books','overtime','flowers','kitchen','personal','stayUp','date_walk','date_play','date_tide','date_game','date_truth','date_room','date_window'].includes(s.node)){
   if(fx.t>0||fx.h>0)adjust({a:1});
   if(fx.t>=2||fx.career>0)adjust({v:1});
  }
  if(fx.flag?.push||fx.flag?.listen)adjust({b:2});
  if(fx.flag?.deal==='walk')adjust({b:1});
  if(fx.flag?.deal==='tear'||fx.flag?.kept||fx.flag?.permission||fx.flag?.respect)adjust({k:1});
  if(fx.flag?.team||fx.flag?.answer==='time'||fx.flag?.seat)adjust({v:1});
  if(fx.flag?.promise||fx.flag?.plan==='ensemble'||fx.flag?.public==='duet')adjust({k:1});
  if(fx.flag?.parted&&s.who!==id){
   const old=bondOf(s,s.who);x.r[s.who]={...old,j:limitBond(old.j+1)};
  }
  if(fx.end?.kind==='vow')adjust({k:2});
  if(s.node==='terms')adjust({b:1});
  if(s.node==='truth'&&f.repair==='apart')adjust({b:1});
  if(s.node==='family'||f.repair==='together'&&s.node==='truth')adjust({b:-1});
  if(s.node==='platform')adjust({a:1});
  if(s.node==='date_window'&&f.close==='friend')adjust({j:-2});
 }
 x.r[id]={...b,h:next.h,t:next.t};
}
function readyAtPremiere(s){
 const q=bondOf(s);
 return s.f.intimacy!=='friends'&&q.h>=5&&q.t>=4&&q.a>=3&&q.k>=1&&q.b<=1&&q.j<=1&&(!s.f.pledged||s.f.honored===true)
}
const conflictOpen=s=>bondOf(s).b>=3||bondOf(s).j>=3||s.f.account==='deny'||s.f.arcResult==='apart';
const pastRepair=f=>['together','admit','private'].includes(f.repair);
function rebuilt(s){
 const f=s.f,m=bondOf(s);
 if(!f.arcResult&&!f.restored&&!f.account)return pastRepair(f); // In-progress older edition.
 return !conflictOpen(s)&&m.b<=1&&m.j<=1&&m.k>=2&&m.v>=2&&
 (f.arcResult==='shared'||f.arcResult==='healed'||!f.arcResult)&&
 (f.restored==='plan'||f.restored==='listen'||(!f.restored&&pastRepair(f)))&&
 (f.follow==='done'||!f.follow&&pastRepair(f)&&!f.restored);
}
function mutual(s){
 const m=bondOf(s);
 return !boundary(s.f)&&!conflictOpen(s)&&m.a>=4&&m.t>=5&&m.h>=5&&m.k>=1&&m.v>=2&&s.f.restored!=='wait';
}
const wishesAtWrap={
 jiho:['I can do a thousand interviews. Can we keep the first minute after the premiere for us?', 'the first quiet minute'],
 mira:['When they ask about the writing, will you let me answer first? I’ve waited years to do it.', 'the first answer'],
 doy:['If someone goes after my assistant on opening night, will you help me get her out?', 'the back door'],
 haeun:['My team always gets cut out of the picture. Will you stand with them for the crew photo?', 'a place in the picture'],
 niran:['Mum will still be awake. Would you call her with me before the party? She won’t believe the applause unless she hears it.', 'a call home'],
 mali:['If the hall gets too loud, can we sit outside for a minute? I’ll tap twice on your arm.', 'two taps']
};
const testsAtWrap={
 jiho:['A major director offers you a private meeting right this second. Jiho waits beneath the EXIT sign.', 'Go to Jiho and put both watches face down.', 'Ask Jiho to wait. Take the meeting.', 'You share a whole minute without saying a word. Someone important can wait.'],
 mira:['A critic asks who wrote the original ending. Mira steps up beside you, drawing breath.', 'Slide the microphone into Mira’s hand.', 'Explain the history of the script yourself.', '“I wrote it on a bus.” It’s a tiny sentence. Her hand is shaking when she gives the mic back.'],
 doy:['A photographer corners the camera assistant. The studio head has just waved you into a private reception.', 'Show the assistant the exit Doyun found.', 'Accept the invitation. Doyun can handle it.', 'Out by the loading bay she takes her first deep breath. Doyun hands her a soda.'],
 haeun:['A photographer lines up the stars. A velvet rope keeps the stitchers on the other side.', 'Step over the rope and stand with the stitchers.', 'Take the front row beside the stars.', 'The whole front row follows you. Haeun makes room for one more in the middle.'],
 niran:['The last round of applause is building. The director wants you in the front row. Niran has his phone ready.', 'Call his mother before you bow.', 'Go onstage. The call can wait.', 'Through the cheering you can just make out his mother, shouting louder than everyone put together.'],
 mali:['Two taps on your sleeve. Onstage, the presenter is calling for the sound team to take a bow.', 'Walk out with Mali, just as you discussed.', 'Join the sound team and catch up later.', 'In the quiet stairwell Mali grins at you. “You heard me.”']
};
const differentLead=(s,id=s.who)=>{
 const eligibleIds=eligible(s.p);
 return [s.f.rival,s.f.partner,s.f.previous,s.first,s.f.leftAtPier,...(id==='jiho'?['doy']:[]),...eligibleIds].find(k=>k!==id&&eligibleIds.includes(k))
};
const rivalLines={
 jiho:'I tried to be clever about this. I’ve recorded six versions. Can I just tell you I like you?',
 mira:'I wrote you a scene. Then I realized the only line I wanted was “Can I walk you home?”',
 doy:'I put my camera away so I’d have both hands free. I was hoping to hold one of yours.',
 haeun:'I was going to ask you out after the premiere. That sounds like a very long time to wait.',
 niran:'There’s a place that serves breakfast at midnight. I want to take you there without the rest of the crew.',
 mali:'I made you a playlist. It’s embarrassing how many of the titles end in a question mark.'
};
function heartsScene(s,{D,Q,n,u,v}){
 const {node,who,f,first}=s,alt=differentLead(s);
 const other=f.other||alt,y=cast[other].first,secret=f.encounter==='lie',friend=boundary(f);
 const wish=wishesAtWrap[who],test=testsAtWrap[who];
 const text=(d,sender,time)=>({...d,thread:{sender,time}});
 switch(node){
 case 'cross_ping':return text(D(6,'market','A light under the table',
  'You and '+n+' are waiting for noodles when your screen lights up. '+n+' catches the name before you can turn it over.|I can see the red lantern above your table. Can we talk outside for five minutes? |'+(other===first?'The ferry wasn’t the end of it for me.':'I thought I could wait until we’re back in Seoul. I was wrong.'),[
  Q('“Give me five minutes.” Say who’s waiting.','cross_alley',{t:1,flag:{other,encounter:'open'}},'“Take your time.” '+n+' turns one glass of water very slowly on the table.'),
  Q('“Bee needs me.” Slip out without saying why.','cross_alley',{b:2,j:2,t:-2,flag:{other,encounter:'lie'}},'You nearly bump into Bee at the door. She’s heading straight for your table.'),
  Q('Invite '+y+' to sit down with both of you.','cross_table',{v:1,flag:{other,encounter:'table'}},'You get a third chair. Everybody reaches for the water at once.'),
  Q('“I’m with '+n+'. Can we talk tomorrow?”','cross_space',{k:1,flag:{other,encounter:'later'}},'You get a thumbs-up. Outside, a familiar coat disappears into the crowd.'),
  Q('Leave the message unread.','cross_space',{flag:{other,encounter:'quiet'}},'The little light under your hand goes dark.')
 ]),y+' · Private','00.17');
 case 'cross_alley':return D(6,'market','Across a crowded street',
  'A delivery bike sends you both up against a shutter. '+y+' catches a string of lights before it tangles in your hair.|“'+rivalLines[other]+'”|Through the restaurant window you see '+n+' looking for you.',[
  Q('“I’m here with '+n+'. I want to see where it goes.”','cross_return',{k:1,flag:{fork:'stay'}},'“Then go before the noodles get cold.” '+y+' holds the door.'),
  Q('“I feel it too.” Go back and tell '+n+' first.','cross_switch',{flag:{newLead:other}},'You ask '+y+' to wait outside while you speak to '+n+'.','heart'),
  Q('“I don’t know yet. Please don’t wait for me.”','cross_return',{j:1,flag:{fork:'torn'}},y+' nods. “I wanted you to know. That’s all.”')
 ],other);
 case 'cross_table':return D(6,'market','One bowl, three spoons',
  y+' starts to laugh, then stops. “I came here to ask you out. I thought I’d get a minute alone.”|“You can,” '+n+' says, reaching for a coat. The vendor sets one enormous bowl of shaved ice between you.',[
  Q('“Please stay, '+n+'. I want tonight with you.”','order',{k:1,t:1,flag:{rival:other,fork:'stay'}},y+' gets up first. “I reserve the right to steal a spoonful on the way out.”'),
  Q('“I’d like that minute.” Tell '+n+' how you feel.','cross_switch',{flag:{newLead:other}},y+' steps away to give you both a little privacy.'),
  Q('Share the ice. Tell them you can’t promise anything.','order',{v:1,flag:{rival:other,fork:'torn'}},'You talk until the ice is soup. '+y+' pays for all three spoons, then heads home.')
 ]);
 case 'cross_switch':return D(6,'market','The empty chair',
  (secret?'“Bee just came over. You could have told me the truth.”':'“I’m glad you came back to tell me.”')+' '+n+' folds a paper napkin into a square.|“Please don’t ask me to wait around in case you change your mind.”',[
  Q('“I won’t. I’m sorry.” Leave with '+y+'.','order',{who:other,h:1,flag:{rival:who,previous:who,fork:'switch'}},'You find '+y+' by the flowers. “We can walk slowly,” comes the answer before you even ask.'),
  Q('“I need a moment alone first.” Take a walk before meeting '+y+'.','order',{who:other,v:1,flag:{rival:who,previous:who,fork:'switch'}},'You walk until your breathing settles. '+y+' is still there, holding a bag of fruit.')
 ]);
 case 'cross_return':return D(6,'market','The minute you owe',
  (secret?'Bee is sitting in your chair. She moves as soon as she sees your face.':'Your noodles have arrived. '+n+' has found a second spoon for you.')+'|“Was it a date they wanted? I’m asking because I was hoping this was one.”',[
  Q('“Yes. Let me tell you exactly what happened.”','order',{t:2,j:-2,b:secret?-1:0,v:1,flag:{rival:other,explained:true}},secret?'“I’m glad you told me. I’m still upset you lied.”':'“Thanks for trusting me with the messy bit.”'),
  Q('“It was about the film.” Change the subject.','order',{t:-2,j:2,b:2,flag:{rival:other,conceal:true}},'“Oh.” The second spoon goes back in the drawer.'),
  Q('“Yes. I need time to sort out my feelings.”','order',{t:1,j:-1,flag:{rival:other,explained:true,fork:'torn'}},'“I can give you tonight. After that, I need a little honesty too.”')
 ]);
 case 'cross_space':return D(6,'market','Before the ice melts',
  '“I saw the name,” '+n+' says. “I have a whole speech ready about giving you space. It’s a lousy speech.”|A spoon slips into the soup. You fish it out together.',[
  Q('“I chose this table.” Leave your phone in your bag.','order',{a:2,k:1,flag:{rival:other,fork:'stay'}},'You order another bowl and two clean spoons.'),
  Q('“I’m still figuring it out.” Ask for an easy evening.','order',{t:2,v:1,flag:{rival:other,fork:'torn'}},'“Then let’s start by figuring out what that green thing is.”')
 ]);
 case 'pledge':return text(D(7,'hotel','One small promise',
  'Just before Bee calls, you get a message from '+n+'.|'+wish[0]+'|It’s all right to say no. I’d just like to know.',[
  Q('“I promise. Count on me.”','call',{k:1,flag:{pledged:'yes'}},'You set a reminder for '+wish[1]+'.'),
  Q('“Let’s make a backup plan if I’m stuck onstage.”','call',{v:1,flag:{pledged:'backup'}},'Two taps on the arm will mean “find me at the side door.”'),
  Q('“I’m scared I can’t promise that.”','call',{t:1,flag:{pledged:'no'}},'“Then I’ll ask Bee. Thank you for saying so.”')
 ]),n,'01.58');
 case 'promiseCheck':{
  const pledged=f.pledged==='yes',back=f.pledged==='backup';
  const keep=Q(test[1],'curtain',{t:2,k:2,a:1,b:-1,v:1,flag:{honored:true}},test[3]);
  const miss=Q(test[2],'curtain',{career:2,b:pledged?3:back?1:0,t:pledged?-2:0,flag:{honored:false}},pledged?'Your reminder lights up. You swipe it away. '+n+' sees you do it.':'By the time you’re free again, Bee has stepped in.');
  const meet=Q(back?'Tap twice. Meet at the side door.':'Ask Bee to help and tell '+n+' why.', 'curtain',{k:1,v:1,t:1,flag:{honored:!pledged}},back?'The fire door swings open exactly on cue. “Look at us. Almost organized.”':'Bee nods. '+(pledged?'“I thought it was going to be you,” '+n+' says.':'“I’m glad you remembered,” '+n+' says.'));
  return D(8,'cinema','Before the applause fades',test[0]+'|'+(pledged?'You remember exactly what you promised.':back?'You have a plan for this.':'You told '+n+' you couldn’t make a promise.'),['mira','niran','jiho'].includes(who)?[keep,meet,miss]:[miss,keep,meet]);
 }
 case 'rumorRoom':{
  const rival=f.rival&&who!==f.rival?f.rival:alt;
  const history=who===f.partner&&!f.direct&&f.encounter;
  const contrary=history&&(f.conceal||secret&&!f.explained&&f.fork!=='switch');
  const person=cast[rival].first;
  const photo=history?(f.fork==='switch'?'You leaving the restaurant with '+n+' while '+person+' sat inside.':f.encounter==='table'?'Three spoons, one bowl. The caption has cropped '+n+' out.':['quiet','later'].includes(f.encounter)?person+' outside a Bangkok restaurant. Someone has added the words “stood up.”':'A photo of you and '+person+' outside the noodle shop.'):
  'A long lens caught you and '+person+' at the station this morning. The headline claims you’re keeping two people waiting.';
  return D(11,'booth','A picture from the past',photo+'|'+(contrary?'“You said it was about work.”':friend?'“They’re making up a love story about my friend.”':'“Tell me before I read it from a stranger. Is there still something between you?”'),[
   Q(contrary?'“I lied. I was afraid you’d walk away.”':'Show '+n+' the full story.','sides',{t:1,v:1,j:-1,flag:{rival,account:'open'}},'You silence the alerts. One person deserves your full attention.'),
   Q('Call '+person+' and ask to clear it up together.','sides',{t:1,flag:{rival,account:'call'}},'The video freezes mid-blink. When it clears, all three of you are on the call.'),
   Q('“I can’t do this in front of everyone.” Step out.','noAnswer',{flag:{rival,account:'later'}},'Someone is following you into the stairwell.'),
   Q('“It’s fake.” Refuse to discuss it.','noAnswer',{j:2,b:contrary?2:1,flag:{rival,account:'deny'}},'You put the phone away. You can still hear it buzzing.')
  ]);
 }
 case 'sides':{
  const guest=cast[f.rival].first,call=f.account==='call';
  return D(11,'booth',call?'Three faces on a screen':'The missing edge',
  (call?'“I’m the person they cut out of the story,” '+guest+' says. “For once I’d like to decide how I’m in it.”':n+' zooms out. In the shop glass behind the photographer you spot a familiar red press lanyard.')+'|'+(friend?'“Do you want me to say something to them?”':'“How do you want to handle this? We have about thirty seconds before they call again.”'),[
   Q('Keep it private. Agree on a reply together.','terms',{t:1,j:-2,v:1,b:-1,flag:{clearAir:true}},'“We don’t discuss our friends for publicity.” Three people put their phones down.'),
   Q('Ask everyone’s permission to publish the full frame.','terms',{career:1,j:-1,k:1,flag:{clearAir:true}},'One person says no. You delete the draft immediately. The relief is almost audible.'),
   Q('Tell the press it was all '+guest+'’s idea.','terms',{career:2,b:3,j:1,t:-2,flag:{account:'deny'}},n+' takes a step back. “Would you do that to me?”')
  ],call?f.rival:who);
 }
 case 'noAnswer':return D(11,'booth','The landing',
  '“I turned the comments off,” '+n+' tells you. “Can we talk without an audience now?”|The stairs smell of burnt sugar. Downstairs somebody is making popcorn.',[
  Q('“Yes. I’m sorry for shutting you out.”','terms',{j:-1,b:-1,t:1,flag:{account:'open'}},'You share the unflattering parts as well as the funny ones. It’s a start.'),
  Q('“First we need to deal with the festival.”','terms',{flag:{account:'later'}},'“Then come find me after. Please don’t leave it like this.”'),
  Q('“You can think whatever you want.”','terms',{j:1,b:2,flag:{account:'deny'}},'The door swings shut between you.')
 ]);
 case 'makingGood':{
  const buried=f.account==='deny'||f.account==='later';
  const ask=buried?'“I owe you the truth about four o’clock. I want to hear yours about that photograph, too.”':f.repair==='apart'?'“I’m sorry I let you go to bed with the worst version of that story. I can come back another day.”':'“I wanted to be the one who called you with good news. I hated being jealous of you. I’m sorry I made it your problem.”';
  const late=f.mobNight==='stay'?'The rain sounds different with someone beside you. Neither of you has looked at the clock.':f.mobNight==='space'?'There’s a folded note beside your bag. Whenever you’re ready.':'You hear the rain ease, one window at a time.';
  return D(13,'inn','What an apology costs',late+'|'+ask+'|'+n+' tucks two cold feet into a single slipper. “What would make tomorrow different?”',[
   Q(buried?'“I’ll tell you the whole story. Will you listen?”':'“Let me tell you what hurt. Just listen.”','date_window',{v:1,t:1,j:-1,b:-1,flag:{restored:'listen',account:'open'}},'There are no interruptions. Halfway through you run out of words. “On the beach tomorrow, it’s my turn,” '+n+' says. “Will you listen then?”'),
   Q('“No more surprises. Share the next offer before we reply.”','date_window',{k:1,v:1,b:-1,flag:{restored:'plan'}},'You agree to bring every offer to the beach tomorrow, even the ones you’re embarrassed to want.'),
   Q('“I need a night to myself. Can we check in tomorrow?”','date_window',{t:1,flag:{restored:'wait'}},'“Of course. I’ll be on the beach after the show. You can decide then.”')
  ]);
 }
 case 'decideTogether':{
  const listen=f.restored==='listen',plan=f.restored==='plan';
  const setup=listen?'“You said I’d get a turn.” '+n+' picks up a shell. “I’m scared of being the one who stays behind. I’m even more scared you’ll give up something you love to keep me company.”':plan?'Two phones lie on a dry towel. '+n+' opens an offer for a shoot in Seoul. From your pocket comes the unmistakable ping of an email from Bangkok.':'“We said we’d check in.” '+n+' puts two cans of warm coffee on the sea wall. “I’m glad you came.”';
  const kept={t:1,k:1,v:1,b:-1,j:-1,flag:{follow:'done'}};
  const action=listen?'Wait for the rest. “What would you want if I weren’t here?”':plan?'Open both offers and compare the dates together.':'“Let’s talk now. All of it, from the beginning.”';
  const echo=listen?'“A year to do something of my own.” The shell finds its way into your palm. “I didn’t know that until I said it out loud.”':plan?'Both jobs begin in May. You draw a calendar in the sand, right down to who’s watering the plants.':'Two coffees go cold. You start at the moment you stopped being honest and work forward, piece by piece.';
  return D(15,'beach','Both sides of the story',setup+'|'+(f.arcResult==='apart'?'“I still need some distance. I can’t pretend nothing happened.”':friend?'“I want to know we’ll still be friends when this is over.”':'“Did you mean what you said last night?”'),[
   Q(action,'moon',kept,echo),
   Q(plan?'Put the emails away. “I’m sure we’ll figure it out.”':'“I’ll turn down Bangkok. Would that help?”','moon',{a:1,flag:{follow:'miss'}},plan?'“I thought we’d agreed.” One by one the screens go dark.':'“Please hear me. I’m asking for a say in what happens to us.”'),
   Q('“I’m still working out what I want. Can we go slowly?”','moon',{t:1,flag:{follow:'later'}},'“You can have time. I need a little too.”')
  ]);
 }
 }
 throw Error('Missing story path '+node);
}
const detours={
 supper:{order:'cross_ping'},envelope:{call:'pledge'},premiere:{curtain:'promiseCheck'},
 date_tide:{dispatch:'arc_offer'},oldCall:{terms:'rumorRoom'},answerDoor:{terms:'rumorRoom'},carbon:{terms:'rumorRoom'},
 terms:{truth:'arc_cost'},leader:{truth:'arc_cost'},offerBack:{truth:'arc_cost'},
 ruling:{openAir:'arc_payoff'},date_game:{date_window:'makingGood'},date_room:{date_window:'makingGood'},date_truth:{date_window:'makingGood'},
 afterShow:{moon:'decideTogether'},voice:{moon:'decideTogether'}
};
// A quiet detail in Busan, only when this person actually received it.
// The station reunion remembers the first film. The last train remembers the festival.
const stationGifts={
 jiho:['bus','Jiho fishes out his ticket. A tiny yellow bus swings from his keys, its roof worn smooth by his thumb.'],
 mira:['moon','Mira opens the moon notebook to a page headed “Two people at a station.” The rest is blank. “Help me finish it?”'],
 doy:['film','Doyun has a photograph tucked behind his ticket. It’s the blurry one from your roll of film. On the back he’s written “Keep.”'],
 haeun:['silk','Haeun draws the red silk wallet from her jacket. Beside her oldest train ticket she slides in today’s.'],
 niran:['sweets','Niran opens a little box. Two strawberry macarons, one slightly lopsided. “I’ve been trying to get the filling just like yours.”'],
 mali:['tape','Mali hands you a cassette. On the label, in pink ink, two words. “Your turn.” The first track is a ferry bell.']
};
function scene(s){
 const d=baseScene(s),f=s.f;
 if(detours[s.node])for(const c of d.options)c.to=detours[s.node][c.to]||c.to;
 const memory={
  minute:f.played2&&'A gust catches the umbrella again. This time you both reach for the handle at once.',
  water:f.played4&&'Above the fountain, you can still pick out every star you traced.',
  date_window:f.played13&&'The last candle bends in the draft. You cup your hands around the flame.',
  depart:f.played15&&'Your camera roll opens to the two of you on the beach. You make that picture your lock screen.'
 }[s.node];
 if(memory)d.body=memory+'|'+d.body;
 if(s.who&&typeof usEcho==='function'){const extra=usEcho(s);if(extra)d.body=extra+'|'+d.body}
 if(s.node==='ferry'&&['missed','ignore'].includes(f.mobTea)&&s.first===s.who)d.body='At the river '+cast[s.first].first+' hands you a cup of tea, now cold. “I waited yesterday. A text would have been enough.”|'+d.body;
 if(s.node==='bridge'&&f.mobTea==='serve')d.body='Two empty tea cups rattle together in your bag. Somebody kept both sleeves.|'+d.body;
 if(s.node==='shore'&&f.mobInvite==='date')d.body='You’re still smiling over the little detour you took together. A whole date in exactly ten minutes.|'+d.body;
 if(s.node==='openAir'&&f.mobMoment==='share')d.body='The crew chat is full of little hearts under your beach photo. Bee asks for a copy.|'+d.body;
 if(s.node==='openAir'&&f.mobMoment==='keep')d.body='Before you face the crowd, you get a private message. “Still just us.” The photo makes you smile.|'+d.body;
 if(s.node==='premiere'&&s.who&&f.memento===s.who){
  const flower=f['gift_6_'+s.who];
  const echo=flower==='rose|'?'A photograph slips out of the premiere programme. It’s the rose you gave '+cast[s.who].first+', framed against the Bangkok sunrise.':
   flower==='jasmine|'?'Before the cameras find you, '+cast[s.who].first+' shows you a photo of your jasmine plant. Three new buds.':
   flower==='peonies|'?'Bee and '+cast[s.who].first+' have each tucked a pressed peony petal into your programme. You know exactly where they came from.':'';
  if(echo)d.body=echo+'|'+d.body
 }
 if(s.node==='platform')d.body='“I was hoping you’d come.”|'+d.body;
 if((s.node==='platform'||s.node==='depart')&&s.who&&!conflictOpen(s)&&!f.slowDown&&f.vowPlan!=='alone'){
  const [item,line]=stationGifts[s.who];
  const returning=s.node==='platform';
  for(let ep=returning?1:9;ep<=(returning?8:15);ep++){
   const gift=f['gift_'+ep+'_'+s.who];
   if(typeof gift==='string'&&gift.startsWith(item+'|')){
    d.body+='|'+line;break
   }
  }
 }
 if((s.node==='shore'||s.node==='moon')&&typeof surprises!=='undefined'){
  const kept=surprises.callback(s);
  if(kept)d.body=kept+'|'+d.body
 }
 if(typeof ftStory!=='undefined'){const extra=ftStory.echo(s);if(extra)d.body=extra+'|'+d.body}
 if(typeof goodbye!=='undefined')goodbye.annotate(s,d);
 if(typeof bonds37!=='undefined')bonds37.annotate(s,d);
 if(s.node==='launch')d.body=d.body.replace('At the launch party,', 'Bee hurries over. “Keep an eye on the back stairs. The press found the roof.”|At the launch party,');
 return d;
}

// Interact is a fresh invitation. Keep it separate from a specific, accepted
// story choice. A score, a previous partner or a memory cannot unlock a kiss.
function btRomanceOptions(s,mate){
 const none={kiss:false,hug:false,hold:false,heart:false};
 const {who,node,f,last=''}=s;
 if(!who||mate!==who||!cast[who]||s.ending||node==='end'||conflictOpen(s))return none;
 if(f['usAt_'+who]===node&&f['usChoice_'+who]==='stepback')return none;
 if(!f.wrap){
  // Exclude selection screens, calls, the sponsor's staged kiss and confrontations.
  if(!['meet','note','rain','sing','books','overtime','confide','minute','picnic','water',
   'overpass','boarding','ferry','boat','wake','jetty','order','flowers','kitchen','trail',
   'promise','closer','stayUp','envelope','curtain'].includes(node))return none;
  if(f.intimacy==='space'||f.intimacy==='friends'||(!f.intimacy&&f.friends===who))return none;
  if((node==='minute'&&f.push)||(node==='promise'&&f.side==='space')||
     (node==='envelope'&&last.includes('door shuts gently'))||
     (node==='curtain'&&f.pledged==='yes'&&!f.honored))return none;
  if(f.intimacy){
   if(f.mobBalcony&&f.mobBalcony!==who)return none;
   const kiss=f.intimacy==='kiss',hug=kiss||f.intimacy==='hold';
   return {kiss,hug,hold:hug,heart:hug};
  }
  if((node==='boat'&&who!==s.first)||(node==='closer'&&f.room==='talk')||
    f.fork==='torn'||f.conceal||(f.triangle==='open'&&!f.choiceAtPier)||
    f.choiceAtPier==='all'&&f.fork!=='stay')return none;
  // The river answer belongs to the person on that bridge. A later selection
  // can change the lead, even twice in a single episode.
  const kiss=f.kiss===who&&!['water','closer'].includes(node);
  return {kiss,hug:kiss,hold:kiss||f.promise===who||btRomanceBeat(s)==='hold',heart:true};
 }
 // In Busan the platform conversation sets the new relationship, independent
 // of how the previous season ended. Let the story resolve disagreements first.
 if(!['love','slow'].includes(f.tone)||boundary(f)||f.close==='pause'||f.restored==='wait'||
    f.slowDown||['miss','later'].includes(f.follow)||['alone','distance','mend'].includes(f.vowPlan))return none;
 if(!['shore','date_walk','date_play','date_tide','arc_offer','arc_pact','blackout',
  'date_game','date_truth','date_window','knell','arc_payoff','openAir','afterShow',
  'decideTogether','moon','depart','platformEnd'].includes(node))return none;
 if((node==='shore'&&f.mobInvite==='later')||(!f.close&&f.mobNight==='space')||
    (f.repair==='apart'&&!['listen','plan'].includes(f.restored))||
    (node==='afterShow'&&!mutual(s))||(node==='decideTogether'&&last.includes('until your shoulders relax')))return none;
 const kiss=f.close==='kiss'||f.shoreKiss===true;
 const hug=kiss||f.tone==='love'||(f.close==='stay'&&['jiho','doy','niran','mali'].includes(who));
 return {kiss,hug,hold:true,heart:true};
}

// The saved response is the exact authored result of the choice (s.last).
// Require it as well as its destination. Persistent flags alone outlive a scene.
// The caller plays this only on a story transition, never on a phone reply.
function btRomanceBeat(s){
 const {node,who,f,last}=s;
 if(!who||!cast[who]||!last||s.ending)return '';
 if(!f.wrap){
  switch(node){
   case 'confide':
    return f.date==='work'&&last.endsWith('A hand finds yours in the dark.')?'hold':'';
   case 'water':
    return last==='Fingers curl through yours where nobody can see.'?'hold':'';
   case 'overpass':
    return f.kiss===who&&last.startsWith('Cool lips, sweet soda,')?'kiss':'';
   case 'boarding':
    return f.kiss===who&&s.first===who&&f.secondKiss&&last.includes('before your mouths meet.')?'kiss':'';
   case 'reel':
    return who===s.first&&f.choiceAtPier===who&&last.endsWith('You set yours into it.')?'hold':'';
   case 'closer':
    return last==='The fingers folded around yours are trembling a little.'?'hold':'';
   case 'stayUp':
    if(f.intimacy==='kiss'&&last.startsWith('“Yes.” A hand cups your jaw.'))return 'kiss';
    if(f.intimacy==='hold'&&last.startsWith('You settle into a slow, steady heartbeat.'))return 'hug';
    return '';
   case 'envelope':
    if(f.intimacy==='kiss'&&f.balcony===who&&last.startsWith('“I’d like that.” A thumb traces'))return 'kiss';
    return ['kiss','hold'].includes(f.intimacy)&&last.startsWith('When a barge slips behind the bend,')?'hold':'';
  }
  return '';
 }
 // A hug requested and accepted by friends is one moment, never a romance unlock.
 if(node==='knell'&&f.tone==='friend'&&f.close==='friend'&&last.startsWith('It’s a good, solid hug.'))return 'hug';
 if(!['love','slow'].includes(f.tone)||boundary(f)||f.close==='pause'||f.restored==='wait'||f.slowDown)return '';
 switch(node){
  case 'shore':
   return f.tone==='love'&&(last.startsWith('“Yes.” You feel a cheek against your hair.')||
    last.endsWith('neither of you has a free hand.'))?'hold':'';
  case 'date_tide':
   return who==='mira'&&last.includes('Her hand stays in your pocket')||
    who==='haeun'&&last.startsWith('Her fingers slide under yours.')?'hold':'';
  case 'knell':{
   // The six replies differ, including breath, a nod and a spoken yes.
   // Match the exact answer for this partner, not a word like "kiss".
   const chosen=scene({...s,node:'date_window'}).options.some(c=>c.fx?.flag?.close===f.close&&c.after===last);
   if(!chosen)return '';
   if(f.close==='kiss')return 'kiss';
   // Mira rests shoulder to shoulder and Haeun shares a blanket.
   return f.close==='stay'&&['jiho','doy','niran','mali'].includes(who)?'hug':'';
  }
  case 'openAir':
   return who==='mira'&&last.endsWith('Her hand slips into yours.')||
    who==='haeun'&&last.endsWith('She runs a thumb over your knuckles, very slowly.')?'hold':'';
  case 'afterShow':
   return f.read==='hope'&&last.endsWith('Under the armrest, a hand finds yours.')&&mutual(s)?'hold':'';
  case 'decideTogether': // Current route through the follow-up conversation.
  case 'moon': // Earlier saves went straight to the sea wall.
   return f.shoreKiss===true&&last.startsWith('“Please.” A wave breaks against your calves.')?'kiss':'';
 }
 return '';
}

// Intimate performances. Keep the English subtitle aligned with its spoken Korean line.
const btDub={
  "jiho": {
    "arrival": {
      "id": "kr_jiho_arrival",
      "ko": "기차에서 무슨 말 할지 연습했는데… 다 까먹었다.",
      "en": "I practiced what I was going to say on the train. I forgot everything."
    },
    "warm": {
      "id": "kr_jiho_warm",
      "ko": "이러면 안 되는데… 너무 보고 싶었어.",
      "en": "I missed you more than I was supposed to."
    },
    "kiss": {
      "id": "kr_jiho_kiss",
      "ko": "나 지금 얼굴 빨개졌지?",
      "en": "I’m blushing, aren’t I?"
    },
    "space": {
      "id": "kr_jiho_space",
      "ko": "괜찮아. 천천히 가자.",
      "en": "It’s okay. Let’s take it slow."
    },
    "gaze": {
      "id": "kr_jiho_gaze",
      "ko": "카메라도 없는데 왜 이렇게 떨리지?",
      "en": "There isn’t even a camera. Why am I so nervous?"
    },
    "date": {
      "id": "kr_jiho_date",
      "ko": "오늘은 우리 둘이서만 놀자.",
      "en": "Let’s make today just for us."
    },
    "meet": {
      "id": "kr_jiho_meet",
      "ko": "일 초만 더 쳐다보면 다들 또 연기하는 줄 알겠어요.",
      "en": "If I look at you for another second, they’ll think I’m acting again."
    },
    "name": {
      "id": "kr_jiho_name",
      "ko": "그거 내 목소리 맞아요. 근데 난 이름을 말한 적이 없어요.",
      "en": "That was my voice. But I never said your name."
    },
    "water": {
      "id": "kr_jiho_water",
      "ko": "키스하고 싶어. 그래도 될까?",
      "en": "I’d like to kiss you. Would that be okay?"
    },
    "boat": {
      "id": "kr_jiho_boat",
      "ko": "네 생각 하고 있었어.",
      "en": "I was thinking about you."
    },
    "knock": {
      "id": "kr_jiho_knock",
      "ko": "싫다고 했어. 근데 아직도 무서워.",
      "en": "I said no. I’m still scared."
    },
    "platform": {
      "id": "kr_jiho_platform",
      "ko": "네가 와 줬으면 했어.",
      "en": "I was hoping you’d come."
    },
    "terms": {
      "id": "kr_jiho_terms",
      "ko": "난 우리 영화 상영에 반대했어. 내가 이 등인 것도 알고 있었고.",
      "en": "I objected to showing our film. I knew I was the runner-up."
    },
    "blackout": {
      "id": "kr_jiho_blackout",
      "ko": "지금 내가 뭘 해 주면 좋을까?",
      "en": "What would help right now?"
    },
    "romance": {
      "id": "kr_jiho_romance",
      "ko": "내일 내가 전화하면, 그냥 내가 하고 싶어서 한 거란 걸 알겠지.",
      "en": "Tomorrow I can call you and you’ll know it’s because I wanted to."
    },
    "voice": {
      "id": "kr_jiho_voice",
      "ko": "사랑해.",
      "en": "I love you."
    },
    "friend": {
      "id": "kr_jiho_friend",
      "ko": "널 만나기 전까진 가족을 선택할 수 있는 줄 몰랐어.",
      "en": "I didn’t know you could choose a family until I met you."
    },
    "distance": {
      "id": "kr_jiho_distance",
      "ko": "넌 소중한 사람이야. 하지만 좀 거리를 두고 싶어. 사귀자는 약속은 못 해.",
      "en": "I care about you. But I need some distance. I can’t promise you a relationship."
    },
    "end": {
      "id": "kr_jiho_end",
      "ko": "다음 이야기에도 내가 있었으면 좋겠다면 난 좋아.",
      "en": "If you want me in the next part, this is me saying yes."
    },
    "answerDoor": {
      "id": "kr_jiho_answerDoor",
      "ko": "계속 말하려고 했어. 그런데 네가 웃을 때마다 딱 오 분만 더, 그런 생각이 들었어.",
      "en": "I kept trying to tell you. Every time you laughed, I thought, just five more minutes."
    },
    "fear": {
      "id": "kr_jiho_fear",
      "ko": "방 안에 있는 사람들을 다 믿게 할 자신은 있어. 근데 너한텐 그게 아무 소용이 없다는 게 무서워.",
      "en": "I know how to make a roomful of people believe me. It’s terrifying how little that helps with you."
    },
    "confide": {
      "id": "kr_jiho_confide",
      "ko": "내 계약엔 내가 솔로라고 사람들이 믿으면 보너스를 주는 조항이 있어. 오늘 그 돈 돌려줬어. 몇 사람쯤 실망시킬 자유가 갖고 싶어서.",
      "en": "My contract pays a bonus if people believe I’m single. I gave it back today. I’d like the freedom to disappoint a few people."
    }
  },
  "mira": {
    "arrival": {
      "id": "kr_mira_arrival",
      "ko": "네가 먼저 웃으면 나도 웃으려고 했는데.",
      "en": "I was going to wait for you to smile first."
    },
    "warm": {
      "id": "kr_mira_warm",
      "ko": "계속 이러고 싶었다고 하면 웃을 거야?",
      "en": "Would you laugh if I said I’d been waiting for this?"
    },
    "kiss": {
      "id": "kr_mira_kiss",
      "ko": "이런 장면은 글로 못 쓰겠다.",
      "en": "I could never put this scene into words."
    },
    "space": {
      "id": "kr_mira_space",
      "ko": "우리 잠깐 쉬어 가도 돼.",
      "en": "We can take a little break."
    },
    "gaze": {
      "id": "kr_mira_gaze",
      "ko": "뭐야, 지금 내 생각 읽고 있어?",
      "en": "Wait, are you reading my mind?"
    },
    "date": {
      "id": "kr_mira_date",
      "ko": "오늘 얘기는 우리만 아는 걸로 하자.",
      "en": "Let’s keep today’s story between us."
    },
    "meet": {
      "id": "kr_mira_meet",
      "ko": "얘깃거리를 줄까요? 아니면 제일 좋은 건 우리만 알까요?",
      "en": "Shall we give them a story, or keep the best part to ourselves?"
    },
    "name": {
      "id": "kr_mira_name",
      "ko": "그거 내 목소리 맞아요. 근데 난 이름을 말한 적이 없어요.",
      "en": "That was my voice. But I never said your name."
    },
    "water": {
      "id": "kr_mira_water",
      "ko": "키스하고 싶어. 그래도 될까?",
      "en": "I’d like to kiss you. Would that be okay?"
    },
    "boat": {
      "id": "kr_mira_boat",
      "ko": "네 생각 하고 있었어.",
      "en": "I was thinking about you."
    },
    "platform": {
      "id": "kr_mira_platform",
      "ko": "네가 와 줬으면 했어.",
      "en": "I was hoping you’d come."
    },
    "terms": {
      "id": "kr_mira_terms",
      "ko": "난 우리 영화 상영에 반대했어. 내가 이 등인 것도 알고 있었고.",
      "en": "I objected to showing our film. I knew I was the runner-up."
    },
    "blackout": {
      "id": "kr_mira_blackout",
      "ko": "지금 내가 뭘 해 주면 좋을까?",
      "en": "What would help right now?"
    },
    "romance": {
      "id": "kr_mira_romance",
      "ko": "내일 내가 전화하면, 그냥 내가 하고 싶어서 한 거란 걸 알겠지.",
      "en": "Tomorrow I can call you and you’ll know it’s because I wanted to."
    },
    "voice": {
      "id": "kr_mira_voice",
      "ko": "사랑해.",
      "en": "I love you."
    },
    "friend": {
      "id": "kr_mira_friend",
      "ko": "널 만나기 전까진 가족을 선택할 수 있는 줄 몰랐어.",
      "en": "I didn’t know you could choose a family until I met you."
    },
    "distance": {
      "id": "kr_mira_distance",
      "ko": "넌 소중한 사람이야. 하지만 좀 거리를 두고 싶어. 사귀자는 약속은 못 해.",
      "en": "I care about you. But I need some distance. I can’t promise you a relationship."
    },
    "end": {
      "id": "kr_mira_end",
      "ko": "다음 이야기에도 내가 있었으면 좋겠다면 난 좋아.",
      "en": "If you want me in the next part, this is me saying yes."
    },
    "knock": {
      "id": "kr_mira_knock",
      "ko": "싫다고 했어. 근데 아직도 무서워.",
      "en": "I said no. I’m still scared."
    },
    "answerDoor": {
      "id": "kr_mira_answerDoor",
      "ko": "계속 말하려고 했어. 그런데 네가 웃을 때마다 딱 오 분만 더, 그런 생각이 들었어.",
      "en": "I kept trying to tell you. Every time you laughed, I thought, just five more minutes."
    },
    "confide": {
      "id": "kr_mira_confide",
      "ko": "마지막 페리 초고는 내가 썼어. 언론에 절대 말하지 않는 조건으로 팔았지. 종이에 내 이름이 적힌 걸 보는 게 그리워.",
      "en": "I wrote the first draft of Last Ferry. They bought it on the condition I’d never tell the press. I miss seeing my name on a page."
    },
    "fear": {
      "id": "kr_mira_fear",
      "ko": "가끔 나보다 더 용감한 사람을 연기해. 너랑 있을 땐 나도 그렇게 용감하고 싶어.",
      "en": "Sometimes I play people braver than I am. I want to be that brave when I’m with you."
    }
  },
  "doy": {
    "arrival": {
      "id": "kr_doy_arrival",
      "ko": "오는 길에 잠은 좀 잤어? 얼굴 좀 보자.",
      "en": "Did you get any sleep on the way? Let me look at you."
    },
    "warm": {
      "id": "kr_doy_warm",
      "ko": "이제야 좀 마음이 놓인다.",
      "en": "Now I can finally breathe again."
    },
    "kiss": {
      "id": "kr_doy_kiss",
      "ko": "나, 눈 뜨기가 좀 아깝다.",
      "en": "I’m almost afraid to open my eyes."
    },
    "space": {
      "id": "kr_doy_space",
      "ko": "알았어. 난 여기 있을게.",
      "en": "All right. I’ll be right here."
    },
    "gaze": {
      "id": "kr_doy_gaze",
      "ko": "지금 이 표정, 기억해 둘래.",
      "en": "I want to remember that look."
    },
    "date": {
      "id": "kr_doy_date",
      "ko": "우리 오늘은 좀 돌아갈까?",
      "en": "Shall we take the long way today?"
    },
    "meet": {
      "id": "kr_doy_meet",
      "ko": "항상 출구부터 찾네요. 나도 그런데.",
      "en": "You always look for the exit first. Me too."
    },
    "name": {
      "id": "kr_doy_name",
      "ko": "그거 내 목소리 맞아요. 근데 난 이름을 말한 적이 없어요.",
      "en": "That was my voice. But I never said your name."
    },
    "water": {
      "id": "kr_doy_water",
      "ko": "키스하고 싶어. 그래도 될까?",
      "en": "I’d like to kiss you. Would that be okay?"
    },
    "boat": {
      "id": "kr_doy_boat",
      "ko": "네 생각 하고 있었어.",
      "en": "I was thinking about you."
    },
    "platform": {
      "id": "kr_doy_platform",
      "ko": "네가 와 줬으면 했어.",
      "en": "I was hoping you’d come."
    },
    "terms": {
      "id": "kr_doy_terms",
      "ko": "난 우리 영화 상영에 반대했어. 내가 이 등인 것도 알고 있었고.",
      "en": "I objected to showing our film. I knew I was the runner-up."
    },
    "blackout": {
      "id": "kr_doy_blackout",
      "ko": "지금 내가 뭘 해 주면 좋을까?",
      "en": "What would help right now?"
    },
    "romance": {
      "id": "kr_doy_romance",
      "ko": "내일 내가 전화하면, 그냥 내가 하고 싶어서 한 거란 걸 알겠지.",
      "en": "Tomorrow I can call you and you’ll know it’s because I wanted to."
    },
    "voice": {
      "id": "kr_doy_voice",
      "ko": "사랑해.",
      "en": "I love you."
    },
    "friend": {
      "id": "kr_doy_friend",
      "ko": "널 만나기 전까진 가족을 선택할 수 있는 줄 몰랐어.",
      "en": "I didn’t know you could choose a family until I met you."
    },
    "distance": {
      "id": "kr_doy_distance",
      "ko": "넌 소중한 사람이야. 하지만 좀 거리를 두고 싶어. 사귀자는 약속은 못 해.",
      "en": "I care about you. But I need some distance. I can’t promise you a relationship."
    },
    "end": {
      "id": "kr_doy_end",
      "ko": "다음 이야기에도 내가 있었으면 좋겠다면 난 좋아.",
      "en": "If you want me in the next part, this is me saying yes."
    },
    "answerDoor": {
      "id": "kr_doy_answerDoor",
      "ko": "계속 말하려고 했어. 그런데 네가 웃을 때마다 딱 오 분만 더, 그런 생각이 들었어.",
      "en": "I kept trying to tell you. Every time you laughed, I thought, just five more minutes."
    },
    "confide": {
      "id": "kr_doy_confide",
      "ko": "실제로 헤어지는 연인을 찍으라는 걸 거절했다가 일 년 동안 일을 못 했어. 그걸 시킨 사람이 이 영화에 돈을 대고 있어.",
      "en": "I lost a year of work after I refused to film a real breakup. The man who asked for it is paying for this movie."
    },
    "fear": {
      "id": "kr_doy_fear",
      "ko": "내가 모두를 지키려 애쓰지 않아도 넌 여전히 내가 곁에 있길 바랄까?",
      "en": "If I stop trying to protect everyone, will you still want me in the room?"
    },
    "truth": {
      "id": "kr_doy_truth",
      "ko": "4시에 너한테 전화할 수도 있었어. 그 대신 집에 전화해서 다들한테 내가 이겼다고 말했어. 그러고 나서 너랑 바닷가에 갔지.",
      "en": "I could have called you at four. Instead I phoned home and told everyone I’d won. And then I went to the beach with you."
    }
  },
  "haeun": {
    "arrival": {
      "id": "kr_haeun_arrival",
      "ko": "저 멀리서도 너 걷는 거 보고 알았어.",
      "en": "I knew your walk, even from all the way over there."
    },
    "warm": {
      "id": "kr_haeun_warm",
      "ko": "따뜻하다. 딱 기억하던 그대로야.",
      "en": "So warm. Just the way I remember."
    },
    "kiss": {
      "id": "kr_haeun_kiss",
      "ko": "잠깐만… 나 숨 좀 고르고.",
      "en": "Just a second. Let me catch my breath."
    },
    "space": {
      "id": "kr_haeun_space",
      "ko": "응. 네가 편한 게 제일 중요해.",
      "en": "Of course. What matters is that you’re comfortable."
    },
    "gaze": {
      "id": "kr_haeun_gaze",
      "ko": "그렇게 보면 나 자꾸 웃음이 나.",
      "en": "I can’t help smiling when you look at me like that."
    },
    "date": {
      "id": "kr_haeun_date",
      "ko": "오늘 너한테 보여 주고 싶은 게 있어.",
      "en": "There’s something I’d like to show you today."
    },
    "meet": {
      "id": "kr_haeun_meet",
      "ko": "잠깐만 가만히 있어요. 이렇게 가까이 있을 핑계가 필요하거든요.",
      "en": "Hold still. I need an excuse to stay this close."
    },
    "name": {
      "id": "kr_haeun_name",
      "ko": "그거 내 목소리 맞아요. 근데 난 이름을 말한 적이 없어요.",
      "en": "That was my voice. But I never said your name."
    },
    "water": {
      "id": "kr_haeun_water",
      "ko": "키스하고 싶어. 그래도 될까?",
      "en": "I’d like to kiss you. Would that be okay?"
    },
    "boat": {
      "id": "kr_haeun_boat",
      "ko": "네 생각 하고 있었어.",
      "en": "I was thinking about you."
    },
    "knock": {
      "id": "kr_haeun_knock",
      "ko": "싫다고 했어. 근데 아직도 무서워.",
      "en": "I said no. I’m still scared."
    },
    "platform": {
      "id": "kr_haeun_platform",
      "ko": "네가 와 줬으면 했어.",
      "en": "I was hoping you’d come."
    },
    "answerDoor": {
      "id": "kr_haeun_answerDoor",
      "ko": "계속 말하려고 했어. 그런데 네가 웃을 때마다 딱 오 분만 더, 그런 생각이 들었어.",
      "en": "I kept trying to tell you. Every time you laughed, I thought, just five more minutes."
    },
    "terms": {
      "id": "kr_haeun_terms",
      "ko": "난 우리 영화 상영에 반대했어. 내가 이 등인 것도 알고 있었고.",
      "en": "I objected to showing our film. I knew I was the runner-up."
    },
    "blackout": {
      "id": "kr_haeun_blackout",
      "ko": "지금 내가 뭘 해 주면 좋을까?",
      "en": "What would help right now?"
    },
    "romance": {
      "id": "kr_haeun_romance",
      "ko": "내일 내가 전화하면, 그냥 내가 하고 싶어서 한 거란 걸 알겠지.",
      "en": "Tomorrow I can call you and you’ll know it’s because I wanted to."
    },
    "voice": {
      "id": "kr_haeun_voice",
      "ko": "사랑해.",
      "en": "I love you."
    },
    "friend": {
      "id": "kr_haeun_friend",
      "ko": "널 만나기 전까진 가족을 선택할 수 있는 줄 몰랐어.",
      "en": "I didn’t know you could choose a family until I met you."
    },
    "distance": {
      "id": "kr_haeun_distance",
      "ko": "넌 소중한 사람이야. 하지만 좀 거리를 두고 싶어. 사귀자는 약속은 못 해.",
      "en": "I care about you. But I need some distance. I can’t promise you a relationship."
    },
    "end": {
      "id": "kr_haeun_end",
      "ko": "다음 이야기에도 내가 있었으면 좋겠다면 난 좋아.",
      "en": "If you want me in the next part, this is me saying yes."
    },
    "confide": {
      "id": "kr_haeun_confide",
      "ko": "아파트 보증금을 빼서 재봉사들 월급을 줬어. 제작사가 석 달 치를 밀렸거든. 옷이 저절로 만들어지는 척은 이제 그만할래.",
      "en": "I used my apartment deposit to pay my stitchers. The studio owes us three months. I’m done pretending the clothes make themselves."
    },
    "fear": {
      "id": "kr_haeun_fear",
      "ko": "처음 보는 사람한테도 옷을 맞추려면 벗어 달라고 할 수 있는데 너한텐 아침 먹고 가라는 말도 겨우 해.",
      "en": "I can ask a stranger to undress for a fitting. I can barely ask you to stay for breakfast."
    },
    "truth": {
      "id": "kr_haeun_truth",
      "ko": "4시에 너한테 전화할 수도 있었어. 그 대신 집에 전화해서 다들한테 내가 이겼다고 말했어. 그러고 나서 너랑 바닷가에 갔지.",
      "en": "I could have called you at four. Instead I phoned home and told everyone I’d won. And then I went to the beach with you."
    }
  },
  "niran": {
    "arrival": {
      "id": "kr_niran_arrival",
      "ko": "아침 먹었어? 아니, 일단… 반가워.",
      "en": "Have you eaten? Wait, first… it’s good to see you."
    },
    "warm": {
      "id": "kr_niran_warm",
      "ko": "어쩌지? 이거 은근히 좋은데.",
      "en": "Uh-oh. I could get used to this."
    },
    "kiss": {
      "id": "kr_niran_kiss",
      "ko": "나 방금 무슨 말 하려고 했더라?",
      "en": "What was I about to say again?"
    },
    "space": {
      "id": "kr_niran_space",
      "ko": "그럼 우리 잠깐 바람 좀 쐴까?",
      "en": "Shall we get a little air, then?"
    },
    "gaze": {
      "id": "kr_niran_gaze",
      "ko": "왜? 내 얼굴에 뭐 묻었어?",
      "en": "What? Have I got something on my face?"
    },
    "date": {
      "id": "kr_niran_date",
      "ko": "배고프면 말해. 내가 다 알아놨어.",
      "en": "Tell me when you’re hungry. I’ve done my research."
    },
    "meet": {
      "id": "kr_niran_meet",
      "ko": "우리 주방에 뒷문이 있어요. 오늘 같은 밤엔 꽤 쓸 만하죠.",
      "en": "My kitchen has a back door. Very useful on nights like this."
    },
    "name": {
      "id": "kr_niran_name",
      "ko": "그거 내 목소리 맞아요. 근데 난 이름을 말한 적이 없어요.",
      "en": "That was my voice. But I never said your name."
    },
    "water": {
      "id": "kr_niran_water",
      "ko": "키스하고 싶어. 그래도 될까?",
      "en": "I’d like to kiss you. Would that be okay?"
    },
    "boat": {
      "id": "kr_niran_boat",
      "ko": "네 생각 하고 있었어.",
      "en": "I was thinking about you."
    },
    "platform": {
      "id": "kr_niran_platform",
      "ko": "네가 와 줬으면 했어.",
      "en": "I was hoping you’d come."
    },
    "answerDoor": {
      "id": "kr_niran_answerDoor",
      "ko": "계속 말하려고 했어. 그런데 네가 웃을 때마다 딱 오 분만 더, 그런 생각이 들었어.",
      "en": "I kept trying to tell you. Every time you laughed, I thought, just five more minutes."
    },
    "terms": {
      "id": "kr_niran_terms",
      "ko": "난 우리 영화 상영에 반대했어. 내가 이 등인 것도 알고 있었고.",
      "en": "I objected to showing our film. I knew I was the runner-up."
    },
    "blackout": {
      "id": "kr_niran_blackout",
      "ko": "지금 내가 뭘 해 주면 좋을까?",
      "en": "What would help right now?"
    },
    "romance": {
      "id": "kr_niran_romance",
      "ko": "내일 내가 전화하면, 그냥 내가 하고 싶어서 한 거란 걸 알겠지.",
      "en": "Tomorrow I can call you and you’ll know it’s because I wanted to."
    },
    "voice": {
      "id": "kr_niran_voice",
      "ko": "사랑해.",
      "en": "I love you."
    },
    "friend": {
      "id": "kr_niran_friend",
      "ko": "널 만나기 전까진 가족을 선택할 수 있는 줄 몰랐어.",
      "en": "I didn’t know you could choose a family until I met you."
    },
    "distance": {
      "id": "kr_niran_distance",
      "ko": "넌 소중한 사람이야. 하지만 좀 거리를 두고 싶어. 사귀자는 약속은 못 해.",
      "en": "I care about you. But I need some distance. I can’t promise you a relationship."
    },
    "end": {
      "id": "kr_niran_end",
      "ko": "다음 이야기에도 내가 있었으면 좋겠다면 난 좋아.",
      "en": "If you want me in the next part, this is me saying yes."
    },
    "confide": {
      "id": "kr_niran_confide",
      "ko": "엄마 식당에서 촬영하겠다고 약속했는데 어제 촬영장에 식당을 똑같이 지을 계획을 봤어. 엄마는 벌써 새 테이블 값까지 다 냈어.",
      "en": "They promised to film in my mother’s restaurant. Yesterday I saw plans for a replica on a soundstage. She’s already paid for new tables."
    },
    "fear": {
      "id": "kr_niran_fear",
      "ko": "사람들이 떠날까 봐 겁이 나면 음식을 해 줘. 이제는 그 대신 내가 원하는 걸 말해 보려고.",
      "en": "I feed people when I’m scared they’ll leave. I’m trying to ask for what I want instead."
    },
    "truth": {
      "id": "kr_niran_truth",
      "ko": "네 시에 너한테 전화할 수도 있었어. 그 대신 집에 전화해서 다들한테 내가 이겼다고 말했어. 그러고 나서 너랑 바닷가에 갔지.",
      "en": "I could have called you at four. Instead I phoned home and told everyone I’d won. And then I went to the beach with you."
    }
  },
  "mali": {
    "arrival": {
      "id": "kr_mali_arrival",
      "ko": "여기야! 목소리만 들어도 알겠지?",
      "en": "Over here! You’d know my voice anywhere, right?"
    },
    "warm": {
      "id": "kr_mali_warm",
      "ko": "들려? 내 심장, 박자가 엉망이야.",
      "en": "Hear that? My heart’s all out of rhythm."
    },
    "kiss": {
      "id": "kr_mali_kiss",
      "ko": "아… 이 노래가 왜 생각나지?",
      "en": "Oh… why am I thinking of that song?"
    },
    "space": {
      "id": "kr_mali_space",
      "ko": "응. 말 안 해도 괜찮아.",
      "en": "It’s okay. You don’t have to say anything."
    },
    "gaze": {
      "id": "kr_mali_gaze",
      "ko": "가만있어 봐. 지금 딱 좋아.",
      "en": "Hold still a second. This is perfect."
    },
    "date": {
      "id": "kr_mali_date",
      "ko": "이어폰 한쪽 줄까? 같이 듣자.",
      "en": "Want an earbud? Let’s listen together."
    },
    "meet": {
      "id": "kr_mali_meet",
      "ko": "좀 더 가까이 와요. 심장 소리 때문에 잘 안 들려요.",
      "en": "Come closer. I need to hear you over my heartbeat."
    },
    "name": {
      "id": "kr_mali_name",
      "ko": "그거 내 목소리 맞아요. 근데 난 이름을 말한 적이 없어요.",
      "en": "That was my voice. But I never said your name."
    },
    "water": {
      "id": "kr_mali_water",
      "ko": "키스하고 싶어. 그래도 될까?",
      "en": "I’d like to kiss you. Would that be okay?"
    },
    "boat": {
      "id": "kr_mali_boat",
      "ko": "네 생각 하고 있었어.",
      "en": "I was thinking about you."
    },
    "knock": {
      "id": "kr_mali_knock",
      "ko": "싫다고 했어. 근데 아직도 무서워.",
      "en": "I said no. I’m still scared."
    },
    "platform": {
      "id": "kr_mali_platform",
      "ko": "네가 와 줬으면 했어.",
      "en": "I was hoping you’d come."
    },
    "terms": {
      "id": "kr_mali_terms",
      "ko": "난 우리 영화 상영에 반대했어. 내가 이 등인 것도 알고 있었고.",
      "en": "I objected to showing our film. I knew I was the runner-up."
    },
    "blackout": {
      "id": "kr_mali_blackout",
      "ko": "지금 내가 뭘 해 주면 좋을까?",
      "en": "What would help right now?"
    },
    "romance": {
      "id": "kr_mali_romance",
      "ko": "내일 내가 전화하면, 그냥 내가 하고 싶어서 한 거란 걸 알겠지.",
      "en": "Tomorrow I can call you and you’ll know it’s because I wanted to."
    },
    "voice": {
      "id": "kr_mali_voice",
      "ko": "사랑해.",
      "en": "I love you."
    },
    "friend": {
      "id": "kr_mali_friend",
      "ko": "널 만나기 전까진 가족을 선택할 수 있는 줄 몰랐어.",
      "en": "I didn’t know you could choose a family until I met you."
    },
    "distance": {
      "id": "kr_mali_distance",
      "ko": "넌 소중한 사람이야. 하지만 좀 거리를 두고 싶어. 사귀자는 약속은 못 해.",
      "en": "I care about you. But I need some distance. I can’t promise you a relationship."
    },
    "end": {
      "id": "kr_mali_end",
      "ko": "다음 이야기에도 내가 있었으면 좋겠다면 난 좋아.",
      "en": "If you want me in the next part, this is me saying yes."
    },
    "answerDoor": {
      "id": "kr_mali_answerDoor",
      "ko": "계속 말하려고 했어. 그런데 네가 웃을 때마다 딱 오 분만 더, 그런 생각이 들었어.",
      "en": "I kept trying to tell you. Every time you laughed, I thought, just five more minutes."
    },
    "confide": {
      "id": "kr_mali_confide",
      "ko": "왼쪽 귀가 점점 안 들려. 그래도 음악이 어떻게 들려야 할지는 정확히 알아. 제작사가 내가 끝까지 작업하지 못하게 할까 봐 무서워.",
      "en": "I’m going deaf in my left ear. I still know exactly how I want the score to sound. I’m scared the studio won’t let me finish it."
    },
    "fear": {
      "id": "kr_mali_fear",
      "ko": "사람들 마음을 움직이는 건 잘해. 이제 내 마음도 말로 좀 더 잘 전하고 싶어.",
      "en": "I’m very good at making a room feel something. I’m trying to get better at saying what I feel myself."
    },
    "truth": {
      "id": "kr_mali_truth",
      "ko": "4시에 너한테 전화할 수도 있었어. 그 대신 집에 전화해서 다들한테 내가 이겼다고 말했어. 그러고 나서 너랑 바닷가에 갔지.",
      "en": "I could have called you at four. Instead I phoned home and told everyone I’d won. And then I went to the beach with you."
    }
  }
};

// The same locations can be visited in a separate rehearsal, or as a scene
// with the current partner. Only a finished story visit writes a memory.
const btOutings={
 dawn:['Busan Station · Busan','6:12 in the morning',9,
 'A train pulls away. Through the thinning crowd you see {n}. A step, another, then a dash along the platform. Your suitcase tips over.',
 'The station clock clicks forward. For once, neither of you is in a hurry to catch a train.',
 [['“You still owe me an explanation.”','A smile fades. “I know. We have time now. I’ll tell you the whole thing.”','guarded'],['Pick up the fallen suitcase.','You both reach for the handle. The suitcase rolls away again. At least the nerves are gone.','warm'],['Wait for the first move.','An announcement swallows the first word. You lean in just enough to hear the second.','shy']],
 'the suitcase that got away','The festival director is calling. “Why is your private film on tomorrow’s program?” The line goes dead.'],
 blossom:['Yeouido · Seoul','Petal by petal',2,
 'A petal lands in {n}’s hair. Another settles on the tip of your nose. The cameras are packed away for the afternoon.',
 '“I could stay until the very last one falls.”',
 [['“You’ve got something in your hair.”','“Where?” You point to the wrong side twice, just to see that smile.','shy'],['Catch a petal together.','You both miss. A tiny pink petal lands inside your coffee cup instead.','warm'],['Tell the truth about this spring.','“I was so afraid we’d go back to being strangers.” The leaves above you stir.','longing']],
 'a cherry blossom in a paper cup','A page in your notebook will smell faintly of spring until December.'],
 alley:['Jongno · Seoul','A little more rain',2,
 'The rain catches you halfway home. Under one clear umbrella, you notice {n} has given you the entire dry half.',
 '“My bus is here.” It pulls away. Neither of you waves it down.',
 [['Slide the umbrella back.','“Now we’re both wet.” A drop runs down your nose and you both burst out laughing.','warm'],['“Take the long way with me.”','There are fifteen puddles on the long way home. By the sixth you’ve stopped counting.','shy'],['Ask about the missed bus.','“It comes every eight minutes. I thought I could have eight more with you.”','longing']],
 'eight minutes under an umbrella','At the next stop, there’s a little break in the rain. You keep the umbrella open.'],
 tower:['Namsan · Seoul','A lock without a key',4,
 'A vendor offers you a brass lock and a pen. {n} turns the lock over. There is only enough room for five letters.',
 '“What would you write if nobody would ever see it?”',
 [['Write AGAIN.','“So you think we’ll come back?” You slide the pen across. A tiny question mark becomes an exclamation point.','shy'],['Write LATER.','“As long as we pick a day.” Together you settle on the first snowy Thursday.','longing'],['Write FRIES.','The vendor solemnly points out the nearest snack stand. “Finally, a promise we can keep.”','warm']],
 'five letters on a brass lock','The lock goes into your pocket. On the way down, the tower lights come on.'],
 ramen:['Mapo · Seoul','Two spoons past midnight',3,
 'The last train has gone. {n} lines up two cups of ramyeon at the window, each with a little paper lid folded into a bowl.',
 '“I started to write you a message last night. I deleted it three times.”',
 [['“What did it say?”','“Are you awake?” A pause. “I wanted the answer to be yes.”','shy'],['Offer half your egg.','There are already two halves in your cup. Neither of you can stop giving the other the good bits.','warm'],['“I typed one too.”','Both phones go face down. “Maybe we can say things out loud for a while.”','longing']],
 'a midnight cup of ramyeon','The city’s first bus arrives with the last mouthful of broth.'],
 norebang:['Jongno · Seoul','Track 07',2,
 'Under the mirror ball, {n} keys in a number from memory. It’s the song you hummed at the very first table read.',
 '“I know the second verse now. I’ve been practicing.”',
 [['Join in on the chorus.','You come in a beat early. {n} joins you there on purpose.','warm'],['Leave a message on the song slip.','On the back of your request, you write “encore”. A second microphone slides into view.','shy'],['Lower the backing track.','The notes wobble in the quiet. The last line has been changed to include your name.','longing']],
 'the missing beat of track seven','The machine awards you 43 out of 100. You take a picture of the score.'],
 portraits:['Gwangalli · Busan','The fourth flash',10,
 'A pink curtain shuts out the street. {n} spends an entire minute choosing a border. It’s a row of cartoon potatoes.',
 'Three silly faces. One flash left. “Give me a direction.”',
 [['“Look at me when I’m not looking.”','You turn away first. In the print, you see exactly how long that look lasted.','longing'],['“Just breathe.”','For one frame the practiced smile is gone. “Can I keep the other copy?”','shy'],['Leave the last frame empty.','Four potatoes smile into an empty booth. You sign the back as their understudies.','warm']],
 'the fourth photo in a strip','One copy for each of you. Yours is still warm from the printer.'],
 beach:['Gwangalli · Busan','Barefoot',10,
 'You leave your shoes at the tide line. {n} draws two small islands in the wet sand, far enough apart for the waves to come between them.',
 '“Do you think we could live in different cities?”',
 [['Draw a bridge.','“I like that. We’d both have to walk a little way.”','warm'],['“Honestly? I’d miss you.”','The confession is almost lost in the surf. “I heard you.”','longing'],['Add a very small ferry.','You lose the ferry to a wave. A second one appears before you can ask.','shy']],
 'two islands in the sand','You carry the sand all the way home in your pockets.'],
 inn:['Gwangan-dong · Busan','When the lights go out',13,
 'A storm takes out the power. The last candle is down to a ring of wax. {n} turns a phone face down, just as a name lights up the screen.',
 '“I should have told you. Someone from a long time ago wanted to see me.”',
 [['“Thank you for telling me.”','“I turned them down. But I miss the person I used to be.” You listen until the rain softens.','longing'],['“I need a minute.”','The candle gutters. “Take as long as you need.” A blanket is folded on the other end of the bench.','guarded'],['Ask what they miss.','“Having nothing to lose.” For a moment the only sound is the rain on the eaves.','shy']],
 'the last candle in the storm','The lights return. You find the switch and turn them off again.'],
 jeju:['Seongsan · Jeju','The second sunrise',15,
 'Neither of you remembered the blankets. {n} has brought a thermos and two mismatched cups to the edge of a field of golden flowers.',
 '“We’re off tomorrow too. What would you like to wake up to?”',
 [['“This. A second time.”','“Then I’m moving the alarm back ten minutes.” A dozy smile. “And buying a blanket.”','warm'],['“Coffee at home.”','“I remember how you take it.” A warm cup is waiting before you can ask.','longing'],['“No alarm at all.”','You agree on a sunrise at noon and toast to the end of early calls.','shy']],
 'two mismatched cups at sunrise','At exactly noon the next day, a picture of the sun arrives.'],
 chiangmai:['Mae Rim · Chiang Mai','A wrong turn north',6,
 'You park the scooter at a lookout in the hills. {n} unfolds the map and very quietly turns it upside down.',
 '“The waterfall was supposed to be on the other side of that mountain.”',
 [['“Let’s get lost here.”','In the orchard below, someone is playing an old song very badly on a flute. The map goes back in the bag.','warm'],['Mark the spot on the map.','A small ink heart spreads into the paper. “So we can find our way back.”','shy'],['Admit you knew all along.','“Then why didn’t you say anything?” You nod at the valley. The question dissolves.','surprise']],
 'a heart on a folded map','The waterfall can wait. You take the helmets and walk down to the orchard.'],
 skybar:['Sathon · Bangkok','After the band leaves',7,
 'At closing time a waiter starts stacking chairs. {n} gives the band a little wave and the pianist plays one more song.',
 '“We never finished that first dance.”',
 [['Ask for the first step again.','“Left. No, your other left.” You both look down at the same time and knock foreheads.','warm'],['“I remember every step.”','Somehow your feet remember the wrong ones. {n} follows you anyway.','shy'],['Thank the pianist.','The pianist smiles. “I was told to keep playing until you stopped pretending you didn’t want to dance.”','surprise']],
 'a dance after closing time','Downstairs the elevator mirror catches you still swaying.']
};
for(const [id,[place,title,,opening]] of Object.entries(btOutings)){
 if(!locations[id])locations[id]=place;
 if(!postcards[id])postcards[id]=[title,opening.replace('{n}','your companion')];
}
const usLabels={hold:'Hold hands',hug:'Open your arms',kiss:'Kiss',forehead:'Forehead kiss',peck:'Cheek kiss',backhug:'Back hug',cheek:'Touch cheek',stroll:'Walk hand in hand',gaze:'Meet their eyes',closer:'Move closer',quiet:'Stay silent',stepback:'Step back'};
const usSign={jiho:'Brush my hair aside',mira:'A whispered secret',doy:'Borrow his jacket',haeun:'Fix my collar',niran:'An impromptu dance',mali:'Share earphones'};
const usThemes={jiho:'Forgot my lines',mira:'Tiny moons',doy:'The long way',haeun:'Loose thread',niran:'A seat for two',mali:'Off the beat'};
const usSays={jiho:'The actor who never misses a cue forgets his next line.',mira:'Mira leans in. “I’m going to write this part down exactly as it happened.”',doy:'Doyun waits until you pull his coat a little tighter before he smiles.',haeun:'Haeun smooths an invisible crease. “There. Now you can go anywhere.”',niran:'Niran hums a count of three. Somehow you end up leading.',mali:'Mali shares the left channel with you. Your laugh is in the mix.'};
function usReunion(s){return !!(s?.f.wrap&&['arrival','reunion'].includes(s.node)&&s.f.partner===s.who)}
function usAllowed(s){return usReunion(s)||!!(s?.who&&!s.ending&&btRomanceOptions(s,s.who).heart)}
function usBond(s){
 const f=s.f;
 if(f['usAt_'+s.who]===s.node&&f['usChoice_'+s.who]==='stepback')return 'apart';
 if(usReunion(s))return ({vow:'steady',later:'slow',friend:'friend',away:'apart',solo:'apart'})[f.wrap]||'apart';
 if(boundary(f)||f.intimacy==='friends')return 'friend';
 if(f.intimacy==='space'||f.close==='pause'||conflictOpen(s))return 'apart';
 if(f.tone==='slow')return 'slow';
 if(f.wrap==='vow'&&s.who===f.partner||f.intimacy==='kiss')return 'steady';
 return 'fresh'
}
function usOptions(s,preview=false){
 const extra=usReunion(s),bond=usBond(s);
 const a=preview?{kiss:true,hug:true,hold:true,heart:true}:extra?
 {hold:['steady','slow'].includes(bond),hug:['steady','slow'].includes(bond),heart:['steady','slow'].includes(bond)}:btRomanceOptions(s,s.who);
 const allow={gaze:true,quiet:true,stepback:true};
 if(a.heart)allow.closer=true;
 if(a.hold)Object.assign(allow,{hold:true,stroll:true});
 if(a.hug)Object.assign(allow,{hug:true,cheek:true,signature:true});
 if(a.kiss)Object.assign(allow,{kiss:true,forehead:true,peck:true,backhug:preview||bond==='steady'});
 return allow
}
function usRecall(s){
 const f=s.f,id=s.who;
 if(!id)return '';
 const last=f['usLast_'+id],a=Object.hasOwn(btOutings,last)?btOutings[last]:null;
 if(!a)return '';
 const ch=f['usChoice_'+id],n=cast[id].first;
 if(ch==='stepback')return n+' gives you room this time. The little pause before you speak feels easier.';
 if(last==='ramen'&&f.usTea===id)return 'Your coffee comes with extra milk. “See? I remember.”';
 if(last==='blossom'&&f.usChain===id)return 'You’re wearing the little flower pendant. '+n+' notices before you even say hello.';
 return n+' remembers '+a[6]+'. For a second, you’re both back there.'
}
function usEcho(s){
 const f=s.f,n=s.node;
 if(!s.who)return '';
 if(usJealous(s))
  return cast[f.usHand].first+' sees the two of you together. A smile starts and falters. A typing bubble appears on your phone, then disappears.';
 if(f['usTold_'+s.who]||f['usAt_'+s.who]===n||!['platform','water','stayUp','date_window','arc_pact','depart','picnic','flowers','personal','curtain','afterShow'].includes(n))return '';
 return usRecall(s)
}

function usJealous(s){
 const f=s.f;
 return !!(s.who&&f.usHand&&f.usHand!==s.who&&playIds.includes(f.usHand)&&['cross_return','platform','order','shore'].includes(s.node));
}
// Show a callback once on the current branch. A rewind restores the
// unspent memory. Checking the phone during a scene never consumes it.
function usAdvance(s,x){
 if(!s.who)return;
 if(usJealous(s))delete x.f.usHand;
 else if(usEcho(s))x.f['usTold_'+s.who]=true;
}

// The handset is part of the fiction. Only elapsed call time is measured locally.
// Flags retain the sender at the time of a message, even if a later choice changes partners.
function phoneAdvance(s,c,x){
 if(c.phone){x.last=s.last;x.gain=s.gain;return}
 const f=x.f;
 if(!s.f.wrap)f.mobSeoul=true;
 if(x.node==='ferry'&&f.mobPromise==='tea'&&!f.mobTea){
  f.mobTea='missed';
  const person=x.r[s.first];
  if(person)person.b=Math.min(12,(person.b||0)+1);
 }
 if(x.node==='order')f.mobMarketWho=x.who;
 if(x.node==='knock')f.mobBalcony=x.who;
 if(x.node==='shore'){f.mobShore=x.who;f.mobPal=f.tone==='friend'}
 if(x.node==='blackout')f.mobStorm=x.who;
 if(x.node==='openAir')f.mobBeach=x.who;
}

const mobileLines={
 jiho:{
  rain:'Under the blue umbrella. Wearing sunglasses. Yes, at night. It’s been that sort of day.',
  joke:'I just walked into the same revolving door twice. Nobody saw. Please laugh.',
  invite:'Fish buns by the bus stop? I’ve brought my least recognizable hat.',
  date:'I just told the vendor it was a date. She said I should have worn a better hat.',
  pal:'See you under the crooked umbrella. The vendor knows all my films. She hates two of them.',
  detail:'Jiho tries to break a fish bun exactly in half. The tail lands in your lap. He awards it to you for best supporting performance.',
  keeps:'First time I’ve been in a photo for ages without having to smile. Look at me smiling.',
  night:'I tried to ask you out loud. Three takes, no luck. Can I keep you company for a bit?',
  last:'I’m calling before I can write myself a script. Is there one moment today you’d keep?'
 },
 mira:{
  rain:'If the rain were a movie, this is where I’d have us duck under the same awning. Third door on the left.',
  joke:'New character idea. A woman so bad at asking for help she casts somebody to do it for her.',
  invite:'I’ve found a puppet theater the size of a bread box by the sea. Can I buy you a ticket?',
  date:'One rule for this date. Nobody tells the puppets how this ends.',
  pal:'We got the front row. We also got the back row. There are two seats.',
  detail:'The last puppet refuses to bow. Mira does a very convincing impression of its manager trying to coax it out with a biscuit.',
  keeps:'A photo without a caption. I’d forgotten how much I like those.',
  night:'I wrote you a whole speech. Reading it back I think it just means I’d like to sit next to you. May I?',
  last:'I keep trying to write down today. I can only remember the sound of the wind. What do you remember?'
 },
 doy:{
  rain:'The road’s turned into a mirror. Look down at the next crossing. I’ll wave.',
  joke:'The camera assistant just asked whether I blink. I’m considering it.',
  invite:'Dad used to sell film out of a little street cart. They sell oranges there now. Want to split one?',
  date:'First date I’ve ever been on with a shopping list from Dad. He wants eight.',
  pal:'Bring a bag. My dad’s shopping list is growing by the minute.',
  detail:'Doyun peels an orange in one spiraling strip. You hold it up like a tiny coil of film. He frames you with his fingers.',
  keeps:'I’d like a print for the little space behind my light meter.',
  night:'It’s easier to write this. I could just sit here with you. Would that help?',
  last:'I put the camera away early. Would you describe one shot I missed?'
 },
 haeun:{
  rain:'My pockets are filling with rain. If you have a spare hand, I could use some help with this umbrella.',
  joke:'I’ve been hemming the same sleeve for twenty minutes. At this rate it’ll be a glove.',
  invite:'A woman on the boardwalk sells ribbons by the armful. You have arms. Can I borrow them for ten minutes?',
  date:'A date it is. I’ll make you a bow tie. Any color except sensible.',
  pal:'I’ll pay you in tangerine sweets and gossip about the wardrobe van.',
  detail:'By the third color Haeun is laughing too hard to use her scissors. You walk out trailing a silver ribbon as long as a wedding train.',
  keeps:'I’ll print one for the hidden pocket. Nobody ever checks the lining.',
  night:'I have a blanket big enough for a very small tent. Room for a second person. Interested?',
  last:'I’m sewing the last bit of tonight into a jacket. What do you want me to remember?'
 },
 niran:{
  rain:'Rain makes this place smell like hot sugar. Follow your nose. I’m the one already on my second pancake.',
  joke:'Chef’s report. I peeled a whole basket of onions. That explains at least half the tears.',
  invite:'A beach cart is promising the best toast in Korea. Help me deliver a fair verdict?',
  date:'Proper date. Two plates, one ridiculously tiny table. I’ll save the corner piece for you.',
  pal:'Two judges, two plates. I refuse to let the extra cheese affect my score.',
  detail:'Niran unfolds a napkin like a restaurant critic. One bite later, he’s on the phone to his mother asking her to book a flight for breakfast.',
  keeps:'My best side is the side with the crumbs, right?',
  night:'For once I have nothing to offer except my company. Would that be all right?',
  last:'I can tell you everything we ate today. If you had to keep one moment, which one would it be?'
 },
 mali:{
  rain:'Someone’s umbrella has a loose rib. It clicks in time with my shoes. I’m trying to follow it without getting arrested.',
  joke:'Spilled tea on the keyboard. Now the low C smells like jasmine. I think it suits the piece.',
  invite:'There’s a man playing water glasses by the beach. Want to catch the last ten minutes with me?',
  date:'Then it’s a date. I’m wearing my very best listening earrings.',
  pal:'I’m bringing two bottles of water. In case he lets us sit in.',
  detail:'The musician lets Mali tune the glasses. You get the last note. A gull supplies a harmony so dreadful you both have to sit down.',
  keeps:'Good. Anyone else would ask why we were singing to a gull.',
  night:'Can we spend a whole song just sitting together? I’ll pick something short.',
  last:'I’m making a list of the bits I want to play back. Tell me one thing you’d save.'
 }
};

// Each result is constructed from authored text and small choice IDs. The replay trail
// can regenerate the entire thread without storing a second copy of every conversation.
function phoneEvents(s,ep){
 const {f,first,who,node}=s,events=[];
 const crew='crew',bee='bee',home=!f.wrap||f.mobSeoul;
 const give=(id,label,reply,fx={},caption='')=>({id,label,reply,fx,caption});
 const add=(id,person,at,time,style,subject,lines,items=[],extra={})=>{
  if(at>ep||!person)return;
  const field='mob'+id[0].toUpperCase()+id.slice(1),value=f[field];
  const answer=items.find(a=>a.id===value);
  const expired=ep>(extra.until||at)||node==='end'||value==='missed';
  const live=!expired&&!value&&items.length>0;
  events.push({id,person,at,time,style,subject,lines,field,value,answer,items,expired,live,call:style==='video'||style==='voice',...extra})
 };
 const direct=(id,person,at,time,subject,line,items,extra)=>add(id,person,at,time,'text',subject,[line],items,extra);
 const firstLines=mobileLines[first];
 if(home){
  add('crew',crew,1,'21:08','group','Last Ferry · Night unit',[
   [bee,'Can someone keep an eye on the back stairs? The press found the roof.'],
   ['niran','I can open the service lift. There is a wedding cake in it. Please leave it standing.'],
   ['haeun','If anyone needs a disguise, I have twelve trench coats and one horse head.']
  ],[
   give('lift','Bring the lift. I’ll get everyone downstairs.','Going down. Nobody breathe near the icing.',{career:1},'niran'),
   give('coat','Save me a coat, please.','Ivory, third hook on the left. The horse head is spoken for.',{},'haeun'),
   give('stay','I’m staying. Check on the sound team?','Already there. I’ll keep them company.',{},bee)
  ]);
  if(firstLines){
   direct('rain',first,2,'22:14','Under the eaves',firstLines.rain,[
    give('wait','Stay where you are. I’m coming.','You’re easy to spot when you’re running toward me.',{h:1}),
    give('ask','How are you doing, really?',firstLines.joke,{a:1}),
    give('slow','I need a minute to myself.','Take two. I’ll keep an eye on the weather.')
   ]);
   add('promise',first,3,'14:06','video','Between rehearsals',[
    f.mobRain==='ask'?'You got me to tell you the truth last night. Now I owe you another one.':'I’m hiding behind the wardrobe van. It’s the quietest place on the lot.',
    'My throat closes up every time a microphone turns on now. Could you bring me a hot tea before the flight?'
   ],[
    give('tea','I’ll bring one. That’s a promise.','Thank you. Something warm to hold would be good.'),
    give('check','I can’t promise a delivery. Can I check in now?','I’d like that. Stay with me while I finish breathing.',{a:1}),
    give('desk','Ask the catering desk for one?','Good idea. I’ll get in line.')
   ],{voicemail:'I found a quiet corner. When you get this, I’ll probably be back on set. Take care of yourself.'});
   if(f.mobPromise==='tea')direct('tea',first,4,'20:22','Before the flight','I’ll be at the van in ten. Still on for tea?',[
    give('serve','Two cups in the cab. Be right there.','I can feel my fingers again. You remembered.',{a:1,k:1}),
    give('honest','I’m sorry, I can’t get away. I should’ve called.','Thanks for telling me. I can still catch the shop before it shuts.',{t:1})
   ],{broken:true});
   const returnTea=f.mobTea==='serve'?'Last night that cup stayed warm half the way to the airport. ':['missed','ignore'].includes(f.mobTea)?'I waited at the van. I wish you’d told me. ':'';
   direct('pier',first,5,'17:42','Across the river',returnTea+'I’m going to turn my phone off for the crossing. If anyone asks, will you keep what we said in Seoul between us?',[
    give('keep','Yes. You can tell your own story.','I needed to hear that.',{t:1}),
    give('share','I already told a reporter we’re close.','I thought I could choose when to tell people.',{t:-1,b:1})
   ]);
  }
  const stall=f.mobMarketWho||(ep===6&&node!=='supper'?who:null);
  if(stall)add('market',stall,6,'00:07','voice','A call from the market',[
    'The street’s so loud I can barely hear myself. I wanted to ask before I forgot.',
    'I paid for the bowl of noodles beside me. Who should get it?'
   ],[
    give('cook','The cook. Have you seen anyone sit down tonight?','He just pulled up a stool. He’s adding an astonishing amount of chili.',{v:1}),
    give('bee','Bee. She’s been running on coffee.','She says this is the nicest thing anyone’s done for her all week.',{t:1}),
    give('later','Keep it for the walk back.','Done. I’m guarding the last dumpling with my life.')
   ],{voicemail:'I had a whole speech about noodles. Never mind. The soup’s gone cold.'});
  const balcony=f.mobBalcony||(ep===7?who:null);
  if(balcony)direct('window',balcony,7,'01:12','A light across the river','There’s a woman in the building opposite teaching her dog to dance. Third light from the left.',[
   give('stay','I see them. Save that moment for me.','I’m counting the turns. He’s up to three.',{a:1}),
   give('draw','Quick, draw the dog.','I have. It looks like a potato with ears.',{v:1})
  ]);
  add('credits',crew,8,'19:40','group','Last Ferry · Premiere',[
   [bee,'Where do we want to sit? I’ve got the whole back row.'],
   ['jiho','At the end, in case Grandma gets bored.'],
   ['mira','Your grandmother is our most attentive viewer. You fell asleep in the first test screening.']
  ],[
   give('grandma','Grandma can have my aisle seat.','She says you’re her favorite now.',{},'jiho'),
   give('team','Let’s stay for every name in the credits.','I’ve waited three years to see mine. Save me a seat.',{},bee)
  ]);
 }
 if(f.wrap){
  add('train',crew,9,'06:10','group','Night Window · Reunion',[
   [bee,'Everyone off the train? We’re missing a suitcase and somebody’s lucky scarf.'],
   ['mali','I have the scarf. The suitcase just walked by with a man from a different movie.'],
   ['doy','Welcome to Busan. I’m buying breakfast if you can catch him.']
  ],[
   give('run','I’ll catch him. Save the last roll for me.',f.mobCrew==='lift'?'You saved the wedding cake and now the diamonds. You’ve earned two rolls.':'He came back. He’s been carrying our fake diamonds since Daegu.',{},bee),
   give('meal','I vote for breakfast first.','A very sensible motion. Seconded.',{},'niran')
  ]);
  const shore=f.mobShore||(ep>=10?who:null),guest=mobileLines[shore];
  if(guest){
   const platonic=f.mobPal??(f.tone==='friend');
   direct('invite',shore,10,'18:16','Ten minutes by the sea',guest.invite,[
    ...(!platonic?[give('date','It’s a date. I’m on my way.',guest.date,{h:1})]:[]),
    give('company','I’d like that. Save me a seat.',guest.pal,{a:1}),
    give('later','I need a walk alone first.','Sure. I’ll see you on the sand.')
   ],{invite:true});
   if(['date','company'].includes(f.mobInvite))add('moment',shore,10,'18:26','moment','A picture from the pier',[
    guest.detail,'I took this before we left. Who gets to see it?'
   ],[
    give('keep','Just us, please.',guest.keeps,{a:1,t:1}),
    give('share','Only the crew, if you’re okay with it.','I like that. I’ll put it in the group chat myself.',{v:1}),
    give('rush','Can we go? I’m watching the clock.','Of course. I’ll put it away.')
   ],{photo:'beach'});
   if(f.mobMoment==='share')add('snapshot',crew,10,'18:27','group','Night Window · Crew',[
    [shore,'A little detour. Just for this chat, please.'],
    [bee,'I know that spot. I lost a flip-flop there last year. Still looking for it.'],
    [shore==='haeun'?'mira':'haeun','If we find it we’ll put it in the credits.']
   ],[],{photo:'beach'});
  }
  add('office',bee,11,'21:12','voice','A quiet line',[
   'Hey, it’s Bee. Someone keeps ringing reception asking for the number of your room. I told them I couldn’t give it out.',
   'If they ask again, what do you want me to say?'
  ],[
   give('record','Take a name and a number, please.','I’m getting a lot of silence when I ask for names.',{career:1}),
   give('quiet','Let it go to voicemail. Get some sleep.','Understood. I’ll put the kettle on and listen to the rain.')
  ],{voicemail:'I’ve asked reception to hold all calls from the press. Ring me in the morning.'});
  add('ledger',crew,12,'22:24','group','Night Window · Crew',[
   ['haeun','I found someone’s coat in the booth. The pockets are full of tissues.'],
   ['niran','Mine. The others are in the left sleeve.'],
   [bee,'It’s coming down sideways out here. Are we splitting cabs?']
  ],[
   give('rooms','I’ll call two cabs. Make sure the night crew get home.','One for the staff door, one for the steps. Thank you.',{},bee),
   give('wait','I’ll put dry towels by the door.','The costume department would like to nominate you for an award.',{},'haeun')
  ]);
  const late=f.mobStorm||(ep===13?who:null);
  if(late)direct('night',late,13,'00:02','Just after midnight',mobileLines[late].night,[
   give('stay','Stay. We can be quiet together.','I’ll put my phone down now. Let’s listen to the rain.',{a:1}),
   give('space','Give me time. Let’s talk in the morning.','Okay. I’ll be up early. You can find me whenever you’re ready.',{v:1})
  ]);
  add('dawn',crew,14,'06:14','group','Night Window · Dawn',[
   [bee,'Quick. What does everyone need? I’m at the corner shop.'],
   ['mira','All your pens. Mine died in the rain.'],
   ['jiho','Do they sell courage?']
  ],[
   give('paper','I’ve got paper. Bring a pen for everyone.','Getting eight. And one more in case Mira has a sequel.',{},bee),
   give('coffee','A giant coffee. I’ll pay.','Courage with a lid. I’m in.',{},'jiho')
  ]);
  const last=f.mobBeach||(ep>=15?who:null);
  if(last)add('last',last,15,'19:04','video','A minute before sunset',[
   f.mobNight==='stay'?'The rain sounded different once we stopped trying to talk.':f.mobNight==='space'?'I’m glad you told me what you needed last night.':'I’m carrying my shoes in one hand and trying to hold the phone still with the other.',
   mobileLines[last].last
  ],[
   give('wind','The wind trying to steal your hair.','Try to remember it in slow motion. I’m much better in slow motion.',{a:1}),
   give('talk','The moment we finally spoke honestly.','That one stays with me too.',{v:1}),
   give('all','The whole crew in the same room.','A rare sight. We’re always running off in different directions.')
  ],{voicemail:'The sea’s coming in. If you get down here in time, take your shoes off before you come any closer.'});
  if(last)direct('ticket',last,16,'05:47','The ticket machine',
   f.mobMoment==='keep'&&last===shore?'I kept that photo just for us. I’ve put the train ticket behind it.':f.mobMoment==='share'?'The whole crew wants to do this again next year.':'The station kiosk just opened. I’m trying to find a postcard before the train goes.',[
    give('card','Pick the most ridiculous one.','I found a dolphin in a necktie. I think we’re done.',{a:1}),
    give('blank','Pick a blank card. We can draw our own.','On one condition. I get to draw the ocean.',{v:1})
   ]);
 }
 return events.reverse();
}

function mobileIcon(name,size=20){
 const paths={
  phone:'<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M10 19h4M10 5h4"/>',
  home:'<path d="M21 11a9 9 0 0 1-13 8l-5 2 1.4-5.3A9 9 0 1 1 21 11Z"/><path d="M8 11h.2M12 11h.2M16 11h.2" stroke-width="2.3"/>',
  calls:'<path d="M6 3H4Q1 3 3 9Q7 19 17 21Q21 22 21 19V17L16 14l-2.5 2Q10 14 8 10.5L10 8 7 3Z"/>',
  speaker:'<path d="M3 9h4l5-4v14l-5-4H3zM15 9q3 3 0 6M18 5.5q6 6.5 0 13"/>',
  replay:'<path d="M3 10a9 9 0 1 1 1.4 7M3 4v6h6"/><path d="m11 9 5 3-5 3z" fill="currentColor"/>',
  stop:'<rect x="5" y="5" width="14" height="14" rx="3" fill="currentColor"/>',
  feed:'<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4.3"/><path d="M17 7h.1" stroke-width="2.8"/>',
  photos:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="M4 19l5-5 3 3 4-5 5 5"/>',
  video:'<rect x="2" y="5" width="14" height="14" rx="3"/><path d="M16 10l6-4v12l-6-4"/>'
 };
 return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round">'+paths[name]+'</svg>'
}
const mobName=id=>id==='crew'?'Night unit':id==='bee'?'Bee':cast[id]?.first||'Crew';
const mobFace=(id,ep)=>cast[id]?img(datePortrait(id,ep),'','mobAvatar'):'<span class="mobAvatar '+(id==='crew'?'team':'')+'">'+(id==='crew'?icon('cast',22):'B')+'</span>';
function phoneButton(s){
 const ep=scene(s).ep,unanswered=phoneEvents(s,ep).concat(ftStory.events(s,ep)).filter(e=>e.live);
 const words='Phone'+(unanswered.length?(unanswered.some(e=>e.call)?' · Incoming call':' · Reply available'):'');
 return B('mobile:home',mobileIcon('phone',21)+(unanswered.length?'<i aria-hidden="true"></i>':''),'round mobLaunch','aria-label="'+words+'" title="'+words+'"');
}
const mobTabs={home:'Chats',calls:'Calls',feed:'Feed',photos:'Photos'};
function mobileBar(tab,events){
 return '<div class="mobTabs">'+Object.entries(mobTabs).map(([id,label])=>{
  const pending=(id==='home'||id==='calls')&&events.some(e=>e.live&&e.call===(id==='calls'));
  return B('mobile:'+id,'<span>'+mobileIcon(id,21)+(pending?'<i></i>':'')+'</span>'+label,tab===id?'mobHere':'','aria-pressed="'+(id===tab)+'"')
 }).join('')+'</div>';
}
const mobPhoto=(id,alt,source)=>B('mobile:photo:'+id+':'+source,img(id,alt),'mobPhoto');
function mobList(events,tab){
 const calls=tab==='calls',list=events.filter(e=>calls?e.call:e.live||!e.call);
 if(!list.length)return '<div class="mobEmpty">'+mobileIcon('calls',34)+'<b>No calls yet</b>Voice and video calls appear here as you play. Every call has captions.</div>';
 let html='',next='';
 for(const e of list){
  const city=e.at>=9?'Busan':e.at>=5&&e.at<=7?'Bangkok':'Seoul';
  const branch=e.live?'Waiting for you':e.gift?'Gifts':calls?'Recent calls':'Earlier';
  if(next!==branch){next=branch;html+='<div class="mobSection">'+branch+'</div>'}
  const person=e.style==='group'?e.subject:mobName(e.person);
  const last=e.answer?.reply||(e.call?e.subject:e.style==='group'?e.lines.at(-1)[1]:e.lines[0]);
  const tag=e.call?(e.answer?'Answered':e.live?'Incoming':e.value==='ignore'?'Declined':'Missed')+(e.style==='video'?' video call':' call')+(!e.live&&!e.answer?' · Voicemail':''):
   e.gift?'A gift':e.ft?.status==='done'?'Together':e.invite?'Invitation':e.style==='moment'?'Photo':e.style==='group'?'Group chat':e.value==='ignore'?'Left on read':city;
  html+=B('mobile:read:'+e.id,mobFace(e.person,e.at)+'<span class="mobExcerpt"><b>'+esc(person)+'</b><small>'+esc(last)+'</small><em>'+tag+' · Ep '+pad(e.at)+'</em></span><span class="mobStamp">'+e.time+(e.live?'<i></i>':e.call?mobileIcon(e.style==='video'?'video':'calls',16):icon('go',16))+'</span>','mobRow'+(e.live?' waiting':''));
 }
 return html+'<div class="mobFoot">'+(events.some(e=>e.live)?'Reply before this episode ends. Unanswered calls go to voicemail.':'New messages arrive as the story moves on.')+'</div>'
}
function mobileChat(e){
 const sender=mobName(e.person),group=e.style==='group';
 const back=B('mobile:home',icon('back',20),'mobBack','aria-label="Back to chats"');
 const title=group?e.subject:sender,desc=group?'Crew chat':e.invite?'Invitation':'Private chat';
 const who=back+mobFace(e.person,e.at)+'<span><b>'+esc(title)+'</b><small>'+desc+' · Ep '+pad(e.at)+' · '+e.time+'</small></span>';
 let html='<div class="mobPerson">'+who+'</div>';
 const bubble=(text,person)=>'<div class="mobBubble">'+(person?'<b>'+esc(mobName(person))+'</b>':'')+esc(text)+'</div>';
 html+='<div class="mobConversation">';
 if(e.ft)return html+falling.chat(e,bubble)+'</div>';
 if(e.gift)return html+gifting.chat(e.gift)+bubble(e.lines[0])+'</div>';
 if(e.style==='moment'){
  html+='<p class="mobAside">'+esc(e.lines[0])+'</p>'+mobPhoto(e.photo,locations[e.photo],e.id)+bubble(e.lines[1]);
 }else html+=e.lines.map((line,i)=>(group?bubble(line[1],line[0]):bubble(line))+
   (i===0&&e.photo?mobPhoto(e.photo,locations[e.photo],e.id):'')).join('');
 if(e.answer){
  html+='<div class="mobBubble mine">'+esc(e.answer.label)+'</div>'+bubble(e.answer.reply,e.answer.caption);
  html+='<div class="mobFoot">'+(e.style==='moment'?'Photo saved to your phone':'Delivered')+'</div>';
  if(e.id==='invite'&&['date','company'].includes(e.value))html+=B('mobile:read:moment',mobileIcon('photos',17)+' Open photo · Ten minutes later '+icon('go',14),'mobOpen');
  if(e.id==='moment'&&e.value==='share')html+=B('mobile:read:snapshot',icon('cast',18)+' See the crew’s replies '+icon('go',14),'mobOpen');
 }else if(e.live){
  const action='mobile:reply:'+e.id+':';
  html+='<div class="mobSection">'+(e.invite?'Your invitation':'Your reply')+'</div><div class="mobReplies">'+
  e.items.map(o=>B(action+o.id,esc(o.label)+icon('go',15),'mobReply')).join('')+
  B(action+'ignore',e.broken?'Let the promise lapse':'Leave on read','mobSkip')+'</div>';
 }else html+='<div class="mobFoot">'+(e.id==='snapshot'?'Shared with the crew only':e.value==='ignore'?'Left on read':e.value==='missed'?'You missed the meeting.':'Reply window closed')+'</div>';
 return html+'</div>'
}

// Calls reuse the same event, dialogue and choice IDs as the text-only version.
// The timer, highlighted caption and speaker mode belong to the open panel only.
let phoneSession=null;
function callKey(glyph,label){
 return '<span>'+(glyph==='play'?icon('play',22):mobileIcon(glyph,23))+'</span>'+label;
}
// A recording may have moved from the embedded assets to the browser's blob cache.
function phoneClips(e,s){
 const has=k=>{const key='v_'+e.person+'_'+e.id+'_'+k;return !!(raw[key]||refs[key])};
 if(!e.live&&!e.answer)return [has('mail')];
 const first=e.id==='last'&&['stay','space'].includes(s.f.mobNight)?s.f.mobNight:
  e.id==='promise'&&s.f.mobRain==='ask'?'ask':'other';
 const clips=[has(first),has('ask2')];
 if(e.answer)clips.push(has(e.answer.id));
 return clips;
}
function mobileCall(e,s,talking,clips){
 const video=e.style==='video',ringing=e.live&&!talking,mail=!e.live&&!e.answer;
 const voiced=clips.some(Boolean),partial=voiced&&!clips.every(Boolean);
 const name=esc(mobName(e.person)),picture=video?datePortrait(e.person,e.at):e.id==='office'?'inn':'market';
 const kind=video?'video':'calls',action='mobile:reply:'+e.id+':';
 const type=ringing?'Incoming '+e.style+' call':mail?(e.value==='ignore'?'Declined call':'Missed call')+' · Voicemail':e.style==='video'?'Video call':'Voice call';
 const back=I('mobile:calls','Back to calls','back','mobBack');
 const nav='<div class="mobConnection"><span class="mobCallStatus">'+e.time+' · Ep '+pad(e.at)+'</span><span class="mobElapsed" role="timer"></span></div>';
 const nameplate='<div class="mobCast"><small>'+mobileIcon(kind,16)+type+'</small><b>'+name+'</b></div>';
 const face=video?(talking?img(wardrobe(s.p),'You','mobSelf'):''):mobFace(e.person,e.at);
 const cover=img(picture,'','mobCover');
 if(ringing){
  return '<div class="mobStage ringing '+e.style+'">'+cover+back+nav+face+nameplate+
   '<div class="mobCallOpts">'+B(action+'ignore',callKey('calls','Decline'),'decline')+
   B('mobile:talk:'+e.id,callKey(kind,'Answer'),'answer')+'</div>'+
   '<small class="mobPrivacy">'+(voiced?'In-game call with captions':'Captions only')+' · No camera or mic</small></div>';
 }
 const meter=voiced?'<span class="mobMeter" aria-hidden="true">'+'<i></i>'.repeat(11)+'</span>':'';
 const stage='<div class="mobStage '+e.style+(mail?' mailbox':'')+'">'+cover+back+nav+face+nameplate+meter+'</div>';
 const caption=(line,i)=>'<div class="mobCaption" data-line="'+i+'">'+esc(line)+'</div>';
 let transcript=mail?caption(e.voicemail,0):e.lines.map(caption).join('');
 if(e.answer){
  transcript+='<div class="mobMyLine"><span>You</span>'+esc(e.answer.label)+'</div>'+
   '<div class="mobResponse">'+caption(e.answer.reply,e.lines.length)+
   (clips[e.lines.length]?I('mobile:response:'+e.id,'Replay reply','play','',17):'')+'</div>';
  if(e.id==='promise'&&e.value==='tea')transcript+='<div class="mobFoot">Check your phone in episode 4 to keep this promise.</div>';
 }
 if(e.live){
  transcript+='<div class="mobSection">What do you say?</div><div class="mobReplies">'+
    e.items.map(o=>B(action+o.id,esc(o.label)+icon('go',15),'mobReply')).join('')+'</div>';
 }
 if(partial)transcript='<div class="mobClipNote">Some lines are captioned only.</div>'+transcript;
 const output=voiced?B('mobile:speaker:'+e.id,'','mobSpeaker'):
  '<div class="mobSilent"><b aria-hidden="true">CC</b>Captions only</div>';
 const controls='<div class="mobCallOpts">'+output+
  B('mobile:play:'+e.id,'','mobPlay')+
  (e.live?B(action+'ignore',callKey('calls','Hang up'),'decline'):B('mobile:calls',callKey('calls','Done'),'mobDone'))+'</div>';
 return stage+'<div class="mobTranscript" role="region" aria-label="Call captions" tabindex="0">'+transcript+'</div>'+controls;
}
function endPhoneSession(){
 const call=phoneSession;
 if(!call)return;
 phoneSession=null;
 clearTimeout(call.timer);
 clearTimeout(call.readTimer);
 if(call.tick)document.removeEventListener('visibilitychange',call.tick);
 btCall('stop');
}
function callControls(call){
 const {speaker,e,playing}=call;
 const output=panel.querySelector('.mobSpeaker'),play=panel.querySelector('.mobPlay');
 if(output){
  output.innerHTML=callKey(speaker?'speaker':'phone',speaker?'Speaker':'Earpiece');
  output.title=speaker?'Switch to earpiece':'Switch to speaker';
  output.setAttribute('aria-label','Speaker mode. Earpiece when off.');
  output.setAttribute('aria-pressed',String(speaker));
 }
 play.innerHTML=playing?callKey('stop','Stop'):!output?callKey('replay','Replay text'):!btAudioOn()?callKey('play','Play sound'):
   e.live?callKey('replay','Replay'):e.answer?callKey('replay','Replay call'):callKey('play','Play voicemail');
 play.title=playing?'Stop playback':!output?'Highlight each caption in turn':!btAudioOn()?'Turn on sound and play':e.live?'Replay caller':e.answer?'Replay call':'Play voicemail';
}
function phonePlayback(call,mode){
 const {e,screen}=call;
 clearTimeout(call.readTimer);
 call.stopReading=null;
 const status=screen.querySelector('.mobCallStatus'),meter=[...screen.querySelectorAll('.mobMeter i')];
 const track=++call.track;
 const current=()=>phoneSession===call&&call.track===track;
 const highlight=i=>{
  screen.querySelector('.mobCaption.current')?.classList.remove('current');
  const line=screen.querySelector('[data-line="'+i+'"]');
  if(!line)return;
  line.classList.add('current');
  line.scrollIntoView({block:'nearest'});
 };
 // A short history of measured voice levels, silent when playback is stopped.
 const levels=meter.map(()=>0);
 const end=()=>{
  if(!current())return;
  call.track++;
  clearTimeout(call.readTimer);
  call.stopReading=null;
  call.playing=false;
  if(!e.live){
   call.connected=false;
   clearTimeout(call.timer);
   screen.classList.remove('connected');
   if(e.answer){
    panel.querySelector('#modalHeading').textContent=mobName(e.person)+' · Call ended';
    screen.querySelector('.mobSelf')?.remove();
    screen.querySelector('.mobDone').innerHTML=callKey('calls','Done');
   }
   status.textContent=e.answer?'Call ended':e.time+' · Ep '+pad(e.at);
  }
  screen.classList.remove('speaking');
  highlight(-1);
  meter.forEach(bar=>bar.style.removeProperty('transform'));
  callControls(call);
 };
 if(mode==='stop'){btCall('stop');end();return}
 const captions=mode==='response'?!call.clips[e.lines.length]:!call.clips.some(Boolean);
 if(!mode||!btAudioOn()&&!captions){end();return}
 call.playing=true;
 callControls(call);
 if(captions){
  // Keep the transcript and choices available throughout a silent reading.
  let i=mode==='response'?e.lines.length:0;
  call.stopReading=end;
  screen.classList.add('speaking');
  const next=()=>{
   if(!current())return;
   const line=screen.querySelector('[data-line="'+i+'"]');
   if(!line||document.hidden){end();return}
   highlight(i++);
   call.readTimer=setTimeout(next,Math.max(2300,line.textContent.split(/\s+/).length*315));
  };
  next();
  return;
 }
 btCall(mode,e,{
  onStart(){
   if(!current())return;
   if(!call.connected)status.textContent=mode==='mail'?'Voicemail':'Playing back';
   screen.classList.add('speaking');
  },
  onLine(i){
   if(current())highlight(mode==='response'?e.lines.length:i);
  },
  onLevel(v){
   if(!current()||call.still)return;
   levels.shift();
   levels.push(Math.min(1,Math.max(0,v)));
   meter.forEach((bar,i)=>bar.style.transform='scaleY('+(1+levels[i]*6)+')');
  },
  onEnd:end
 });
}
function startPhoneSession(e,ringing,previous,clips){
 const screen=panel.querySelector('.mobScreen');
 const call=phoneSession={e,screen,clips,track:0,connected:e.live||!!previous,speaker:previous?.speaker??true,
  still:db.still||matchMedia('(prefers-reduced-motion: reduce)').matches};
 btSpeaker(call.speaker);
 if(ringing){btCall('ring',e);return}
 const elapsed=screen.querySelector('.mobElapsed');
 call.started=previous?.started??performance.now();
 call.tick=()=>{
  clearTimeout(call.timer);
  if(document.hidden){call.stopReading?.();return}
  if(phoneSession!==call||!call.connected)return;
  const ms=performance.now()-call.started;
  elapsed.textContent=pad(Math.floor(ms/60000))+':'+pad(Math.floor(ms/1000)%60);
  call.timer=setTimeout(call.tick,1000-ms%1000);
 };
 document.addEventListener('visibilitychange',call.tick);
 if(call.connected){
  screen.classList.add('connected');
  screen.querySelector('.mobCallStatus').textContent='Connected';
  call.tick();
  if(e.style==='video')screen.querySelector('.mobCover').alt=mobName(e.person);
 }
 if(previous){
  screen.querySelector('.mobDone').innerHTML=callKey('calls','Hang up');
  const text=screen.querySelector('.mobTranscript');
  text.scrollTop=text.scrollHeight;
 }
 phonePlayback(call,previous?'response':e.live?'answer':'');
}

function mobilePhotos(s,ep){
 const f=s.f,pics=[];
 const photo=(id,title,line)=>pics.unshift({id,title,line});
 if(!f.wrap||f.mobSeoul){
  photo('roof','First night','The roof was still ours when I took this.');
  if(f.date)photo(({work:'studio',song:'karaoke',books:'books'})[f.date]||'alley','After the rain','One night off with '+mobName(s.first)+'.');
  if(ep>=4)photo('river','The night before',f.kiss?'No picture of the kiss. Just the fountain.':'Peach soda, slightly warm.');
  if(ep>=5)photo('pier','The other bank','Even the water looked lit from underneath.');
  if(f.memento)photo('flowers','Flowers at midnight','A gift from '+mobName(f.memento)+'.');
  if(f.supper)photo('kitchen','Two spoons','Our first attempt at '+(cast[f.supper]?.dish||'dinner')+'.');
  if(f.trail)photo('market','Streetlights','We followed someone through this crowd.');
  if(ep>=8)photo('cinema','Opening night','A little dust in the light. The projector’s last breath.');
 }
 if(f.wrap){
  photo('tracks','A year later','The clock on the platform was running fast.');
  if(ep>=10)photo('beach','Ten minutes by the sea',f.mobMoment==='keep'?'The picture we kept just for us.':f.mobMoment==='share'?'The picture we shared with the crew.':f.keepsake?'I went home with '+f.keepsake+'.':'The tide came up to meet us.');
  if(ep>=12)photo('booth','Under the lamp','I can still hear the click of the reel.');
  if(ep>=13)photo('inn','After midnight',f.mobNight==='stay'?'The sound of rain, with someone beside me.':'One flame mirrored in every drop.');
 }
 return pics;
}
function mobilePosts(s,ep){
 const f=s.f,posts=[];
 const post=(id,author,when,text,by,line)=>posts.unshift({id,author,when,text,by,line});
 if(!f.wrap||f.mobSeoul){
  post('roof','Set Watch','Itaewon',f.rumor?'A coy half-answer goes viral. Is there a real couple behind Last Ferry?':f.live==='joke'?'“At least buy me dinner first.” Best comeback on a Seoul rooftop this season.':'A mystery voice at the Last Ferry launch. Half the room turned to look at the same person.','Night editor',f.respect?'We’ve removed the recording at the crew’s request.':'Speculation only. Please keep names out of the comments.');
  if(ep>=3)post('studio','Behind the slate','Seongsu','The soundstage is a maze. Every road somehow leads back to wardrobe.','Haeun','Check the labels. Mine say “Please return the hangers.”');
  if(ep>=5)post('pier','Set Watch','Tha Tien','Someone booked an entire boatload of people to look surprised. They’re still waiting for a cue.','Mira','Finally, a part I could play in my sleep.');
  if(ep>=8)post('cinema','The aisle seat','Chungmuro','Last Ferry opens tonight. Watch for the minute when you stop hearing the popcorn.','Bee','The back row is all ours.');
 }
 if(f.wrap){
  post('tracks','Night Window','Busan','One year on. Last Ferry’s crew returns for a weekend on the coast.','Doyun','Who’s going to carry the tripod?');
  if(ep>=11)post('inn','Set Watch','Gwangan-dong','Rumors are circulating about the prize. The festival office has stopped taking calls.','Night editor','If you’re staying at the guesthouse, please don’t post room numbers.');
  if(ep>=15)post('beach','Night Window','Gwangalli',f.show==='create'?'Fresh off the beach and straight onto the screen. One take, one sunset.':f.show==='private'?'Tonight’s screening will be private. All tickets will be refunded.':'The sea, a phone call and a paper boat. A new voice makes a debut on the beach.','Bee','Thank you for giving us this night.');
 }
 return posts;
}
function openPhone(tab='home',id='',source='',previous){
 if(!run||view!=='game')return;
 endPhoneSession();
 const s=run.s,ep=scene(s).ep,events=ftStory.events(s,ep).concat(phoneEvents(s,ep)).sort((a,b)=>Number(!!b.live)-Number(!!a.live));
 const earlier=events.findIndex(e=>!e.live);
 events.splice(earlier<0?events.length:earlier,0,...gifting.messages(s,ep));
 const event=events.find(e=>e.id===id);
 const selected=Object.hasOwn(mobTabs,tab)?tab:tab==='photo'?'photos':event?.call?'calls':'home';
 let body='';
 if((tab==='read'||tab==='talk')&&event?.call){
  const talking=tab==='talk'&&event.live,clips=phoneClips(event,s);
  const title=mobName(event.person)+' · '+(talking||previous?'Connected':event.live?'Incoming call':event.answer?'Call ended':'Voicemail');
  panelUI('phone',title,'<div class="mobScreen">'+mobileCall(event,s,talking||previous,clips)+'</div>','handset onCall');
  startPhoneSession(event,event.live&&!talking,previous,clips);
  return;
 }
 if(tab==='read'&&event)body=mobileChat(event);
 else if(selected==='feed')body='<div class="mobSocial">'+mobilePosts(s,ep).map(({id,author,when,text,by,line})=>
  '<div class="mobPost"><div class="mobBy">'+mobileIcon('feed',18)+'<b>'+esc(author)+'</b><small>'+esc(when)+'</small></div>'+img(id,'','mobImage')+'<p>'+esc(text)+'</p><p><b>'+esc(by)+'</b> '+esc(line)+'</p></div>').join('')+'</div>';
 else if(selected==='photos'){
  const pics=mobilePhotos(s,ep),pic=pics.find(p=>p.id===id);
  const thread=events.find(e=>e.id===source&&e.photo===id);
  if(pic&&tab==='photo')body='<div class="mobViewer">'+B(thread?'mobile:read:'+thread.id:'mobile:photos',icon('back',17)+(thread?' Back to chat':' All photos'),'mobSkip')+img(pic.id,pic.title,'mobImage')+'<b>'+esc(pic.title)+'</b><p>'+esc(pic.line)+'</p><small>'+esc(locations[pic.id])+'</small></div>';
  else body='<div class="mobGallery">'+B('moments',icon('film',20)+' Busan stills '+icon('go',17),'mobOpen')+'<div class="mobSection">Your photos · '+pics.length+'</div><div class="mobGrid">'+pics.map(({id,title})=>B('mobile:photo:'+id,img(id)+'<span>'+esc(title)+'</span>')).join('')+'</div></div>';
 }else {
  const name=s.p.name,place=locations[scene(s).bg].split(' · ').at(-1);
  body='<div class="mobHero">'+img(scene(s).bg,'','mobImage')+'<div><small>'+esc(place)+' · Episode '+pad(ep)+'</small><b>'+esc(name)+'’s phone</b></div></div>'+(selected==='home'?hy37.storyLink(s,true):'')+mobList(events,selected);
 }
 panelUI('phone',mobTabs[selected],'<div class="mobScreen">'+body+'</div>'+mobileBar(selected,events),'handset');
}
function phoneAction(rawKey){
 if(!run||view!=='game')return;
 const [,tab,id,option]=rawKey.split(':');
 if(tab==='speaker'||tab==='play'||tab==='response'){
  const call=phoneSession;
  if(!call||call.e.id!==id)return;
  if(tab==='speaker'){
   call.speaker=!call.speaker;
   btSpeaker(call.speaker);
   callControls(call);
  }else if(tab==='play'&&call.playing)phonePlayback(call,'stop');
  else{
   if(call.clips.some(Boolean)&&!btAudioOn())btEnable();
   phonePlayback(call,tab==='response'?'response':call.e.live?'answer':call.e.answer?'replay':'mail');
  }
  return;
 }
 if(tab!=='reply'){openPhone(tab||'home',id,option);return}
 const s=run.s,ep=scene(s).ep,e=phoneEvents(s,ep).find(event=>event.id===id&&event.live);
 if(!e)return;
 const choice=e.items.find(item=>item.id===option);
 if(!choice&&option!=='ignore')return;
 const target=cast[e.person]?e.person:null;
 const prefix=mobName(e.person)+' · ';
 const label=prefix+(choice?choice.label:e.call?'Declined call':'Left on read');
 const effects=choice?choice.fx:e.broken?{b:1}:{};
 const position=scrollY;
 const previous=e.call&&choice&&phoneSession?{started:phoneSession.started,speaker:phoneSession.speaker}:null;
 hide();
 commitChoice({phone:true,label,to:s.node,fx:{target,flag:{[e.field]:option},...effects}});
 window.scrollTo(0,position);
 openPhone('read',e.id,'',previous);
 if(e.call)return;
 const screen=panel.querySelector('.mobScreen');
 if(screen)screen.scrollTop=screen.scrollHeight;
}

const icons={
gift:'<path d="M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C-1 8 8-4 12 9Zm0 0C25 8 16-4 12 9Z"/>',
pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',
eye:'<path d="M2 12Q12 -2 22 12Q12 26 2 12Z"/><circle cx="12" cy="12" r="3"/>',
expand:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',
clap:'<g transform="translate(0 1)"><path d="M3 9h18v11H3zM3 9 2 5l17.8-4 1 4Z M6 4l3 3m3-4 3 3m2-4 3 3"/><path fill="currentColor" stroke="none" d="M12 18.5c-1-.9-4-2.8-4-4.7 0-2 2.4-2.7 4-1.1 1.6-1.6 4-.9 4 1.1 0 1.9-3 3.8-4 4.7"/></g>',
star:'<path fill="currentColor" stroke="none" d="M12 0C11 9 10 11 1 12c9 1 10 3 11 12 1-9 2-11 11-12C14 11 13 9 12 0Z"/>',
play:'<path fill="currentColor" stroke="none" d="M6 4q0-2 2-1l13 8q2 1 0 2L8 21q-2 1-2-1Z"/>',
arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',back:'<path d="M21 12H4m7-7-7 7 7 7"/>',go:'<path d="m9 5 7 7-7 7"/>',undo:'<path d="M3 9h11a6 6 0 0 1 0 12h-2M9 3 3 9l6 6"/>',
gear:'<path d="m10 3 1-1h2l1 1 .5 2 2 .8 2-.9 1.7 1.7-.9 2 .8 2 2 .5V14l-2 .5-.8 2 .9 2-1.7 1.7-2-.9-2 .8-.5 2h-4l-.5-2-2-.8-2 .9-1.7-1.7.9-2-.8-2L2 14v-3l2-.5.8-2-.9-2 1.7-1.7 2 .9 2-.8Z"/><circle cx="12" cy="12.4" r="3.3"/>',
settings:'<path d="M4 6h9m4 0h3M4 12h3m4 0h9M4 18h10m4 0h2"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="16" cy="18" r="2"/>',
music:'<path d="M9 17V5l12-2v12M9 9l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="16" rx="3" ry="2.5"/>',
mute:'<path d="M9 17V5l12-2v9M9 9l12-2M15 15l6 6m-6 0 6-6"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/>',
book:'<path d="M12 6C10 4 5 4 2 5v14c3-1 8-1 10 1 2-2 7-2 10-1V5c-3-1-8-1-10 1v14"/>',
pages:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M4 17h15M9 3v8l2-2 2 2V3"/>',
cast:'<circle cx="9" cy="8" r="4"/><path d="M2 20a7 6 0 0 1 14 0m-1-16c5 .4 5 7 1 8m2 3q4 1 4 5"/>',
close:'<path d="m6 6 12 12M6 18 18 6"/>',yes:'<path d="m5 12 5 5L20 6"/>',
heart:'<path d="M12 21C10 19 2 14 2 8a5.5 5.5 0 0 1 10-3A5.5 5.5 0 0 1 22 8c0 6-8 11-10 13Z"/>',
pin:'<path d="M4 10a8 8 0 0 1 16 0c0 5-8 12-8 12S4 15 4 10Z"/><circle cx="12" cy="10" r="3"/>',
camera:'<rect x="2" y="6" width="20" height="15" rx="3"/><circle cx="12" cy="13" r="4"/><path d="m7 6 2-3h6l2 3"/>',
pen:'<path d="m3 21 5-1 13-13-4-4L4 16ZM4 16l4 4M14 6l4 4"/>',
search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',bolt:'<path d="m14 2-10 12h7l-1 8 10-12h-7Z"/>',
spark:'<path d="M10 4c1 6 2 8 8 9-6 1-7 2-8 9-1-7-2-8-8-9 6-1 7-3 8-9Zm8-3v6m-3-3h6"/>',
lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',
save:'<path d="M5 3h12l3 3v15H4V3Zm3 0v6h8V3M8 21v-8h8v8"/>',list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1" stroke-width="2.1"/>',
hanger:'<path d="M9 6a3 3 0 1 1 3 3v2L2 17v2h20v-2l-10-6"/>',
film:'<rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M17 9h4M3 15h4m10 0h4"/>',
home:'<path d="m2 11 10-9 10 9M5 9v12h14V9M10 21v-8h4v8"/>',infinity:'<path d="M12 12c7-12 15 0 8 4-6 4-11-12-17-7s3 13 9 3Z"/>'
};
const $=q=>document.querySelector(q);
const root=$('#root'),panel=$('#panel');
const esc=x=>String(x??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[v]);
const icon=(key,size=21)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[key]+'</svg>';
const refs={"alley":"./media/alley.0b7433c777bb0ad8.jpg","beach":"./media/beach.689546dcbc078b9a.jpg","blossom":"./media/blossom.dbb02768eb5f362b.jpg","books":"./media/books.94c09b083ca8bc95.jpg","booth":"./media/booth.96544e0e653332de.jpg","chiangmai":"./media/chiangmai.62cbdf733beba2d7.jpg","cinema":"./media/cinema.07c1f02cd181384f.jpg","cover":"./media/cover.5ffd8e8b90cbc500.jpg","dawn":"./media/dawn.7e5a3c89e4b7ab9c.jpg","doy":"./media/doy.86dbfc58ead11dbb.jpg","doy2":"./media/doy2.685db7f7ef70e011.jpg","doy3":"./media/doy3.7660dce3009c1764.jpg","doy4":"./media/doy4.2b5a653bcf331dfa.jpg","drama":"./media/drama.29ecc0fef62cf16b.mp3","f1a":"./media/f1a.20ecad25f0a6da7c.jpg","f1b":"./media/f1b.81ac8d616f44f57c.jpg","f1c":"./media/f1c.578aa97227cb83c1.jpg","f2a":"./media/f2a.19f03e92fa8eaf39.jpg","f2b":"./media/f2b.edec9b3c19bae6bc.jpg","f2c":"./media/f2c.1b1d420ccd54ac1b.jpg","f3a":"./media/f3a.cd3f2089ca24ad5a.jpg","f3b":"./media/f3b.aa50b5e3fa02af76.jpg","f3c":"./media/f3c.59ce5b6ff7083c11.jpg","falling0":"./media/falling0.7b12e46d89de892f.jpg","falling1":"./media/falling1.25d902b621926c76.jpg","falling2":"./media/falling2.8bae65d7d54bf632.jpg","flowers":"./media/flowers.a4c71652b49068cf.jpg","fx_buzz":"./media/fx_buzz.fda1f895358fb510.mp3","fx_case":"./media/fx_case.202db321b1a9d168.mp3","fx_chime":"./media/fx_chime.e0de264f176e823a.mp3","fx_chirp":"./media/fx_chirp.6b2bf01dabe251d5.mp3","fx_click":"./media/fx_click.618d36f3ace6d35b.mp3","fx_coat":"./media/fx_coat.3410439761bdf17f.mp3","fx_crowd":"./media/fx_crowd.9db43363d7370f4e.mp3","fx_cup":"./media/fx_cup.f220b51b90cc75e4.mp3","fx_heart":"./media/fx_heart.c891ab23e7ececf6.mp3","fx_hubbub":"./media/fx_hubbub.be80c7f4bab27620.mp3","fx_knock":"./media/fx_knock.e2adda487e765b29.mp3","fx_ping":"./media/fx_ping.2c59926af5e54b07.mp3","fx_projector":"./media/fx_projector.1cc0f95c3a794621.mp3","fx_rain":"./media/fx_rain.3ec5548a39342dee.mp3","fx_ring":"./media/fx_ring.86760c571b10f263.mp3","fx_rustle":"./media/fx_rustle.8d7d065bf9693054.mp3","fx_shutter":"./media/fx_shutter.a90b40de0197050e.mp3","fx_step":"./media/fx_step.33fa10b67586e1a8.mp3","fx_thunder":"./media/fx_thunder.59d5e79c6bae6bee.mp3","fx_waves":"./media/fx_waves.3db37111600a8718.mp3","gb36_bkk":"./media/gb36_bkk.c8af7db59811effe.jpg","gb36_busan":"./media/gb36_busan.263b0a86adc3970f.jpg","gb36_doy":"./media/gb36_doy.b5a4004879545b1f.jpg","gb36_haeun":"./media/gb36_haeun.f8b7674516ebea74.jpg","gb36_han":"./media/gb36_han.66b30b27f532f5eb.jpg","gb36_hugff":"./media/gb36_hugff.31aa0554d79f8cc0.jpg","gb36_hugfm":"./media/gb36_hugfm.fc4eedda6a446277.jpg","gb36_hugmm":"./media/gb36_hugmm.78a152c37ba6475d.jpg","gb36_jeju":"./media/gb36_jeju.f321320117f574d4.jpg","gb36_jiho":"./media/gb36_jiho.f85b0b98126511d5.jpg","gb36_kissff":"./media/gb36_kissff.13924d4b87b6863e.jpg","gb36_kissfm":"./media/gb36_kissfm.354a33d6815adec8.jpg","gb36_kissmm":"./media/gb36_kissmm.2cec2e31e415d715.jpg","gb36_lantern":"./media/gb36_lantern.51aa85dfac9a1507.jpg","gb36_mali":"./media/gb36_mali.bddbdd96917a6fdf.jpg","gb36_mira":"./media/gb36_mira.507e8cbae7b88b2b.jpg","gb36_niran":"./media/gb36_niran.78274460f0e59170.jpg","gb36_phuket":"./media/gb36_phuket.761ff9ee75b7e507.jpg","gb36_propdoy":"./media/gb36_propdoy.015ed8251bbb6077.jpg","gb36_prophaeun":"./media/gb36_prophaeun.76b52e814b8746ae.jpg","gb36_propjiho":"./media/gb36_propjiho.2a012e3bc152b182.jpg","gb36_propmali":"./media/gb36_propmali.7ef085ca685880de.jpg","gb36_propmira":"./media/gb36_propmira.0460da5c066cf0f9.jpg","gb36_propniran":"./media/gb36_propniran.a91d9f817d8847e6.jpg","gb36_shop":"./media/gb36_shop.f6cdb4cd5defaa5a.jpg","gb36_snow":"./media/gb36_snow.02adcfaedac4df70.jpg","gb36_tower":"./media/gb36_tower.0cab9b5886eef07f.jpg","gifts":"./media/gifts.45114e818986fa20.jpg","haeun":"./media/haeun.161ebe1bd614b910.jpg","haeun2":"./media/haeun2.06a929930c133890.jpg","haeun3":"./media/haeun3.ddb75a0e32c31248.jpg","haeun4":"./media/haeun4.495316f0569a9cc9.jpg","hotel":"./media/hotel.b3a3d67399d4158e.jpg","hy37_care":"./media/hy37_care.7bc8c76e7afc2262.jpg","hy37_cook":"./media/hy37_cook.a36fef462bce48ae.jpg","hy37_doyf1":"./media/hy37_doyf1.c2af62b1766d48f6.jpg","hy37_doyf2":"./media/hy37_doyf2.f8dc29d68c85dfd4.jpg","hy37_doyf3":"./media/hy37_doyf3.27eb6d21d74b06fd.jpg","hy37_doym1":"./media/hy37_doym1.37910de33dc1dd0d.jpg","hy37_doym2":"./media/hy37_doym2.70709d7d241d39a6.jpg","hy37_doym3":"./media/hy37_doym3.00a73cd0393dbf05.jpg","hy37_drive":"./media/hy37_drive.897325da6b6cb2c3.jpg","hy37_eyesdoy":"./media/hy37_eyesdoy.29ca9659dfea93eb.jpg","hy37_eyeshaeun":"./media/hy37_eyeshaeun.ca9579e886f0c5d9.jpg","hy37_eyesjiho":"./media/hy37_eyesjiho.b49f068c7c0ee7ff.jpg","hy37_eyesmali":"./media/hy37_eyesmali.bcc2f8ef3158bd47.jpg","hy37_eyesmira":"./media/hy37_eyesmira.2501c2eb52b744b0.jpg","hy37_eyesniran":"./media/hy37_eyesniran.a867b2c2efe7df54.jpg","hy37_film":"./media/hy37_film.9596cebe27921edd.jpg","hy37_flowers":"./media/hy37_flowers.adfb83d677296e46.jpg","hy37_haeunf1":"./media/hy37_haeunf1.65168d52b8e18f2f.jpg","hy37_haeunf2":"./media/hy37_haeunf2.4b1cc41140053bd2.jpg","hy37_haeunf3":"./media/hy37_haeunf3.8e27eda160729757.jpg","hy37_haeunm1":"./media/hy37_haeunm1.e656af78a3ca4bb1.jpg","hy37_haeunm2":"./media/hy37_haeunm2.cdcac1f8482181ae.jpg","hy37_haeunm3":"./media/hy37_haeunm3.df42ac90be059530.jpg","hy37_hands":"./media/hy37_hands.5e6669ab7b60d1a1.jpg","hy37_home":"./media/hy37_home.b3688d24e56be4d7.jpg","hy37_jihof1":"./media/hy37_jihof1.3dead0f674315f65.jpg","hy37_jihof2":"./media/hy37_jihof2.276a053a3a00dd8a.jpg","hy37_jihof3":"./media/hy37_jihof3.b331609b362f8660.jpg","hy37_jihom1":"./media/hy37_jihom1.ba6b44027f6131d3.jpg","hy37_jihom2":"./media/hy37_jihom2.0425050625c7950b.jpg","hy37_jihom3":"./media/hy37_jihom3.631c00ee39924c8b.jpg","hy37_kissdoyf1":"./media/hy37_kissdoyf1.74ce08bb0d2feeee.jpg","hy37_kissdoyf2":"./media/hy37_kissdoyf2.b3793af2746c08ae.jpg","hy37_kissdoyf3":"./media/hy37_kissdoyf3.a72bbd03269f7224.jpg","hy37_kissdoym1":"./media/hy37_kissdoym1.43882380b1189140.jpg","hy37_kissdoym2":"./media/hy37_kissdoym2.a7f85c638c765b70.jpg","hy37_kissdoym3":"./media/hy37_kissdoym3.48532a6d3b002963.jpg","hy37_kisshaeunf1":"./media/hy37_kisshaeunf1.ad00361055216792.jpg","hy37_kisshaeunf2":"./media/hy37_kisshaeunf2.a206241811be4800.jpg","hy37_kisshaeunf3":"./media/hy37_kisshaeunf3.d29cd789c52d3334.jpg","hy37_kisshaeunm1":"./media/hy37_kisshaeunm1.1badc8b13fcb9882.jpg","hy37_kisshaeunm2":"./media/hy37_kisshaeunm2.78a21e91211ccef0.jpg","hy37_kisshaeunm3":"./media/hy37_kisshaeunm3.c81a90bf08673c56.jpg","hy37_kissjihof1":"./media/hy37_kissjihof1.d30ef92d873527de.jpg","hy37_kissjihof2":"./media/hy37_kissjihof2.e7388eb0cfe28861.jpg","hy37_kissjihof3":"./media/hy37_kissjihof3.3284e4d11a43ee7d.jpg","hy37_kissjihom1":"./media/hy37_kissjihom1.6200a8c9da35795e.jpg","hy37_kissjihom2":"./media/hy37_kissjihom2.704a9a391f841139.jpg","hy37_kissjihom3":"./media/hy37_kissjihom3.1860e0baf95b2d14.jpg","hy37_kissmiraf1":"./media/hy37_kissmiraf1.51676bb80c358116.jpg","hy37_kissmiraf2":"./media/hy37_kissmiraf2.cf88ac852ff8c613.jpg","hy37_kissmiraf3":"./media/hy37_kissmiraf3.9efa9554a7bb3f6e.jpg","hy37_kissmiram1":"./media/hy37_kissmiram1.245ddbdac94b8c04.jpg","hy37_kissmiram2":"./media/hy37_kissmiram2.32b95caf5d6543bd.jpg","hy37_kissmiram3":"./media/hy37_kissmiram3.7c48f216975ce47f.jpg","hy37_kissniranf1":"./media/hy37_kissniranf1.834f7ae2d8452d6d.jpg","hy37_kissniranf2":"./media/hy37_kissniranf2.1b216e4435307a83.jpg","hy37_kissniranf3":"./media/hy37_kissniranf3.c20389559bde9911.jpg","hy37_kissniranm1":"./media/hy37_kissniranm1.a859148efc9901c6.jpg","hy37_kissniranm2":"./media/hy37_kissniranm2.f1bfade60a2b1967.jpg","hy37_kissniranm3":"./media/hy37_kissniranm3.75e3682762bfcba2.jpg","hy37_malif1":"./media/hy37_malif1.a00034041ee92ac9.jpg","hy37_malif2":"./media/hy37_malif2.d501dc493bdc58a9.jpg","hy37_malif3":"./media/hy37_malif3.0077c371430402e8.jpg","hy37_malim1":"./media/hy37_malim1.21277eb2e07530ce.jpg","hy37_malim2":"./media/hy37_malim2.ad2427212b7e69af.jpg","hy37_malim3":"./media/hy37_malim3.a3bbe2b9db9ceee2.jpg","hy37_miraf1":"./media/hy37_miraf1.d3fac27a8cfe5d20.jpg","hy37_miraf2":"./media/hy37_miraf2.b49095907a243b48.jpg","hy37_miraf3":"./media/hy37_miraf3.5c3fd0f3a2c89a16.jpg","hy37_miram1":"./media/hy37_miram1.f904dcc290a35b3d.jpg","hy37_miram2":"./media/hy37_miram2.f02f8ba320bbe286.jpg","hy37_miram3":"./media/hy37_miram3.9de8ca9138351beb.jpg","hy37_morning":"./media/hy37_morning.2c655b770fd1333b.jpg","hy37_niranf1":"./media/hy37_niranf1.1dca9e4f9dee658f.jpg","hy37_niranf2":"./media/hy37_niranf2.735a7195b96296f4.jpg","hy37_niranf3":"./media/hy37_niranf3.34ce405e1ac66057.jpg","hy37_niranm1":"./media/hy37_niranm1.28395cd40aa3089a.jpg","hy37_niranm2":"./media/hy37_niranm2.3ad0b9aed5244b1f.jpg","hy37_niranm3":"./media/hy37_niranm3.9ee7728b17f96432.jpg","hy37_photo":"./media/hy37_photo.10bbadc0b124473a.jpg","hy37_selfdoy":"./media/hy37_selfdoy.6dfb955055893ab6.jpg","hy37_selfhaeun":"./media/hy37_selfhaeun.40df53959523905e.jpg","hy37_selfjiho":"./media/hy37_selfjiho.1a3d902e7eacdb02.jpg","hy37_selfmali":"./media/hy37_selfmali.9306349ab9fb6d84.jpg","hy37_selfmira":"./media/hy37_selfmira.e150007576ad3d40.jpg","hy37_selfniran":"./media/hy37_selfniran.89ba3cb13849e2d2.jpg","hy37_shop":"./media/hy37_shop.064b99b08f8b831d.jpg","hy37_shutdoy":"./media/hy37_shutdoy.c49fb14c00febb9b.jpg","hy37_shuthaeun":"./media/hy37_shuthaeun.874f2510a58dbbbd.jpg","hy37_shutjiho":"./media/hy37_shutjiho.153a61b9b5d0ccfc.jpg","hy37_shutmali":"./media/hy37_shutmali.590b7e1462c0acc3.jpg","hy37_shutmira":"./media/hy37_shutmira.21e49650913ad992.jpg","hy37_shutniran":"./media/hy37_shutniran.923050841a641690.jpg","hy37_sing":"./media/hy37_sing.39a37b1a3dcc88a2.jpg","hy37_style":"./media/hy37_style.00b398202dc5cc1d.jpg","inkbeach":"./media/inkbeach.65fded7eb426baa1.jpg","inkcups":"./media/inkcups.6428a838220762dc.jpg","inkdoy":"./media/inkdoy.2c15cc57a5cf29b4.jpg","inkhaeun":"./media/inkhaeun.fbc2a29fe8240f90.jpg","inkhand":"./media/inkhand.71d3c6f370ede0f1.jpg","inkhug":"./media/inkhug.1d98f41cb5437bae.jpg","inkjiho":"./media/inkjiho.73347e4926b89630.jpg","inkmali":"./media/inkmali.809da4aea445e032.jpg","inkmira":"./media/inkmira.a9936e7cdc97aa50.jpg","inkniran":"./media/inkniran.5f86d5150e745b11.jpg","inkrain":"./media/inkrain.d2af8206cefd817f.jpg","inkriver":"./media/inkriver.21955c68f10ee347.jpg","inkroof":"./media/inkroof.2150e8e56e460957.jpg","inkshade":"./media/inkshade.b14515d7a5f09b76.jpg","inn":"./media/inn.2e9e4125950a4961.jpg","jeju":"./media/jeju.ba8671d828f09e2f.jpg","jiho":"./media/jiho.f452c40190d47dff.jpg","jiho2":"./media/jiho2.997ba3e9fbe83a81.jpg","jiho3":"./media/jiho3.4477bdf6f67bd841.jpg","jiho4":"./media/jiho4.8d553818672c135d.jpg","karaoke":"./media/karaoke.0dc27f5445324f91.jpg","kitchen":"./media/kitchen.a6f663a91f9d1f4e.jpg","kr_doy_answerDoor":"./media/kr_doy_answerDoor.98f0dcbfed147608.mp3","kr_doy_arrival":"./media/kr_doy_arrival.ff2ecf133bc75ffb.mp3","kr_doy_blackout":"./media/kr_doy_blackout.4b7ff937c8e20458.mp3","kr_doy_boat":"./media/kr_doy_boat.c96fce75fe05bf17.mp3","kr_doy_confide":"./media/kr_doy_confide.3b600667311bb2cf.mp3","kr_doy_date":"./media/kr_doy_date.4fe8d9d448ea16d4.mp3","kr_doy_distance":"./media/kr_doy_distance.5c42c543a76ede7e.mp3","kr_doy_end":"./media/kr_doy_end.f7b87c0fb9dfda14.mp3","kr_doy_fear":"./media/kr_doy_fear.b4753094b6e1ada5.mp3","kr_doy_friend":"./media/kr_doy_friend.86d5d094d11e52d8.mp3","kr_doy_gaze":"./media/kr_doy_gaze.e0852d1089c5086c.mp3","kr_doy_kiss":"./media/kr_doy_kiss.2dbac8d579bfb143.mp3","kr_doy_meet":"./media/kr_doy_meet.bfba607d7846e827.mp3","kr_doy_name":"./media/kr_doy_name.17bf4e485c7c4cb7.mp3","kr_doy_platform":"./media/kr_doy_platform.a34f76a657ec88ab.mp3","kr_doy_romance":"./media/kr_doy_romance.a3d44989670ca445.mp3","kr_doy_space":"./media/kr_doy_space.19c1364526aebfec.mp3","kr_doy_terms":"./media/kr_doy_terms.b693725b728b16f6.mp3","kr_doy_truth":"./media/kr_doy_truth.1724966cabd311c4.mp3","kr_doy_voice":"./media/kr_doy_voice.3ad8f5228f76b7ab.mp3","kr_doy_warm":"./media/kr_doy_warm.06407ac64ca87354.mp3","kr_doy_water":"./media/kr_doy_water.0113a4fb43f1b19f.mp3","kr_haeun_answerDoor":"./media/kr_haeun_answerDoor.ade3fd7ef6134e47.mp3","kr_haeun_arrival":"./media/kr_haeun_arrival.3752cba6e765fbb8.mp3","kr_haeun_blackout":"./media/kr_haeun_blackout.bb8d61452c074bb0.mp3","kr_haeun_boat":"./media/kr_haeun_boat.4ad33a003449aa60.mp3","kr_haeun_confide":"./media/kr_haeun_confide.f18e5c2d87c0bcbd.mp3","kr_haeun_date":"./media/kr_haeun_date.e30ce8ff8eda520b.mp3","kr_haeun_distance":"./media/kr_haeun_distance.0d6d1d222d678657.mp3","kr_haeun_end":"./media/kr_haeun_end.dddace21993ccd20.mp3","kr_haeun_fear":"./media/kr_haeun_fear.c7ae39e5f0bc8350.mp3","kr_haeun_friend":"./media/kr_haeun_friend.22414b6eac55eea8.mp3","kr_haeun_gaze":"./media/kr_haeun_gaze.3155dc4055334811.mp3","kr_haeun_goodbye36":"./media/kr_haeun_goodbye36.a202c586e01843ad.mp3","kr_haeun_kiss":"./media/kr_haeun_kiss.760b113be8bd34a2.mp3","kr_haeun_knock":"./media/kr_haeun_knock.620f0fee72a30094.mp3","kr_haeun_meet":"./media/kr_haeun_meet.cd3567c78518dc8d.mp3","kr_haeun_name":"./media/kr_haeun_name.80f6e2f4820efa6b.mp3","kr_haeun_platform":"./media/kr_haeun_platform.a4bf770973440801.mp3","kr_haeun_romance":"./media/kr_haeun_romance.161a4033418a29bd.mp3","kr_haeun_space":"./media/kr_haeun_space.1368af5a349374db.mp3","kr_haeun_terms":"./media/kr_haeun_terms.b389b1c25d020d84.mp3","kr_haeun_truth":"./media/kr_haeun_truth.b114a5e38b374a4e.mp3","kr_haeun_voice":"./media/kr_haeun_voice.b200bf18865e092d.mp3","kr_haeun_warm":"./media/kr_haeun_warm.6d287774839f7fee.mp3","kr_haeun_water":"./media/kr_haeun_water.2506a6365af4226b.mp3","kr_jiho_answerDoor":"./media/kr_jiho_answerDoor.ca40df2b4b3b3a2f.mp3","kr_jiho_arrival":"./media/kr_jiho_arrival.69b963d2c60d5dfd.mp3","kr_jiho_blackout":"./media/kr_jiho_blackout.7eab7196dd062538.mp3","kr_jiho_boat":"./media/kr_jiho_boat.2d04bc3af18b81b9.mp3","kr_jiho_confide":"./media/kr_jiho_confide.becc54a2686118e9.mp3","kr_jiho_date":"./media/kr_jiho_date.6ce21009d574f4f0.mp3","kr_jiho_distance":"./media/kr_jiho_distance.8d46f872bf441b3f.mp3","kr_jiho_end":"./media/kr_jiho_end.3af989ad28f3f067.mp3","kr_jiho_fear":"./media/kr_jiho_fear.4c54e4467242d561.mp3","kr_jiho_friend":"./media/kr_jiho_friend.91ee9bd45cb3a8f5.mp3","kr_jiho_gaze":"./media/kr_jiho_gaze.8d1ae7edadfe73df.mp3","kr_jiho_kiss":"./media/kr_jiho_kiss.fece557bee59f1a6.mp3","kr_jiho_knock":"./media/kr_jiho_knock.e6592dc4d071fa1e.mp3","kr_jiho_meet":"./media/kr_jiho_meet.4e4420911df1a1c4.mp3","kr_jiho_name":"./media/kr_jiho_name.3d16c713290c17f7.mp3","kr_jiho_platform":"./media/kr_jiho_platform.bd455aafbd2a544f.mp3","kr_jiho_romance":"./media/kr_jiho_romance.268c77da439f1da2.mp3","kr_jiho_space":"./media/kr_jiho_space.098c29e9ac4840f2.mp3","kr_jiho_terms":"./media/kr_jiho_terms.a05393740d962ad4.mp3","kr_jiho_voice":"./media/kr_jiho_voice.67310f5bad8de319.mp3","kr_jiho_warm":"./media/kr_jiho_warm.aab0e115c1432ffa.mp3","kr_jiho_water":"./media/kr_jiho_water.7e7bb220702d7e5a.mp3","kr_mali_answerDoor":"./media/kr_mali_answerDoor.1f4555d7f0650d58.mp3","kr_mali_arrival":"./media/kr_mali_arrival.fe51698efa43260b.mp3","kr_mali_blackout":"./media/kr_mali_blackout.f8ad0b66e4bc3ae4.mp3","kr_mali_boat":"./media/kr_mali_boat.70b4de6e216e1c8e.mp3","kr_mali_confide":"./media/kr_mali_confide.5a1ae1d6a3f06302.mp3","kr_mali_date":"./media/kr_mali_date.6855905e122dfa56.mp3","kr_mali_distance":"./media/kr_mali_distance.9935fd0d85ede9de.mp3","kr_mali_end":"./media/kr_mali_end.76f3a6c2d263cd8e.mp3","kr_mali_fear":"./media/kr_mali_fear.dbccb8b507fd71aa.mp3","kr_mali_friend":"./media/kr_mali_friend.f3c0283effc13361.mp3","kr_mali_gaze":"./media/kr_mali_gaze.3dfc7c4466dcf026.mp3","kr_mali_goodbye36":"./media/kr_mali_goodbye36.8dbbb974b88e5fda.mp3","kr_mali_kiss":"./media/kr_mali_kiss.ed1d42f776b5aa09.mp3","kr_mali_knock":"./media/kr_mali_knock.65c0da95283c4bbf.mp3","kr_mali_meet":"./media/kr_mali_meet.9f495ac1d8b5ffb8.mp3","kr_mali_name":"./media/kr_mali_name.8ae7ff81015e4305.mp3","kr_mali_platform":"./media/kr_mali_platform.1f75a1411ecdc4c8.mp3","kr_mali_romance":"./media/kr_mali_romance.ea2595aa8b1496d5.mp3","kr_mali_space":"./media/kr_mali_space.d7e28c702f7a7439.mp3","kr_mali_terms":"./media/kr_mali_terms.c8bb2ebe26fc6cd6.mp3","kr_mali_truth":"./media/kr_mali_truth.29e4874f34fb926f.mp3","kr_mali_voice":"./media/kr_mali_voice.fa86bc1bca45dad9.mp3","kr_mali_warm":"./media/kr_mali_warm.8f0a96f04e9e94b2.mp3","kr_mali_water":"./media/kr_mali_water.805f833ef70a4aae.mp3","kr_mira_answerDoor":"./media/kr_mira_answerDoor.0e45e50565697603.mp3","kr_mira_arrival":"./media/kr_mira_arrival.681640af57f2d7ec.mp3","kr_mira_blackout":"./media/kr_mira_blackout.3831e95ddfeaf608.mp3","kr_mira_boat":"./media/kr_mira_boat.61c91cec7065715b.mp3","kr_mira_confide":"./media/kr_mira_confide.f115c4b7dafacd57.mp3","kr_mira_date":"./media/kr_mira_date.dad12c54547416ab.mp3","kr_mira_distance":"./media/kr_mira_distance.113e004d8a9dc8fa.mp3","kr_mira_end":"./media/kr_mira_end.e4ef57a50b7cd62b.mp3","kr_mira_fear":"./media/kr_mira_fear.f224bcdfa30ee7b0.mp3","kr_mira_friend":"./media/kr_mira_friend.9ed579c56fb41f7f.mp3","kr_mira_gaze":"./media/kr_mira_gaze.da6cc1904a53fe69.mp3","kr_mira_kiss":"./media/kr_mira_kiss.6a1f839284c8a1d4.mp3","kr_mira_knock":"./media/kr_mira_knock.9dd5b7aa7d28663d.mp3","kr_mira_meet":"./media/kr_mira_meet.18ace83403bb2678.mp3","kr_mira_name":"./media/kr_mira_name.e86efcf073a8cb55.mp3","kr_mira_platform":"./media/kr_mira_platform.ebf54a49fd091182.mp3","kr_mira_romance":"./media/kr_mira_romance.0eb04319c0b09206.mp3","kr_mira_space":"./media/kr_mira_space.fdf5cd66cf882e96.mp3","kr_mira_terms":"./media/kr_mira_terms.9b3d024ddc50db96.mp3","kr_mira_voice":"./media/kr_mira_voice.441aaac8ca195279.mp3","kr_mira_warm":"./media/kr_mira_warm.c654afd113209379.mp3","kr_mira_water":"./media/kr_mira_water.cb258bd46f2c9174.mp3","kr_niran_answerDoor":"./media/kr_niran_answerDoor.fff96e37d6e73bc0.mp3","kr_niran_arrival":"./media/kr_niran_arrival.26b1bd2308433ecb.mp3","kr_niran_blackout":"./media/kr_niran_blackout.e849399cb5cc9578.mp3","kr_niran_boat":"./media/kr_niran_boat.6dfbf4613e0d8cb8.mp3","kr_niran_confide":"./media/kr_niran_confide.7492f0a1235b67d5.mp3","kr_niran_date":"./media/kr_niran_date.038dee292a0581dd.mp3","kr_niran_distance":"./media/kr_niran_distance.b68764673666403e.mp3","kr_niran_end":"./media/kr_niran_end.0427a742af8a0cd2.mp3","kr_niran_fear":"./media/kr_niran_fear.668bb5ca856ce0da.mp3","kr_niran_friend":"./media/kr_niran_friend.de67b1b5d4101658.mp3","kr_niran_gaze":"./media/kr_niran_gaze.a9bcd42bc774da54.mp3","kr_niran_kiss":"./media/kr_niran_kiss.77d6abffd61d14f8.mp3","kr_niran_meet":"./media/kr_niran_meet.530863b885d433e5.mp3","kr_niran_name":"./media/kr_niran_name.3c6b165ad87e85f9.mp3","kr_niran_platform":"./media/kr_niran_platform.4ada598acde646ee.mp3","kr_niran_romance":"./media/kr_niran_romance.2594bd165b2730c9.mp3","kr_niran_space":"./media/kr_niran_space.fc95f390b592fe62.mp3","kr_niran_terms":"./media/kr_niran_terms.98159e185cb74a45.mp3","kr_niran_truth":"./media/kr_niran_truth.ced99d932daff7b7.mp3","kr_niran_voice":"./media/kr_niran_voice.0e2293595047f7ca.mp3","kr_niran_warm":"./media/kr_niran_warm.227054c48b444a86.mp3","kr_niran_water":"./media/kr_niran_water.ba000ae501e7a687.mp3","m1a":"./media/m1a.367abb025c72cdd6.jpg","m1b":"./media/m1b.8fae52daf75e6daf.jpg","m1c":"./media/m1c.00e4aca0a5926766.jpg","m2a":"./media/m2a.a9071c27229ba8cf.jpg","m2b":"./media/m2b.161d68acf656a9d0.jpg","m2c":"./media/m2c.808ca2a0070bb9be.jpg","m3a":"./media/m3a.860cc66099d218b5.jpg","m3b":"./media/m3b.8ff573156e2a5887.jpg","m3c":"./media/m3c.9c581fa42147bbd6.jpg","mali":"./media/mali.f6327157869685a8.jpg","mali2":"./media/mali2.669edce8159555a8.jpg","mali3":"./media/mali3.811b59070c07a892.jpg","mali4":"./media/mali4.9b97f3c9dc4da02c.jpg","market":"./media/market.2b6351e7cfea533e.jpg","mira":"./media/mira.abef2aa342dc899e.jpg","mira2":"./media/mira2.db32524a0f8df1e5.jpg","mira3":"./media/mira3.0959476f574ef6db.jpg","mira4":"./media/mira4.b399625c8f58fcbd.jpg","niran":"./media/niran.b668366820066e79.jpg","niran2":"./media/niran2.5ec5f128d4ce953d.jpg","niran3":"./media/niran3.c0bbf27f26a195ba.jpg","niran4":"./media/niran4.a0c0443d33ada226.jpg","norebang":"./media/norebang.b17b9a89dd0ecc54.jpg","pier":"./media/pier.487f2261ee4a2d31.jpg","portraits":"./media/portraits.39ccb570717dff0f.jpg","ramen":"./media/ramen.6be476c2bc375cc1.jpg","river":"./media/river.d10c3203e70b15bb.jpg","romance":"./media/romance.49a85cb97a6203a2.mp3","roof":"./media/roof.a5dfa593d1be1722.jpg","skybar":"./media/skybar.e88c0b0980d51d1e.jpg","studio":"./media/studio.74024ac8d436b4ee.jpg","surprise0":"./media/surprise0.4bd27ecd56bc413e.jpg","surprise1":"./media/surprise1.2d838f6239ba76e8.jpg","theme":"./media/theme.c193a05335ed4c4b.mp3","theme_doy":"./media/theme_doy.24ecb81bfa8f9715.mp3","theme_haeun":"./media/theme_haeun.0981f49a3806059a.mp3","theme_jiho":"./media/theme_jiho.9d4beeb24f840435.mp3","theme_mali":"./media/theme_mali.380a99bd6db30c58.mp3","theme_mira":"./media/theme_mira.939e2bd3490de33a.mp3","theme_niran":"./media/theme_niran.7d50e924f7ae7f90.mp3","tower":"./media/tower.867e39db4175bbad.jpg","tracks":"./media/tracks.0e200607e9460b85.jpg","v_bee_arrive":"./media/v_bee_arrive.2521c89d3d5d85a9.mp3","v_bee_boarding":"./media/v_bee_boarding.7065378616113045.mp3","v_bee_call":"./media/v_bee_call.00273c0a0130bf27.mp3","v_bee_intro":"./media/v_bee_intro.2d8314a6d47ba902.mp3","v_bee_knell":"./media/v_bee_knell.0a9b99acaaef73b6.mp3","v_bee_office_ask2":"./media/v_bee_office_ask2.d00b775b274c3dea.mp3","v_bee_office_mail":"./media/v_bee_office_mail.d5b99ff45dcf8b30.mp3","v_bee_office_other":"./media/v_bee_office_other.be14db6238060cd0.mp3","v_bee_office_quiet":"./media/v_bee_office_quiet.18cca7fc48e98540.mp3","v_bee_office_record":"./media/v_bee_office_record.784f5a937c3a182d.mp3","v_bee_reel":"./media/v_bee_reel.3b12403478f24bce.mp3","v_doy_answerDoor":"./media/v_doy_answerDoor.6cb7886794fda365.mp3","v_doy_distance":"./media/v_doy_distance.f803bc93ce79be34.mp3","v_doy_end":"./media/v_doy_end.3b251d7273d60320.mp3","v_doy_knock":"./media/v_doy_knock.4fbf8101e3a95297.mp3","v_doy_last_mail":"./media/v_doy_last_mail.455afce974e18548.mp3","v_doy_last_stay":"./media/v_doy_last_stay.2df5bc9f4dc1961e.mp3","v_doy_last_wind":"./media/v_doy_last_wind.274d63fba8796492.mp3","v_doy_market_bee":"./media/v_doy_market_bee.f44c56fd8ad7d41e.mp3","v_doy_market_later":"./media/v_doy_market_later.e561288a118c97cb.mp3","v_doy_market_mail":"./media/v_doy_market_mail.ec7003ebe613d5af.mp3","v_doy_platform":"./media/v_doy_platform.13c404ce8ce4c521.mp3","v_doy_promise_ask":"./media/v_doy_promise_ask.45473069ba73e5e5.mp3","v_doy_promise_ask2":"./media/v_doy_promise_ask2.a0363a4b3fa7352c.mp3","v_doy_promise_check":"./media/v_doy_promise_check.f2d3038a3ed40a56.mp3","v_doy_promise_desk":"./media/v_doy_promise_desk.289f1dcc6ae2a90a.mp3","v_doy_promise_mail":"./media/v_doy_promise_mail.0f37c533044f8168.mp3","v_doy_promise_other":"./media/v_doy_promise_other.7a74fcfeb66f992c.mp3","v_doy_promise_tea":"./media/v_doy_promise_tea.d60e826c0dd45144.mp3","v_doy_romance":"./media/v_doy_romance.1a8ca916e5875632.mp3","v_doy_terms":"./media/v_doy_terms.b0dca0ae1d3bad93.mp3","v_doy_truth":"./media/v_doy_truth.d01aa8272cb3cf70.mp3","v_haeun_blackout":"./media/v_haeun_blackout.e3f3fcd026441ac3.mp3","v_haeun_boat":"./media/v_haeun_boat.fd836af17f0378ab.mp3","v_haeun_distance":"./media/v_haeun_distance.aabec09a142db950.mp3","v_haeun_end":"./media/v_haeun_end.6fdd57828a03a462.mp3","v_haeun_fear":"./media/v_haeun_fear.47e7f6a2325437a9.mp3","v_haeun_friend":"./media/v_haeun_friend.d889861c3265984f.mp3","v_haeun_knock":"./media/v_haeun_knock.23940776c2c35d20.mp3","v_haeun_meet":"./media/v_haeun_meet.1164c16c148e9bae.mp3","v_haeun_name":"./media/v_haeun_name.11e1d5a2be9e52bb.mp3","v_haeun_romance":"./media/v_haeun_romance.b4b9dbd81ab9d96d.mp3","v_haeun_voice":"./media/v_haeun_voice.b6a27cbbd1867093.mp3","v_haeun_water":"./media/v_haeun_water.8f2f8140adb542a5.mp3","v_jiho_answerDoor":"./media/v_jiho_answerDoor.5a8e36cd84ad94d0.mp3","v_jiho_confide":"./media/v_jiho_confide.39528a6f54437170.mp3","v_jiho_last_ask2":"./media/v_jiho_last_ask2.917a046fbecbda8c.mp3","v_jiho_last_mail":"./media/v_jiho_last_mail.87ba544c360df8a5.mp3","v_jiho_last_wind":"./media/v_jiho_last_wind.54da420b08c3e00d.mp3","v_jiho_market_ask2":"./media/v_jiho_market_ask2.8dea00cb9a51293b.mp3","v_jiho_market_bee":"./media/v_jiho_market_bee.eb91d343e26dd714.mp3","v_jiho_market_cook":"./media/v_jiho_market_cook.6394a6877574d4fc.mp3","v_jiho_market_later":"./media/v_jiho_market_later.f397398cb5975d42.mp3","v_jiho_market_mail":"./media/v_jiho_market_mail.63fccfd3c8f6077a.mp3","v_jiho_market_other":"./media/v_jiho_market_other.52cf5ffd718bcba1.mp3","v_jiho_platform":"./media/v_jiho_platform.34d0d48959529721.mp3","v_jiho_promise_ask":"./media/v_jiho_promise_ask.e10407503e6c7460.mp3","v_jiho_promise_ask2":"./media/v_jiho_promise_ask2.ffae7763d1e45717.mp3","v_jiho_promise_check":"./media/v_jiho_promise_check.dc50d8c61759ce79.mp3","v_jiho_promise_desk":"./media/v_jiho_promise_desk.0163fe7cbc491832.mp3","v_jiho_promise_mail":"./media/v_jiho_promise_mail.a205caef5d0b7f70.mp3","v_jiho_promise_other":"./media/v_jiho_promise_other.89d2a97ce68ac3c3.mp3","v_jiho_promise_tea":"./media/v_jiho_promise_tea.09d2392e57850a1f.mp3","v_jiho_terms":"./media/v_jiho_terms.ef998a4d2f2f6887.mp3","v_jiho_truth":"./media/v_jiho_truth.7305c41f1994150e.mp3","v_jiho_water":"./media/v_jiho_water.287553f3d22b05a2.mp3","v_mali_last_all":"./media/v_mali_last_all.ea02a7e8158bd89e.mp3","v_mali_last_ask2":"./media/v_mali_last_ask2.36acc5b5aff46a61.mp3","v_mali_last_mail":"./media/v_mali_last_mail.9a29a4446905625a.mp3","v_mali_last_other":"./media/v_mali_last_other.ec5fb7b1f7388ecf.mp3","v_mali_last_space":"./media/v_mali_last_space.a4288e475983a0fe.mp3","v_mali_last_stay":"./media/v_mali_last_stay.e0fef09f1500eb3c.mp3","v_mali_last_talk":"./media/v_mali_last_talk.2fac31dc3ee05e15.mp3","v_mali_last_wind":"./media/v_mali_last_wind.15b72b4346441902.mp3","v_mali_market_ask2":"./media/v_mali_market_ask2.f949719dcbfd49fa.mp3","v_mali_market_bee":"./media/v_mali_market_bee.118e00d9e23f5835.mp3","v_mali_market_cook":"./media/v_mali_market_cook.545b9baa64f4b232.mp3","v_mali_market_later":"./media/v_mali_market_later.65bf046aa9bdf8b0.mp3","v_mali_market_mail":"./media/v_mali_market_mail.7c9cc97146c5afbf.mp3","v_mali_market_other":"./media/v_mali_market_other.0b9af25ab863c67e.mp3","v_niran_answerDoor":"./media/v_niran_answerDoor.219b9551bfa789db.mp3","v_niran_blackout":"./media/v_niran_blackout.206a5ef809879355.mp3","v_niran_boat":"./media/v_niran_boat.d5aec68438a3f081.mp3","v_niran_confide":"./media/v_niran_confide.f2984f3e8bbc9261.mp3","v_niran_distance":"./media/v_niran_distance.0e3f13585892a7be.mp3","v_niran_end":"./media/v_niran_end.9b9958b323fdf6ae.mp3","v_niran_fear":"./media/v_niran_fear.e50e02fe36a98fac.mp3","v_niran_friend":"./media/v_niran_friend.fdf537754e50a289.mp3","v_niran_knock":"./media/v_niran_knock.ef7b25f4058ad20b.mp3","v_niran_last_all":"./media/v_niran_last_all.87be625ac8fee2c6.mp3","v_niran_last_ask2":"./media/v_niran_last_ask2.d6e74a4fee8d3b7c.mp3","v_niran_last_mail":"./media/v_niran_last_mail.a8a69fe097db4a5c.mp3","v_niran_last_other":"./media/v_niran_last_other.5329ed3fd4221d15.mp3","v_niran_last_space":"./media/v_niran_last_space.1bdd259aaac43b19.mp3","v_niran_last_stay":"./media/v_niran_last_stay.2da5fe1e8c5d8df4.mp3","v_niran_last_talk":"./media/v_niran_last_talk.1c5fa67506835c60.mp3","v_niran_last_wind":"./media/v_niran_last_wind.57c7f217a0f306a3.mp3","v_niran_market_ask2":"./media/v_niran_market_ask2.d871d7695be8fdbb.mp3","v_niran_market_bee":"./media/v_niran_market_bee.4d550ebbcccbddc3.mp3","v_niran_market_cook":"./media/v_niran_market_cook.b550f6479da71aa0.mp3","v_niran_market_later":"./media/v_niran_market_later.081f501f7524c5d3.mp3","v_niran_market_mail":"./media/v_niran_market_mail.433449886c714d35.mp3","v_niran_market_other":"./media/v_niran_market_other.f8e3a4e3be5d41c2.mp3","v_niran_meet":"./media/v_niran_meet.cb391391949c6499.mp3","v_niran_name":"./media/v_niran_name.b6a45e460ce47d29.mp3","v_niran_platform":"./media/v_niran_platform.c05eb90245bd717f.mp3","v_niran_promise_ask":"./media/v_niran_promise_ask.b5b032f5e177e062.mp3","v_niran_promise_ask2":"./media/v_niran_promise_ask2.827df3357fcb89df.mp3","v_niran_promise_check":"./media/v_niran_promise_check.ebfe1a1c94427cdf.mp3","v_niran_promise_desk":"./media/v_niran_promise_desk.b109a0099bfcf7a0.mp3","v_niran_promise_mail":"./media/v_niran_promise_mail.591f6fbde8d2e7f4.mp3","v_niran_promise_other":"./media/v_niran_promise_other.bde58f7edf4f473d.mp3","v_niran_promise_tea":"./media/v_niran_promise_tea.1a8f56dc40a55277.mp3","v_niran_romance":"./media/v_niran_romance.147000ad69dea9e3.mp3","v_niran_terms":"./media/v_niran_terms.4a7ca2e99be12e52.mp3","v_niran_truth":"./media/v_niran_truth.77f2f4c90e961d9b.mp3","v_niran_voice":"./media/v_niran_voice.51d98e52ab7ceda7.mp3","v_niran_water":"./media/v_niran_water.a2469ba65b439f86.mp3"};
function src(id){if(!refs[id]){
 if(!raw[id])throw Error('Missing image '+id);
 const data=atob(raw[id]),buf=new Uint8Array(data.length);
 for(let i=0;i<buf.length;i++)buf[i]=data.charCodeAt(i);
 refs[id]=URL.createObjectURL(new Blob([buf],{type:(id==='theme'||id==='romance'||id==='drama'||id.startsWith('v_')||id.startsWith('theme_')||id.startsWith('kr_')||id.startsWith('fx_'))?'audio/mpeg':'image/jpeg'}));delete raw[id]
}return refs[id]}
const img=(id,alt='',cls='')=>'<img draggable="false" alt="'+esc(alt)+'" class="'+cls+'" src="'+src(id)+'">';
const B=(key,text,cl='',attrs='')=>'<button type="button" class="'+cl+'" data-a="'+key+'" '+attrs+'>'+text+'</button>';
const I=(k,label,ic,cls='',size=21)=>B(k,icon(ic,size),'round '+cls,'aria-label="'+esc(label)+'" title="'+esc(label)+'"');
const pad=n=>String(n).padStart(2,'0');
const star=()=>icon('star',15);
const cont=(key,str,other='')=>B(key,str+icon('arrow',23),'primary '+other);
const abbr=()=>'<span class="game-logo">'+icon('clap',36)+'</span>';
function letterButton(e){
 const name=cast[e.letter.from].first;
 return B('letter:'+e.id,'<span class="envelope" aria-hidden="true">'+icon('heart',15)+'</span><span><small>After the credits</small>Read '+name+'’s letter</span>'+icon('go',18),'letterLink');
}
const navMusic=()=>I('music',playing?'Mute game sound':'Enable game sound',playing?'music':'mute',playing?'on':'');
function nav(inGame=false){
 const current=inGame?run.s:null,ep=current?scene(current).ep:0;
 return '<header>'+B('home',abbr(),'mark','aria-label="Between Takes home"')+
 (current?'<div class="episodeLabel"><b>Episode '+pad(ep)+'</b><span>'+episodes[ep-1][0]+'</span></div>':
 '<nav>'+B('home','Home',view==='home'?'here':'')+B('cast','Cast')+B('episodes','Episodes')+B('journal','Journal')+'</nav>')+
 '<div class="tools">'+(inGame?phoneButton(current)+I('journal','Journal and saves','book'):'')+navMusic()+I('settings','Settings','settings')+
 (current?B('closet',img(wardrobe(current.p)),'closet','aria-label="Your wardrobe" title="Your wardrobe"'):'')+'</div></header>'
}
const coverLayer=(bg,cls='')=>'<div class="scenery '+bg+' '+cls+'" style="background-image:url('+src(bg)+')"></div>';
function decor(){return '<div class="petals" aria-hidden="true">'+Array.from({length:14},(_,i)=>'<i style="left:'+((i*41+4)%104)+'%;--duration:'+(14+i%9*1.7)+'s;animation-delay:-'+(3+i*5.7)+'s;--drift:'+(-60+((i*91)%155))+'px;--size:'+(5+i%4*3)+'px"></i>').join('')+'</div>'}
function home(){
 const next=canContinue(run?.s),active=run&&(next||run.s.node!=='end'),ep=active?scene(run.s).ep:0;
 return '<div class="page home">'+coverLayer('cover')+decor()+nav()+
 '<section class="launch"><div class="masthead"><div class="kicker"><i></i>Seoul '+star()+' Bangkok '+star()+' Busan<i></i></div>'+
 '<h1 aria-label="Between Takes"><span>Between</span><em>Takes</em><b class="shine">'+icon('star',36)+star()+'</b></h1></div>'+
 '<p class="pitch">A secret confession. Six hearts on the line.<br>Who will you fall for when the cameras stop?</p>'+
 '<div class="startLine">'+cont(next?'sequel':active?'resume':'start',next?'Play episode 9':active?'Continue story':'Start story')+
 B('busan','Start in Busan'+icon('go',16),'secondary busanStart')+'</div>'+
 hy37.launch()+goodbye.launch()+falling.launches()+
 '<div class="profileStrip">'+B('lib:open',icon('cast',16)+'<span>'+esc(profileName())+'</span>','quiet')+(active?B('start','New story','quiet'):B('cast','<span class="stack">'+['jiho','mira','niran'].map(id=>img(id)).join('')+'</span>Meet the cast','quiet'))+'</div>'+
 (active?'<div class="resumeLine">'+img(wardrobe(run.s.p))+' <b>'+esc(run.s.p.name)+'</b> · Episode '+pad(ep)+' · '+esc(scene(run.s).title)+'</div>':'')+
 '</section><footer><span>Game by <b>Konlavach Mengsuwan</b></span>'+B('about',icon('film',17)+' 3.7 · Are You Home Yet?','aboutButton')+'</footer></div>'
}
function heading(title,pre){
 return '<div class="mini">'+pre+'</div><h2>'+esc(title)+'</h2>'
}
function field(name,str,cl=''){
 return '<div class="field '+cl+'"><div class="label">'+name+'</div>'+str+'</div>'
}
const seg=(key,v,opts)=>'<div class="seg">'+Object.entries(opts).map(([id,label])=>B('set:'+key+':'+id,label,v===id?'sel':'','aria-pressed="'+(v===id)+'"')).join('')+'</div>';
function faceOpts(p){
 return field('Look','<div class="looks">'+looks[p.gender].map((label,i)=>B('set:face:'+(i+1),img(p.gender+(i+1)+p.outfit,label)+(p.face===i+1?'<b>'+icon('yes',15)+'</b>':''),p.face===i+1?'sel':'','title="'+label+'" aria-pressed="'+(p.face===i+1)+'"')).join('')+'</div>')+
 field('Wardrobe','<div class="wear">'+['a','b','c'].map(key=>B('set:outfit:'+key,'<i class="swatch '+p.gender+key+'"></i>'+clothes[key][p.gender==='m'?1:0],p.outfit===key?'sel':'','aria-pressed="'+(p.outfit===key)+'"')).join('')+'</div>')
}
function creator(){
 const p=draft,step2=view==='career';
 return '<div class="page creation">'+coverLayer('roof')+nav()+'<section class="creator">'+
 '<div class="portrait lead">'+img(wardrobe(p),'Your character')+'<div class="portraitText"><span class="mini">Your character · 27</span><h2 id="myname">'+esc(p.name||'Jae')+'</h2>'+(step2?'<p>'+jobs[p.job].name+'</p>':'')+'</div></div>'+
 '<div class="createForm"><div class="step">'+B(step2?'look':'home',icon('back',19)+' Back','quiet')+'<span>0'+(step2?'2':'1')+' / '+(startingBusan?'03':'02')+'</span></div>'+
 '<h2>'+(step2?'Your life on set':'Create your character')+'</h2>'+
 (step2?field('Choose your job','<div class="jobs">'+Object.entries(jobs).map(([k,j])=>B('set:job:'+k,icon(j.icon,22)+'<span><b>'+j.name+'</b><small>'+j.desc+'</small></span>'+(k===p.job?icon('yes'):''),k===p.job?'sel':'','aria-pressed="'+(k===p.job)+'"')).join('')+'</div>')+field('Who would you like to date?',seg('pref',p.pref,{all:'Everyone',m:'Men',f:'Women'}))+'<p class="muted hint">Your job changes how you solve the mystery. You can also choose friendship or a solo ending.</p>':
 '<div class="personal"><label>Your name<input id="name" autocomplete="off" maxlength="18" placeholder="Jae" value="'+esc(p.name)+'"></label>'+field('Play as',seg('gender',p.gender,{f:'Woman',m:'Man'}))+'</div>'+faceOpts(p))+
 cont(step2?(startingBusan?'recap':'begin'):'career',step2?(startingBusan?'Your past in Seoul':'Begin episode 1'):'Choose your story','fill')+
 '</div></section></div>'
}
const prose=s=>s.split('|').filter(Boolean).map(t=>'<p class="'+(t.startsWith('“')?'quote':'')+'">'+esc(t)+'</p>').join('');
const heartLabel=(s,id)=>s.who===id&&(s.f.wrap?boundary(s.f):s.f.intimacy==='friends')?'Close friends':s.who===id&&conflictOpen(s)?'Needs space':s.r[id].h>=5&&s.r[id].t>=4?'Deep connection':s.r[id].h>=4?'Sparks flying':s.r[id].t>=4?'Trusted confidant':s.r[id].h>0?'Curious':'On set';
function connection(s,id){
 const {h,t}=s.r[id];return '<span class="connection"><b>'+icon('heart',17)+' '+h+' <span>Chemistry</span></b><b>'+star()+' '+t+' <span>Trust</span></b></span>'
}
function datePortrait(id,ep){return ep>=9?id+'3':ep>=5&&ep<=7?id+'2':id}
function picture(s,id,cls=''){
 const you=id==='me',a=you?s.p:cast[id],name=you?a.name:a.first;
 return '<button class="portrait role '+cls+'" data-a="'+(you?'closet':'person:'+id)+'" aria-label="'+esc(you?'Edit your look':'View '+name)+'">'+img(you?wardrobe(a):datePortrait(id,scene(s).ep),name)+'<div class="portraitText">'+
 '<span class="mini">'+(you?'You · '+jobs[a.job].short:a.job)+'</span><h2>'+esc(name)+'</h2>'+
 (you?'<span class="change">'+icon('hanger',18)+' Wardrobe</span>':connection(s,id))+
 '</div></button>'
}
function actions(d,s){
 const prior=db.read[readKey(s,d)]||0;
 const visited=i=>(prior&(1<<i))?'<span class="tried" title="Previously chosen" aria-label="Previously chosen">'+icon('yes',16)+'</span>':icon('go',16);
 if(d.picker)return '<div class="pickers">'+d.options.map((c,i)=>B('choice:'+i,img(datePortrait(c.person,d.ep))+'<span><b>'+c.label+'</b><small>'+cast[c.person].job+'</small></span>'+visited(i),'personPick')).join('')+'</div>';
 return '<div class="responses">'+d.options.map((c,i)=>B('choice:'+i,(s.node==='flowers'?gifting.art(gifting.market[i]):'<span class="idx">'+(c.icon?icon(c.icon,17):pad(i+1))+'</span>')+'<span>'+esc(c.label)+'</span>'+visited(i),'reply '+c.icon,'aria-keyshortcuts="'+(i+1)+'"')).join('')+'</div>'
}
function game(){
 const {s,trail}=run,d=scene(s),end=s.node==='end';
 const tools='<div class="subtools">'+(trail.length?B('undo',icon('undo',16)+' Undo','quiet'):'')+B('map','Map','quiet')+B('journal:saves',icon('save',16)+' Saves','quiet')+'</div>';
 const meta=B('travel:'+d.bg,icon('pin',17)+locations[d.bg]+icon('go',13),'location','title="View location artwork"');
 const head='<div class="storyhead">'+performanceBar(s,d)+tools+'</div>';
 const progress=B('episodes',episodes.map((e,i)=>'<i class="'+(i<d.ep&&(!s.f.direct||i>=8)?'lit':'')+'"></i>').join(''),'progress','aria-label="Browse episodes"');
 const badges='<div class="stats">'+B('journal:clues',icon('search',15)+s.evidence.length+'/'+(d.ep>8?12:8)+' clues','stat')+B('journal:cast',icon('clap',17)+'Career '+s.career,'stat')+(s.gain&&!end?'<span class="gain">'+esc(s.gain)+'</span>':'')+'</div>';
 const msg=s.last?'<div class="echo">'+star()+'<div>'+esc(s.last)+'</div></div>':'';
 let tips='';
 if(s.ending?.part===2&&s.ending.letter)tips=letterButton(s.ending);
 if(s.node==='call')tips='<small class="note">Three clues unlock the press route. Four trust can rally the crew. Three career points give you bargaining power.</small>';
 if(s.node==='curtain'&&s.f.intimacy!=='friends'&&!readyAtPremiere(s))tips='<small class="note">Deep affection and keeping your word matter as much as attraction. You can still take it slowly.</small>';
 const count='Endings · '+Object.keys(db.ends).length+' / '+endingCount;
 const fin=end?goodbye.link(s)+'<div class="endBtns">'+(canContinue(s)?cont('sequel','Play episode 9')+B('journal:endings',count,'secondary'):cont('journal:endings',count)+B('start','New story','secondary'))+B('home','Home','quiet')+'</div>':'';
 if(s.node==='swap')tips='<small class="note">Two festival clues, or one plus three from the first film, give you grounds to appeal. Bee can also help if you protected each other.</small>';
 if(s.node==='depart'&&!boundary(s.f)){
  if(!rebuilt(s)&&!conflictOpen(s))tips='<small class="note">Big plans take trust, compatible goals and promises kept. You can still try a slower start.</small>';
 }
 if(canContinue(s))tips='<div class="nextSeason">'+img('beach')+'<div><div class="mini">Part II · One year later</div><b>Seven Minutes</b><p>A reunion in Busan. A film you never entered. Your story continues with every choice intact.</p></div></div>';
 return '<div class="page playing '+(d.picker?'picking':'')+(end?' finished':'')+'">'+nav(true)+progress+liveStage(s,d)+
 '<section class="playArea liveText"><article>'+head+'<div class="pageSplit"><div class="sceneRead">'+(end?(s.ending.part===2?'<div class="echo">'+star()+'<div>'+esc(s.ending.closing)+'</div></div>':'')+'<div class="mini finale">'+star()+(canContinue(s)?' Part I':' Part II')+' ending · '+(s.ending.person?cast[s.ending.person].first:jobs[s.p.job].short)+'</div>':msg)+'<h2>'+esc(d.title)+'</h2>'+
 (usReunion(s)?B('us:station',icon('play',17)+' Play the station reunion','usNow'):'')+falling.slot(s,d)+narrative(d,s)+surprises.slot(s,d)+'<div class="gfSlot">'+gifting.storyButton(s,d)+'</div>'+stillLink(s)+tips+'</div><div class="chooseBeat">'+(end?fin:actions(d,s))+badges+(replayable().length?B('skip',icon('play',15)+' Skip read scenes','skipBtn quiet'):'')+'</div></div></article></section></div>'
}


function narrative(d,s){
 if(d.thread){
  const [lead,...lines]=d.body.split('|');
  return '<div class="prose">'+prose(lead)+'</div><div class="textThread"><span class="sender">'+icon('film',16)+esc(d.thread.sender)+'<small>'+d.thread.time+'</small></span>'+lines.map(l=>'<p>'+esc(l)+'</p>').join('')+'</div>'
 }
 if(s.node!=='reel'&&s.node!=='boarding')return '<div class="prose">'+prose(d.body)+'</div>';
 const [n,...lines]=d.body.split('|'),boat=s.node==='boarding',t=boat?'Unknown number':'Bee · Production';
 return '<div class="prose">'+prose(n)+'</div><div class="textThread"><span class="sender">'+icon(boat?'lock':'film',16)+t+'<small>'+(boat?'23.47':'18.31')+'</small></span>'+lines.map(l=>'<p>'+esc(l)+'</p>').join('')+'</div>'
}


// Four independent profiles. Active run and slots retain the pre-3.0 shape.
// Only the local store uses compact trails. Portable files contain full snapshots.
const libCount=4, libSlots=6, libFileType='between-takes-profile';
let libPending=null, libLast=null, libConflict=false, libUnreadable=false;
const libObject=q=>!!q&&typeof q==='object'&&!Array.isArray(q);
const libHas=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const libValidIndex=i=>Number.isInteger(i)&&i>=0&&i<libCount;
const libArray=(n,a)=>Array.from({length:n},(_,i)=>a?.[i]??null);
const libSnapshot=(q={})=>({
 run:q.run||null,slots:libArray(libSlots,q.slots),ends:q.ends||{},places:q.places||{},
 read:q.read||{},moments:q.moments||{},reels:q.reels||[],days37:q.days37||[]
});
const profileName=()=>db.libraryNames[db.libraryIndex];
function libraryWarning(){
 if(libUnreadable)return 'The existing save could not be read. It has been left in place. Export your new progress before closing the game.';
 if(libConflict)return 'Another tab changed these saves. Export this profile, then reload before continuing.';
 return 'Browser storage is full or unavailable. Export this profile before closing the game.';
}

// State snapshots share most flags and dialogue history. Store only changed fields
// between adjacent choices and reuse shared prefixes across autosave and slots.
function libDiff(old,next){
 if(old===next)return;
 if(Array.isArray(next)&&JSON.stringify(old)===JSON.stringify(next))return;
 if(!libObject(old)||!libObject(next))return next;
 const patch={};
 const gone=Object.keys(old).filter(k=>!libHas(next,k));
 if(gone.length)patch.$remove=gone;
 for(const k of Object.keys(next)){
  const delta=libDiff(old[k],next[k]);
  if(delta!==undefined)patch[k]=delta;
 }
 return Object.keys(patch).length?patch:undefined;
}
function libApply(old,patch){
 if(!libObject(old)||!libObject(patch))return patch;
 const next={...old};
 for(const k of patch.$remove||[])delete next[k];
 for(const k of Object.keys(patch))if(k!=='$remove')next[k]=libApply(old[k],patch[k]);
 return next;
}
function libPack(data){
 const table=[],ids=new Map();
 function save(game){
  if(!game)return null;
  let previous,from=-1;
  const trail=game.trail.map(({s,...row})=>{
   const delta=libDiff(previous,s)||{};
   const token=JSON.stringify([from,delta,row]);
   if(!ids.has(token)){ids.set(token,table.length);table.push([delta,row])}
   previous=s;from=ids.get(token);return from;
  });
  return {...game,trail}
 }
 return {...data,run:save(data.run),slots:data.slots.map(save),table};
}
function libExpand({table,...data}){
 function load(game){
  if(!game)return null;
  let previous;
  const trail=game.trail.map(i=>{
   const [patch,row]=table[i];
   previous=libApply(previous,patch);return {...row,s:previous};
  });
  return {...game,trail};
 }
 return {...data,run:load(data.run),slots:data.slots.map(load)};
}
function libraryInit(){
 try{libLast=localStorage.getItem(key)}catch{storage=false}
 libUnreadable=!storage&&libLast!==null;
 if(db.libraryPacked){
  Object.assign(db,libExpand(db.libraryPacked));delete db.libraryPacked;
 }
 Object.assign(db,libSnapshot(db));
 db.libraryIndex=libValidIndex(db.libraryIndex)?db.libraryIndex:0;
 db.libraryNames=libArray(libCount,db.libraryNames);
 db.libraryNames[db.libraryIndex] ||= db.run?.s.p.name||'Profile 1';
 db.library=libArray(libCount,db.library);
 run=db.run;
}
function libWrite(next){
 if(libUnreadable)throw new Error('Unreadable browser save');
 // A stale tab must never overwrite a newer playthrough or imported file.
 libConflict=localStorage.getItem(key)!==libLast;
 if(libConflict)throw new Error('Profile changed in another tab');
 let raw=JSON.stringify(next);
 try{localStorage.setItem(key,raw)}
 catch(error){
  if(error.name!=='QuotaExceededError')throw error;
  const lean={...next},story=libSnapshot(next);
  for(const field in story)delete lean[field];
  lean.libraryPacked=libPack(story);
  raw=JSON.stringify(lean);
  localStorage.setItem(key,raw);
 }
 libLast=raw;
}
function librarySave(){libWrite(db)}
function libInstall(i,name,story){
 if(!libValidIndex(i))return;
 const library=db.library.slice(),libraryNames=db.libraryNames.slice();
 if(i!==db.libraryIndex)library[db.libraryIndex]=libPack(libSnapshot({...db,run}));
 libraryNames[i]=name;library[i]=null;
 const next={...db,...story,library,libraryNames,libraryIndex:i};
 // Change the visible profile only after its complete local write succeeds.
 try{libWrite(next);storage=true}
 catch{
  if(libConflict||storage||libLast!==null){
   libNotice('Profile unchanged',libraryWarning());return
  }
  // With storage disabled entirely, profiles still work in memory.
 }
 db=next;run=next.run;draft=null;libPending=null;go('home');
 toast(storage?'Playing as '+name:'Temporary profile. Export before closing.');
}

// The export boundary accepts only a portable profile. Never load a packed
// browser database, executable content, DOM attributes or additional profiles.
function libValidate(file){
 function check(ok){if(!ok)throw new Error('Invalid Between Takes save')}
 const text=(s,max=2048)=>typeof s==='string'&&s.length<=max;
 const stat=v=>Number.isFinite(v)&&Math.abs(v)<10000;
 const hero=id=>playIds.includes(id);
 const plain=(o,fields)=>libObject(o)&&Object.keys(o).every(k=>fields.includes(k));
 function flatMap(o,limit){
  check(libObject(o)&&Object.keys(o).length<=limit);
  for(const [k,v] of Object.entries(o)){
   check(/^[A-Za-z0-9_.:-]{1,180}$/.test(k)&&!(k in Object.prototype));
   check(v===null||typeof v==='boolean'||text(v)||Number.isFinite(v));
  }
 }
 function ending(e,album){
  check(plain(e,['kind','id','name','person','closing','side','jobText','arcAfter','body','part','letter',...(album?['picture','subtitle']:[])]));
  check(text(e.kind,32)&&text(e.id,64)&&[undefined,1,2].includes(e.part));
  const solo=e.kind==='solo'||e.kind==='solo2';
  check(e.part===2?futureKinds.includes(e.kind)||e.kind==='solo2':libHas(recordTypes,e.kind));
  check(solo?e.person===null:hero(e.person));
  check((solo?Object.keys(jobs):[e.person]).some(suffix=>e.id===e.kind+'-'+suffix));
  check(text(e.name,200)&&text(e.body,4096));
  for(const k of ['closing','side','jobText','arcAfter','subtitle'])if(e[k]!=null)check(text(e[k]));
  if(album){
   check(text(e.subtitle,200)&&text(e.picture,24));
   check(solo?/^[mf][123][abc]$/.test(e.picture):[e.person,e.person+'2',e.person+'3'].includes(e.picture));
  }
  if(e.letter!=null){
   check(plain(e.letter,['from','to','lines'])&&hero(e.letter.from)&&text(e.letter.to,60)&&Array.isArray(e.letter.lines));
   check(e.letter.lines.length<=15&&e.letter.lines.every(l=>text(l)));
  }
 }
 function state(s){
  check(plain(s,['p','node','who','first','r','career','evidence','f','last','gain','ending']));
  check(plain(s.p,['name','gender','face','outfit','job','pref'])&&text(s.node,80)&&/^[a-zA-Z0-9_]+$/.test(s.node));
  const p=s.p,f=s.f;
  check(text(p.name,18)&&p.name.trim()&&!p.name.includes('|'));
  check(['f','m'].includes(p.gender)&&['all','f','m'].includes(p.pref));
  check([1,2,3].includes(p.face)&&['a','b','c'].includes(p.outfit)&&Object.keys(jobs).includes(p.job));
  check(stat(s.career)&&s.career>=0&&text(s.last)&&text(s.gain));
  const empty=['launch','approach'].includes(s.node);
  for(const who of [s.who,s.first])check(empty?who===null:eligible(p).includes(who));
  check(plain(s.r,playIds));
  for(const id of playIds){
   const r=s.r[id];check(plain(r,['h','t','a','k','v','j','b'])&&stat(r.h)&&stat(r.t)&&Object.values(r).every(stat));
  }
  flatMap(f,512);
  for(const key of Object.keys(f)){
   if(key.startsWith('hy37_'))check(bonds37.flag(key,f[key]));
   if(key.startsWith('gb36_'))check(goodbye.validFlag(s,key,f[key]));
   if(key.startsWith('gift_'))check(gifting.decode(key,f[key]));
   if(key.startsWith('ft_'))check(ftStory.decode(key.slice(3),f[key]));
   if(key.startsWith('surprise_'))check(surprises.decode(key,f[key]));
  }
  for(const k of ['previous','leftAtPier','partner','dance','seat','kiss','promise','friends','memento','supper','balcony','homeTalk',
   'other','rival','mobMarketWho','mobBalcony','mobShore','mobStorm','mobBeach']){
   if(f[k]!=null)check(hero(f[k]));
  }
  if(f.choiceAtPier!=null)check(f.choiceAtPier==='all'||hero(f.choiceAtPier));
  if(f.date!=null)check(['work','song','books'].includes(f.date));
  if(f.wrap!=null){
   check(Object.keys(recordTypes).includes(f.wrap)&&hero(f.partner));
   if(!['arrival','titleCard'].includes(s.node))check(libHas(stills,f.shot)&&libHas(wishes,f.wish));
  }
  if(f.shot!=null)check(Object.keys(stills).includes(f.shot));
  if(f.wish!=null)check(Object.keys(wishes).includes(f.wish));
  check(Array.isArray(s.evidence)&&s.evidence.length<=Object.keys(clues).length);
  for(const c of s.evidence)check(plain(c,['id','body'])&&text(c.id,30)&&libHas(clues,c.id)&&text(c.body));
  if(s.node==='end')ending(s.ending,false);
  else check(s.ending==null);
  const d=scene(s);
  check(!!d&&episodes[d.ep-1]&&libHas(postcards,d.bg)&&text(d.title)&&text(d.body,9000));
  check(!d.actor||d.actor==='me'||hero(d.actor));
  check(d.options.length||s.node==='end');
 }
 function game(z){
  if(z===null)return;
  check(plain(z,['s','trail'])&&Array.isArray(z.trail)&&z.trail.length<=500);
  state(z.s);
  for(const row of z.trail){
   check(plain(row,['s','label','phone'])&&text(row.label)&&(!libHas(row,'phone')||typeof row.phone==='boolean'));
   state(row.s)
  }
 }
 check(plain(file,['format','version','name','profile'])&&file.format===libFileType&&file.version===3&&text(file.name,24)&&file.name.trim());
 const q=file.profile;
 check(plain(q,Object.keys(libSnapshot()))&&Array.isArray(q.slots)&&q.slots.length===libSlots);
 if(libHas(q,'days37'))check(Array.isArray(q.days37)&&q.days37.length<=600&&q.days37.every(x=>bonds37.valid(x)));
 if(libHas(q,'reels'))check(Array.isArray(q.reels)&&q.reels.length<=300&&q.reels.every(x=>goodbye.valid(x)));
 game(q.run);q.slots.forEach(game);
 check(libObject(q.ends)&&Object.keys(q.ends).length<=endingCount);
 for(const [id,e] of Object.entries(q.ends)){check(id===e.id);ending(e,true)}
 check(libObject(q.places)&&Object.entries(q.places).every(([k,v])=>libHas(postcards,k)&&v===true));
 flatMap(q.read,4000);
 check(Object.values(q.read).every(v=>Number.isSafeInteger(v)&&v>0&&v<65536));
 check(plain(q.moments,playIds)&&Object.values(q.moments).every(v=>typeof v==='boolean'));
 return {name:file.name.trim(),profile:libSnapshot(q)};
}
function libParse(input){
 if(input.length>8000000)throw new Error('Save too large');
 const data=JSON.parse(input,(k,v)=>{
  if(k in Object.prototype||k==='prototype'||k.startsWith('$'))throw new Error('Invalid field');
  return v
 });
 return libValidate(data);
}
function libPortable(){
 return JSON.stringify({format:libFileType,version:3,name:profileName(),profile:libSnapshot({...db,run})})
}
function libDownload(){
 const file=new Blob([libPortable()],{type:'application/json'});
 const link=document.createElement('a');
 link.href=URL.createObjectURL(file);
 link.download='Between-Takes-'+profileName().replace(/[^\p{L}\p{N}_-]+/gu,'-')+'.json';
 panel.appendChild(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}
function libNotice(title,detail){
 panelUI('library',title,'<p class="explain">'+esc(detail)+'</p>'+B('lib:open','Back to profiles','secondary fill'),'narrow');
}
function libImport(){
 const pick=document.createElement('input');
 pick.type='file';pick.accept='.json,application/json';pick.hidden=true;
 panel.appendChild(pick);
 pick.addEventListener('change',async()=>{
  const file=pick.files?.[0];if(!file)return;
  try{
   if(file.size>16000000)throw new Error('File too large');
   const pending=libParse(await file.text());
   if(!pick.isConnected||!panel.open)return;
   libPending=pending;libPreview();
  }catch{
   if(pick.isConnected&&panel.open)libNotice('Couldn’t open this save','Select a JSON file exported from Between Takes 3.0, 3.1, 3.2, 3.3, 3.4, 3.5 or 3.6. No profile has been changed.');
  }
 },{once:true});
 pick.click()
}
function libSummary(q,placeholder='No story started'){
 const p=q?.run?.s.p;
 const player=p?esc(p.name)+' · Episode '+pad(scene(q.run.s).ep):placeholder;
 const used=q?.slots.filter(Boolean).length||0;
 return '<small>'+player+'</small><small>'+used+' / '+libSlots+' slots · '+Object.keys(q?.ends||{}).length+' endings</small>';
}
function libRow(i,importing=false){
 const active=db.libraryIndex===i;
 const q=active?libSnapshot({...db,run}):db.library[i];
 const p=q?.run?.s.p;
 const name=db.libraryNames[i]||'Profile '+(i+1);
 const label=importing?'lib:target:'+i:active?'journal:saves':q?'lib:switch:'+i:'lib:new:'+i;
 const action=importing?(q?'Replace':'Use slot'):active?'Active':q?'Switch':'Create';
 const art=p?img(wardrobe(p)):'<i>'+icon(q?'cast':'star',21)+'</i>';
 return B(label,art+'<span><b>'+esc(name)+'</b>'+(q?libSummary(q):'<small>Empty profile</small>')+'</span><strong>'+action+'</strong>','libRow'+(active?' current':''));
}
function libPreview(){
 const pending=libPending;if(!pending)return;
 const room=db.library.findIndex((entry,i)=>i!==db.libraryIndex&&!entry);
 const current=libSnapshot({...db,run});
 const empty=!current.run&&!current.slots.some(Boolean)&&!Object.keys(current.ends).length&&!Object.keys(current.places).length&&!Object.keys(current.read).length&&!Object.keys(current.moments).length;
 const target=room>=0?room:empty?db.libraryIndex:-1;
 if(target>=0)return libConfirm(target,false);
 panelUI('library','Import a profile','<p class="muted">All four profiles are in use. Choose one to replace with '+esc(pending.name)+'. You’ll review it before importing.</p><div class="libRows">'+db.libraryNames.map((_,i)=>libRow(i,true)).join('')+'</div>'+B('lib:open','Cancel','secondary fill'));
}
function libConfirm(i,replace=true){
 if(!libPending||!libValidIndex(i))return;
 const {name,profile:q}=libPending,p=q.run?.s.p;
 const preview='<div class="libRow import">'+(p?img(wardrobe(p)):'<i>'+icon('book')+'</i>')+'<span><b>'+esc(name)+'</b>'+libSummary(q)+'</span></div>';
 const detail=replace?'This will replace “'+db.libraryNames[i]+'”, including all six save slots, endings and memories. Export that profile first if you want to keep it.':'This opens the file in profile '+(i+1)+'. Your other profiles and progress stay in place.';
 panelUI('library','Import this profile?',preview+'<p class="muted">'+esc(detail)+'</p><div class="askBtns">'+B('lib:open','Cancel','secondary')+B('lib:accept:'+i,replace?'Replace profile':'Import','primary')+'</div>','narrow');
}
function libTransfer(){
 return '<div class="libTransfer">'+B('lib:export',icon('save',17)+' Export','smallBtn')+B('lib:import',icon('pages',17)+' Import','smallBtn')+'</div>';
}
function libraryControls(){
 return '<div class="libControls">'+B('lib:open',icon('cast',19)+'<span>'+esc(profileName())+'</span>'+icon('go',14),'quiet')+libTransfer()+'</div><p class="libHelp muted">'+(storage?'Export keeps a copy of this whole profile, including your autosave, six slots and collection. Import it on another device.':libraryWarning())+'</p>';
}
function openLibrary(){
 libPending=null;
 const names=db.libraryNames.map((_,i)=>libRow(i)).join('');
 panelUI('library','Story profiles','<p class="muted">Each profile has a separate story, six save slots and its own collection. Switching profiles keeps your place.</p><div class="libRows">'+names+'</div><div class="libControls">'+B('lib:rename',icon('pen',17)+' Rename active','quiet')+libTransfer()+'</div><p class="libHelp muted">'+(storage?'Export your active profile to a JSON file. Import it on another device to take your story with you.':libraryWarning())+'</p>','library');
}
function libName(i,edit){
 const name=edit?profileName():'Profile '+(i+1);
 panelUI('library',edit?'Rename profile':'Create a profile','<label class="libName">Profile name<input id="libName" maxlength="24" autocomplete="off" value="'+esc(name)+'"></label><p class="muted">You’ll choose your character’s name separately in the story.</p><div class="askBtns">'+B('lib:open','Cancel','secondary')+B('lib:name:'+i,edit?'Rename':'Create','primary')+'</div>','narrow');
 const input=$('#libName');
 input.focus();input.select();
 input.oninput=()=>input.setCustomValidity('');
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();libraryAction('lib:name:'+i)}};
}
function libraryAction(rawKey){
 const [,act,arg]=rawKey.split(':'),i=Number(arg);
 switch(act){
 case 'open':return openLibrary();
 case 'export':return libDownload();
 case 'import':return libImport();
 case 'target':return libConfirm(i);
 case 'accept':if(libPending)return libInstall(i,libPending.name,libPending.profile);break;
 case 'new':if(libValidIndex(i)&&i!==db.libraryIndex&&!db.library[i])libName(i,false);break;
 case 'rename':libName(db.libraryIndex,true);break;
 case 'name':{
  const input=$('#libName');
  if(!input||!libValidIndex(i)||db.library[i])return;
  const name=input.value.trim().slice(0,24);
  if(!name){input.setCustomValidity('Give this profile a name.');input.reportValidity();return}
  if(i===db.libraryIndex){
   const old=profileName();
   db.libraryNames[i]=name;
   try{librarySave();storage=true}
   catch{if(libConflict||libLast!==null){db.libraryNames[i]=old;libNotice('Profile unchanged',libraryWarning());return}}
   paint(true);openLibrary()
  }else libInstall(i,name,libSnapshot());
  break
 }
 case 'switch':if(libValidIndex(i)&&db.library[i])libInstall(i,db.libraryNames[i],libExpand(db.library[i]));break;
 }
}

// Alternate starting point. A recap creates only the backstory, never an ending.
let startingBusan=false,recap={};
function prepareRecap(){
 const list=eligible(draft);
 recap={id:list.includes(recap.id)?recap.id:list[0],wrap:'later',shot:'cups',wish:'stay',permission:'asked',...recap};
 if(!list.includes(recap.id))recap.id=list[0];
 go('recap')
}
function busanStart(p,a){
 const s=startRun(p),id=a.id;
 s.node='arrival';s.who=s.first=id;s.career=3;
 s.f={partner:id,wrap:a.wrap,direct:true,shot:a.shot,wish:a.wish,public:'duet',permission:a.permission==='asked',respect:a.permission==='erase'};
 const [h,t,v,k]=({vow:[7,7,3,4],later:[4,4,2,1],friend:[0,6,2,1],away:[2,2,0,0],solo:[1,2,1,0]})[a.wrap];
 s.r[id]={h,t,v,k,a:Math.floor((h+t)/3),j:0,b:0};
 return s
}
function recapPage(){
 const id=recap.id;
 const choose=(key,opts)=>Object.entries(opts).map(([v,label])=>B('past:'+key+':'+v,label,recap[key]===v?'sel':'','aria-pressed="'+(recap[key]===v)+'"')).join('');
 const row=(prompt,key,options)=>field(prompt,'<div class="seg">'+choose(key,options)+'</div>');
 return '<div class="page creation catchup">'+coverLayer('tracks')+nav()+'<section class="creator">'+
 '<div class="portrait lead">'+img(id+'2',cast[id].name)+'<div class="portraitText"><span class="mini">One year ago · Bangkok</span><h2>'+cast[id].first+'</h2><p>'+cast[id].job+'</p></div></div>'+
 '<div class="createForm"><div class="step">'+B('career',icon('back',19)+' Back','quiet')+'<span>03 / 03</span></div><h2>One year ago</h2>'+
 '<p class="pastLead">During the shoot for <i>Last Ferry</i>, a producer leaked a private confession. You helped the crew tell their own story in seven minutes of film. Today you’re reuniting in Busan.</p>'+
 field('Whose voice was on the recording?','<div class="oldFlames">'+choose('id',Object.fromEntries(eligible(draft).map(k=>[k,img(k)+'<span>'+cast[k].first+'</span>'])))+'</div>')+
 row('How did you leave things?','wrap',{vow:'In love',later:'Dating',friend:'Friends',away:'Goodbye',solo:'Solo'})+
 row('What did you do with the original?','permission',{asked:'Asked to listen',erase:'Let it go'})+
 row('What was in your minute of film?','shot',{cups:'Two cups',door:'An open door',shadows:'Shadows'})+
 row('What did you wish for?','wish',{stay:'Someone to stay',choose:'My own path',see:'To be seen'})+
 cont('begin','Begin episode 9','fill')+
 '</div></section></div>'
}
const keeps={
 jiho:['Four flashes','He held the pose so long that three people joined the line behind him.'],
 mira:['Admission for two','She kept both stubs, just in case the show came back to town.'],
 doy:['The other side of the lens','It took six tries to get him to look up from his camera.'],
 haeun:['A borrowed scarf','She insisted it was a very easy knot. You still can’t untie it.'],
 niran:['Too hot to hold','For once, he let someone else do the cooking.'],
 mali:['An audience of one','The straw solo lasted a whole chorus. Somewhere, a busker applauded.']
};
const momentHere=s=>s.who==='haeun'?s.node==='makingGood':s.node==='date_tide';
function stillLink(s){
 if(!momentHere(s))return '';
 return B('photoStill:'+s.who,img(s.who+'4')+'<span><small>Busan still · View photo</small><b>'+keeps[s.who][0]+'</b></span>'+icon('go',16),'stillLink')
}
function momentsPanel(id){
 if(id&&db.moments[id]){
  const [title,line]=keeps[id];
  panelUI('picture',title,'<figure class="print">'+img(id+'4',cast[id].first+' in Busan')+'<figcaption>'+esc(line)+'</figcaption></figure>'+B('moments',icon('film',17)+' View all stills','quiet'),'narrow');
  return
 }
 const list=playIds.map(k=>B('photoStill:'+k,(db.moments[k]?img(k+'4',cast[k].first):'<span class="negative">'+icon('lock')+'</span>')+'<b>'+cast[k].first+'</b><small>'+(db.moments[k]?keeps[k][0]:k==='haeun'?'Guesthouse · 13':'Gwangalli · 10')+'</small>','albumStill',db.moments[k]?'':'disabled')).join('');
 panelUI('moments','Busan stills','<p class="muted">'+Object.keys(db.moments).length+' of 6 collected. Spend time with each person in Busan, as friends or on a date.</p><div class="sheet">'+list+'</div>'+B('journal:story','Back to journal','quiet'))
}
function bondDetail(s,id){
 const m=bondOf(s,id),status=m.b>=2?'Something still hurts. Give it a name before making another promise.':m.j>=2?'A question about someone else is still hanging in the air.':id===s.who&&s.f.arcResult==='apart'?'There’s a need for space after the last decision.':id===s.who&&s.f.restored&&!s.f.follow?'A promise to follow up on the beach.':m.v>=3&&m.k>=2?'You’ve been making plans and following through.':m.a>=2?'You’re beginning to notice the little things.':'There’s more to learn about each other.';
 return '<div class="bdetail"><div class="mini">'+cast[id].first+' · Between you</div><div class="traits">'+[['Affection',m.a],['Compatibility',m.v],['Commitment',m.k]].map(([l,v])=>'<span>'+l+'<meter min="0" max="12" value="'+v+'"></meter></span>').join('')+'</div><p>'+esc(status)+'</p></div>'+falling.album(s,id)+surprises.album(s,id)+gifting.album(s,id)
}
// Fingerprint the visible exchange as well as its choices and consequences.
// Different scenes at the same story node must not be skipped.
function readKey(s,d){
 const text=JSON.stringify([s.who,s.first,s.p.job,s.last,d.title,d.body,d.options]);
 let a=5381,b=7;
 for(let i=0;i<text.length;i++){a=Math.imul(a,33)^text.charCodeAt(i);b=Math.imul(b,31)+text.charCodeAt(i)|0}
 return s.node+'.'+(a>>>0).toString(36)+'.'+(b>>>0).toString(36)
}
function rememberChoice(s,c){
 if(c.phone||s.node==='end')return;
 const d=scene(s),key=readKey(s,d),i=d.options.findIndex(x=>x.label===c.label&&x.to===c.to);
 if(i>=0){
  if(!(key in db.read)&&Object.keys(db.read).length>=4000)delete db.read[Object.keys(db.read)[0]];
  db.read[key]=(db.read[key]||0)|(1<<i)
 }
}
function replayable(){
 const route=[];
 let s=run.s,ep=scene(s).ep;
 for(let i=0;i<20;i++){
  const d=scene(s);
  if(s.node==='flowers'||(typeof ftStory!=='undefined'&&ftStory.prompt(s,d.ep))||(typeof surprises!=='undefined'&&surprises.story(s,d))||d.picker||d.ep!==ep||s.node==='end')break;
  const bits=db.read[readKey(s,d)];
  if(!bits||(bits&(bits-1)))break;
  const c=d.options[Math.log2(bits)];
  if(!c||c.fx.end||c.fx.who)break;
  route.push(c);s=advance(s,c)
 }
 return route
}
function requestSkip(){
 const steps=replayable();
 if(!steps.length)return;
 panelUI('skip','Skip read scenes?','<p class="muted">Repeat '+steps.length+' past '+(steps.length===1?'choice':'choices')+' in this episode. Stops at a new scene, a split in your history or a character choice. Unanswered messages stay unanswered.</p><ol class="skipList">'+steps.map(c=>'<li>'+esc(c.label)+'</li>').join('')+'</ol><div class="askBtns">'+B('close','Cancel','secondary')+cont('repeat','Skip read')+'</div>','narrow')
}
function repeatKnown(){
 if(mode!=='skip')return;
 const steps=replayable();hide();
 for(const c of steps)commitChoice(c,true);
 persist();paint();toast(steps.length+' past '+(steps.length===1?'choice':'choices')+' replayed')
}
function branchMap(){
 if(!run)return;
 const groups={},now=scene(run.s);
 [...run.trail,{s:run.s}].forEach(({s,label,phone},i)=>{
  const d=scene(s),here=i===run.trail.length;
  const bits=db.read[readKey(s,d)]||0;
  let html='<div class="routeNode'+(here?' current':'')+(phone?' phoneLog':'')+'">';
  const title=phone?'Phone':label?.startsWith('Together · ')?'Activity':d.title;
  if(here)html+='<b>'+esc(title)+'</b><small>You are here</small>';
  else{
   html+=B('rew:'+i,'<span><b>'+esc(title)+'</b><small>'+esc(label)+'</small></span>'+icon('undo',16),'routeBack');
   if(!phone&&!label.startsWith('Together · ')&&d.options.length>1){
    const paths=d.options.map((c,j)=>'<li class="'+(c.label===label?'selected':bits&(1<<j)?'visited':'new')+'">'+esc(c.label)+'</li>').join('');
    html+='<details><summary><span class="twigs">'+d.options.map((c,j)=>'<i class="'+(c.label===label?'selected':bits&(1<<j)?'visited':'new')+'"></i>').join('')+'</span>'+d.options.length+' choices</summary><ul>'+paths+'</ul></details>'
   }
  }
  (groups[d.ep]??=[]).push(html+'</div>')
 });
 const route=Object.entries(groups).reverse().map(([ep,items])=>'<details class="routeSection" '+(+ep===now.ep?'open':'')+'><summary>'+img(episodes[ep-1][1])+'<span><small>Episode '+pad(ep)+'</small>'+episodes[ep-1][0]+'</span>'+icon('go',16)+'</summary>'+items.reverse().join('')+'</details>').join('');
 panelUI('map','Story map','<div class="routeKey"><span class="selected">Your path</span><span class="visited">Tried</span><span class="new">Untried</span></div><p class="muted">Open a fork to see other choices. Tap a past scene to rewind.</p>'+route+B('journal:story','View history','quiet'))
}

// Local, gesture-unlocked mix. No microphones, system voices or remote resources.
const soundMix=(()=>{
 let phoneShape='closed',ac,allow=false,serial=0,sceneKey='',caller=false,earpiece=false,bed=null,amb=null,talk=null,fxRing=null,seenPhone='',lineVis=0,levelId,solo=false;
 const cache=new Map(),layers=new Set(),recent=new Set();
 const level=(key)=>Math.max(0,Math.min(1,(db[key]??({volume:65,dialogVolume:92,fxVolume:62,scoreVolume:57})[key])/100));
 const available=id=>!!(id&&(raw[id]||refs[id]));
 function open(){
  if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch{return false}}
  if(ac.state==='suspended'&&!document.hidden)ac.resume().catch(()=>{});
  return true
 }
 function file(id){
  if(!available(id))return Promise.resolve(null);
  if(!cache.has(id)){
   const promise=fetch(src(id)).then(q=>q.arrayBuffer()).then(b=>ac.decodeAudioData(b)).catch(()=>null);
   cache.set(id,promise);
   if(cache.size>47)cache.delete(cache.keys().next().value)
  }
  return cache.get(id)
 }
 function ramp(node,v,d=.14){
  if(!node||!ac)return;
  const g=node.gain,t=ac.currentTime;
  g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(v,t+Math.max(.008,d))
 }
 function volume(q){
  if(!playing||document.hidden)return 0;
  let v=level('volume')*q.factor;
  if(q.kind==='voice')return v*level('dialogVolume');
  if(q.kind==='music')return v*level('scoreVolume')*(talk||caller ? .28 : .72)*(solo&&!q.solo ? .06 : 1);
  if(q.kind==='room')return v*level('fxVolume')*(caller ? .07 : talk ? .21 : .35);
  return v*level('fxVolume')
 }
 function balance(){for(const q of layers)if(!q.stopping)ramp(q.bus,volume(q))}
 // The synthesized date score uses the same audio clock, master fader, mute,
 // voice ducking and visibility handling as the streamed music.
 function stem(kind,factor=1,lead=false){
  if(!playing||!open())return;
  const bus=ac.createGain(),q={kind,bus,factor,solo:lead};
  bus.gain.value=0;bus.connect(ac.destination);layers.add(q);
  if(lead){solo=true;balance()}
  ramp(bus,volume(q),.025);
  return {ac,bus,fade(seconds=.15){
   if(q.stopping)return;
   q.stopping=true;layers.delete(q);ramp(bus,0,seconds);
   if(lead){solo=false;balance()}
   setTimeout(()=>bus.disconnect(),(seconds+.04)*1000)
  }}
 }
 function dispose(q,t=.04){
  if(!q||q.stopping)return;
  q.stopping=true;
  if(!q.bus)return;
  ramp(q.bus,0,t);
  if(q.audio){setTimeout(()=>{q.audio.pause();q.audio.removeAttribute('src');q.audio.load();q.node.disconnect();q.bus.disconnect();layers.delete(q)},(t+.05)*1000)}
  else try{q.node.stop(ac.currentTime+t+.025)}catch{}
 }
 function stopVoice(){
  serial++;cancelAnimationFrame(levelId);lineVis=0;
  if(talk){dispose(talk);talk=null}
  const tag=document.querySelector('.vocal');if(tag)tag.classList.remove('voicing');
  balance();
 }
 function filter(q){
  if(!q?.filter)return;
  q.filter.type='lowpass';q.filter.frequency.setTargetAtTime(earpiece?3250:9300,ac.currentTime,.015);
  q.hi.type='highpass';q.hi.frequency.setTargetAtTime(earpiece?390:170,ac.currentTime,.02);
 }
 async function start(q,onPlay,done){
  if(!playing||!open()||!available(q.id)){done?.();return}
  const isBed=q.kind==='music';
  const buf=isBed?null:await file(q.id);
  if(q.stopping||!playing||!isBed&&!buf){done?.();return}
  const node=isBed?ac.createMediaElementSource(q.audio=new Audio(src(q.id))):ac.createBufferSource(), bus=ac.createGain();
  q.node=node;q.bus=bus;bus.gain.value=0;
  if(!isBed){node.buffer=buf;node.loop=!!q.loop}
  if(q.kind==='voice'){
   const analyzer=q.analyzer=ac.createAnalyser();analyzer.fftSize=512;
   if(q.phone){
    q.hi=ac.createBiquadFilter();q.filter=ac.createBiquadFilter();filter(q);
    node.connect(q.hi).connect(q.filter).connect(analyzer)
   }else node.connect(analyzer);
   analyzer.connect(bus)
  }else node.connect(bus);
  bus.connect(ac.destination);layers.add(q);
  ramp(bus,volume(q),q.fade||.012);
  if(isBed){
   q.audio.loop=true;q.audio.play().catch(()=>{if(!q.stopping&&q===bed){dispose(q);bed=null}})
  }else{
   node.onended=()=>{layers.delete(q);node.disconnect();bus.disconnect();done?.()};
   node.start();onPlay?.(q);
  }
 }
 function sound(key,factor=.74){
  if(!playing||!level('fxVolume')||!available('fx_'+key)||document.hidden)return;
  const q={id:'fx_'+key,kind:'effect',factor};recent.add(q);start(q,null,()=>recent.delete(q))
 }
 function stopEffects(){for(const q of recent)dispose(q,.075);recent.clear()}
 function music(id,fade=1.05){
  if(id===bed?.id)return;
  dispose(bed,fade);bed=null;
  if(id&&playing){bed={id,kind:'music',factor:.82,fade:1.04};start(bed)}
 }
 function room(id){
  id=id?'fx_'+id:null;
  if(id===amb?.id)return;
  dispose(amb,.8);amb=null;
  if(id&&playing){amb={id,kind:'room',factor:id==='fx_rain'?1.4:.75,fade:.98,loop:true};start(amb)}
 }
 function playLines(lines,phone=false,hooks={}){
  stopVoice();
  const ticket=serial;
  lines=lines.filter(x=>available(x.id));
  if(!lines.length||!playing||!level('dialogVolume')){hooks.onEnd?.();return}
  const tag=document.querySelector('.vocal');
  if(!phone)tag?.classList.add('voicing');
  function next(index){
   if(ticket!==serial)return;
   if(index===lines.length){talk=null;balance();lineVis=0;tag?.classList.remove('voicing');hooks.onEnd?.();return}
   const x=lines[index];
   const q=talk={id:x.id,kind:'voice',phone,person:x.who,factor:1.1};
   balance();
   start(q,()=>{
    if(!index)hooks.onStart?.();
    hooks.onLine?.(x.i);
    const data=new Uint8Array(512),spectrum=new Uint8Array(256);
    function frame(){
     if(ticket!==serial||talk!==q)return;
     q.analyzer.getByteTimeDomainData(data);
     let power=0;for(let i=0;i<512;i++)power+=(data[i]-128)**2;
     lineVis=Math.min(1,Math.sqrt(power/512)/18);
     // A short time-domain envelope opens the jaw. Spectral balance
     // separates rounded low resonances from brighter vowels and sibilants.
     q.analyzer.getByteFrequencyData(spectrum);
     let low=0,mid=0,high=0;
     for(let band=1;band<=42;band++){
      let weight=(spectrum[band]/255)**3;
      if(band<6)low+=weight/5;else if(band<15)mid+=weight/9;else high+=weight/28
     }
     phoneShape=lineVis<.065?'closed':high>mid*.57||high>.13?'wide':low>2.65*mid?'round':'open';
     hooks.onLevel?.(lineVis);
     levelId=requestAnimationFrame(frame)
    }frame()
   },()=>{
    if(ticket!==serial)return;
    cancelAnimationFrame(levelId);lineVis=0;hooks.onLevel?.(0);setTimeout(()=>next(index+1),index+1===lines.length?0:155)
   })
  }
  next(0)
 }
 function call(mode,e,hooks={}){
  dispose(fxRing);fxRing=null;stopVoice();stopEffects();caller=mode!=='stop';
  balance();
  if(!caller||!playing){hooks.onEnd?.();return}
  if(mode==='ring'){
   fxRing={id:'fx_ring',kind:'effect',factor:.75,loop:true};start(fxRing);return
  }
  const who=e.person, id=k=>'v_'+who+'_'+e.id+'_'+k;
  const f=run.s.f;
  const pre=e.id==='last'&&['stay','space'].includes(f.mobNight)?f.mobNight:e.id==='promise'&&f.mobRain==='ask'?'ask':'other';
  const lines=mode==='mail'?[{id:id('mail'),i:0}]:mode==='response'?[]:[{id:id(pre),i:0},{id:id('ask2'),i:1}];
  if(e.answer&&['response','replay'].includes(mode))lines.push({id:id(e.answer.id),i:2});
  if(mode==='answer')sound('chirp',.30);
  playLines(lines.map(line=>({...line,who})),true,{...hooks,onEnd(){hooks.onEnd?.();if(mode==='response'||mode==='mail')sound('chirp',.42)}})
 }
 function track(s){
  if(!s)return 'theme';
  const {node:k,f,ending}=s;
  if(ending)return ['vow','key','miles','film','return','later','kindred','friend'].includes(ending.kind)?'romance':'theme';
  if(['terms','truth','family','storm','dispatch','oldCall','answerDoor','carbon','sides','noAnswer','rumorRoom','ruling','locker','swap','finePrint','jury','knell','leader','offerBack','arc_cost','arc_action','cross_ping','cross_alley','cross_return','cross_switch','office','reel','call','vote','offer','reply','work','rewrite','knock','personal','risk','launch','boarding','note'].includes(k))return 'drama';
  if(['rain','meet','books','sing','confide','picnic','bridge','water','overpass','jetty','supper','order','kitchen','flowers','promise','closer','stayUp','envelope','pledge','curtain','platform','shore','blackout','makingGood','afterShow','moon','voice','decideTogether','depart','platformEnd'].includes(k)||k.startsWith('date_'))return f.arcResult==='apart'&&['moon','decideTogether','depart','platformEnd'].includes(k)?'drama':'romance';
  return 'theme'
 }
 function speech(s){
  const k=s.node,f=s.f,c=s.who,reply=s.last||'';
  const cues={
   launch:['bee','intro'],meet:[c,'meet','name'],confide:[c,'confide'],water:[c,'water'],
   boarding:['bee','boarding'],boat:[s.first,'boat'],reel:['bee','reel'],promise:[c,'fear'],knock:[c,'knock'],call:['bee','call'],
   program:f.firstLook==='bee'?['bee','arrive']:[],platform:[c,'platform'],answerDoor:[c,'answerDoor'],terms:[c,'terms'],truth:[c,'truth'],blackout:[c,'blackout'],knell:['bee','knell'],
   afterShow:mutual(s)||boundary(f)?[c,'romance']:[],voice:mutual(s)&&f.arcResult==='shared'&&f.tone==='love'?[c,'voice']:[],
   platformEnd:boundary(f)?[c,'friend']:conflictOpen(s)?[c,'distance']:f.declared&&scene(s).body.startsWith('“I love you')?[c,'voice']:scene(s).body.startsWith('“If you want')?[c,'end']:[]
  };
  const [who,...ids]=cues[k]||[];
  return ids.map((key,i)=>({who,id:(db.korean&&available('kr_'+who+'_'+key)?'kr_':'v_')+who+'_'+key,i})).filter(x=>available(x.id))
 }
  const ambient={dawn:'hubbub',jeju:'waves',skybar:'hubbub',ramen:'rain',alley:'rain',pier:'waves',river:'waves',market:'hubbub',cinema:'projector',tracks:'hubbub',beach:'waves',inn:'rain',booth:'projector'};
 function dateMix(s,place,ep){
  if(!playing)return;
  stopVoice();stopEffects();
  music(ep?([8,11,12,14].includes(ep)?'drama':'romance'):track(s));
  room(ambient[place]||null)
 }
 function romance(warm){
  if(!playing)return;
  stopVoice();stopEffects();if(warm)music('romance')
 }
 function release(s,voice){
  if(!playing||s!==run?.s||view!=='game')return;
  music(track(s));
  if(voice&&!panel.open)playLines(stage31.voice()??speech(s))
 }
 function score33(who,bg,silence=false){
  if(!playing)return;
  music(silence?null:'theme_'+who);room(ambient[bg]||null)
 }
 function scoreRoom(id,place){
  if(!playing)return;
  stopVoice();stopEffects();music(id,.36);room(place)
 }
 function restoreRoom(){
  const s=view==='game'?run?.s:null;
  scoreRoom(track(s),s?ambient[scene(s).bg]||null:null)
 }
 function sync(force=false){
  if(!playing)return;
  const s=view==='game'?run?.s:null;
  const key=s?[s.node,s.who,s.first,s.f.wrap,run.trail.filter(t=>!t.phone&&!t.label.startsWith('Together · ')).length].join(':'):view;
  if(!force&&key===sceneKey)return;
  sceneKey=key;stopVoice();stopEffects();caller=false;music(track(s));
  if(!s){room(null);seenPhone='';return}
  const d=scene(s),k=s.node;
  room(ambient[d.bg]||null);
  if(stage31.moment){romance(stage31.moment.warm);if(stage31.moment.warm)score33(s.who,d.bg);return}
  const event=liveCall(s);
  const line=stage31.voice()??speech(s);
  const cue={launch:'click',approach:'rustle',rain:'ping',minute:'shutter',work:'click',rewrite:'rustle',books:'rustle',picnic:'cup',water:'heart',closer:'heart',knock:'knock',flowers:'chime',premiere:'crowd',envelope:'rustle',pledge:'ping',arrival:'rustle',program:'rustle',invites:'ping',dispatch:'ping',order:'cup',carbon:'rustle',arc_offer:'ping',blackout:'thunder',ruling:'crowd',voice:'heart',end:'chime',date_window:'heart',date_tide:'shutter',cross_ping:'buzz',rumorRoom:'ping',afterShow:'crowd',boarding:'ping',reel:'ping',platformEnd:'rustle',oldCall:'chirp',stayUp:'heart',promiseCheck:'shutter'}[k];
  if(event&&seenPhone!==event.id){sound('ring',.50);seenPhone=event.id}
  else if(typeof ftStory!=='undefined'&&ftStory.prompt(s,d.ep)?.node===s.node)sound('ping',.48);
  else if(cue)sound(cue,k==='blackout'?.72:.69);
  if(!event)seenPhone='';
  if(line.length)playLines(line)
 }
 function unlock(){
  if(!allow)allow=true;
  if(db.audioOn!==false&&open()&&!playing){playing=true;musicUI()}
 }
 function activate(){
  db.audioOn=true;unlock();
  if(typeof score36==='undefined'||!score36.resume())sync(true);
  persist()
 }
 function toggle(){
  if(!playing){activate();return}
  if(typeof score36!=='undefined')score36.silence();
  playing=false;db.audioOn=false;stopVoice();caller=false;stopEffects();dispose(fxRing);fxRing=null;music(null);room(null);musicUI();persist()
 }
 function modal(){stopVoice();stopEffects();if(typeof endPhoneSession==='function')endPhoneSession()}
 function replay(){
  if(!playing){activate();return}
  if(document.querySelector('.voicing')){stopVoice();return}
  if(!level('dialogVolume')){toast('Raise Voices in Settings to listen.');return}
  playLines(stage31.voice()??speech(run.s))
 }
 document.addEventListener('visibilitychange',()=>{
  if(!ac)return;
  if(document.hidden){ac.suspend().catch(()=>{})}else if(playing){ac.resume().catch(()=>{});balance()}
 });
 return {score33,stem,scoreRoom,restoreRoom,stopEffects,shape:id=>talk?.person===id?phoneShape:undefined,romance,release,dateMix,playBeat:lines=>playLines(lines),sync,call,toggle,modal,activate,unlock,replay,speech,track,balance,sound,stopVoice,
  speaker:b=>{earpiece=!b;filter(talk)},
  mouth:id=>talk?.person===id?lineVis:0,
  label:()=>usThemes[bed?.id?.split('_')[1]]||({theme:'Last Ferry',drama:'The second signature',romance:'One more minute'})[bed?.id]||'Muted'}
})();
function liveCall(s){
 if(!s?.who||s.ending)return null;
 return phoneEvents(s,scene(s).ep).find(e=>e.call&&e.live)
}
function btCall(mode,event,hooks){soundMix.call(mode,event,hooks)}
function btAudioOn(){return playing}
function btSpeaker(value){soundMix.speaker(value)}
function btEnable(){if(!playing)soundMix.activate()}
function musicUI(){document.querySelectorAll('[data-a="music"]').forEach(el=>{if(el.classList.contains('round'))el.outerHTML=navMusic();else{el.textContent=playing?'On':'Off';el.setAttribute('aria-pressed',String(playing));el.classList.toggle('sel',playing)}})}
function mixerUI(){
 const range=(key,title,id=key)=>'<div class="setting mixRow"><label for="'+id+'">'+title+'</label><input id="'+id+'" data-mix="'+key+'" type="range" min="0" max="100" value="'+db[key]+'"><output>'+db[key]+'</output></div>';
 return '<div class="mixPanel">'+range('volume','Master','vol')+range('dialogVolume','Voices')+range('scoreVolume','Music')+range('fxVolume','Effects')+'</div><p class="nowPlaying">'+icon('music',14)+' '+soundMix.label()+'</p>'
}

// Album pages and Gwangalli photo strips. Draw on a detached canvas so a
// download never alters the current shot, the player's outfit or the story.
async function btMakePrint(s,d,mate,opts={}){
 const strip=!!opts.strip, mode=opts.mode||'pair', partner=cast[mate];
 const aspect=Math.min(2.4,Math.max(.45,Number(opts.aspect)||1.5));
 const out=document.createElement('canvas');
 const w=out.width=strip?632:Math.round(1600*Math.min(1,aspect));
 const h=out.height=strip?1904:Math.round(1600/Math.max(1,aspect));
 const c=out.getContext('2d',{alpha:false});
 c.imageSmoothingQuality='high';
 const face=partner&&((!strip&&opts.portrait)||datePortrait(mate,d.ep));
 const place=strip?'portraits':d.bg;
 const paper='#fff6e9', ink='#65283f';
 const portrait=(img,name,job)=>({img,name,job});
 const load=id=>new Promise((resolve,reject)=>{
  const im=new Image();
  im.onload=()=>resolve(im);
  im.onerror=()=>reject(Error('Could not open illustration '+id));
  im.src=src(id);
 });
 const [back,player,lead,candid]=await Promise.all([
  load(opts.insert||place),
  strip||mode==='me'||mode==='pair'?load(wardrobe(s.p)):null,
  face&&(strip||mode==='lead'||mode==='pair')?load(face):null,
  strip&&partner?load(mate+'4'):null,
  document.fonts&&Promise.all(['italic 600 50px Corm','700 20px Manrope'].map(font=>document.fonts.load(font))).catch(()=>{})
 ]);
 const me=portrait(player,s.p.name,jobs[s.p.job]?.short);
 const them=portrait(lead,partner?.first,partner?.job);
 const people=[me,them].filter(p=>p.img);
 const label=locations[place]||d.title||'';
 const number=n=>String(n).padStart(2,'0');
 function block(x,y,width,height,color){
  c.fillStyle=color;c.fillRect(x,y,width,height);
 }
 function text(value,x,y,size,color,limit,italic=false,align='center',space=0){
  if(!value)return;
  c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';
  c.font=italic?'italic 600 '+size+'px Corm, Georgia, serif':'700 '+size+'px Manrope, sans-serif';
  c.letterSpacing=space+'px';
  c.fillText(value,x,y,limit);
  c.letterSpacing='0px';
 }
 // Crop the photograph as a whole. Leave the top of the hair in frame,
 // even in the horizontal close-ups of the vertical portrait illustrations.
 function cover(image,x,y,width,height,focus=.5){
  const scale=Math.max(width/image.naturalWidth,height/image.naturalHeight);
  const sw=width/scale,sh=height/scale;
  c.drawImage(image,(image.naturalWidth-sw)/2,(image.naturalHeight-sh)*focus,sw,sh,x,y,width,height);
 }
 function star(x,y,r,color=paper){
  c.save();c.translate(x,y);c.scale(r,r);
  c.beginPath();c.moveTo(0,-1);
  for(let i=0;i<4;i++){c.quadraticCurveTo(.08,-.08,1,0);c.rotate(Math.PI/2)}
  c.fillStyle=color;c.fill();c.restore();
 }
 function heart(x,y,r){
  c.save();c.translate(x,y);c.rotate(-.16);c.scale(r,r);
  c.beginPath();c.moveTo(0,.84);
  c.bezierCurveTo(-1.85,-.37,-.58,-1.43,0,-.52);
  c.bezierCurveTo(.53,-1.53,1.8,-.4,0,.84);
  c.fillStyle='#ed6b86';c.strokeStyle=paper;c.lineWidth=.2;
  c.stroke();c.fill();c.restore();
 }
 function card(person,x,y,width,tilt,caption=true){
  c.save();c.translate(x,y);c.rotate(tilt);c.scale(width,width);
  c.shadowColor='#210d30a1';c.shadowBlur=width*.075;c.shadowOffsetY=width*.035;
  block(-.5,-.75,1,caption?1.50:1.28,paper);
  c.shadowColor='transparent';
  cover(person.img,-.47,-.72,.94,1.22,.08);
  c.scale(.001,.001);
  if(caption){
   // The neighbouring print covers the lower-right corner of the first.
   const under=people.length===2&&person===me;
   text(person.name,under?-89:0,person.job?588:630,110,ink,under?730:902,true);
   text(person.job?.toUpperCase(),under?-89:0,687,35,ink,under?710:890,false,'center',5);
  }
  c.restore();
 }
 function album(){
  const unit=Math.min(w,h), margin=.059*unit;
  cover(back,0,0,w,h);
  const shade=c.createLinearGradient(0,0,0,h);
  for(const [p,color] of [[0,'#1b0c2eaa'],[.25,'#2813330d'],[.62,'#24122800'],[1,'#13091fda']])shade.addColorStop(p,color);
  block(0,0,w,h,shade);
  // Reserve the header and caption first. Use the extra vertical space
  // on phones to stagger the two prints without making the faces smaller.
  const pair=people.length===2, center=h*.5-unit*.03;
  const room=h*.5-unit*.158;
  const width=Math.min(w*(pair ? .447 : .70),room*(pair?1.15:1.28));
  const move=pair?Math.min(.22*w,room-.8*width):0;
  people.forEach((person,i)=>{
   const side=pair?i*2-1:0;
   const x=w/2+side*width*.452,y=center+side*move;
   card(person,x,y,width,side ? side*.091 : -.043);
   star(x-width*.46,y-width*.53,width*.066);
   star(x-width*.39,y-width*.60,width*.027);
  });
  if(people.length){
   const y=center+width*.335;
   if(['heart','kiss','cheek','hug','hold','forehead','peck','backhug'].includes(opts.pose))heart(w*.5+(pair?0:width*.46),y,width*.112);
   else{
    const x=w*.5+(pair?width*.91:width*.46);
    star(x,y+move,width*.084,'#ffdea4');star(x-width*.054,y+move+width*.08,width*.031);
   }
  }
  text('Between Takes',margin,margin*1.35,unit*.062,paper,w*.62,true,'left');
  if(d.ep)text('EP. '+number(d.ep),w-margin,margin*1.35,unit*.026,paper,w*.22,false,'right',unit*.004);
  const [district,city]=label.split(' · ');
  const info=[city,d.title&&d.title!==district&&d.title!==label?d.title:''].filter(Boolean).join('   /   ');
  text(district,w/2,h-margin*(info?2.12:1.47),unit*.082,paper,w*.91,true);
  text(info.toUpperCase(),w/2,h-margin*.92,unit*.024,paper,w*.91,false,'center',unit*.003);
 }
 // The booth's border is a running joke in the story. Four smiling
 // potatoes stay for the last exposure even if both people step out.
 function potato(x,y,i){
  c.save();c.translate(x,y);c.rotate((i%2?1:-1)*.25);
  c.beginPath();c.moveTo(-26,-6);
  c.bezierCurveTo(-23,-35,-6,-34,11,-29);
  c.bezierCurveTo(32,-22,35,22,14,26);
  c.bezierCurveTo(-11,34,-36,23,-26,-6);
  c.lineWidth=7;c.strokeStyle=paper;c.fillStyle='#ffcf91';c.stroke();c.fill();
  for(const side of [-1,1]){
   c.fillStyle='#e48170';c.beginPath();c.ellipse(16*side,6,6,3,0,0,Math.PI*2);c.fill();
   c.fillStyle=ink;c.beginPath();c.ellipse(10*side,-3,2.4,3.8,0,0,Math.PI*2);c.fill();
  }
  c.strokeStyle=ink;c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(0,1,6,.22,Math.PI-.22);c.stroke();
  c.fillStyle='#db985e';
  for(const [xx,yy] of [[-12,-19],[-6,-23],[14,17]]){
   c.beginPath();c.arc(xx,yy,2,0,Math.PI*2);c.fill();
  }
  c.restore();
 }
 function booth(){
  block(0,0,w,h,'#ffe9df');
  for(let i=0;i<4;i++){
   c.save();c.translate(26,26+i*434);
   c.beginPath();c.rect(0,0,580,420);c.clip();
   cover(back,0,0,580,420);
   if(i===0){
    // A tilted pair of little instant prints against the pink curtain.
    people.forEach((p,j)=>card(p,people.length===2?164+j*252:290,234,264,j ? .095 : -.095,false));
    star(288,87,27);star(319,56,12);heart(289,306,39);
   }else if(i===1){
    const photo=candid||player;
    cover(photo,61,0,458,420,.11);
    star(62,90,31);star(34,123,12);star(521,319,41);star(485,349,12);
   }else if(i===2){
    cover(player,0,0,580,420,.173);
    heart(502,97,46);heart(452,43,20);
   }else if(opts.choice!==2){
    if(opts.choice===0&&lead){
     cover(lead,0,0,580,420,.174);
     star(502,273,28);star(468,308,13);
    }else{
     people.forEach((p,j)=>cover(p.img,j*290,0,580/people.length,420,.12));
     if(people.length===2)block(288,0,4,420,paper);
    }
   }
   c.shadowColor='#39112da9';c.shadowBlur=7;
   text(number(i+1),32,31,21,paper,54,false,'center',2);
   if(i===3)for(let k=0;k<4;k++)potato(176+k*76,378,k);
   c.restore();
  }
  text('Between Takes',316,1812,56,ink,500,true);
  star(93,1812,14,'#dc8493');star(539,1812,14,'#dc8493');
  text(people.map(p=>p.name).join('  ×  ')+'     /     '+label.split(' · ')[0].toUpperCase(),316,1861,19,ink,566,false,'center',1);
 }
 if(strip)booth();else album();
 return out.toDataURL('image/jpeg',.93);
}

// Keep the same scatter when revisiting a place or changing a line of dialogue.
// The weather is a separate transparent layer. It never moves the portraits.
function btWeather(place){
 const effect=({
  alley:'rain',blossom:'petals',flowers:'petals',
  river:'glints',tower:'glints',beach:'glints',pier:'glints',skybar:'glints',hotel:'glints',
  karaoke:'disco',norebang:'disco',inn:'candle',
  roof:'fireflies',market:'fireflies',chiangmai:'fireflies',jeju:'fireflies'
 })[place]||'dust';
 const [count,period,size]={
  rain:[36,.85,22],petals:[12,10,9],glints:[15,4,4],disco:[14,6,13],
  fireflies:[13,7,4],dust:[10,9,3],candle:[5,5,3]
 }[effect];
 let seed=1;
 for(const ch of place)seed=(seed*31+ch.charCodeAt(0))>>>0;
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const bits=[];
 for(let i=0;i<count;i++){
  const duration=period*(.75+random()*.65);
  const x=(i+random())*100/count;
  const y=effect==='glints'?48+random()*34:10+random()*81;
  const width=size*(.55+random()*.8);
  bits.push('<i style="left:'+x.toFixed(2)+'%;--bt-y:'+y.toFixed(2)+'%;--bt-size:'+width.toFixed(1)+'px;animation-duration:'+duration.toFixed(2)+'s;animation-delay:-'+(duration*random()).toFixed(2)+'s"></i>');
 }
 return '<div class="btWeather" data-weather="'+effect+'" aria-hidden="true">'+bits.join('')+'</div>';
}

// Alternate full-screen framing of the same story. A beat has no story side effects.
// It holds one caption, its spoken lines and the focus of the camera.
function cinemaBeats(s,d){
 const text=d.body.split('|').filter(Boolean);
 if(['boarding','knell','reel'].includes(s.node)){
  const start=s.node==='reel'?0:1;
  text.splice(start,text.length-start,text.slice(start).join(' '))
 }
 const lines=text.map(caption=>({caption,voice:[],focus:caption.includes('“')?.72:0}));
 const anchor={intro:'Keep an eye',meet:cast[s.who]?.line,name:'That was my voice',confide:cast[s.who]?.secret,
  water:'I’d like to kiss you',boarding:'I have the original',boat:'I was thinking about you',fear:cast[s.who]?.fear,
  knock:'I said no',call:'Sun just locked',arrive:'I brought the blue tin',platform:'I was hoping you’d come',
  answerDoor:'I kept trying',terms:'I objected',truth:'I could have called you',blackout:'What would help',
  knell:'The jury chair says',romance:'Tomorrow I can call',voice:'I love you',friend:'choose a family',
  distance:'I need some distance',end:'If you want me'};
 for(const v of soundMix.speech(s)){
  const k=v.id.split('_').at(-1),q=lines.find(l=>l.caption.includes(anchor[k]))||lines[0];
  q.voice.push(v);q.focus=1
 }
 if(s.last)lines.unshift({caption:s.last,voice:[],focus:-.6,echo:true});
 return lines
}
// Only a named speaker or a quote on the current partner's shot gets a
// portrait. Keep the wide stage for narrative, echoes and action choices.
function btSceneSpeaker(s,d,beat){
 if(!beat||beat.echo||d.picker)return null;
 const id=beat.voice[0]?.who||(beat.focus>0?companion(s,d):null);
 return playIds.includes(id)?id:null
}
function cinemaUI(s,d,beats,i){
 const n=beats.length,beat=beats[i],person=beat?.voice[0]?.who;
 const voice=person?B('speak',icon('music',16)+esc(btNames(person)),'vocal','aria-label="Replay or stop voice"'):'';
 const title='<div class="cinTitle"><span>'+esc(d.title)+'</span>'+voice+'<small>'+(beat?(i+1)+' / '+n:'Choose')+'</small></div>';
 const back=B('beat:prev',icon('back',19),'cinBack','aria-label="Previous caption" '+(!i?'disabled':''));
 if(!beat)return '<div class="cinTitle cinAsk">'+back+'<span>'+esc(d.title)+'</span><small>Your choice</small></div><div class="liveText cinReplies">'+falling.slot(run.s,d)+surprises.slot(run.s,d)+actions(d,s)+'</div>';
 return title+'<div class="cinLine">'+back+B('beat:next','<span aria-live="polite">'+esc(beat.caption)+'</span><i>'+icon(i+1===n?'list':'go',22)+'</i>','cinAdvance '+(beat.echo?'cinEcho':''),'title="Continue"')+'</div>'
}

function companion(s,d=scene(s)){
 if(s.ending)return s.ending.person||null;
 if(d.picker)return d.options.find(o=>o.person===s.who)?.person||d.options[0]?.person;
 if(d.actor&&cast[d.actor])return d.actor;
 if(usReunion(s))return s.f.partner;
 if(s.node==='arrival'||s.node==='program'||!s.who)return 'bee';
 return s.who
}
const btNames=id=>id==='me'?run.s.p.name:id==='bee'?'Bee':cast[id]?.first||'';
const btAction=(s)=>'played'+scene(s).ep;
function liveStage(s,d){
 const mate=companion(s,d),activity=btActivityTitle(s,d.ep),done=s.f[btAction(s)],e=liveCall(s);
 const a=mate&&cast[mate];
 const castLink=a?B('person:'+mate,'<span>'+esc(a.first)+'</span>'+connection(s,mate),'btCast','aria-label="View '+a.first+' and your bond"'):mate?'<span class="btCast">Bee · Crew</span>':'';
 const call=e?B('mobile:read:'+e.id,mobileIcon(e.style==='video'?'video':'calls',16)+'<span>'+esc(mobName(e.person))+' calling</span>','inbound'):'';
 return '<div class="btStage" data-bg="'+d.bg+'">'+
 '<div class="btView" aria-label="Illustrated scene. Drag to explore the scenery." role="group">'+img(d.bg,locations[d.bg],'btBack')+'<div class="btMount"></div><div class="btShade"></div></div>'+
 '<div class="btGuide"><div>'+B('travel:'+d.bg,icon('pin',16)+esc(locations[d.bg]),'stagePlace')+call+'</div>'+
 '<div class="btLens">'+B('moment',icon('pause',16),'round btMoment','hidden aria-label="Pause this moment"')+I('lens','Change view','eye')+I('snapshot','Take a photo together','camera')+B('wide',icon('expand',17)+'<span>'+(s.ending?'Full':'Cinema')+'</span>','cinLaunch','aria-label="View scene full screen"')+'</div></div>'+
 '<div class="btEdges">'+B('closet',icon('hanger',15)+esc(s.p.name),'btCast btMe')+castLink+'</div>'+
 '<div class="btLead">'+(activity?B('perform',icon(done?'yes':'play',16)+(done?'Replay · ':'')+esc(activity),'playDate','title="Play this scene together"'):'')+
 (usAllowed(s)&&mate===s.who&&!d.picker?B(usReunion(s)?'us:station':'us:story',icon('film',16)+'<span>'+(usReunion(s)?'Reunion':'Dates')+'</span>','actGesture usDates','aria-label="'+(usReunion(s)?'Play the station reunion':'Open dates')+'"'):'')+
 (mate&&!d.picker&&!s.ending?B('interact',icon('spark',16)+'<span>Interact</span>','actGesture','aria-label="Choose a gesture" aria-expanded="false"'):'')+'</div>'+
 '<div class="btMoves" hidden role="group" aria-label="Choose a gesture"></div><div class="btWalk" hidden>'+B('pace:left',icon('back'),'','aria-label="Walk left"')+B('pace:done','Finish walk')+B('pace:right',icon('arrow'),'','aria-label="Walk right"')+'</div><div class="btCinema" hidden></div><div class="actMount"></div></div>'
}
function performanceBar(s,d){
 const lines=soundMix.speech(s),person=lines[0]?.who,voice=lines.length?B('speak','<span class="voiceWave"><i></i><i></i><i></i><i></i><i></i></span>'+esc(btNames(person))+' · Voice','vocal','aria-label="Replay or stop '+esc(btNames(person))+'’s line"'):'';
 return '<div class="performanceBar"><div class="mini">'+(!s.ending?'Scene '+pad(run.trail.filter(t=>!t.phone&&scene(t.s).ep===d.ep&&!t.label.startsWith('Together · ')).length+1):'Finale')+'</div>'+voice+'</div>'
}
// Alternate between original portraits, two-shots, locations and illustrated
// detail shots. The story is the authority for who can be in each scene.
const btLengths={hold:4.7,hug:4.9,kiss:5.2,cheek:4.2,forehead:4.7,peck:4.1,backhug:5,stroll:5.1,
 gaze:4,closer:3.8,stepback:3.8,quiet:4.7,signature:5};
const stage31=(()=>{
 let live=null,take=null,pending=null,moment=null,repeat=null;
 let frame=0,lastT=0,rawTime=0,activeScene='',shot=0,pan=0,vertical=0;
 let poseState=null,actionClose=0,travelX=0,direction=0,paceUntil=0,walkMode=false;
 let activityCleanup=null,dateReturn=null,screenActive=false,previousY=0;
 let cinema=false,reopen=false,idx=0,beats=[],walkReturn=false;
 let lastPhoto=null,recording=0,displayed=null;
 const cap=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
 const reduced=()=>db.still||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const captions={
  hold:'A palm turns up. You slip your hand into it.',
  hug:'For a little while, you just hold each other.',
  backhug:'Arms slip around you from behind. You lean back.',
  kiss:'You meet halfway. The kiss is barely a breath.',
  peck:'A quick kiss on the cheek. A smile you can feel.',
  forehead:'A soft kiss lands just above your eyebrows.',
  cheek:'Your fingertips find a warm cheek.',
  gaze:'You look up. They’re already looking at you.',
  quiet:'You let the silence last a little longer.',
  closer:'One step. Now you can hear each other breathe.',
  stepback:'You take a step back. There’s room to breathe.',
  stroll:'Your fingers lace together as you walk.'
 };
 const signatures={
  jiho:'Jiho brushes a strand of hair away from your eyes.',
  mira:'Mira leans close enough to whisper a secret.',
  doy:'Doyun slips his jacket around your shoulders.',
  haeun:'Haeun smooths your collar, taking her time.',
  niran:'Niran offers a hand. A little turn, and you’re dancing.',
  mali:'Mali offers you one earbud. A song starts halfway through.'
 };
 // The candid pictures have props. Only bring them into the matching setting.
 function leadArt(id,d,q,pose){
  if(!cast[id])return '';
  const specials={jiho:['portraits'],mira:['cinema','booth'],haeun:['books','inn'],doy:['beach','jeju'],niran:['market','kitchen','chiangmai'],mali:['karaoke','norebang']};
  const playful=['wave','dance','photo','heart'].includes(pose);
  if(pose==='photo'||(specials[id]?.includes(d.bg)&&(playful||(!q&&!moment)||q?.phase==='answer'&&q.style==='warm'||q?.phase==='reply'&&q.style==='warm')))return id+'4';
  if(['chiangmai','skybar','pier','market','hotel','kitchen','flowers'].includes(d.bg))return id+'2';
  if(['dawn','tracks','inn','beach','portraits'].includes(d.bg))return id+'3';
  return datePortrait(id,d.ep)
 }
 function detail(type){
  if(type==='signature')return 'ink'+take.mate;
  if(type==='quiet'&&['inn','alley','books','ramen','studio','hotel','kitchen'].includes(take.d.bg))return 'inkcups';
  if(type==='kiss'){
   const {s,d,mate}=take;
   if(s.p.gender===cast[mate].gender)return s.p.gender==='m'?'inkroof':'inkriver';
   if(['dawn','jeju','chiangmai','studio','books'].includes(d.bg))return 'inkshade';
   return ['alley','blossom','ramen','inn','roof','tower','portraits'].includes(d.bg)?'inkrain':'inkbeach'
  }
  return ({hold:'inkhand',stroll:'inkhand',hug:'inkhug',backhug:'inkhug',forehead:'inkjiho',peck:'inkjiho',cheek:'inkjiho'})[type]
 }
 function plan(){
  const {s,d,mate}=take,q=d.short?unspoken.shot:null;
  const pose=poseState?.type,portrait=leadArt(mate,d,q,pose);
  const two=portrait?'pair':'me',focus=portrait?'lead':'me';
  let mode=two,insert='',words='',tight=false;
  if(q){
   if(q.phase==='open')mode='place';
   if(q.phase==='line'||q.phase==='reply'){mode='lead';tight=q.phase==='reply'}
   if(q.phase==='answer'){
    mode=q.focus<0?'me':'lead';
    if(q.choice===0&&d.bg==='blossom')insert='inkjiho';
    if(d.bg==='tower')insert='inkhaeun';
    if(q.choice===0&&d.bg==='skybar')insert='inkniran';
    if(d.bg==='portraits')mode=two
   }
   if(q.phase==='end')mode=q.apart?'place':two
  }else if(walkMode)mode=two;
  else if(dateReturn){
   mode=pose==='think'?'me':actionClose>.58||pose==='lean'?focus:two;
   tight=actionClose>.4
  }else if(cinema){
   const b=beats[idx];
   if(btSceneSpeaker(s,d,b))mode=focus;
   else if(b?.echo)mode='me';
   else if(b&&idx%2===1&&portrait&&!d.picker)mode='place'
  }else if(!d.picker&&portrait&&['meet','confide','promise','answerDoor','voice','truth','knell','overpass','closer','order','afterShow'].includes(s.node))mode=focus;
  if(!q&&!walkMode&&!dateReturn&&shot)mode=['',focus,'place',two][shot];
  if(pose&&!walkMode&&!dateReturn&&!q){
   if(pose==='wave'){mode=focus;words=portrait?btNames(mate)+' waves back.':'You wave to the crew.'}
   if(pose==='dance'){mode=two;words='A turn, a missed beat, a laugh.';if(portrait)insert='inkniran'}
   if(pose==='heart'){mode=two;words='You make a tiny heart. You get two back.'}
   if(pose==='photo')mode=two
  }
  if(moment){
   const {stage,type}=moment;
   const apart=type==='stepback'||type==='quiet';
   mode=stage===0?focus:stage===2?(apart?'place':two):apart?'place':focus;
   if(stage===1){insert=detail(type)||'';tight=!insert&&!apart}
   words=type==='signature'?signatures[mate]:captions[type];
   if(moment.story&&type==='kiss')words='You lean into the kiss.';
   if(type==='quiet'&&insert)words='The window fogs over. Neither of you moves.';
   if(type==='gaze')words='You look up. '+btNames(mate)+' is already looking at you.'
  }
  if(insert)mode='detail';
  return {mode,portrait,insert,words,tight,pose}
 }
 function compose(){
  if(!take||!live)return;
  const {s,d,mate}=take,mount=live.querySelector('.btMount');
  const spec=plan(),{mode,portrait,insert,words,tight,pose}=spec;
  const key=[mode,portrait,insert,words,tight,pose,wardrobe(s.p),d.bg].join('|');
  if(key===displayed?.key)return;
  displayed={...spec,key};
  const me=mode==='me'||mode==='pair',lead=mode==='lead'||mode==='pair';
  live.dataset.frame=mode;
  live.classList.toggle('inkClose',tight);
  live.classList.toggle('inkSong',pose==='dance');
  const player=me?'<div class="inkPortrait inkMe">'+img(wardrobe(s.p),s.p.name)+'</div>':'';
  const other=lead&&portrait?'<div class="inkPortrait inkLead">'+img(portrait,btNames(mate))+'</div>':'';
  const detailShot=insert?img(insert,words,'inkInsert '+insert):'';
  const mark=pose==='heart'?'<span class="inkHeart" aria-hidden="true">'+icon('heart',38)+'</span>':'';
  mount.innerHTML='<div class="inkFrame">'+player+other+detailShot+mark+'</div>';
  let text=live.querySelector('.inkLine');
  if(!text){text=document.createElement('div');text.className='inkLine';text.setAttribute('role','status');live.append(text)}
  text.textContent=words;text.hidden=!words
 }
 function framePlace(){
  live.style.setProperty('--ink-slide',pan*4.5+'%');
  live.style.setProperty('--ink-rise',vertical*4.5+'%');
  live.style.setProperty('--ink-x',50+cap(pan+travelX,-1,1)*50+'%');
  live.style.setProperty('--ink-y',48+vertical*34+'%');
  live.style.setProperty('--ink-path',travelX*10+'%')
 }
 function setPlace(s,d,mate){
  take={s,d,mate};
  const image=live.querySelector('.btBack');
  if(live.dataset.bg!==d.bg){image.src=src(d.bg);image.alt=locations[d.bg]||d.title}
  if(live.dataset.bg!==d.bg||!live.querySelector('.btWeather')){
   live.querySelector('.btWeather')?.remove();
   live.querySelector('.btMount').insertAdjacentHTML('afterend',btWeather(d.bg));
   live.dataset.bg=d.bg
  }
  displayed=null;framePlace();compose()
 }
 function cueUI(){
  if(!live)return;
  live.classList.toggle('inkPaused',!!moment?.paused);
  const btn=live.querySelector('.btMoment');
  if(!btn)return;
  btn.hidden=!repeat;
  live.classList.toggle('hasMoment',!!repeat);
  live.classList.toggle('inMoment',!!moment);
  if(!repeat)return;
  const name=({hold:'hand-hold',hug:'hug',kiss:'kiss'})[repeat.type]||usLabels[repeat.type]||'gesture';
  const tip=(moment?moment.paused?'Resume ':'Pause ':'Replay ')+name;
  btn.title=tip;btn.setAttribute('aria-label',tip);
  btn.innerHTML=icon(moment?moment.paused?'play':'pause':'undo',17);
  if(moment)live.dataset.moment=moment.type;else delete live.dataset.moment
 }
 function prepare(s){pending=s}
 function startMoment(type,story=false,opts={}){
  if(!take||!btLengths[type]||!live||!cast[take.mate]||take.mate!==take.s.who)return;
  const {s,d}=take;
  poseState=null;shot=0;
  const warm=!['stepback','quiet'].includes(type)&&!['apart','friend'].includes(opts.bond||usBond(s));
  repeat={type,story,opts};
  moment={type,story,elapsed:0,paused:false,warm,stage:0,who:s.who};
  const image=detail(type);if(image){const next=new Image();next.src=src(image)}
  cueUI();compose();wake();
  if(!story&&!d.short)soundMix.romance(warm);
  if(!d.short&&warm&&playing)soundMix.score33(s.who,d.bg)
 }
 function endMoment(playVoice=false){
  if(!moment)return;
  const ended=moment;moment=null;
  cueUI();
  if(take?.d.short&&playVoice)unspoken.after(ended.type);
  if(take&&!take.d.short)soundMix.release(take.s,ended.story&&playVoice);
  compose()
 }
 function wake(){
  if(!frame){lastT=0;frame=requestAnimationFrame(loop)}
 }
 function loop(ms){
  frame=0;
  if(!live?.isConnected||!take)return;
  if(!document.hidden&&!panel.open&&!moment?.paused){
   const dt=lastT?Math.min(.1,(ms-lastT)*.001):.016;
   rawTime+=dt;
   if(take.d.short)unspoken.tick(dt,reduced());
   if(moment){
    moment.elapsed+=dt;
    const x=moment.elapsed/btLengths[moment.type];
    const stage=x<.18?0:x<.82?1:2;
    if(x>=1)endMoment(true);
    else if(stage!==moment.stage){
     moment.stage=stage;compose();
     if(stage===1&&moment.warm)soundMix.sound(['kiss','peck','forehead'].includes(moment.type)?'heart':'rustle',.25)
    }
   }
   if(poseState&&poseState.until<rawTime){poseState=null;compose()}
   if(walkMode&&direction&&paceUntil>=rawTime){
    const was=travelX;travelX=cap(travelX+dt*direction*.55,-1,1);
    if(was!==travelX){
     if(Math.floor(was*5)!==Math.floor(travelX*5))soundMix.sound('step',.23);
     framePlace()
    }
   }
  }
  lastT=ms;
  if(moment||walkMode||poseState||take.d.short&&unspoken.shot?.entrance&&unspoken.shot.age<2.2)frame=requestAnimationFrame(loop)
 }
 function chooseActor(id){
  if(!live||!take?.d.picker||!cast[id]||id===take.mate)return;
  take.mate=id;shot=0;compose();
  const name=live.querySelector('.btEdges>:last-child');
  if(name){name.innerHTML='<span>'+esc(btNames(id))+'</span>'+connection(take.s,id);name.dataset.a='person:'+id;name.setAttribute('aria-label','View '+btNames(id))}
 }
 function mount(s,d){
  cancelAnimationFrame(frame);frame=0;
  repeat=moment=displayed=poseState=null;
  const first=pending&&pending===s;pending=null;
  travelX=direction=paceUntil=pan=vertical=actionClose=0;walkMode=false;
  live=document.querySelector('.btStage');
  live?.classList.toggle('letterboxed',!!db.bars);
  if(!live||!s){take=null;reopen=false;activeScene='';return}
  const key=(d.short?'short:'+d.bg:'')+s.node+'|'+s.who+'|'+s.first+'|'+s.f.wrap;
  if(key!==activeScene){idx=shot=0;activeScene=key}
  const who=companion(s,d),area=live.querySelector('.btView');
  setPlace(s,d,who);
  if(d.short&&unspoken.shot?.entrance)wake();
  live.querySelectorAll('.btWalk button:not([data-a="pace:done"])').forEach(el=>{
   el.onpointerdown=e=>{el.setPointerCapture?.(e.pointerId);pace(el.dataset.a.split(':')[1])};
   el.onlostpointercapture=el.onpointercancel=el.onpointerup=()=>{paceUntil=rawTime}
  });
  let drag=null;
  area.onpointerdown=e=>{menu(false);drag={x:e.clientX,y:e.clientY,a:pan,b:vertical};area.setPointerCapture?.(e.pointerId)};
  area.onpointermove=e=>{
   if(!drag)return;
   pan=cap(drag.a-(e.clientX-drag.x)/live.clientWidth*2,-1,1);
   vertical=cap(drag.b-(e.clientY-drag.y)/live.clientHeight*2,-1,1);
   framePlace()
  };
  area.onpointerup=area.onpointercancel=()=>drag=null;
  bindPick(document.querySelector('.chooseBeat'));
  if(reopen&&!s.ending&&take)cinemaMode(false);
  if(who===s.who&&!d.picker&&!s.ending&&!d.short){
   const beat=btRomanceBeat(s);
   if(beat&&first)startMoment(beat,true);
   else if(beat&&btRomanceOptions(s,who)[beat]){repeat={type:beat,story:false};cueUI()}
  }
  reopen=false
 }
 function bindPick(box){
  box?.querySelectorAll('.personPick').forEach((el,i)=>{
   el.onpointerenter=el.onfocus=()=>chooseActor(take?.d.options[i]?.person)
  })
 }
 function showBeat(play){
  const area=live.querySelector('.btCinema');
  area.hidden=false;
  idx=cap(idx,0,beats.length);shot=0;
  const {s,d}=take;
  area.innerHTML=cinemaUI(s,d,beats,idx);area.scrollTop=0;bindPick(area);
  compose();
  if(play&&!moment){
   const lines=beats[idx]?.voice||[];
   if(lines.length)soundMix.playBeat(lines);else soundMix.stopVoice();
  }
  const main=area.querySelector('.cinAdvance,.reply,.personPick');
  if(main&&!main.matches('.personPick'))main.focus({preventScroll:true})
 }
 function cinemaMode(play){
  full();
  if(!take||take.s.ending)return;
  cinema=true;live.classList.add('cinema');beats=cinemaBeats(take.s,take.d);
  live.querySelector('.cinLaunch span').textContent='Exit';
  live.querySelector('.cinLaunch').setAttribute('aria-label','Exit Cinema');
  showBeat(play)
 }
 function move(type,strength=1,seconds=2.9){
  endMoment();poseState={type,strength,until:rawTime+seconds};
  compose();wake()
 }
 async function fourPrint(choice){
  if(!live||!take||take.d.bg!=='portraits')return;
  try{return await btMakePrint(take.s,take.d,take.mate,{strip:true,choice})}
  catch{toast('Couldn’t load the photos. Try again.')}
 }
 async function photo(){
  if(!live||!take)return;
  const set=live,number=++recording,activity=!!dateReturn;
  const {s,d,mate}=take,{mode,insert,portrait,pose}=displayed||plan();
  const currentDate=activity?dateReturn:null,currentBeat=unspoken.shot?.phase;
  set.classList.remove('flash');
  if(!reduced()){void set.offsetWidth;set.classList.add('flash')}
  if(!activity)soundMix.sound('shutter');
  try{
   const request=btMakePrint(s,d,mate,{mode,insert,pose:moment?.type||pose,portrait,aspect:cap(set.clientWidth/set.clientHeight,.6,2.1)});
   if(currentDate)currentDate.print=request;
   const url=await request;
   if(number!==recording||set!==live||!live.isConnected||panel.open||dateReturn!==currentDate||unspoken.shot?.phase!==currentBeat)return;
   lastPhoto=url;
   if(!activity)showImage()
  }catch{if(live===set)toast('Couldn’t load the photo. Try again.')}
 }
 function showImage(){
  if(!lastPhoto)return;
  panelUI('picture','From your camera','<img class="snapshotView" src="'+lastPhoto+'" alt="A moment from the story"><a class="primary fill photoSave" download="Between-Takes-'+take.d.bg+'.jpg" href="'+lastPhoto+'">'+icon('save',18)+' Save photo</a>','gallery');
 }
 function gestures(){
  const allowed=btRomanceOptions(take.s,take.mate);
  const options={wave:'Wave',dance:'Dance',walk:'Walk',photo:'Pose'};
  if(allowed.heart)options.heart='Send a heart';
  if(allowed.hold)options.hold='Hold hands';
  if(allowed.hug)options.hug='Hug';
  if(allowed.kiss)options.kiss='Kiss';
  if(take.mate===take.s.who&&cast[take.mate]){
   const more=usOptions(take.s);
   for(const k of ['gaze','quiet','closer','stroll','cheek','signature','peck','forehead','backhug','stepback']){
    if(more[k])options[k]=k==='signature'?usSign[take.mate]:usLabels[k]
   }
  }
  return options
 }
 function menu(show){
  const box=live?.querySelector('.btMoves');if(!box)return;
  box.hidden=!show;live.classList.toggle('choosing',show);
  live.querySelector('[data-a=interact]')?.setAttribute('aria-expanded',String(show));
  if(!show){box.innerHTML='';return}
  box.innerHTML=(view==='game'&&gifting.canGive(run.s,scene(run.s))?gifting.button():'')+Object.entries(gestures()).map(([k,name])=>B('pose:'+k,icon(({dance:'music',photo:'camera',walk:'arrow',heart:'heart',hold:'heart',hug:'heart',kiss:'heart'})[k]||'spark',15)+name)).join('')+I('cancelPose','Close gestures','close');
  box.querySelector('button').focus({preventScroll:true})
 }
 function behindStage(inert){
  for(const el of live?.parentElement?.children||[])if(el!==live)el.inert=inert
 }
 function full(){
  if(!screenActive)previousY=scrollY;
  behindStage(true);screenActive=true;live.classList.add('immersive');document.body.classList.add('onStage');compose()
 }
 function walk(){
  if(walkMode||!live||!take?.mate||take.d.picker||take.s.ending)return;
  walkReturn=cinema;full();walkMode=true;shot=0;live.classList.add('walking');live.querySelector('.btWalk').hidden=false;
  pan=vertical=0;
  move('walk',1,Infinity);direction=1;paceUntil=rawTime+.77
 }
 function pace(v){
  if(v==='done'){exit();return}
  if(!walkMode)return;
  direction=v==='left'?-1:1;paceUntil=Infinity
 }
 const keys={a:'left',d:'right',arrowleft:'left',arrowright:'right'};
 function keydown(e){
  if(!live||!take||take.d.short||activityCleanup||panel.open||e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return false;
  if(e.key==='Escape'&&live.classList.contains('choosing')){menu(false);live.querySelector('[data-a=interact]')?.focus();return true}
  if(cinema&&!walkMode&&!live.classList.contains('choosing')){
   if(e.key==='Escape'){exit();return true}
   if(/^[1-6]$/.test(e.key)&&idx===beats.length){if(!e.repeat)choose(Number(e.key)-1);return true}
   if((e.key===' '||e.key==='Enter')&&idx<beats.length&&(!e.target.matches('button')||e.target.matches('.cinAdvance'))){
    if(!e.repeat)action('beat','next');e.preventDefault();return true
   }
  }
  const side=keys[e.key.toLowerCase()];if(!side||!live.querySelector('[data-a=interact]'))return false;
  menu(false);walk();pace(side);e.preventDefault();return true
 }
 document.addEventListener('keyup',e=>{if(keys[e.key.toLowerCase()])paceUntil=rawTime});
 window.addEventListener('blur',()=>paceUntil=rawTime);
 function exit(remount=false){
  const rewind=walkReturn&&!remount;
  reopen=remount&&cinema;walkReturn=false;cinema=false;
  if(live){
   live.classList.remove('cinema');const slot=live.querySelector('.btCinema');
   slot.hidden=true;slot.innerHTML='';live.querySelector('.cinLaunch span').textContent=take?.s.ending?'Full':'Cinema';
   live.querySelector('.cinLaunch').setAttribute('aria-label','View scene full screen');
  }
  menu(false);if(live){live.querySelector('.btWalk').hidden=true;live.classList.remove('walking')}
  walkMode=false;travelX=direction=paceUntil=0;framePlace();
  
  if(dateReturn){
   const {s,d,mate}=dateReturn;dateReturn=null;
   soundMix.dateMix(s,d.bg,0);setPlace(s,d,mate)
  }
  activityCleanup?.();activityCleanup=null;poseState=null;actionClose=0;screenActive=false;
  behindStage(false);live?.classList.remove('immersive','onDate');document.body.classList.remove('onStage');
  if(live)live.querySelector('.actMount').innerHTML='';
  window.scrollTo(0,previousY);compose();if(rewind)cinemaMode(false)
 }
 function date(){
  if(activityCleanup||!live)return;
  const s=run.s,ep=scene(s).ep;
  if(!btActivityTitle(s,ep))return;
  endMoment();
  if(!screenActive)previousY=scrollY;
  const d=scene(s),mate=take?.mate||companion(s,d);
  // A return to the rainy alley is possible even after the date moves indoors.
  const place=[null,'roof','alley','studio','river','pier','market','hotel','cinema','tracks','beach','inn','booth','inn','inn','beach','tracks'][ep];
  poseState=null;pan=vertical=0;dateReturn={s,d,mate};setPlace(s,{...d,bg:place},mate);soundMix.dateMix(s,place,ep);
  walkReturn=cinema;screenActive=true;shot=0;lastPhoto=null;
  behindStage(true);live.classList.add('onDate','immersive');document.body.classList.add('onStage');compose();
  const finish=async text=>{
   const active=dateReturn;
   if(active?.print)await active.print.catch(()=>null);
   if(!active||active!==dateReturn)return;
   exit();
   if(s!==run.s)return;
   const flag=btAction(s);
   if(!s.f[flag]){
    const x=copy(s),actor=d.picker?null:mate;
    run.trail.push({s,label:'Together · '+btActivities[ep][0]});
    x.f[flag]=true;
    if(actor&&cast[actor]&&actor===s.who){
     const m=bondOf(s,actor);m.a=limitBond(m.a+1);x.r[actor]=m;x.gain='Affection +1';
    }else{x.career++;x.gain='Career +1'}
    x.last=text||btActivities[ep][1];run.s=x;persist();paint();toast(x.gain);
   }else toast('Moment replayed');
   if(lastPhoto)showImage()
  };
  activityCleanup=startActivity(s,ep,live,{pose:(key,v=1)=>move(key,v,2.1),approach:f=>{actionClose=cap(f);compose()},sound:k=>soundMix.sound(k),photo,finish,cancel:exit})||(()=>{});
 }
 function action(k,v){
  if(!live)return;
  if(k==='beat'&&cinema){
   endMoment();idx+=v==='prev'?-1:1;showBeat(true);return
  }
  if(k==='interact'){menu(live.querySelector('.btMoves').hidden);return}
  menu(false);
  if(k==='cancelPose'){live.querySelector('[data-a=interact]')?.focus({preventScroll:true});return}
  if(k==='pace'){
   if(v==='done')return exit();
   if(walkMode&&paceUntil!==Infinity){direction=v==='left'?-1:1;paceUntil=rawTime+.21}
   return
  }
  if(k==='moment'&&repeat){
   if(moment){moment.paused=!moment.paused;cueUI()}
   else startMoment(repeat.type,false,repeat.opts);
   return
  }
  if(k==='perform')date();
  if(k==='snapshot')photo();
  if(k==='lens'){
   endMoment();poseState=null;
   const options=cast[take.mate]?['pair','lead','place']:['me','place'];
   const next=options[(options.indexOf(displayed.mode)+1)%options.length];
   shot=next==='place'?2:next==='pair'?3:1;
   pan=vertical=0;framePlace();compose();
   toast(({pair:'Together',lead:btNames(take.mate),place:locations[take.d.bg],me:take.s.p.name})[next])
  }
  if(k==='wide'){
   if(screenActive)exit();else cinemaMode(true)
  }
  if(k==='pose'&&take&&Object.keys(gestures()).includes(v)){
   if(v==='walk')return walk();
   if(btLengths[v])startMoment(v);
   else{move(v,1,['dance','photo'].includes(v)?6:3.1);soundMix.sound(v==='heart'?'heart':'chime',.32)}
   live.querySelector('[data-a=interact]')?.focus({preventScroll:true});
  }
 }
 return {mount,action,prepare,endMoment,startMoment,photo,fourPrint,refresh:compose,get ready(){return !!take},keydown,get moment(){return moment},voice:()=>cinema?beats[idx]?.voice||[]:null,get busy(){return !!activityCleanup},get full(){return screenActive},exit}
})();

// Activities are optional. Only the stage bridge can award a result or take a picture.
const btActivities=[
 null,
 ['Rooftop dance','You found the beat together.'],
 ['Share an umbrella','You made room under the umbrella.'],
 ['Studio portrait','You caught a candid moment on set.'],
 ['Trace the stars','You traced a constellation above the Han.'],
 ['Pilot the ferry','You steered past every buoy.'],
 ['Serve supper','You shared a late supper under the lanterns.'],
 ['Pour the tea','You poured two cups by the window.'],
 ['Open the curtain','You opened the cinema for the premiere.'],
 ['Walk together','You fell into step on the platform.'],
 ['Match the shells','You found three pairs in the sand.'],
 ['Light the windows','You lit every room at the inn.'],
 ['Cut the film','You put the frames back in order.'],
 ['Light the candles','You brought a little light into the storm.'],
 ['Play the bells','You answered the morning bells.'],
 ['Beach portrait','You caught the last light by the sea.'],
 ['Wave goodbye','You waved until the train disappeared.']
];
function btActivityTitle(s,ep){return s.node==='end'?'':btActivities[ep]?.[0]||''}
function startActivity(s,ep,host,bridge){
 const title=btActivityTitle(s,ep);
 if(!title)return;
 const mount=host.matches('.actMount')?host:host.querySelector('.actMount');
 const root=document.createElement('section'),controller=new AbortController();
 const reduced=db.still||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const on=(el,event,fn,opts={})=>el.addEventListener(event,fn,{...opts,signal:controller.signal});
 const find=selector=>root.querySelector(selector);
 const btn=(key,text,cl='',attrs='')=>'<button type="button" class="'+cl+'" data-act="'+key+'" '+attrs+'>'+text+'</button>';
 const svg=(path,view='0 0 24 24')=>'<svg aria-hidden="true" viewBox="'+view+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>';
 const pose=(name,force=1)=>bridge.pose(name,force),sound=name=>bridge.sound(name);
 let raf,timer,press,keys,complete=false,closed=false;
 root.className='btAct btAct'+ep;
 root.setAttribute('role','group');
 root.setAttribute('aria-label',title);
 root.innerHTML='<div class="actTop"><div><small>Episode '+pad(ep)+'</small><b>'+title+'</b></div>'+
  btn('exit',icon('close',22),'actExit','aria-label="Back to story" title="Back to story"')+'</div>'+
  '<div class="actProp" aria-hidden="true"></div><div class="actPanel"><div class="actInfo"><span role="status"></span><b></b></div><div class="actHands"></div></div>';
 mount.append(root);
 const hands=find('.actHands'),prop=find('.actProp'),note=find('[role=status]'),count=find('.actInfo b');
 const hint=(line,n='')=>{note.textContent=line;count.textContent=n};
 const score=(n,total)=>n+' / '+total;
 const clamp=x=>Math.max(0,Math.min(1,x));
 const cleanup=()=>{
  if(closed)return;
  closed=true;
  cancelAnimationFrame(raf);clearTimeout(timer);controller.abort();root.remove();
 };
 const cancel=()=>{
  if(complete||closed)return;
  cleanup();bridge.cancel();
 };
 const win=(gesture='wave')=>{
  if(complete||closed)return;
  complete=true;cancelAnimationFrame(raf);clearTimeout(timer);
  if(gesture)pose(gesture);
  sound('chime');
  const result=btActivities[ep][1];
  root.classList.add('actWon');
  hands.inert=true;
  hint(result,'✓');
  timer=setTimeout(()=>{cleanup();bridge.finish(result)},reduced?320:1080);
 };
 const nextFrame=fn=>{
  const draw=t=>{if(closed||complete)return;fn(t);if(!complete)raf=requestAnimationFrame(draw)};
  raf=requestAnimationFrame(draw);
 };
 on(root,'click',ev=>{
  const key=ev.target.closest('[data-act]')?.dataset.act;
  if(!key||complete)return;
  ev.stopPropagation();
  if(key==='exit')cancel();else press?.(key);
 });
 on(document,'keydown',ev=>{
  if(closed||ev.ctrlKey||ev.altKey||ev.metaKey)return;
  if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();cancel();return}
  if(complete){ev.stopPropagation();return}
  if(ev.key==='Tab'){
   const list=[...root.querySelectorAll('button:enabled,input:enabled')],i=list.indexOf(document.activeElement);
   if(i<0||(!ev.shiftKey&&i===list.length-1)||(ev.shiftKey&&!i)){
    ev.preventDefault();list[ev.shiftKey?list.length-1:0].focus({preventScroll:true});
   }
   return;
  }
  if(ev.key.startsWith('Arrow')||/^[0-9]$/.test(ev.key)){
   ev.stopPropagation();
   if(keys&&!ev.repeat){ev.preventDefault();keys(ev.key)}
  }
 },{capture:true});
 on(root,'keydown',ev=>ev.stopPropagation());
 // Point, tap or drag. Capturing the pointer keeps the gesture intact at the edge.
 function drag(el,start,move,release){
  let active;
  on(el,'pointerdown',ev=>{
   if(complete||active!=null||ev.button!==0||start(ev)===false)return;
   active=ev.pointerId;el.setPointerCapture(active);ev.preventDefault();
  });
  on(el,'pointermove',ev=>{if(active===ev.pointerId&&!complete)move(ev)});
  for(const name of ['pointerup','lostpointercapture'])on(el,name,ev=>{
   if(active!==ev.pointerId)return;
   active=null;
   if(!complete)release?.(ev,name==='pointerup');
  });
 }
 function focus(){(hands.querySelector('button:enabled,input')||find('.actExit')).focus({preventScroll:true})}
 // A bouncing marker, with manual positioning when motion is reduced.
 function timing(){
  const photo=ep!==1,beach=ep===15,total=photo?1:5,width=photo?14:16;
  let n=0,value=0,center=photo?51:62,started=performance.now(),selected=beach?'wave':'think';
  const label=photo?'Take photo':'Step';
  const prompt=photo?'Pick a pose. Shoot inside the gold frame.':'Step on the gold beat five times.';
  if(photo){
   prop.innerHTML='<div class="actViewfinder"></div>';
   pose(selected);
  }
  const poses=beach?[['wave','Wave'],['dance','Spin'],['lean','Lean']]:[['think','Candid'],['wave','Wave'],['photo','Camera']];
  hands.innerHTML=(photo?'<div class="actLine">'+poses.map(([id,text])=>btn(id,text,'actPose','aria-pressed="'+(selected===id)+'"')).join('')+'</div>':'')+
   '<div class="actTrack"><i></i><b></b>'+(reduced?'<input type="range" min="0" max="100" value="0" aria-label="Move to the gold zone">':'')+'</div>'+
   btn('hit',icon(photo?'camera':'music',19)+label,'actMain');
  const mark=find('.actTrack b'),zone=find('.actTrack i');
  function guide(){
   zone.style.width=(width*2)+'%';zone.style.left=(center-width)+'%';
   hint(reduced?'Slide to '+center+'%, then '+label.toLowerCase()+'.':prompt,photo?'':score(n,total));
  }
  guide();
  if(reduced)on(find('input'),'input',ev=>{
   value=Number(ev.target.value);mark.style.left=value+'%';count.textContent=value+'%';
  });
  else nextFrame(t=>{
   value=50-48*Math.cos((t-started)/(photo?475:395));
   mark.style.left=value+'%';
  });
  press=k=>{
   if(k!=='hit'){
    selected=k;pose(k);sound('click');
    hands.querySelectorAll('.actPose').forEach(el=>el.setAttribute('aria-pressed',el.dataset.act===k));
    return;
   }
   if(Math.abs(value-center)>width){
    sound('click');hint(reduced?'Aim for '+center+'%.':photo?'Wait for the marker to enter the gold frame.':'Just off beat. Try the next pass.',photo?'':score(n,total));return;
   }
   if(photo){
    sound('shutter');bridge.photo();win(null);return;
   }
   pose('dance');sound('ping');bridge.approach(.18+.09*n);
   if(++n===total){win('dance');return}
   center=[62,31,72,37,66][n];guide();
  };
 }
 function umbrella(){
  prop.innerHTML=svg('<path d="M7 72Q23 3 155 3Q287 3 303 72Q266 53 230 72Q192 53 155 72Q115 53 80 72Q44 53 7 72Z" fill="#643552"/><path d="M80 72Q84 16 155 3Q223 15 230 72M155 3V72M155 3V0"/>','0 0 310 76');
  prop.firstChild.setAttribute('preserveAspectRatio','none');
  hands.innerHTML='<div class="actLift">'+btn('lift','↑','actLiftKey','aria-label="Lift umbrella"')+'</div>';
  hint('Swipe up or tap the arrow.');
  let value=0,origin,initial;
  const set=v=>{
   value=clamp(v);
   prop.style.setProperty('--open',.15+.85*value);
   find('.actLiftKey').style.bottom=(value*54)+'px';
   bridge.approach(.7*value);pose('reach',.25+.75*value);
   count.textContent=Math.round(100*value)+'%';
   if(value>=.99)win('lean');
  };
  const b=find('.actLiftKey');
  drag(b,ev=>{origin=ev.clientY;initial=value;sound('rustle')},ev=>set(initial+(origin-ev.clientY)/78),
   (ev,ok)=>{if(ok&&Math.abs(ev.clientY-origin)<8)set(initial+.34)});
  on(b,'click',ev=>{if(!ev.detail&&!complete)set(value+.34)});keys=k=>{if(k==='ArrowUp')set(value+.34)};
  set(0);
 }
 function stars(){
  const points=[[7,72],[27,19],[50,64],[70,15],[93,68]];
  let index=0;
  hint('Join the stars from 1 to 5.',score(0,5));
  prop.innerHTML='<div class="actConstellation">'+svg('<polyline vector-effect="non-scaling-stroke" points=""/>','0 0 100 100')+
    points.map(([x,y])=>'<i style="left:'+x+'%;top:'+y+'%">'+icon('star',21)+'</i>').join('')+'</div>';
  find('.actConstellation svg').setAttribute('preserveAspectRatio','none');
  hands.innerHTML='<div class="actSky">'+svg('<polyline vector-effect="non-scaling-stroke" points=""/>','0 0 100 100')+
    points.map(([x,y],i)=>btn(i+1,i+1,'actStar','style="left:'+x+'%;top:'+y+'%"')).join('')+'</div>';
  find('.actSky svg').setAttribute('preserveAspectRatio','none');
  press=k=>{
   if(+k!==index+1)return;
   index++;sound('ping');pose('reach',.55+index*.09);
   find('[data-act="'+k+'"]').classList.add('actLit');
   root.querySelectorAll('polyline').forEach(line=>line.setAttribute('points',points.slice(0,index).map(p=>p.join(',')).join(' ')));
   find('.actConstellation').children[index].classList.add('lit');
   count.textContent=score(index,5);
   if(index===5)win('wave');
  };
  const follow=ev=>{
   const el=find('[data-act="'+(index+1)+'"]');
   if(!el)return;
   const box=el.getBoundingClientRect();
   if(Math.hypot(box.x+box.width/2-ev.clientX,box.y+box.height/2-ev.clientY)<29)press(index+1);
  };
  drag(find('.actSky'),follow,follow);keys=press;
 }
 function ferry(){
  const targets=[.24,.78,.42,.65],boat=svg('<path d="m2 13 5 7h10l5-7H2Zm10-9L5 13h7V4l7 9" fill="#604263"/>');
  let i=0,x=.5;
  hint('Steer the boat between each pair of buoys.',score(0,4));
  hands.innerHTML='<div class="actWater"><i></i><b>'+boat+'</b></div><div class="actLine">'+btn('left','← Port')+btn('right','Starboard →')+'</div>';
  const spot=find('.actWater i'),ship=find('.actWater b'),water=find('.actWater');
  function show(){ship.style.left=(x*100)+'%';spot.style.left=(targets[i]*100)+'%'}
  function steer(v){
   x=Math.min(.91,Math.max(.09,v));
   show();
   if(Math.abs(x-targets[i])>.09)return;
   sound('ping');pose('wave');count.textContent=score(++i,4);
   if(i===4)win();else show();
  }
  const sail=ev=>{const box=water.getBoundingClientRect();steer((ev.clientX-box.x)/box.width)};
  drag(water,sail,sail);
  press=k=>steer(x+(k==='left'?-.1:.1));
  keys=k=>{if(k==='ArrowLeft'||k==='ArrowRight')press(k==='ArrowLeft'?'left':'right')};
  if(!reduced)nextFrame(t=>{ship.style.transform='translate(-50%,'+(2*Math.sin(t/300))+'px)'});
  show();
 }
 function supper(){
  const names=['Rice','Greens','Soup'],orders=[[2,0],[1,2],[0,1]];
  let round=0;
  hands.innerHTML='<div class="actLine actDishes">'+names.map((n,i)=>btn(i,svg('<path d="M3 11h18q-1 8-9 8t-9-8ZM9 20h6M9 8Q6 6 9 4m4 4q-3-2 0-5m4 5q-3-2 0-4"/>')+n)).join('')+'</div><div class="actLine actPlates">'+btn(0,'','actPlate')+btn(1,'','actPlate')+'</div>';
  let selected=null,served=[];
  const dishes=[...hands.querySelectorAll('.actDishes button')],plates=[...hands.querySelectorAll('.actPlate')];
  function order(){
   served=[];selected=null;
   hint('Pick a dish, then serve the matching bowl.',score(round,3));
   plates.forEach((b,i)=>{b.classList.remove('actLit');b.textContent=names[orders[round][i]]});
  }
  function choose(i){selected=i;dishes.forEach((b,j)=>b.classList.toggle('actLit',j===i));pose('reach');sound('click')}
  function serve(i){
   if(served.includes(i))return;
   if(selected!==orders[round][i]){hint('Pick '+names[orders[round][i]].toLowerCase()+' for that bowl.',score(round,3));return}
   served.push(i);plates[i].textContent='✓ '+names[selected];plates[i].classList.add('actLit');sound('cup');pose('reach');bridge.approach(.12*(round*2+served.length));
   dishes[selected].classList.remove('actLit');selected=null;
   if(served.length===2){if(++round===3)win('lean');else order()}
  }
  const hover=ev=>plates.findIndex(b=>b.contains(document.elementFromPoint(ev.clientX,ev.clientY)));
  dishes.forEach((b,i)=>{
   drag(b,()=>choose(i),ev=>plates.forEach((p,j)=>p.classList.toggle('actOver',hover(ev)===j)),
    (ev,ok)=>{plates.forEach(p=>p.classList.remove('actOver'));const j=hover(ev);if(ok&&j>=0)serve(j)});
   on(b,'click',ev=>{if(!ev.detail&&!complete)choose(i)});
  });
  plates.forEach((b,i)=>on(b,'click',()=>{if(!complete)serve(i)}));
  order();
 }
 function tea(){
  let cup=0,level=0,started=null,base=0;
  const targets=[.55,.8];
  hint(reduced?'Tap to fill both cups to the gold line.':'Hold to pour. Release at each gold line.',score(0,2));
  hands.innerHTML='<div class="actCups">'+targets.map(v=>'<span><b></b><i style="bottom:'+v*100+'%"></i></span>').join('')+'</div>'+btn('pour','Pour tea','actMain');
  const b=find('.actMain'),fills=hands.querySelectorAll('.actCups b');
  const draw=()=>{fills[cup].style.height=level*100+'%'};
  function begin(){
   if(started!==null||complete)return false;
   started=performance.now();base=level;pose('reach');sound('cup');
  }
  function release(){
   if(started===null||complete)return;
   started=null;
   if(Math.abs(level-targets[cup])<=.105){
    sound('ping');level=targets[cup];draw();level=0;
    if(++cup===2){win('lean');return}
    hint('Now fill the second cup.',score(1,2));
   }else if(level>targets[cup]){level=0;draw();hint('A little too much. Pour again.',score(cup,2))}
   else hint('A little more tea.',score(cup,2));
  }
  if(reduced){
   press=()=>{begin();level+=.1;draw();release()};
   return;
  }
  drag(b,begin,()=>{},release);
  on(b,'keydown',ev=>{if(ev.key===' '||ev.key==='Enter'){ev.preventDefault();if(!ev.repeat)begin()}});
  on(b,'keyup',ev=>{if(ev.key===' '||ev.key==='Enter')release()});
  on(b,'blur',release);
  nextFrame(t=>{if(started===null)return;level=clamp(base+(t-started)/1700);draw();if(level>=1)release()});
 }
 function sweep(){
  const curtain=ep===8,total=curtain?2:4;
  let n=0,origin,dir=-1;
  if(curtain)prop.innerHTML='<i></i><i></i>';
  hands.innerHTML='<div class="actLine actSlide">'+btn('left','←','', 'aria-label="Left"')+btn('right','→','','aria-label="Right"')+'</div>';
  const guide=()=>{
   hint(curtain?'Pull each curtain to the side.':'Wave left and right as the train leaves.',score(n,total));
   hands.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('actLit',i===n%2));
  };
  press=k=>{
   if((k==='left'?-1:1)!==dir)return;
   if(curtain)prop.children[n].classList.add('actOpen');
   sound('rustle');pose(curtain?'reach':'wave',dir===-1?.6:1);dir=-dir;
   if(++n===total)win();else guide();
  };
  drag(find('.actSlide'),ev=>{origin=ev.clientX},()=>{},(ev,ok)=>{
   if(!ok)return;
   const dx=ev.clientX-origin;
   if(Math.abs(dx)>25)press(dx<0?'left':'right');
   else if(Math.abs(dx)<9){const k=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('button')?.dataset.act;if(k==='left'||k==='right')press(k)}
  });
  keys=k=>{if(k==='ArrowLeft'||k==='ArrowRight')press(k==='ArrowLeft'?'left':'right')};
  guide();
 }
 function walk(){
  const steps=[0,1,0,1,1,0,1,0];let n=0;
  const foot=svg('<path d="M9 15Q4 6 10 3Q17 1 16 10L15 15ZM10 18H15V20Q12 23 10 20Z"/>');
  hands.innerHTML='<div class="actPath">'+steps.map(v=>'<i>'+(v?'R':'L')+'</i>').join('')+'</div><div class="actLine">'+btn('left',foot+'Left')+btn('right',foot+'Right')+'</div>';
  hint('Follow the footsteps. Watch the double step.',score(n,steps.length));
  press=k=>{
   if(steps[n]!==Number(k==='right')){hint('Next foot · '+(steps[n]?'Right':'Left'),score(n,steps.length));return}
   find('.actPath').children[n++].classList.add('actLit');
   pose('walk');sound('click');bridge.approach(.7*n/steps.length);
   count.textContent=score(n,steps.length);
   if(n===steps.length)win('wave');
  };
  keys=k=>{if(k==='ArrowLeft'||k==='ArrowRight')press(k==='ArrowLeft'?'left':'right')};
 }
 function shells(){
  const shell=svg('<path d="M8 20 2 9Q3 5 7 6Q12 0 17 6Q21 5 22 9L16 20ZM7 6l3 13m7-13-3 13M12 4v15"/>');
  const shapes=[icon('star',24),icon('heart',24),shell];
  const cards=[0,1,2,0,1,2];
  for(let i=5;i>0;i--){const j=Math.floor(Math.random()*(i+1));[cards[i],cards[j]]=[cards[j],cards[i]]}
  let first=null,pairs=0,busy=false;
  hands.innerHTML='<div class="actGrid">'+cards.map((v,i)=>btn(i,'?','','aria-label="Shell '+(i+1)+'"')).join('')+'</div>';
  const all=[...hands.querySelectorAll('button')];
  hint('Turn over the shells to find three pairs.',score(0,3));
  press=k=>{
   const i=+k,b=all[i];
   if(busy||first===i||b.disabled)return;
   b.innerHTML=shapes[cards[i]];b.setAttribute('aria-label',['Star','Heart','Shell'][cards[i]]);
   sound('click');pose('reach');
   if(first===null){first=i;return}
   const a=all[first];
   if(cards[first]===cards[i]){
    for(const el of [a,b]){el.classList.add('actLit');el.disabled=true}
    first=null;sound('ping');count.textContent=score(++pairs,3);
    if(pairs===3)win();else focus();
   }else{
    busy=true;
    timer=setTimeout(()=>{for(const el of [a,b]){el.textContent='?';el.setAttribute('aria-label','Shell '+(+el.dataset.act+1))}first=null;busy=false},700);
   }
  };
 }
 function windows(){
  // Flipping the top row solves the initial board. Each extra move can be
  // undone in any order, so the hint stays valid after arbitrary switches.
  let remaining=7,moves=0;
  const cells=[true,false,true,false,false,false];
  hands.innerHTML='<div class="actGrid actWindows">'+cells.map((_,i)=>btn(i,svg('<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 13h16"/>'),'','aria-label="Window '+(i+1)+'"')).join('')+'</div>';
  const all=hands.querySelectorAll('button');
  function show(){
   const lit=cells.filter(Boolean).length;
   const next=moves>=5?cells.findIndex((v,i)=>remaining&(1<<i)):-1;
   hint(next<0?'Light every window. Each switch flips its neighbors too.':'Try window '+(next+1)+'. Follow the pink outline.',score(lit,6));
   all.forEach((b,i)=>{
    b.classList.toggle('actSuggestion',i===next);
    b.classList.toggle('actLit',cells[i]);b.setAttribute('aria-pressed',cells[i]);
   });
   if(lit===6)win();
  }
  press=k=>{
   const i=+k;
   moves++;remaining^=1<<i;
   for(let j=0;j<6;j++)if(Math.abs(i%3-j%3)+Math.abs((i/3|0)-(j/3|0))<=1)cells[j]=!cells[j];
   sound('click');pose('reach');show();
  };
  show();
 }
 function splice(){
  const frames=[3,1,4,2];let first=null;
  hands.innerHTML='<div class="actLine actFilm">'+frames.map((v,i)=>btn(i,v)).join('')+'</div>';
  const buttons=hands.querySelectorAll('button');
  hint('Pick two frames to swap. Put the film in order from 1 to 4.');
  press=k=>{
   const i=+k;
   if(first===null){first=i;buttons[i].classList.add('actLit');pose('think');sound('click');return}
   [frames[first],frames[i]]=[frames[i],frames[first]];
   buttons.forEach((b,j)=>{b.textContent=frames[j];b.classList.remove('actLit')});
   first=null;sound('rustle');pose('reach');
   if(frames.every((v,j)=>v===j+1))win();
  };
 }
 function candles(){
  const flames=svg('<path d="M11 3Q13 7 8 11Q3 21 12 22Q22 21 16 11Q16 15 14 15Q17 10 11 3Z" fill="currentColor"/>');
  hands.innerHTML='<div class="actLine actCandles">'+[0,1,2].map(i=>btn(i,flames+'<i></i>','','aria-label="Candle '+(i+1)+'"')).join('')+'</div>';
  const buttons=hands.querySelectorAll('button'),heat=[0,0,0];
  let held=null,last=0;
  hint('Hold each wick until the flame catches.',score(0,3));
  const begin=i=>{if(heat[i]===1||complete)return;held=i;last=performance.now();pose('reach');sound('rustle')};
  const release=()=>{held=null};
  buttons.forEach((b,i)=>{
   drag(b,()=>begin(i),()=>{},release);
   on(b,'keydown',ev=>{if(!ev.repeat&&(ev.key===' '||ev.key==='Enter'))begin(i)});
   on(b,'keyup',release);on(b,'blur',release);
  });
  nextFrame(t=>{
   if(held===null)return;
   const i=held;
   heat[i]=clamp(heat[i]+Math.max(0,t-last)/850);last=t;
   buttons[i].style.setProperty('--heat',heat[i]);
   if(heat[i]<1)return;
   release();sound('ping');buttons[i].classList.add('actLit');
   buttons[i].setAttribute('aria-label','Candle '+(i+1)+' lit');
   const n=heat.filter(v=>v===1).length;
   prop.style.opacity=n/3;
   count.textContent=score(n,3);
   if(n===3)win('lean');
  });
 }
 function bells(){
  const song=[1,3,2,1,2],chords=['heart','chime','ping'];
  let i=0,length=3,busy=false;
  hands.innerHTML='<div class="actLine">'+chords.map((_,j)=>btn(j+1,icon('music',20)+(j+1))).join('')+'</div>'+btn('again','Play pattern','actMain');
  const pads=hands.querySelectorAll('.actLine button');
  function ring(v){
   pads.forEach((b,j)=>b.classList.toggle('actLit',v===j+1));
   if(v)sound(chords[v-1]);
  }
  function show(){
   busy=true;i=0;let step=0;
   hint('Listen and watch the bells.',score(length-3,3));
   const play=()=>{
    if(step===length){busy=false;ring(0);hint('Play those '+length+' bells back.',score(0,length));return}
    ring(song[step++]);timer=setTimeout(()=>{ring(0);timer=setTimeout(play,140)},520);
   };
   play();
  }
  hint('Play the pattern, then repeat it.');
  let heard=false;
  press=k=>{
   if(busy)return;
   if(k==='again'||!heard){heard=true;show();return}
   ring(+k);
   if(+k!==song[i]){i=0;hint('Try again. Tap Play pattern for a reminder.',score(0,length));return}
   pose('dance');count.textContent=score(++i,length);
   if(i!==length)return;
   if(length===5){win('dance');return}
   length++;busy=true;timer=setTimeout(show,600);
  };
  keys=k=>{if(/^[1-3]$/.test(k))press(k)};
 }
 [null,timing,umbrella,timing,stars,ferry,supper,tea,sweep,walk,shells,windows,splice,candles,bells,timing,sweep][ep]();
 focus();
 return cleanup;
}

const giftLines = {
  jiho: {
    peonies: [
      'Jiho buries his face in the pink peonies. “How long can I hide in here before you notice I’m blushing?”',
      'I put the peonies in my biggest acting trophy. Finally found a use for that thing.'
    ],
    rose: [
      'Jiho takes the rose with a deep curtain call bow. Halfway back up he whispers, “I’ve always wanted to do that.”',
      'I pressed the rose in my first script. It fits right over the part where I forgot my line.'
    ],
    jasmine: [
      'Jiho cups the jasmine pot in both hands and gives the smallest white flower a very serious introduction.',
      'I read tomorrow’s lines to the jasmine. Tough crowd, but we got through the whole scene.'
    ],
    bus: [
      'Jiho drives the little yellow bus across his palm and stops at his thumb. “This is where Grandma waits for me.”',
      'I put her spare key on the bus. Grandma wants to know if you’re free for lunch.'
    ],
    moon: [
      'Jiho traces the crescent with his thumb. “Can I use the first page for things I’m too nervous to say out loud?”',
      'I wrote a whole page, tore it out and tried again. Thanks for a really good day.'
    ],
    film: [
      'Jiho turns the roll of film over in his hand. “I get to be on the other side of the camera for once?”',
      'I took a picture of the crew laughing at lunch. I can still hear it.'
    ],
    silk: [
      'Jiho slips a folded receipt into the red silk wallet and offers it back like a conductor checking tickets.',
      'I found my ticket from the trip to my first audition. It’s safe in the red wallet now.'
    ],
    sweets: [
      'Jiho lines up the two strawberry macarons like a pair of eyes and gives the box a stern voice. “You’re late.”',
      'I ate mine in one bite. I’ve been finding pink crumbs in my collar ever since.'
    ],
    tape: [
      'Jiho holds the pink cassette to his ear. “Please tell me there’s a song on here I can actually sing.”',
      'I practiced track two in the shower. You’ll have to take the high notes.'
    ]
  },
  mira: {
    peonies: [
      'Mira turns the bouquet until one small bud peeks out from the pink petals. “That one’s about to steal the scene.”',
      'I stayed up writing and caught the little one opening. You should see it now.'
    ],
    rose: [
      'Mira holds the rose like a microphone and interviews you in her most scandalized voice. “Why me, of all people?”',
      'I wrote a scene about a woman who buys herself a red rose. She buys the whole shop by page four.'
    ],
    jasmine: [
      'Mira leans in to smell the white jasmine. “There was one of these outside my dressing room when I was little.”',
      'I set it by the mirror. I remembered the name of the woman who taught me to do my own hair.'
    ],
    bus: [
      'Mira tilts the little yellow bus toward the light. “Pick a window and I’ll tell you who’s running away.”',
      'I gave the driver a story too. He’s taking the long way home to finish his audiobook.'
    ],
    moon: [
      'Mira fits her fingertip into the crescent on the cover. On the first page, in very careful letters, she writes her full name.',
      'I filled six pages. I keep going back to the first one to see my name there.'
    ],
    film: [
      'Mira rolls the film canister between her palms. “What if we shot a whole mystery in one roll?”',
      'I sketched the last frame on a napkin. The detective is wearing the missing earrings.'
    ],
    silk: [
      'Mira opens the red silk wallet with a magician’s flourish. “A magnificent hiding place for a very small plot twist.”',
      'I tucked a paper ticket inside. It admits two to the world premiere of a play I haven’t written yet.'
    ],
    sweets: [
      'Mira gives the two strawberry macarons rival kingdoms and waits for you to choose a side.',
      'I ate the queen of the north. Her people are taking it surprisingly well.'
    ],
    tape: [
      'Mira studies the handwritten track list on the pink cassette. “Which one plays over the opening credits?”',
      'I walked home to side A. For once I let the credits run all the way to the end.'
    ]
  },
  doy: {
    peonies: [
      'Doyun turns the bouquet a few degrees. Light slips through the pink petals and paints his knuckles.',
      'I tried to photograph that pink light on my hand. Took me half a roll to get it right.'
    ],
    rose: [
      'Doyun holds the red rose beside his cheek, then quietly asks, “Would you take this one?”',
      'I kept the picture where I’m laughing at the thorn caught on my sleeve.'
    ],
    jasmine: [
      'Doyun raises the pot to eye level. “My father used to keep white jasmine on the windowsill above his tools.”',
      'I sent Dad a photo of the jasmine. He called back to tell me exactly how much sun it needs.'
    ],
    bus: [
      'Doyun squints through the viewfinder at the yellow enamel bus. “I think I can make this look life-size.”',
      'I shot the bus against the skyline. Fooled three people at the repair shop.'
    ],
    moon: [
      'Doyun opens the crescent notebook flat and frames a rectangle with his fingers. “Plenty of room for the light to change.”',
      'I drew the same window four times in that notebook. You can tell when somebody came home.'
    ],
    film: [
      'Doyun settles the roll into his old camera and advances the film with a soft click. “Want to try the self-timer?”',
      'I made six prints of the blurry one. It’s the first time I’ve liked a picture of myself.'
    ],
    silk: [
      'Doyun eases the red silk wallet open. “Just the right size for a train ticket and a contact print.”',
      'I slipped a print of the sea behind my ticket. Now the window seat goes everywhere with me.'
    ],
    sweets: [
      'Doyun holds one strawberry macaron over the other, making a tiny pink eclipse. Then his stomach growls.',
      'I ate mine before I took a picture. I’m counting that as progress.'
    ],
    tape: [
      'Doyun studies the pink cassette. “There’s a deck downstairs at the repair shop if I can get the belt to turn.”',
      'I got it running. The man downstairs asked me to play side B again.'
    ]
  },
  haeun: {
    peonies: [
      'Haeun studies a pink peony from the underside. “All those layers and you can’t see a single seam.”',
      'I pinned a fallen petal to my sketchbook. I think I’ve worked out how to cut that skirt.'
    ],
    rose: [
      'Haeun holds the rose against her sleeve and narrows her eyes. “I’ve been trying to find this red for months.”',
      'I took a petal to the fabric shop. The owner pulled out a bolt she’d been saving for herself.'
    ],
    jasmine: [
      'Haeun lifts a trailing stem off the rim of the jasmine pot and ties it up with a ribbon from her bag.',
      'I moved the jasmine beside my sewing machine. A white flower opened while I was finishing a cuff.'
    ],
    bus: [
      'Haeun clips the yellow bus to her sewing kit and gives the zipper a test run. “Excellent turning circle.”',
      'I found my kit in the dark just by feeling for the little bus. You’ve saved a dress rehearsal.'
    ],
    moon: [
      'Haeun props the crescent notebook on her knee. “Hold still while I get the line of your shoulder.”',
      'I finished the sketch. You’ve somehow acquired a velvet cape and a very good hat.'
    ],
    film: [
      'Haeun counts the exposures on the film box. “Enough for a portrait of everyone who’s ever rescued a hem on my watch.”',
      'I took the first picture of our stitchers. They made me get in the second one.'
    ],
    silk: [
      'Haeun slips the red silk wallet into the hidden pocket over her heart. “How did you get the measurements right?”',
      'I put my oldest train ticket inside. There’s just enough room for a new one beside it.'
    ],
    sweets: [
      'Haeun turns a strawberry macaron sideways to inspect its ruffled edge. “That’s a very expensive little pleat.”',
      'I ate mine over the sink in a white blouse. You’d be proud of me. No casualties.'
    ],
    tape: [
      'Haeun pulls a pencil from behind her ear and gently winds the slack out of the pink cassette.',
      'I played your tape while I cut patterns. By the last song the whole table was singing.'
    ]
  },
  niran: {
    peonies: [
      'Niran cradles the pink peonies in the crook of his arm. “I know exactly which table deserves these.”',
      'I put them on the little table where the kitchen crew eats. We stayed long enough for dessert.'
    ],
    rose: [
      'Niran holds the rose to his nose and closes his eyes. “For a second there I was eight, sneaking rose syrup from Mum.”',
      'I put the rose in a soda bottle and called Mum. Apparently she knew about the syrup.'
    ],
    jasmine: [
      'Niran brushes a thumb over the jasmine leaves. “Mum taught me to make garlands with flowers just like these.”',
      'I counted the buds. When they open, would you like to learn how to thread a garland?'
    ],
    bus: [
      'Niran parks the little yellow bus on his palm. “First stop, noodles, then on to more noodles.”',
      'I put the bus on my keys and took the long way home. Found a place that does midnight dumplings.'
    ],
    moon: [
      'Niran opens the moon notebook and measures the margin with his thumb. “That should give Mum enough room to correct my recipes.”',
      'I wrote down the first thing you ever ordered from me. I didn’t have to look it up.'
    ],
    film: [
      'Niran holds the roll of film up to the light, still in its box. “How come nobody ever takes pictures of staff supper?”',
      'I took a picture of the empty plates. Everybody went back for seconds.'
    ],
    silk: [
      'Niran tests the red silk wallet with a little paper order slip. “Somewhere safe for the good ideas I have on trains.”',
      'I tucked a recipe in the wallet. It serves two, if you’re hungry.'
    ],
    sweets: [
      'Niran starts to offer you both strawberry macarons, then stops. “You picked one of these out for me?”',
      'I sat down while I ate mine. I can’t remember the last time someone brought me dessert.'
    ],
    tape: [
      'Niran taps a beat on the pink cassette with a teaspoon. “Can I put this on during cleanup?”',
      'I danced through the washing up. One bowl chipped, two excellent solos.'
    ]
  },
  mali: {
    peonies: [
      'Mali gives the peonies a gentle shake and holds the paper up to her ear. “That’s the exact sound of a small audience.”',
      'I recorded the wrapping paper. You can hear the tiniest round of applause before the chorus.'
    ],
    rose: [
      'Mali turns the red rose slowly between her fingers. “I think I’ve got the first line.”',
      'I wrote the second verse on the back of the flower tag. I’m keeping the part where I lost my nerve.'
    ],
    jasmine: [
      'Mali bends to smell the jasmine and comes up with a white petal in her hair. “Is it a good look?”',
      'I put the jasmine by my kettle. Now the first five minutes of the morning are mine.'
    ],
    bus: [
      'Mali lets the yellow enamel bus swing against her keys, then catches it on the offbeat.',
      'I sampled that little clink. There’s a yellow bus hiding in every fourth bar now.'
    ],
    moon: [
      'Mali opens the moon notebook and draws five straight lines across the page. “Could you say my name again, just like that?”',
      'I played the little tune your voice made. It goes up at the end like a question.'
    ],
    film: [
      'Mali cups the roll of film in her palm. “What do you think the city looks like just before the first sound of the day?”',
      'I took the camera on my sound walk. Frame one is a pigeon about to ruin the silence.'
    ],
    silk: [
      'Mali rubs the red silk between her fingers, listening. “Even the quiet parts of a trip have a sound.”',
      'I slipped a ticket into the wallet and wrote the song I was playing on the back.'
    ],
    sweets: [
      'Mali holds the two strawberry macarons like tiny cymbals and stops a breath before the crash.',
      'I ate mine wearing headphones. That little crackle deserves a microphone of its own.'
    ],
    tape: [
      'Mali runs a finger over the handwritten track list on the pink cassette. “You sat through every minute to make this for me.”',
      'I played both sides twice. I’m making you a reply tape. It starts with a ferry bell.'
    ]
  }
};

// Keepsakes belong to the playthrough. A standalone date keeps its gift on the
// date object only. Neither path changes consent, relationship stats or choices.
const gifting=(()=>{
 const catalogue={
  peonies:['Pink peonies','Peonies in cream paper','For the days when you deserve an encore.'],
  rose:['Single rose','A single red rose','One rose. I used up all my courage on it.'],
  jasmine:['Jasmine','A pot of jasmine','A tiny garden for your windowsill.'],
  bus:['Bus keyring','A little enamel bus','For the ride home, wherever home is.'],
  moon:['Moon journal','A crescent moon notebook','For the stories that don’t fit in the margins.'],
  film:['35 mm film','A roll of 35 mm film','Save one frame for the two of us.'],
  silk:['Silk wallet','A silk ticket wallet','For the tickets you can’t quite throw away.'],
  sweets:['Macarons','Two strawberry macarons','One each. Unless you get there first.'],
  tape:['Mixtape','A homemade mixtape','Side B starts with the sound of this city.']
 };
 const ids=Object.keys(catalogue);
 const hints={
  jiho:'Jiho always catches the last bus to see his grandmother.',
  mira:'Mira signs every story she writes with a tiny moon.',
  doy:'Doyun lives above a camera shop and still shoots on film.',
  haeun:'Haeun keeps old train tickets in a hidden pocket.',
  niran:'Niran remembers everyone’s order. Who brings him dessert?',
  mali:'Mali records the sound of a city before it wakes up.'
 };
 const market=['rose','jasmine','peonies'];
 const keyFor=(ep,id)=>'gift_'+ep+'_'+id;
 const record=(s,ep,id)=>s.f[keyFor(ep,id)];
 function decode(key,value){
  const m=/^gift_([1-9]|1[0-9])_([a-z]+)$/.exec(key);
  if(!m||Number(m[1])>episodes.length||!playIds.includes(m[2])||typeof value!=='string')return;
  const [item,note,...rest]=value.split('|');
  if(!ids.includes(item)||note===undefined||rest.length||note.length>80||/[\r\n]/.test(note))return;
  return {key,ep:Number(m[1]),actor:m[2],item,note}
 }
 function entries(s){
  return Object.keys(s.f).filter(k=>k.startsWith('gift_')).map(k=>decode(k,s.f[k])).filter(Boolean).reverse()
 }
 function remember(s,ep,id,gift){
  if(gift&&!record(s,ep,id))s.f[keyFor(ep,id)]=gift.item+'|'+gift.note
 }
 function art(id){
  const i=ids.indexOf(id);
  return '<span class="gfArt" aria-hidden="true" style="background-image:url('+src('gifts')+');background-position:'+i%3*50+'% '+Math.floor(i/3)*50+'%"></span>'
 }
 function canGive(s,d){
  if(!s||!s.who||s.ending||d.picker||record(s,d.ep,s.who))return false;
  // At the market the three story choices already ARE the exchange.
  if(d.ep===6&&!['kitchen','trail','personal','promise'].includes(s.node))return false;
  return companion(s,d)===s.who&&usAllowed(s)&&usBond(s)!=='apart'
 }
 function canDate(q){
  return q&&!q.gift&&['options','gestures'].includes(q.phase)&&q.bond!=='apart'&&q.previous!=='stepback'&&
   (q.preview||run?.s.who===q.actor&&canGive(run.s,scene(run.s)))
 }
 const button=()=>B('gift:open',icon('gift',17)+'Give a gift','gfOpen');
 const receipt=id=>'<span class="gfReceipt">'+art(id)+esc(catalogue[id][0])+' given</span>';
 function dateButton(q){
  return q.gift?receipt(q.gift.item):canDate(q)?button():''
 }
 function storyButton(s,d){
  if(canGive(s,d))return button();
  const g=decode(keyFor(d.ep,s.who),record(s,d.ep,s.who));
  if(g&&!s.ending&&!d.picker&&companion(s,d)===s.who)return B('journal:cast',receipt(g.item)+icon('go',14),'gfJournal');
  return ''
 }
 function dateLater(q){
  if(!q.gift||!q.preview||q.previous==='stepback')return '';
  return '<div class="gfLater">'+art(q.gift.item)+'<div><b>'+esc(q.name)+' · Later</b>'+esc(giftLines[q.actor][q.gift.item][1])+'</div></div>'
 }
 function mayRead(s,g,ep){return g.ep<ep||s.ending&&g.ep===ep}
 function messages(s,ep){
  return entries(s).filter(g=>mayRead(s,g,ep)).map(g=>({
   id:g.key,at:g.ep,person:g.actor,gift:g,style:'gift',time:'Later',
   lines:[giftLines[g.actor][g.item][1]],live:false,call:false
  }))
 }
 function album(s,id){
  const gifts=entries(s).filter(g=>g.actor===id);
  if(!gifts.length)return '';
  const ep=scene(s).ep;
  return '<div class="gfAlbum"><div class="mini">Gifts for '+esc(cast[id].first)+'</div>'+gifts.map(g=>{
   const open=view==='game'&&mayRead(s,g,ep);
   const body=art(g.item)+'<span><b>'+catalogue[g.item][0]+' · Ep '+pad(g.ep)+'</b>'+
    (g.note?'<small>“'+esc(g.note)+'”</small>':'')+(open?'<em>Read their message</em>':'')+'</span>';
   return open?B('mobile:read:'+g.key,body+icon('go',15)):'<div>'+body+'</div>'
  }).join('')+'</div>'
 }
 function chat(g){
  return '<div class="gfMemento">'+art(g.item)+'<b>'+catalogue[g.item][1]+'</b>'+(g.note?'<p>“'+esc(g.note)+'”</p>':'')+'</div>'
 }
 let draft;
 function context(){
  if(view==='unspoken'){
   const q=unspoken.shot;
   if(canDate(q))return {owner:q,actor:q.actor,ep:q.screen.ep,bg:q.place,date:true,friend:q.bond==='friend'}
  }else if(view==='game'&&run){
   const s=run.s,d=scene(s);
   if(canGive(s,d))return {owner:s,actor:s.who,ep:d.ep,bg:d.bg,date:false,friend:usBond(s)==='friend'}
  }
 }
 function shelf(){
  const {actor}=draft;
  panelUI('gift','A gift for '+cast[actor].first,
   '<p class="gfHint">'+hints[actor]+'</p><div class="gfGrid">'+
   ids.map(id=>B('gift:pick:'+id,art(id)+'<span>'+catalogue[id][0]+'</span>','gfTile')).join('')+'</div>'+
   '<p class="gfCaption">Choose one to preview. You can add a note before giving it.</p>','giftPanel')
 }
 function card(id){
  const {actor}=draft;
  const notes={kind:'I saw this and thought of you.',personal:catalogue[id][2],quiet:''};
  if(draft.friend&&id==='rose')notes.personal='For the friend who always shows up.';
  Object.assign(draft,{item:id,notes});
  panelUI('gift','For '+cast[actor].first,
   '<div class="gfDetail">'+art(id)+'<div><h3>'+catalogue[id][1]+'</h3>'+B('gift:change',icon('back',15)+'Change gift','gfChange')+'</div></div>'+
   '<div class="mini">Add a note</div><div class="gfNotes">'+Object.entries(notes).map(([k,t])=>
    B('gift:note:'+k,icon('yes',15)+'<span>'+(t?'“'+esc(t)+'”':'Give it quietly, without a card')+'</span>','','aria-pressed="'+(k==='personal')+'"')).join('')+'</div>'+
   '<label class="gfCustom">Or write your own<input id="gfText" type="text" maxlength="80" autocomplete="off" placeholder="Your note, up to 80 characters"></label>'+
   B('gift:give',icon('gift',19)+'Give to '+cast[actor].first,'primary fill'),'giftPanel');
  const custom=$('#gfText');
  custom.addEventListener('input',()=>{
   custom.value=custom.value.replaceAll('|',' ');
   chooseNote(custom.value.trim()?'custom':'personal')
  })
 }
 function chooseNote(k){
  for(const el of panel.querySelectorAll('.gfNotes button'))el.setAttribute('aria-pressed',el.dataset.a==='gift:note:'+k);
  if(k!=='custom')$('#gfText').value=''
 }
 function give(){
  const ctx=context(),field=$('#gfText');
  if(!field||!ctx||ctx.owner!==draft.owner||ctx.actor!==draft.actor)return;
  const k=panel.querySelector('.gfNotes [aria-pressed=true]')?.dataset.a.split(':')[2];
  const note=field.value.trim().slice(0,80).replace(/[|\r\n]/g,' ')||draft.notes[k]||'';
  const {item,actor,ep,bg,date}=draft,name=cast[actor].first;
  const gift={item,note};
  if(date)unspoken.receiveGift(gift);
  else{
   const s=run.s,x=copy(s);
   remember(x,ep,actor,gift);
   if(run.trail.length<490)run.trail.push({s,label:'Together · '+catalogue[item][0]+' for '+name});
   run.s=x;persist();
   // Stay on the same line, even in Cinema. Replace only the optional action.
   const slot=root.querySelector('.gfSlot');
   if(slot)slot.innerHTML=storyButton(x,scene(x))
  }
  draft=null;soundMix.sound('rustle',.43);
  panelUI('giftGiven',name+' · '+catalogue[item][0],
   '<div class="gfScene">'+img(bg,'','gfPlace')+img(datePortrait(actor,ep),name,'gfPortrait')+art(item)+'</div>'+
   (note?'<p class="gfPaper">“'+esc(note)+'”</p>':'')+
   '<p class="gfReaction">'+esc(giftLines[actor][item][0])+'</p>'+
   '<p class="gfCaption">'+(date?(ctx.owner.preview?'Try a different gift when you replay this date.':'Choose Remember & return at the end to keep this gift.'):'See your gift in Journal → Bonds. Check your phone later.')+'</p>'+
   cont('gift:back','Back to the scene','fill'),'giftPanel gfGiven');
  soundMix.sound('chime',.29)
 }
 function action(k,w){
  if(k==='open'&&!panel.open){
   draft=context();if(!draft)return;
   if(!draft.date)stage31.action('cancelPose');
   shelf();return
  }
  if(k==='back'&&mode==='giftGiven'){hide();return}
  if(!draft||mode!=='gift'||!panel.open)return;
  if(k==='change')shelf();
  if(k==='pick'&&ids.includes(w))card(w);
  if(k==='note'&&draft.notes&&Object.hasOwn(draft.notes,w))chooseNote(w);
  if(k==='give')give()
 }
 return {action,canGive,button,storyButton,dateButton,dateLater,remember,album,chat,messages,decode,art,market}
})();

const surpriseLines = {
  jiho: [
    {
      title: 'A gold paper star',
      offer: 'Jiho opens his fist to reveal a tiny folded gold star. One point is still tucked under his thumb.',
      note: 'I made you a lucky star. Please overlook its remarkably short left leg.',
      thanks: 'Jiho beams. “I was hoping you’d keep it. The first six came out looking like dumplings.”',
      ask: '“Grandma folds one before every audition. I still have the one she made when I tried out for a tree.”',
      friend: 'I’m starting a little constellation for my friends. You get the first star.'
    },
    {
      title: 'A daisy in blue',
      offer: 'Jiho draws a single white daisy from his sleeve. Its blue ribbon catches on his watch.',
      note: 'I spent ten minutes learning the trick. I hope the flower survived.',
      thanks: 'He takes a bow, checks his sleeve and laughs. A tiny loop of blue is still peeking out.',
      ask: '“They always hand me flowers after a show. I wanted to be the one waiting at the stage door for once.”',
      friend: 'I vote we make flowers for friends an everyday thing. Even on boring Tuesdays.'
    },
    {
      title: 'Sunflowers and cinema tickets',
      offer: 'Jiho parts the sunflowers to show you two faded cinema tickets. The seat numbers are still legible.',
      note: 'I’d love to take you on a date where my face stays off the screen.',
      thanks: '“Row G, seats four and five.” He knows them by heart. “The spring in five squeaks at all the sad bits.”',
      ask: '“Grandma and I sat there for my first film. You could only see my elbow. She bought flowers anyway.”',
      friend: 'I’m lucky to have a friend I can sit with through the worst films. Even mine.'
    }
  ],
  mira: [
    {
      title: 'A golden crescent bookmark',
      offer: 'Mira hooks a gold crescent over the edge of a card. “A bookmark for when you finally give in to sleep.”',
      note: 'I hope this buys you one more chapter. I’m a terrible influence.',
      thanks: 'Mira lowers her voice. “If anyone asks, we both put our books down at a reasonable hour.”',
      ask: '“I sign my little stories with a moon. I liked the idea of one wandering into somebody else’s book.”',
      friend: 'I need a friend who’ll read the good bits aloud. Villain voices encouraged.'
    },
    {
      title: 'Pink tulips',
      offer: 'Mira presents a bunch of pink tulips. One stem curves out of line and she gives it a fond little tap.',
      note: 'I picked the ones that seemed to have somewhere to be.',
      thanks: '“Keep an eye on that one.” Mira points out the crooked tulip. “I’ve cast her as the runaway bride.”',
      ask: '“They kept turning toward the shop window. I used to do that during piano lessons. I wanted to play outside.”',
      friend: 'I’m glad I found a friend who’ll let me make up stories about flowers.'
    },
    {
      title: 'Hydrangeas and a storybook',
      offer: 'Mira lifts a tiny lavender book out of the lilac hydrangeas. Her hand stitches run crookedly down its spine.',
      note: 'I wrote a love story. I was thinking of you when I wrote the good parts.',
      thanks: 'Mira exhales. “I put my name inside the cover.” She opens it. “In very small letters.”',
      ask: '“I used to bind my stories with hairpins between takes. I wanted you to have a copy that wouldn’t bite.”',
      friend: 'I wrote my friend a whole adventure. You’ll know which character is you.'
    }
  ],
  doy: [
    {
      title: 'A pocketful of sea',
      offer: 'Doyun holds out a small print by its white edges. A wave hangs just short of breaking.',
      note: 'I left a little sky at the top so you’d have somewhere to rest your eyes.',
      thanks: 'He turns the print over. In one corner he’s penciled the exact minute the wave broke.',
      ask: '“It was a noisy day. I put that print on my desk and the room got quieter. Thought you might like one.”',
      friend: 'I wish I could give my friend a whole afternoon off. Here’s a pocket-sized one.'
    },
    {
      title: 'A blue iris',
      offer: 'Doyun turns a blue iris by the stem. A fine yellow stripe comes into view. “There. That’s the angle.”',
      note: 'I tried to get this blue on film. You should see it for yourself.',
      thanks: 'Doyun catches himself framing the flower with his fingers. He drops his hands, smiling. “Old habit.”',
      ask: '“My first lens had a stuck iris. Dad drew me a flower to explain how it opened. Same little folds.”',
      friend: 'I saved a friend the best blue I’ve seen all year. The sky came second.'
    },
    {
      title: 'Anemones and a camera charm',
      offer: 'Doyun lifts a silver camera charm from the white anemones. It has a viewfinder the size of a pinhole.',
      note: 'I’m falling for you. It took me a long time to write that without crossing it out.',
      thanks: '“Try the shutter.” The little button gives a satisfying click. Doyun waits for you to do it again.',
      ask: '“It looks like my first camera. I’d carry it around empty just to show people what I could see.”',
      friend: 'I’m glad we’re friends. You see things I’d walk right past.'
    }
  ],
  haeun: [
    {
      title: 'A red silk bow',
      offer: 'Haeun fishes a little red silk bow from a hidden pocket and smooths both tails against her palm.',
      note: 'I saved this scrap of silk for three years. Today I knew what to make.',
      thanks: '“If anyone asks, the uneven tails are deliberate.” Haeun gives the shorter one a discreet tug.',
      ask: '“It’s the lining of my red jacket. I cut an extra pocket and had just enough left for this.”',
      friend: 'I’m making my friends very easy to find in a crowd. Look for red.'
    },
    {
      title: 'Peach ranunculus',
      offer: 'Haeun loosens the paper around a bunch of peach ranunculus until the outer petals spring free.',
      note: 'I counted forty layers on one flower before I lost my place. See if you can beat me.',
      thanks: 'Haeun checks a bloom for creases, then catches herself. “I nearly offered to steam it for you.”',
      ask: '“I spent a week trying to get a skirt to flare like that. I thought you should meet the designer.”',
      friend: 'I’m prescribing flowers and a day off for a friend. I’ll write you a note.'
    },
    {
      title: 'Camellias and embroidered linen',
      offer: 'Haeun unfolds an ivory handkerchief beneath the pink camellias. Tiny pink blossoms are stitched into one corner.',
      note: 'I stitched these on the train. I kept wishing you were in the seat beside me.',
      thanks: '“You can use it, you know.” Haeun smiles. “I sewed every petal on twice. It’ll survive the wash.”',
      ask: '“I drew the flowers on the back of a train ticket. It took three evenings to get the pink right.”',
      friend: 'I’d save you the window seat on any train. That’s what friends are for.'
    }
  ],
  niran: [
    {
      title: 'A butter cookie',
      offer: 'Niran unfolds a paper bag just far enough for you to smell a warm butter cookie. “Quality inspection?”',
      note: 'I saved you the one with the crispest edges. It took considerable self-control.',
      thanks: 'Niran tips the bag toward you. “There’s a very respectable second helping in crumbs at the bottom.”',
      ask: '“Mum gave me one on my first kitchen shift. She said you should have something good before the rush.”',
      friend: 'I like a friend who can keep a secret. The secret is more butter.'
    },
    {
      title: 'Sprigs of jasmine',
      offer: 'Niran peels back a damp cloth to reveal three jasmine sprigs. One white bud is just beginning to open.',
      note: 'I picked these before the kitchen woke up. That’s my favorite hour.',
      thanks: 'He looks down at the empty cloth and grins. “My hands are going to smell wonderful all afternoon.”',
      ask: '“Mum put a sprig on every table, even the one by the bins. She said everyone deserves a good table.”',
      friend: 'I’m saving a good table for a friend. You’ll know it by the jasmine.'
    },
    {
      title: 'Orchids and mango jam',
      offer: 'Niran reaches behind a spray of white orchids and produces a little jar of homemade mango jam.',
      note: 'I’d like to make you breakfast sometime. I’m asking you on a date, in case I mumble.',
      thanks: '“Ignore the label.” Under his neat handwriting, an earlier draft reads, in large letters, DO NOT EAT.',
      ask: '“Mum and I argued over the last lime. Try a spoonful. If it makes you wink, you’ll know I won.”',
      friend: 'I made this for a friend who deserves breakfast in bed. You supply the toast.'
    }
  ],
  mali: [
    {
      title: 'A yellow guitar pick',
      offer: 'Mali taps a yellow guitar pick against her thumbnail twice, then holds it out to you for the next beat.',
      note: 'I found you a little piece of sunshine. It also plays bass.',
      thanks: 'She taps out two more beats on her knee. “That’s your cue. Anything you like on three.”',
      ask: '“I used one just like it for my first solo. Dropped it twice. Yellow’s easy to spot under a piano.”',
      friend: 'I’m recruiting friends for a band. You can play one note and still get a solo.'
    },
    {
      title: 'Violet freesias',
      offer: 'Mali fans out the violet freesias like a row of little trumpets. “Ready for your fanfare?”',
      note: 'I thought you deserved a brass section of your own. This one fits in a glass.',
      thanks: 'Mali plays a magnificent three-note fanfare through pursed lips, then applauds you with both hands.',
      ask: '“The florist was humming a tune I wrote years ago. I had to bring you a souvenir.”',
      friend: 'I’d like to give my friend a standing ovation. These will have to stand in for me.'
    },
    {
      title: 'Gerberas and a melody',
      offer: 'Mali tucks a tiny pink music box among gerberas the exact same shade. She winds the key just one turn.',
      note: 'I have a crush on you. There, I finally said it before the chorus.',
      thanks: 'She points to the lid. “Rest a finger there. You can feel the little teeth catching on every note.”',
      ask: '“It plays the tune I hum when I’m happy. I didn’t know I did that until I heard it on a recording.”',
      friend: 'I’m glad you’re my friend. Here’s a pocket concert for the long ride home.'
    }
  ]
};

// A small reminder on the beach, drawn from the actual gifts that survived this branch.
const surpriseEchoes={
 jiho:[
  'The gold paper star slips out of your wallet. Jiho catches it before the wind does. “Still got that short leg.”',
  'Jiho recognizes the blue ribbon from the daisy, now tied around your keys. “I wondered where that went.”',
  'You show Jiho where you keep the two cinema tickets. He points out the seats, then draws a screen in the sand.'
 ],
 mira:[
  'Mira spots the gold crescent peeking out of your book. “How late did you stay up this time?”',
  'A pink petal falls out of your book. For a moment you both remember the tulip that refused to stand straight.',
  'Mira catches you rereading her little lavender book. “Page nine again?” You’ve nearly worn through the thread there.'
 ],
 doy:[
  'You hold Doyun’s print up to the water. For half a second, the waves on either side of the white border match.',
  '“There.” Doyun points to a line of blue along the horizon. You know the shade. It’s the iris he gave you.',
  'You point the silver camera charm at Doyun. He stands perfectly still until you press the tiny shutter.'
 ],
 haeun:[
  'The red bow on your bag comes loose in the breeze. Haeun talks you through the knot this time.',
  'A peach-colored cloud opens into layer after layer. “Like the flowers,” you say. Haeun is already counting.',
  'You brush a grain of sand off the embroidered handkerchief. Haeun shows you where she hid the last knot under a petal.'
 ],
 niran:[
  'The smell of warm butter drifts over from a stall. “Crispy edges,” you say at exactly the same moment as Niran.',
  'A vendor walks past with jasmine. The scent takes you straight back to the little white buds Niran put in your hands.',
  '“One more lime next time?” Niran asks. You can still taste the first spoonful of the mango jam.'
 ],
 mali:[
  'You tap Mali’s yellow guitar pick against your thumbnail. She answers on the offbeat without looking up.',
  'You spot violet freesias outside a shop and hum a little fanfare. Mali takes the harmony.',
  'You hum three notes from the pink music box. Mali finishes the tune, right down to the little click at the end.'
 ]
};

// Received gifts are offers made by a character, independent of the player's
// gift menu. Repainting, reading a message and opening a card are all read-only.
const surprises=(()=>{
 const rows=['jiho','mira','doy','haeun','niran','mali'];
 const cue={
  jiho:'“Close your eyes for one second?”',
  mira:'“I was saving this part for you.”',
  doy:'“Wait. The light is just right.”',
  haeun:'“Guess what’s in my pocket.”',
  niran:'“I saved you something.”',
  mali:'“Listen. That little rustle?”'
 };
 const pass={
  jiho:'Jiho slips it away. “Of course. Still glad I got to see you.”',
  mira:'Mira smiles and puts it away. “We can leave that page blank.”',
  doy:'Doyun nods. “Sure.” He puts it away and lets the quiet settle.',
  haeun:'“Of course.” Haeun tucks it neatly away and changes the subject.',
  niran:'Niran puts it away. “Thanks for saying what you wanted.”',
  mali:'“I hear you.” Mali puts it away and picks up the tune she was humming.'
 };
 const beats=new Set(['sing','books','minute','picnic','kitchen','stayUp','curtain','shore','date_walk','date_play','date_game','date_window','afterShow','moon','depart']);
 const key=(id,tier)=>'surprise_'+id+'_'+tier;
 const replies=['thanks','ask','decline'];
 const line=g=>surpriseLines[g.actor][g.tier];
 const note=g=>g.friend?line(g).friend:line(g).note;
 const answer=g=>g.reply==='decline'?pass[g.actor]:line(g)[g.reply];
 function decode(k,v){
  const m=/^surprise_([a-z]+)_([012])$/.exec(k);
  if(!m||!rows.includes(m[1])||typeof v!=='string')return;
  const [num,reply,tone,bg,...extra]=v.split(':');
  if(extra.length||!/^[1-9]\d?$/.test(num)||Number(num)>episodes.length||!replies.includes(reply)||
    !['friend','note'].includes(tone)||!Object.hasOwn(locations,bg))return;
  return {actor:m[1],tier:Number(m[2]),ep:Number(num),reply,friend:tone==='friend',bg}
 }
 function history(s,id){
  return [0,1,2].map(t=>decode(key(id,t),s.f[key(id,t)])).filter(Boolean).sort((a,b)=>b.ep-a.ep)
 }
 function remember(s,g){
  const k=key(g.actor,g.tier);
  if(!Object.hasOwn(s.f,k))s.f[k]=[g.ep,g.reply,g.friend?'friend':'note',g.bg].join(':')
 }
 // A high chemistry score by itself never triggers an intimate keepsake.
 function level(s,bond){
  const b=bondOf(s);
  if(bond==='friend')return s.f.wrap==='friend'&&b.t>=8&&b.a>=4?2:b.t>=5&&b.a>=2?1:0;
  if(bond!=='slow'&&b.t>=4&&b.a>=4&&(b.k>=2||bond==='steady'))return 2;
  if(bond==='slow'||bond==='steady'||b.t>=3&&b.a>=2)return 1;
  return 0
 }
 function offer(s,ep,bg,bond){
  const actor=s.who,f=s.f;
  if(!actor||s.ending||bond==='apart'||conflictOpen(s)||f['usAt_'+actor]===s.node&&f['usChoice_'+actor]==='stepback')return;
  if(!f.wrap&&(f.intimacy==='space'||f.side==='space'&&s.node==='promise')||
     f.wrap&&(f.close==='pause'||f.slowDown||['alone','distance','mend'].includes(f.vowPlan)))return;
  const old=history(s,actor);
  if(old.some(g=>ep-g.ep<(g.reply==='decline'?3:2)))return;
  const cap=level(s,bond);
  // Pick a different, appropriate gift next time. Never reroll the same scene.
  const tier=[2,1,0].find(i=>i<=cap&&!old.some(g=>g.tier===i));
  if(tier===undefined)return;
  return {actor,tier,ep,bg,friend:bond==='friend'}
 }
 function story(s,d){
  if(!s?.who||!beats.has(s.node)||d.picker||d.thread||s.ending||companion(s,d)!==s.who)return;
  const bond=usBond(s);
  if(bond==='friend'){
   if(!['curtain','shore','date_walk','date_play','date_game','depart'].includes(s.node))return
  }else if(!btRomanceOptions(s,s.who).heart)return;
  if(s.node==='picnic'&&s.f.previous&&s.f.previous!==s.who)return;
  if(s.node==='minute'&&(s.f.push||s.f.date!=='work'))return;
  if(callback(s))return;
  return offer(s,d.ep,d.bg,bond)
 }
 const rehearsal=new Map();
 function date(q){
  if(!q||q.received||q.previous==='stepback'||q.bond==='apart'||q.style==='guarded'||
    !['answer','reply','end'].includes(q.phase))return;
  // Some characters wait until a song, walk or conversation has ended.
  if(q.phase==='answer'&&['norebang','beach','skybar','inn'].includes(q.place))return;
  if(q.phase==='end'&&q.place==='blossom'&&q.choice===0&&!q.apart)return;
  if(!q.preview){
   if(run?.s.who!==q.actor||!usAllowed(run.s))return;
   return offer(run.s,scene(run.s).ep,q.place,q.bond)
  }
  // Standalone dates use the chosen relationship, never an active save.
  const max={steady:2,slow:1,fresh:0,friend:1}[q.bond];
  const count=rehearsal.get(q.actor+q.bond)||0;
  const tier=q.bond==='friend'?count%2:max-count%(max+1);
  return {actor:q.actor,tier,ep:q.screen.ep,bg:q.place,friend:q.bond==='friend'}
 }
 function art(g){
  const i=rows.indexOf(g.actor);
  return '<span class="srArt" role="img" aria-label="'+esc(line(g).title)+'" style="background-image:url('+src('surprise'+Math.floor(i/3))+');background-position:'+g.tier*50+'% '+i%3*50+'%"></span>'
 }
 function invite(g){
  if(!g)return '';
  return B('surprise:open','<span class="srSeal">'+icon('gift',21)+'</span><span><b>A surprise from '+cast[g.actor].first+'</b><small>'+esc(cue[g.actor])+'</small></span><span class="srUnwrap">Open '+icon('go',14)+'</span>','srInvite')
 }
 function slot(s,d){
  const g=story(s,d);
  return g?'<div class="srSlot">'+invite(g)+'</div>':''
 }
 function dateCard(q){
  if(q.received&&q.received.reply!=='decline'&&q.phase==='end'){
   return B('surprise:review',art(q.received)+'<span>From '+q.name+' · '+esc(line(q.received).title)+'</span>'+icon('go',14),'srReceipt')
  }
  return invite(date(q))
 }
 function album(s,id){
  const kept=history(s,id).filter(g=>g.reply!=='decline');
  if(!kept.length)return '';
  return '<div class="srAlbum"><div class="mini">Gifts from '+cast[id].first+'</div>'+kept.map(g=>
   B('surprise:read:'+key(id,g.tier),art(g)+'<span><b>'+esc(line(g).title)+'</b><small>'+esc(locations[g.bg])+' · Ep '+pad(g.ep)+'</small></span>'+icon('go',15))).join('')+'</div>'
 }
 function sceneArt(g){
  return '<div class="srScene">'+img(g.bg,'','srBackdrop')+img(datePortrait(g.actor,g.ep),cast[g.actor].first,'srFace')+art(g)+'</div>'
 }
 function paper(g){
  return '<div class="srNote">'+esc(note(g))+'<span>— '+cast[g.actor].first+'</span></div>'
 }
 function details(g){
  const card=sceneArt(g)+'<h3>'+esc(line(g).title)+'</h3><p class="srOffer">'+esc(line(g).offer)+'</p>'+paper(g);
  return card
 }
 let pending=null;
 function current(){
  const q=view==='unspoken'?unspoken.shot:null;
  const owner=q||(view==='game'&&run?.s);
  if(!owner)return;
  const g=q?date(q):story(owner,scene(owner));
  if(g)return {owner,g,q}
 }
 function open(){
  if(panel.open)return;
  pending=current();if(!pending)return;
  const {g}=pending;
  panelUI('surprise','From '+cast[g.actor].first,details(g)+
   '<div class="srChoices">'+B('surprise:thanks','Thank them & keep it','primary')+
   B('surprise:ask','Keep it & ask why','secondary')+'</div>'+
   B('surprise:decline','Politely decline','srDecline'),'srPanel srReveal');
  soundMix.sound('rustle',.42);soundMix.sound('chime',.27)
 }
 function respond(reply){
  const now=current();
  if(!pending||mode!=='surprise'||!panel.open||now?.owner!==pending.owner||now.g.tier!==pending.g.tier)return;
  const {g,q}=pending;pending=null;g.reply=reply;
  const who=cast[g.actor].first,keep=reply!=='decline';
  if(q){
   if(q.preview)rehearsal.set(q.actor+q.bond,(rehearsal.get(q.actor+q.bond)||0)+1);
   unspoken.receiveSurprise(g)
  }else{
   const s=run.s,x=copy(s);
   remember(x,g);
   if(run.trail.length<490)run.trail.push({s,label:'Together · '+(keep?line(g).title+' from '+who:'Declined a gift from '+who)});
   run.s=x;persist();
   // Keep the conversation, scroll position and current Cinema caption in place.
   for(const el of root.querySelectorAll('.srSlot'))el.remove()
  }
  const status=!keep?'':q?q.preview?'This date is separate from your story.':'Choose Remember & return to keep it in your journal.':'Revisit this gift in Journal → Bonds.';
  panelUI('surpriseDone',who,
   (keep?sceneArt(g):img(datePortrait(g.actor,g.ep),who,'srGoodbye'))+
   '<p class="srReply">'+esc(answer(g))+'</p>'+(status?'<p class="srStatus">'+status+'</p>':'')+
   cont('surprise:back','Back to the scene','fill'),'srPanel')
 }
 function read(g,back){
  if(!g||g.reply==='decline')return;
  panelUI('surpriseRead','From '+cast[g.actor].first,details(g)+'<p class="srReply">'+esc(answer(g))+'</p>'+
    B(back,icon('back',15)+(back==='journal:cast'?'Back to Bonds':'Back to the date'),'secondary fill'),'srPanel')
 }
 function action(k,w){
  if(k==='open')open();
  else if(replies.includes(k))respond(k);
  else if(k==='back'&&['surpriseDone','surpriseRead'].includes(mode))hide();
  else if(k==='read'&&run&&['journal','person'].includes(mode))read(decode(w,run.s.f[w]),'journal:cast');
  else if(k==='review'&&view==='unspoken')read(unspoken.shot?.received,'surprise:back')
 }
 function callback(s){
  if(!s.who||!['shore','moon'].includes(s.node)||conflictOpen(s)||s.f.slowDown||s.f.close==='pause')return '';
  const firstFilm=s.node==='shore';
  const gift=history(s,s.who).find(g=>g.reply!=='decline'&&(firstFilm?g.ep<=8:g.ep>=9&&g.ep<15));
  return gift?surpriseEchoes[gift.actor][gift.tier]:''
 }
 return {action,story,slot,album,dateCard,remember,decode,callback}
})();

// The four check-ins follow the story. Invitations also work on standalone dates.
const fallingLines = {
  jiho: {
    texts: [
      {
        line: 'Confession. I practiced a very casual hello in the lift up to the roof. The doors opened on the wrong floor.',
        kind: ['Did you at least get a hello back?', 'A little boy said hi. We had a good talk about dinosaurs.'],
        joke: ['How were the reviews?', 'A little boy gave me a thumbs down. His dog seemed keen.']
      },
      {
        line: 'Goodnight from the last bus in Seoul. I just saw my own face on the side of another bus. He looks much more awake.',
        kind: ['Get some sleep, Jiho. Set an alarm for your stop.', 'Done. Grandma just sent me exactly the same message.'],
        joke: ['Let the other guy take the morning shoot.', 'He’s booked. He’s got to be outside the station every twelve minutes.']
      },
      {
        line: 'I got caught in a Bangkok downpour under a very small awning. I missed having you there to laugh about it.',
        kind: ['I miss that too. Did you get home dry?', 'One sock made it. I’m quite proud of that sock.'],
        joke: ['Did you do the dramatic slow turn in the rain?', 'I did. The woman behind me was trying to get to the cash machine.']
      },
      {
        line: 'I saw two kids taking turns bowing to the waves in Busan. Made me think of you. You always clap for the extras.',
        kind: ['Somebody should. Did you clap for them?', 'Of course. They came back out for an encore in their wellies.'],
        joke: ['I hope you stayed for the credits.', 'I did. The tide plays itself.']
      }
    ],
    invitations: {
      sing: 'I found a karaoke booth above a tiny record shop. Fancy a duet where we both duck the high note?',
      cake: 'Want to ice a cake with me? They usually just hand me a knife and ask me to look surprised.',
      photo: 'Want to go looking for the blue lights by the river? I’d love a turn behind the camera.',
      charm: 'I want to make a bracelet. Will you do one with me? I can already tie a very convincing knot in my earphones.',
      cook: 'Grandma thinks I’ve forgotten how to fold dumplings. Want to help me make a batch and see if she’s right?',
      song: 'Can we make a little tune together? I’ve got four notes and the confidence of an orchestra.'
    },
    ready: 'I’m smiling at my phone on a crowded lift. Worth it.',
    later: 'Sure. I’ll leave the timing to you.',
    decline: 'Okay. Thanks for telling me. I’m going to ring Grandma.',
    friend: 'Jiho tries out three different victory poses and cracks up halfway through the fourth. “You’re the only friend I trust to pick the worst one.”',
    near: 'Jiho starts to say something, stops, then lets the silence sit. “I used to rehearse every minute with you. Now I can just be tired and happy.”',
    spark: 'Jiho takes a breath like he’s about to deliver a speech. “I’d like to see you again.” A crooked grin. “That was six pages in my head.”',
    after: 'I was going to send a voice note, but I kept laughing in the middle. I had a really good time.'
  },
  mira: {
    texts: [
      {
        line: 'I stole a pen at the rooftop party. Just found my own initials on it. My life of crime lasted eleven minutes.',
        kind: ['I’m glad you got it back. Is it a favorite?', 'It was a present from my first script supervisor. Still leaks in exactly the same spot.'],
        joke: ['The thief and the victim should meet.', 'Terrible idea. They’d both want the last word.']
      },
      {
        line: 'Goodnight. I’m trying to write down what Seoul looked like when we wrapped, and all I have is “one red sock on a washing line.”',
        kind: ['I can see the whole street from that one sock.', 'I’m keeping it. I was about to write three paragraphs about the sky.'],
        joke: ['What happened to the other sock?', 'That’s the sequel. I’m in talks with a very demanding washing machine.']
      },
      {
        line: 'A woman on the Bangkok ferry was carrying a birthday cake and a goldfish. I missed you. You’d have had a theory.',
        kind: ['I like that you save these little mysteries for me.', 'I’ve got a whole page of them. I leave room for your answers.'],
        joke: ['How old was the goldfish turning?', 'Old enough to know they’d bought the wrong flavor.']
      },
      {
        line: 'Someone at a secondhand bookstall in Busan underlined every joke in a very serious novel. I thought of you.',
        kind: ['I love meeting a stranger in the margins.', 'So do I. This one drew a tiny chair next to a sentence about being lonely.'],
        joke: ['Did they find all three?', 'Four. I’m considering an appeal on page ninety.']
      }
    ],
    invitations: {
      sing: 'Want to sneak into a karaoke booth and sing the villain’s side of the story? I know a song with a very long laugh.',
      cake: 'Can we decorate a cake together? I want to give somebody a birthday. We can invent them as we go.',
      photo: 'Every lit window looks like the first scene of a film. Want to pick one to photograph?',
      charm: 'Want to make bracelets? I like the idea of telling a whole story in a handful of beads.',
      cook: 'I’m curious how many dumplings we could fold before we gave one a name. Shall we find out?',
      song: 'Would you make a little loop with me? I have a scene in my head and I want to hear what you think it sounds like.'
    },
    ready: 'Oh, good. I’ve crossed out the part where I talk myself out of asking.',
    later: 'Of course. Let’s leave the date in pencil.',
    decline: 'Thanks for being honest. I’ll find a book to disappear into.',
    friend: 'Mira turns over an imaginary page. “Chapter one. Two friends with excellent judgment.” She squints. “I might have to revise that last bit.”',
    near: 'Mira draws a crescent on her palm. “I wrote a love scene once where two people spent an hour deciding what to have for dinner. I get it now.”',
    spark: 'Mira starts a little moon in the air with one finger. “I’m trying to think of an elegant way to tell you I like you.” The moon goes crooked. “Oh.”',
    after: 'I wrote the whole thing down before I could forget. I got to the end and went straight back to the first line.'
  },
  doy: {
    texts: [
      {
        line: 'I spent half the rooftop party looking for my lens cap. Just found it in the pocket I checked twice.',
        kind: ['Sometimes it takes a quiet room to find things.', 'Exactly. Shoes off, kettle on. There it was.'],
        joke: ['Have you considered getting it a little bell?', 'Dad put one on my keys. Now he thinks I’m a cat coming upstairs.']
      },
      {
        line: 'They’ve switched off the last light on set. Seoul’s still lit up enough to read by. Goodnight.',
        kind: ['Goodnight. What are you reading?', 'A letter from Dad. He tucked it in with the spare batteries.'],
        joke: ['Please tell me you’re finally putting the camera down.', 'It’s in its case. I did take a picture of the case.']
      },
      {
        line: 'I took the long way back along the river in Bangkok. I missed your company. Especially the quiet stretches.',
        kind: ['I like that we can leave a silence alone.', 'I used to fill every one. It’s a relief.'],
        joke: ['Who stopped you from walking all the way to the sea?', 'A very firm woman with a mop. The pier was closed.']
      },
      {
        line: 'I’m in the repair shop in Busan. A stripe of light moved all the way across the workbench while I was thinking of you.',
        kind: ['What did it land on?', 'A tin of screws. For about ten seconds they were all gold.'],
        joke: ['How long is that in normal minutes?', 'Twenty-three. The clock here runs a little fast.']
      }
    ],
    invitations: {
      sing: 'There’s a little karaoke room with no windows. Want to hear the song Dad taught me on long drives?',
      cake: 'Will you decorate a cake with me? I’ve got a good eye for composition. Very little evidence of a steady hand with icing.',
      photo: 'Will you come take a picture with me from the roof? I’d like to see what you notice first.',
      charm: 'I’ve got a tray of beads for making bracelets. Want to try? I sorted them into an old film tin.',
      cook: 'Want to fold dumplings together? I like having a job for my hands when I talk.',
      song: 'Would you try making a loop with me? I keep hearing a rhythm in an old shutter that sticks.'
    },
    ready: 'Good. I’ll take the short way there for once.',
    later: 'Any time. Let me know when it suits you.',
    decline: 'Understood. I’m glad I asked.',
    friend: 'Doyun stretches his fingers and lets out a low whistle. “We work well together.” He considers it. “Terrible news for my reputation as a loner.”',
    near: 'Doyun reaches for his camera, then lets his hand come to rest. “I know what I’ll remember. That little intake of breath just before you laugh.”',
    spark: 'Doyun looks away first. A flush moves up to his ears. “There’s a longer way back. I was hoping you might want to take it with me.”',
    after: 'I’ve been trying to remember what the sky looked like. All I can picture is you laughing.'
  },
  haeun: {
    texts: [
      {
        line: 'I just found a price tag inside my own collar. I checked every other collar on that roof.',
        kind: ['You deserve someone to check yours too.', 'I think I’d like that. I’m very tired of trying to see the back of my neck.'],
        joke: ['Were you a bargain?', 'Full price. Hand wash only. Apparently I’m delicate.']
      },
      {
        line: 'Goodnight from the wardrobe van. We’re halfway across Seoul and I’m still counting buttons with my eyes shut.',
        kind: ['Let somebody else do the last count. Get some rest.', 'I handed the box over. My assistant had already counted them twice.'],
        joke: ['Have you tried counting sheep in little waistcoats?', 'Now I have to fit all those sheep. You’ve made this much worse.']
      },
      {
        line: 'I went fabric hunting in Bangkok. I missed having you there to pick the one color I’d sworn I wouldn’t buy.',
        kind: ['I like watching you change your mind when you love something.', 'You can tell? I thought I had such a good poker face.'],
        joke: ['How many meters of it did you buy?', 'Four. Six if we’re counting the bit hidden in my tote.']
      },
      {
        line: 'The wind in Busan just turned a perfectly respectable coat into a cape. I thought of you immediately.',
        kind: ['I’d like to see the world through your eyes for a day.', 'You’d be surprised how much time I spend looking at elbows.'],
        joke: ['Finally. What’s my superpower?', 'Finding the one loose thread in a room full of people and quietly fixing it.']
      }
    ],
    invitations: {
      sing: 'Karaoke booth for two? I’ve got a whole dance routine I can do without spilling a single sequin.',
      cake: 'Want to decorate a cake with me? I’ve been looking at icing borders all week. Some of them would make spectacular cuffs.',
      photo: 'Will you help me catch the colors above the rooftops? My swatch book has a gap where that sky should be.',
      charm: 'Fancy making a bracelet together? I’ve got beads I’ve been saving for a person with strong opinions about color.',
      cook: 'Can we fold dumplings together? I want to see if I can get a proper box pleat into one.',
      song: 'I’ve been tapping out the rhythm of my sewing machine. Want to turn it into a little song with me?'
    },
    ready: 'Excellent. I’m wearing the jacket with room for snacks.',
    later: 'We can move it. I left us a little room in the schedule.',
    decline: 'Of course. Take the time for yourself.',
    friend: 'Haeun holds up two fingers like a pair of scissors and snips the air. “There. We’re officially off duty. You can tell me the good gossip now.”',
    near: 'Haeun slips a hand into the pocket over her heart. “I keep tickets from the big days. What do I keep from a lovely ordinary one like this?”',
    spark: 'Haeun looks down at her shoes and laughs softly. “I spent an hour choosing what to wear. I think you should know you’re the reason.”',
    after: 'I found a little crease in my sleeve from where I kept leaning closer to listen. I’m leaving it there.'
  },
  niran: {
    texts: [
      {
        line: 'I told three people on the roof I was checking the dessert table for work. I went back a fourth time in disguise.',
        kind: ['I hope you actually got to enjoy something.', 'A little lemon tart. I stood behind a plant and gave it my full attention.'],
        joke: ['What was the disguise?', 'A clean apron and the expression of a man who’s never seen a tart before.']
      },
      {
        line: 'Goodnight. We wrapped in Seoul hours ago and I’m still thinking about the crew member who packed me a snack for the ride home.',
        kind: ['It feels good to be looked after, doesn’t it?', 'It does. I saved the little note that came with it.'],
        joke: ['Did you get a full meal in a pocket again?', 'Two rice balls and a tangerine. I’m going to need bigger pockets.']
      },
      {
        line: 'I sat down for noodles in Bangkok and put a second spoon out without thinking. I missed you across the table.',
        kind: ['I miss our long talks over empty bowls.', 'Me too. Mum used to make me clear the tables. Now I know why people linger.'],
        joke: ['Please tell me you ate my share.', 'I did my best. Your share had a very determined chili in it.']
      },
      {
        line: 'A kid at the market in Busan gave his sister the biggest strawberry. I thought of you.',
        kind: ['Who gets the biggest one when you’re home?', 'Mum. She cuts it in two and puts half back on my plate.'],
        joke: ['Did he get a better deal on the other fruit?', 'Two peaches. The kid has a future in business.']
      }
    ],
    invitations: {
      sing: 'Will you come sing with me in a private booth? I want to find out if my voice sounds as good outside the walk-in fridge.',
      cake: 'I have a cake with a perfectly blank top. Want to come make it impossible to cut the first slice?',
      photo: 'Want to chase reflections with a camera? I’d love to take a picture of something that won’t melt while I’m deciding.',
      charm: 'Can we make bracelets? I’ve got a handful of beads that look exactly like sweets. I’ve checked. They’re beads.',
      cook: 'Want to make dumplings with me? We can fold them side by side and split the first one straight out of the pan.',
      song: 'Would you help me build a little tune? I’ve got the beat from a knife on a chopping board stuck in my head.'
    },
    ready: 'Great. I’ve asked someone else to mind the stove for a change.',
    later: 'Let’s save it for when we’ve both got room to enjoy it.',
    decline: 'Thanks for letting me know. I’ll take a little time off anyway.',
    friend: 'Niran raises an imaginary glass. “To the friend who can get me to sit down for five minutes.” He checks his watch. “Six. A personal best.”',
    near: 'Niran rubs a thumb over an old burn on his knuckle, smiling to himself. “I used to think about running a place of my own. Now I think about getting home to you after closing.”',
    spark: 'Niran goes pink right to the tips of his ears. “I had a whole excuse ready to ask you out again. Can I just ask?”',
    after: 'I caught myself grinning at a bag of onions. I blame you for a very good day.'
  },
  mali: {
    texts: [
      {
        line: 'I went up to the roof to record the city. I got seventeen minutes of a mint rattling around in my pocket.',
        kind: ['I’d still listen. I like the things you notice.', 'There’s a bit where the traffic falls quiet and you can hear me trying to unwrap it.'],
        joke: ['Is the mint available for session work?', 'It wants its own dressing room and a bowl of smaller mints.']
      },
      {
        line: 'Goodnight. The last train just rolled past the studio in Seoul. My tea rippled all the way to the edge of the cup.',
        kind: ['I hope you get a little quiet now.', 'I’ve turned everything off. There’s a bird out there doing a very good impression of my phone.'],
        joke: ['How was the tea after the remix?', 'A little heavy on the bass. Still went down nicely.']
      },
      {
        line: 'I walked through the old neighborhood in Bangkok. I missed your company. There was a whole drum solo on a loose drain cover.',
        kind: ['I’d have stayed for the whole thing with you.', 'I know. You’re good at stopping when the world gets interesting.'],
        joke: ['How much did you tip the drain?', 'One coin. I’m still waiting to hear it hit the bottom.']
      },
      {
        line: 'I heard somebody whistle two notes on the beach in Busan. I knew exactly how you’d finish the tune.',
        kind: ['I like knowing you carry a little bit of me around.', 'It turns up in the strangest places. Even when I’m halfway through somebody else’s song.'],
        joke: ['Was I in tune this time?', 'In my head you’ve got perfect pitch. I’m very generous.']
      }
    ],
    invitations: {
      sing: 'Private karaoke booth? I want to sing a very serious ballad with you and ruin it with a ridiculous harmony.',
      cake: 'Want to decorate a cake together? I’ve got an idea for a drum solo with a spoon afterward.',
      photo: 'I’ve recorded the sound of the city from a dozen different rooftops. Want to photograph my favorite?',
      charm: 'Will you make a bracelet with me? I want to hear the little click the beads make when I move my wrist.',
      cook: 'Want to fold dumplings and listen for the first sizzle together? I’ll bring the dipping sauce.',
      song: 'I have half a loop and a very good feeling about what you’d do with the other half. Want to try?'
    },
    ready: 'Yes! I just did a little dance while typing that.',
    later: 'Let’s pick it up when you’re ready. I’ll save our spot.',
    decline: 'Got it. Thanks for saying so. I’ll have some time to myself.',
    friend: 'Mali taps out a rhythm on her knee, then grins. “We should have a theme song. Every great friendship deserves an absurdly expensive string section.”',
    near: 'Mali puts her phone away without hitting record. “I love you.” She laughs at her own surprise. “I like how that sounds in the room.”',
    spark: 'Mali starts to hum, then stops herself. “I was about to turn this into a song to avoid saying I like you.” She smiles. “There. Said it.”',
    after: 'I keep almost sending you a recording of me laughing. Turns out that’s what I sound like when I’m happy.'
  }
};

// Spoken during play, before the outcome is known.
const fallingAsides = {
  jiho: {
    sing: 'This is my first duet since a shampoo commercial.',
    cake: 'I’ve got icing on my elbow. How long has it been there?',
    photo: 'I keep smiling at the back of the camera.',
    charm: 'I lost a bead. I can hear it in my shoe.',
    cook: 'Grandma can do this while winning an argument.',
    song: 'My eyebrows are doing all the conducting.'
  },
  mira: {
    sing: 'I love a chorus. Nobody lets me repeat a line in a script.',
    cake: 'I think our birthday guest is secretly a spy.',
    photo: 'Someone’s still awake up there. I wonder why.',
    charm: 'A bracelet is a very short story with no ending.',
    cook: 'The first dumpling has a name now. It’s Bernard.',
    song: 'Oh, I can see the opening credits already.'
  },
  doy: {
    sing: 'Dad always sang the guitar part too. So do I.',
    cake: 'I keep turning the cake toward the window.',
    photo: 'I love these few minutes when the windows turn gold.',
    charm: 'Funny how much sky fits in one little bead.',
    cook: 'There’s flour in my fingerprints. Every little line.',
    song: 'I used to cut my first little films to a beat like this.'
  },
  haeun: {
    sing: 'These sleeves were made for a grand finale.',
    cake: 'I’m going to want a dress this color, aren’t I?',
    photo: 'I’ve spent weeks trying to dye silk that shade.',
    charm: 'I’ve already styled three outfits around this.',
    cook: 'I’ve done pleats in silk. Dough’s a first.',
    song: 'I can hear a whole runway full of heels in there.'
  },
  niran: {
    sing: 'The walk-in fridge gives me a little more echo.',
    cake: 'Mum still saves me the bowl to lick. I’m a grown man.',
    photo: 'That light’s the exact color of burnt sugar.',
    charm: 'I’ve counted the beads twice. Kitchen habit.',
    cook: 'I like this part. Everyone ends up at the same table.',
    song: 'I’ve just caught myself chopping imaginary onions.'
  },
  mali: {
    sing: 'Oh, the echo in here is practically a third singer.',
    cake: 'The icing bag squeaks in a perfect little B flat.',
    photo: 'I wish I could get that shade of blue into a song.',
    charm: 'I could spend an hour recording that tiny clink.',
    cook: 'Did you hear that? My stomach’s doing a bass solo.',
    song: 'My foot’s tapping. It usually has the final say.'
  }
};

// A different message on each trip, even when the player stays with one person.
const fallingNotes={
 bkk:{
  jiho:'You know that little wave you did when we split up? I tried it in the lift. It only works when you do it.',
  mira:'I’ve given tonight a chapter title. Two People Who Forgot the Time.',
  doy:'A roll of thirty-six exposures. I came home with thirty-six left. I liked being there with you.',
  haeun:'I made it all the way back in these heels. Thank you for walking at my speed.',
  niran:'I went to tell Mum about tonight. Turns out she could hear the smile before I even said hello.',
  mali:'I made it home just as the first drops hit the awning. Wish you could hear it.'
 },
 busan:{
  jiho:'That bus driver asked what I was smiling at. I told him about tonight. He missed his turn.',
  mira:'I’m going to keep this one out of the script. It belongs to us.',
  doy:'My watch stopped at half past six. I only just noticed.',
  haeun:'You know you can call me on a perfectly ordinary Tuesday, right? I like those with you too.',
  niran:'The market’s closed. All the way home I could still smell the sweet pancakes. Next time?',
  mali:'I took the long way back along the beach. I keep laughing at the bits only we’d understand.'
 },
 finale:{
  jiho:'I set a reminder for next year. Same city, same two idiots, no press.',
  mira:'I used to have such elaborate plans for this part. I like what we came up with better.',
  doy:'There’s a little strip of sea between the buildings here. I’ll show you in the morning if you’re up.',
  haeun:'I’m saving the ticket from the bus home. I want to remember this whole day.',
  niran:'Breakfast tomorrow? My treat. You get first pick of the pastries.',
  mali:'One day, when I hear this city in my headphones, I’ll remember tonight.'
 }
};
const fallingEncore={
 bkk:{
  spark:'“I took three wrong turns getting here.” A shy smile. “I was trying to think of an excuse to see you again tomorrow.”',
  friend:'“We can’t tell the others how much fun we had. They’ll want in.” You solemnly agree to a pact of silence. It lasts until the lift arrives.',
  near:'“Give me a second.” A thumb brushes the back of your hand. “I want to remember exactly what this feels like.”'
 },
 busan:{
  spark:'At the door, neither of you moves. “Did we just spend five minutes pretending to check the weather?”',
  friend:'“There’s a bench down by the water. Want to sit for a bit?” You trade terrible first-job stories until your cheeks hurt.',
  near:'“You still do that little thing with your nose when you’re trying not to laugh.” You try to stop. That only makes it worse.'
 },
 finale:{
  spark:'“Can I ask you out properly next time?” The question hangs there for a second. “I’d like to use the word date.”',
  friend:'“Whatever happens after the festival, can we keep this part?” You make plans for a gloriously uneventful Sunday.',
  near:'“We get to go home and be ordinary now.” Your fingers find each other. “I used to dream about that.”'
 }
};

// Invitations run on story time. No device notifications, clock or connection.
// Each row has a fixed sender and activity once delivered. Rewinding restores
// the earlier conversation, including an unanswered invitation.
const ftStory=(()=>{
 const dates={
  sing:{name:'One more chorus',what:'Karaoke',place:'The velvet booth',lead:'The door clicks shut. Two microphones light up at once.',results:{
   pop:['Our pop duet','The last chorus turns into a jumping contest. Neither of you remembers the final word.','I still have our pop chorus stuck in my head.'],
   ballad:['Our ballad','You draw out the last note together. On the other side of the door, someone claps.','I keep humming that last note of our ballad.']}},
  cake:{name:'A little more icing',what:'Decorate a cake',place:'The corner bakery',lead:'Two aprons, one cake and a very short list of rules. The first is already broken.',results:{
   berry:['Berry cake','You split the last berry. A dab of cream survives on the end of your nose.','Who got the bigger half of that last berry?'],
   lemon:['Lemon cake','You both taste the lemon icing. A second later you’re making exactly the same face.','My cheeks still hurt from that lemon icing.'],
   chocolate:['Chocolate cake','A curl of chocolate rolls off the cake. Two forks race across the plate.','I want a rematch for the last chocolate curl.']}},
  photo:{name:'The blue hour',what:'Frame a photograph',place:'The roof terrace',lead:'The city is turning its lights on, one window at a time. You lift the camera before the moment passes.',results:{
   sky:['The violet sky','The shutter catches the instant a purple cloud turns pink at the edges.','I set our violet sky as my lock screen.'],
   lights:['A city of lights','You zoom into the lights. In one little square of gold someone is waving.','I think the person waving in our photo saw us.'],
   water:['Light on water','In the photo the water looks still. You can both remember how loud it was.','Our picture makes the water look like glass.']}},
  charm:{name:'Tied together',what:'Make a bracelet',place:'The bead studio',lead:'The bead tray tips. You spend a minute catching tiny moons before they reach the floor.',results:{
   moon:['Moon bracelet','The crescent spins on its thread, catching the light every time you move.','I can still see that tiny moon spinning.'],
   star:['Star bracelet','The little star casts five points of light on the wall. You try to catch them.','I found another tiny star in my cuff.'],
   heart:['Heart bracelet','There’s a tiny click as you fasten the heart. You hold it up to the window together.','I liked the way our little heart caught the light.']}},
  cook:{name:'The last dumpling',what:'Cook together',place:'The lantern kitchen',lead:'Steam clouds the windows. The cook leaves you a board dusted with flour and one bamboo steamer.',results:{
   mushroom:['Mushroom dumplings','One little pleat comes undone. You share the evidence before the cook comes back.','We’re keeping the mushroom recipe, right?'],
   chive:['Chive dumplings','You open the steamer together. The scent of chives follows you all the way to the door.','I just caught a whiff of chives on my sleeve.'],
   tofu:['Tofu dumplings','The softest dumpling wobbles on the spoon. You both lean in to keep it safe.','I’m still rooting for that wobbly tofu dumpling.']}},
  song:{name:'Side B, just us',what:'Write a duet',place:'The upstairs studio',lead:'Rain taps out the first bar on the window. The little red recording light starts to blink.',results:{
   piano:['Piano loop','You leave a breath between the piano notes. A passing car fills it perfectly.','Our piano track needs that car in the background.'],
   bell:['Bell loop','The bells start again, one beat ahead of the rain. You let the track play one more time.','It’s raining again and I keep hearing our bells.']}}
 };
 const favorites={jiho:'sing',mira:'cake',doy:'photo',haeun:'charm',niran:'cook',mali:'song'};
 const keys=Object.keys(dates);
 const slots={
  roof:{node:'note',ep:1,time:'21:37',text:0},
  seoul:{node:'rain',ep:2,time:'22:19',city:'Seoul',until:2},
  night:{node:'bridge',ep:4,time:'23:08',text:1},
  away:{node:'ferry',ep:5,time:'18:05',text:2},
  bkk:{node:'order',ep:6,time:'00:14',city:'Bangkok',until:6},
  back:{node:'platform',ep:9,time:'17:56',text:3},
  busan:{node:'shore',ep:10,time:'18:42',city:'Busan',until:10},
  finale:{node:'openAir',ep:15,time:'19:16',city:'Busan',until:15}
 };
 const order=Object.keys(slots),tones=['spark','near','friend'];
 const field=id=>'ft_'+id;
 const pack=x=>[x.actor,x.status,x.key,x.tone,x.result,x.wait||''].join(':');
 function decode(id,value){
  if(typeof value!=='string'||!Object.hasOwn(slots,id))return;
  const [actor,status,key,tone,result,wait,...extra]=value.split(':');
  const spec=slots[id];
  if(extra.length||wait===undefined||!playIds.includes(actor)||!tones.includes(tone))return;
  if(spec.city){
   if(!keys.includes(key)||!['new','yes','later','decline','done'].includes(status))return;
   if(status==='done'?!Object.hasOwn(dates[key].results,result):result!=='')return
  }else if(!['new','kind','joke','quiet'].includes(status)||key||result)return;
  if(status==='later'?!/^[A-Za-z0-9_]{1,60}$/.test(wait):wait!=='')return;
  return {id,actor,status,key,tone,result,wait,...spec}
 }
 const prior=(s,id)=>decode(id,s.f[field(id)]);
 function room(s){
  const f=s.f;
  if(!s.who||s.ending||conflictOpen(s)||f['usAt_'+s.who]===s.node&&f['usChoice_'+s.who]==='stepback')return false;
  if(!f.wrap)return f.intimacy!=='space'&&f.side!=='space'&&f.fork!=='torn'&&!f.conceal&&!(s.node==='bridge'&&(f.push||f.deal==='walk'));
  return f.close!=='pause'&&!f.slowDown&&f.restored!=='wait'&&
   !['alone','distance','mend'].includes(f.vowPlan)&&!['miss','later'].includes(f.follow)&&
   !(f.repair==='apart'&&!['listen','plan'].includes(f.restored))
 }
 function tone(s){
  const f=s.f,b=bondOf(s);
  if(f.wrap){
   if(boundary(f)||!f.tone&&['friend','away','solo'].includes(f.wrap))return 'friend';
   if(f.tone==='slow')return 'spark';
   return f.wrap==='vow'&&s.who===f.partner||f.close==='kiss'||(b.a>=5&&b.t>=5&&b.k>=2)?'near':'spark'
  }
  if(f.intimacy==='friends'||f.friends===s.who)return 'friend';
  return f.kiss===s.who&&b.t>=3?'near':'spark'
 }
 function select(s){
  const past=order.map(id=>prior(s,id)).filter(x=>x&&x.actor===s.who);
  const used=past.filter(x=>x.key).map(x=>x.key);
  const playful=past.filter(x=>!x.key&&['kind','joke'].includes(x.status)).at(-1)?.status==='joke';
  const base=keys.indexOf(favorites[s.who]);
  // The first invitation is their specialty. A playful reply changes what
  // they suggest next, while a declined outing stays off the list.
  const offsets=playful?[0,3,5,1,4,2]:[0,1,2,4,5,3];
  return offsets.map(n=>keys[(base+n)%keys.length]).find(k=>!used.includes(k))
 }
 function incoming(s,id){
  const spec=slots[id];
  if(!spec||s.node!==spec.node||!room(s))return;
  return {id,actor:s.who,status:'new',key:spec.city?select(s):'',tone:tone(s),result:'',wait:'',...spec}
 }
 // Saves from earlier releases can already be on an arrival scene.
 const read=(s,id)=>prior(s,id)||incoming(s,id);
 function arrive(s,x){
  for(const id of order)if(!Object.hasOwn(x.f,field(id))){
   const event=incoming(s,id)||incoming(x,id);
   if(event)x.f[field(id)]=pack(event)
  }
 }
 function live(s,ep,x){
  if(!x||!['new','yes','later'].includes(x.status)||ep!==x.ep||x.actor!==s.who||!room(s))return false;
  if(x.key&&((x.id==='busan'&&s.f.mobInvite==='later')||s.f.mobRain==='slow'&&x.id==='seoul'&&s.node==='rain'))return false;
  return true
 }
 function prompt(s,ep){
  for(const id of order){
   const x=read(s,id);
   if(live(s,ep,x)&&(x.node===s.node&&x.status==='new'||x.status==='later'&&x.wait!==s.node||x.status==='yes'))return x
  }
 }
 function transcript(x){
  const a=fallingLines[x.actor];
  if(!x.key){
   const t=a.texts[x.text];
   return [t.line,...(t[x.status]||[])]
  }
  const lines=[a.invitations[x.key]];
  if(x.status==='later')lines.push('Can we go a little later?',a.later);
  if(x.status==='decline')lines.push('I’ll pass this time. Thank you for asking.',a.decline);
  if(x.status==='yes'||x.status==='done')lines.push('Count me in.',a.ready);
  if(x.status==='done')lines.push(fallingNotes[x.id]?.[x.actor]||a.after);
  return lines
 }
 function events(s,ep){
  return order.map(id=>read(s,id)).filter(Boolean).reverse().map(x=>{
   const [first,reply,last,after]=transcript(x);
   const full=typeof goodbye!=='undefined'&&goodbye.parse(s.f[goodbye.field(x.id)]);
   return {full:full&&full.finish!=='quick'?full:null,id:field(x.id),person:x.actor,at:x.ep,time:x.time,lines:[first],value:x.status,
    answer:last?{label:reply,reply:full&&full.finish!=='quick'?goodbye.note(full)||'Separate paths':after||last}:null,invite:!!x.key,live:live(s,ep,x),call:false,ft:x}
  })
 }
 function album(s,id){
  return order.map(k=>prior(s,k)).filter(x=>x?.actor===id&&x.status==='done').reverse()
 }
 // Only look backward. A later outing must never rewrite a saved scene.
 function parting(s,x){
  const repeat=x.id&&album(s,x.actor).some(o=>o.ep<x.ep&&o.tone===x.tone);
  return repeat?cast[x.actor].first+' turns back to you. '+fallingEncore[x.id][x.tone]:fallingLines[x.actor][x.tone]
 }
 function echo(s){
  const source={work:'seoul',premiere:'bkk',openAir:'busan',depart:'finale'}[s.node];
  if(!source||!s.who||!room(s))return '';
  const x=prior(s,source);
  if(x?.status!=='done'||x.actor!==s.who)return '';
  return 'A message from '+cast[x.actor].first+' lights up your phone. “'+dates[x.key].results[x.result][2]+'”'
 }
 return {dates,keys,favorites,slots,field,pack,decode,read,arrive,live,prompt,transcript,events,album,parting,echo,tone}
})();

// Each activity is private to the open date. Only Finish emits a result.
// No microphone, camera, external audio or remote media are needed.
const play35=(()=>{
 const button=(key,text,cl='',attrs='')=>'<button type="button" class="'+cl+'" data-p35="'+key+'" '+attrs+'>'+text+'</button>';
 const row=(items,cl='')=>'<div class="p35-row '+cl+'">'+items.join('')+'</div>';
 const image=(contents,w=320,h=160)=>'<svg viewBox="0 0 '+w+' '+h+'" class="p35-illustration" aria-hidden="true">'+contents+'</svg>';
 const gradient=(id,a,b,c)=>'<linearGradient id="p35-'+id+'" x2="0.35" y2="1"><stop stop-color="'+a+'"/><stop offset=".55" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>';
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const spot=(key,x,y,text,label,cl='')=>button(key,text,'p35-spot '+cl,'style="left:'+x+'%;top:'+y+'%" aria-label="'+label+'"');
 const swatch=color=>'<i class="p35-swatch" style="--stone:'+color+'"></i>';
 const highlight=on=>'aria-pressed="'+on+'"';
 const keys=['C','D','E','G','A'];
 const scale=[261.63,293.66,329.63,392,440];
 // Share the original artwork between the playable prop and its scrapbook print.
 const colors={berry:['#ffe2e3','#ff9fb2','#d86180'],lemon:['#fffae4','#ffdf81','#e0973d'],chocolate:['#dca179','#915043','#462139']};
 const slots=[[31,41],[44,26],[57,46],[70,32]];
 const fruit={
  berry:'<path d="M-14 -1C-18 -16 18 -16 14 -1Q0 29 -14 -1" fill="#e84463" stroke="#a42e4c"/><path d="m-11 -12 8 1 4 -6 3 6 8 0-8 3-3 5-4-5Z" fill="#71a474"/><path d="M-7 -4v2m13 0v2m-6 2v3" stroke="#ffd99c" stroke-width="2" stroke-linecap="round"/>',
  lemon:'<path d="M-17 0a17 17 0 0 1 34 0Z" fill="#ffdb58" stroke="#d88f29" stroke-width="3"/><path d="M-13 0h26M0 0v-15M0 0l-11-10M0 0l10-10" stroke="#fff9d9" stroke-width="2"/>',
  chocolate:'<g transform="rotate(-24)"><rect x="-13" y="-13" width="26" height="26" rx="3" fill="#703526"/><path d="M-9 9v-18H9M0-12v24M-12 0h24" stroke="#ba7462" stroke-width="2" fill="none"/></g>'
 };
 const palette=['#d46896','#a180d8','#55b8ac','#eed59c'],names=['Rose','Iris','Jade','Gold'];
 const pendants={
  moon:'M8-17a18 18 0 1 0 10 24A16 16 0 0 1 8-17Z',
  star:'M0-19l6 12 13 2-10 9 2 14-11-7-11 7 2-14-10-9 13-2Z',
  heart:'M0 17C-34-4-13-24 0-10C13-24 34-4 0 17Z'
 };
 const basket='<ellipse cx="160" cy="95" rx="130" ry="63" fill="#7f412a"/><ellipse cx="160" cy="79" rx="130" ry="63" fill="#bb7743" stroke="#ffc783" stroke-width="5"/>'+
  repeat(10,i=>'<path d="M'+(70+i*20)+' 43v72" stroke="#e49555" stroke-width="12"/>')+
  [[110,65],[210,65],[160,110]].map(([x,y])=>'<g transform="translate('+x+' '+y+')"><path d="M-48 12Q0-60 48 12C31 33-32 33-48 12" fill="url(#p35-dough)" stroke="#e2aa65" stroke-width="1.5"/><path d="M-32 10l10-17M-12 8l6-25M10 8l-3-24M30 11l-9-18" fill="none" stroke="#c58955" stroke-width="2.6"/></g>').join('');
 const photoViews={sky:[80,0,2.3,25],lights:[62,34,2.7,55],water:[100,54,4.35,78]},riverViews=
  {sky:[85,0,1.9,25],lights:[53,51,1.6,55],water:[41,100,2.15,78]};
 function cakeArt(icing,toppings){
  const palette=colors[icing]||['#fff9e4','#efd6b4','#eba778'];
  const art=gradient('frost',...palette)+gradient('plate','#faf4f9','#cfbedd','#796982')+
   '<ellipse cx="160" cy="127" rx="127" ry="27" fill="#2c142b66"/><ellipse cx="160" cy="119" rx="131" ry="28" fill="url(#p35-plate)" stroke="#ffde9e" stroke-width="3"/>'+
   '<path d="M59 60v47a101 26 0 0 0 202 0V60Z" fill="url(#p35-frost)"/><path d="M59 97a101 24 0 0 0 202 0" fill="none" stroke="#fff0d9" stroke-width="6"/>'+
   '<ellipse cx="160" cy="60" rx="101" ry="31" fill="'+palette[0]+'" stroke="#fff5ea" stroke-width="2"/>'+
   repeat(13,i=>'<circle cx="'+(61+16.5*i)+'" cy="'+(65+24*Math.sin(i*Math.PI/12))+'" r="7" fill="#fff5ee" stroke="#ffe0cc" stroke-width="1.5"/>')+
   slots.map(([x,y],i)=>toppings[i]?'<g transform="translate('+x*3.2+' '+y*1.6+')"><ellipse rx="18" ry="8" cy="5" fill="#fffbee"/>'+fruit[toppings[i]]+'</g>':'').join('');
  return art
 }
 function charmArt(id,beads){
  const chain=gradient('gold','#fff6c4','#efbb6c','#b77543')+
   '<ellipse cx="160" cy="58" rx="113" ry="43" fill="none" stroke="#ad8053" stroke-width="4"/><ellipse cx="160" cy="58" rx="113" ry="43" fill="none" stroke="#ffe0a2" stroke-width="2"/>'+
   repeat(13,i=>'<circle cx="'+(160-113*Math.cos(i*Math.PI/12))+'" cy="'+(58-43*Math.sin(i*Math.PI/12))+'" r="4.3" fill="url(#p35-gold)"/>')+
   repeat(6,i=>{
    const a=i/5*Math.PI,x=160-113*Math.cos(a),y=58+43*Math.sin(a);
    return '<g transform="translate('+x+' '+y+')">'+(i<beads.length?
     '<circle r="16" fill="'+palette[beads[i]]+'" stroke="#ffe5ab" stroke-width="2"/><circle cx="-5" cy="-6" r="5" fill="#ffffff85"/><path d="M-9 8Q0 16 9 7" stroke="#48274a45" fill="none" stroke-width="3"/>':
     '<circle r="15" fill="#44263f" stroke="#ffe6aa" stroke-dasharray="3 3"/><text y="4" text-anchor="middle" fill="#ffecc6" font-size="12">'+(i+1)+'</text>')+'</g>'
   })+'<circle cx="160" cy="107" r="6" fill="none" stroke="#edb570" stroke-width="3"/>'+
   (id?'<path transform="translate(160 130)" d="'+pendants[id]+'" fill="url(#p35-gold)" stroke="#ffedc8" stroke-width="1.75"/>':'');
  return chain
 }
 const details={song:/^[0-4]{4}$/,charm:/^[0-3]{6}$/,cake:/^[0-2]{4}$/,sing:/^[0-5]$/,cook:/^(?:012|021|102|120|201|210)$/,photo:/^[0-9]{2}$/};
 function valid(key,detail,result){
  if(typeof detail!=='string'||!Object.hasOwn(details,key)||!details[key].test(detail))return false;
  return key!=='photo'||Object.keys(photoViews).some(k=>(result===undefined||result===k)&&Math.abs(Number(detail)-photoViews[k][3])<9)
 }
 function art(key,result,detail){
  if(!valid(key,detail,result))return '';
  if(key==='cake'&&Object.hasOwn(colors,result))return image(cakeArt(result,Array.from(detail,n=>Object.keys(colors)[+n])));
  if(key==='charm'&&Object.hasOwn(pendants,result))return image(charmArt(result,Array.from(detail,Number)));
  if(key==='cook')return image(gradient('dough','#fff8de','#ffe7b0','#d4945f')+basket);
  return ''
 }
 function start(host,key,done,photoSrc){
  const reduced=db.still||matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root=document.createElement('section'),listen=new AbortController();
  root.className='p35 p35-'+key;
  root.innerHTML='<div class="p35-scene"></div><div class="p35-instructions"><span role="status" aria-live="polite"></span><b></b></div><div class="p35-controls"></div>';
  host.replaceChildren(root);
  const scene=root.querySelector('.p35-scene'),controls=root.querySelector('.p35-controls'),hint=root.querySelector('[role=status]'),count=hint.nextElementSibling;
  const find=k=>root.querySelector('[data-p35="'+k+'"]');
  const on=(el,type,fn)=>el.addEventListener(type,fn,{signal:listen.signal});
  let closed=false,finished=false,result='',detail='',press,slide,context;
  const timers=new Set();
  function after(t,fn){
   const id=setTimeout(()=>{timers.delete(id);if(!closed)fn()},t);
   timers.add(id)
  }
  function stop(){
   for(const id of timers)clearTimeout(id);
   timers.clear();
   if(context&&context.state!=='closed')context.close().catch(()=>{});
   context=null
  }
  function dispose(){
   if(closed)return;
   closed=true;stop();listen.abort();root.remove()
  }
  // Instrument tones are effects. Respect the player's sound, master and FX controls.
  function tone(f,hue='piano',duration=.48,gain=1){
   if(!playing||document.hidden||closed)return;
   const level=Math.min(1,Math.max(0,(db.volume??72)*(db.fxVolume??62)/10000));
   if(!level)return;
   try{
    context??=new (window.AudioContext||window.webkitAudioContext)();
    if(context.state==='suspended')context.resume().catch(()=>{});
    const t=context.currentTime;
    const partials=hue==='bell'?[[1,1],[2.01,.36],[3.02,.16]]:hue==='voice'?[[1,1],[2,.28],[3,.18]]:[[1,1],[2,.25],[4,.08]];
    for(const [multiple,amplitude] of partials){
     const osc=context.createOscillator(),env=context.createGain();
     osc.frequency.setValueAtTime(f*multiple,t);
     if(hue==='voice')osc.frequency.setValueAtTime(f*multiple*.973,t).linearRampToValueAtTime(f*multiple,t+.055);
     const amp=.28*gain*amplitude*level;
     env.gain.setValueAtTime(0,t).linearRampToValueAtTime(amp,t+(hue==='voice'?.065:.012));
     if(hue==='voice')env.gain.linearRampToValueAtTime(amp*.65,t+duration*.75);
     env.gain.exponentialRampToValueAtTime(.00001,t+duration);
     osc.connect(env);env.connect(context.destination);
     osc.onended=()=>{osc.disconnect();env.disconnect()};
     osc.start(t);osc.stop(t+duration+.01)
    }
   }catch{/* The visual rhythm remains playable with audio unavailable. */}
  }
  function paint(board,task,buttons='',counter=''){
   scene.innerHTML=board;hint.textContent=task;controls.innerHTML=buttons;count.textContent=counter
  }
  function end(id,message,design,extras=''){
   if(result||closed)return;
   result=id;detail=design;hint.textContent=message;count.innerHTML=icon('yes',19);
   controls.innerHTML=extras+row([button('reset',icon('undo',16)+'Redo','p35-retry'),button('finish','Finish together'+icon('arrow',17),'p35-primary')]);
   root.classList.add('p35-ready');
   for(const b of scene.querySelectorAll('button'))b.disabled=true
  }
  on(document,'visibilitychange',()=>{
   if(!context)return;
   if(document.hidden)context.suspend().catch(()=>{});
   else if(playing)context.resume().catch(()=>{})
  });
  on(root,'click',e=>{
   const b=e.target.closest('button[data-p35]');if(!b||closed||finished||b.disabled)return;
   const k=b.dataset.p35;
   if(k==='finish'&&result){finished=true;done(result,detail);return}
   if(k==='reset'){stop();begin()}
   else press?.(k);
   if(e.detail===0&&!closed&&!root.contains(document.activeElement)){
    const next=find('finish')||find(k)||root.querySelector('button:enabled,input:enabled');
    next?.focus()
   }
  });
  on(root,'input',e=>{if(!result)slide?.(e.target)});
  function karaoke(){
   let tune='',at=0,last=0,beats=0;
   const melodies={ballad:[0,1,2,1,2,0],pop:[2,1,0,1,2,1]};
   const lyrics={ballad:['Meet','me','on','the','last','train'],pop:['Turn','the','whole','town','up','loud']};
   const pitches=[0,2,3],tempo=()=>tune==='ballad'?670:465;
   function draw(){
    const seq=melodies[tune],sung=at===6;
    const text=seq?lyrics[tune].map((s,i)=>'<span class="'+(i<at?'past':i===at?'lit':'')+'">'+s+'</span>').join(' '):'Just the two of us';
    const track=seq?'<div class="p35-track">'+seq.map((n,i)=>'<span style="--lane:'+n+'" class="'+(i<at?'past':i===at?'lit':'')+'">'+['Low','Mid','High'][n]+'</span>').join('')+'</div>':'<div class="p35-emblem">'+icon('music',38)+'</div>';
    const stage=img('karaoke','','p35-bg')+'<div class="p35-song" style="--pulse:'+tempo()+'ms">'+track+'<div class="p35-lyrics">'+text+'</div></div>';
    if(!seq){
     paint(stage,'Choose a song to sing together.',row([button('ballad','Slow ballad'),button('pop','Dance pop')]));
     return
    }
    const keypad=row(['Low','Mid','High'].map((s,i)=>button('input'+i,icon('music',15)+s,'','data-lit="'+(i===seq[at])+'"')));
    paint(stage,'Tap the glowing notes. Catch the pulse for a bonus.',keypad,at+' / 6');
    if(sung)end(tune,beats?'In sync for '+beats+(beats===1?' beat.':' beats.')+' One last note together.':'You carry the tune. A second voice joins yours.',String(beats))
   }
   draw();
   press=k=>{
    if(result)return;
    if(!tune&&Object.hasOwn(melodies,k)){tune=k;draw();tone(scale[0]/2,'piano',.5);return}
    if(!tune||!k.startsWith('input'))return;
    const n=Number(k.slice(-1)),seq=melodies[tune];
    tone(scale[pitches[n]],'voice',tempo()/1000);
    if(seq[at]!==n){hint.textContent='Try the glowing '+['low','middle','high'][seq[at]]+' note again.';return}
    const now=performance.now();
    if(last&&Math.abs(now-last-tempo())<=180)beats++;
    last=now;at++;
    if(at%2===0||at===1)tone(scale[pitches[n]]*.75,'voice',tempo()/900,.65);
    draw()
   }
  }
  // The cake is built from layers so the player's choice of icing and every topping survive the reveal.
  function cake(){
   let icing='',selected='berry';
   const toppings=[];
   const titles={berry:'Berry',lemon:'Lemon',chocolate:'Cocoa'};
   function draw(){
    const art=cakeArt(icing,toppings);
    const filled=toppings.filter(Boolean).length;
    const targets=icing&&filled<4?slots.map(([x,y],i)=>toppings[i]?'':spot('top'+i,x,y,'+','Add '+titles[selected]+' topping at spot '+(i+1))).join(''):'';
    const choices=row(Object.keys(colors).map(k=>button(k,swatch(colors[k][1])+titles[k],'',highlight(!!icing&&selected===k))));
    paint(image(art)+'<div class="p35-hotspots">'+targets+'</div>',icing?'Choose a topping, then tap a + on the cake.':'Choose an icing for your cake.',choices,icing?filled+' / 4':'');
    if(filled===4)end(icing,'Four toppings. Two forks. Ready to share.',toppings.map(t=>Object.keys(colors).indexOf(t)).join(''))
   }
   draw();
   press=k=>{
    if(result)return;
    if(Object.hasOwn(colors,k)){if(!icing)icing=k;selected=k}
    else if(k.startsWith('top')&&icing)toppings[Number(k.slice(-1))]=selected;
    else return;
    soundMix.sound('cup',.22);draw()
   }
  }
  function photo(){
   const views=photoSrc?photoViews:riverViews;
   const url=photoSrc||src('river');
   let frame='',position=0,shot=false;
   const delta=()=>Math.abs(position-views[frame][3]);
   function adjust(){
    scene.querySelector('.p35-land').style.filter='blur('+Math.min(4,delta()/9)+'px)';
    scene.classList.toggle('p35-focus',delta()<9);
    count.textContent=delta()<9?'Sharp':position<views[frame][3]?'Right →':'← Left';
    find('shoot').disabled=delta()>=9
   }
   function draw(){
    const [x,y,z]=views[frame]||[50,50,1];
    const landscape='<div class="p35-frame"><div class="p35-land" style="background-image:url('+url+');transform-origin:'+x+'% '+y+'%;transform:scale('+z+')"></div>'+
     (shot?'':'<div class="p35-grid"></div><i class="p35-reticle"></i>')+'</div>';
    const targets=row(Object.keys(views).map(k=>button(k,k.charAt(0).toUpperCase()+k.slice(1),'',highlight(frame===k))));
    if(shot){
     paint('<div class="p35-print">'+landscape+'</div>','');
     end(frame,'You catch the moment just before the light changes.',String(position));return
    }
    const focus='<div class="p35-lens"><input type="range" min="0" max="100" step="1" aria-label="Lens focus" value="'+position+'">'+
     button('focus','Auto')+button('shoot',icon('camera',19),'','aria-label="Take photo"')+'</div>';
    paint(landscape,frame?'Slide into focus or tap Auto. Then take the shot.':'Choose what to frame in the viewfinder.',targets+(frame?focus:''));
    if(frame)adjust()
   }
   draw();
   slide=el=>{if(!shot&&frame){position=+el.value;adjust()}};
   press=k=>{
    if(shot)return;
    if(Object.hasOwn(views,k)){position=0;frame=k;draw();return}
    if(k==='focus'){position=views[frame][3];scene.parentElement.querySelector('input').value=position;adjust();soundMix.sound('click',.33)}
    if(k==='shoot'&&delta()<9){shot=true;soundMix.sound('shutter',.48);draw()}
   }
  }
  function charm(){
   const beads=[];
   function render(id){
    const chain=charmArt(id,beads);
    const full=beads.length===6;
    const items=full?Object.keys(pendants).map(k=>button(k,k.charAt(0).toUpperCase()+k.slice(1))):
     palette.map((c,i)=>button('bead'+i,swatch(c)+names[i]));
    paint(image(chain),full?'Pick a charm for the bracelet.':'String six beads in any colors you like.',row(items,'p35-palette')+(beads.length?button('undo',icon('undo',15)+'Remove last bead','p35-undo'):''),beads.length+' / 6');
    if(id)end(id,'You fasten the clasp together.',beads.join(''))
   }
   render();
   press=k=>{
    if(result)return;
    if(k.startsWith('bead')&&beads.length<6)beads.push(Number(k.slice(-1)));
    else if(k==='undo')beads.pop();
    else if(beads.length===6&&Object.hasOwn(pendants,k)){render(k);soundMix.sound('chime',.32);return}
    else return;
    soundMix.sound('click',.3);render()
   }
  }
  function cook(){
   const fillings={mushroom:['#bd7851','#825142'],chive:['#87be67','#317348'],tofu:['#fff1c1','#d8a757']};
   let flavor='',steaming=false,served=false;
   const folds=new Set();
   function wrapper(){
    const pair=fillings[flavor];
    if(!flavor)return '<ellipse cx="160" cy="82" rx="91" ry="56" fill="url(#p35-dough)" stroke="#e5b778" stroke-width="2"/>'+
     Object.keys(fillings).map((id,i)=>'<circle cx="'+(111+49*i)+'" cy="80" r="20" fill="'+fillings[id][0]+'" stroke="#ffe9c3" stroke-width="3"/>').join('');
    return '<path d="M56 95Q160-20 264 95L257 103Q160 146 63 103Z" fill="url(#p35-dough)" stroke="#e0b376" stroke-width="2"/>'+
     '<ellipse cx="160" cy="89" rx="74" ry="26" fill="'+pair[1]+'"/>'+
     repeat(38,i=>'<rect x="'+(91+((i*33)%130))+'" y="'+(79+Math.sin(i)*10)+'" rx="4" width="13" height="10" transform="rotate('+(i*32)+' '+(97+(i*33)%130)+' '+(85+Math.sin(i)*10)+')" fill="'+pair[0]+'"/>')+
     '<path d="M56 95Q160 115 264 95Q246 153 160 148Q74 153 56 95" fill="url(#p35-dough)" stroke="#e6bf89" stroke-width="2"/>'+
     repeat(3,i=>folds.has(i)?'<g transform="translate('+(101+59*i)+' '+(i===1?52:72)+') rotate('+((i-1)*23)+')"><path d="M-37 62Q-40-21-26-18Q-4-5 5-18Q28-34 40 56" fill="url(#p35-dough)"/><path d="M-20 43Q-16 13-23-14M23 41Q25 23 14-12" fill="none" stroke="#e4b782" stroke-width="3"/></g>':'')
   }
   function render(){
    const ready=folds.size===3;
    const art=gradient('dough','#fff8de','#ffe7b0','#d4945f')+(ready?basket:wrapper());
    const marks=flavor&&!ready?repeat(3,i=>folds.has(i)?'':spot('pinch'+i,31+i*19,i===1?27:40,String(i+1),'Pinch fold '+(i+1))):'';
    const choices=flavor?button('steam',icon('spark',16)+'Steam together','p35-primary'):row(['Mushroom','Chive','Tofu'].map(n=>button(n.toLowerCase(),n)));
    const mist=steaming||served?'<span class="p35-mist"><i></i><i></i><i></i></span>':'';
    paint(image(art)+'<div class="p35-hotspots">'+marks+'</div>'+mist,steaming?'The lid starts to rattle…':ready?'Your partner adds two more to the steamer.':flavor?'Tap the three folds to pinch the edges shut.':'Choose your dumpling filling.',!flavor||ready&&!steaming?choices:'',flavor&&!ready?folds.size+' / 3':'');
    if(served)end(flavor,'Steam curls up as you lift the lid. Time to taste.',[...folds].join(''))
   }
   render();
   press=k=>{
    if(result||steaming)return;
    if(!flavor&&Object.hasOwn(fillings,k))flavor=k;
    else if(k.startsWith('pinch')&&flavor)folds.add(Number(k.slice(-1)));
    else if(k==='steam'&&folds.size===3){
     steaming=true;render();soundMix.sound('rustle',.38);
     after(reduced?130:1350,()=>{steaming=false;served=true;render();soundMix.sound('cup',.3)});return
    }else return;
    soundMix.sound('cup',.22);render()
   }
  }
  function song(){
   let instrument='',notes=[],inPlay=false;
   const piano=()=>instrument==='piano';
   function draw(){
    const board='<div class="p35-studio"><div class="p35-steps">'+repeat(4,i=>'<div data-slot="'+i+'"><i style="--level:'+(notes[i]??-1)+'"></i><b>'+(keys[notes[i]]||'·')+'</b></div>')+'</div><span class="p35-harmony">'+(inPlay?'Your melody + their harmony':instrument?(piano()?'Piano':'Bells')+' · four beats':'A tune for two')+'</span></div>';
    const full=notes.length===4;
    const picker=row([button('piano',icon('music',16)+'Piano'),button('bell',icon('spark',16)+'Bells')]);
    const keyboard=row(keys.map((n,i)=>button('note'+i,n)),'p35-keys'+(piano()?'':' p35-bells'));
    const controls=instrument?(full?button('listen',icon('play',16)+'Play our duet','p35-primary'):keyboard)+(notes.length?button('undo',icon('undo',15)+'Undo note','p35-undo'):''):picker;
    paint(board,inPlay?'They find a harmony beneath your four notes.':full?'Listen to your loop together.':instrument?'Pick four notes. Your partner will play along.':'Choose an instrument for your melody.',inPlay?'':controls,instrument&&!inPlay?notes.length+' / 4':'')
   }
   function beat(i){
    const j=i%4;
    scene.querySelectorAll('[data-slot]').forEach((el,k)=>el.classList.toggle('p35-now',k===j));
    tone(scale[notes[j]],instrument,.46);
    const second=[.75,.75,.8,.6667,.6667][notes[j]];
    tone(scale[notes[j]]*second,'piano',.5,.55);
    if(i<7)after(308,()=>beat(i+1));
    else after(316,()=>{inPlay=false;end(instrument,'Two parts come together. Your first duet.',notes.join(''),button('again',icon('play',14)+'Play again','p35-undo'))})
   }
   draw();
   press=k=>{
    if(inPlay)return;
    if(k==='listen'||k==='again'){result='';inPlay=true;draw();beat(0);return}
    if(result)return;
    if(!instrument&&(k==='piano'||k==='bell')){instrument=k;tone(scale[0],k)}
    else if(k.startsWith('note')&&notes.length<4){
     const n=Number(k.slice(-1));notes.push(n);tone(scale[n],instrument)
    }else if(k==='undo')notes.pop();else return;
    draw()
   }
  }
  function begin(){
   root.classList.remove('p35-ready');result=detail='';press=slide=undefined;
   scene.classList.remove('p35-focus');
   ({sing:karaoke,cake,photo,charm,cook,song})[key]()
  }
  begin();
  return dispose
 }
 return {start,valid,art,keys,photoViews,names}
})();

// The standalone picker never touches the current story. In-story dates are
// bound to the invitation that opened them, with a single save on Finish.
const falling=(()=>{
 const {dates,keys,field}=ftStory,tones={spark:'New spark',near:'In love',friend:'Friends'};
 const name=id=>cast[id].first;
 let actor='jiho',tone='spark',date=null,cleanup=null;
 function stop(){if(cleanup){cleanup();cleanup=null}}
 function art(key){
  const n=keys.indexOf(key);
  return '<span class="ftArt" aria-hidden="true" style="background-image:url('+src('falling'+Math.floor(n/2))+');background-position:center '+(n%2?'bottom':'top')+'"></span>'
 }
 function launches(){
  return '<div class="ftLaunches">'+
   B('ft:menu',icon('star',21)+'<span><b>Falling for You</b><small>6 activities</small></span>','ftLaunch')+
   B('us:gallery',icon('film',19)+'<span><b>Unspoken Feelings</b><small>12 dates</small></span>','ftLaunch usLaunch')+'</div>'
 }
 function menu(){
  const actors=playIds.map(id=>B('ft:cast:'+id,img(id)+name(id),'ftCast','aria-pressed="'+(actor===id)+'"')).join('');
  const moods=Object.entries(tones).map(([v,title])=>B('ft:tone:'+v,title,'','aria-pressed="'+(v===tone)+'"')).join('');
  const cards=keys.map(key=>B('ft:pick:'+key,art(key)+'<b>'+dates[key].what+icon('go',14)+'</b>','ftCard')).join('');
  panelUI('ftMenu','Falling for You',
   '<div class="ftCastRow" role="group" aria-label="Choose who to meet">'+actors+'</div>'+
   '<div class="ftMoods" role="group" aria-label="Relationship">'+moods+'</div>'+
   '<div class="ftGrid">'+cards+'</div>'+
   B('ft:surprise',star()+' Surprise me','secondary fill ftRandom')+
   '<p class="ftNote">Play freely here. To keep a memory in your journal, accept an invitation during the story.</p>','ftPicker')
 }
 function banner(x,caption){
  return '<div class="ftBanner">'+art(x.key)+img(datePortrait(x.actor,x.ep),name(x.actor),'ftPortrait')+
   '<div><small>'+esc(x.city||tones[x.tone])+' · '+esc(name(x.actor))+'</small><b>'+esc(caption)+'</b></div></div>'
 }
 function intro(x){
  date=x;
  const d=dates[x.key];
  panelUI('ftIntro',d.name,banner(x,d.place)+
   '<p class="ftLine">“'+esc(fallingLines[x.actor].invitations[x.key])+'”</p>'+
   '<p class="ftLead">'+esc(d.lead)+'</p>'+
   (x.id?cont('ft:full','Play the full date','fill')+B('ft:start','Quick activity · '+d.what,'quiet fill ftOther'):cont('ft:start',d.what,'fill'))+B(x.id?'mobile:read:'+field(x.id):'ft:home',icon('back',15)+(x.id?' Back to chat':' Other plans'),'quiet fill ftOther'),'ftDialog');
 }
 function start(){
  const x=date;
  if(x.id&&!current(x))return;
  soundMix.unlock();
  panelUI('ftPlay',dates[x.key].what,
   '<div class="ftCompanion">'+img(datePortrait(x.actor,x.ep))+'<span><b>'+name(x.actor)+'</b><small>“'+esc(fallingAsides[x.actor][x.key])+'”</small></span>'+navMusic()+'</div><div class="ftPlay"></div>','ftDialog ftActivity');
  cleanup=play35.start(panel.querySelector('.ftPlay'),x.key,(result,detail)=>{
   if(mode!=='ftPlay'||x!==date||!Object.hasOwn(dates[x.key].results,result))return;
   if(x.id&&!current(x)){hide();return}
   const final={...x,status:'done',result,tone:x.id?ftStory.tone(run.s):x.tone};
   if(x.id)save(final,detail);
   after(final,false);soundMix.sound('chime',.32)
  },src('falling1'))
 }
 function after(x,reading){
  date=x;
  const d=dates[x.key],out=d.results[x.result];
  const buttons=reading?B('journal:cast',icon('book',17)+' View bonds','secondary fill'):
   x.id?cont('ft:back','Back to the story','fill')+B('mobile:read:'+field(x.id),'Read '+name(x.actor)+'’s message','quiet fill ftOther'):
   cont('ft:home','Choose another outing','fill')+B('ft:again',icon('undo',15)+' Play again','quiet fill ftOther');
  panelUI('ftAfter',d.name,'<div class="ftAfter">'+banner(x,out[0])+
   '<p class="ftLead">'+esc(out[1])+'</p><p class="ftLine">'+esc(ftStory.parting(run?.s,x))+'</p>'+
   (x.id?'<p class="ftNote">Episode '+pad(x.ep)+' · Journal → Bonds</p>':'')+buttons+'</div>','ftDialog')
 }
 function album(s,id){
  const memories=ftStory.album(s,id);
  if(!memories.length)return '';
  return '<div class="ftAlbum"><div class="mini">'+name(id)+' · Time together</div>'+memories.map(x=>
   B('ft:read:'+x.id,art(x.key)+'<span><b>'+esc(dates[x.key].results[x.result][0])+'</b><small>'+x.city+' · Ep '+pad(x.ep)+'</small></span>'+icon('go',17),'ftMemory')).join('')+'</div>'
 }
 function slot(s,d){
  const x=ftStory.prompt(s,d.ep);
  let html='';
  if(x){
   const title=x.key?x.status==='yes'?'Resume outing':x.status==='later'?'Still free?':'Invitation':'New message';
   const message=x.key?dates[x.key].name+' · '+dates[x.key].what:ftStory.transcript(x)[0];
   html=B('mobile:read:'+field(x.id),img(datePortrait(x.actor,x.ep))+
     '<span><b>'+name(x.actor)+' <em>'+title+'</em></b><small>'+esc(message)+'</small></span>'+icon('go',17),'ftPing')
  }
  return '<div class="ftSlot" aria-live="polite">'+html+'</div>'
 }
 function chat(e,bubble){
  const x=e.ft,a=fallingLines[x.actor],[line,me,answer,after]=ftStory.transcript(x);
  const choice=(v,text,cls='mobReply')=>B('ft:'+v+':'+x.id,esc(text)+(cls==='mobSkip'?'':icon('go',15)),cls);
  let h=bubble(line);
  if(x.key)h+='<div class="ftAttachment">'+art(x.key)+'<span>'+x.city+' · '+dates[x.key].what+'</span></div>';
  if(me)h+='<div class="mobBubble mine">'+esc(me)+'</div>'+bubble(answer);
  const reel=e.full;
  if(reel)h+='<div class="mobSection">After you parted</div>'+(goodbye.note(reel)?bubble(goodbye.note(reel)):'')+B('sb:open','View scrapbook','mobOpen');
  else if(after)h+='<div class="mobSection">After you parted</div>'+bubble(after)+choice('read','View memory','mobOpen');
  else if(e.live){
   h+='<div class="mobSection">'+(x.key?'Your invitation':'Your reply')+'</div><div class="mobReplies">';
   if(!x.key)h+=choice('kind',a.texts[x.text].kind[0])+choice('joke',a.texts[x.text].joke[0])+choice('quiet','Leave on read','mobSkip');
   else h+=choice('yes',x.status==='yes'?'Resume outing':x.status==='later'?'I’m ready now.':'Count me in.')+
    (x.status==='new'?choice('later','Can we go a little later?'):'')+choice('decline','I’ll pass this time.','mobSkip');
   h+='</div><div class="mobFoot">'+(x.key?'Available this episode. It’s fine to say no.':'Reply before this episode ends.')+'</div>'
  }else h+='<div class="mobFoot">'+(x.status==='quiet'?'Left on read':answer&&x.status!=='later'&&x.status!=='yes'?'Delivered':'Reply window closed')+'</div>';
  return h
 }
 function current(x){
  if(view!=='game'||!run)return false;
  const now=ftStory.read(run.s,x.id);
  return now&&ftStory.pack(now)===ftStory.pack(x)&&ftStory.live(run.s,scene(run.s).ep,now)
 }
 function save(x,detail){
  const s=run.s,next=copy(s),done=x.status==='done';
  const label=done?'Together · '+dates[x.key].what+' with '+name(x.actor):name(x.actor)+' · '+(ftStory.transcript(x)[1]||'Left on read');
  next.f[field(x.id)]=ftStory.pack(x);
  if(done&&typeof goodbye!=='undefined')goodbye.addQuick(s,next,x,detail);
  if(run.trail.length<490)run.trail.push({s,label,...(done?{}:{phone:true})});
  run.s=next;persist();
  if(done&&s.node==='rain'&&x.key==='sing'&&typeof stage31!=='undefined'&&!stage31.full&&typeof paint==='function'){paint(true);return}
  const d=scene(next);
  root.querySelectorAll('.ftSlot').forEach(el=>el.outerHTML=slot(next,d));
  root.querySelectorAll('.mobLaunch').forEach(el=>el.outerHTML=phoneButton(next))
 }
 function reply(k,id){
  const x=ftStory.read(run.s,id);
  if(!x||!current(x)||!(x.key?['yes','decline','later']:['kind','joke','quiet']).includes(k))return;
  if(k==='later'&&x.status!=='new')return;
  const answer={...x,status:k,wait:k==='later'?run.s.node:''};
  if(x.status!==k)save(answer);
  if(k!=='quiet')soundMix.sound('ping',.33);
  if(k==='yes')intro(answer);
  else openPhone('read',field(id))
 }
 function action(k,w){
  if(k==='menu'&&view==='home'){actor=run?.s.who||'jiho';tone='spark';date=null;menu();return}
  if(mode==='ftMenu'){
   if(k==='cast'&&playIds.includes(w)||k==='tone'&&Object.hasOwn(tones,w)){
    if(k==='cast')actor=w;else tone=w;
    const el=panel.querySelector('[data-a="ft:'+k+':'+w+'"]');
    for(const button of el.parentNode.children)button.setAttribute('aria-pressed',String(button===el));
    return
   }
   if(k==='surprise'||k==='pick'&&keys.includes(w)){
    const key=k==='surprise'?keys[Math.floor(Math.random()*keys.length)]:w;
    intro({actor,tone,key,ep:actor==='mali'||actor==='niran'?5:1})
   }
   return
  }
  if(k==='home'&&view==='home'){date=null;menu();return}
  if(k==='full'&&mode==='ftIntro'&&date?.id){goodbye.invite(date);return}
  if(k==='start'&&mode==='ftIntro'&&date){start();return}
  if(mode==='ftAfter'&&date){
   if(k==='again'&&!date.id){start();return}
   if(k==='back'){hide();return}
  }
  if(run&&Object.hasOwn(ftStory.slots,w)){
   if(k==='read'){
    const x=ftStory.read(run.s,w);
    if(x?.status==='done'){
     const full=typeof goodbye!=='undefined'&&goodbye.parse(run.s.f[goodbye.field(w)]);
     if(full&&full.finish!=='quick'){
      const i=goodbye.collection().findIndex(el=>el.seq===full.seq);
      if(i>=0){scrapbook36.action('open');scrapbook36.action('date',String(i));return}
     }
     after(x,true)
    }
   }else if(mode==='phone'&&view==='game')reply(k,w)
  }
 }
 return {action,launches,stop,slot,album,chat,current}
})();

// Before You Say Goodbye. An object in each arrival gets its second meaning
// in the earlier scene. The friend routes have their own reveals.
const drama36 = {
 jiho:{
  approach:'Jiho waves with both hands. A little blue paper star flies out of one. “Oh, good. I’d planned a much cooler entrance.”',
  light:'He dusts off the star. “My stunt double. Takes all the dangerous falls.”',
  private:'“I practiced what I wanted to say to you all afternoon.” Jiho looks up. “Would you believe I can only remember the bit where you say yes?”',
  love:'Jiho turns the paper star between his fingers. “Sometimes you look at me like that and I’m back at the beginning, hoping you’ll pick me.”',
  friend:'“You know what I miss on set?” His shoulders drop. “Having a friend I can be terrible at something with.”',
  pov:'Jiho sits on the floor with a page of dialogue. Under his name are seven versions of the same line. Under yours, a big empty space.',
  secret:'He tries once more. “Stay a little longer. I like who I am when I’m with you.” Then he cuts out that line and folds it into a star.',
  palPov:'He calls Grandma. “What do you give a friend who always gets you out of the house?” Over the phone she teaches him to fold a star.',
  confess:'For once, the leading man misses his cue. “Sorry. Could I hear that again? I want to remember your voice when you say it.”',
  quiet:'Jiho lets the pause stretch. When he finally smiles, it starts on one side and takes its time reaching the other.',
  stay:'Jiho holds up a finger. “One more minute? I can do a whole silent comedy in a minute.” His eyebrows have already started.',
  space:'“Of course.” Jiho gives you room and slips the star into his pocket. “Thanks for saying it out loud.”',
  farewell:'Three steps away, Jiho turns to wave. He catches you turning too. You both try again and get exactly three steps.',
  friendbye:'He bows so low the star tumbles out again. This time you catch it. “See? We’re getting good at this.”',
  late:'Grandma asked how it went. Apparently I’ve spent eleven minutes describing the first ten seconds.',
  conflict:{
   intro:'An entertainment account posts a close crop of the two of you and calls it a secret date. Jiho’s agent has a denial ready. Your name is in it.',
   ask:'“Did you tell them they could speak for me?”',
   answer:'Jiho takes his thumb off Send. “I asked them to protect you. I didn’t read past the headline.”',
   repair:'“I’m sorry I took over,” he says. You admit you’d already decided what he meant. Together you ask for the photo to come down and keep the rest private.',
   wait:'Jiho calls his agent. “Hold everything. Neither of us has agreed to a word of this.” He leaves the draft with you to read in your own time.',
   apart:'“I’ll get your name out of it.” He steps aside so you can leave. Before you reach the corner, your name is gone from the draft.'
  }
 },
 mira:{
  approach:'Mira holds out a pen like a microphone. “One question for our audience of two. How does it feel to have the evening off?”',
  light:'She holds the pen to her own lips. “This just in. Choi Mira has a spot of ink on her nose and nobody told her.”',
  private:'“I keep writing a scene where two people get this close.” Mira lowers the pen. “I keep getting stuck right here.”',
  love:'“I can tell when you’re about to smile.” Her eyes dip to your mouth. “I still get a little nervous waiting for it.”',
  friend:'Mira tears a page in half and hands you a piece. “Top secret. Write the worst advice anybody ever gave you. I’ll do mine.”',
  pov:'In the back of a taxi, Mira coaxes a leaky pen to life. She checks her reflection in the window and misses one small spot of ink.',
  secret:'She fills a page with reasons to see you again. At the bottom she writes, “What if I just said I missed you?” She circles it until the ink comes through.',
  palPov:'In her notebook she writes a dedication. “For the friend who can make me laugh in the middle of a crying scene.” She leaves room for your worst joke.',
  confess:'Mira opens her mouth. For a second you can see her searching for the perfect line. “Oh,” she says instead, and covers a helpless smile with both hands.',
  quiet:'She offers you the pen, cap first. You draw two dots on a scrap of paper. She adds a third.',
  stay:'“Would you stay for the credits?” Mira tucks the pen away. “There’s a bit I’m hoping you’ll like.”',
  space:'Mira closes her notebook. “All right. You get to decide where we stop.”',
  farewell:'“I’ll call you when I think of a better last line.” Halfway down the path, your phone rings. She’s still in sight.',
  friendbye:'Mira waves both arms like a castaway. You wave back just as wildly. A passing stranger joins in.',
  late:'I’ve been trying to write about tonight. I got as far as the date and then I just sat here smiling.',
  conflict:{
   intro:'Mira’s phone lights up with a page of script. You recognize a joke you told her in confidence. A producer has written, “We’re keeping this bit.”',
   ask:'“Who else has read what I told you?”',
   answer:'“One producer. I changed the names and thought that was enough.” Mira locks the screen. “I should have asked you.”',
   repair:'“I’m sorry,” she says, and asks the producer to cut the page. You tell her why the joke mattered. For once she leaves the pen alone.',
   wait:'Mira withdraws the page. “You can tell me what you want to keep private another day. Until then, all of it stays here.”',
   apart:'She asks the producer to delete the draft. “I’ll send you confirmation when it’s gone.” You leave the rest of the conversation for another time.'
  }
 },
 doy:{
  approach:'Doyun is peering through a square he’s cut in a piece of card. He tilts it toward you. “Here. Look at that little patch of light.”',
  light:'You move the frame until all you can see is his left eyebrow. It rises slowly. “An ambitious composition.”',
  private:'Doyun lowers the frame. “I’m usually quite good at knowing when someone wants me to come closer. With you I keep hoping too hard.”',
  love:'He studies your face for a long moment. “I know what you look like in a hundred kinds of light. This one’s going to be hard to beat.”',
  friend:'“Can I be in the picture for once?” Doyun holds up the empty frame. “I’m told I have a good side. Help me find it.”',
  pov:'At a copy shop Doyun traces the outline of a small photograph on a card. He cuts out the middle with a borrowed pair of nail scissors.',
  secret:'He tries the frame in a mirror, then widens it by a thumb. He wants to know what it feels like to stand in a picture beside you.',
  palPov:'His father asked for a picture of the friend he’s always talking about. Doyun decides to let you pick what goes in it, even if it’s just the sky.',
  confess:'Doyun lets out a breath. “I nearly walked right past you the first day.” His voice drops. “Imagine missing this.”',
  quiet:'He holds the little frame up between you. Through it you watch a tiny muscle in his jaw finally relax.',
  stay:'Doyun puts the card away. “I found a longer route back. Do you have time to get a little lost with me?”',
  space:'“Sure.” Doyun moves back a pace. He gives you a moment to find your own way out of the silence.',
  farewell:'Doyun lifts the frame to his eye. Just before you leave it, he puts it down and waves with his whole arm.',
  friendbye:'Doyun lines up your shadows in the little frame. “This one’s for Dad.” You give his shadow a pair of rabbit ears.',
  late:'I put the card up against the window. All I can see through it is a chimney. I think you had a better eye.',
  conflict:{
   intro:'A crew chat fills with congratulations. Doyun has been offered a winter shoot in Iceland. It’s the first you’ve heard of it.',
   ask:'“When were you going to tell me?”',
   answer:'“When I knew what I wanted.” He rubs a crease into the card. “I was scared I’d stay if you asked me to.”',
   repair:'“I’m sorry you found out that way.” You admit you’d assumed he was leaving. He shows you the dates, and you pick a night to talk before he answers.',
   wait:'Doyun writes the decision date on the card. “Take your time. I need a little too.” You agree to sleep on it.',
   apart:'“The job is my decision. You don’t owe me an answer tonight.” He messages the crew himself. You head home on your own.'
  }
 },
 haeun:{
  approach:'Haeun holds up two lengths of ribbon, one red, one gold. “Pick a color. I’ve got a very important decision to blame on you.”',
  light:'She knots both ribbons around her wrist. “The client was impossible. Wanted the whole shop.”',
  private:'Haeun starts to reach for your collar. Her hand stops halfway. “It’s perfectly straight. I was looking for an excuse.”',
  love:'“I used to take my glasses off when you looked at me like that.” Haeun pushes them up her nose. “I’d hate to miss it now.”',
  friend:'She shows you a tiny crooked seam on her wristband. “I’m trusting you with the family shame. I still can’t sew left-handed.”',
  pov:'The others have gone. Haeun sits at a worktable cutting ribbons to exactly the length of a narrow pocket hidden inside her jacket.',
  secret:'A row of small knots runs along one ribbon. One for every time she almost asked you to stay. She’s down to the last inch.',
  palPov:'She’s making a little pull for the zip she can never reach. She remembers you asking, “Who fixes your clothes?”',
  confess:'Haeun takes off her glasses and polishes them on a ribbon. “I know. They were perfectly clean. I need a second.”',
  quiet:'The ribbons at her wrist stir in a tiny breeze. Haeun watches them until the pink in her cheeks has almost faded.',
  stay:'“Can I borrow another ten minutes?” Haeun tucks the ribbons into her pocket. “I promise I won’t spend them fixing anything.”',
  space:'She takes a step back. “Right here is good. Tell me if you need more room.”',
  farewell:'At the last moment Haeun waves. A streak of red and gold follows her wrist through the dark.',
  friendbye:'Haeun gives you a solemn salute. “If anybody asks, I was brilliant company and I went to bed early.”',
  late:'There’s a bit of gold thread on my phone. I’ve carried it all the way back without brushing it off.',
  conflict:{
   intro:'A man appears on Haeun’s video call. “There you are.” You’ve seen his face in her photos. Haeun moves the screen so you disappear.',
   ask:'“Why did you move me out of the picture?”',
   answer:'“My ex. I got tired of explaining every face in the background.” She puts the tablet down. “I still move the screen without thinking.”',
   repair:'She apologizes for making you feel hidden. You tell her what you feared. “Next time I’ll let it ring,” she says, and when it does, she does.',
   wait:'Haeun switches off the tablet. “We can talk when you’re ready. I’d like to work out why I picked up in the first place.”',
   apart:'“I understand.” Haeun packs away the tablet. This time, when his name lights up her phone, she lets the call go.'
  }
 },
 niran:{
  approach:'Niran puts two closed fists in front of you. “One contains the best tamarind sweet in the world. The other one does too.”',
  light:'He squints at the wrapper. “Mild, it says.” His eyes are watering. “I’d like to meet the person who wrote that.”',
  private:'Niran smooths out a wrapper. “I had a whole list of things I could offer you if you stayed. Can I just say I’d like you to?”',
  love:'“You know the little glance you give me before you try something new?” Niran smiles. “I get to be the first person you tell.”',
  friend:'“We need a rule.” He counts on his fingers. “One night a month when neither of us has to look after anybody. Can we start now?”',
  pov:'Niran drops two sweets into his pocket. Then a third, a fourth, a whole fistful. His mother’s voice crackles from the phone propped on a jar.',
  secret:'“What happens when the sweets run out?” she asks. He thinks about it. “I hope we’ll still be sitting there.” He puts all but two back.',
  palPov:'“Try sitting down with your friend for once,” his mother says. Niran looks at the empty chair across from him, then puts all but two sweets back.',
  confess:'Niran sits very still. “Give me a minute. Normally this is when I’d go and check on something in the kitchen.” He stays exactly where he is.',
  quiet:'He folds the crinkly wrapper smaller and smaller until it’s a neat little square. He leaves it between you like a tile in a game.',
  stay:'“Have you got a few more minutes?” Niran turns out his empty pockets. “Just us. I’ve run out of bribes.”',
  space:'“Okay.” He puts his hands in his pockets. “You don’t have to make me feel better about it.”',
  farewell:'Niran starts to ask if you’ve eaten enough. He catches himself. “I’m going to miss you on the way home.”',
  friendbye:'Niran raises an imaginary glass. “To getting an evening off.” You clink yours against it and make a spectacular smashing sound.',
  late:'I’ve just found the receipt. The woman at the sweet shop put a little tick beside “regular customer.” I took you to my best place.',
  conflict:{
   intro:'Niran’s mother calls on video. “Everyone, come say hello!” A dozen faces crowd the screen. Niran had promised it would be just her.',
   ask:'“Did you know your whole family would be there?”',
   answer:'“I saw the extra chairs when she called earlier. I hoped she’d wait.” He ends the call. “I should have warned you.”',
   repair:'“I’m sorry,” Niran says. You ask to meet his family one person at a time. His mother replies with a picture of one chair.',
   wait:'“I’ll tell her we’ll call another day.” Niran silences the family chat. “You can pick the day. Or leave it open.”',
   apart:'He tells his family he got the timing wrong. “Go on. I can handle my aunties.” The last thing you hear is a chorus of protests about the word aunties.'
  }
 },
 mali:{
  approach:'Mali taps a little rhythm on the back of her phone. “That’s the sound your feet make when you’re nearly here. I know it round corners.”',
  light:'She tries a much louder version. “And that’s you when somebody’s just said the words free breakfast.”',
  private:'“You know that little catch in my voice when I say your name?” Mali tries it. There it is. “I keep it in every take.”',
  love:'“When I can’t sleep, I make a list of the sounds I’d like to wake up to.” She nudges a pebble with her shoe. “You’ve taken over the first page.”',
  friend:'“I need a second opinion.” Mali taps out a tune on her phone. “Does that sound suspiciously like a washing machine finishing a cycle?”',
  pov:'Mali plays back a recording of an empty stairwell. At eleven seconds, three quick footsteps. At twelve, a small sound right beside the mic.',
  secret:'She turns the volume up. It’s her own breath catching as she realizes who’s coming up the stairs. She moves the start of the track back a second.',
  palPov:'She listens twice before she recognizes her own snort of laughter. She names the track “My friend arriving with very bad gossip.”',
  confess:'Mali’s fingers stop tapping. “I was trying to think what chord goes under that.” She looks up. “I like it just as it is.”',
  quiet:'She slips her headphones down around her neck. For a while the only beat is the one you feel in your own fingertips.',
  stay:'“Want to stay for one more song?” Mali smiles a little sideways. “Fair warning. Some of mine are very long.”',
  space:'“Thanks for telling me.” She gives you space. She slips her phone into her bag.',
  farewell:'Mali taps out your footsteps against her palm. You match them for a few paces, then throw in a skip just to hear her laugh.',
  friendbye:'Mali starts the beat for a grand exit. You march off together in opposite directions and immediately lose the rhythm.',
  late:'You’ve ruined that little rhythm for me. Every time I play it I look up to see if you’re here.',
  conflict:{
   intro:'A voice note from Mali lands on your phone while she’s beside you. “I can’t keep doing this.” The note cuts off. Her thumb freezes over the screen.',
   ask:'“Can you tell me how that sentence ends?”',
   answer:'“I can’t keep doing this thing where I tell you I’m fine and then turn down a whole evening because I’m exhausted.” She shows you six unfinished drafts.',
   repair:'“I’m sorry I left you guessing.” You tell her how you’d mistaken tiredness for distance. You agree that one word, “rest,” is enough to change a plan.',
   wait:'“Can we sleep first?” Mali asks. You both put your phones away. The next conversation can start in daylight.',
   apart:'Mali nods. “I’ll leave it there.” She puts the phone away, and you each find your own way home.'
  }
 }
};

// A date can take place with any of the six. The location beats describe
// what you share, leaving the relationship and its boundaries to the player.
const stops36 = {
 han:{
  name:'Han River',city:'Seoul',title:'The second firework',
  travel:'From the train window you see picnic mats scattered along the riverbank. A text from {n} says, “Look for the world’s smallest picnic.”',
  meet:'Two steaming pans of ramyeon barely fit on the mat. A firework goes off so close you feel the pop in your ribs.',
  choices:[
   ['Share the last egg.','You split the yolk with a chopstick. {n} catches the runaway half a breath before it lands on the mat.'],
   ['Guess the next color.','“Gold,” you both say. The sky turns a magnificent green. {n} insists on a recount.'],
   ['Watch the river instead.','The sky goes dark. Down on the water the colored sparks keep moving, all the way to the tip of your shoe.']
  ],
  goodnight:'A ferry crosses the last reflection. People start rolling up their picnic mats in the dark.'
 },
 tower:{
  name:'Namsan Tower',city:'Seoul',title:'Two keys',
  travel:'The cable car lifts clear of the trees. High above Seoul, {n} has sent a picture of a tiny brass padlock with two keys.',
  meet:'At the railing, thousands of little promises rattle in the breeze. {n} uncaps a pen. “We get about twelve letters.”',
  choices:[
   ['Write “Find me here.”','{n} adds a crooked arrow pointing at your feet. You fix the lock where you’ll both be able to reach it.'],
   ['Invent a secret alphabet.','A loop, a wave and two dots. {n} copies the symbols onto a palm. Only the two of you can read the lock.'],
   ['Keep the lock for another day.','{n} slips one key onto your ring and keeps the other. “Good. I was feeling a lot of pressure from that poem over there.”']
  ],
  goodnight:'The cable car slides down through the treetops. On the glass your reflections float over a city full of windows.'
 },
 jeju:{
  name:'Jeju coast',city:'Jeju',title:'The scenic route',
  travel:'A little cream-colored rental car waits by the ferry terminal. {n} has stuck a paper sign in the window. “No schedules.”',
  meet:'At a bend in the coast road, you pull into a lookout. The sun is sliding between two black rocks. There’s a camera in the glove compartment.',
  choices:[
   ['Frame the sea in the wing mirror.','A tiny sunset fits inside the silver rim. In the corner, {n} is trying very hard to get out of the picture.'],
   ['Set a timer and run into the shot.','You make it with a second to spare. {n} is still waving at the camera like it’s a passing ship.'],
   ['Make a postcard out of the road map.','You draw the two rocks. {n} adds an orange dot for the car, then two smaller dots for the people who took the long way round.']
  ],
  goodnight:'The lighthouse blinks on. Salt dries in little stars on the windshield.'
 },
 busan:{
  name:'Gwangalli Beach',city:'Busan',title:'Below the tide line',
  travel:'The bus turns a corner and the sea fills every window. {n} sends one instruction. “Bring shoes you can carry.”',
  meet:'Shoes in hand, you step onto the wet sand. Under the bridge lights the moon has laid a narrow path across the bay.',
  choices:[
   ['Dare the tide to catch you.','The foam creeps closer. {n} lasts exactly one second longer than you, then runs the wrong way.'],
   ['Trace a wish at the water’s edge.','You write facing the sea. {n} stands guard until the tide has taken every letter.'],
   ['Teach each other a dance step.','Heel, toe, turn. Your footprints make a complicated diagram. {n} adds one magnificent hop.']
  ],
  goodnight:'The water comes in over the last set of footprints. Far down the beach a busker packs away a guitar.'
 },
 shop:{
  name:'Convenience store',city:'Seoul',title:'Table for two',
  travel:'Rain ticks against the bus shelter. Across the road, {n} waves from the only convenience store on the block with a table by the window.',
  meet:'Two plastic stools squeak against the tiles. You each have five minutes to build a perfect midnight dinner from the shelves.',
  choices:[
   ['Choose a late-night classic.','You split a cheese slice over two cups of ramyeon. {n} lifts a noodle. The cheese stretches halfway across the table.'],
   ['Pick a snack for each other.','You each present a tiny carton of banana milk. “Excellent,” says {n}. “Now we have a house wine.”'],
   ['Start with dessert.','The ice pop snaps cleanly down the middle. For a minute, all you hear is the rain and the hum of a freezer.']
  ],
  goodnight:'The fridge lights paint the puddles blue. Outside the automatic doors, a clear umbrella is opening very slowly.'
 },
 snow:{
  name:'Mountain cabin',city:'Gangwon-do',title:'First snow',
  travel:'Pine trees crowd the last bend in the mountain road. Through the cabin window you can see {n} arguing with a very stubborn fireplace.',
  meet:'A log finally catches. The first snowflake lands on the glass, then another. By the time you take your coat off, the path has turned white.',
  choices:[
   ['Make a tiny snow family.','You balance three snowpeople on the porch rail. {n} lends the smallest one a bottle cap for a hat.'],
   ['Roast chestnuts by the fire.','One shell pops open. {n} peels it with exaggerated care and sets the warm, golden prize in front of you.'],
   ['Draw on the misted window.','You draw a house with a smoking chimney. {n} adds two figures inside and a cat almost as big as the roof.']
  ],
  goodnight:'Snow softens the sound of the world outside. In the grate, the last log settles with a sigh.'
 },
 bkk:{
  name:'Riverside rooftop',city:'Bangkok',title:'A table above the traffic',
  travel:'The lift climbs past floor after floor of office lights. At the top, warm air rushes in and you hear {n} asking for a quieter table.',
  meet:'Dinner arrives just as a string of boats turns the bend of the Chao Phraya. A lime rolls across the table and stops against your glass.',
  choices:[
   ['Order something neither of you knows.','The waiter shows you how to fold the leaf around the filling. {n} folds an excellent little parcel. Yours needs a spoon.'],
   ['Trade a toast for a secret.','You admit you almost got out on the wrong floor. “I did,” says {n}. “I briefly attended a wedding.”'],
   ['Split the mango sticky rice.','You draw a border down the middle with coconut cream. {n} negotiates a small island of mango in exchange for a spoonful of rice.']
  ],
  goodnight:'A waiter folds a tablecloth into a perfect white square. Below you the boats have become a line of moving stars.'
 },
 lantern:{
  name:'Lantern festival',city:'Chiang Mai',title:'In your handwriting',
  travel:'You walk along the moat under strings of lanterns. At a paper stall, {n} saves you the last two blank wish cards.',
  meet:'The vendor gives you a brush and shows you where to hang the cards. The lantern above you turns slowly, trading red light for gold.',
  choices:[
   ['Write a wish for next year.','When you turn the card over, {n} has written the date in a corner. “So we’ll know when to check.”'],
   ['Write something small for tomorrow.','“Hot coffee,” you write. {n} hangs a second card beside yours. “Somewhere nice to sit.”'],
   ['Draw your wishes back to back.','You both turn around at once. Your picture of a little boat fits perfectly under the stars on the other card.']
  ],
  goodnight:'The stalls begin to close. Your cards turn in the warm air, brushing edges each time the lantern swings.'
 },
 phuket:{
  name:'Island cove',city:'Phuket',title:'Five more minutes of sun',
  travel:'A long-tail boat rounds the headland. On the quiet side of the island, {n} is shading a pair of cold coconuts with a borrowed hat.',
  meet:'The sun hovers just above the Andaman Sea. A line of little crabs races across the empty strip of sand between you and the water.',
  choices:[
   ['Pick a crab and cheer it on.','{n} backs the biggest crab on the beach. It buries itself immediately. Your champion wins by walking sideways for six inches.'],
   ['Make a sundial in the sand.','You plant a stick upright. {n} marks the end of its shadow. You watch the thin line reach farther than either of you can stretch.'],
   ['Count the last seconds of sunlight.','You start at ten. {n} gets as far as three and forgets to finish. The sea stays pink for a long time afterward.']
  ],
  goodnight:'The boatman switches on a lamp. The little cove holds the last blue light between its rocks.'
 }
};

// Before You Say Goodbye. Six four-note signatures share the same pentatonic
// keyboard as the player in Side B. All timings below are in audio seconds.
const score36=(()=>{
 const themes={
  jiho:['0231','piano',.54],mira:['4312','bell',.57],doy:['3120','piano',.63],
  haeun:['1324','bell',.49],niran:['2043','piano',.51],mali:['4021','bell',.56]
 };
 const rooms={han:'waves',jeju:'waves',busan:'waves',phuket:'waves',bkk:'hubbub',
  lantern:'hubbub',tower:'hubbub',shop:'rain',rain:'rain'};
 const pitches=[261.63,293.66,329.63,392,440];
 const valid=s=>typeof s==='string'&&/^[0-4]{4}$/.test(s);
 // C, Am7, Fmaj9 and Gsus. The bass moves beneath the same four notes.
 const chords=[[0,7,16,19],[-3,4,12,19],[-7,0,9,16],[-5,2,12,21]];
 const pitch=n=>130.8128*2**(n/12);
 let sceneCue=null,arrangement=null,detail=null,solo=null;
 function group(kind,level,lead=false){
  const bus=soundMix.stem(kind,level,lead);
  if(!bus)return;
  const {ac}=bus,voices=new Set(),timers=new Set();
  // Two quiet reflections, with a shorter return in the left channel.
  // Keep the attacks of the notes clear, especially when playing a saved tune.
  const input=ac.createGain();input.connect(bus.bus);
  if(kind==='music'&&ac.createStereoPanner){
   for(const [delay,pan] of [[.046,-.66],[.083,.66]]){
    const tap=ac.createDelay(.1),ear=ac.createStereoPanner(),gain=ac.createGain();
    tap.delayTime.value=delay;ear.pan.value=pan;gain.gain.value=.11;
    input.connect(tap).connect(ear).connect(gain).connect(bus.bus)
   }
  }
  let stopped=false;
  // Each partial has its own decay. The upper overtones of a struck piano
  // string die first, unlike the suspended sound of a bell.
  function note(t,f,len,volume,color='piano'){
   const parts=color==='bell'?[[1,1,1],[2.012,.29,.88],[3.995,.14,.63]]:
    color==='bow'?[[.998,.58,1],[1.002,.53,1],[2,.12,1]]:
    color==='pulse'?[[1,1,1],[2,.37,.77]]:[[1,1,1],[2.001,.32,.6],[3.004,.14,.38]];
   for(const [ratio,strength,decay] of parts){
    const env=ac.createGain(),o=ac.createOscillator(),tail=t+len*decay,amp=volume*strength;
    o.frequency.setValueAtTime(f*ratio,t);
    if(color==='pulse')o.frequency.exponentialRampToValueAtTime(f*ratio*.62,tail);
    const peak=t+(color==='bow'?len*.24:color==='pulse'?.012:.008);
    env.gain.setValueAtTime(0,t);
    env.gain.linearRampToValueAtTime(amp,peak);
    if(color==='bow')env.gain.linearRampToValueAtTime(amp*.72,t+len*.6);
    env.gain.exponentialRampToValueAtTime(.00001,tail);
    o.connect(env).connect(input);voices.add(o);
    o.onended=()=>{voices.delete(o);o.disconnect();env.disconnect()};
    o.start(t);o.stop(tail+.015)
   }
  }
  function after(delay,fn){
   const id=setTimeout(()=>{timers.delete(id);if(!stopped)fn()},delay*1000);
   timers.add(id)
  }
  function end(fade=.14){
   if(stopped)return;
   stopped=true;bus.fade(fade);
   for(const id of timers)clearTimeout(id);
   for(const v of voices){
    // Cancel even notes scheduled in the future once the bus has faded.
    try{v.stop(ac.currentTime+fade+.02)}catch{}
   }
  }
  return {ac,note,after,end}
 }
 function melody(g,when,digits,timbre,beat,strength,octave=1){
  for(let i=0;i<digits.length;i++)g.note(when+i*beat,pitches[digits[i]]*octave,beat*(i===3?2.85:2.35),strength*[1,.79,.87,.94][i],timbre)
 }
 function arrange(g,{actor,notes,instrument,phase}){
  const [signature,color,speed]=themes[actor]||themes.jiho;
  const written=valid(notes),closing=phase==='credits',tense=phase==='tension';
  // The flashback turns the partner's motif backwards. A player's own
  // saved melody is always quoted in its original order.
  const main=written?notes:phase==='pov'?[...signature].reverse().join(''):signature;
  const voice=written?(instrument==='bell'?'bell':'piano'):color;
  const beat=tense?.74:closing&&written?.5:phase==='hug'?speed*1.17:speed;
  const changes=tense?[1,2]:phase==='pov'?[2,0,1,3]:phase==='repair'?[1,2,3,0]:[0,1,2,3,1,2,3,0];
  const entry=phase==='kiss'?.76:phase==='pov'?.37:.07;
  let start=g.ac.currentTime+entry,index=0;
  function bar(){
   const i=index%changes.length,voicing=chords[changes[i]],t=start;
   const strings=closing||phase==='kiss'||phase==='hug'||phase==='repair';
   const soft=phase==='space'||phase==='late';
   if(!soft||i!==0){
    g.note(t,pitch(voicing[0]),beat*4.5,tense?.11:.087,strings?'bow':'piano');
    voicing.slice(1).forEach((n,j)=>{
     if(strings)g.note(t+j*.065,pitch(n),beat*4.7,.043,'bow');
     if(!tense||j===0)g.note(t+beat*(j+.5),pitch(n),beat*2.7,.043)
    })
   }
   if(tense){
    g.note(t+beat*.4,pitch(23),beat*2,.087);
    if(i===1)g.note(t+beat*2,pitch(24),beat*2.4,.064)
   }else if(i===0||i===4){
    melody(g,t,main,voice,beat,soft?.105:.185)
   }else if(i===2||i===6){
    // The partner answers in their own register, then leaves a bar free.
    melody(g,t,signature,color,beat,.112,i===6?.5:1)
   }else if(i===7){
    g.note(t+beat*.07,pitch(12),beat*5,.10);
    g.note(t+beat*.14,pitch(28),beat*4,.055,'bell')
   }
   index++;start+=beat*4;
   if(closing||index<(soft?1:tense?2:4))schedule()
  }
  // Schedule only a bar ahead, using the audio clock. While a background tab
  // is suspended, a wall-clock timer must not enqueue more and more bars.
  function schedule(){
   const lag=start-g.ac.currentTime;
   if(lag>.27){g.after(Math.min(1.7,lag-.18),schedule);return}
   if(lag<0)start=g.ac.currentTime+.03;
   bar()
  }
  bar()
 }
 function foley(g,{phase,place}){
  const t=g.ac.currentTime+.06;
  if(phase==='close'||phase==='kiss'){
   for(const n of [0,.9,1.71]){
    g.note(t+n,112,.18,.145,'pulse');
    g.note(t+n+.22,96,.155,.091,'pulse')
   }
  }
  if(phase==='walk'||phase==='travel'||phase==='meet'){
   for(const [i,d] of [0,.49,.95,1.48].entries())g.after(d,()=>soundMix.sound('step',phase==='meet'?.34-i*.034:.18+i*.052))
  }
  if(phase==='hug'||phase==='space')soundMix.sound('coat',.26);
  if(phase==='pov')soundMix.sound('rustle',.28);
  if(phase==='late')soundMix.sound('ping',.27);
  if(place==='rain'){
   // A scattering of short, resonant drops over the continuous rain bed.
   for(const [n,d] of [0,.16,.51,.89,1.4,1.51,2.1,2.88,3.54,4.52].entries()){
    g.note(t+d,710+(n*253)%950,.042,.022+(n%3)*.008,'pulse')
   }
  }
 }
 function cancelReplay(){
  if(solo){solo.end(.055);solo=null}
 }
 function replay(notes,instrument){
  if(!valid(notes))return false;
  soundMix.unlock();
  if(!playing||!db.volume||!db.scoreVolume){
   toast(!playing?'Turn on game audio to hear the tune.':'Raise Master and Music in Settings to listen.');
   return false
  }
  cancelReplay();
  const g=solo=group('music',1,true);
  if(!g)return false;
  melody(g,g.ac.currentTime+.03,notes,instrument==='bell'?'bell':'piano',.5,.29);
  g.after(3,()=>{if(solo===g)cancelReplay()});
  return true
 }
 function silence(fade=.04){
  cancelReplay();arrangement?.end(fade);detail?.end(fade);arrangement=detail=null
 }
 function resume(){
  if(!sceneCue||!playing)return false;
  silence(.23);
  const {actor,phase,place,voice}=sceneCue;
  const recorded=phase==='travel'||phase==='meet'||phase==='walk';
  const quietRoom=['game','credits','late'].includes(phase);
  soundMix.scoreRoom(recorded?'theme_'+actor:null,quietRoom?null:rooms[place]||null);
  if(phase==='game')return true;
  if(phase==='remember'&&valid(sceneCue.notes)){
   arrangement=group('music',1,true);
   if(arrangement)melody(arrangement,arrangement.ac.currentTime+.05,sceneCue.notes.slice(0,3),sceneCue.instrument,.5,.28);
   return true
  }
  if(voice&&db.korean) soundMix.playBeat([{who:actor,id:voice}]);
  detail=group('effect',1);
  if(detail)foley(detail,sceneCue);
  if(!recorded&&phase!=='close'){
   arrangement=group('music',1);
   if(arrangement)arrange(arrangement,sceneCue)
  }
  return true
 }
 function cue(args){
  sceneCue={...args};
  soundMix.unlock();resume()
 }
 function stop(){
  const restore=!!sceneCue;
  sceneCue=null;silence(.25);
  if(restore)soundMix.restoreRoom()
 }
 return {cue,stop,resume,silence,play:replay,replay,cancelReplay}
})();

// A full date is a single transaction. Only the closing credit writes a memory.
// Invited dates travel with the story and its undo history. Days off are profile-local.
const goodbye=(()=>{
 const places=Object.keys(stops36),tones={spark:'New spark',near:'In love',friend:'Friends'};
 const prefs={flower:['peonies','roses','jasmine','tulips'],food:['ramyeon','dumplings','mango rice','berry cake'],color:['ivory','lilac','coral','jade'],touch:['words','small gifts','time together','warm hugs']};
 const defaults=()=>Object.fromEntries(Object.entries(prefs).map(([k,a])=>[k,a[0]]));
 const readings={haeun:{id:'kr_haeun_goodbye36',ko:'이상하지? 이렇게 가까우면 자꾸 웃음이 나.',en:'Isn’t it strange? I can’t stop smiling when we’re this close.'},mali:{id:'kr_mali_goodbye36',ko:'잠깐만… 내 심장 소리 들려?',en:'Wait… Can you hear my heart?'}};
 const field=id=>'gb36_'+id;
 const finalKeys=['talk','friends','quiet','hold','hug','kiss','space','repair','wait','apart'];
 const needsRoom=x=>['space','apart','wait'].includes(x.finish);
 const bg=id=>'gb36_'+(places.includes(id)?id:'han');
 const locationFor={seoul:'shop',bkk:'bkk',busan:'busan',finale:'busan'};
 const name=id=>cast[id].first;
 const disallowed=(x,k)=>x.tone==='friend'&&['kiss','hold','hug','talk'].includes(k);
 function valid(x,story=false){
  if(!x||typeof x!=='object'||Array.isArray(x)||!playIds.includes(x.actor)||!places.includes(x.place)||!ftStory.keys.includes(x.key)||!Object.hasOwn(tones,x.tone))return false;
  if(!Object.hasOwn(ftStory.dates[x.key].results,x.result)||!play35.valid(x.key,x.detail,x.result)||typeof x.look!=='string'||!/^[fm][123][abc]$/.test(x.look))return false;
  if(story?!Number.isInteger(x.ep)||x.ep<1||x.ep>16:x.ep!==0)return false;
  if(!Number.isSafeInteger(x.seq)||x.seq<0||!x.pref||typeof x.pref!=='object'||Object.keys(x.pref).length!==4||!Object.entries(prefs).every(([k,arr])=>arr.includes(x.pref[k])))return false;
  if(!Object.keys(x).every(k=>['actor','tone','key','result','detail','look','seq','ep','pref','pick','place','finish','end','flirt','tune','inst'].includes(k)))return false;
  if(x.tune!==undefined&&(!/^[0-4]{4}$/.test(x.tune)||typeof x.tune!=='string'||!['piano','bell'].includes(x.inst)))return false;
  if(x.inst!==undefined&&x.tune===undefined)return false;
  return [0,1,2].includes(x.pick)&&typeof x.flirt==='boolean'&&['walk','linger','goodnight'].includes(x.end)&&
   (finalKeys.includes(x.finish)||story&&x.finish==='quick')&&!disallowed(x,x.finish)&&(!needsRoom(x)||x.end==='goodnight')
 }
 function parse(v){
  let x;try{if(typeof v==='string'&&v.length<850)x=JSON.parse(v)}catch{}
  return valid(x,true)?x:null
 }
 function validFlag(s,k,v){
  const id=k.slice(5),x=parse(v);
  if(!x)return false;
  if(/^visit[0-9]+$/.test(id))return id==='visit'+x.seq&&x.finish!=='quick';
  if(!Object.hasOwn(locationFor,id))return false;
  const inv=ftStory.decode(id,s.f[ftStory.field(id)]);
  return inv?.status==='done'&&['ep','actor','key','tone','result'].every(key=>x[key]===inv[key])
 }
 const written=(s)=>Object.entries(s?.f||{}).filter(([k])=>k.startsWith('gb36_')).map(([,v])=>parse(v)).filter(Boolean);
 function oldDates(s){
  if(!s)return [];
  return playIds.flatMap(actor=>ftStory.album(s,actor)).filter(z=>!s.f[field(z.id)]).map(z=>({
   actor:z.actor,key:z.key,ep:z.ep,tone:z.tone,place:locationFor[z.id],result:z.result,detail:'',look:wardrobe(s.p),finish:'quick',end:'goodnight',seq:z.ep,legacy:true,
   caption:ftStory.parting(s,z),late:ftStory.transcript(z)[3]
  }))
 }
 function finale(x){
  const a=drama36[x.actor],n=name(x.actor);
  switch(x.finish){
   case 'quiet':return a.quiet;
   case 'friends':return n+' beams. “Good. Then it’s safe to tell you the really embarrassing stories.”';
   case 'talk':return a.confess;
   case 'kiss':return 'You say yes. '+n+' pauses close enough for you to feel a smile. You meet halfway. For a moment the whole city goes quiet.';
   case 'hold':return 'You turn your palm up. '+n+' looks from your hand to your face, then folds a warm hand around yours. Neither of you lets go first.';
   case 'hug':return '“May I?” you ask. '+n+' nods and steps into your arms. There’s a long breath out, and then the gentlest squeeze.';
   case 'space':return a.space;
   case 'quick':return ftStory.dates[x.key].results[x.result][1];
   default:return a.conflict[x.finish]
  }
 }
 function note(x){
  if(x.finish==='apart')return '';
  if(x.finish==='wait')return 'I heard you. I’ll wait until you’re ready to talk. No need to answer tonight.';
  if(x.finish==='space')return 'Thank you for being clear with me. Have a quiet night.';
  if(x.finish==='repair')return 'I’m glad we talked it through. I’ll remember what we agreed.';
  if(x.finish==='quick')return ftStory.dates[x.key].results[x.result][2];
  return drama36[x.actor].late
 }
 function decorate(x){return {...x,caption:finale(x),late:note(x)}}
 function collection(){
  const s=run?.s;
  return [...written(s),...(db.reels||[]).filter(x=>valid(x))].map(decorate).concat(oldDates(s)).sort((a,b)=>b.seq-a.seq)
 }
 // Story callbacks never read an unrelated standalone playthrough.
 function previous(s,id){
  return written(s).filter(x=>x.actor===id).sort((a,b)=>b.seq-a.seq)
 }
 function annotate(s,d){
  if(!s.who)return;
  const prev=previous(s,s.who),last=prev[0],n=name(s.who);
  const sing=ftStory.read(s,'seoul'),outing=parse(s.f[field('seoul')]);
  if(outing&&outing.actor===s.who&&outing.finish!=='quick'&&s.node==='rain'){
   const alone=needsRoom(outing);
   d.body=alone?'You take shelter by the studio entrance. The rain softens. On the noticeboard is tomorrow’s call sheet, with a familiar name circled twice.':'The next evening, you find '+n+' outside the studio before rehearsal. Rain gathers on the eaves. “We have a few minutes before they need us.”';
   d.options[0]={...d.options[0],label:alone?'Check the rehearsal playlist alone.':'Wait under the awning together.',after:alone?'There’s a second file in the folder.':'You listen to the rain for a while.'};
   if(alone){
    d.options[0]={...d.options[0],to:'sing'};
    d.options[1]={...d.options[1],label:'Meet up again at the bookshop.'}
   }
   d.options[2]={...d.options[2],label:'Go inside and check the studio.'}
  }else if(sing?.actor===s.who&&sing.status==='done'&&sing.key==='sing'){
   if(s.node==='rain'){
    d.body='The last notes of your duet fade behind you. Outside, rain patters on the eaves. '+n+' glances at the clock. “We’ve still got a little time.”';
    d.options[0]={...d.options[0],label:'Wait together for the rain to pass.',after:'You share the dry patch under the awning.'};
    d.options[2]={...d.options[2],label:'Head back to check on the studio.'}
   }
   if(s.node==='sing'){d.options[1]={...d.options[1],label:'“What would you say if nobody could hear us?”',after:'The sound from the booth dies away. So does the performance.'};d.body='Under the striped awning, the karaoke machine is still audible through the wall. '+n+' hums your '+(sing.result==='pop'?'pop chorus':'ballad')+' and leaves a gap for you.|The last verse comes round again.'}
  }
  if(outing&&outing.actor===s.who&&outing.finish!=='quick'&&s.node==='sing'&&(needsRoom(outing)||outing.key!=='sing')){
   const alone=needsRoom(outing);
   d.body=alone?'Someone has left a duet on the rehearsal playlist. You slip on your headphones. The last verse is missing.':'Through the wall of the rehearsal room you hear a familiar tune. '+n+' starts humming. You know the next line.';
   d.options[0]={...d.options[0],label:alone?'Record the missing verse for yourself.':'Sing the last verse together.',after:alone?'You keep the recording to yourself.':'For a moment, you sound just right together.'};
   d.options[1]={...d.options[1],label:alone?'Write down what you wish you could say.':'“What would you say if nobody could hear us?”',after:'It feels good to be honest.'}
  }
  if(!last||conflictOpen(s)||s.ending)return;
  const stamp={work:2,premiere:6,openAir:10,depart:15}[s.node];
  if(stamp===last.ep&&needsRoom(last)){
   const old=ftStory.echo(s);if(old&&d.body.startsWith(old+'|'))d.body=d.body.slice(old.length+1);
   d.body=(last.finish==='apart'?n+' gives you room. This time you both know why.':'There is no second message. '+n+' has respected your request for time.')+'|'+d.body;return
  }
  if(needsRoom(last))return;
  if(s.node==='platform'&&last.ep<=8){
   const first=prev.at(-1),phrase=clothes[first.look[2]][first.look[0]==='m'?1:0].toLowerCase();
   d.body=n+' spots you first. “I still remember that '+phrase+' you wore when we went to '+stops36[first.place].name+'.”|'+d.body
  }else if(s.node==='moon'&&last.pref){
   d.body='In a little paper bag, '+n+' has brought '+last.pref.food+' and '+last.pref.flower+' tied with a ribbon in your favorite shade of '+last.pref.color+'. “I remembered.”|'+d.body
  }else if(s.node==='depart'&&last.finish==='repair')d.body='This time '+n+' asks before making any plans for the two of you.|'+d.body
 }
 let q=null,clean=null,replaying=false,entry=null,caller=null,step='',options=[],backTo=0,snapshot=null;
 function stop(){
  clean?.();clean=null;score36.stop();q=entry=caller=snapshot=null;options=[];replaying=false;step=''
 }
 function launch(){
  return '<div class="gbLaunch">'+B('gb:menu',icon('star',18)+'<span><b>Before You Say Goodbye</b><small>9 cinematic dates</small></span>'+icon('go',16),'gbMain')+B('sb:open',icon('book',18)+'Scrapbook','gbBook')+'</div>'
 }
 const btn=(k,h,c='',attrs='')=>B('gb:'+k,h,c,attrs);
 const press=(k,h,c='')=>btn(k,esc(h)+icon('go',15),'gbChoice '+c);
 function selectRow(k,label,map,current){
  return '<div class="gbStrip" role="group" aria-label="'+label+'">'+Object.entries(map).map(([v,h])=>btn(k+':'+v,h,'','aria-pressed="'+(v===current)+'"')).join('')+'</div>'
 }
 function enter(kind,inv=null){
  stop();
  const s=run?.s,story=kind!=='free';
  if(story&&(!s?.who||view!=='game'||s.ending||conflictOpen(s)))return;
  if(kind==='invite'&&!falling.current(inv))return;
  caller=kind;entry=inv;snapshot=story?s:null;
  const actor=inv?.actor||s?.who||'jiho',ep=story?scene(s).ep:0;
  const prev=story?previous(s,actor)[0]:db.reels?.at(-1);
  q={actor,ep,tone:story?ftStory.tone(s):'spark',look:s?.p?wardrobe(s.p):prev?.look||'f1b',key:inv?.key||ftStory.favorites[actor],place:'',pick:0,
   pref:copy(prev?.pref||defaults()),flirt:false,finish:'',end:''};
  if(inv){q.place=locationFor[inv.id];wardrobePage()}else menu()
 }
 function menu(){
  step='menu';
  const selector=caller==='free'?'<div class="ftCastRow gbFaces">'+playIds.map(id=>btn('cast:'+id,img(id)+name(id),'ftCast','aria-pressed="'+(q.actor===id)+'"')).join('')+'</div>'+selectRow('tone','Relationship',tones,q.tone):'<div class="gbWith">'+img(q.actor)+name(q.actor)+' · '+tones[q.tone]+'</div>';
  const grid=places.map(id=>{const d=stops36[id];return btn('place:'+id,img(bg(id))+'<span><small>'+esc(d.city)+'</small><b>'+esc(d.title)+'</b></span>','gbDest','aria-label="'+esc(d.name+', '+d.city+' · '+d.title)+'"')}).join('');
  panelUI('goodbye','Before You Say Goodbye',selector+'<div class="gbGrid">'+grid+'</div><p class="gbFine">'+(caller==='free'?'A day off for two. Save the finished date to this profile’s scrapbook without changing your story.':'An extra outing with '+name(q.actor)+'. Save the date to this story or leave without changing it.')+'</p>','gbMenu ftPicker')
 }
 function wardrobePage(){
  step='look';
  const n=name(q.actor),d=stops36[q.place],p=q.look;
  const face=caller==='free'?'<div class="gbIdentity">'+selectRow('gender','Character',{f:'Woman',m:'Man'},p[0])+selectRow('face','Hairstyle',{1:'Look 1',2:'Look 2',3:'Look 3'},p[1])+'</div>':'';
  const looks=Object.entries(clothes).map(([id,items])=>btn('outfit:'+id,img(p.slice(0,2)+id)+'<small>'+items[p[0]==='m'?1:0]+'</small>','gbLook','aria-pressed="'+(p[2]===id)+'"')).join('');
  const key=ftStory.dates[q.key];
  const act=entry?'<p class="gbFine">After the outing · '+key.what+'</p>':'<label class="gbSelect">Activity with '+n+'<select id="gbActivity">'+ftStory.keys.map(k=>'<option value="'+k+'" '+(q.key===k?'selected':'')+'>'+ftStory.dates[k].what+(k===ftStory.favorites[q.actor]?' · Favorite':'')+'</option>').join('')+'</select></label>';
  const opt=Object.entries(prefs).map(([k,a])=>'<label class="gbSelect">'+({flower:'Flowers',food:'Comfort food',color:'Color',touch:'I feel loved through'})[k]+'<select data-gbp="'+k+'">'+a.map(v=>'<option '+(q.pref[k]===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>').join('');
  const h='<div class="gbPlan">'+img(bg(q.place))+'<span><small>'+d.city+' · '+n+'</small><b>'+d.name+'</b></span></div>'+face+'<div class="gbLooks">'+looks+'</div>'+act+
   '<details class="gbPrefs"><summary>Little things I love</summary><div>'+opt+'</div></details>'+
   cont('gb:go','Meet '+n,'fill')+btn('return',icon('back',16)+(entry?' Invitation':' Other destinations'),'quiet fill');
  panelUI('goodbye','What will you wear?',h,'gbCloset ftDialog')
 }
 function readForm(){
  if(!q||step!=='look')return;
  const val=panel.querySelector('#gbActivity')?.value;
  if(!entry&&ftStory.keys.includes(val))q.key=val;
  panel.querySelectorAll('[data-gbp]').forEach(el=>{const k=el.dataset.gbp;if(prefs[k]?.includes(el.value))q.pref[k]=el.value})
 }
 function label(id){return clothes[id[2]][id[0]==='m'?1:0]}
 function plug(str){return String(str||'').replaceAll('{n}',name(q.actor))}
 function frame(kind){
  const n=name(q.actor),place=bg(q.place),glance='gb36_'+q.actor,photo=img(place,'','gbBack');
  const pair=[q.look[0],cast[q.actor].gender].sort().join('');
  const solo=img(q.actor,n,'gbSolo'),blush=img(glance,n,'gbBlush');
  const center=kind==='kiss'?img(bonds37.kiss(q.actor,q.look),'A kiss','gbStill'):kind==='hug'?img('gb36_hug'+pair,'An embrace','gbStill'):
    kind==='hand'?img('inkhand','Hands held together','gbStill'):
    kind==='prop'?img('gb36_prop'+q.actor,['A folded paper star','An ink-stained notebook','A hand-cut photo frame','Two ribbon bows','Wrapped tamarind sweets','A pocket recorder'][['jiho','mira','doy','haeun','niran','mali'].indexOf(q.actor)],'gbStill'):
    kind==='two'?img(q.look,'You','gbYou')+solo:
    kind==='actor'?solo:kind==='eyes'||kind==='react'?blush:'';
  const weather=q.place==='snow'?'snow':q.place==='shop'?'rain':q.place==='lantern'?'glow':'';
  const dust=weather&&['travel','two','actor','empty'].includes(kind)?'<span aria-hidden="true" class="gbWeather '+weather+'">'+Array.from({length:24},(_,i)=>'<i style="left:'+((i*37)%99)+'%;animation-delay:-'+((i*7)%29)/5+'s;opacity:'+(.22+i%5*.11)+'"></i>').join('')+'</span>':'';
  return '<div class="gbFrame gb-'+kind+'">'+photo+center+dust+'</div>'
 }
 const opt=(key,title)=>[key,title];
 const forward=title=>opt('next',title||'Continue');
 let onwards=null;
 function shot(id,phase,kind,title,prose,acts,voice='',next='',extra=''){
  step=id;onwards=next;
  const say=voice==='special'?readings[q.actor]||btDub[q.actor].gaze:btDub[q.actor][voice];
  const d=stops36[q.place],n=name(q.actor);
  const rows=acts.map(([k,label])=>press(k,plug(label),acts.length===1?'gbAdvance':'')).join('');
  options=acts.map(a=>a[0]);
  const speech=say?'<div class="gbVoiced"><span>'+n+(db.korean?' · <span lang="ko">'+esc(say.ko)+'</span>':'')+'</span><b>“'+esc(say.en)+'”</b>'+btn('listen',icon('music',16),'gbListen','aria-label="Replay voice"')+'</div>':'';
  const words=prose.filter(Boolean).map(str=>'<p>'+esc(plug(str))+'</p>').join('');
  const place=d.name+' · '+d.city;
  const inner='<div class="gbStage">'+frame(kind)+'<div class="gbBar">'+navMusic()+btn('ko',db.korean?'한국어 · On':'Voice off','gbKo','aria-pressed="'+db.korean+'"')+'</div><div class="gbSlug">'+esc(replaying?'Scrapbook replay':place)+'</div></div>'+
   '<div class="gbWords"><div class="gbSceneLabel">'+star()+' '+esc(title)+'</div><div class="gbProse">'+words+'</div>'+speech+extra+'<div class="gbActions">'+rows+'</div></div>';
  panelUI('goodbye',d.title,inner,'gbFilm gbPhase-'+phase);
  score36.cue({actor:q.actor,place:q.place==='shop'&&['close','walk'].includes(phase)?'rain':q.place,phase,voice:say?.id||'',notes:q.tune,instrument:q.inst})
 }
 function game(){
  step='game';options=[];score36.cue({actor:q.actor,phase:'game',place:q.place});
  const owner=q;
  panelUI('goodbye',ftStory.dates[q.key].what,'<div class="ftCompanion">'+img(q.actor)+'<span><b>'+name(q.actor)+'</b><small>“'+esc(fallingAsides[q.actor][q.key])+'”</small></span>'+navMusic()+'</div><div class="ftPlay"></div>','ftDialog ftActivity');
  clean=play35.start(panel.querySelector('.ftPlay'),q.key,(result,detail)=>{
   if(step!=='game'||owner!==q||mode!=='goodbye'||!play35.valid(q.key,detail,result))return;
   clean?.();clean=null;q.result=result;q.detail=detail;
   if(q.key==='song'){q.tune=detail;q.inst=result}
   render('result')
  },src('falling1'))
 }
 function firstLook(){
  const n=name(q.actor),p=q.pref;
  if(q.tone==='friend'&&p.touch==='words')return '“That '+label(q.look).toLowerCase()+' looks great on you. We need a photo for the group chat.”';
  const item=['words','small gifts','time together','warm hugs'].indexOf(p.touch);
  return [
   '“You look beautiful in that '+label(q.look).toLowerCase()+'. I’d better say it before I lose my nerve.”',
   n+' offers you a sprig of '+p.flower+' tied with '+p.color+' ribbon. “A tiny hint that I listen.”',
   n+' notices your '+label(q.look).toLowerCase()+', smiles and puts the phone on silent. “Nothing booked after this. I checked twice.”',
   '“I remember you like hugs.” '+n+' smiles at the sight of your '+label(q.look).toLowerCase()+'. “You tell me when.”'
  ][item]
 }
 function extras(){
  if(!q.tune)return '';
  return '<div class="gbTune" aria-label="Our melody">'+Array.from(q.tune,(k,i)=>'<span style="animation-delay:'+i*.5+'s">'+play35.keys[k]+'</span>').join('')+btn('tune',icon('play',14)+' Our melody')+'</div>'
 }
 function render(s){
  const n=name(q.actor),a=drama36[q.actor],p=stops36[q.place],c=a.conflict,d=ftStory.dates[q.key],pal=q.tone==='friend';
  const outcome=d.results[q.result],room=needsRoom(q);
  const prior=caller==='free'?(db.reels||[]).filter(x=>x.actor===q.actor).slice().reverse():previous(snapshot,q.actor);
  const priorTune=prior.find(x=>x.key==='song'&&x.detail);
  const resolved=['repair','wait','apart'].includes(q.finish);
  switch(s){
  case 'travel':return shot(s,'travel','travel','On the way',[p.travel],[forward('Find '+n)],'','arrival');
  case 'arrival':return shot(s,'meet','two','First sight',[a.approach,firstLook()],[forward('Spend the evening together')],pal?'':'date','place');
  case 'place':return shot(s,'moment','empty',p.name,[p.meet],replaying?[forward(plug(p.choices[q.pick][0]))]:p.choices.map(([l],i)=>opt('pick:'+i,l)),'','invite');
  case 'invite':return shot(s,'moment','react',n+' has an idea',[p.choices[q.pick][1],replaying?'':'“'+fallingLines[q.actor].invitations[q.key]+'”'],replaying?[forward('Remember '+outcome[0].toLowerCase())]:[opt('play',d.what+' together')],'','result');
  case 'game':return game();
  case 'result':return shot(s,'moment','two',outcome[0],[outcome[1],q.finish==='quick'?q.caption:''],[forward(q.finish==='quick'?'Read the message':'See what happens next')],'',q.finish==='quick'?'late':'fork',extras());
  case 'fork':return shot(s,'moment','actor','A pause between you',[a.light,'A phone lights up. '+n+' reads the first line twice, then looks at you.'],replaying?[forward(resolved?'Ask about the message':'Put the phones away')]:[opt('tender','Put the phones away. Stay here together.'),opt('conflict','“Is something wrong?”')],'',resolved?'problem':'tender');
  case 'problem':return shot(s,'tension','actor','An unwelcome interruption',[c.intro],[opt('ask',c.ask)]);
  case 'answer':return shot(s,'tension','two','What happens now?',[c.answer],replaying?[forward('Remember your answer')]:[opt('repair','“Let’s work it out together.”'),opt('wait','“Give me a little time.”'),opt('apart','“I need to leave.”')],'','reaction');
  case 'tender':{
   const permits=caller==='free'||replaying?{hold:true,hug:true,kiss:true}:btRomanceOptions(snapshot,q.actor);
   const actions=pal?[opt('friends','“I’m glad we’re friends.”')]:[opt('talk',q.tone==='near'?'“I love you.”':'“I think I’m falling for you.”')];
   if(!pal){
    if(permits.kiss)actions.push(opt('kiss','Lean closer. Wait for an answer.'));
    if(permits.hold)actions.push(opt('hold','Offer your hand.'));
    if(permits.hug)actions.push(opt('hug','Ask for a hug.'));
    if(!q.flirt&&!replaying)actions.push(opt('joke','Tease '+n+' a little.'));
   }
   actions.push(opt('quiet','Stay in the silence.'),opt('space','Ask for some space.'));
   return shot(s,'close',pal?'actor':'eyes',pal?'Just the two of you':'A little closer',
    q.flirt?['“Do you always look at people like that?” you ask.','“Only when I’m hoping they’ll look back.”']:[pal?a.friend:q.tone==='near'?a.love:a.private],
    replaying?[forward('Remember your answer')]:actions,pal?'':q.actor==='jiho'?'gaze':'special',q.finish==='kiss'?'consent':'reaction')
  }
  case 'consent':return shot(s,'close','react',n+' waits',[q.place==='shop'?'Rain drums against the clear umbrella. For once you can’t hear the traffic.':'You’re close enough to hear a breath catch. '+n+' stops just short of touching you.'],replaying?[forward('Remember the kiss')]:[opt('yes','“Yes.” Meet halfway.'),opt('no','“Not yet.” Give each other space.')],'water','reaction');
  case 'reaction':{
   const kind=({kiss:'kiss',hug:'hug',hold:'hand',space:'empty',apart:'empty',wait:'empty',repair:'two'})[q.finish]||'react';
   return shot(s,room?'space':resolved?'repair':['kiss','hug'].includes(kind)?kind:'moment',kind,room?'On your own terms':resolved?'A second chance':n,[finale(q)],[forward(room?'Say goodnight':'Before you go')],q.finish==='kiss'?'kiss':q.finish==='space'?'space':'',room?'walk':'ending')
  }
  case 'ending':return shot(s,'walk','actor','Before you go',[p.goodnight,a.stay],replaying?[forward('See how it ended')]:[opt('end:walk','Walk back together.'),opt('end:linger','Stay a little longer.'),opt('end:goodnight','Say goodnight here.')],'','walk');
  case 'walk':{
   const linger={words:'You take turns saying one thing you were too shy to say at the start.', 'small gifts':'You tuck a tiny folded '+q.pref.color+' paper heart into a coat pocket.', 'time together':'You let ten minutes turn quietly into twenty.', 'warm hugs':'You sit side by side, watching the last light change.'};
   const end=q.end==='linger'?linger[q.pref.touch]:q.end==='walk'?'You walk the long way back. After a while your footsteps fall into time.':'You say goodnight where you stand.';
   return shot(s,'walk',room?'empty':q.end==='walk'?'two':'actor',room?'On the way home':'One last look',room?['You head back alone. Nobody follows. You take a breath and choose the long way home.']:[end,pal?a.friendbye:a.farewell],[forward('Thirty minutes before you met')],'','pov')
  }
  case 'pov':return shot(s,'pov','prop',n+' · Thirty minutes earlier',[a.pov,pal||room?a.palPov:a.secret],[forward(room?'Later that night':'Back to tonight')],'','late');
  case 'late':{
   const line=q.finish==='quick'?q.late:note(q);
   const follow=room||q.finish==='quick'?'':q.end==='walk'?'I’m still walking at your speed.':q.end==='linger'?'I’m glad you stayed.':'I just got back. Did you get home all right?';
   const next=priorTune&&q.key!=='song'&&!replaying&&!room?'remember':'credits';
   return shot(s,'late',line?'react':'empty',line?'Later · '+n:'Later that night',[line?'“'+[follow,line].filter(Boolean).join(' ')+'”':'Your phone stays quiet tonight. You take your time.'],[forward(next==='remember'?'Listen to something familiar':'Roll credits')],'',next)
  }
  case 'remember':{
   if(!priorTune)return render('credits');
   q.inst=priorTune.result;q.tune=priorTune.detail;
   return shot(s,'remember','actor','The fourth note',['“Remember our song?” '+n+' sends the first three notes you played together. The fourth is up to you.',Array.from(priorTune.detail.slice(0,3),i=>play35.keys[i]).join('   ·   ')+'   ·   ?'],[opt('same','Play our original ending.'),opt('change','Choose a different last note.'),opt('lead','Let '+n+' finish it.')])
  }
  case 'change':return shot(s,'moment','react','Change the ending',['Which note should finish your song?'],play35.keys.map((k,i)=>opt('note:'+i,k)));
  case 'credits':{
   const song=q.tune?'Your melody · '+Array.from(q.tune,i=>play35.keys[i]).join('  '):usThemes[q.actor];
   return shot(s,'credits','empty','Before You Say Goodbye',[n+'  ·  '+p.title,'Music  /  '+song,'A game by Konlavach Mengsuwan'],replaying?[opt('book','Back to the scrapbook')]:[opt('save',caller==='free'?'Keep in scrapbook':'Remember & return'),opt('discard','Leave without saving')],'','',extras())
  }
  }
 }
 function addQuick(s,next,x,detail){
  if(!play35.valid(x.key,detail,x.result))return;
  const last=previous(s,x.actor)[0];
  const memory={actor:x.actor,tone:x.tone,place:locationFor[x.id],ep:x.ep,key:x.key,result:x.result,detail,look:wardrobe(s.p),pick:0,finish:'quick',end:'goodnight',seq:Date.now(),flirt:false,pref:last?.pref||defaults()};
  if(x.key==='song'){memory.tune=detail;memory.inst=x.result}
  next.f[field(x.id)]=JSON.stringify(memory)
 }
 function save(){
  if(!q||step!=='credits'||replaying)return;
  const m={...q,seq:Date.now()};
  const standalone=caller==='free';
  if(!valid(m,!standalone)){toast('This date needs another take.');return}
  if(standalone){
   if(db.reels.length>=300){toast('This scrapbook is full. Switch profiles to keep more dates.');return}
   db.reels.push(m);persist();
   scrapbook36.action('open');scrapbook36.action('date','0');return
  }
  if(!run||snapshot!==run.s||run.trail.length>=490||entry&&!falling.current(entry)){toast('Reopen the invitation from this story.');return}
  const s=run.s,next=copy(s);
  if(entry)next.f[ftStory.field(entry.id)]=ftStory.pack({...entry,status:'done',tone:m.tone,result:m.result,wait:''});
  next.f[field(entry?.id||'visit'+m.seq)]=JSON.stringify(m);
  if(needsRoom(m)){next.f['usChoice_'+m.actor]='stepback';next.f['usAt_'+m.actor]=s.node}
  run.trail.push({s,label:'Together · '+stops36[m.place].title+' with '+name(m.actor)});
  run.s=next;persist();hide();paint(true);toast('Date saved · Journal → Scrapbook')
 }
 function action(v,w){
  if(v==='menu'){enter('free');return}
  if(v==='story'&&view==='game'&&run&&usAllowed(run.s)&&usBond(run.s)!=='apart'){enter('story');return}
  if(v==='replay'&&mode==='scrapbook'){
   const memory=collection()[+w];if(!memory)return;
   stop();backTo=+w;replaying=true;q=copy(memory);caller='replay';render(q.finish==='quick'?'result':'travel');return
  }
  if(v==='theme'&&run?.s.ending){
   const x=previous(run.s,run.s.ending.person||run.s.who).find(m=>m.tune);
   if(x){q=decorate(x);caller='theme';replaying=true;backTo=collection().findIndex(m=>m.seq===x.seq);render('credits')}
   return
  }
  if(!q||mode!=='goodbye')return;
  if(step==='menu'){
   if(v==='place'&&places.includes(w)){q.place=w;wardrobePage()}
   if(caller==='free'&&v==='cast'&&playIds.includes(w)){q.actor=w;q.key=ftStory.favorites[w];menu()}
   if(caller==='free'&&v==='tone'&&Object.hasOwn(tones,w)){q.tone=w;menu()}
   return
  }
  if(step==='look'){
   readForm();
   if(v==='return'){if(entry)openPhone('read',ftStory.field(entry.id));else menu();return}
   if(v==='go'){render('travel');return}
   if(v==='outfit'&&Object.hasOwn(clothes,w))q.look=q.look.slice(0,2)+w;
   else if(v==='gender'&&caller==='free'&&['f','m'].includes(w))q.look=w+q.look.slice(1);
   else if(v==='face'&&caller==='free'&&['1','2','3'].includes(w))q.look=q.look[0]+w+q.look[2];
   else return;
   wardrobePage();return
  }
  if(v==='ko'||v==='listen'){
   if(v==='listen'&&!playing)soundMix.toggle();
   db.korean=v==='listen'||!db.korean;persist();render(step);return
  }
  if(v==='tune'){score36.play(q.tune,q.inst);return}
  if(!options.includes([v,w].filter(Boolean).join(':')))return;
  if(v==='next'&&onwards)return render(onwards);
  if(v==='pick'){q.pick=+w;return render('invite')}
  if(v==='play')return game();
  if(v==='tender'||v==='conflict')return render(v==='tender'?'tender':'problem');
  if(v==='ask')return render('answer');
  if(v==='joke'){q.flirt=true;return render('tender')}
  if(v==='kiss')return render('consent');
  if(finalKeys.includes(v)||v==='no'||v==='yes'){
   q.finish=v==='yes'?'kiss':v==='no'?'space':v;
   if(needsRoom(q))q.end='goodnight';
   return render('reaction')
  }
  if(v==='end'){q.end=w;return render('walk')}
  if(v==='change')return render('change');
  if(['lead','same','note'].includes(v)){
   const earlier=caller==='free'?(db.reels||[]).slice().reverse():previous(snapshot,q.actor);
   const song=earlier.find(x=>x.actor===q.actor&&x.key==='song'&&x.detail);if(!song)return;
   const last=v==='lead'?String((+song.detail[3]+playIds.indexOf(q.actor)%4+1)%5):v==='same'?song.detail[3]:w;
   q.tune=song.detail.slice(0,3)+last;return render('credits')
  }
  if(v==='book'){const i=backTo;scrapbook36.action('open');return scrapbook36.action('date',String(i))}
  if(v==='save')return save();
  if(v==='discard'){hide();return}
 }
 function link(s){
  if(!s.ending||!previous(s,s.ending.person||s.who).some(m=>m.tune))return '';
  return btn('theme',icon('music',16)+' Our closing theme','secondary fill')
 }
 return {action,launch,collection,stop,bg,addQuick,annotate,valid,validFlag,parse,field,link,invite:x=>enter('invite',x),note}
})();

// The book is a read-only projection of the active profile. It keeps no second
// history, so a rewind, a profile switch or a restored slot is always reflected.
const scrapbook36=(()=>{
 const sections={dates:'Dates',gifts:'Gifts',letters:'Letters',milestones:'Milestones'};
 const types={dates:'date',gifts:'gift',letters:'letter',milestones:'moment'};
 const gifts={peonies:'Pink peonies',rose:'Single rose',jasmine:'Jasmine',bus:'Bus keyring',moon:'Moon journal',film:'35 mm film',silk:'Silk wallet',sweets:'Macarons',tape:'Mixtape'};
 const finalLines={kiss:'A kiss',hug:'An embrace',hold:'Hand in hand',quiet:'A quiet moment',space:'Room to breathe',talk:'An honest conversation',friends:'As friends',wait:'Taking it slowly',repair:'Starting to mend',apart:'Separate paths'};
 const endings={walk:'The walk home',linger:'A little longer',goodnight:'Goodnight'};
 const symbols={dates:'film',gifts:'gift',letters:'pen',milestones:'star'};
 const name=id=>cast[id].first;
 const subtitle=x=>x.ep?'Episode '+pad(x.ep):'A day off';
 // Version 3.5 recorded a venue and an activity, not the outfit, walk or
 // destination later introduced in 3.6. Keep the original illustrations.
 const location=x=>(!x.legacy&&stops36[x.place]?.name)||ftStory.dates[x.key]?.place||x.city||'Between Takes';
 const activity=x=>ftStory.dates[x.key]?.results[x.result]?.[0]||ftStory.dates[x.key]?.what||'A moment together';
 const look=x=>!x.legacy&&/^[fm][123][abc]$/.test(x.look)?x.look:null;
 const face=x=>datePortrait(x.actor,x.ep||1);
 const outfit=x=>look(x)?clothes[x.look[2]][x.look[0]==='m'?1:0]:'';
 const valid=x=>play35.valid(x.key,x.detail,x.result);
 const press=(id,title,cl='',attrs='')=>B('sb:'+id,title,cl,attrs);
 const cardBack=(tab)=>press('tab:'+tab,icon('back',15)+sections[tab],'sbBack');
 const stamp=t=>'<span class="sbStamp">'+esc(t)+'</span>';
 let tab='dates',who='',scroll=0,nonce=0,sounding=false;
 function stop(){
  nonce++;
  if(sounding){score36.cancelReplay();sounding=false}
 }
 function album(){
  const s=run?.s,dates=goodbye.collection().map((x,i)=>({...x,i})),presents=[],letters=[],moments=[];
  const point=(actor,ep,title,body,bg,link)=>moments.push({actor,ep,title,body,bg,link});
  const markers=new Set();
  for(const x of dates.slice().reverse()){
   if(x.late)letters.unshift({actor:x.actor,ep:x.ep,title:location(x),lines:[x.late],link:x.i});
   const first=x.actor+'-first',mark=x.actor+'-'+x.finish;
   if(!markers.has(first)){
    point(x.actor,x.ep,'First outing in the book',location(x)+' · '+activity(x),null,x.i);
    markers.add(first)
   }
   if(finalLines[x.finish]&&!markers.has(mark)){
    point(x.actor,x.ep,finalLines[x.finish],x.caption||location(x),null,x.i);
    markers.add(mark)
   }
  }
  if(s){
   for(const [key,value] of Object.entries(s.f)){
    if(key.startsWith('gift_')){
     const g=gifting.decode(key,value);
     if(g)presents.push({...g,title:gifts[g.item],given:true,answer:giftLines[g.actor][g.item][0]})
    }else if(key.startsWith('surprise_')){
     const g=surprises.decode(key,value);
     if(g&&g.reply!=='decline'){
      const l=surpriseLines[g.actor][g.tier];
      presents.push({...g,title:l.title,given:false,note:g.friend?l.friend:l.note,answer:l[g.reply]})
     }
    }else if(key.startsWith('usSpot_')){
     const found=/^usSpot_([a-z]+)_([a-z]+)$/.exec(key);
     if(!found||!playIds.includes(found[1])||!Object.hasOwn(btOutings,found[2]))continue;
     const [,id,place]=found,row=btOutings[place];
     // Location visits carry no story episode number. Avoid inventing one.
     point(id,0,row[1],row[0],place)
    }else if(key.startsWith('ft_')){
     const msg=ftStory.decode(key.slice(3),value);
     if(msg&&!msg.key&&['kind','joke'].includes(msg.status))letters.push({...msg,title:'A message at '+msg.time,lines:ftStory.transcript(msg),chat:true})
    }
   }
   const firsts=new Set();
   for(const state of [...run.trail.map(step=>step.s),s]){
    if(!state?.who)continue;
    const touch=btRomanceBeat(state);
    if(!['hold','hug','kiss'].includes(touch))continue;
    const event=state.who+'-'+touch;
    if(firsts.has(event))continue;
    firsts.add(event);
    const d=scene(state);
    point(state.who,d.ep,({hold:'First time holding hands',kiss:'First kiss in the story',hug:'First embrace'})[touch],state.last,d.bg)
   }
  }
  const ends=Object.values(db.ends||{}).reverse();
  if(s?.ending?.letter&&!ends.some(e=>e.id===s.ending.id))ends.unshift(s.ending);
  for(const e of ends)if(e.letter)letters.push({actor:e.letter.from,ep:16,title:e.name,lines:e.letter.lines,to:e.letter.to});
  return {dates,gifts:presents.sort((a,b)=>b.ep-a.ep),letters,milestones:moments.reverse()}
 }
 function actors(book){
  const found=new Set(Object.values(book).flat().map(x=>x.actor));
  if(found.size<2)return '';
  return '<div class="sbWho" role="group" aria-label="Filter by character">'+
   press('who:all','All','','aria-pressed="'+(!who)+'"')+
   playIds.filter(id=>found.has(id)).map(id=>press('who:'+id,img(id)+name(id),'','aria-pressed="'+(who===id)+'"')).join('')+'</div>'
 }
 function giftArt(x){
  if(x.given)return gifting.art(x.item);
  const i=playIds.indexOf(x.actor);
  return '<span class="srArt" aria-hidden="true" style="background-image:url('+src('surprise'+Math.floor(i/3))+');background-position:'+x.tier*50+'% '+i%3*50+'%"></span>'
 }
 function backdrop(x){
  const n=ftStory.keys.indexOf(x.key);
  return !x.legacy&&Object.hasOwn(stops36,x.place)?{id:goodbye.bg(x.place),half:-1}:n>=0?{id:'falling'+Math.floor(n/2),half:n%2}:{id:'roof',half:-1}
 }
 function still(x){
  const {id,half}=backdrop(x);
  return '<span class="sbStill" style="background-image:url('+src(id)+');'+(half>=0?'background-size:auto 202%;background-position:center '+(half?'bottom':'top'):'')+'">'+
   img(face(x),'','sbPortrait')+stamp(x.ep?'Ep '+pad(x.ep):'Day off')+'</span>'
 }
 function bookCard(x,i){
  const action=types[tab]+':'+i;
  if(tab==='dates')return press(action,still(x)+'<span class="sbCaption"><b>'+esc(location(x))+'</b><small>'+name(x.actor)+' · '+esc(activity(x))+'</small></span>','sbPrint');
  const label=tab==='gifts'?(x.given?'For ':'From ')+name(x.actor):name(x.actor);
  const picture=tab==='gifts'?giftArt(x):img(x.bg||face(x));
  return press(action,picture+'<span><small>'+label+(x.ep?' · Ep '+pad(x.ep):'')+'</small><b>'+esc(x.title)+'</b></span>'+icon('go',16),'sbEntry')
 }
 function book(section,restore=false){
  stop();
  const data=album();
  tab=section||(Object.keys(sections).find(k=>data[k].length)||'dates');
  const tabs=Object.keys(sections).map(k=>press('tab:'+k,icon(symbols[k],16)+sections[k],'','aria-pressed="'+(tab===k)+'"')).join('');
  const cards=data[tab].map((x,i)=>!who||who===x.actor?bookCard(x,i):'').join('');
  const intro={dates:'Finish an outing in Before You Say Goodbye to keep a photograph here.',gifts:'Gifts you give and accept in your story will appear here.',letters:'Reply to a personal message or finish a date to keep a note here.',milestones:'Come back after your first outing together.'};
  const empty='<div class="sbEmpty">'+img('blossom')+'<p>'+esc(who?'No pages with '+name(who)+' in this section yet.':intro[tab])+'</p>'+
   (who?press('who:all','Show everyone','secondary'):view==='home'&&tab==='dates'?B('gb:menu','Plan a date','secondary'):'')+'</div>';
  const main=hy37.shelf()+'<div class="sbSections" role="group" aria-label="Sections">'+tabs+'</div>'+actors(data)+
   (cards?'<div class="sbShelf sb-'+tab+'">'+cards+'</div>':empty);
  panelUI('scrapbook','Our scrapbook',main,'sbBook');
  if(restore)panel.scrollTop=scroll
 }
 function gift(x){
  const n=esc(name(x.actor));
  const tag=(x.given?'For ':'From ')+n;
  const h=cardBack('gifts')+'<div class="sbPaper sbGift">'+giftArt(x)+
   stamp(tag+' · Episode '+pad(x.ep))+'<h3>'+esc(x.title)+'</h3>'+
   (x.note?'<p class="sbQuote">“'+esc(x.note)+'”</p>':'')+'</div>'+
   '<p class="sbCopy">'+esc(x.answer)+'</p>';
  panelUI('scrapbook','A keepsake',h,'sbBook sbPage')
 }
 function letter(x){
  const h=cardBack('letters')+'<div class="sbPaper sbLetter">'+img(face(x))+
   stamp('From '+name(x.actor)+(x.ep?' · Ep '+pad(x.ep):''))+'<h3>'+esc(x.title)+'</h3>'+
   (x.to?'<p>Dear '+esc(x.to)+',</p>':'')+
   x.lines.map((l,i)=>'<p>'+(x.chat?'<small>'+(i===1?'You':name(x.actor))+'</small>':'')+esc(l)+'</p>').join('')+
   (x.chat?'':'<div class="sbSign">'+name(x.actor)+'</div>')+'</div>'+
   (x.link!==undefined?press('date:'+x.link,'See the photograph'+icon('go',15),'secondary fill sbBelow'):'');
  panelUI('scrapbook',x.chat?'From your phone':'A note for you',h,'sbBook sbPage')
 }
 function moment(x){
  const h=cardBack('milestones')+'<div class="sbPaper sbMoment">'+img(x.bg||face(x))+
   stamp(name(x.actor)+(x.ep?' · Ep '+pad(x.ep):''))+'<h3>'+esc(x.title)+'</h3>'+
   '<p>'+esc(x.body)+'</p></div>'+
   (x.link!==undefined?press('date:'+x.link,'Open this date'+icon('go',15),'secondary fill sbBelow'):'');
  panelUI('scrapbook','A shared moment',h,'sbBook sbPage')
 }
 // A later date can reprise the first three notes and change the last one.
 // Replaying the reprise must never overwrite the original performance.
 function melody(x){
  const [detail,instrument]=x.key==='song'?[x.detail,x.result]:[x.tune,x.inst];
  if(play35.valid('song',detail)&&['bell','piano'].includes(instrument))return {detail,instrument}
 }
 function player(x){
  const music=melody(x);
  if(!music)return '';
  const notes=Array.from(music.detail,n=>'<span class="sbNote" style="--level:'+n+'">'+play35.keys[n]+'</span>').join('');
  const player='<div class="sbTune"><div class="sbNotes">'+notes+'</div><div>'+press('play:'+x.i,icon('play',16)+'Play our duet','secondary')+navMusic()+'</div></div>';
  return x.key==='song'?player:'<div class="sbMade"><b>Our closing theme</b>'+player+'</div>'
 }
 function design(x){
  if(!valid(x))return '';
  const d=x.detail;
  const art=play35.art(x.key,x.result,d);
  if(art){
   const key=x.key;
   const note=key==='charm'?Array.from(d,n=>play35.names[n]).join(' · '):
    key==='cake'?Array.from(d,n=>['Berry','Lemon','Cocoa'][n]).join(' · '):
    'You pinched the folds in this order — '+Array.from(d,n=>+n+1).join(', ');
   return '<div class="sbProp">'+art+'<small>'+esc(note)+'</small></div>'
  }
  if(x.key==='photo'){
   const [ox,oy,z]=play35.photoViews[x.result];
   return '<div class="sbProp"><div class="sbFrame"><div style="background-image:url('+src('falling1')+');transform-origin:'+ox+'% '+oy+'%;transform:scale('+z+')"></div></div></div>'
  }
  if(x.key==='song')return player(x);
  return '<p class="sbCopy">“'+(x.result==='pop'?'Turn the whole town up loud':'Meet me on the last train')+'”'+(+d?' · '+d+(+d===1?' beat':' beats')+' in sync':'')+'</p>'
 }
 function date(x){
  const facts=x.legacy?[stops36[x.place]?.city,subtitle(x)].filter(Boolean):[finalLines[x.finish],endings[x.end],outfit(x)].filter(Boolean);
  const top=cardBack(tab)+'<div class="sbPrint sbLarge">'+still(x)+
    '<div class="sbCaption"><b>'+name(x.actor)+' · '+esc(location(x))+'</b><small>'+esc(facts.join(' · ')||subtitle(x))+'</small></div></div>';
  const h=top+(x.caption?'<p class="sbScene">'+esc(x.caption)+'</p>':'')+
   '<div class="sbActions">'+B('gb:replay:'+x.i,icon('film',17)+'Replay date','primary')+press('photo:'+x.i,icon('camera',17)+'Save picture','secondary')+'</div>'+
   '<div class="sbMade"><b>'+esc(activity(x))+'</b>'+design(x)+'</div>'+(x.key==='song'?'':player(x))+
   (x.late?'<div class="sbPaper sbLetter">'+stamp('From '+name(x.actor))+'<p>'+esc(x.late)+'</p></div>':'');
  panelUI('scrapbook','Time together',h,'sbBook sbPage');
  panel.dataset.sbDate=String(x.i)
 }
 function play(x){
  const music=melody(x);
  if(!music||panel.dataset.sbDate!==String(x.i))return;
  stop();sounding=!!score36.replay(music.detail,music.instrument);
  const nodes=panel.querySelectorAll('.sbNote');
  if(!db.still&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
   nodes.forEach((el,i)=>{for(const a of el.getAnimations?.()||[])a.cancel();el.animate?.([{background:'#ffbdc7',color:'#32142e'},{background:'#ffc796',color:'#32142e'},{background:'transparent',color:'#fff'}],{duration:490,delay:i*500})})
 }
 async function picture(x){
  const request=++nonce;
  panelUI('scrapbook','Your print',cardBack(tab)+'<div class="sbPreview" role="status">Preparing your photograph…</div>','sbBook sbPage');
  const target=panel.querySelector('.sbPreview');
  try{
   const url=await render(x);
   if(!target.isConnected||request!==nonce)return;
   target.innerHTML='<img class="sbPreviewImg" src="'+url+'" alt="A souvenir from '+esc(location(x))+' with '+name(x.actor)+'">'+
    '<a class="primary fill photoSave" download="Between-Takes-'+esc(x.actor)+'-'+esc(x.key)+'.jpg" href="'+url+'">'+icon('save',18)+' Download JPG</a>'+
    '<small>You can also hold the picture to save it.</small>'
  }catch{if(target.isConnected)target.textContent='The photo couldn’t load yet. Reopen this page to try again.'}
 }
 function action(v,w){
  if(v==='open'){who='';scroll=0;book();return}
  if(mode!=='scrapbook')return;
  if(v==='tab'&&Object.hasOwn(sections,w)){book(w,w===tab);return}
  if(v==='who'&&(w==='all'||playIds.includes(w))){who=w==='all'?'':w;book(tab);return}
  if(!/^\d+$/.test(w))return;
  const i=Number(w),data=album(),x=data.dates[i];
  if(v==='play'){if(x)play(x);return}
  if(panel.querySelector('.sbShelf'))scroll=panel.scrollTop;
  stop();
  if(v==='date'&&x)date(x);
  if(v==='gift'&&data.gifts[i])gift(data.gifts[i]);
  if(v==='letter'&&data.letters[i])letter(data.letters[i]);
  if(v==='moment'&&data.milestones[i])moment(data.milestones[i]);
  if(v==='photo'&&x)picture(x)
 }
 // Compose a shareable picture from local art and that outing's saved recipe.
 // The player name, personal notes and any private dialogue stay off the print.
 async function render(x){
  const bg=backdrop(x),out=document.createElement('canvas'),c=out.getContext('2d',{alpha:false});
  out.width=1080;out.height=1350;c.imageSmoothingQuality='high';
  const load=url=>new Promise((resolve,reject)=>{
   const picture=new Image();picture.onload=()=>resolve(picture);picture.onerror=reject;picture.src=url
  });
  const scene=id=>load(src(id));
  const prop=play35.art(x.key,x.result,x.detail).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" ');
  const [place,them,me,memento,shot]=await Promise.all([
   scene(bg.id),scene(face(x)),look(x)?scene(x.look):null,
   prop?load('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(prop)):null,
   x.key==='photo'?scene('falling1'):null,
   document.fonts&&Promise.all(['italic 600 60px Corm','700 22px Manrope'].map(font=>document.fonts.load(font))).catch(()=>{})
  ]);
  const paper='#fff7e9',ink='#451f33',rose='#a54a5c';
  const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
  function words(value,x,y,font,color=ink,max=910,space=0){
   c.fillStyle=color;c.font=font;c.textAlign='center';c.textBaseline='middle';
   c.letterSpacing=space+'px';c.fillText(value,x,y,max);c.letterSpacing='0px'
  }
  function cover(pic,x,y,w,h,top=0,half=-1){
   const ow=pic.naturalWidth,oh=pic.naturalHeight/(half<0?1:2);
   const ratio=Math.max(w/ow,h/oh),iw=w/ratio,ih=h/ratio;
   c.drawImage(pic,(ow-iw)/2,Math.max(half,0)*oh+(oh-ih)*top,iw,ih,x,y,w,h)
  }
  function photo(pic,x,y,theta,w){
   c.save();c.translate(x,y);c.rotate(theta);
   c.shadowColor='#2e132d66';c.shadowBlur=31;c.shadowOffsetY=16;
   box(-w/2,-237,w,474,'#fffdf5');
   c.shadowColor='transparent';
   cover(pic,-w/2+14,-223,w-28,417,.08);
   c.rotate(.065);box(-96,-262,192,50,'#ffd7bcbd');
   for(let i=0;i<6;i++)box(-81+i*30,-242,6,6,'#a85e5288');
   c.restore()
  }
  function sparkle(x,y,r,color=paper){
   c.save();c.fillStyle=color;c.translate(x,y);c.beginPath();c.moveTo(0,-r);
   for(let i=0;i<4;i++){c.quadraticCurveTo(.12*r,-.12*r,r,0);c.rotate(Math.PI/2)}
   c.fill();c.restore()
  }
  box(0,0,1080,1350,paper);
  cover(place,32,32,1016,644,.4,bg.half);
  const grad=c.createLinearGradient(0,32,0,230);
  grad.addColorStop(0,'#2c103775');grad.addColorStop(1,'#2c103700');
  box(32,32,1016,230,grad);
  words('B E T W E E N    T A K E S',540,101,'700 25px Manrope',paper,700,1.9);
  sparkle(290,101,12);sparkle(786,101,12);
  if(me)photo(me,359,544,-.102,396);
  photo(them,me?722:540,550,.078,me?396:428);
  sparkle(135,384,31);sparkle(165,324,15);sparkle(935,543,35);sparkle(963,481,16);
  if(shot){
   const [ox,oy,z]=play35.photoViews[x.result];
   c.save();c.translate(530,818);c.rotate(-.05);c.shadowColor='#30153050';c.shadowBlur=19;
   box(-188,-100,376,200,'white');c.shadowColor='transparent';
   const w=shot.naturalWidth,h=shot.naturalHeight/2;
   c.drawImage(shot,w*(1-1/z)*ox/100,h*(1-1/z)*oy/100,w/z,h/z,-178,-89,356,178);c.restore()
  }else if(memento){
   c.shadowColor='#4515284a';c.shadowBlur=14;c.shadowOffsetY=7;
   c.drawImage(memento,336,718,408,204);c.shadowColor='transparent'
  }else if(x.key==='song'&&valid(x)){
   c.save();c.translate(540,845);c.rotate(-.045);
   for(let i=0;i<5;i++)box(-228,i*17-34,456,2,'#ac737e77');
   [...x.detail].forEach((n,i)=>{
    const a=-153+i*102,y=(2-Number(n))*11;
    c.fillStyle=rose;c.beginPath();c.ellipse(a,y,13,9,-.35,0,Math.PI*2);c.fill();
    box(a+10,y-49,3,49,rose);words(play35.keys[n],a,60,'700 19px Manrope',rose)
   });
   c.restore()
  }else{
   words(x.key==='sing'?(x.result==='pop'?'“Turn the whole town up loud”':'“Meet me on the last train”'):subtitle(x),540,869,'italic 600 46px Corm, Georgia',rose)
  }
  words('WITH '+name(x.actor).toUpperCase(),540,982,'800 26px Manrope',rose,650,5);
  words(location(x),540,1065,'italic 600 86px Corm, Georgia',ink);
  const note=[stops36[x.place]?.city||x.city||'',activity(x)].filter(Boolean);
  words(note.join('    ·    '),540,1152,'650 30px Manrope',ink);
  box(104,1222,872,2,'#9b61674a');sparkle(540,1223,14,rose);
  words('Before You Say Goodbye',540,1278,'italic 600 37px Corm, Georgia',rose)
  return out.toDataURL('image/jpeg',.93)
 }
 return {action,stop}
})();

// Couple Life. Narration stays in the scene. The other lines come straight
// from the character, including the texts that can arrive between outings.
const lines37 = {
 jiho:{
  intro:'Jiho starts with his red carpet wave. Halfway through he spots you waving back and breaks into a very different smile.',
  early:'I used to check the call sheet for my name first. Can you guess whose I look for now?',
  close:'You know what I like about dating you? Somebody finally laughs when I’m trying to be funny.',
  devoted:'I love you. I know I said it already. That one was for the look you get just before you say it back.',
  friend:'Do you have room in your life for a friend who needs an honest opinion about a very expensive haircut?',
  unsure:'I like you. I’m a little too good at doing what people hope I’ll do. Can we slow down while I work out what I want?',
  kiss:'Jiho opens his eyes a fraction before you do. You catch him looking delighted with his luck.',
  hand:'His hand is a little damp. You feel him start to pull away, then settle as your fingers slip between his.',
  hug:'Jiho breathes out against your shoulder. The last of the tension goes out of his back, and suddenly you can feel how tired he is.',
  tease:'Go on, laugh. I’ll have you know that particular look took me two years of acting school.',
  confess:'I like you too. Oh, that came out so easily. You should’ve heard me trying to tell my bathroom mirror.',
  soft:'You both fall quiet. Jiho gives you a sideways glance, then lets the corners of his mouth rest.',
  space:'Of course. I’ll step back. You can tell me if you want company again.',
  flaw:'You’re halfway through telling Jiho what hurt when he does his impression of the director. He holds the face, waiting for a laugh.',
  explain:'I got scared you were angry with me. I tried to get you laughing so I could stop being scared. I’m sorry I cut you off.',
  repair:'Can we go back to the part where I interrupted you? I want to hear the rest, even if it’s hard to hear.',
  pause:'I’ll give you the time you asked for. You don’t have to make me feel better before you go.',
  miss:'I missed you. I’ve got a lot to tell you, but I think it’s still your turn.',
  after:'On the way back Jiho sees his face on a billboard. For once he thinks the man on the pavement looks happier.',
  home:'Are you home yet? I managed to wave goodbye to you and then, out of habit, to a completely empty taxi.',
  pet:'Would you mind if I called you Lucky? That’s how I feel when I see you.',
  promise:'I want to take you to Grandma’s for Sunday lunch. She’ll ask how we met. Can I tell her how nervous I was?',
  invites:{
   shop:'Will you split a shopping trolley with me? Grandma’s list says two kinds of fruit, then peaches underlined three times.',
   cook:'Will you make tteokbokki with me? I once ate six bowls for a scene. I still wanted a seventh.',
   home:'Will you help me arrange a shelf? My place still looks like a set where they’ve forgotten to cast the tenant.',
   film:'Movie night? I heard the kitchen comedy has a two-minute scene where everyone’s pretending to know how to chop an onion.',
   morning:'Coffee at mine? If we’re up early enough, you can watch me attempt to operate a kettle before I’ve had coffee.',
   care:'I’m worn out from smiling on cue. Could you come over for tea? I want to let my face do whatever it likes.',
   sing:'Come sing a duet with me? I found a key we can both reach. It’s several floors below the original.',
   photo:'Could we get a photo strip for Grandma? She keeps asking what I look like when nobody’s paying me to smile.',
   style:'Want to put a look together and pick matching pins for us? I’ve been told I’m allowed to dress myself from the neck up.',
   drive:'How about a late drive with the radio on? There’s a tunnel where my signal cuts out right before the high note.'
  },
  outreach:{
   selfie:'Proof I did my own hair today. Please be kind to the left side.',
   call:'Got a minute for a call? I want to tell you something funny and the eyebrows are essential.',
   food:'Auntie at the lunch counter gave me two sweet buns. Can I save you the one with the extra filling?',
   rain:'It’s pouring. I’ve got a spare umbrella if you’re nearby. The yellow one with the ducks is mine.',
   flowers:'I saw a sunflower taller than me. I was going to bring you one until I pictured us on the bus.',
   plans:'One completely free square on my calendar. Want to help me keep it free of work?',
   deleted:'That was my third attempt at a casual hello. I’m going to leave this one here. Hi.',
   anniversary:'I kept the ticket from the day we met. Can we go back on the same date and sit in the cheap seats this time?',
   apology:'I owe you a proper apology. I’ll listen first, whenever you feel ready.',
   night:'I’m on the last bus. Somebody at the back is humming our show’s theme song in a much better key. Sleep well.'
  },
  yes:'Good. I’m doing a very small victory dance where nobody can see.',
  slow:'We can take our time. I’ll let you pick the next step.'
 },
 mira:{
  intro:'Mira is writing on the back of her hand. When you arrive, she adds a full stop with a flourish and gives you her undivided attention.',
  early:'I have a whole notebook of things I meant to tell you. You turn up and all I can think is, oh, there you are.',
  close:'I still get a little thrill when I get to say I have plans with you. Especially when the plans are terribly dull.',
  devoted:'I used to imagine falling in love as one huge scene. Somehow I left out the part where I want to tell you about a funny dog.',
  friend:'We’re friends now, yes? I’d like the freedom to read you one truly appalling sentence.',
  unsure:'There’s a version of this I’ve imagined a hundred times. I’d like a minute to find out how I actually feel.',
  kiss:'Mira tries to finish a sentence when your lips part. The first word comes out twice. She gives up and laughs.',
  hand:'Mira turns your hand over and traces a tiny crescent on your palm. You close your fingers around it.',
  hug:'Her arms settle around you. For a moment she keeps perfectly still, then pulls you a little closer.',
  tease:'If you keep that up, I’m putting you in my next script. You’ll have a terrible fringe.',
  confess:'I’m falling for you too. I’ve been trying to find a cleverer way to say it. I like yours.',
  soft:'Mira pockets her pen. A whole minute passes without her trying to save a single word of it.',
  space:'Okay. Thank you for telling me. I’ll leave the next move to you.',
  flaw:'Mira finishes your sentence for you. It’s a lovely ending. It’s also the third time she’s guessed wrong.',
  explain:'I kept putting the answer I wanted in your mouth. I’m sorry. You must have felt like I could’ve had this conversation by myself.',
  repair:'I want to hear it in your words. Start anywhere. I can wait through the messy bit.',
  pause:'I’ll give you some quiet. You get to decide if there’s more to say.',
  miss:'I missed the way you tell a story. All the little detours. I’d love to hear what I’ve missed.',
  after:'Mira takes out her notebook on the way home. She can still feel the exact instant your face lit up. For once she leaves the page blank.',
  home:'Are you home yet? I thought of a much better goodbye on the way back. It would have required another ten minutes.',
  pet:'Could I call you Moonbeam? I’ve been drawing a little moon next to your name for ages.',
  promise:'When I finish my next draft, I want to read it with you over breakfast. You can have every good line.',
  invites:{
   shop:'Come to the market with me? We can guess what people are making from the three things in their baskets.',
   cook:'I found a tteokbokki recipe tucked inside a secondhand novel. Want to try it? The spice level just says be brave.',
   home:'Could you help me decorate the shelf above my desk? I’d like something nice to stare at while avoiding page two.',
   film:'Movie night? I’ve got two films and some very strong opinions about both endings. You have permission to shush me.',
   morning:'Coffee by my window? The bakery across the road has a very complicated love story going on.',
   care:'It’s been a long day. Could you make me tea and keep me company? I might skip a few chapters when I tell you about it.',
   sing:'Karaoke? I can give you a ballad with a truly outrageous key change. Will you come in on the chorus?',
   photo:'Can we tell a whole mystery in two photo booth frames? I’ll bring the missing necklace.',
   style:'What would you wear if we were meeting in the first scene of a film? Come show me. We can hide a clue in the pins.',
   drive:'Night drive? You pick which water we follow. I’ll take the wheel and invent backstories for the bridges.'
  },
  outreach:{
   selfie:'New headshot. You can just see the ink on my chin if you know where to look.',
   call:'Can I call? I want to read you one line. I need to know where you laugh.',
   food:'I’ve bought a pastry with seven layers. I could use a second opinion on layer four.',
   rain:'Two people under one newspaper just ran past my window. Remember when we thought that only worked in films?',
   flowers:'I put a pressed flower in my book for you. Now I have to finish the book to find it again.',
   plans:'Pick a day for me? I’d like to put your name in my diary in ink.',
   deleted:'I wrote you a paragraph about how much I like talking to you. Somehow deleting it was even more embarrassing.',
   anniversary:'A year ago I wrote your name in the margin of a page. Want to see the rest of that page?',
   apology:'I’ve been thinking about the part where I stopped listening. I’m sorry. I’d like another chance when you’re ready.',
   night:'I’m closing the notebook. If I think of a wonderful line at three in the morning, I promise it can wait till breakfast.'
  },
  yes:'Good. I’ve underlined it twice.',
  slow:'There’s no deadline. We can leave a little space on the page.'
 },
 doy:{
  intro:'Doyun looks up just before you say his name. He’s already turning his phone face down.',
  early:'I used to take the shortest way home. Lately I keep going past places where I might run into you.',
  close:'It’s getting harder to say goodnight in one try. I’m quite happy about that.',
  devoted:'There’s a hook by my door that I’ve started leaving empty for your things. I caught myself doing it before we ever talked about it.',
  friend:'I could use a friend with a steady hand. Dad’s trying to teach me how to mend a watch over a video call.',
  unsure:'I need a little longer. I want to be sure I can show up for you once the exciting part settles down.',
  kiss:'After the kiss, Doyun stays close. You feel the faintest brush of his eyelashes against your cheek.',
  hand:'His palm is rough where he carries the camera. His thumb makes one slow pass over your knuckles.',
  hug:'Doyun holds you with both arms. You feel his heart going much faster than you’d guessed.',
  tease:'You’ve found the one angle where I can’t hide the fact that I’m blushing.',
  confess:'I feel it too. I was hoping you’d notice. Then I spent a lot of effort making sure you wouldn’t.',
  soft:'You let the quiet settle. Doyun leans back, just far enough to keep you in the corner of his eye.',
  space:'I hear you. I’ll give you some room.',
  flaw:'You find out Doyun turned down an invitation for both of you. He thought the crowd would be too much. Nobody asked you.',
  explain:'I wanted an excuse to leave early. It was easier to say you needed the quiet than to admit I did. I’m sorry.',
  repair:'I’ll tell them I got it wrong. If you feel like going, I’d like to hear about it afterward.',
  pause:'I understand. I’ll take care of my part. You’ve got your own choice to make.',
  miss:'I missed you. I nearly sent you a picture every day. Would you like to see one?',
  after:'Doyun finds a clear stretch of glass and catches his reflection smiling. He takes a picture before the expression can change.',
  home:'Are you home yet? The sky went that deep blue just after we parted. I saved you a picture.',
  pet:'Can I call you Blue? It’s my favorite light of the day. I go out of my way to catch it.',
  promise:'I’d like to show you the roof above Dad’s repair shop. Just us and a pair of folding chairs when the harbor lights come on.',
  invites:{
   shop:'Want to pick out fruit together? I take ages choosing grapes. Every bunch looks better from a different angle.',
   cook:'Dad sent me his tteokbokki recipe in eight blurry photos. Will you help me piece it together?',
   home:'Help me set up this shelf? I’ve spent an hour moving a lamp six centimeters to the left and back again.',
   film:'Will you watch a film with me? I know the person who made the snow in the romance. Apparently it took all summer.',
   morning:'Coffee by the window? There’s a ten-minute stretch when the light shines straight through the steam.',
   care:'I’m running on three hours of sleep. Could you come sit with me for a bit? I’d like to see a familiar face.',
   sing:'I know an old song my dad used to sing on long drives. Come to karaoke with me? I’ll teach you the chorus.',
   photo:'Will you get in a photo booth with me? I’d like one picture where neither of us has to hold the camera.',
   style:'Will you show me an outfit you like? We can pick pins to match. I like how the enamel catches the light.',
   drive:'There’s a stretch of road where the lights run all the way to the horizon. Want to see it after dark?'
  },
  outreach:{
   selfie:'I used the self-timer. For once I made it all the way into the frame.',
   call:'Could we talk for a few minutes? I keep wanting to hear how your day went.',
   food:'A paper bag of warm chestnuts just split in my pocket. There’s still half a bag if you want some.',
   rain:'The road’s full of upside-down traffic lights. I wish you could see it.',
   flowers:'An orchid opened in the shop window. Dad asked if he should save the first bloom for you.',
   plans:'I’ve got a free afternoon coming up. How far could we get if we took the slow train?',
   deleted:'That was a photo I took by accident. Mostly floor. I meant to ask if you’re free.',
   anniversary:'I found the picture I took just before we met. Do you want to go back and see how much has changed?',
   apology:'I’ve had time to think. I made a choice that belonged to you. I’m sorry.',
   night:'Last light out in the building opposite. I’m calling it a day too. Sleep well.'
  },
  yes:'I’m glad. I’ll bring the good camera, just in case.',
  slow:'I’m happy to take it slowly. We’ll find a pace that suits us both.'
 },
 haeun:{
  intro:'Haeun tucks a pencil behind her ear. Another one drops out. She catches it without breaking eye contact.',
  early:'I can remember the exact shape of your smile. That’s getting a little difficult to explain to myself.',
  close:'The girls at work can tell when I have a date with you. Apparently I start humming before lunch.',
  devoted:'I love you. I’m getting quite good at saying it without finding an imaginary thread to pull at.',
  friend:'I need a friend I can trust with a secret. I’ve been wearing two different socks all day and I might do it again.',
  unsure:'I want to take this slowly. I spend all day making things fit other people. I need to see how this feels on me.',
  kiss:'Haeun smiles into the kiss. When she pulls back, she has to steady her glasses with one finger.',
  hand:'You feel the tiny callus on Haeun’s sewing finger. She gives your hand two little squeezes, quick as stitches.',
  hug:'Haeun wraps her arms around you. The faint scent of clean cotton stays with you long after she lets go.',
  tease:'Careful. I know exactly how to make you blush, and I’ve got a very good memory.',
  confess:'I feel the same way. You’ve just saved me from embroidering a confession on a perfectly good handkerchief.',
  soft:'Haeun puts down her phone. For once her hands have nothing to do. She seems surprised by how good that feels.',
  space:'Thank you for telling me. I’m stepping back. Take whatever room you need.',
  flaw:'Haeun promises the workshop another hour of her time. Then another. By the time she checks in with you, your plans have quietly disappeared.',
  explain:'I kept thinking you’d understand. I was counting on you to be the one person I could disappoint. That was unfair. I’m sorry.',
  repair:'I’ve asked someone to cover the next shift. Can we pick a time together before I put anything else in the calendar?',
  pause:'I understand. I’ll sort out my schedule. I won’t put your name in it until you ask.',
  miss:'I missed you. I’ve been practicing leaving work when I say I will. Even managed it twice this week.',
  after:'Haeun reaches for a pencil to sketch what you wore. The page fills up with little drawings of your hands instead.',
  home:'Are you home yet? I’ve just emptied my pockets. Two pencils, a button, and the little list I made of things to ask you.',
  pet:'How do you feel about Button? You’re the tiny detail I’d notice missing from across a room.',
  promise:'I want to make us each a jacket. Different cuts, the same lining. You’ll know when I roll up my sleeves.',
  invites:{
   shop:'Fancy a trip to the market? I made shopping bags out of old costume fabric. One of us gets to carry a dragon.',
   cook:'Will you make tteokbokki with me? I’ve changed into the one shirt I own that’s exactly the color of the sauce.',
   home:'I’ve got a bare shelf and three things I love. Could you come over and help me make them look good together?',
   film:'Movie night? One of the costumes in that winter romance started a very long argument in our fitting room.',
   morning:'Can we get coffee before my first fitting? I’d like to spend ten minutes with somebody who can dress themselves.',
   care:'That last fitting took everything out of me. Could you bring some fruit and let me put my feet up with you?',
   sing:'I’ve packed two feather boas. How do you feel about a karaoke room with a very good lock on the costume cupboard?',
   photo:'Want to get a photo strip together? I’ve got a pair of sunglasses so enormous we might both fit behind them.',
   style:'Want the run of my wardrobe? Pick out a look you love and we can make a pair of pins to go with it.',
   drive:'Will you come for a late drive? I want to see what color the streetlights turn that row of white shop awnings.'
  },
  outreach:{
   selfie:'Look closely at the cuff. I’ve been wearing a price tag through three meetings.',
   call:'Can I call you while I unpick a seam? It’s going to take ages and I’d like some good company.',
   food:'I found a place that sells fish-shaped buns by the bag. Red bean or custard?',
   rain:'If you’re coming this way, mind the puddle by the door. It’s already claimed a very expensive hem.',
   flowers:'The florist let me pick the ribbon. You’ll have to tell me if you noticed the flowers first.',
   plans:'I’ve got a whole day off. Would you help me spend at least half of it sitting down?',
   deleted:'I was going to ask what you’re wearing so we wouldn’t match. I’ve decided we’d look fantastic if we did.',
   anniversary:'I found a scrap of the fabric I was wearing the day we met. Want to see what I made out of it?',
   apology:'I’m sorry I treated your time like it was mine to give away. You deserved a call.',
   night:'The last light in the workroom is out. I’m going to bed before I find another button to sew on. Goodnight.'
  },
  yes:'Excellent. I’ve just done a very undignified little twirl.',
  slow:'Of course. We can leave ourselves a bit of breathing room.'
 },
 niran:{
  intro:'Niran spots you and starts to offer you something from his pocket. He checks the other pocket. Apparently he ate it on the way.',
  early:'I’ve started making enough for two even when I know you’re busy. It’s getting a bit obvious who I hope will turn up.',
  close:'I love getting to the end of a shift and knowing I get to sit across from you.',
  devoted:'I used to think about running a place of my own. Now I keep picturing the walk home to you after I lock up.',
  friend:'I could do with a friend whose opinion I can trust. Is it still a snack if you need a fork and two plates?',
  unsure:'I like being close to you. I’d like to go slowly, though. It takes me a while to know what I’m hungry for.',
  kiss:'Niran kisses you gently. There’s the faintest taste of lime. When you draw back, his ears are bright red.',
  hand:'His hand is warm. You trace the pale line of an old burn with your thumb and feel his fingers curl around yours.',
  hug:'Niran holds his arms open until you step inside. A low, contented hum travels all the way through your ribs.',
  tease:'I know that grin. That’s the one that gets you the crispy bit from the bottom of the pan.',
  confess:'I’m falling for you too. My mother’s going to be so pleased. She’s been right about this for weeks.',
  soft:'You let the quiet last. Niran catches himself checking the time, slips off his watch and puts it away.',
  space:'Of course. I’ll give you space. You can let me know when you’d like company.',
  flaw:'You try to tell Niran about a difficult day. Before you can finish, he’s made three suggestions and started a list of people to call.',
  explain:'I hate feeling useless when you’re hurting. I rushed straight in and gave you another job. Now you have to stop me. I’m sorry.',
  repair:'Let me try again. Would you like ideas or somebody to sit with you while you get it all out?',
  pause:'I understand. The list is gone. I won’t call anyone.',
  miss:'I missed you. I’ve got two free ears and, for once, no advice at all.',
  after:'On the way back Niran realizes he forgot to ask what you wanted to eat. He was too busy enjoying your company.',
  home:'Are you home yet? I opened the fridge out of habit. I think what I really wanted was five more minutes of conversation.',
  pet:'Could I call you Sweet Lime? The best part of my day usually has a little kick to it.',
  promise:'I’d like to take you to the stall where Mum taught me to cook. One day I want the three of us on the customer side of the counter.',
  invites:{
   shop:'Come to the fruit stall with me? The vendor says I’m the only person who can spot a good lemon from across the street.',
   cook:'How about we make tteokbokki together? You get the first taste and full authority over the chili.',
   home:'Could we dress up the shelf at mine? I’d like one corner of the place where nobody’s drying chilies.',
   film:'Fancy a film and some popcorn? I’ve made three flavors. We’ll need quite a long film.',
   morning:'Coffee at mine before work? I’ve saved a little coconut cream in case you’d like to try it my way.',
   care:'I fed half the city and forgot to take a break. Could you bring me a little fruit and stay a while?',
   sing:'Come sing karaoke with me? I’ve been practicing a love song to the only audience available. The onions cried.',
   photo:'There’s a photo booth next to the night market. Want to see if we can keep a straight face for both flashes?',
   style:'Come show me what you’d wear on a day off. We could pick matching pins. Mine might end up on my apron.',
   drive:'Late drive by the water? You pick the route. I’ll pack cold tea and enough snacks to get us through the first traffic light.'
  },
  outreach:{
   selfie:'Proof I can get through a whole shift without getting sauce on my shirt. Please ignore my chin.',
   call:'Got time for a call? The kitchen’s finally quiet enough for me to hear the end of your story.',
   food:'First mango of the season. I saved you the cheek with the little scoop of juice in the middle.',
   rain:'The rain’s got everyone hiding under my awning. I’ve given out seven bowls of soup and acquired a cat.',
   flowers:'I stopped by the jasmine stall. My hands still smell wonderful. Can I bring you a little garland?',
   plans:'I’ve swapped shifts so I have a free morning. Would you like to spend some of it with me?',
   deleted:'I wrote you a whole menu. What I meant to ask was whether you’d like some company.',
   anniversary:'I still remember your first order. Want to have it again on the day we met? My treat.',
   apology:'I’m sorry I tried to take over. I want to understand what you needed from me.',
   night:'I’m putting the kitchen to bed. The cat has taken my chair. Hope you’re at least that comfortable.'
  },
  yes:'That makes me happy. I just caught myself whistling.',
  slow:'No rush. We’ll take it one step at a time.'
 },
 mali:{
  intro:'Mali pulls her headphones down. For a few seconds the music leaks out, just loud enough for you to hear her humming the other part.',
  early:'You know those few seconds before a song comes in, when you’re waiting for the first note? I keep feeling like that around you.',
  close:'I like saying we. I was talking about us earlier and I let it slip out three times just to see how it sounded.',
  devoted:'I love you. Even on days when I can’t bear another sound, I want to hear you come through the door.',
  friend:'You’re the only friend I can send twelve seconds of a squeaky gate to and get a genuine opinion back.',
  unsure:'I’m a little overwhelmed. I want to take this at a pace where I can hear myself think. Can we pause here?',
  kiss:'The tips of your noses brush as you part. Mali laughs once, very softly, and the sound stays with you.',
  hand:'Mali taps a little rhythm against your palm. You tap back the last beat and she breaks into a grin.',
  hug:'Mali shifts her headphones out of the way. When she settles into your arms, you can feel her breath slowing to match yours.',
  tease:'You’re quite pleased with yourself, aren’t you? I can hear the smile before you even open your mouth.',
  confess:'I feel it too. I’ve recorded that sentence thirty-seven times. This is the first time I’ve let you hear it.',
  soft:'Mali takes a slow breath. Neither of you fills the gap. A few small sounds come back into focus.',
  space:'Okay. Thanks for being clear with me. I’ll give you some quiet.',
  flaw:'Mali cuts in as you speak, then does it again. A melody has just come to her. By the time she’s caught it, you’ve lost your train of thought.',
  explain:'I was afraid I’d lose the tune. I didn’t think about what it cost you to start telling me that. I’m sorry.',
  repair:'I’ve put the recorder away. Could we go back to what you were saying? I want to be here for the whole thing.',
  pause:'We can stop here. I’ll keep this time free in case you want to come back to it.',
  miss:'I’ve missed your voice. We can start over, or just sit here for a bit if that feels easier.',
  after:'Mali reaches for her headphones on the way home, then lets them hang around her neck. She wants to keep the sound of your laugh a little longer.',
  home:'Are you home yet? My keys hit the front door in exactly the rhythm of the way you said goodbye.',
  pet:'How would you feel about being my Songbird? You’re the voice I can pick out anywhere.',
  promise:'I want to take a whole week off with you. Somewhere with a piano so badly out of tune we can only play it for fun.',
  invites:{
   shop:'Grocery run together? I’m down to one apple and the sound engineer has his eye on it.',
   cook:'Tteokbokki at mine? I want you to hear the little squeak the rice cakes make when I stir them.',
   home:'Help me arrange my shelf? I’ve unpacked the radio I used to tape my favorite songs on. It still works.',
   film:'Movie night? I’ve got two films with gorgeous scores. I’ll try to let the opening credits play just once.',
   morning:'Coffee before my first session? My grinder hums the exact note I need to start warming up.',
   care:'My ears are tired and the room feels empty. Could you come over and make tea? Let’s leave the music off.',
   sing:'Two microphones and a booth with a glitter ball. Shall we see who can make the other one laugh in the middle of a ballad?',
   photo:'Come to the photo booth with me? Two flashes, two imaginary album covers. You choose the band name.',
   style:'Want to dress up and design matching pins? We can look like a band before we’ve even written our first song.',
   drive:'Want to take a night drive? I’ve made a playlist for the exact stretch between the last two bridges.'
  },
  outreach:{
   selfie:'Here’s what eight hours in headphones does to my hair. I’m calling it a deliberate parting.',
   call:'Can I call you for a minute? There’s a bird outside my window doing a perfect impression of a car alarm.',
   food:'I ordered extra noodles by mistake. Are you hungry enough to help me cover this up?',
   rain:'The awning outside the studio just started playing in three-four time. Wish you could hear it.',
   flowers:'The woman at the flower stall wrapped your bouquet in old sheet music. I know this song.',
   plans:'I’ve got a gap between sessions. Would you like to go for a walk and see what we hear?',
   deleted:'I almost sent you the rough mix. I’d rather play it for you in person so I can see your face when the bass comes in.',
   anniversary:'I found a recording from the day we met. Ten seconds of doors opening and closing. Want to walk that way again?',
   apology:'I’m sorry I stopped listening halfway through. What you were telling me mattered.',
   night:'I’ve switched the speakers off. There’s a tiny choir of frogs outside. I hope the world’s being gentle with you too.'
  },
  yes:'Lovely. I just sang your answer back to myself.',
  slow:'We can go slowly. There’s no beat we have to keep up with.'
 }
};

const texts37={
 jiho:{
  shop:['On the bus Jiho gives the bag of fruit the window seat and holds it steady on the bends.','Home yet? Grandma just asked who taught me to pick fruit. I gave you full credit.'],
  cook:['Jiho finds a dot of red sauce on the page where he’s meant to look heartbroken.','Did you get in? I keep thinking about that last rice cake. Grandma says to make more.'],
  home:['Jiho turns the little lamp off, takes two steps, then turns it back on.','Home safe? The fern looks so good under that lamp I’m considering getting it an agent.'],
  film:['At the bus stop Jiho tries out your ending under his breath. He knows every line.','Are you home yet? I laughed all the way through the credits. Haven’t done that in ages.'],
  morning:['At makeup call Jiho finds a fleck of foam at the tip of his nose.','Back home? They asked why I looked so rested. Apparently a good morning shows.'],
  care:['Jiho gets halfway through his usual cheerful answer before admitting he’s tired.','Did you get home okay? I liked being able to put the smile down for a cup of tea.'],
  sing:['Jiho steps into an empty lift and gives the high note one last shot.','Home yet? The lift doors opened on the chorus. Two neighbors. A very polite crowd.'],
  photo:['Jiho slips the strip into his script. For once he likes the first take.','Did you make it home? I’ve seen a lot of pictures of me. That one actually looks like me.'],
  style:['Jiho puts his jacket on the back of a chair with the pin facing the room.','Home safe? Someone asked who made my pin. I may have given a small acceptance speech.'],
  drive:['Jiho parks, rolls down the window and lets the last inch of tape run out.','Are you in? My jacket still smells like the water. Best five minutes of the week.']
 },
 mira:{
  shop:['On the back of the shopping list Mira writes a scene set entirely in the fruit aisle.','Home yet? I think the woman at the till deserves a speaking part. She knew everything.'],
  cook:['Mira names the last rice cake in her notebook. Its part is brief but crucial.','Did you get home? I can still see the steam on the window and your face just beyond it.'],
  home:['Mira sits at her desk. Three pages later, she remembers she was going to move the lamp.','Are you home? The shelf worked. I looked up at it and finally knew what happened next.'],
  film:['Mira writes your name beside hers on the napkin and underlines both twice.','Back safe? Our ending passed the hardest test. I’m still thinking about it.'],
  morning:['Mira draws a ring around the time on her call sheet. That hour belonged to the two of you.','Home yet? I want to write a whole scene where two people just wait for milk to warm up.'],
  care:['Mira traces the rim of the empty cup. The words came when she stopped looking for them.','Did you get in okay? I finished the tea slowly. Thank you for letting me take my time.'],
  sing:['Mira opens her notebook to a blank page and writes down the words you sang together.','Home safe? I keep hearing your part when I get to the gap in mine.'],
  photo:['Mira tucks the strip under the clear cover of a notebook reserved for good beginnings.','Are you home yet? I keep flipping the pictures over to see our handwriting.'],
  style:['Mira pins a scrap of paper to her desk with the new pin. It says to take Sundays off.','Did you get home? I like knowing there’s another one of these out there with you.'],
  drive:['Mira watches the lights on the water stretch into lines of unfinished dialogue.','Back home? I thought of a title on the way back. Five More Minutes. Too obvious?']
 },
 doy:{
  shop:['Doyun notices the soft shadows the fruit casts through the bag. He walks a little slower.','Did you get home? That fruit stand had the nicest light. We should go at that hour again.'],
  cook:['Doyun wipes his glasses with a corner of his shirt and laughs at the second wave of steam.','Home safe? I could only see about six inches past the pan. I knew your laugh, though.'],
  home:['Doyun watches a leaf cast a perfect shadow on the wall behind the radio.','Home yet? You were right about the shelf. I’m leaving the lamp on a little longer.'],
  film:['Doyun remembers exactly when you leaned toward the screen. He’d shoot that part again.','Back home? I checked the runtime. We spent longer talking about the ending than watching.'],
  morning:['Doyun notices the milk foam settling into tiny islands and puts his phone away.','Did you get in? I forgot to take a picture of the cup. Can you remember the pattern?'],
  care:['Doyun takes the cup in both hands and waits for the tightness in his jaw to ease.','Home okay? The walk back was easier after that tea. I wanted you to know.'],
  sing:['Doyun catches himself keeping time in the darkroom. Four beats, then your answer.','Are you home? I’m developing a roll of film to the tune we sang. It’s a good tempo.'],
  photo:['Doyun studies the tiny white border. For once he’s glad he was in front of the lens.','Home yet? I usually crop myself out. This one’s going up by the workbench, both frames.'],
  style:['Doyun holds the pin to the light and finds a tiny upside-down world in the enamel.','Did you make it home? That little pin caught the sun all the way up the stairs.'],
  drive:['Doyun counts the pools of light between the car and the edge of the water.','Back safe? That last bit of road where the water came into view. I’d like to see it again.']
 },
 haeun:{
  shop:['Haeun straightens the ribbon on the bag before taking a photograph for her color board.','Home yet? I’ve named a whole row of fabric samples after our grocery list.'],
  cook:['Haeun finds a splash of sauce on her cuff and holds it against her red jacket.','Did you get in? Our tteokbokki was exactly the red I’ve been trying to find for weeks.'],
  home:['Haeun checks the shelf once more. There’s just enough room for a little box of buttons.','Home safe? I put on the radio while I sewed. The room feels lived in already.'],
  film:['Haeun sketches a coat for the ending you chose, down to the lining of each pocket.','Are you home? I missed a whole costume change listening to you. That’s a first.'],
  morning:['Haeun draws a tiny steaming cup in the blank square before the first fitting.','Made it home? I left a gap in tomorrow’s schedule. I liked having a slow start.'],
  care:['Haeun feels her shoulders drop. The jacket fits the way it was supposed to again.','Did you get home okay? I let the tea go cold and the world kept turning. What a relief.'],
  sing:['Haeun finds a new rhythm for the sewing machine. The needle takes the lower part.','Home yet? I’ve hemmed three pairs of trousers to our song. You’re good for business.'],
  photo:['Haeun measures the strip against the hidden pocket in her jacket. A perfect fit.','Are you in? I put our pictures in the pocket where I keep the important things.'],
  style:['Haeun leaves a small gap on the pin board where the twin of her new favorite would go.','Home safe? I’ve already picked out three jackets for our pins. You get first choice.'],
  drive:['Haeun hangs her jacket by the window so it keeps the smell of the night a little longer.','Back home? I’m trying to mix that color the lights made on the water. Blue or violet?']
 },
 niran:{
  shop:['Niran sets the bag on the counter and washes two little plates instead of one.','Home yet? I tried to put the fruit away. Somehow I’m making a tart. Want a slice?'],
  cook:['Niran adds a penciled note to the recipe. Make enough for one more rice cake.','You home? I measured absolutely nothing today. I could still make it again for you.'],
  home:['Niran turns the radio up until he can hear it over the extractor fan.','Did you get home? The fern and I listened to a whole cooking show. We have notes.'],
  film:['Niran stops halfway through sweeping up popcorn to act out your favorite bit again.','Home safe? I’m still picking popcorn out of the cushions. Worth every kernel.'],
  morning:['Niran sits down to finish his drink. At the restaurant he usually drinks standing up.','Back home? I made my staff sit down for breakfast today. You started something good.'],
  care:['Niran carries the empty tray back to the kitchen. For once, someone else took his order.','Did you get in okay? I’m used to being the one who puts the kettle on. That was lovely.'],
  sing:['Niran gives the ladle a solo while the last table waits for dessert.','Home yet? The kitchen wants to know who taught me the second part. Should I tell them?'],
  photo:['Niran fixes the strip to the fridge, just above the list of things running low.','Made it home? I opened the fridge four times just for another look at our pictures.'],
  style:['Niran carefully unpins the little badge before sending his apron to the laundry.','Are you home? My pin survived dinner service. It has officially earned its place here.'],
  drive:['Niran lets the car cool down and listens to the engine tick in the quiet.','Home safe? I went a whole drive without scouting a new restaurant spot. I liked the view.']
 },
 mali:{
  shop:['Mali hears the checkout beeps again in her head and taps out a bass line on her knee.','Home yet? Do you realize you were swinging the basket in perfect time with me?'],
  cook:['Mali leans over the pan to catch the little pops between bubbles. One lands on her nose.','Did you get home? I named a drum track after our rice cakes. You’ll know which one.'],
  home:['Mali leaves the radio between stations for a moment, listening to the room breathe.','Back safe? I can reach the dial from the sofa. You’ve given me a very lazy evening.'],
  film:['Mali hums the tune she would have put under the ending you made up.','Are you home yet? I’ve got a theme for the credits. Would you listen to a rough take?'],
  morning:['Mali slips off her headphones to hear the little clink of a spoon against the cup.','Made it home? Usually I go out to collect sounds. Today the best one was in the kitchen.'],
  care:['Mali notices how quiet the room is after the kettle clicks off. She lets it stay that way.','Did you get in? I left the headphones off all the way back. My head feels lighter.'],
  sing:['Mali saves the take with the breath at the beginning. She usually cuts that part.','Home safe? I played our voices separately. I like what happens when I bring yours back in.'],
  photo:['Mali props the strip against a speaker. The bass makes both of you dance.','Home yet? Our pictures are keeping me company through the mix. You look very approving.'],
  style:['Mali taps her pin against a glass and listens for the note hiding in it.','Are you in? Next time bring your pin. I want to know if they ring at the same pitch.'],
  drive:['Mali gives the cassette a handwritten label with the route and the time you parked.','Did you get home? My favorite part was when the tape ran out and we could hear the water.']
 }
};

// A small, local stage for each day together. Only Keep this moment writes a result.
const daily37=(()=>{
 const names={shop:'Grocery shopping',cook:'Cooking together',home:'Decorating at home',film:'Movie night',morning:'A slow morning',care:'A day of care',sing:'Karaoke for two',photo:'Photo booth',style:'Matching looks',drive:'A late-night drive'};
 const keys=Object.keys(names);
 const traits={
  jiho:['peaches','“Grandma used to hide these from me.”'],
  mira:['pears','“My first film paid me in these.”'],
  doy:['grapes','“Wait. See how they catch the light?”'],
  haeun:['cherries','“Exactly the shade of my first jacket.”'],
  niran:['lemons','“Just like the ones I sneak into everything.”'],
  mali:['apples','“Listen. Even the crunch has a good beat.”']
 };
 // Responses follow the same order as the stage names. A familiar detail
 // (the paper star, the little moon, a bit of red thread) travels between days.
 const gestures={
  jiho:['folds the receipt into a tiny paper star','fans the pan with a script','tests the acoustics with a stage whisper','bows to a standing ovation from the cushions','emerges with a duvet cape','lets a practiced smile slip','holds up a hairbrush like an award','signs the back with a little star','pins a paper star beside yours','turns the rearview mirror toward the stars'],
  mira:['adds a tiny moon to the label','draws a moon in the steam','leaves a pencil behind the radio','scribbles the new ending on a napkin','abandons a page of dialogue for the first sip','closes the notebook at last','sings the last line to the ceiling','adds two small moons on the back','takes a bow in the hallway mirror','writes a scene on the fogged glass'],
  doy:['holds a piece of fruit up to the shop light','wipes steam off a fogged lens','checks the lamplight with one eye closed','rewinds three frames to show you a reflection','raises a hand to frame the cup','sets the camera down, lens first','keeps time with the shutter','almost asks for the negatives','tilts the pin until it catches the light','leaves the camera in its case'],
  haeun:['ties the bag with a strip of red ribbon','tucks back a loose cuff','measures the shelf in hand spans','pauses to show you a hidden pocket','pulls a sleeve over each hand','stops worrying a loose thread','makes a stage curtain from a scarf','tucks a print into a secret pocket','straightens your pin by half a degree','draws the road in the air like a seam'],
  niran:['weighs the bag on one palm','taps two spoons together in salute','checks the radio for a cooking show','finds a last kernel of popcorn','swirls the foam into a spiral','takes a long breath over the cup','drums a fill on the snack bowl','props up the print against the sugar jar','tries the pin on an apron','retrieves two cookies from the glove box'],
  mali:['taps a rhythm on the basket handle','samples the spoon against the pot','tunes the radio by ear','sings a different theme over the credits','sings in a sleepy lower register','takes out both earbuds','adds your harmony to a voice memo','imitates the printer in perfect pitch','taps the pins together like chimes','rolls down the window to hear the water']
 };
 const fruit=['peaches','pears','grapes','cherries','lemons','apples'];
 const fill=['#ff977e','#b6ca67','#ab6fa7','#e04864','#ffcf4f','#e2654f'];
 const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const svg=(art,box='0 0 320 144')=>'<svg aria-hidden="true" viewBox="'+box+'">'+art+'</svg>';
 const group=(x,y,inside,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+inside+'</g>';
 const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const rect=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
 const line=(d,c,w=2)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" fill="none"/>';
 const label=(x,y,t,c='#fff1db',s=14)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-size="'+s+'" font-weight="700">'+t+'</text>';
 function fig(i){
  const c=fill[i],seed=()=>circle(-8,7,9,c)+circle(9,8,9,c);
  return [
   circle(-5,3,14,c)+circle(5,3,14,'#ffb08d')+line('M0-9Q8 1 4 14','#dc7057'),
   circle(0,6,14,c)+circle(0,-6,9,c),
   [[-9,-3],[0,-3],[9,-3],[-5,5],[5,5],[0,13]].map(([x,y])=>circle(x,y,6,c)+circle(x-2,y-2,1.4,'#ecd6f2')).join(''),
   line('M-8 7Q-5-3 0-13Q0-4 9 8','#81ac69',2)+seed(),
   '<ellipse rx="20" ry="13" fill="'+c+'" transform="rotate(-25)"/>',
   circle(-6,3,12,c)+circle(6,3,12,c)+circle(0,10,7,c)
  ][i]+line('M0-8L-2-16','#b98956',2.4)+'<path d="M0-14Q3-23 16-18Q12-10 0-14" fill="#6dac71"/>'+circle(-9,0,2.1,'#ffffff95')
 }
 const steam=rep(3,i=>group(-15+i*15,-14,line('M0 0Q-5-5 0-11T0-22','#fff4e6a8',2)));
 const cup=(x,y,n,c)=>group(x,y,line('M22 8Q55 3 44 24Q39 34 21 29','#fbe6cd',7)+
   rect(-31,0,62,47,15,'#fff0d9')+rect(-25,40-n*12,50,n*12,9,c)+rect(-22,7,3,22,2,'#ffffff77')+label(0,32,'♥','#943955',17)+(n?steam:''));
 const button=(key,t,cl='',attrs='')=>'<button type="button" class="'+cl+'" data-d37="'+key+'" '+attrs+'>'+t+'</button>';
 const anchor=(k,x,y,t)=>button(k,t,'d37spot','style="left:'+x+'%;top:'+y+'%"');
 const options=(...a)=>a.map((v,i)=>button(i,v)).join('');
 const frame=(art,cls='')=>'<div class="d37stage '+cls+'">'+art+'</div>';
 const preview=(id,text)=>frame(img(id)+'<b>'+text+'</b>','d37still');
 const pair=(look,actor,pin='',swap=false)=>'<div class="d37pair">'+(swap?[actor,look]:[look,actor]).map(id=>'<div>'+img(id)+pin+'</div>').join('')+'</div>';
 const pins=['♥','✦','☾'],metal=['#f68196','#f5c670','#88d3c9'],pinNames=['heart','star','moon'];
 const leg=(id)=>'<span class="d37swatch" style="background:'+metal[id]+'"></span>';
 function start(el,key,actor,done,look='f1b'){
  if(!keys.includes(key)||!Object.hasOwn(traits,actor))throw Error('Unknown activity');
  if(!/^[fm][123][abc]$/.test(look))look='f1b';
  const n=cast[actor].first,[favorite,found]=traits[actor];
  const beat=n+' '+gestures[actor][keys.indexOf(key)]+'.';
  const root=document.createElement('section'),listen=new AbortController();
  root.className='d37 d37-'+key;
  root.innerHTML='<div class="d37scene"></div><div class="d37prompt" role="status" aria-live="polite"></div><div class="d37buttons"></div>';
  el.replaceChildren(root);
  const [scene,hint,choices]=root.children;
  let a=[],result,closed=false,heat=40,song,ring,epoch=0;
  function silence(){clearTimeout(ring);if(song){song.fade(.08);song=null}}
  function cleanup(){if(closed)return;closed=true;silence();listen.abort();root.remove()}
  function play(notes){
   silence();
   if(typeof soundMix==='undefined'||!soundMix.stem)return;
   song=soundMix.stem('fx',.8);
   if(!song)return;
   const {ac,bus}=song;
   notes.forEach(([k,offset])=>{
    const f=[261.63,329.63,392,440,523.25][k],t=ac.currentTime+offset+.03;
    const o=ac.createOscillator(),g=ac.createGain();
    o.type='triangle';o.frequency.setValueAtTime(f*.97,t);o.frequency.exponentialRampToValueAtTime(f,t+.05);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.26,t+.04);g.gain.exponentialRampToValueAtTime(.0001,t+.59);
    o.connect(g);g.connect(bus);o.start(t);o.stop(t+.61)
   });
   ring=setTimeout(silence,Math.max(...notes.map(x=>x[1]))*1000+700)
  }
  function show(art,text,buttons){
   epoch++;scene.innerHTML=art;
   hint.innerHTML=text;
   choices.innerHTML=buttons;
   if(a.length&&!result)choices.innerHTML+=button('back','Back','d37back')
  }
  function end(art,title,detail,tag,reply,extra=''){
   result={title,detail,tag};
   show(art,'<strong>'+title+'</strong>'+beat+' “'+reply+'”',button('finish','Keep this moment','d37keep')+extra+button('reset','Try again','d37back'))
  }
  function shop(){
   const goods=a.slice(0,2),basket=frame(svg(
    rect(54,89,212,37,18,'#2b1539')+line('M92 59Q160-29 228 59','#e8a474',7)+
    goods.map((i,j)=>group(126+j*66,54,fig(i),1.75)).join('')+
    rect(65,64,190,57,15,'#ce7058')+rep(10,i=>rect(77+i*17.4,79,9,30,4,'#88424b'))+
    rect(58,62,204,12,6,'#ffd7af')+rect(132,75,56,39,7,'#f8ead2')+label(160,101,goods.length+' / 2','#743452',16)));
   if(a.length<2)return show(basket,goods.length?(fruit[a[0]]===favorite?found+' Pick one more.':'One more fruit for breakfast.'):'Fill two spaces. '+n+' keeps looking over at the '+favorite+'.',
    '<div class="d37fruit">'+fruit.map((f,i)=>button(i,svg(fig(i),'-23 -24 46 46')+f,'',goods.includes(i)?'disabled aria-pressed="true"':'')).join('')+'</div>');
   const list=fruit[a[0]]+' and '+fruit[a[1]];
   if(a.length===2)return show(basket,(goods.some(i=>fruit[i]===favorite)?found:'“I’d never have paired those.”')+' At the till, a roll of blank labels catches your eye.',options('Write a lunch note','Label a shared shelf'));
   end(basket,a[2]?'A shelf for two':'A note in the bag','You picked '+list+' with '+n+' and '+(a[2]?'put both names on the fridge shelf.':'tucked a note into the lunch bag.'),a[2]?'commitment':'attraction',a[2]?'I’ve kept that shelf empty for weeks.':'I thought it was the receipt. I’m keeping it.')
  }
  function cook(){
   const foods=['sesame','scallions','egg'],level=heat<34?'mild':heat<67?'warm':'fiery';
   const pot=frame(svg(line('M56 77H23M264 77H297','#d58465',13)+
    '<ellipse cx="160" cy="80" rx="112" ry="56" fill="#963d4c"/><ellipse cx="160" cy="72" rx="112" ry="56" fill="#ffe2c0"/><ellipse cx="160" cy="72" rx="102" ry="49" fill="hsl('+(42-heat*.31)+',80%,51%)"/>'+
    rep(12,i=>group(160+Math.cos(i*.524)*72,72+Math.sin(i*.524)*31,'<g transform="rotate('+(i*30+31)+')">'+rect(-17,-6,34,13,6,'#fff2cb')+'</g>'))+
    (a.includes(0)?rep(25,i=>group(160+Math.sin(i*28)*61,72+Math.cos(i*13)*25,rect(0,0,5,2.7,1.3,'#ffe9b9'))):'')+
    (a.includes(1)?rep(13,i=>group(154+Math.sin(i*45)*64,75+Math.cos(i*15)*29,circle(0,0,5,'#57875a')+circle(0,0,3,'#b4d576'))):'')+
    (a.includes(2)?circle(154,72,24,'#fffaf0')+circle(153,71,13,'#ffbd39'):'')+group(160,46,steam)));
   if(a.length<2)return show(pot,'Top the tteokbokki. Choose two garnishes, one at a time.',foods.map((f,i)=>button(i,f,'',a.includes(i)?'disabled':'' )).join(''));
   if(a.length===2)return show(pot,'“How hot can we handle it?” Slide to season the sauce, then taste.',
    '<label class="d37heat">Mild<input type="range" min="0" max="100" step="1" value="'+heat+'" aria-label="Chili heat">Fiery</label>'+button(3,'Taste together'));
   if(a.length===3)return show(pot,['“A little sweeter than I expected.”','“That’s just right.”','“Eyes watering? Me too.”'][heat<34?0:heat<67?1:2]+' One rice cake left.',options('Split it','Offer the last bite'));
   end(pot,'Tteokbokki for two','You made '+level+' tteokbokki with '+foods[a[0]]+' and '+foods[a[1]]+' and '+(a[3]?'gave '+n+' the last bite.':'split the last bite with '+n+'.'),a[3]?'intimacy':'compatibility',a[3]?'Here, take my spoon. There’s sauce left.':'You know fences have been built over that last piece.')
  }
  function home(){
   const furniture=[circle(0,-31,39,'#ffbb6c36')+rect(-3,-34,6,45,2,'#bb7951')+rect(-17,9,34,4,2,'#eeaa61')+'<path d="M-25-20L-13-50H13L25-20" fill="#ffda94"/>',
    rep(5,i=>'<g transform="rotate('+(i*27-54)+' 0 3)">'+rect(-2,-34,4,33,1,'#559677')+'<ellipse rx="9" ry="20" cy="-34" fill="'+(i%2?'#68a986':'#9dc999')+'"/></g>')+rect(-18,-10,36,23,5,'#ffaf84'),
    rect(-32,-26,64,39,7,'#e19d6b')+circle(-15,-7,14,'#542d40')+circle(-15,-7,5,'#be685c')+rep(4,i=>rect(4+5*i,-16,2,20,1,'#713949'))+line('M21-26L30-56','#fff3b3',3)];
   const spots=['left','center','right'];
   const art=frame(svg(rect(0,109,320,36,0,'#88524c')+rect(25,13,270,82,6,'#522f4d')+rect(12,104,296,7,3,'#ffbc88')+
    a.slice(0,3).map((v,i)=>group(64+v*96,91,furniture[i])).join(''))+(a.length<3?spots.map((s,i)=>a.includes(i)?'':anchor(i,20+i*30,51,s)).join(''):''));
   if(a.length<3)return show(art,['Place the lamp on an empty part of the shelf.','Now put the fern where it can catch the light.','Find a place for the old radio.'][a.length],'');
   if(a.length===3)return show(art,'“It looks like somebody actually lives here.” A drawer slides open. Two brass keys.',options('Ask about a spare','Leave a favorite record'));
   end(art,a[3]?'Side B, track one':'Two brass keys','You put the lamp '+['on the left','in the middle','on the right'][a[0]]+' and '+(a[3]?'left a record for '+n+'.':'asked '+n+' about a spare key.'),a[3]?'compatibility':'commitment',a[3]?'I know that song. You hum it in your sleep.':'I was wondering how to bring that up. Can we talk over breakfast?')
  }
  function film(){
   const comedy=a[0]===1,shots=comedy?['gb36_shop','gb36_bkk','gb36_lantern']:['gb36_snow','gb36_tower','gb36_han'];
   const scenes=comedy?['Two rival chefs','One double booking','The last table']:['The winter they met','A missed call','The last ferry'];
   const k=Math.min(2,Math.max(0,a.length-1)),art=preview(a.length?shots[k]:'gb36_busan',a.length?scenes[k]:'Now showing');
   if(!a.length)return show(art,'The projector flickers on. “You pick. I’ll handle the popcorn.”',options('Winter romance','Kitchen comedy'));
   if(a.length===1)return show(art,comedy?'Two chefs are determined to ruin each other’s opening night.':'Two strangers make a promise on the first snowy day.',options('Dim the lights','Share the blanket'));
   if(a.length===2)return show(art,'“Wait. What if we could change the ending?”',options('Pause the film'));
   if(a.length===3)return show(art,comedy?'Only one chef can sit down. How does it end?':'The ferry is about to leave. How does it end?',comedy?options('Cook for each other','Start a food truck'):options('Run to the pier','Meet again next winter'));
   const ending=(comedy?['a private dinner','a food truck']:['a race to the pier','a reunion next winter'])[a[3]];
   end(art,scenes[2],'You '+(a[1]?'shared a blanket with ':'dimmed the lights for ')+n+' and rewrote the last scene as '+ending+'.',a[1]?'intimacy':'chemistry',a[3]?'I like your cut better. Keep talking.':'Wait. You actually gave them a chance. I love that.')
  }
  function morning(){
   const late=a[0]===1,tea=a[1]===1;
   const art=frame(svg(rect(12,9,296,123,17,late?'#ea977c':'#9f7091')+circle(246,late?40:76,28,'#ffe0a2')+
    rect(12,94,296,38,12,'#8d524c')+rect(29,55,125,52,10,'#482c47')+rect(36,61,111,39,6,'#261e35')+
    label(92,88,late?'07:20':'07:00','#ffcdac',26)+(a.length>1?cup(218,65,Math.min(3,a.length-2),tea?'#839a64':'#86401e'):'')));
   if(!a.length)return show(art,'The alarm goes off. A hand emerges from the duvet and misses the button.',options('Catch the sunrise','Snooze 20 minutes'));
   if(a.length===1)return show(art,late?'“Was that twenty minutes or twenty seconds?”':'“You should see your hair in this light.”',options('Brew coffee','Whisk matcha'));
   if(a.length<5)return show(art,['Warm milk first.','Add the '+(tea?'matcha.':'espresso.'),'One more layer.'][a.length-2],options(['Pour milk','Pour slowly','Spoon on foam'][a.length-2]));
   end(art,late?'Twenty more minutes':'Before the city woke','You '+(late?'slept in':'watched the sunrise')+' and made '+(tea?'a matcha latte':'a café latte')+' for '+n+'.',late?'intimacy':'compatibility',late?'That counts as breakfast in bed if I don’t put my feet down.':'Will you wake me tomorrow too?')
  }
  function care(){
   const things=['lemon','cherries','pear'],ids=[4,3,1];
   const tray=frame(svg(rect(16,54,288,78,27,'#bc7859')+rect(27,63,266,58,21,'#df9f78')+cup(104,52,a.length?3:0,'#e49c37')+
    circle(222,88,38,'#fff2d6')+circle(222,88,30,'#f9d1ac')+a.slice(0,2).map((i,j)=>group(211+j*21,84+j*10,fig(ids[i]),.92)).join('')));
   if(a.length<2)return show(tray,a.length?'Choose one more fruit for the tray.':'“Today was a lot.” Start a tray with warm tea and fruit.',things.map((x,i)=>button(i,x,'',a.includes(i)?'disabled':'')).join(''));
   if(a.length===2)return show(tray,'The phone buzzes again. “Can everyone else wait?”',options('Set your phone aside'));
   if(a.length===3)return show(tray,'“I don’t need you to fix it. I just…”',options('Listen without advice','Sit quietly together'));
   end(tray,'Tea after a long day','You brought '+n+' tea with '+things[a[0]]+' and '+things[a[1]]+' and '+(a[3]?'stayed close in silence.':'listened without interrupting.'),'trust',a[3]?'You make the quiet feel safe.':'I thought I’d have to explain why it mattered. You knew.')
  }
  function sing(){
   const pop=a[0]===1,tune=pop?[1,2,4,3]:[0,1,2,0],lyrics=pop?['Turn','the','lights','up']:['Stay','one','more','song'];
   const notes=['C','E','G','A','C′'],count=Math.max(0,a.length-1);
   const phrase=()=>a.slice(1).flatMap((v,i)=>[[tune[i],i*.52],[v,i*.52+.15]]);
   const art=frame(svg(rep(22,i=>{const h=8+Math.abs(Math.sin(i*19+count))*40;return rect(12+i*13.6,73-h/2,10,h,5,pop?'#f0a29b33':'#ce9fed38')})+
    rep(4,i=>group(52+72*i,66,
     (i===count?circle(0,-29,24,'#ffb4d43a'):'')+circle(0,-29,17,i>count?'#594460':'#f9d79c')+label(0,-24,notes[tune[i]],i>count?'#ffc9ca':'#513148',14)+
     label(0,7,lyrics[i])+circle(0,38,16,i<count?'#f8aec8':'#3e2b50')+label(0,43,i<count?notes[a[i+1]]:'·',i<count?'#572541':'#efc4cc',15)))));
   if(!a.length)return show(art,'“I’ll take the top line. Sing the answer any way you like.”',options('Slow ballad','Disco pop'));
   if(count<4)return show(art,n+' sings “'+lyrics[count]+'” on '+notes[tune[count]]+'. Pick your harmony for the lower row.',
    notes.map((v,i)=>button(i,v,'d37note')).join('')+button('cue','Hear cue','d37back'));
   const unison=a.slice(1).every((v,i)=>v===tune[i]);
   end(art,lyrics.join(' '),'You sang '+(pop?'disco pop':'a ballad')+' with '+n+' and answered with '+a.slice(1).map(i=>notes[i]).join(' · ')+'.','chemistry',unison?'You matched every note. Do we share a brain now?':'That’s your harmony. Do it again so I can learn it.',button('play','Hear duet'));
   if(typeof soundMix!=='undefined')play(phrase())
  }
  function photo(){
   const moods=['Blush','Blue hour','Silver'],ink=['#f7ad8a','#809bfc','#32293a'];
   const caption=['Just us','One more take'][a[2]],flip=a[1]===1;
   const proof=(i,f)=>'<div class="d37print d37tone'+i+'">'+pair(look,actor,'',f)+'<b>'+moods[i]+'</b></div>';
   const booth='<div class="d37proofs">'+proof(a[0]??0,false)+(a.length>1?proof((a[0]+1)%3,flip):'')+'</div>';
   if(!a.length)return show(booth,'Two frames, one little curtain. Pick the light for your first shot.',options(...moods));
   if(a.length===1)return show(booth,'“My eyes were closed. Tell me we get one more.”',options('Keep your places','Trade sides'));
   if(a.length===2)return show(booth,'The strip comes out warm. Sign it together.',options('Just us','One more take'));
   const place='<div class="d37photoSave" aria-live="polite">Printing your photo strip…</div>';
   end(booth+place,caption,'You took two portraits with '+n+' in '+moods[a[0]].toLowerCase()+' light, '+(flip?'switched sides':'stayed side by side')+' and signed them “'+caption+'”.','attraction',flip?'I only asked to switch so I could get past you twice.':'Okay, I admit it. I was looking at you instead of the lens.');
   const turn=epoch,host=scene.querySelector('.d37photoSave');
   // The two portraits are from this save. Compose the strip locally so it works
   // offline and never asks for camera, photo-library or network permission.
   const portraits=[...scene.querySelectorAll('img')];
   Promise.all(portraits.map(im=>im.decode())).then(()=>{
    if(closed||epoch!==turn)return;
    const canvas=document.createElement('canvas');canvas.width=900;canvas.height=1540;
    const c=canvas.getContext('2d');
    c.fillStyle='#ffeedb';c.fillRect(0,0,900,1540);
    for(let i=0;i<2;i++){
     const y=43+i*646,tone=(a[0]+i)%3;
     for(let j=0;j<2;j++){
      const im=portraits[i*2+j],w=im.naturalWidth,h=im.naturalHeight,ratio=Math.min(w/406,h/616);
      const iw=406*ratio,ih=616*ratio;
      c.drawImage(im,(w-iw)/2,(h-ih)*.12,iw,ih,44+j*406,y,406,616)
     }
     if(tone===2){
      c.globalCompositeOperation='saturation';c.fillStyle='#808080';c.fillRect(44,y,812,616);c.globalCompositeOperation='source-over'
     }
     c.fillStyle=ink[tone]+'33';c.fillRect(44,y,812,616);
     c.fillStyle='#fff4e9';c.font='bold 22px sans-serif';c.fillText('0'+(i+1)+'   /   '+moods[tone].toUpperCase(),66,y+587)
    }
    c.fillStyle='#723a44';c.textAlign='center';c.font='italic 79px Georgia, serif';c.fillText(caption,450,1418);
    c.font='bold 23px sans-serif';c.fillText('BETWEEN TAKES     •     YOU  &  '+n.toUpperCase(),450,1490);
    const link=document.createElement('a');link.download='Between-Takes-'+n+'-strip.jpg';link.href=canvas.toDataURL('image/jpeg',.93);
    link.textContent='Save photo strip · JPG';host.replaceChildren(link)
   }).catch(()=>{if(!closed&&epoch===turn)host.textContent='Photo unavailable. You can still keep the memory.'})
  }
  function style(){
   const outfit=(i)=>clothes['abc'[i]][look[0]==='m'?1:0];
   const outfitId=(i)=>look.slice(0,2)+'abc'[i];
   const badge=a.length>1?'<b class="d37badge" style="color:'+(metal[a[2]]||'#ffe4b2')+'">'+pins[a[1]]+'</b>':'';
   const previewLook='<div class="d37outfit">'+pair(outfitId(a[0]??0),actor,badge)+'</div>';
   if(!a.length)return show('','First, pick the look you want to wear today.','<div class="d37style">'+[0,1,2].map(i=>button(i,img(outfitId(i))+outfit(i))).join('')+'</div>');
   if(a.length===1)return show(previewLook,'“Matching outfits might be a lot. What about little pins?” Choose a shape.',options(...pins.map((v,i)=>v+' '+pinNames[i])));
   if(a.length===2)return show(previewLook,'Pick the enamel for both pins.',options(...['Rose','Gold','Jade'].map((v,i)=>leg(i)+v)));
   const color=['rose','gold','jade'][a[2]],pin=pinNames[a[1]];
   end(previewLook,'Matching '+pin+' pins','You wore the '+outfit(a[0]).toLowerCase()+' and made matching '+color+' '+pin+' pins for you and '+n+'.','attraction','Perfect. Now I can find you from the other side of a crowded room.')
  }
  function drive(){
   const coast=a[0]===1,detour=a[2]===1,last=a.length>=4;
   const road=coast?'Gwangalli':'the Han River',destination=coast?'gb36_busan':'gb36_han';
   const loc=last?destination:a.length>2?(detour?'gb36_shop':destination):a.length?(coast?'pier':'gb36_tower'):'gb36_han';
   const route=detour?'M26 114Q93 100 91 61T174 51Q214 116 240 88T291 34':'M26 114Q93 100 91 61T174 51Q215 90 291 34';
   const pins=[[26,114],[91,61],[174,51],detour?[240,88]:[229,60],[291,34]];
   const stage=frame(img(loc)+svg(line(route,'#2d173cba',7)+line(route,'#f9cd94',3)+
    pins.map(([x,y],i)=>circle(x,y,i===a.length?12:5,i<=a.length?'#ffb9cf':'#f9dfcf')+(i===a.length?circle(x,y,5,'#913459'):'')).join(''))+
    (a.length===3?anchor(0,80,30,'Arrive'):''),'d37road');
   if(!a.length)return show(stage,'“You navigate. I’ll drive.” Pick a route for tonight.',options('Seoul riverside','Busan coast'));
   if(a.length===1)return show(stage,'A cassette falls out of the glove box. Two labels, both in '+n+'’s handwriting.',options('Side A · Jazz','Side B · First demo'));
   if(a.length===2)return show(stage,a[1]?'A much younger voice cracks on the high note. “You heard nothing.”':'At a red light, '+n+' drums a perfect little solo. A shop is still open.',options('Follow the water','Detour for cocoa'));
   if(a.length===3)return show(stage,detour?'Two warm cups. One last stop on the map.':'The lights stretch all the way to '+road+'. Tap Arrive to park.','');
   if(a.length===4)return show(stage,'Parked by the water, '+n+' turns off the engine. “Five more minutes?”',options('Count the lights','Plan the next trip'));
   end(stage,'Five more minutes','You rode to '+road+' with '+n+', played '+(a[1]?'an old demo':'jazz')+(detour?', stopped for cocoa':'')+' and '+(a[4]?'planned another trip.':'counted the lights.'),a[4]?'commitment':'intimacy',a[4]?'I was hoping you’d say that. I’ve made a second tape.':'I lost count at six. You got in the way.')
  }
  const draw={shop,cook,home,film,morning,care,sing,photo,style,drive}[key];
  root.addEventListener('input',e=>{
   if(key!=='cook'||result||!e.target.matches('input[type=range]'))return;
   heat=Number(e.target.value);
   scene.querySelector('ellipse:last-of-type').setAttribute('fill','hsl('+(42-heat*.31)+',80%,51%)')
  },{signal:listen.signal});
  root.addEventListener('click',e=>{
   const b=e.target.closest('button[data-d37]');
   if(closed||!b||b.disabled||!root.contains(b))return;
   const k=b.dataset.d37;
   if(k==='finish'&&result){cleanup();done(result);return}
   if(k==='play'||k==='cue'){
    const tune=a[0]?[1,2,4,3]:[0,1,2,0];
    play(k==='cue'?[[tune[a.length-1],0]]:a.slice(1).flatMap((v,i)=>[[tune[i],i*.52],[v,i*.52+.15]]));return
   }
   if(k==='reset'){silence();a=[];result=null;heat=40}
   else if(result)return;
   else if(k==='back'){silence();a.pop()}
   else a.push(Number(k));
   draw();
   if(key==='sing'&&a.length&&!result){
    const t=a[0]?[1,2,4,3]:[0,1,2,0];
    play(a.length===1?[[t[0],0]]:[[a.at(-1),0],[t[a.length-1],.43]])
   }
   if(!e.detail)root.querySelector('button:enabled,input:enabled')?.focus()
  },{signal:listen.signal});
  draw();return cleanup
 }
 return {keys,names,start}
})();

// Couple Life derives the relationship from each person's saved days. Rewinding
// or restoring a story slot also rewinds promises, milestones and invitations.
const bonds37=(()=>{
 const traits=['attraction','trust','intimacy','chemistry','compatibility','commitment'];
 const intros={spark:[1,1,0,0,0,0],date:[5,5,4,5,3,3],friend:[0,2,1,0,1,0]};
 const personalities={
  jiho:['chemistry','sing','selfie',3,'Lucky'],mira:['intimacy','film','deleted',4,'Moonbeam'],
  doy:['trust','drive','rain',5,'Blue'],haeun:['commitment','style','plans',5,'Button'],
  niran:['compatibility','cook','food',3,'Sweet Lime'],mali:['attraction','photo','call',4,'Songbird']
 };
 const outreach=['selfie','call','food','rain','flowers','plans','deleted','night'];
 const breaks=['wait','apart','space'];
 const endings=['hand','quiet','kiss','cheek','hug','special','confess','space','unsure','repair','wait','apart','listen','tease','friend'];
 const moves=['closer','hand','why','quiet','hug','cheek','special','confess','tease','space','listen','friend','name','pause','leave'];
 const replies=['home','tomorrow','name','plain','future','later','sleep','none'];
 const fields=['actor','look','seq','ep','seed','pulse','reply','act','title','detail','tag','move','end','last'];
 const checkString=s=>typeof s==='string'&&s.length>0&&s.length<=400&&!s.includes('|');
 function valid(x,story=false){
  if(!x||typeof x!=='object'||Array.isArray(x)||!Object.keys(x).every(k=>fields.includes(k)))return false;
  return playIds.includes(x.actor)&&typeof x.look==='string'&&/^[fm][123]b$/.test(x.look)&&Number.isSafeInteger(x.seq)&&x.seq>0&&
   (story?Number.isInteger(x.ep)&&x.ep>0&&x.ep<=16:x.ep===0)&&Object.hasOwn(intros,x.seed)&&
   [...outreach,'anniversary','apology','return','invite'].includes(x.pulse)&&['yes','slow','call','plans','again','friends'].includes(x.reply)&&
   daily37.keys.includes(x.act)&&checkString(x.title)&&checkString(x.detail)&&traits.includes(x.tag)&&moves.includes(x.move)&&endings.includes(x.end)&&replies.includes(x.last)&&
   (breaks.includes(x.end)===(x.last==='none'))&&
   (x.seed!=='friend'||['friend','quiet','listen','space','repair','wait','apart'].includes(x.end))
 }
 function parse(raw){
  if(typeof raw!=='string'||raw.length>1800)return;
  try{const x=JSON.parse(raw);if(valid(x,true))return x}catch{}
 }
 const kiss=(actor,look)=>'hy37_'+(actor==='mali'?'':'kiss')+actor+look.slice(0,2);
 const flag=(k,v)=>{const x=parse(v);return !!x&&k==='hy37_'+x.ep};
 const days=s=>s?Object.keys(s.f).filter(k=>k.startsWith('hy37_')).map(k=>parse(s.f[k])).filter(Boolean).sort((a,b)=>a.ep-b.ep):(db.days37||[]).filter(x=>valid(x));
 const past=(actor,s)=>days(s).filter(d=>d.actor===actor);
 const closed=x=>!!x&&breaks.includes(x.end);
 const stages={first:'Just met',spark:'Attraction',near:'Almost lovers',date:'Dating',love:'In love',commit:'Committed',space:'Taking time',wait:'It’s complicated',apart:'Heartbreak',friend:'Friends',close:'Close friends'};
 function bond(actor,history,seed){
  const v=Object.fromEntries(traits.map((k,i)=>[k,intros[history[0]?.seed||seed][i]]));
  let dating=(history[0]?.seed||seed)==='date',pet='',asked=false,settled=false,heart=false,friend=seed==='friend',count=0;
  const [favorite,,,minimum,nickname]=personalities[actor];
  const gain=(k,n=1)=>{v[k]=Math.max(0,Math.min(40,v[k]+n))};
  for(const x of history){
   count++;
   if(x.reply==='friends'||x.seed==='friend'){friend=true;dating=false;pet='';heart=false;settled=false}
   if(x.reply==='again'||x.reply==='friends'){gain('trust',2);gain('commitment')}
   if(x.reply==='slow'||x.reply==='call')gain('intimacy');
   if(x.reply==='plans')gain('compatibility');
   if(x.reply==='yes')gain('chemistry');
   gain(x.tag,2);gain('trust');gain('compatibility');
   if(x.tag===favorite)gain('intimacy');
   if(!friend&&!closed(x))gain('attraction');
   switch(x.end){
    case 'cheek':case 'hand':case 'hug':gain('chemistry');gain('intimacy');break;
    case 'kiss':case 'special':gain('chemistry',2);gain('intimacy');gain('attraction');break;
    case 'quiet':case 'unsure':case 'listen':case 'friend':gain('trust');gain('intimacy',2);break;
    case 'tease':gain('chemistry',2);gain('attraction');break;
    case 'confess':if(dating)heart=true;dating=true;gain('commitment',2);gain('intimacy',2);break;
    case 'repair':gain('trust',3);gain('commitment',2);gain('intimacy');break;
    case 'wait':gain('trust',-2);break;
    case 'apart':dating=false;settled=heart=false;pet='';gain('trust',-3);gain('commitment',-4);break;
   }
   if(x.last==='name'||x.last==='plain'){asked=true;if(x.last==='name'){pet=nickname;gain('intimacy')}}
   if(x.last==='future'){settled=true;gain('commitment',3)}
   if(x.last==='tomorrow')gain('commitment');
   if(x.last==='home')gain('trust');
  }
  const last=history.at(-1),room=closed(last);
  if(friend){dating=heart=settled=false;pet=''}
  const chemistry=v.chemistry+v.attraction,seen=v.trust+v.intimacy;
  const love=dating&&(heart||seen>=16&&v.compatibility>=5&&chemistry>=10);
  const state=room?last.end:friend?(seen>11?'close':'friend'):love&&settled?'commit':love?'love':dating?'date':chemistry>=5&&seen>=4?'near':count?'spark':'first';
  return {state,stage:stages[state],v,last,count,room,friend,dating,love,pet,asked,settled,ready:!room&&!friend&&v.trust+v.intimacy>=minimum&&v.attraction+v.chemistry>=3}
 }
 function next(actor,h,b){
  const [,favorite,first]=personalities[actor],i=h.length;
  const offset=outreach.indexOf(first);
  const remaining=daily37.keys.filter(k=>!h.some(x=>x.act===k));
  let act=i===0?favorite:remaining.length?remaining[(i*3+offset)%remaining.length]:daily37.keys[(i+offset)%10];
  if(act===h.at(-1)?.act)act=daily37.keys[(daily37.keys.indexOf(act)+1)%10];
  // A partner who has learnt your preferences will propose a matching outing.
  if(i>=2&&remaining.length){
   const ranked=Object.keys(b.v).sort((a,c)=>b.v[c]-b.v[a]);
   const pairings={compatibility:['home','cook'],chemistry:['sing','drive'],intimacy:['film','morning'],trust:['care','shop'],attraction:['photo','style'],commitment:['home','shop']};
   const choice=ranked.flatMap(k=>pairings[k]).find(k=>remaining.includes(k));
   if(choice)act=choice
  }
  const pulse=b.room?'return':b.last?.last==='tomorrow'?'invite':i&&i%7===0&&b.dating?'anniversary':b.last?.end==='repair'?'apology':outreach[(i+offset)%8];
  return {act,pulse}
 }
 function eligibleDay(s){
  return !!(s?.who&&!s.ending&&usAllowed(s)&&usBond(s)!=='apart'&&!conflictOpen(s))
 }
 function annotate(s,d){
  if(!s.who||s.ending||d.thread||d.picker||conflictOpen(s))return;
  const last=past(s.who,s).at(-1);
  if(!last||last.ep+1!==d.ep||s.node!==chapterStarts[d.ep-1])return;
  const n=cast[s.who].first;
  const line=closed(last)?n+' gives you the space you asked for.':last.last==='tomorrow'?'A promise from last night is still on your mind. You said you would pick up when '+n+' called.':last.last==='name'?n+' tries out that new nickname again. This time you answer straight away.':last.end==='repair'?'This time '+n+' stops to hear your answer.':last.detail;
  d.body=line+'|'+d.body
 }
 return {kiss,past,days,valid,flag,bond,next,eligibleDay,closed,annotate,personalities}
})();

// Are You Home Yet? Each day is a draft until the player keeps it.
// Story days belong to a specific episode. Independent arcs stay on the profile.
const hy37=(()=>{
 const model=bonds37;
 const sig={
  jiho:['Under the same umbrella','Share the umbrella and move closer.','Rain makes little constellations on the clear plastic. “There’s room, if you want to get closer.”','Jiho steps out of the streetlight so he can see your face. The cuff of his jacket gets soaked. Only later do you realize he held the umbrella over you the whole way.'],
  mira:['A kiss between chapters','Ask for a kiss on the forehead.','The bookshop is closing. “Here?” Mira taps her forehead, waiting for you to nod.','Mira’s lips brush your forehead. Her earrings are cool against your cheek. Behind you, the bookseller quietly turns the sign to CLOSED.'],
  doy:['One more stop','Offer your shoulder to rest on.','Doyun nods off halfway through a sentence. “Could I borrow your shoulder for a while?”','You feel the weight of his head settle against you. The kettle clicks off. Neither of you gets up. You can make tea later.'],
  haeun:['Meet me on the platform','Ask for a reunion hug.','At the station, white flakes gather in her hair. “I’ve spent the whole journey thinking about hugging you. May I?”','The train leaves behind you. Haeun holds on until the last carriage has gone. A tiny wet patch on your coat could be snow. You never ask.'],
  niran:['Breakfast for two','Invite a hug from behind.','The sun falls in stripes across the kitchen. “Can I put my arms around you while we wait?”','Niran folds his arms around you. You feel a laugh against your shoulder. The toast pops up and you both jump.'],
  mali:['A song without words','Ask for a kiss by the river.','The last ferry slides away. Mali puts down her headphones. “I was hoping you’d ask.”','For a moment, the sound of the river disappears. Then your noses bump. Mali starts to laugh, and so do you.']
 };
 const pics={selfie:'A good morning selfie',food:'Something for you',call:'Incoming call',deleted:'A message was deleted',rain:'A rainy afternoon',flowers:'On the way to you',night:'A late message',plans:'A change of plans',anniversary:'On this day',apology:'After the argument',return:'The first move',invite:'You promised to call'};
 const titles={hand:'Fingers intertwined',quiet:'A comfortable silence',kiss:'A first breath',cheek:'A kiss on the cheek',hug:'Hold me a little longer',confess:'Saying it out loud',space:'Room to breathe',unsure:'At our own pace',repair:'Starting again',wait:'A little time',apart:'A goodbye',listen:'The whole story',tease:'Caught smiling',friend:'On your side'};
 const replyText={home:'“I’m home. Tell me when you get in, too.”',tomorrow:'“Call me tomorrow? I’ll pick up.”',name:'“I like it. Say it again.”',plain:'“I’d rather you used my name.”',future:'“Yes. Let’s make plans together.”',later:'“Give me a little more time.”',sleep:'“Goodnight. Sleep well.”'};
 const choices={spark:'Just met',date:'Dating',friend:'Friends'};
 const quote=t=>'“'+t+'”';
 const name=id=>cast[id].first;
 const cover=k=>'hy37_'+k;
 const face=a=>cover('self'+a);
 const couple=x=>cover(x.actor+x.look.slice(0,2));
 const btn=(k,h,c='',attrs='')=>B('hy:'+k,h,c,attrs);
 const back=(a,l)=>btn(a,icon('back',15)+esc(l),'hyBack');
 const label=(s)=>'<div class="hyKicker">'+star()+' '+esc(s)+'</div>';
 const dayName=(b,s)=>s?'Episode '+pad(scene(s).ep):'Day '+pad(b.count+1);
 const albumArt=x=>x.end==='special'?couple(x):x.end==='kiss'?model.kiss(x.actor,x.look):x.end==='hug'?'gb36_hug'+[x.look[0],cast[x.actor].gender].sort().join(''):x.end==='hand'?cover('hands'):cover(x.act);
 const titleOf=x=>x.end==='special'?sig[x.actor][0]:titles[x.end];
 const par=t=>'<p>'+esc(t)+'</p>';
 const cta=(a,t,c='')=>btn(a,esc(t)+icon('go',16),'hyOption '+c);
 const row=(k,options,active)=>'<div class="hyRow">'+Object.entries(options).map(([v,l])=>btn(k+':'+v,esc(l),'','aria-pressed="'+(v===active)+'"')).join('')+'</div>';
 let q=null,snap=null,hist=[],b=null,pick=null,cleanup=null,step='',available=[],voiced='',sessionDay=0;
 function stop(){
  cleanup?.();cleanup=null;score36.stop();q=snap=b=pick=null;hist=[];step=voiced='';available=[]
 }
 function launch(){
  const x=db.days37?.at(-1),who=x&&playIds.includes(x.actor)?x.actor:'jiho';
  const live=x&&model.closed(x)?'Whenever you’re ready':x?.last==='tomorrow'?'A call from '+name(who):x?'Another day with '+name(who):'Couple Life · 10 activities';
  return btn('menu',img(face(who))+'<span><b>Are You Home Yet?</b><small>'+esc(live)+'</small></span><i>3.7</i>'+icon('go',17),'hyLaunch')
 }
 function storyLink(s,phone=false){
  if(view!=='game'||!model.eligibleDay(s))return '';
  const x=model.past(s.who,s).at(-1),done=s.f['hy37_'+scene(s).ep];
  const t=done?'Today’s memory':model.closed(x)?'When you’re ready':'A day together';
  return btn('story',img(face(s.who))+'<span><b>'+esc(name(s.who))+'</b><small>'+t+' · Couple Life</small></span>'+icon('go',15),'hyLink'+(phone?' hyPhoneLink':''))
 }
 function shelf(){
  const count=model.days().length+(run?.s?model.days(run.s).length:0);
  return count?btn('all',icon('book',17)+' Couple Life · '+count+icon('go',15),'hyLink hyShelf'):''
 }
 function open(title,html,cl=''){
  panelUI('homeyet',title,html,'hyPanel '+cl);
 }
 function menu(){
  stop();step='menu';
  const cards=playIds.map(id=>{
   const h=model.past(id),p=model.bond(id,h,h.at(-1)?.seed||'spark');
   return btn('cast:'+id,img(face(id))+'<span><b>'+esc(name(id))+'</b><small>'+esc(h.length?p.stage+' · Day '+(h.length+1):cast[id].job)+'</small></span>','hyActor')
  }).join('');
  open('Are You Home Yet?',label('Couple Life')+'<h3>Who’s on your mind?</h3><div class="hyCast">'+cards+'</div>'+shelf()+'<p class="hyNote">Choose a person to share a day with. Each relationship has its own history in this profile. Your main story stays as you left it.</p>','hyHub')
 }
 function enter(a,s=null){
  stop();
  if(!playIds.includes(a))return;
  snap=s;
  sessionDay=s?scene(s).ep:0;
  hist=model.past(a,s);
  const old=hist.at(-1),reel=!s?db.reels?.findLast(x=>x.actor===a):null;
  const seed=s?(ftStory.tone(s)==='friend'||usBond(s)==='friend'?'friend':old?.seed||(ftStory.tone(s)==='near'?'date':'spark')):old?.seed||'spark';
  const style=s?wardrobe(s.p):old?.look||reel?.look||(run?.s?wardrobe(run.s.p):db.days37?.at(-1)?.look||'f1b');
  q={actor:a,seed,ep:sessionDay,look:style.slice(0,2)+'b',reply:'yes'};
  setup()
 }
 function setup(){
  step='setup';score36.stop();b=model.bond(q.actor,hist,q.seed);
  pick=model.next(q.actor,hist,b);q.pulse=pick.pulse;q.act=pick.act;
  const n=name(q.actor),prev=b.last;
  const heads=()=>['f1','f2','f3','m1','m2','m3'].map(id=>btn('look:'+id,img(id+'b','Look '+id),'','aria-pressed="'+(q.look===id+'b')+'"')).join('');
  const sel=!snap?'<h4>Your look</h4><div class="hyLooks">'+heads()+'</div>'+(!hist.length?'<h4>How do you know each other?</h4>'+row('seed',choices,q.seed):''):'';
  const status=prev?.last==='name'?quote('Good morning, '+b.pet+'.'):'';
  const note=status||(prev?(b.room?'You asked for space. Only you can start a conversation again.':prev.last==='tomorrow'?'You promised to pick up today.':prev.last==='future'?'Last night you made plans for the future.':prev.detail):'');
  const hero='<div class="hyHero">'+img(prev&&prev.end==='special'?couple(prev):face(q.actor))+'<div><small>'+dayName(b,snap)+' · '+esc(b.stage)+'</small><b>'+esc(n)+'</b></div></div>';
  open(n,hero+(note?'<p class="hyPrev">'+esc(note)+'</p>':'')+sel+
   cta('open',b.room?'Decide whether to reconnect':q.pulse==='call'||q.pulse==='invite'?'Check your calls':'Open the message','hyStrong')+
   (!b.room?cta('plans','Choose from 10 activities'):'')+
   (prev?btn('diary',icon('book',16)+' Our days together · '+hist.length,'hyBack'):'')+
   (snap?'<p class="hyNote">One day per episode. Keeping it will add a memory to this story. You can undo it.</p>':back('menu','Everyone')),'hySetup')
 }
 function plans(){
  step='plans';score36.stop();
  const grid=daily37.keys.map(k=>btn('do:'+k,img(cover(k))+'<span>'+esc(daily37.names[k])+'</span>'+(k===pick.act?'<i>'+star()+' Today’s pick</i>':''),'hyPlan')).join('');
  open('A day with '+name(q.actor),label('Couple Life · '+b.stage)+'<div class="hyPlans">'+grid+'</div>'+back('back','Back to '+name(q.actor)),'hyHub')
 }
 function mood(k,code){
  const pair=[q.look[0],cast[q.actor].gender].sort().join('');
  if(k==='two')return img(q.look,'You','hyLeft')+img(q.actor,name(q.actor),'hyRight');
  if(k==='live')return img(cover(q.act),'','hyBehind')+img(cover('eyes'+q.actor),name(q.actor),'hyEyes')+img(cover('shut'+q.actor),'','hyEyes hyShut');
  if(k==='kiss')return img(model.kiss(q.actor,q.look),'A kiss with '+name(q.actor),'hyStill');
  const id=k==='romance'?couple(q):k==='face'?face(q.actor):k==='close'?'gb36_'+q.actor:k==='room'?cover(q.act):k==='hug'?'gb36_'+k+pair:k;
  return img(id,code||'','hyStill')
 }
 function film(id,phase,art,title,lines,actions,voice='',hint=''){
  step=id;available=actions.map(a=>a[0]);voiced=voice;
  const a=q.actor,n=name(a),say=voice&&btDub[a][voice];
  const sub=say?'<div class="hySub"><div><small>'+esc(n)+(db.korean?' · <span lang="ko">'+esc(say.ko)+'</span>':'')+'</small><b>'+esc(quote(say.en))+'</b></div>'+btn('listen',icon('play',15),'hyReplay','aria-label="Play voice"')+'</div>':'';
  const fx=art==='romance'?{jiho:'rain',haeun:'snow',mira:'petals',mali:'lights'}[a]:art==='gb36_shop'?'rain':'';
  const weather=fx?'<div class="hyWeather '+fx+'" aria-hidden="true">'+Array.from({length:34},(_,i)=>'<i style="left:'+(i*29%101)+'%;animation-delay:-'+((i*3)%17/4)+'s"></i>').join('')+'</div>':'';
  const picture='<div class="hyFrame hyArt-'+art+'">'+mood(art,title)+weather+'<div class="hyTop">'+navMusic()+(say?btn('ko',db.korean?'한국어 · On':'Voice off','hyKo'):'')+'</div><div class="hyTime">'+esc(dayName(b,snap)+'  /  '+b.stage)+'</div></div>';
  const content='<div class="hyText">'+label(title)+'<div class="hyLines">'+lines.filter(Boolean).map(par).join('')+'</div>'+sub+(hint?'<p class="hyNote">'+esc(hint)+'</p>':'')+'<div class="hyAnswers">'+actions.map(([k,t],i)=>cta(k,t,!i&&actions.length<=2?'hyStrong':'')).join('')+'</div></div>';
  open(n,picture+content,'hyCinema hyBeat-'+id);
  score36.cue({actor:a,phase,voice:say?.id||'',place:fx==='rain'?'rain':q.act==='drive'?'bkk':q.act==='shop'?'tower':'snow'})
 }
 function incoming(){
  const a=lines37[q.actor],n=name(q.actor),p=q.pulse;
  if(b.room){
   const alone=b.last.end==='apart';
   return film('reach','space','room','A quiet phone',[alone?'The last thing you said was goodbye. The chat is still here, just as you left it.':'There are no new messages. '+n+' has kept the promise to give you time.'],[['reply:again',alone?'“Could we try again, slowly?”':'“I’m ready to talk.”'],['reply:friends','“Can we meet as friends?”'],['leave','Leave the phone alone.']])
  }
  const image={food:cover('cook'),rain:'gb36_shop',flowers:cover('flowers'),night:'gb36_han',anniversary:'gb36_lantern',apology:cover('morning'),deleted:'gb36_tower'}[p]||'face';
  const call=p==='call'||p==='invite';
  const msg=p==='invite'?'I remembered you said I could call. Is this a good time?':a.outreach[p];
  const reel=!snap&&!hist.length?db.reels?.findLast(x=>x.actor===q.actor):null;
  const intro=reel?.pref&&!model.closed(reel)&&b.friend===(reel.tone==='friend')?'A familiar name. The last time you met, it was at '+stops36[reel.place].name+'.':'';
  const custom=b.pet?'“Hey, '+b.pet+'.”':'';
  const lead={flowers:'“I love that you thought of me.”',food:'“Save some for me.”',selfie:'Send a photo back.',rain:'“Wait for me under the awning.”',deleted:'“Now I’m curious.”',night:'“Still awake?”',apology:'“Thanks for saying that.”',anniversary:'“I remember, too.”'}[p]||'“I’d like that.”';
  film('message','late',image,pics[p],[intro,custom,quote(msg)],[[call?'reply:call':'reply:yes',call?'Answer the call.':lead],['reply:slow',call?'“Can we text instead?”':'“I’d like to take it slow today.”'],['plans','Suggest a different plan.'],['leave','Maybe another day.']])
 }
 function invite(){
  const a=lines37[q.actor];
  const line=q.reply==='again'?a.miss:q.reply==='friends'?'As friends. We can start there.':q.reply==='slow'?a.slow:q.reply==='plans'?'I’m in. I was just about to ask you.':a.yes;
  const selfie=q.reply==='yes'&&q.pulse==='selfie';
  film('invite',q.reply==='call'?'meet':'moment',selfie?'two':'room',daily37.names[q.act],[selfie?'The two pictures sit side by side in the chat.':q.reply==='call'?'The call connects. Neither of you hangs up.':'',quote(line),quote(a.invites[q.act])],[['play','Meet '+name(q.actor)],['plans','Pick another activity.'],['leave','Take a rain check.']],q.reply==='call'&&!b.friend?'date':'')
 }
 function activity(){
  const actor=q.actor,tag=q.act;
  step='activity';available=[];const owner=q;
  const intro=b.count?b.last?.last==='future'?quote(lines37[actor].promise):b.last?.detail:lines37[actor].intro;
  score36.cue({actor,phase:'game',place:'snow'});
  open(daily37.names[tag],'<div class="hyGuest">'+img(face(actor))+'<span><b>'+esc(name(actor))+' · '+esc(dayName(b,snap))+'</b><small>'+esc(intro)+'</small></span>'+navMusic()+'</div><div class="hyGame"></div>','hyActivity');
  cleanup=daily37.start(panel.querySelector('.hyGame'),tag,actor,r=>{
   if(owner!==q||step!=='activity'||mode!=='homeyet')return;
   cleanup?.();cleanup=null;
   q.title=r.title;q.detail=r.detail;q.tag=r.tag;
   if(!b.friend&&!b.room&&(b.count===2||b.count>3&&b.count%9===1))return friction();
   together()
  },q.look)
 }
 function friction(){
  const a=lines37[q.actor];
  film('friction','tension','two','Something feels off',[a.flaw],[['explain','“Can you tell me what just happened?”'],['pause','“I need a little time.”'],['part','Talk about ending things.']])
 }
 function explain(){
  film('explain','tension','close','An honest answer',[quote(lines37[q.actor].explain)],[['repair','“Let’s work it out. Will you hear me out?”'],['pause','“I’m still hurt. Give me some time.”'],['part','Talk about ending things.']])
 }
 function separate(){
  film('separate','space','room','One last question',['You can take time apart or say goodbye. If you say goodbye, '+name(q.actor)+' will leave the next move to you.'],[['apart','“This is where we say goodbye.”'],['pause','“Let’s take some time.”'],['explain','“I want to hear you out.”']])
 }
 function together(){
  const a=lines37[q.actor],friend=b.friend,p=b.love?'I want to keep this part of the day. Just the two of us, here.':b.dating?a.close:b.count?'You know, I kept thinking of what I’d say the next time we were together.':'Can I tell you what I was thinking just now?';
  const limits=snap?btRomanceOptions(snap,q.actor):{kiss:true,hold:true,hug:true};
  let acts=[];
  if(friend)acts=[['ask:friend','“You’re a good friend.”'],['ask:listen','“Tell me the whole story.”']];
  else{
   if(limits.hold)acts.push(['ask:hand','Reach out and offer your hand.']);
   if(limits.kiss)acts.push(['ask:closer','Lean closer. Wait for an answer.']);
   acts.push(['ask:why','“What are you thinking?”'],['ask:tease','Tease '+name(q.actor)+' a little.']);
   if(limits.hug)acts.push(['ask:hug','“Could I have a hug?”']);
   if(limits.kiss)acts.push(['ask:cheek','Ask for a kiss on the cheek.']);
   if((['mira','mali'].includes(q.actor)?limits.kiss:limits.hug)&&q.reply!=='slow')acts.unshift(['ask:special',sig[q.actor][1]]);
   acts.push(['ask:confess',b.dating?'“I love you.”':'“I want us to date.”'])
  }
  acts.push(['ask:quiet','Stay in the silence.'],['ask:space','“I’d like to head home alone.”']);
  film('tender',friend?'moment':'close',friend?'two':'close',friend?'Just us':'A moment between you',[quote(friend?a.friend:p)],acts,friend?'':'gaze')
 }
 function ask(move){
  q.move=move;
  const a=lines37[q.actor],n=name(q.actor),spec=sig[q.actor],touch=['closer','cheek','hug','special'].includes(move);
  if(move==='why'){
   const answers=[['ask:listen','Let '+n+' finish.'],['ask:quiet','Smile without saying a word.']];
   if(!b.dating)answers.unshift(['ask:confess','“I’d like to date you.”']);
   return film('heard','pov','face','What went unsaid',[quote(b.love?a.devoted:b.dating?a.close:a.early)],answers)
  }
  if(move==='confess'&&!b.ready)return reaction('unsure');
  if(touch){
   const bold=['closer','cheek'].includes(move)||move==='special'&&['mira','mali'].includes(q.actor);
   if(bold&&(!b.ready||q.reply==='slow'))return reaction('unsure');
   const consent=move==='special'?spec[2]:move==='closer'?n+' follows your gaze and stops just short of touching you.':move==='cheek'?'“On the cheek? I’d like that.” '+n+' offers one cheek and waits.':'“Yes, please.” '+n+' opens both arms, leaving the space between you yours to cross.';
   return film('consent','close','live',move==='special'?spec[0]:'A little closer',[consent],[['yes',move==='closer'?'“Yes.” Meet halfway.':move==='cheek'?'Kiss '+n+' on the cheek.':move==='hug'?'Step into the hug.':'“Yes.” Move closer.'],['no','“Not yet.” Stay side by side.'],['away','“I need a little space.”']],move==='closer'?'water':'')
  }
  reaction(move)
 }
 function closing(x){
  const n=name(x.actor),a=lines37[x.actor];
  switch(x.end){
   case 'special':return sig[x.actor][3];
   case 'cheek':return 'You kiss '+n+' on the cheek and pull back just in time to catch a startled smile.';
   case 'listen':return n+' gets all the way to the end of the story. “I didn’t realize how long I’d been waiting to tell someone that.”';
   case 'friend':return n+' grins. “Right back at you. Now you’re stuck with me.”';
   case 'confess':return quote(b?.dating?a.devoted:a.confess);
   case 'tease':return quote(a.tease);
   case 'unsure':return quote(a.unsure);
   case 'space':return quote(a.space);
   case 'repair':return quote(a.repair);
   case 'wait':return quote(a.pause);
   case 'apart':return '“Goodbye, then.” '+n+' lets the word settle before walking away. You take a different road home.';
   case 'quiet':return a.soft;
   default:return a[x.end]||x.detail
  }
 }
 function reaction(end){
  q.end=end;
  const room=model.closed(q),special=end==='special';
  const art=special?'romance':end==='hand'?cover('hands'):end==='kiss'||end==='hug'?end:room?'room':end==='unsure'?'close':end==='quiet'?'two':'face';
  const cue=end==='kiss'?'kiss':room||end==='unsure'?'space':'';
  const phase=room?'space':end==='repair'?'repair':special?'hug':cue==='kiss'?'kiss':end==='hug'?'hug':'moment';
  film('reaction',phase,art,titleOf(q),[closing(q)],[['after',room?'Take the long way home':'On the way home']],cue)
 }
 function after(){
  const a=lines37[q.actor],n=name(q.actor);
  if(model.closed(q)){
   q.last='none';
   return film('space','space',q.end==='apart'?'gb36_han':'gb36_shop','Time to yourself',['Your phone stays quiet. You can decide when to reach out again.'],[['wrap','End the day']])
  }
  const [thought,message]=hist.length?texts37[q.actor][q.act]:[a.after,a.home];
  const lines=[b.friend&&!hist.length?'A message from '+n+' arrives as you turn the key.':thought,quote(message)];
  const acts=[['last:home',replyText.home],['last:tomorrow',replyText.tomorrow],['last:sleep',replyText.sleep]];
  if(!b.friend&&b.dating&&!b.asked&&b.count>=1&&!['unsure','repair'].includes(q.end)){
   lines.push(quote(a.pet));acts.splice(0,acts.length,['last:name',replyText.name],['last:plain',replyText.plain]);
  }else if(!b.friend&&b.love&&!b.settled&&!['unsure','repair'].includes(q.end)){
   lines.push(quote(a.promise));acts.splice(0,acts.length,['last:future',replyText.future],['last:later',replyText.later])
  }
  film('late','late','face','잘 들어갔어?  ·  Are you home yet?',lines,acts)
 }
 function wrap(){
  const future=model.bond(q.actor,hist.concat(q),q.seed);
  const a=lines37[q.actor],n=name(q.actor);
  const reply={home:'“I’m in. I was waiting to see those two little check marks.”',tomorrow:'“I’ll call. You’ll know it’s me by the long pause at the beginning.”',name:'“Goodnight, '+future.pet+'.”',plain:'“Of course. I love saying your name anyway.”',future:'“It’s in my calendar. In ink.”',later:quote(a.slow),sleep:'“You too.”'}[q.last];
  const res=reply?[reply]:[];
  const state=future.state===b.state?b.stage:b.stage+' → '+future.stage;
  const y=hist.findLast(x=>x.act===q.act);
  if(y&&y.detail!==q.detail)res.push('Last time, it was different. '+y.detail);
  res.push(q.detail);
  film('wrap','credits',albumArt(q),state,res,[['save',snap?'Remember & return':'Keep this day'],['leave','Leave without saving']],'',snap?'This memory will stay with this episode.':'This day will join your scrapbook in '+profileName()+'.')
 }
 function save(){
  if(!q||step!=='wrap'||mode!=='homeyet')return;
  const x={...q,seq:Date.now()};
  if(!model.valid(x,!!snap)){toast('This memory needs another take.');return}
  if(snap){
   if(run?.s!==snap||!model.eligibleDay(snap)||run.trail.length>=490||snap.f['hy37_'+x.ep]){toast('Please return to the current episode.');return}
   const next=copy(snap);
   next.f['hy37_'+x.ep]=JSON.stringify(x);
   if(model.closed(x)){next.f['usChoice_'+x.actor]='stepback';next.f['usAt_'+x.actor]=snap.node}
   run.trail.push({s:snap,label:'Together · '+x.title+' with '+name(x.actor)});
   run.s=next;persist();hide();paint(true);if(storage)toast('Day saved · Journal → Our scrapbook');return
  }
  if(db.days37.length>=600){toast('This profile holds 600 days. Choose another profile to keep more.');return}
  db.days37.push(x);persist();
  const launch=root.querySelector('.hyLaunch');if(launch)launch.outerHTML=hy37.launch();
  const next=model.bond(x.actor,hist.concat(x),x.seed);
  const note=next.room?'No messages will arrive until you reach out.':x.last==='tomorrow'?name(x.actor)+' will call on your next day.':'Your next day starts when you’re ready.';
  step='kept';available=[];
  open('Day '+pad(next.count)+' · '+name(x.actor),'<div class="hyHero">'+img(albumArt(x))+'<div><small>'+esc(next.stage)+'</small><b>'+esc(x.title)+'</b></div></div><p class="hyPrev">'+esc(storage?note:libraryWarning())+'</p>'+cta('next','Another day with '+name(x.actor),'hyStrong')+cta('diary','Our days together')+back('menu','Everyone'),'hySetup')
 }
 let bookRows=[],bookActor='';
 function diary(actor=''){
  stop();step='diary';bookActor=actor;
  bookRows=[...model.days(),...(run?.s?model.days(run.s):[])].filter(x=>!actor||actor===x.actor).sort((a,b)=>b.seq-a.seq);
  open('Our days together','<div class="hyDays">'+bookRows.map((x,i)=>btn('memory:'+i,img(albumArt(x))+'<span><small>'+esc(name(x.actor))+' · '+(x.ep?'Episode '+pad(x.ep):'Couple Life')+'</small><b>'+esc(x.title)+'</b><small>'+esc(titleOf(x))+'</small></span>'+icon('go',16),'hyCard')).join('')+'</div>'+(view==='home'?back('menu','Everyone'):back('book','Scrapbook')),'hySetup')
 }
 function memory(x,origin){
  step='memory';
  const a=lines37[x.actor];
  const before=model.past(x.actor,x.ep?run.s:null).filter(o=>o.seq<x.seq);
  b=model.bond(x.actor,before,x.seed);
  const saved=x.last==='none'?'':par(quote(before.length?texts37[x.actor][x.act][1]:a.home))+(x.last==='name'||x.last==='plain'?par(quote(a.pet)):x.last==='future'||x.last==='later'?par(quote(a.promise)):'')+par(replyText[x.last]);
  const image=img(albumArt(x),titleOf(x),'hyStill');
  open(name(x.actor)+' · '+x.title,'<div class="hyFrame">'+image+'</div><div class="hyText">'+label(titleOf(x))+par(x.detail)+par(closing(x))+saved+
   '<a href="'+src(albumArt(x))+'" download="Between-Takes-'+x.actor+'-'+x.seq+'.jpg" class="hyDownload">'+icon('camera',17)+' Save illustration</a>'+back(origin,'Our days together')+'</div>','hyMemory')
 }
 function action(v,w){
  if(v==='menu'){menu();return}
  if(v==='all'){diary();return}
  if(v==='story'&&view==='game'&&model.eligibleDay(run?.s)){
   if(run.s.f['hy37_'+scene(run.s).ep])return diary(run.s.who);
   enter(run.s.who,run.s);return
  }
  if(mode!=='homeyet')return;
  if(v==='cast'&&step==='menu')return enter(w);
  if(v==='memory'&&step==='diary'&&bookRows[+w])return memory(bookRows[+w],'diaryBack');
  if(v==='diaryBack'&&step==='memory')return diary(bookActor);
  if(v==='book')return scrapbook36.action('open');
  if(!q)return;
  if(v==='diary')return diary(q.actor);
  if(v==='back')return setup();
  if(v==='next'&&step==='kept')return enter(q.actor);
  if(step==='setup'){
   if(!snap&&v==='look'&&/^[fm][123]$/.test(w)){q.look=w+'b';setup();return}
   if(!snap&&!hist.length&&v==='seed'&&Object.hasOwn(choices,w)){q.seed=w;setup();return}
   if(v==='open')return incoming();
   if(v==='plans'&&!b.room){q.reply='plans';return plans()}
   return
  }
  if(v==='do'&&step==='plans'&&daily37.keys.includes(w)){q.act=w;return invite()}
  if(v==='listen'&&voiced){
   db.korean=true;persist();
   if(!playing)soundMix.toggle();
   soundMix.playBeat([{who:q.actor,id:btDub[q.actor][voiced].id}]);
   panel.querySelector('.hyKo').textContent='한국어 · On';return
  }
  if(v==='ko'&&voiced){
   db.korean=!db.korean;persist();
   const k=panel.querySelector('.hyKo');k.textContent=db.korean?'한국어 · On':'Voice off';k.setAttribute('aria-pressed',String(db.korean));
   if(db.korean)soundMix.playBeat([{who:q.actor,id:btDub[q.actor][voiced].id}]);else soundMix.modal();
   return
  }
  if(!available.includes([v,w].filter(Boolean).join(':')))return;
  if(v==='leave'){if(snap)hide();else menu();return}
  if(v==='plans'){if(!['again','friends'].includes(q.reply))q.reply='plans';return plans()}
  if(v==='reply'){
   q.reply=w;if(w==='friends'){q.seed='friend';b=model.bond(q.actor,hist,'friend')}
   invite();return
  }
  if(v==='play')return activity();
  if(v==='explain')return explain();
  if(v==='part')return separate();
  if(v==='apart'||v==='pause'||v==='repair'){
   q.move={apart:'leave',pause:'pause',repair:'name'}[v];
   return reaction({apart:'apart',pause:'wait',repair:'repair'}[v])
  }
  if(v==='ask')return ask(w);
  if(v==='yes')return reaction(q.move==='closer'?'kiss':q.move);
  if(v==='no')return reaction('quiet');
  if(v==='away')return reaction('space');
  if(v==='after')return after();
  if(v==='last'){q.last=w;return wrap()}
  if(v==='wrap')return wrap();
  if(v==='save')return save();
 }
 return {action,launch,storyLink,shelf,stop}
})();

function usSettings(row){
 return row('Korean voices', 'us:ko',db.korean)+row('Cinematic bars','us:bars',db.bars)
}
const unspoken=(()=>{
 let item=null,actor='',look=null,preview=true,returnCinema=false,homeAge='steady';
 const simple=(key,title,cl='',attrs='')=>B('us:'+key,title,cl,attrs);
 const btn=(k,label,symbol)=>simple(k,icon(symbol,18),'usIcon','title="'+label+'" aria-label="'+label+'"');
 const syms={hold:'heart',kiss:'heart',peck:'heart',backhug:'heart',forehead:'heart',gaze:'eye',quiet:'star',stepback:'back',stroll:'arrow',hug:'heart'};
 const voiceKey=(role,k)=>db.korean&&btDub[role]?.[k]&&(raw[btDub[role][k].id]||refs[btDub[role][k].id]);
 const label=(k,id)=>k==='signature'?usSign[id]:usLabels[k];
 const display=s=>s.ending?.person||s.who||'jiho';
 function gallery(){
  const s=run?.s;
  if(!preview&&(!s||!usAllowed(s)))return;
  if(!actor)actor=s?display(s):'jiho';
  if(!look)look={...s?.p};
  if(!look.name)look={name:'Jae',gender:'f',face:1,outfit:'b',job:'photo',pref:'all'};
  const selection=preview?'<div class="usPicker">'+playIds.map(id=>simple('cast:'+id,img(id+'3')+cast[id].first,actor===id?'select':'','aria-pressed="'+(actor===id)+'"')).join('')+'</div>':'';
  const swap=preview?'<div class="usChange">'+simple('look',img(wardrobe(look))+'<span>'+esc(look.name)+'</span>'+icon('hanger',15),'','title="Style your character"')+simple('bond',({steady:'In love',fresh:'New spark',slow:'Taking it slowly',friend:'Friends'})[homeAge]+icon('undo',14))+'</div>':'';
  const dates=Object.entries(btOutings).filter(([id])=>preview||id!=='dawn'||usReunion(s)).map(([id,[place,title]])=>{
   const done=!preview&&s.f['usSpot_'+s.who+'_'+id];
   return simple('go:'+id,img(id)+'<span><small>'+esc(place)+'</small><b>'+esc(title)+'</b></span>'+icon(done?'yes':'play',16),'usCard')
  });
  const caption=preview?'Pick a date and a partner. You can give a gift, and your date might surprise you too. Your story and saves stay as they are.':'With '+cast[s.who].first+' · Finish a scene to keep a memory in your journal. These are imagined dates outside the episode timeline.';
  panelUI('usGallery','Unspoken Feelings','<p class="usIntro">'+caption+'</p>'+(!preview&&usBond(s)!=='apart'?B('gb:story',star()+' Before You Say Goodbye · Full dates '+icon('go',14),'albumLink'):'')+selection+'<div class="usTools">'+swap+simple('ko',icon('music',14)+(db.korean?'Korean voice':'Subtitles only'),'usDub')+'</div><div class="usGrid">'+dates.join('')+'</div>','usAlbum')
 }
 function dress(){
  panelUI('usLook','Style your character','<div class="usEdit">'+img(wardrobe(look))+'<div><div class="mini">Character</div><div class="usChange">'+['f','m'].map(k=>simple('gender:'+k,k==='f'?'Woman':'Man',look.gender===k?'select':'')).join('')+'</div><div class="mini">Hair & face</div><div class="usChange">'+[1,2,3].map(k=>simple('face:'+k,img(look.gender+k+look.outfit,'Look '+k),look.face===k?'select':'')).join('')+'</div><div class="mini">Outfit</div><div class="usChange">'+['a','b','c'].map(k=>simple('outfit:'+k,img(look.gender+look.face+k,'Outfit '+k),look.outfit===k?'select':'')).join('')+'</div></div></div>'+simple('back','Back to dates','primary fill'),'usCloset')
 }
 function setup(kind){
  preview=kind==='gallery';returnCinema=stage31.full;
  look=run?{...run.s.p}:null;actor=run?display(run.s):'jiho';
  if(!preview)actor=run.s.who;
  if(kind==='station'&&usReunion(run.s))begin('dawn');else gallery()
 }
 function begin(place){
  if(!Object.hasOwn(btOutings,place)||!playIds.includes(actor))return;
  const row=btOutings[place],reunion=place==='dawn';
  const s=preview?busanStart(look,{id:actor,wrap:homeAge==='steady'?'vow':homeAge==='friend'?'friend':'later',shot:'cups',wish:'stay',permission:'asked'}):copy(run.s);
  if(!preview&&(!usAllowed(s)||actor!==s.who||reunion&&!usReunion(s)))return;
  const bond=preview?homeAge:usBond(s);
  const a=usOptions(s,preview&&bond==='steady');
  if(preview&&homeAge!=='steady'){
   for(const k of Object.keys(a))a[k]=['gaze','quiet','stepback'].includes(k)||homeAge!=='friend'&&(['closer','hold','stroll'].includes(k)||homeAge==='slow'&&k==='hug')
  }
  const screen={ep:row[2],bg:place,title:row[1],short:true,actor};
  hide();clearTimeout(timer);$('#toast').classList.remove('show');if(stage31.full)stage31.exit();stage31.endMoment();
  soundMix.unlock();soundMix.stopVoice();soundMix.stopEffects();
  view='unspoken';
  item={place,row,s,actor,preview,recall:!preview&&s.f['usLast_'+actor]!==place?usRecall(s):'',name:cast[actor].first,bond,screen,reunion,allowed:a,age:0,entrance:reunion,focus:0,style:reunion?'surprise':'warm',
   phase:'open',choice:-1,previous:'',used:[],apart:['friend','apart'].includes(bond),lastVoice:''};
  root.innerHTML='<section class="btStage usFilm" aria-label="'+esc(row[1])+'" data-bg="'+place+'"><div class="btView" aria-label="Drag to explore the scenery">'+img(place,row[0],'btBack')+'<div class="btMount"></div><div class="btShade"></div></div>'+
   '<div class="btGuide"><div class="btLens"><button class="btMoment" hidden></button><button class="cinLaunch"><span></span></button></div></div><div class="btMoves" hidden></div><div class="btCinema" hidden></div><div class="btWalk" hidden></div>'+
   '<div class="usBand"></div><div class="usHead"></div><div class="usLower" aria-live="polite"></div><div class="usHint" hidden></div></section>';
  document.body.classList.add('onStage');
  stage31.mount(s,screen);
  soundMix.score33(actor,place,reunion);soundMix.sound(reunion?'case':place==='inn'?'thunder':place==='ramen'?'cup':place==='portraits'?'shutter':'chime',.4);
  draw();bindGesture()
 }
 function setPhase(phase,focus=0){
  const q=item;if(!q)return;
  q.phase=phase;q.focus=focus;q.age=0;q.entrance=false;
  q.line=null;
  soundMix.stopVoice();draw()
 }
 function say(key,phase='line'){
  const q=item;if(key==='arrival')q.style='shy';setPhase(phase,1);
  q.line=key;
  if(key!=='space')soundMix.score33(q.actor,q.place);
  if(voiceKey(q.actor,key))soundMix.playBeat([{id:btDub[q.actor][key].id,who:q.actor}]);
  draw()
 }
 function tick(dt,still){
  const q=item;if(!q)return;
  const before=q.age;if(stage31.moment?.paused)return;q.age+=dt;
  if(q.entrance&&!still){
   for(const sec of [.19,.76,1.12,1.46,1.79,2.1])if(q.age>=sec&&before<sec)soundMix.sound('step',.31)
  }
  if(q.phase==='play'&&!still&&q.place==='inn'&&before<1.6&&q.age>=1.6)soundMix.sound('thunder',.17);
 }
 function strip(text){
  return esc(text).replaceAll('{n}',esc(item.name))
 }
 function bars(){
  const q=item,el=$('.usFilm');if(!el)return;
  if(q.phase==='play'&&!q.shown){
   el.querySelector('.usHead').innerHTML=btn('show','Show controls','eye');return
  }
  const pause=q.phase==='play'?btn('pause',stage31.moment?.paused?'Resume':'Pause',stage31.moment?.paused?'play':'pause')+btn('hide','Hide controls','eye'):'';
  el.querySelector('.usHead').innerHTML='<div>'+btn('exit','Leave scene','back')+'<span class="usPlace">'+esc(q.row[0])+'</span></div><div>'+
   pause+(stage31.ready?btn('snap','Save a still','camera'):'')+btn('volume',playing?'Mute':'Enable sound',playing?'music':'mute')+btn('bars','Toggle cinema bars','expand')+'</div>';
  el.classList.toggle('letterboxed',!!db.bars)
 }
 function ribbon(title,words,next,caption='Continue'){
  return '<div class="usEyebrow">'+esc(title)+'</div>'+simple(next,'<span>'+words+'</span>'+icon('go',19),'usDialogue','title="'+esc(caption)+'"')
 }
 function greeting(){
  const q=item;
  if(q.reunion){
   if(q.bond==='friend')return 'After a year of voice notes, your closest friend is finally here. Neither of you can stop grinning.';
   if(q.bond==='apart')return 'It’s the first time you’ve been this close in a year. You leave a little space between you.';
  }
  
  return (q.recall?q.recall+' ':'')+q.row[4]
 }
 const chip=(k,text,primary=false)=>simple(k,text,primary?'usBright':'usChoice');
 function actions(q){
  const allowed=q.allowed;
  const list=q.showMore?['cheek','forehead','peck','backhug','stroll','signature','quiet','stepback']:['gaze','hold','hug','closer','kiss','signature','quiet','stepback'];
  const options=list.filter(k=>allowed[k]);
  const hasMore=allowed.stroll||allowed.cheek;
  const tip=(q.apart||!allowed.hold)?'Hold the scene to meet their eyes. Swipe left for space.':'Hold for eye contact · Swipe right for a hand, left for space'+(allowed.cheek?' or up for a cheek touch.':'.');
  return '<div class="usEyebrow">'+(q.apart?'Give it time':'What do you do?')+'</div><div class="usActions">'+options.map(k=>simple('do:'+k,icon(syms[k]||'spark',14)+label(k,actor),'usChoice')).join('')+'</div>'+
   '<div class="usFoot">'+gifting.dateButton(q)+'<span>'+tip+'</span>'+(hasMore?simple('more',q.showMore?'Back':'More'+icon('go',13)):'')+simple('end','End scene'+icon('arrow',15))+'</div>'
 }
 function draw(){
  const q=item;if(!q)return;
  const {row,place,phase,name}=q,lower=$('.usLower'),film=$('.usFilm');
  bars();film.dataset.phase=phase;
  stage31.refresh();
  let html='';
  if(phase==='open'){
   html='<div class="usOpening"><div class="usEyebrow">'+(q.reunion?'One year later · 06:12':'Between Takes · '+pad(Object.keys(btOutings).indexOf(place)+1))+'</div><h2>'+esc(row[1])+'</h2>'+simple('arrive','<span>'+strip(row[3])+'</span>'+icon('go',20),'usDialogue')+'</div>'
  }else if(phase==='line'||phase==='reply'){
   const v=q.line&&btDub[q.actor]?.[q.line],text=v?'“'+esc(v.en)+'”':strip(q.response);
   const sound=v&&voiceKey(q.actor,q.line)?btn('again','Replay Korean voice','music'):'';
   const ko=sound?'<div class="usHan" lang="ko">'+esc(v.ko)+'</div>':'';
   html='<div class="usSpeech"><div class="usEyebrow">'+(v?esc(name)+(sound?' &nbsp;·&nbsp; 한국어':''):'Between Takes')+sound+'</div>'+
    (phase==='line'?simple('options','<span>'+text+'</span>'+icon('go',18),'usDialogue'):'<p class="usWords">'+text+'</p>')+ko+'</div>';
   if(phase==='reply'){
    html+='<div class="usReplies">'+simple('replay',icon('undo',15)+' Replay')+(q.previous!=='stepback'?chip('gestures','Another gesture'):'')+chip('end',q.reunion?'The phone rings':'End scene',true)+'</div>'
   }
  }else if(phase==='options'){
   const choices=q.reunion?reunionOptions(q):row[5].map(([label],i)=>chip('answer:'+i,esc(label)));
   html='<div class="usQuestion">'+(q.reunion?esc(name)+' waits.':strip(greeting()))+'</div><div class="usReplies">'+choices.join('')+gifting.dateButton(q)+'</div>'
  }else if(phase==='answer'){
   html=ribbon(row[1],strip(q.response),'gestures')+(place==='portraits'&&stage31.ready?'<div>'+simple('print',icon('camera',16)+' See the four prints','usPrint')+'</div>':'');
  }else if(phase==='gestures'){
   html=actions(q)
  }else if(phase==='play'){
   html=q.shown?'<div class="usPlaying">'+simple('skip','Skip'+icon('go',14))+'</div>':''
  }else if(phase==='end'){
   html='<div class="usEyebrow">'+(q.reunion?'Incoming call · Festival office':'Afterwards')+'</div><p class="usWords">'+strip(q.ending)+'</p>'+gifting.dateLater(q)+'<div class="usReplies">'+
    (preview?chip('startAgain','Play again')+chip('list','Other dates',true):chip('keep','Remember & return',true))+(!preview?chip('exit','Leave without saving'):chip('exit','Home'))+'</div>'
  }
  html+=surprises.dateCard(q);
  lower.innerHTML=html;lower.scrollTop=0;
 }
 function reunionOptions(q){
  return [...['hug','cheek','hold'].filter(k=>q.allowed[k]).map(k=>chip('do:'+k,({hug:'Drop the suitcase and hug',cheek:'Touch their cheek',hold:'Take their hand'})[k])),
   chip('answer:0',q.apart?'Pick up the suitcase.':'“You still owe me an explanation.”'),chip('do:stepback','Step back'),chip('do:gaze','Say nothing. Meet their eyes.')]
 }
 function perform(k){
  const q=item;if(!q||!Object.hasOwn(q.allowed,k)||!q.allowed[k])return;
  q.shown=false;q.previous=k;q.used.push(k);
  setPhase('play');soundMix.score33(actor,q.place,['kiss','forehead','stepback','quiet'].includes(k));
  stage31.startMoment(k,false,{who:actor,bond:q.bond,reunion:q.reunion,style:q.style==='guarded'?q.style:undefined});
  bars()
 }
 function after(k){
  const q=item;if(!q||q.phase!=='play')return;
  q.shown=true;
  const kiss=['peck','forehead','kiss'].includes(k);
  q.style=k==='stepback'?'guarded':kiss?'shy':k==='quiet'?'longing':'warm';
  if(k==='stepback')q.apart=true;
  soundMix.score33(actor,q.place);
  const spoken=k==='stepback'?'space':q.apart?null:kiss?'kiss':k==='gaze'||k==='closer'?'gaze':k==='signature'||k==='quiet'?null:'warm';
  if(spoken&&q.lastVoice!==spoken){q.lastVoice=spoken;say(spoken,'reply')}
  else{
   q.response=k==='signature'?usSays[actor]:q.apart?'You fall into step a comfortable distance apart.':k==='quiet'?'Nobody rushes to fill the silence. You can hear each other breathing.':'This time, you both start smiling before either of you moves.';
   setPhase('reply',1)
  }
  if(q.reunion&&k!=='stepback')soundMix.sound('rustle',.22)
 }
 function finish(){
  const q=item;q.ending=q.row[7];
  if(q.reunion)soundMix.sound('ring',.5);
  if(q.place==='portraits')soundMix.sound('shutter',.58);
  if(q.place==='blossom'&&!q.apart&&q.choice===0&&!q.received)q.ending='Inside your notebook you find a little blossom pendant on a chain. You slip it on.';
  if(q.place==='ramen'&&!q.apart&&q.choice===1)q.ending='You order a coffee with extra milk. {n} repeats the order quietly, as if learning a line.';
  if(q.previous==='stepback'&&!q.reunion)q.ending='You head home separately. Near midnight a message arrives. “Thanks for telling me what you needed.”';
  if(q.reunion||q.previous==='stepback')soundMix.score33(actor,q.place,true);
  setPhase('end',q.reunion?-1:0)
 }
 function saveMemory(){
  const q=item;
  if(preview||!q||q.phase!=='end'||run?.s.who!==actor||!usAllowed(run.s))return;
  const s=run.s,x=copy(s),f=x.f,place=q.place,flag='usSpot_'+actor+'_'+place;
  const first=!f[flag];
  if(q.received)surprises.remember(x,q.received);
  if(q.gift)gifting.remember(x,scene(s).ep,actor,q.gift);
  delete f['usTold_'+actor];f[flag]=q.previous||'quiet';f['usAt_'+actor]=s.node;f['usLast_'+actor]=place;f['usChoice_'+actor]=q.previous;
  if(place==='blossom'&&q.choice===0&&!q.apart&&!q.received)f.usChain=actor;
  if(place==='ramen'&&q.choice===1&&!q.apart)f.usTea=actor;
  if(q.used.some(k=>['hold','hug','stroll','kiss'].includes(k)))f.usHand=actor;
  if(first&&!q.apart&&!q.reunion){
   const b=bondOf(s,actor);b.a=limitBond(b.a+1);x.r[actor]=b
  }
  if(run.trail.length<490)run.trail.push({s,label:'Together · '+q.row[1]});
  db.places[place]=true;run.s=x;persist()
 }
 function leave(keep=false,list=false){
  if(!item)return;
  const restore=returnCinema;
  if(keep)saveMemory();
  stage31.endMoment();item=null;
  soundMix.stopVoice();soundMix.stopEffects();
  document.body.classList.remove('onStage');
  go(preview?'home':'game');soundMix.sync(true);
  if(!preview&&restore&&stage31.ready)stage31.action('wide');
  if(list)gallery();
  if(keep)toast('Memory saved · Journal → Bonds')
 }
 function bindGesture(){
  const screen=$('.usFilm .btView');
  const target=$('.usHint');
  let drag=null;
  function cancel(){drag=null;target.hidden=true}
  screen.addEventListener('pointerdown',e=>{
   if(item?.phase==='play'&&!item.shown){item.shown=true;draw()}
   if(item?.phase!=='gestures'||!e.isPrimary||e.button!==0)return;
   e.stopImmediatePropagation();screen.setPointerCapture?.(e.pointerId);
   drag={x:e.clientX,y:e.clientY,t:performance.now()};target.textContent='Hold for eye contact';target.hidden=false
  },true);
  function intent(e){
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(Math.hypot(dx,dy)<32)return performance.now()-drag.t>420?'gaze':'';
   return Math.abs(dx)>Math.abs(dy)?dx<0?'stepback':'hold':dy<0?'cheek':'quiet'
  }
  screen.addEventListener('pointermove',e=>{
   if(!drag)return;
   const k=intent(e);target.textContent=!k?'Hold for eye contact':item.allowed[k]?label(k,item.actor):'Give it time'
  });
  screen.addEventListener('pointerup',e=>{
   if(!drag)return;
   const k=intent(e);cancel();
   if(item?.phase==='gestures'&&item.allowed[k])perform(k)
  });screen.addEventListener('pointercancel',cancel);
  screen.addEventListener('lostpointercapture',cancel)
 }
 async function action(k,w){
  if(k==='gallery'||k==='story'||k==='station')return setup(k);
  if(k==='ko'||k==='bars'){
   if(k==='ko')db.korean=!db.korean;
   if(k==='bars')db.bars=!db.bars;
   persist();
   if(item){bars();stage31.refresh();return}
   if(mode==='settings'){if(k==='ko'&&view==='game')paint(true);else if(k!=='ko'){stage31.refresh();document.querySelector('.btStage')?.classList.toggle('letterboxed',db.bars)}settings()}
   else gallery();
   return
  }
  if(k==='cast'){actor=w;gallery();return}
  if(k==='bond'){const a=['steady','fresh','slow','friend'];homeAge=a[(a.indexOf(homeAge)+1)%a.length];gallery();return}
  if(k==='look')return dress();
  if(['gender','face','outfit'].includes(k)){look[k]=k==='face'?+w:w;dress();return}
  if(k==='back')return gallery();
  if(k==='go')return begin(w);
  const q=item;if(!q)return;
  switch(k){
   case 'arrive':
    if(q.apart){q.response=q.reunion?greeting():'“I’m glad you’re here. It feels good to have a friend to share this with.”';q.style='warm';setPhase('line',1);soundMix.score33(actor,q.place)}
    else say(q.reunion?'arrival':'date');break;
   case 'options':setPhase('options');break;
   case 'answer':{
    const j=q.reunion&&q.apart?1:+w,choice=q.row[5][j];
    q.choice=j;q.response=choice[1];q.style=choice[2];
    if(q.place==='inn'&&j===1){perform('stepback');break}
    if(q.place==='portraits'){soundMix.sound('shutter',.6);if(stage31.ready)stage31.action('pose','photo')}
    if(stage31.ready&&(q.place==='skybar'||q.place==='norebang'))stage31.action('pose','dance');
    setPhase('answer',j===1?-1:1);break
   }
   case 'gestures':q.showMore=false;setPhase('gestures');break;
   case 'more':q.showMore=!q.showMore;draw();break;
   case 'do':perform(w);break;
   case 'replay':q.lastVoice='';perform(q.previous);break;
   case 'pause':stage31.action('moment');bars();break;
   case 'show':case 'hide':q.shown=k==='show';draw();break;
   case 'again':if(q.line){if(!playing)soundMix.activate();soundMix.score33(actor,q.place);soundMix.playBeat([{id:btDub[actor][q.line].id,who:actor}])}break;
   case 'skip':stage31.endMoment(true);break;
   case 'volume':soundMix.toggle();if(playing){soundMix.score33(actor,q.place);if(q.line&&voiceKey(actor,q.line))action('again')}bars();break;
   case 'snap':stage31.photo();break;
   case 'print':{
    const url=await stage31.fourPrint(q.choice);
    if(q!==item||q.phase!=='answer')return;
    if(url){panelUI('picture','The fourth flash','<img class="snapshotView" alt="Your strip of four photographs" src="'+url+'"><a class="primary fill photoSave" download="Between-Takes-Gwangalli.jpg" href="'+url+'">'+icon('save',16)+' Save the photo strip</a>','gallery');soundMix.sound('shutter',.55)}
    break
   }
   case 'startAgain':begin(q.place);break;
   case 'list':leave(false,true);break;
   case 'end':finish();break;
   case 'keep':leave(true);break;
   case 'exit':leave();break
  }
 }
 function key(e){
  if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
  if(e.key==='Escape'){e.preventDefault();return leave()}
  if(e.key===' '&&item.phase==='play'){e.preventDefault();action('pause');return}
  if(e.target.matches('button'))return;
  if([' ','Enter'].includes(e.key)){const b=$('.usDialogue');if(b){e.preventDefault();b.click()}}
  if(/^[1-9]$/.test(e.key))document.querySelectorAll('.usLower .usChoice,.usLower .usBright')[Number(e.key)-1]?.click()
 }
 function memories(s){
  const id=s.who,f=s.f;
  const seen=Object.keys(btOutings).filter(k=>f['usSpot_'+id+'_'+k]);
  if(!seen.length)return '';
  return '<div class="usMemos"><div class="mini">Memories with '+cast[id].first+'</div>'+seen.map(k=>B('travel:'+k,img(k)+'<span>'+btOutings[k][1]+'<small>'+esc(label(f['usSpot_'+id+'_'+k],id)||'A shared moment')+'</small></span>'+icon('go',14))).join('')+'</div>'
 }
 function receiveSurprise(g){
  item.received=g;
  if(item.phase==='end'&&item.place==='blossom'&&item.choice===0)item.ending=item.row[7];
  draw()
 }
 return {get shot(){return item},receiveSurprise,receiveGift(gift){item.gift=gift;draw()},action,after,tick,key,memories}
})();

const key='between.takes.1',blank={run:null,slots:[null,null,null],ends:{},places:{},large:false,still:false,volume:72,dialogVolume:92,scoreVolume:56,fxVolume:62,korean:true,bars:true};
let db=blank,storage=true;
try{db={...blank,...(JSON.parse(localStorage.getItem(key))||{})}}catch{storage=false}
let view='home',run=db.run,draft=null,mode='',playing=false,timer,focusOld;
libraryInit();
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('show'),2800)}
function persist(){
 db.run=run;if(run){db.places[scene(run.s).bg]=true;if(momentHere(run.s))db.moments[run.s.who]=true}
 try{librarySave();storage=true}catch{if(storage)toast(libraryWarning());storage=false}
}
function paint(keep=false){
 const sc=keep?scrollY:0;
 if(stage31.full)stage31.exit(true);
 document.body.classList.toggle('still',db.still);
 document.body.classList.toggle('large',db.large);
 root.innerHTML=view==='home'?home():view==='game'?game():view==='recap'?recapPage():creator();
 if(view==='game')stage31.mount(run.s,scene(run.s));else stage31.mount();
 soundMix.sync();
 window.scrollTo(0,sc);
 if(!keep){let heading=root.querySelector('h2,h1');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}}
}
const copy=o=>JSON.parse(JSON.stringify(o));
function hide(){if(mode==='homeyet')hy37.stop();if(mode==='goodbye')goodbye.stop();if(mode==='scrapbook')scrapbook36.stop();if(mode==='ftPlay')falling.stop();if(mode==='phone')endPhoneSession();if(panel.open)panel.close();document.body.classList.remove('modalOpen');mode='';if(focusOld&&focusOld.isConnected)focusOld.focus({preventScroll:true})}
function go(v){hide();view=v;paint()}
function panelUI(id,title,inner,cl=''){
 if(mode==='homeyet'&&id!=='homeyet')hy37.stop();
 if(mode==='goodbye'&&id!=='goodbye')goodbye.stop();
 if(mode==='scrapbook'&&id!=='scrapbook')scrapbook36.stop();
 if(mode==='ftPlay')falling.stop();
 if(mode==='phone'&&id!=='phone')endPhoneSession();
 if(!panel.open){soundMix.modal();}
 if(!panel.open)focusOld=document.activeElement;
 mode=id;
 panel.className=cl;
 panel.innerHTML='<div class="modalTop"><h2 id="modalHeading">'+esc(title)+'</h2>'+I('close','Close','close')+'</div><div class="modalBody">'+inner+'</div>';
 if(!panel.open){panel.showModal();document.body.classList.add('modalOpen')}
 panel.scrollTop=0;panel.querySelector('[data-a=close]').focus({preventScroll:true})
}
function ask(desc,act,title='Continue?',yes='Continue'){
 panelUI('confirm',title,'<p class="explain">'+esc(desc)+'</p><div class="askBtns">'+B('close','Cancel','secondary')+B(act,esc(yes),'primary')+'</div>','narrow')
}
function castPanel(){
 const s=run?.s;
 panelUI('cast','Meet the cast','<div class="castGrid">'+playIds.map(id=>{const a=cast[id];return B('person:'+id,img(s?.f.wrap?id+'3':id,a.name)+'<div><b>'+a.first+'</b><small>'+a.job+'</small></div>','cardCast')}).join('')+'</div><p class="muted foot">All six characters are adults. Choose who to date when you create your character.</p>','gallery')
}
function person(id){
 const a=cast[id],s=run?.s,chosen=s&&eligible(s.p).includes(id);
 const i=playIds.indexOf(id);
 panelUI('person',a.name,'<div class="castFeature">'+img(s?.f.wrap?id+'3':id,a.name)+'<div><div class="mini">'+a.city+' · '+(a.age+(s?.f.wrap?1:0))+'</div><h3>'+a.job+'</h3><p class="bio">'+a.bio+'</p><p class="quote">“'+a.line+'”</p>'+(chosen?'<p>'+heartLabel(s,id)+'</p>'+connection(s,id):'')+'</div></div>'+(chosen?bondDetail(s,id):'')+'<div class="paging">'+I('person:'+playIds[(i+5)%6],'Previous profile','back')+B('cast','All six profiles','quiet')+I('person:'+playIds[(i+1)%6],'Next profile','arrow')+'</div>')
}
function episodeList(){
 const s=run?.s,num=s?scene(s).ep:0,next=canContinue(s);
 const top=next?cont('sequel','Play episode 9','fill'):s&&s.node!=='end'?cont('resume','Continue story','fill'):'';
 const card=([title,bg],i)=>{
  const bonus=i===8&&next,seen=s&&(s.node===chapterStarts[i]||run.trail.some(z=>z.s.node===chapterStarts[i]));
  const enabled=seen||i===0||i===8,act=bonus?'sequel':seen?'rerun:'+i:i===8?'busan':'start';
  const chapter=i===0||i===8?'<div class="mini chapter">'+(i?'Part II · Seven Minutes':'Part I · Last Ferry')+'</div>':'';
  return chapter+B(act,img(bg)+'<span><small>'+pad(i+1)+' · '+locations[bg].split(' · ')[1]+'</small><b>'+title+'</b></span>'+icon(enabled?(bonus||i===num-1&&s?.node!=='end'?'play':'go'):'lock',17),'epRow'+(i===num-1||bonus?' chosen':''),enabled?'':'disabled')
 };
 panelUI('episodes','Episodes',top+'<p class="muted episodeIntro">Start in Seoul or jump to episode 9 in Busan. Rewind to an earlier episode in this story to change your choices.</p><div class="epList">'+episodes.map(card).join('')+'</div>')
}
function closet(){
 panelUI('closet','Your wardrobe','<div class="editLook">'+img(wardrobe(draft))+'<div>'+faceOpts(draft)+'</div></div>'+cont('switchLook','Wear this look','fill'))
}
function saveLine(z){
 return img(wardrobe(z.s.p))+'<span><b>'+esc(z.s.p.name)+' · Episode '+pad(scene(z.s).ep)+'</b><small>'+esc(scene(z.s).title)+' · '+z.trail.length+(z.trail.length===1?' choice':' choices')+'</small></span>'
}
function journal(tab='story'){
 const tabs={story:'History',cast:'Bonds',clues:'Clues',saves:'Saves',endings:'Endings'};
 const r=run,s=run?.s;
 let h='<div class="tabs">'+Object.keys(tabs).map(x=>B('journal:'+x,tabs[x],x===tab?'sel':'')).join('')+'</div>';
 if(tab==='story'||tab==='cast')h+=hy37.storyLink(s)+B('sb:open',icon('book',19)+' Our scrapbook '+icon('go',16),'albumLink');
 if(tab==='story'&&r)h+=B('map',icon('pages',19)+' Story map '+icon('go',15),'albumLink')+B('moments',icon('film',19)+' Busan stills · '+Object.keys(db.moments).length+'/6 '+icon('go',15),'albumLink');
 if(tab==='story'&&Object.keys(db.places).length)h+=B('travel',icon('camera',19)+' Location album · '+Object.keys(db.places).length+'/'+Object.keys(postcards).length+' '+icon('go',15),'albumLink');
 if(!s&&!['saves','endings'].includes(tab))h+='<div class="empty">'+icon('book',44)+'<h3>Your first page</h3><p>Your choices, relationships, location album and evidence will appear here as you play.</p>'+cont('start','Create a character')+'</div>';
 else if(tab==='story'){
 h+='<div class="journalLead">'+saveLine(r)+'</div>'+(r.trail.length?'<p class="muted">Pick an earlier decision to rewind the story.</p>':'<p class="muted">Your first decision is waiting.</p>')+
 '<div class="timeline">'+r.trail.map(({s,label,phone},i)=>B('rew:'+i,'<span class="timeNo">'+pad(i+1)+'</span><span><b>'+esc(phone?'Phone':label.startsWith('Together · ')?'Activity':scene(s).title)+'</b><small>'+esc(label)+'</small></span>'+icon('undo',16),'history')).reverse().join('')+'</div>'
 }else if(tab==='cast'){
 h+='<div class="journalLead">'+img(wardrobe(s.p))+'<span><b>'+esc(s.p.name)+' · '+jobs[s.p.job].short+'</b><small>Career '+s.career+' · '+s.evidence.length+(s.evidence.length===1?' clue':' clues')+'</small></span></div><p class="muted">Chemistry grows with attraction. Trust grows when you show up for each other. Pay attention to what you promise and what you do next. Unanswered questions and broken promises can linger.</p>'+(s.who?bondDetail(s,s.who)+unspoken.memories(s):'')+
 eligible(s.p).map(id=>B('person:'+id,img(s.f.wrap?id+'3':id)+'<span><b>'+cast[id].first+'</b><small>'+heartLabel(s,id)+'</small></span>'+connection(s,id),'bondRow')).join('')
 }else if(tab==='clues'){
 const caseBook=(part,title,help)=>{
  const lines=s.evidence.filter(c=>(c.id in festivalClues)===part);
  return '<div class="journalLead caseTitle">'+icon('search',26)+'<span><b>'+title+'</b><small>'+lines.length+' of '+(part?4:8)+' clues collected</small></span></div><p class="muted">'+help+'</p>'+lines.map(c=>'<div class="clue"><b>'+clues[c.id]+'</b><p>'+esc(c.body)+'</p></div>').join('')
 };
 if(s.f.wrap)h+=caseBook(true,'The festival','Collect two clues to challenge the ruling. With three earlier clues, one new lead will do.');
 h+=caseBook(false,'The voice booth','Three clues give you a way to go public. Other paths rely on your career and the people you trust.');
 }else if(tab==='saves'){
 h+=libraryControls()+'<p class="muted">'+(storage?'Your story saves automatically here. Use a slot to keep a particular scene.':'Browser storage is unavailable. These saves will last until you close or reload this page.')+'</p>'+
 db.slots.map((z,i)=>'<div class="slot"><small>SLOT 0'+(i+1)+'</small><div class="journalLead">'+(z?saveLine(z):'<span class="muted">Empty slot</span>')+'</div><div>'+(z?B('restore:'+i,'Load','smallBtn'):'')+(r?B('slot:'+i,z?'Replace':'Save here','smallBtn'):'')+'</div></div>').join('')+(!r&&!db.slots.some(Boolean)?cont('start','Start story','fill'):'')
 }else{
 const ends=Object.values(db.ends);h+='<div class="journalLead">'+icon('film',26)+'<span><b>'+ends.length+' / '+endingCount+' endings</b><small>Part I · '+ends.filter(e=>e.part!==2).length+' / 27 &nbsp; · &nbsp; Part II · '+ends.filter(e=>e.part===2).length+' / 39</small></span></div>'+endingGuide()+
 (ends.length?'<div class="endingList">'+ends.reverse().map(e=>'<details><summary>'+img(e.picture)+'<span>'+esc(e.name)+'<small>'+(e.part===2?'II':'I')+' · '+esc(e.subtitle)+'</small></span>'+icon('go',16)+'</summary>'+prose((e.part===2?[e.side,e.body,e.arcAfter,e.jobText]:[e.body,e.side,e.jobText]).filter(Boolean).join('|'))+(e.letter?letterButton(e):'')+'</details>').join('')+'</div>':'<div class="empty">'+icon('star',36)+'<h3>The last page is yours</h3><p>Collect an ending in episode 8, then continue to Busan to discover a second ending in episode 16. Your collection survives rewinds and new stories.</p></div>')
 }
 panelUI('journal','Journal',h)
}
function readLetter(id){
 const l=run?.s.ending?.id===id&&mode!=='journal'?run.s.ending.letter:db.ends[id]?.letter;
 if(!l)return;
 const from=cast[l.from].first;
 panelUI('letter','After the credits','<div class="mailCard">'+img(l.from+'3',from)+'<div class="mini">Busan · Platform 7</div><h3>Dear '+esc(l.to)+',</h3>'+l.lines.map(str=>'<p>'+esc(str)+'</p>').join('')+'<b>'+from+'</b></div>'+B(mode==='journal'?'journal:endings':'close',mode==='journal'?'Back to endings':'Back to the story','secondary fill'),'mail');
}
function endingGuide(){
 const map={key:'Plan a home together after rebuilding trust. Reach 6 chemistry and 6 trust.',miles:'Talk about two cities and rebuild trust. Reach 3 trust.',film:'Shoot a short on the beach, plan another and rebuild trust. Reach 5 career points.',return:'Ask to take things slowly on the last night.',break:'Say a final goodbye on a romantic route.',kindred:'Ask for friendship at the guesthouse or the station.'};
 const titles=['Home','Distance','Partners','Second chance','Goodbye','Family'];
 return '<details class="guide"><summary>'+icon('star',16)+' How to find more endings</summary><p>Keep a promise at the premiere. Chemistry, trust, affection and commitment all matter. Each of the six people has four endings at the premiere and six in Busan. Each job has a solo ending in each part.</p><p>To rebuild trust in Busan, show up when a promise becomes difficult. Listen at the guesthouse and follow through at the beach. A new romance needs a shared decision before you can move in together.</p><p>To open a letter after the credits, respect the private recording on the bridge.</p>'+futureKinds.map((key,i)=>'<div><b>'+titles[i]+'</b> '+map[key]+'</div>').join('')+'</details>'
}
function settings(){
 const row=(s,k,b)=>'<div class="setting"><span>'+s+'</span>'+B(k,b?'On':'Off','smallBtn '+(b?'sel':''),'aria-pressed="'+!!b+'"')+'</div>';
 panelUI('settings','Settings',row('Game audio','music',playing)+usSettings(row)+mixerUI()+row('Larger story text','large',db.large)+row('Reduce motion','still',db.still)+
 '<p class="muted">Play Are You Home Yet? to follow a relationship over several days. Open the phone during a quiet story scene for a day together. Play Before You Say Goodbye for a full date with its own ending. Your scrapbook holds saved outings, pictures and songs. Try Falling for You for quick activities. Watch your phone for messages and invitations during the story. Unspoken Feelings has 12 more dates. During a story, the Dates button opens scenes with your current partner. Sometimes your date has a surprise for you. Open it to see their note, ask why they chose it or politely decline. Kept gifts appear in Journal → Bonds. Look for Give a gift during a quiet moment. You can give one per person per episode. Remember &amp; return keeps a date’s gift in Journal → Bonds. Read their message later in Phone → Chats. Select Korean for voiced specials and selected story lines. Other story clips use the original English audio. Tap Cinema to play a conversation one line at a time. Drag to explore the scenery. Tap the eye to switch between portraits and a clear view of the location. Tap the pink play button for a shared activity. Choose Interact to dance, pose or walk with your date. Shared moments unfold as illustrated scenes. Pause or replay a moment beside the camera controls. Walk with A and D or the arrow buttons. Press 1–6 to choose, J for your journal and Esc to exit. Voices play on selected lines. All dialogue is captioned.</p><div class="aboutBtns">'+B('about','About the game','quiet')+B('journal:saves','Saves','quiet')+'</div>','narrow')
}
function about(){
 panelUI('about','Between Takes','<div class="mini">3.7 · Are You Home Yet?</div><p class="bio">A game by <strong>Konlavach Mengsuwan</strong></p><p>Choose your character, your work and the people you get close to. Play 16 episodes from the rooftop in Seoul to the first train out of Busan. Each premiere ending carries into a different reunion one year later.</p><p class="muted">All characters are fictional adults. The story includes romantic intimacy, workplace pressure and a breach of privacy. Locations in Korea and Thailand are illustrated interpretations.</p><p class="muted">Original art created with ImageGen. Selected Korean and English lines, sound effects and instrumental score created with Sound. Type set in Manrope, Cormorant Garamond and Pinyon Script. Messages and calls are fictional and take place entirely inside the game. Your saves stay on this device unless you export them.</p>'+B('close','Back to the game','secondary fill'),'narrow')
}
function choose(i){
 if(view!=='game'||!run||panel.open)return;
 const c=scene(run.s).options[i];if(c)commitChoice(c)
}
function commitChoice(c,quiet=false){
 const s=run.s;
 rememberChoice(s,c);run.trail.push({s,label:c.label,...(c.phone?{phone:true}:{})});run.s=advance(s,c);
 db.places[scene(run.s).bg]=true;if(momentHere(run.s))db.moments[run.s.who]=true;
 const end=run.s.ending;if(end){
 db.ends[end.id]={...end,picture:end.person?end.part===2?end.person+'3':(end.kind==='vow'||end.kind==='later'?end.person+'2':end.person):wardrobe(s.p),subtitle:end.person?cast[end.person].name:jobs[s.p.job].name};
 }
 if(!quiet){if(!c.phone)stage31.prepare(run.s);persist();paint()}
}
function jump(i){
 if(i===run.trail.length){go('game');return}
 if(!run.trail[i])return;
 run.s=copy(run.trail[i].s);run.trail=run.trail.slice(0,i);persist();go('game')
}
function newProfile(busan=false){
 startingBusan=busan;recap={};
 draft={name:'Jae',gender:'f',face:1,outfit:'b',job:'photo',pref:'all'};
 go('look')
}
function submitProfile(){
 run={s:startingBusan?busanStart(draft,recap):startRun(draft),trail:[]};persist();go('game');if(!storage)toast('This browser will keep your progress for this session only.')
}
function action(rawKey){
 const [k,v,w]=rawKey.split(':'),i=Number(v);
 if(['start','busan','resume','begin','startOver','sequel','load','choice','jump'].includes(k))soundMix.unlock();
 if(k==='mobile'&&v==='reply')soundMix.sound(w==='promise'||w==='office'||w==='last'||w==='market'?'chirp':'ping',.49);
 switch(k){
 case 'hy':hy37.action(v,w);break;
 case 'gb':goodbye.action(v,w);break;
 case 'sb':scrapbook36.action(v,w);break;
 case 'ft':falling.action(v,w);break;
 case 'surprise':surprises.action(v,w);break;
 case 'gift':gifting.action(v,w);break;
 case 'us':unspoken.action(v,w);break;
 case 'mobile':phoneAction(rawKey);break;
 case 'lib':libraryAction(rawKey);break;
 case 'busan':newProfile(true);break;
 case 'recap':prepareRecap();break;
 case 'past':recap[v]=w;paint(true);break;
 case 'photoStill':momentsPanel(v);break;
 case 'moments':momentsPanel();break;
 case 'map':branchMap();break;
 case 'skip':requestSkip();break;
 case 'repeat':repeatKnown();break;
 case 'choice':choose(i);break;
 case 'letter':readLetter(v);break;
 case 'sequel':if(canContinue(run?.s)){hide();view='game';commitChoice(sequelChoice(run.s))}break;
 case 'close':hide();break;
 case 'home':go('home');break;
 case 'music':soundMix.toggle();if(mode==='settings')settings();break;
 case 'speak':stage31.endMoment();soundMix.replay();break;
 case 'moment':case 'beat':case 'pose':case 'cancelPose':case 'pace':case 'interact':case 'perform':case 'snapshot':case 'wide':case 'lens':stage31.action(k,v);break;
 case 'start':newProfile();break;
 case 'look':go('look');break;
 case 'resume':if(run)go('game');break;
 case 'career':draft.name=(draft.name.trim()||'Jae').slice(0,18);go('career');break;
 case 'begin':if(run)ask('Beginning a new story replaces your current autosave. Your saved slots and collected endings will stay.','startOver','Begin a new story?','Begin');else submitProfile();break;
 case 'startOver':submitProfile();break;
 case 'set':draft[v]=v==='face'?Number(w):w; if(mode==='closet')closet();else paint(true);break;
 case 'closet':draft=copy(run.s.p);closet();break;
 case 'switchLook':run.s.p=copy(draft);persist();hide();paint(true);break;
 case 'undo':if(run)jump(run.trail.length-1);break;
 case 'journal':journal(v);break;
 case 'travel':if(v)postcard(v);else travel();break;
 case 'cast':castPanel();break;
 case 'person':person(v);break;
 case 'settings':settings();break;
 case 'about':about();break;
 case 'episodes':episodeList();break;
 case 'rerun':{
 const num=run.trail.findIndex(q=>q.s.node===chapterStarts[i]);
 if(num<0)go('game');else action('rew:'+num);break}
 case 'rew':ask('Return to “'+scene(run.trail[i].s).title+'”? Later choices in this playthrough will be replaced. Saved slots and endings stay available.','jump:'+i,'Rewind story?','Rewind');break;
 case 'jump':jump(i);break;
 case 'slot':if(db.slots[i])ask('Replace this saved story with your current choices?','save:'+i,'Replace slot '+(i+1)+'?','Replace');else action('save:'+i);break;
 case 'save':db.slots[i]=copy(run);persist();journal('saves');toast('Story saved in slot '+(i+1));break;
 case 'restore':if(run)ask('Load this slot and replace your current autosave?','load:'+i,'Load slot '+(i+1)+'?','Load');else action('load:'+i);break;
 case 'load':run=copy(db.slots[i]);persist();go('game');break;
 case 'large':case 'still':db[k]=!db[k];persist();paint(true);settings();break
 }
}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b||b.disabled)return;action(b.dataset.a)});
document.addEventListener('input',e=>{if(e.target.id==='name'){draft.name=e.target.value.replaceAll('|',' ');$('#myname').textContent=draft.name||'Jae'}
 if(e.target.dataset.mix){db[e.target.dataset.mix]=Number(e.target.value);e.target.nextElementSibling.textContent=e.target.value;persist();soundMix.balance()}});
document.addEventListener('keydown',e=>{
 if(view==='unspoken'){if(!panel.open)unspoken.key(e);return}
 if(stage31.busy||stage31.keydown(e))return;
 if(stage31.full&&!panel.open){if(e.key==='Escape')stage31.exit();return}
 if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.isComposing)return;
 if(e.target.id==='name'){if(e.key==='Enter'){e.preventDefault();action('career')}return}
 if(panel.open)return;
 if(e.key.toLowerCase()==='j')journal();
 else if(view==='game'&&/^[1-6]$/.test(e.key))choose(Number(e.key)-1)
});
panel.addEventListener('cancel',e=>{e.preventDefault();hide()});
panel.addEventListener('click',e=>{if(e.target===panel){const b=panel.getBoundingClientRect();if(e.clientY<b.top||e.clientY>b.bottom||e.clientX<b.left||e.clientX>b.right)hide()}});
paint();

function travel(){
 const count=Object.keys(db.places).length;
 panelUI('travel','Location album','<p class="muted intro">You’ve visited '+count+' of '+Object.keys(postcards).length+' locations. Try another invitation or follow the crew to Busan.</p><div class="postcards">'+Object.entries(postcards).map(([id,item])=>B('travel:'+id,(db.places[id]?img(id,item[0]):'<span class="locked">'+icon('lock')+'</span>')+'<span><b>'+item[0]+'</b><small>'+locations[id]+'</small></span>','post',db.places[id]?'':'disabled')).join('')+'</div>','gallery')
}
function postcard(id){
 if(!db.places[id])return;
 panelUI('travel',postcards[id][0],img(id,locations[id],'postcard')+'<div class="mini">'+icon('pin',15)+locations[id]+'</div><p class="quote">'+postcards[id][1]+'</p><div class="aboutBtns">'+B('travel',icon('film',18)+' Location album','quiet')+B('close','Back','quiet')+'</div>','gallery single')
}

})();
