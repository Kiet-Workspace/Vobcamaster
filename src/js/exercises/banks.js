/* ===== ngân hàng câu bổ sung + hàm tạo bài ===== */
(function(){
const BK2={
'indefinite-pronouns':{e:'some- dùng trong câu khẳng định/lời mời; any- trong phủ định/nghi vấn; no-/nobody/nothing mang nghĩa phủ định (không dùng cùng not); every- = tất cả. Đại từ phản thân (myself, herself…) khi chủ ngữ và tân ngữ là một.',items:[
["There isn't ___ to eat in the fridge.","anything",["something","nothing","everything"]],
["She didn't tell ___ about the surprise.","anyone",["someone","no one","somewhere"]],
["___ knows the answer. It is too difficult.","Nobody",["Anybody","Somebody","Everybody"]],
["I've looked ___ for my glasses, but I can't find them.","everywhere",["somewhere","nowhere","anywhere"]],
["It's very quiet. There is ___ in the house.","no one",["anyone","someone","everyone"]],
["Would you like ___ to drink?","something",["nothing","everything","nowhere"]],
["I don't want to go ___ tonight. I'd like to stay at home.","anywhere",["somewhere","nowhere","everywhere"]],
["The shop sells ___ you need for camping: tents, stoves and boots.","everything",["something","nothing","nowhere"]],
["I hurt ___ while playing football.","myself",["me","yourself","itself"]],
["The children enjoyed ___ at the party.","themselves",["them","theirselves","himself"]],
["We built the house by ___.","ourselves",["us","ourself","themselves"]],
["He looked at ___ in the mirror.","himself",["him","herself","hisself"]],
["I can't find my keys ___.","anywhere",["somewhere","nowhere","everywhere"]],
["She cut ___ while cooking dinner.","herself",["himself","her","myself"]]]},
'linking-words-basic':{e:'and (thêm), but/although/however (đối lập), because (lý do), so (kết quả), when/while (thời gian), or (lựa chọn). However đứng đầu câu và có dấu phẩy.',items:[
["I was tired, ___ I went to bed early.","so",["because","but","although"]],
["I went to bed early ___ I was tired.","because",["so","but","however"]],
["___ it was raining, we went for a walk.","Although",["Because","So","However"]],
["It was raining. ___, we went out.","However",["Although","Because","Despite"]],
["I'll call you ___ I arrive.","when",["because","but","so"]],
["He reads a magazine ___ he eats lunch.","while",["so","because","but"]],
["She is very kind, ___ she is a bit shy.","but",["because","so","or"]],
["You can have tea ___ coffee.","or",["but","because","so"]],
["I like swimming ___ running.","and",["but","because","so"]],
["The road was closed, ___ we took a different way.","so",["because","although","however"]],
["___ I was ill, I went to school.","Although",["Because","So","But"]],
["He didn't come ___ he was sick.","because",["so","although","however"]],
["I studied hard. ___, I failed the exam.","However",["Because","So","Although"]],
["She was hungry, ___ she ate a sandwich.","so",["because","but","however"]]]},
'modals-obligation-permission':{e:'be supposed to = được cho là phải (quy định/kỳ vọng); be allowed to = được phép; had better + V = nên (cảnh báo hậu quả); ought to + V = nên; needn\'t/don\'t need to = không cần.',items:[
["Students ___ wear a uniform at this school. It's the rule.","are supposed to",["had better","needn't","used to"]],
["You ___ call the doctor. You look really ill.","had better",["are allowed to","needn't","used to"]],
["You ___ bring a dictionary. We provide them.","needn't",["had better","ought","are allowed"]],
["Visitors ___ take photos inside the museum. A sign says it's forbidden.","aren't allowed to",["needn't","ought to","are supposed"]],
["The train ___ leave at 8:15, but it's late again.","is supposed to",["had better","needn't","is allowed to"]],
["You ___ take an umbrella. The forecast says heavy rain.","had better",["needn't","are allowed to","used to"]],
["We ___ hurry. The film doesn't start until nine.","needn't",["had better","ought","are supposed"]],
["You ___ to see a dentist about that tooth. It looks serious.","ought",["had better","are allowed","needn't"]],
["___ I borrow your pen, please?","May",["Ought","Had better","Needn't"]],
["Children under twelve ___ ride this roller coaster. It is too dangerous.","aren't allowed to",["ought to","needn't","had better"]]]},
'phrasal-verbs-grammar':{e:'Cụm động từ: nghĩa thay đổi theo tiểu từ. Cụm tách được (turn off, look up) đặt đại từ GIỮA động từ và tiểu từ (turn it off); cụm không tách được (look after, run into) giữ nguyên.',items:[
["I'm trying to ___ smoking. (stop completely)","give up",["give in","give out","give off"]],
["The plane will ___ at 7 a.m. (leave the ground)","take off",["take up","take on","take in"]],
["She ___ her grandmother when she was ill. (cared for)","looked after",["looked up","looked into","looked out"]],
["These lights are too bright. Please turn ___ off.","them",["they","their","it"]],
["I don't know this word. I'll ___ in the dictionary. (search for it)","look it up",["look up it","look at up","look it for"]],
["The music is too quiet. Can you ___? (increase the volume)","turn it up",["turn up it","turn it over","turn over it"]],
["My car ___ on the motorway yesterday. (stopped working)","broke down",["broke up","broke out","broke in"]],
["We have ___ of milk. Let's buy some. (no more left)","run out",["run over","run away","run into"]],
["I ran ___ an old friend in the supermarket. (met by chance)","into",["out","over","off"]],
["Can you ___ the form? I need it by Friday. (complete)","fill in",["fill on","fill at","fill with"]],
["She decided to ___ the invitation. (refuse)","turn down",["turn up","turn on","turn off"]],
["The meeting was ___ because of the storm. (cancelled)","called off",["called up","called on","called in"]],
["I can't ___ with this noise any longer. (tolerate)","put up",["put on","put off","put out"]],
["Hurry up! We're ___ time. (almost without any left)","running out of",["running into","running over","running after"]]]},
'inversion':{e:'Sau trạng từ phủ định/hạn chế đứng đầu câu (never, rarely, seldom, hardly, no sooner, not only, little, only after, under no circumstances, at no time) phải ĐẢO trợ động từ lên trước chủ ngữ.',items:[
["Never ___ such a beautiful sunset.","have I seen",["I have seen","I saw","did I saw"]],
["Rarely ___ late for work.","does she arrive",["she arrives","she does arrive","arrives she"]],
["Not only ___ the exam, but she also won a prize.","did she pass",["she passed","she did pass","passed she"]],
["No sooner ___ home than it started to rain.","had we got",["we had got","we got","did we get"]],
["Hardly ___ the house when the phone rang.","had I entered",["I had entered","did I enter","I entered"]],
["Under no circumstances ___ the door.","should you open",["you should open","you open","open you"]],
["Little ___ that he was being watched.","did he know",["he knew","he did know","knew he"]],
["Only after the meeting ___ the truth.","did I learn",["I learned","I did learn","learned I"]],
["At no time ___ in any danger.","were we",["we were","did we","we are"]],
["Seldom ___ such generosity.","have they shown",["they have shown","they showed","did they shown"]]]},
'cleft-sentences':{e:'Câu chẻ nhấn mạnh: It is/was + thành phần nhấn mạnh + that/who…; What + mệnh đề + is/was + thành phần nhấn mạnh.',items:[
["It was Tom ___ broke the window.","who",["whom","what","where"]],
["It was in 2010 ___ we moved to Hue.","that",["who","what","which"]],
["___ annoys me is his attitude.","What",["That","Which","It"]],
["What I need ___ a long holiday.","is",["are","does","has"]],
["All I want ___ a quiet life.","is",["are","do","have"]],
["It is the manager ___ makes the final decision.","who",["whom","what","whose"]],
["What she did ___ to apologise.","was",["were","did","has"]],
["It was only when I got home ___ I realised I had lost my keys.","that",["when","who","what"]],
["Where we went wrong ___ not checking the figures.","was",["were","did","had"]]]},
'emphatic-do-fronting':{e:'Nhấn mạnh bằng trợ động từ do/does/did + V (I did like it) hoặc đảo trạng ngữ/địa điểm ra đầu câu (Into the room ran the children).',items:[
["I ___ like the film, but the ending was weak.","did",["do","does","was"]],
["She ___ come to the party, although she said she wouldn't.","did",["do","does","was"]],
["You ___ look tired. Are you all right?","do",["did","does","are"]],
["Please ___ sit down. Make yourself comfortable.","do",["does","did","be"]],
["Into the room ___ the children.","ran",["did run","were run","running"]],
["On the table ___ a large envelope.","lay",["laid","lied","lain"]],
["Here ___ the bus!","comes",["come","coming","is come"]],
["He ___ know the answer; he just didn't want to tell us.","did",["do","does","was"]],
["I ___ tell you to lock the door!","did",["do","does","was"]]]},
'modals-advanced':{e:'will/would = thói quen; be bound to = chắc chắn; be to = sắp đặt chính thức; may/might well = rất có thể; may/might as well = chẳng sao thì làm luôn; needn\'t have + V3 = đã làm mà không cần.',items:[
["On Sundays my grandfather ___ sit in the garden for hours.","would",["will have","must","can"]],
["With his experience, he ___ to be offered the job.","is bound",["is used","has","must"]],
["The delegation ___ to arrive at noon.","is",["can","must","would"]],
["The talks ___ well collapse if neither side compromises.","may",["must","shall","ought"]],
["The train has been cancelled, so we might ___ well take a taxi.","as",["so","such","than"]],
["You ___ have told me earlier! Now it is too late.","should",["must","can","need"]],
["You ___ have bothered; I could have done it myself.","needn't",["mustn't","shan't","didn't"]]]},
'ellipsis-substitution':{e:'Rút gọn/thay thế để tránh lặp: so/not sau hope, think, be afraid; trợ động từ thay cho cả cụm động từ; one/ones thay danh từ đếm được.',items:[
["\"Are you coming to the party?\" \"I hope ___.\"","so",["it","that","to it"]],
["\"Will it rain tomorrow?\" \"I don't think ___.\"","so",["it","not","that"]],
["\"Is he going to resign?\" \"I'm afraid ___.\"","so",["it","that","this"]],
["\"Is Mai at home?\" \"I hope ___; I really need to talk to her.\"","so",["not","it","that"]],
["Tom wanted to leave early, but his boss told him ___.","not to",["not","no","don't"]],
["She can speak French, and so ___ her brother.","can",["does","is","has"]],
["I haven't seen the film, but my sister ___.","has",["does","is","did"]],
["He said he would help, and he ___.","did",["does","was","has"]],
["Which jacket do you prefer — the red ___ or the blue one?","one",["it","that","ones"]],
["These shoes are too small. Do you have any bigger ___?","ones",["one","its","them"]]]},
'nominalisation-noun-phrases':{e:'Danh hoá: chuyển động từ/tính từ thành danh từ (decide → decision, fail → failure, able → ability…) để câu trang trọng, súc tích hơn.',items:[
["The company decided to expand. → The ___ to expand was announced yesterday.","decision",["decide","decisive","decided"]],
["They arrived late. → Their ___ late caused problems.","arrival",["arrive","arrived","arrivals"]],
["The government failed to act. → The government's ___ to act drew criticism.","failure",["fail","failed","failures"]],
["Prices rose sharply. → A sharp ___ in prices worried consumers.","rise",["rose","risen","rises"]],
["Scientists discovered a new species. → The ___ of a new species excited them.","discovery",["discover","discovered","discoverer"]],
["We analysed the data carefully. → A careful ___ of the data revealed an error.","analysis",["analyse","analysed","analytic"]],
["Many people are unemployed. → High ___ is a serious social problem.","unemployment",["unemployed","unemploy","employment"]],
["She was able to speak three languages. → Her ___ to speak three languages impressed everyone.","ability",["able","enable","ableness"]],
["It is important that we act now. → The ___ of acting now cannot be overstated.","importance",["important","importantly","import"]],
["Our team developed the software quickly. → The rapid ___ of the software saved money.","development",["develop","developing","developed"]]]},
'discourse-markers-hedging':{e:'Từ nối diễn ngôn: however/nevertheless (đối lập), moreover/besides (bổ sung), as a result (kết quả), on the whole (nhìn chung), on the contrary (ngược lại). Hedging: tend to, seem, likely… làm giảm mức chắc chắn.',items:[
["The results are promising. ___, more research is needed.","However",["Moreover","Therefore","Besides"]],
["The plan is expensive. ___, it is risky.","Moreover",["However","Nevertheless","Otherwise"]],
["He studied hard. ___, he passed with distinction.","As a result",["In contrast","Nevertheless","On the other hand"]],
["Teenagers ___ to sleep later than adults.","tend",["tends","are tending","tending"]],
["___, I'd like to thank everyone for coming. (at the start of a speech)","First of all",["On the contrary","As a result","In conclusion"]],
["To sum up, ___ the project was a success, though not without difficulties.","on the whole",["by the way","in contrast","for instance"]],
["I don't agree. ___, I think the opposite is true.","On the contrary",["As a result","Moreover","For example"]],
["___, we should consider the cost. (adding another point)","Besides",["Nevertheless","Otherwise","On the contrary"]]]},
'comparison-advanced-c1':{e:'not nearly / nowhere near as … as = kém xa; far/considerably + so sánh hơn; by far/easily the + so sánh nhất; the + so sánh hơn…, the + so sánh hơn; twice as … as.',items:[
["Their new product is not ___ as good as the old one.","nearly",["very","most","enough"]],
["This phone is ___ better than any other model on the market.","far",["very","so","most"]],
["It was ___ the best performance I have ever seen.","by far",["very","so much","most"]],
["The more you practise, ___ you become.","the more confident",["more confident","most confident","the most confident"]],
["The film was nowhere ___ as exciting as the book.","near",["much","very","more"]],
["She is ___ more experienced than her colleagues.","considerably",["considerable","very","most"]],
["He earns twice ___ his brother.","as much as",["much as","more than","so much as"]],
["The situation is getting ___ complicated.","increasingly",["increasing","increase","increased"]],
["She is the ___ person I know.","least patient",["less patient","most less patient","little patient"]],
["This is ___ the most difficult exam I have ever taken.","easily",["easy","ease","easier"]]]}
};
const BANK=(typeof BANKDATA!=='undefined')?BANKDATA:{};
const DEF={};
for(const k in BK2){BANK[k]=(BANK[k]||[]).concat(BK2[k].items.map(it=>[it[0],it[1],it[2],it[3]||BK2[k].e]));DEF[k]=BK2[k].e;}
const G=EXG.G;
function hash(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36);}
function make(id,seen){
  if(BANK[id]){const items=EXG.shuf(BANK[id]);
    for(const it of items){const sig=hash(id+'|'+it[0]);if(seen.has(sig))continue;
      try{const q=EXG.MC(it[0],it[1],it[2],it[3]||DEF[id]||'',{alt:it[4]||[],mcOnly:/^[—–-]$|^\(no article\)$/.test(it[1])});q.id=id;q.sig=sig;return q;}catch(e){}}
    return null;}
  const g=G[id];if(!g)return null;
  for(let i=0;i<90;i++){let q;try{q=g();}catch(e){continue;}
    const sig=hash(id+'|'+q.stem+'|'+q.ans);if(seen.has(sig))continue;q.id=id;q.sig=sig;return q;}
  return null;}
EXG.has=id=>!!(BANK[id]||G[id]);
EXG.make=make;EXG.hash=hash;EXG.BANK=BANK;
})();
