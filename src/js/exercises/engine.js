/* ===== Bộ sinh bài tập ngữ pháp (ngoại tuyến, ngẫu nhiên theo mẫu) ===== */
const BANKDATA=globalThis.VM_DATA.bank; // curated question bank (src/data/exercise-bank.json)
const EXG=(function(){
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1),uniq=a=>[...new Set(a)];
const bad=m=>{throw new Error('retry '+m);};
const ed=b=>/e$/.test(b)?b+'d':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ied':b+'ed';
function MC(stem,ans,wrongs,e,o){o=o||{};const n=o.n||3;
  const w=uniq(wrongs.filter(x=>x&&x!==ans));if(w.length<n)bad('wrongs');
  return {stem,ans,opts:shuf([ans,...shuf(w).slice(0,n)]),e:e||'',alt:o.alt||[],ins:o.ins||'',hint:o.hint||'',mcOnly:!!o.mcOnly};}
/* ---- động từ [nguyên mẫu, -s, quá khứ, p.p., -ing] ---- */
const VD={};
const R=(b,s,p,pp,g)=>{VD[b]=[b,s||b+'s',p||b+'ed',pp||p||b+'ed',g||b+'ing'];};
R('play');R('watch','watches');R('read','reads','read','read');R('cook');R('clean');R('write','writes','wrote','written','writing');
R('drink','drinks','drank','drunk');R('eat','eats','ate','eaten');R('buy','buys','bought');R('make','makes','made','made','making');
R('study','studies','studied','studied','studying');R('learn','learns','learned');R('teach','teaches','taught');R('sing','sings','sang','sung');
R('paint');R('build','builds','built');R('wash','washes');R('fix','fixes');R('send','sends','sent');R('visit');R('meet','meets','met','met','meeting');
R('help');R('call');R('take','takes','took','taken','taking');R('drive','drives','drove','driven','driving');R('ride','rides','rode','ridden','riding');
R('bake','bakes','baked','baked','baking');R('pay','pays','paid');R('catch','catches','caught');
R('finish','finishes');R('save','saves','saved','saved','saving');R('sell','sells','sold');R('lose','loses','lost','lost','losing');
R('win','wins','won','won','winning');R('find','finds','found');R('get','gets','got','got','getting');R('leave','leaves','left','left','leaving');
R('sleep','sleeps','slept');R('feel','feels','felt');R('tell','tells','told');R('know','knows','knew','known');R('go','goes','went','gone','going');
R('break','breaks','broke','broken');R('have','has','had','had','having');R('live','lives','lived','lived','living');R('work');
R('arrive','arrives','arrived','arrived','arriving');R('travel','travels','traveled','traveled','traveling');R('improve','improves','improved','improved','improving');
R('earn');R('wear','wears','wore','worn');R('forget','forgets','forgot','forgotten','forgetting');R('escape','escapes','escaped','escaped','escaping');
R('miss','misses');R('see','sees','saw','seen');R('speak','speaks','spoke','spoken');R('walk');R('stay');R('pass','passes');
R('exercise','exercises','exercised','exercised','exercising');R('practice','practices','practiced','practiced','practicing');
R('water');R('ask');R('join');R('repair');R('cut','cuts','cut','cut','cutting');R('check');R('listen');R('grow','grows','grew','grown','growing');
R('start');R('stop','stops','stopped','stopped','stopping');R('run','runs','ran','run','running');R('come','comes','came','come','coming');
R('give','gives','gave','given','giving');R('open');R('invite','invites','invited','invited','inviting');
const ACT=[['play',['football','chess','the guitar','computer games','tennis']],['watch',['TV','a film','the news','a football match']],
['read',['a book','the newspaper','a magazine']],['cook',['dinner','soup','fried rice']],['clean',['the kitchen','the windows','the bathroom']],
['write',['emails','a letter','a report']],['drink',['coffee','tea','orange juice']],['eat',['noodles','lunch','an apple','fruit']],
['buy',['bread','vegetables','a newspaper']],['make',['dinner','a cake','coffee']],['study',['English','maths','history']],['learn',['Japanese','a new song']],
['teach',['English','maths','music']],['sing',['a song','folk songs']],['paint',['a picture','the fence']],['wash',['the dishes','the car','the clothes']],
['fix',['the bike','the computer']],['send',['an email','a message']],['visit',['a museum','a friend']],['meet',['a friend','a client']],
['help',['a neighbour','the customers']],['call',['a friend','the manager']],['take',['photos','the bus','a shower']],['drive',['a truck','a taxi']],
['ride',['a bike','a horse']],['bake',['bread','cookies']],['pay',['the bill','the rent']],['catch',['the bus','the train']]];
const A=()=>{const [k,os]=pick(ACT);return {k,f:VD[k],o:pick(os)};};
const FREQ=['every day','every morning','on Sundays','every weekend','twice a week','every evening'];
const PAST_T=['yesterday','last night','last week','two days ago','last month','last Sunday','last year'];
const FUT_T=['tomorrow','next week','next month','this weekend','tonight','next Friday'];
/* ---- chủ ngữ ---- */
const NM=[['Mai','she'],['Linh','she'],['Lan','she'],['Hoa','she'],['Anna','she'],['Nam','he'],['Minh','he'],['Tom','he'],['David','he'],['Long','he']];
const mkS=(w,m,pr,s3,be,bp,hv,o,pos)=>({w,m,pr,s3,be,bp,hv,o,pos});
const SUBJS=[mkS('I','I','I',0,'am','was','have','me','my'),mkS('You','you','you',0,'are','were','have','you','your'),
mkS('We','we','we',0,'are','were','have','us','our'),mkS('They','they','they',0,'are','were','have','them','their'),
mkS('He','he','he',1,'is','was','has','him','his'),mkS('She','she','she',1,'is','was','has','her','her')];
NM.forEach(([n,p])=>SUBJS.push(mkS(n,n,p,1,'is','was','has',p==='he'?'him':'her',p==='he'?'his':'her')));
[['My brother','he'],['My sister','she'],['Our teacher','she'],['My neighbour','he']].forEach(([n,p])=>SUBJS.push(mkS(n,n.toLowerCase(),p,1,'is','was','has',p==='he'?'him':'her',p==='he'?'his':'her')));
[['My parents'],['The students'],['My friends']].forEach(([n])=>SUBJS.push(mkS(n,n.toLowerCase(),'they',0,'are','were','have','them','their')));
const subj=f=>{const p=f?SUBJS.filter(f):SUBJS;return pick(p);};
const vp=(f,s)=>s.s3?f[1]:f[0];
const BE=['am','is','are'];
const G={};
/* =============== A1 =============== */
G['to-be']=()=>{const s=subj(),c=pick(['tired','at home','happy','late','in the library','busy','hungry','at school','ready','in the garden','at work','sleepy']),t=rnd(3);
  const e='to be: I → am; he/she/it/số ít → is; you/we/they/số nhiều → are. Quá khứ: I/he/she/it → was; you/we/they → were.';
  if(t===0)return MC(`${s.w} ___ ${c} right now.`,s.be,['am','is','are','be','was','were'],e);
  if(t===1)return MC(`${s.w} ___ ${c} yesterday.`,s.bp,['was','were','am','is','are'],e);
  return MC(`___ ${s.m} ${c} right now?`,cap(s.be),['Am','Is','Are','Do','Does'],e+' Câu hỏi: đưa be lên đầu câu.');};
G['present-simple']=()=>{const s=subj(),a=A(),f=a.f,o=a.o,fr=pick(FREQ),t=rnd(3);
  const au=s.s3?'does':'do',nau=s.s3?"doesn't":"don't",oth=s.s3?'do':'does';
  if(t===0)return MC(`${s.w} ___ ${o} ${fr}.`,vp(f,s),[s.s3?f[0]:f[1],`${s.be} ${f[4]}`,`${au} ${f[0]}`,`${s.be} ${f[0]}`],'Hiện tại đơn: ngôi 3 số ít (he/she/it) thêm -s/-es; các ngôi khác dùng động từ nguyên mẫu.',{hint:`(${f[0]})`});
  if(t===1)return MC(`${s.w} ___ ${o} ${fr}.`,`${nau} ${f[0]}`,[`${s.s3?"don't":"doesn't"} ${f[0]}`,`${nau} ${f[1]}`,`not ${f[0]}`,`${s.s3?"isn't":"aren't"} ${f[0]}`],'Phủ định hiện tại đơn: do/does + not + V nguyên mẫu (does cho ngôi 3 số ít; động từ không thêm -s).',{alt:[`${au} not ${f[0]}`],hint:`(not + ${f[0]})`});
  return MC(`___ ${s.m} ${f[0]} ${o} ${fr}?`,cap(au),[cap(oth),'Is','Are'],'Câu hỏi hiện tại đơn: Do/Does + chủ ngữ + V nguyên mẫu.');};
G['present-continuous']=()=>{const s=subj(),a=A(),f=a.f,o=a.o,au=s.s3?'does':'do';
  if(rnd(2)){const now=pick(['right now','at the moment','now']),ob=pick(BE.filter(x=>x!==s.be));
    return MC(`${s.w} ___ ${o} ${now}.`,`${s.be} ${f[4]}`,[vp(f,s),`${ob} ${f[4]}`,`${s.be} ${f[0]}`,`${au} ${f[0]}`],'Hiện tại tiếp diễn (đang diễn ra lúc nói): am/is/are + V-ing.',{hint:`(${f[0]})`,ins:'Hiện tại đơn hay hiện tại tiếp diễn?'});}
  const fr=pick(FREQ);return MC(`${s.w} ___ ${o} ${fr}.`,vp(f,s),[`${s.be} ${f[4]}`,s.s3?f[0]:f[1],`${s.be} ${f[0]}`],'Thói quen lặp lại (every day, on Sundays…) → hiện tại đơn, không dùng tiếp diễn.',{hint:`(${f[0]})`,ins:'Hiện tại đơn hay hiện tại tiếp diễn?'});};
const THR={sing:[['a table','in the kitchen'],['a lamp','on the desk'],['an apple','in the basket'],['a sofa','in the living room'],['a clock','on the wall'],['an umbrella','behind the door'],['a bed','in the bedroom']],
 plur:[['two chairs','in the kitchen'],['three windows','in the classroom'],['many books','on the shelf'],['five students','in the library'],['some eggs','in the fridge'],['four bottles','on the table'],['two cats','in the garden']],
 unc:[['some water','in the glass'],['some milk','in the fridge'],['some rice','in the bowl'],['a lot of traffic','on the road'],['some bread','on the plate'],['some sugar','in the cup']]};
G['there-is-are']=()=>{const t=rnd(3);
  if(t===0){const k=pick(['sing','plur','unc']),[n,p]=pick(THR[k]);return MC(`There ___ ${n} ${p}.`,k==='plur'?'are':'is',['is','are','has','have'],'There is + danh từ số ít/không đếm được; There are + danh từ số nhiều. Không dùng "There have/has".');}
  const pl=rnd(2),[n,p]=pl?pick([['chairs','in the kitchen'],['books','on the shelf'],['students','in the room'],['eggs','in the fridge'],['bottles','on the table'],['cats','in the garden']]):pick([['milk','in the fridge'],['water','in the glass'],['rice','in the bowl'],['bread','on the plate'],['sugar','in the cup']]);
  if(t===1)return MC(`___ there any ${n} ${p}?`,pl?'Are':'Is',['Is','Are','Do','Does'],'Câu hỏi: Is there… (số ít/không đếm được)? Are there… (số nhiều)?');
  return MC(`There ___ any ${n} ${p}.`,pl?"aren't":"isn't",["aren't","isn't","haven't","don't"],'Phủ định: There isn\'t/aren\'t any… Không dùng "don\'t have" với There.');};
const AN=['engineer','umbrella','orange','egg','hour','honest man','apple','old house','interesting book','unhappy child','island','email'],
 AA=['teacher','university','uniform','European country','one-way ticket','book','car','useful tool','house','big dog','young doctor','unicorn'];
G['articles-basic']=()=>{const t=rnd(3);
  if(t===0){const an=rnd(2),w=pick(an?AN:AA);return MC(`This is ___ ${w}.`,an?'an':'a',[an?'a':'an'],'Dùng "an" trước âm nguyên âm, "a" trước âm phụ âm — xét theo cách ĐỌC (an hour, a university).',{n:1,mcOnly:true});}
  if(t===1){const [st,]=pick([['___ sun rises in the east.'],['___ moon goes around the Earth.'],['___ Internet has changed the way we work.'],['___ sky is clear today.'],['___ world is getting warmer.'],['___ Earth is the third planet from the sun.']]);
    return MC(st,'The',['A','An','—'],'Vật duy nhất / ai cũng biết (sun, moon, sky, Internet, world…) → dùng "the".',{alt:['the']});}
  const [a,b]=shuf(['jacket','bag','phone','watch','laptop','hat','camera','guitar']);
  return MC(`I bought a ${a} and a ${b} yesterday. ___ ${a} was expensive.`,'The',['A','An','—'],'Danh từ đã được nhắc đến lần trước → lần sau dùng "the".',{alt:['the']});};
const PLN=[['cat','cats'],['box','boxes'],['city','cities'],['baby','babies'],['bus','buses'],['dish','dishes'],['watch','watches'],['day','days'],['toy','toys'],['leaf','leaves'],['knife','knives'],['man','men'],['woman','women'],['child','children'],['person','people'],['foot','feet'],['tooth','teeth'],['mouse','mice'],['sheep','sheep'],['class','classes'],['party','parties'],['boy','boys'],['wife','wives'],['potato','potatoes'],['photo','photos']];
G['plural-nouns']=()=>{const [sg,pl]=pick(PLN);return MC(`There are three ___ in the picture.`,pl,[sg+'s',sg+'es',sg.replace(/y$/,'ies'),sg.replace(/fe?$/,'ves'),sg+'en',sg],'Số nhiều: thêm -s; -s/-x/-ch/-sh/-o → -es; phụ âm + y → -ies; -f/-fe → -ves; bất quy tắc phải nhớ (man–men, child–children, person–people…).',{hint:`(${sg})`});};
const POSA=['My','Your','His','Her','Our','Their'];
G['possessives']=()=>{const t=rnd(3);
  if(t===0){const s=subj(),n=pick(['bag','car','phone','bike','house','dog']),c=pick(['red','blue','new','old','big','black']);
    return MC(`${s.w} ${s.hv} a ${n}. ___ ${n} is ${c}.`,cap(s.pos),POSA,'Tính từ sở hữu: my, your, his, her, our, their — đứng trước danh từ, khớp với người sở hữu.');}
  if(t===1){const nm=pick(NM)[0],n=pick(['bag','car','phone','bike','book','hat']);return MC(`This is ___ ${n}. (${nm} owns it)`,`${nm}'s`,[`${nm}s`,`${nm}s'`,nm],"Sở hữu cách: danh từ số ít + 's (Mai's bag).",{mcOnly:true});}
  const P6=[['me','I','my','mine'],['you','you','your','yours'],['him','he','his','his'],['her','she','her','hers'],['us','we','our','ours'],['them','they','their','theirs']],[ob,sb,ad,pr]=pick(P6);
  return MC(`The ${pick(['bag','car','phone','book'])} belongs to ${ob}. It is ___.`,pr,[sb,ob,ad,'mine','yours','hers','ours'].filter(x=>x!==pr),'Đại từ sở hữu (mine, yours, his, hers, ours, theirs) đứng một mình, không đi kèm danh từ.');};
const PT={at:["7 o'clock",'noon','midnight','6:30','half past nine','night'],on:['Monday','Friday morning','my birthday','25 December','Sunday evening',"New Year's Day",'Saturday'],in:['July','2025','the morning','the summer','the evening','the 20th century','winter','the afternoon']};
const PP_={at:['the bus stop','the door','a concert','a party','the corner'],in:['the kitchen','Hanoi','Vietnam','a taxi','bed','the garden'],on:['the wall','the second floor','the bus','the beach','the shelf','the roof']};
G['prepositions-place-time']=()=>{const k=pick(['in','on','at']);
  if(rnd(2)){const th=pick(['The meeting starts','My flight leaves','The class begins','The concert starts','The film starts']);
    return MC(`${th} ___ ${pick(PT[k])}.`,k,['in','on','at','to'],'Thời gian: at + giờ/điểm (at 7 o\'clock, at night); on + thứ/ngày (on Monday, on 25 December); in + tháng/năm/mùa/buổi (in July, in the morning).');}
  const s=subj();return MC(`${s.w} ${s.be} ___ ${pick(PP_[k])}.`,k,['in','on','at','to'],'Nơi chốn: in + không gian bao quanh (thành phố, nước, phòng); on + bề mặt/tầng/phương tiện; at + điểm cụ thể (bus stop, party).');};
G['can-ability']=()=>{const s=subj(),a=A(),f=a.f,o=a.o,t=rnd(4);
  if(t===0)return MC(`${s.w} ___ ${f[0]} ${o} very well.`,'can',['cans','can to','is can','does can'],'can + V nguyên mẫu (không thêm -s, không "to"): chỉ khả năng.');
  if(t===1)return MC(`${s.w} ___ ${f[0]} ${o} yet.`,"can't",["don't can","doesn't can",'not can',"can't to"],"Phủ định: can't (cannot) + V nguyên mẫu; không dùng do/does.",{alt:['cannot']});
  if(t===2)return MC(`___ ${s.m} ${f[0]} ${o}?`,'Can',['Do','Does','Is','Are'],'Câu hỏi: Can + chủ ngữ + V nguyên mẫu?');
  return MC(`Ten years ago, ${s.m} ___ ${f[0]} ${o}.`,'could',['can','cans','could to','is able'],'could = quá khứ của can (khả năng trong quá khứ).');};
/* =============== A2 =============== */
G['past-simple']=()=>{const s=subj(),a=A(),f=a.f,o=a.o,tm=pick(PAST_T),t=rnd(3);
  if(t===0)return MC(`${s.w} ___ ${o} ${tm}.`,f[2],[f[0],f[1],f[3],ed(f[0]),`did ${f[0]}`,`was ${f[4]}`],'Quá khứ đơn: động từ thường + -ed; động từ bất quy tắc phải học thuộc (eat–ate, buy–bought…).',{hint:`(${f[0]})`});
  if(t===1)return MC(`${s.w} ___ ${o} ${tm}.`,`didn't ${f[0]}`,[`didn't ${f[2]}`,`${s.s3?"doesn't":"don't"} ${f[0]}`,`not ${f[0]}`,`wasn't ${f[0]}`],"Phủ định quá khứ đơn: didn't + V nguyên mẫu (động từ không chia thêm).",{alt:[`did not ${f[0]}`],hint:`(not + ${f[0]})`});
  return MC(`___ ${s.m} ${f[0]} ${o} ${tm}?`,'Did',['Do','Does','Was','Were'],'Câu hỏi quá khứ đơn: Did + chủ ngữ + V nguyên mẫu?');};
const EV=['the phone rang','the lights went out','it started to rain','the doorbell rang','the alarm went off','the teacher walked in'];
G['past-continuous']=()=>{const s=subj(),a=A(),f=a.f,o=a.o,ob=pick(BE.filter(x=>x!==s.be)),pa=pick(['was','were'].filter(x=>x!==s.bp));
  return MC(`${s.w} ___ ${o} when ${pick(EV)}.`,`${s.bp} ${f[4]}`,[`${pa} ${f[4]}`,`${s.be} ${f[4]}`,`${s.hv} ${f[3]}`,f[1]],'Quá khứ tiếp diễn: was/were + V-ing — hành động đang diễn ra thì có hành động khác (quá khứ đơn) xen vào.',{hint:`(${f[0]})`});};
const EVID=[['Look at those dark clouds! It','is','rain','soon'],['Watch out! You','are','spill','your coffee'],['The traffic is terrible. We','are','be','late for the meeting'],['Mai is running very fast. She','is','win','the race'],['There is no petrol in the car. We','are','run out','of petrol'],['Look at that boy on the wall! He','is','fall','off'],['Tom has studied very hard. He','is','pass','the exam, I am sure']];
const SPON=[["It's cold in here.",'close','the window'],["I can't carry all these bags.",'help','you'],['We have no milk.','buy','some'],['The phone is ringing.','answer','it'],["I'm thirsty.",'get','a glass of water'],['This bag is heavy.','carry','it for you'],["I'm hungry.",'make','a sandwich'],["It's dark in here.",'turn','on the light'],["There's no sugar.",'go','and get some']];
G['future-going-to-will']=()=>{const t=rnd(3);const ins='Chọn will hoặc be going to phù hợp ngữ cảnh.';
  if(t===0){const s=subj(x=>x.w==='I'||x.w==='We'),a=A(),f=a.f;
    return MC(`${s.w==='I'?"I've":"We've"} already decided: ${s.m} ___ ${f[0]} ${a.o} ${pick(FUT_T)}.`,`${s.be} going to`,['will',`${s.be==='am'?'is':'am'} going to`,'going to',`${s.be} go to`],'Kế hoạch/dự định đã quyết định trước lúc nói → be going to + V.',{ins,hint:'(will / be going to)',mcOnly:true});}
  if(t===1){const [pre,be,v,tail]=pick(EVID);return MC(`${pre} ___ ${tail}.`,`${be} going to ${v}`,[`will ${v}`,`${be==='is'?'are':'is'} going to ${v}`,`going to ${v}`,`${be} go to ${v}`],'Dự đoán dựa trên bằng chứng ở hiện tại (Look!, Watch out!) → be going to + V.',{ins,mcOnly:true});}
  const [sit,v,tail]=pick(SPON);return MC(`"${sit}" — "OK, I ___ ${tail}."`,`will ${v}`,[`am going to ${v}`,`will to ${v}`,`going to ${v}`,`would ${v}`],'Quyết định tức thời ngay lúc nói → will + V.',{ins,mcOnly:true});};
const ADJ=[['tall','taller','tallest','p'],['short','shorter','shortest','p'],['old','older','oldest','pt'],['young','younger','youngest','p'],['fast','faster','fastest','pt'],['strong','stronger','strongest','p'],['cheap','cheaper','cheapest','t'],['big','bigger','biggest','t'],['small','smaller','smallest','t'],['new','newer','newest','t'],['heavy','heavier','heaviest','t'],['happy','happier','happiest','p'],['busy','busier','busiest','p'],['funny','funnier','funniest','p'],['easy','easier','easiest','t'],['friendly','friendlier','friendliest','p'],['expensive','more expensive','most expensive','t'],['interesting','more interesting','most interesting','pt'],['difficult','more difficult','most difficult','t'],['comfortable','more comfortable','most comfortable','t'],['popular','more popular','most popular','pt'],['modern','more modern','most modern','t'],['intelligent','more intelligent','most intelligent','p'],['important','more important','most important','t'],['good','better','best','pt'],['bad','worse','worst','pt'],['beautiful','more beautiful','most beautiful','pt']];
const THG=[['red bag','blue bag'],['phone','tablet'],['hotel','hostel'],['train','bus'],['car','bike'],['laptop','desktop'],['shirt','jacket'],['restaurant','café'],['book','magazine'],['house','apartment']];
const NN=['bag','phone','shirt','laptop','restaurant','book','house','hotel'];
G['comparatives-superlatives']=()=>{const sup=rnd(2),pers=rnd(2),k=pers?'p':'t',[adj,cp,sp]=pick(ADJ.filter(x=>x[3].includes(k)));
  const [n1,n2]=shuf(NM.map(x=>x[0])),[t1,t2]=pick(THG);
  if(!sup)return MC(pers?`${n1} is ___ than ${n2}.`:`The ${t1} is ___ than the ${t2}.`,cp,[`more ${adj}`,`${adj}er`,sp,adj,`more ${cp}`],'So sánh hơn: tính từ ngắn + -er (tall → taller); tính từ dài/2 âm tiết (trừ -y) → more + adj; bất quy tắc: good–better, bad–worse.',{hint:`(${adj})`});
  return MC(pers?`${n1} is ___ student in the class.`:`This is ___ ${pick(NN)} in town.`,`the ${sp}`,[sp,cp,`the most ${adj}`,`the more ${adj}`,`the ${cp}`],'So sánh nhất: the + adj-est (the tallest) hoặc the most + adj dài; bất quy tắc: the best, the worst.',{hint:`(${adj})`});};
G['as-as-comparisons']=()=>{const t=rnd(3);
  if(t===0){const [adj,cp,sp]=pick(ADJ),[a,b]=shuf(NM.map(x=>x[0]));return MC(`${a} is as ___ as ${b}.`,adj,[cp,sp,`more ${adj}`],'as + tính từ nguyên dạng + as: so sánh bằng.',{hint:`(${adj})`});}
  const B=[['This phone is the same ___ mine.','as',['like','than','to']],['Her ideas are different ___ mine.','from',['with','as','like']],['Your handwriting is similar ___ your sister\'s.','to',['as','than','from']],['The ___ you practise, the better you become.','more',['most','much','many']],['The earlier we leave, the ___ we will arrive.','sooner',['soon','soonest','more soon']],['The harder you work, the ___ you get.','more successful',['most successful','successfuler','as successful']],['The older he gets, the ___ he becomes.','wiser',['wise','wisest','more wise than']],['This bag is not ___ expensive as that one.','as',['so than','more','than']]];
  const [st,a,w]=pick(B);return MC(st,a,w,'the same as / different from / similar to; the + so sánh hơn…, the + so sánh hơn…; not as … as.');};
const CN=[['eggs','fridge'],['apples','basket'],['chairs','classroom'],['books','bag'],['students','class'],['tomatoes','kitchen']],UN=[['water','bottle'],['milk','fridge'],['rice','pot'],['sugar','jar'],['coffee','cup'],['bread','kitchen']];
G['countable-uncountable']=()=>{const t=rnd(3),c=rnd(2),[n,p]=pick(c?CN:UN),e='many + danh từ đếm được số nhiều; much + danh từ không đếm được; some dùng trong câu khẳng định, any trong câu phủ định/nghi vấn.';
  if(t===0)return MC(`How ___ ${n} ${c?'are':'is'} there in the ${p}?`,c?'many':'much',['much','many','a few','a little'],e);
  if(t===1)return MC(`There ${c?"aren't":"isn't"} ___ ${n} in the ${p}.`,c?'many':'much',['much','many','a few','a little'],e);
  return rnd(2)?MC(`I have ___ ${n}.`,'some',['any','a','an'],e):MC(`We don't have ___ ${n}.`,'any',['some','a','an'],e);};
G['adverbs-manner']=()=>{const T=[['drive',['careful','slow','quick','safe']],['sing',['beautiful','loud','happy','good']],['work',['hard','careful','quick','good']],['walk',['slow','quiet','quick']],['speak',['clear','slow','loud','quiet']],['write',['neat','careful','clear','good','quick']],['run',['fast','quick','slow']]];
  const [k,as]=pick(T),adj=pick(as),f=VD[k],s=subj(),irr={good:'well',hard:'hard',fast:'fast'},adv=irr[adj]||(adj.endsWith('y')?adj.slice(0,-1)+'ily':adj+'ly');
  const typo=adj.endsWith('y')?adj+'ly':adj.endsWith('ful')?adj.slice(0,-1)+'ly':adj+'ness';
  return MC(`${s.w} ${vp(f,s)} very ___.`,adv,[adj,typo,adj+'ly',`more ${adj}`,adj+'ness'],'Trạng từ chỉ cách thức: tính từ + -ly (careful → carefully; happy → happily). Bất quy tắc: good → well; hard, fast giữ nguyên.',{hint:`(${adj})`});};
const GER=[['enjoy','enjoys','enjoyed'],['finish','finishes','finished'],['avoid','avoids','avoided'],['practice','practices','practiced'],['suggest','suggests','suggested'],['keep','keeps','kept'],['consider','considers','considered'],['imagine','imagines','imagined'],['dislike','dislikes','disliked']],
 INF=[['want','wants','wanted'],['need','needs','needed'],['hope','hopes','hoped'],['decide','decides','decided'],['plan','plans','planned'],['promise','promises','promised'],['refuse','refuses','refused'],['manage','manages','managed'],['learn','learns','learned'],['offer','offers','offered'],['agree','agrees','agreed'],['expect','expects','expected']];
const gi=(nG,nI)=>()=>{const s=subj(),a=A(),f=a.f,ge=rnd(2),v=ge?pick(GER.slice(0,nG)):pick(INF.slice(0,nI)),pr=rnd(2),vf=pr?(s.s3?v[1]:v[0]):v[2];
  return ge?MC(`${s.w} ${vf} ___ ${a.o}.`,f[4],[`to ${f[0]}`,f[0],f[2]],'enjoy / finish / avoid / practise / suggest / keep / consider / imagine / dislike + V-ing.',{hint:`(${f[0]})`,mcOnly:false}):
   MC(`${s.w} ${vf} ___ ${a.o}.`,`to ${f[0]}`,[f[4],f[0],f[2]],'want / need / hope / decide / plan / promise / refuse / manage / offer / agree / expect + to V.',{hint:`(${f[0]})`});};
G['verb-ing-infinitive-basic']=gi(4,5);
/* =============== B1 =============== */
const SV=[['live','in Da Nang'],['work','at the same company'],['study','English'],['know','Tom'],['have','this bike'],['teach','maths'],['play','the guitar']];
const SINCE=['since 2019','since last June','since Monday','since I was a child','since 2015','since March'];
G['present-perfect']=()=>{const s=subj(),t=rnd(3);const e='Hiện tại hoàn thành: have/has + V3. Dùng với since + mốc, ever/never, so far, trải nghiệm; không dùng với mốc quá khứ xác định.';
  if(t===0){const [k,o]=pick(SV),f=VD[k];return MC(`${s.w} ___ ${o} ${pick(SINCE)}.`,`${s.hv} ${f[3]}`,[f[2],`${s.be} ${f[4]}`,vp(f,s),`${s.s3?'have':'has'} ${f[3]}`],e,{hint:`(${f[0]})`});}
  const a=A(),f=a.f;
  if(t===1)return MC(`${s.s3?'Has':'Have'} ${s.m} ever ___ ${a.o}?`,f[3],[f[0],f[2],f[4],f[1],ed(f[0])],e,{hint:`(${f[0]})`});
  return MC(`${s.w} ${s.hv} ___ ${a.o} three times this week.`,f[3],[f[0],f[2],f[4],f[1],ed(f[0])],e,{hint:`(${f[0]})`});};
G['present-perfect-vs-past-simple']=()=>{const s=subj(),pp=rnd(2),a=pp?pick(SV.map(([k,o])=>({f:VD[k],o}))):A(),f=a.f,o=a.o;
  const e='Mốc thời gian xác định đã qua (yesterday, last year, in 2015, … ago) → quá khứ đơn. Since / so far this week / chưa kết thúc → hiện tại hoàn thành.';
  if(!pp)return MC(`${s.w} ___ ${o} ${pick(PAST_T.concat(['in 2015','in 2019']))}.`,f[2],[`${s.hv} ${f[3]}`,`${s.hv} ${f[2]}`,`${s.be} ${f[4]}`,f[0]],e,{hint:`(${f[0]})`});
  return MC(`${s.w} ___ ${o} ${pick(SINCE)}.`,`${s.hv} ${f[3]}`,[f[2],`${s.s3?'have':'has'} ${f[3]}`,`${s.be} ${f[4]}`,`${s.hv} ${f[2]}`],e,{hint:`(${f[0]})`});};
G['present-perfect-continuous']=()=>{const s=subj(),a=A(),f=a.f,hv=s.hv;
  return MC(`${s.w} ___ ${a.o} ${pick(['since nine o\'clock','since breakfast','since this morning','since Monday','since 3 o\'clock'])}.`,`${hv} been ${f[4]}`,[`${hv==='has'?'have':'has'} been ${f[4]}`,`${s.be} ${f[4]}`,f[2],`had been ${f[4]}`],'Hiện tại hoàn thành tiếp diễn: have/has + been + V-ing — hành động kéo dài từ quá khứ đến hiện tại (since/for).',{hint:`(${f[0]})`});};
const PPF=[['When we got to the cinema, the film ___ already.','start',0,1],['She was angry because I ___ her birthday.','forget',0,0],['After he ___ his homework, he went out to play.','finish',0,1],['We were hungry because we ___ anything all day.','eat',1,0],['The thief ___ before the police arrived.','escape',0,1],['I was tired because I ___ well the night before.','sleep',1,0],["He didn't know the answer because he ___ the lesson.",'miss',0,0],['When she arrived at the party, everyone ___ already.','leave',0,0],['By the time I got home, my parents ___ dinner.','eat',0,1],['The lights went out because we ___ the electricity bill.','pay',1,0],['He was sad because he ___ the match.','lose',0,0],['She found the wallet that she ___ the day before.','lose',0,0],['I recognised him at once because I ___ him before.','meet',0,0],['They ___ the house before the storm hit.','leave',0,1]];
G['past-perfect']=()=>{const [st,k,ng,al]=pick(PPF),f=VD[k];
  const ans=ng?`hadn't ${f[3]}`:`had ${f[3]}`,w=ng?[`hasn't ${f[3]}`,`wasn't ${f[4]}`,`won't have ${f[3]}`,`haven't ${f[3]}`]:[`has ${f[3]}`,`was ${f[4]}`,`will have ${f[3]}`,`have ${f[3]}`];
  return MC(st,ans,w,'Quá khứ hoàn thành: had + V3 — hành động xảy ra TRƯỚC một hành động/mốc khác trong quá khứ.',{alt:al?[ng?`didn't ${f[0]}`:f[2]]:[],hint:`(${f[0]})`});};
const ACH=[['finish','the report'],['read','three books'],['write','the whole essay'],['build','the new bridge'],['learn','all the vocabulary'],['save','enough money'],['clean','the whole house'],['fix','the computer'],['paint','the fence'],['sell','the old car'],['pay','all the bills']];
G['future-perfect']=()=>{const s=subj(),[k,o]=pick(ACH),f=VD[k];
  return MC(`By ${pick(['next Friday','the end of this year','2030','this time next year','10 p.m. tonight'])}, ${s.m} ___ ${o}.`,`will have ${f[3]}`,[`has ${f[3]}`,`would have ${f[3]}`,`will had ${f[3]}`,`will have ${f[0]}`,`will have ${f[4]}`],'Tương lai hoàn thành: will have + V3 — hành động sẽ hoàn tất trước một mốc trong tương lai (by…).',{hint:`(${f[0]})`});};
G['past-perfect-continuous']=()=>{const s=subj(),a=A(),f=a.f,st=pick(['tired','exhausted','hungry','thirsty']);
  return MC(`${s.w} ${s.bp} ${st} because ${s.pr} ___ ${a.o} ${pick(['all day','since early morning','for hours','since six o\'clock'])}.`,`had been ${f[4]}`,[`has been ${f[4]}`,`have been ${f[4]}`,`${s.bp} ${f[4]}`,`${s.be} ${f[4]}`],'Quá khứ hoàn thành tiếp diễn: had been + V-ing — hành động kéo dài đến một thời điểm trong quá khứ và gây ra kết quả.',{hint:`(${f[0]})`});};
G['used-to-would']=()=>{const s=subj(),a=A(),f=a.f;
  if(rnd(2))return MC(`As a child, ${s.m} ___ ${f[0]} ${a.o} every Sunday.`,'used to',['use to',`${s.be} used to`,'get used to','used'],'used to + V: thói quen/trạng thái trong quá khứ, nay không còn.',{hint:'(used to / be used to)'});
  return MC(`${s.w} ${s.be} used to ___ ${a.o}.`,f[4],[f[0],`to ${f[0]}`,f[2]],'be used to + V-ing/danh từ: đã quen với việc gì (khác với used to + V).',{hint:`(${f[0]})`});};
/* ---- câu điều kiện ---- */
const SC=[['study','hard','pass','the exam'],['miss','the bus','arrive','late'],['save','money','buy','a new laptop'],['practice','every day','improve','quickly'],['forget','the umbrella','get','wet'],['eat','too much','feel','sick'],['exercise','regularly','stay','healthy'],['lose','the keys','call','a locksmith'],['win','the lottery','travel','around the world'],['work','overtime','earn','more money'],['take','a taxi','arrive','on time'],['read','the instructions','know','what to do'],['wear','a coat','stay','warm'],['water','the plants','grow','faster'],['leave','early','catch','the train'],['ask','the teacher','learn','the answer'],['sleep','well','feel','great'],['join','a gym','get','fit']];
const ZERO=[['If you heat ice, it ___.','melts',['will melt','would melt','melted']],['If you mix red and blue, you ___ purple.','get',['will get','would get','got']],['If water reaches 100 degrees, it ___.','boils',['will boil','would boil','boiled']],["If you don't water plants, they ___.",'die',['will die','would die','died']],['If you press this button, the machine ___.','starts',['will start','would start','started']],['If you freeze water, it ___ into ice.','turns',['will turn','would turn','turned']],['If it rains, the streets ___ wet.','get',['will get','would get','got']],['If people eat too much sugar, they ___ weight.','gain',['will gain','would gain','gained']],['If you cut an apple, it ___ brown.','turns',['will turn','would turn','turned']],['If you heat butter, it ___.','melts',['will melt','would melt','melted']]];
const CE='If-clause dùng hiện tại đơn, mệnh đề chính dùng will + V (điều kiện loại 1); chân lý chung dùng hiện tại đơn ở cả hai vế (loại 0).';
const cond=(type)=>{const s=subj(x=>x.w!=='You'||type<3),sc=pick(SC),c=VD[sc[0]],e=VD[sc[2]],cr=sc[1],er=sc[3],ifm=rnd(2);
  if(type===0){const [st,ans,w]=pick(ZERO);return MC(st,ans,w,'Điều kiện loại 0 (sự thật hiển nhiên): If + hiện tại đơn, hiện tại đơn.',{mcOnly:false});}
  if(type===1){if(ifm)return MC(`If ${s.m} ___ ${cr}, ${s.pr} will ${e[0]} ${er}.`,vp(c,s),[`will ${c[0]}`,`would ${c[0]}`,c[2],s.s3?c[0]:c[1]],CE,{hint:`(${c[0]})`});
    return MC(`If ${s.m} ${vp(c,s)} ${cr}, ${s.pr} ___ ${er}.`,`will ${e[0]}`,[`would ${e[0]}`,`would have ${e[3]}`,e[2],`will ${e[3]}`],CE,{hint:`(${e[0]})`});}
  if(type===2){const CE2='Điều kiện loại 2 (không có thật ở hiện tại): If + quá khứ đơn, would + V.';
    if(rnd(3)===0){const [adj,vk,rest]=pick([['rich','buy','a big house'],['a bird','fly','over the city'],['taller','play','basketball'],['younger','learn','to surf'],['the boss','change','the rules'],['famous','have','no privacy']]),v=VD[vk];
      return ifm?MC(`If ${s.m} ___ ${adj}, ${s.pr} would ${v[0]} ${rest}.`,'were',['would be','will be','had been',s.be],CE2+' Với to be dùng "were" cho mọi ngôi.',{hint:'(be)'}):
        MC(`If ${s.m} were ${adj}, ${s.pr} ___ ${rest}.`,`would ${v[0]}`,[`will ${v[0]}`,`would have ${v[3]}`,v[2]],CE2,{hint:`(${v[0]})`});}
    if(ifm)return MC(`If ${s.m} ___ ${cr}, ${s.pr} would ${e[0]} ${er}.`,c[2],[`would ${c[0]}`,`will ${c[0]}`,vp(c,s),`had ${c[3]}`],CE2,{hint:`(${c[0]})`});
    return MC(`If ${s.m} ${c[2]} ${cr}, ${s.pr} ___ ${er}.`,`would ${e[0]}`,[`will ${e[0]}`,`would have ${e[3]}`,e[2]],CE2,{hint:`(${e[0]})`});}
  const CE3='Điều kiện loại 3 (không có thật ở quá khứ): If + had + V3, would have + V3.';
  if(ifm)return MC(`If ${s.m} ___ ${cr}, ${s.pr} would have ${e[3]} ${er} yesterday.`,`had ${c[3]}`,[c[2],`would have ${c[3]}`,`has ${c[3]}`,`would ${c[0]}`],CE3,{hint:`(${c[0]})`});
  return MC(`If ${s.m} had ${c[3]} ${cr}, ${s.pr} ___ ${er} yesterday.`,`would have ${e[3]}`,[`would ${e[0]}`,`will have ${e[3]}`,`had ${e[3]}`,`would had ${e[3]}`],CE3,{hint:`(${e[0]})`});};
G['zero-first-conditional']=()=>cond(rnd(3)===0?0:1);
G['second-conditional']=()=>cond(2);
G['third-conditional']=()=>cond(3);
const MIX=[['If {m} had saved more money, {pr} ___ richer now.','would be',['would have been','will be','was']],['If {m} had taken that job, {pr} ___ in Paris now.','would live',['would have lived','will live','lived']],['If {m} had listened to the doctor, {pr} ___ healthier today.','would be',['would have been','will be','is']],['If {m} had learned English earlier, {pr} ___ fluent now.','would be',['would have been','will be','was']],['If {m} had gone to bed earlier, {pr} ___ so tired this morning.',"wouldn't be",["wouldn't have been","won't be","isn't"]],['If {m} had studied medicine, {pr} ___ a doctor now.','would be',['would have been','will be','was']],['If {m} were more careful, {pr} ___ the vase yesterday.',"wouldn't have broken",["wouldn't break","won't break","hadn't broken"]],["If {m} weren't so shy, {pr} ___ to the party last night.",'would have gone',['would go','will go','had gone']],['If {m} were a better singer, {pr} ___ the contest last year.','would have won',['would win','will win','had won']],['If {m} were taller, {pr} ___ in the basketball team last season.','would have played',['would play','will play','had played']],["If {m} hadn't lost the keys, {pr} ___ stuck outside now.","wouldn't be",["wouldn't have been","won't be","isn't"]],['If {m} had accepted the offer, {pr} ___ much more money these days.','would earn',['would have earned','will earn','earned']]];
G['mixed-conditionals']=()=>{const s=subj(x=>x.w!=='You'),[st,a,w]=pick(MIX);return MC(st.replace('{m}',s.m).replace('{pr}',s.pr),a,w,'Điều kiện hỗn hợp: If + quá khứ hoàn thành → would + V (kết quả ở hiện tại); If + quá khứ đơn → would have + V3 (kết quả ở quá khứ).');};
/* ---- bị động ---- */
const PASS=[['This bridge',0,'build'],['These cars',1,'make'],['English',0,'speak'],['The windows',1,'clean'],['The letter',0,'send'],['Rice',0,'grow'],['These shirts',1,'wash'],['The report',0,'write'],['The cake',0,'bake'],['These houses',1,'paint'],['The songs',1,'sing'],['The old car',0,'sell'],['The bill',0,'pay'],['The thief',0,'catch'],['My phone',0,'break'],['The keys',1,'find']];
const PM={pr:['every day','every year','in this factory','in many countries'],pa:['yesterday','last year','in 1995','two weeks ago'],fu:['tomorrow','next week','next month','next year']};
G['passive-basic']=()=>{const [np,pl,k]=pick(PASS),f=VD[k],tn=pick(['pr','pa','fu']),pp=f[3],b=pl?'are':'is',bo=pl?'is':'are',pb=pl?'were':'was',pbo=pl?'was':'were';
  const ans=tn==='pr'?`${b} ${pp}`:tn==='pa'?`${pb} ${pp}`:`will be ${pp}`;
  const pool=[`${tn==='pr'?bo:tn==='pa'?pbo:'will'} ${tn==='fu'?'be ':''}${pp}`,tn==='pr'?`${b} ${f[0]}`:tn==='pa'?`${pb} ${f[0]}`:`will ${pp}`,tn!=='pr'?`${b} ${pp}`:`${pb} ${pp}`,tn!=='fu'?`will be ${pp}`:`${pb} ${pp}`,f[2]];
  return MC(`${np} ___ ${pick(PM[tn])}.`,ans,pool,'Bị động: be + V3 — hiện tại: am/is/are + V3; quá khứ: was/were + V3; tương lai: will be + V3.',{hint:`(${f[0]})`});};
G['passive-advanced']=()=>{const [np,pl,k]=pick(PASS),f=VD[k],t=rnd(4);
  if(t===0)return MC(`${np} ${pl?'are':'is'} ___ right now.`,`being ${f[3]}`,[f[3],`been ${f[3]}`,`be ${f[3]}`,f[4]],'Bị động tiếp diễn: am/is/are + being + V3.',{hint:`(${f[0]})`});
  if(t===1)return MC(`${np} ${pl?'have':'has'} already ___.`,`been ${f[3]}`,[f[3],`being ${f[3]}`,`be ${f[3]}`],'Bị động hoàn thành: have/has + been + V3.',{hint:`(${f[0]})`});
  if(t===2){const m=pick(['should','must','can','will','might']);return MC(`${np} ${m} ___ before Friday.`,`be ${f[3]}`,[f[3],`being ${f[3]}`,`been ${f[3]}`],'Bị động với động từ khuyết thiếu: modal + be + V3.',{hint:`(${f[0]})`});}
  const [n,v]=pick([['car','repair'],['hair','cut'],['house','paint'],['phone','fix'],['laptop','repair'],['windows','clean'],['teeth','check']]),g=VD[v];
  return MC(`I had my ${n} ___ ${pick(PAST_T)}.`,g[3],[g[0],g[4],`to ${g[0]}`,g[1]],'Thể sai khiến: have + vật + V3 (nhờ ai làm gì cho mình).',{hint:`(${g[0]})`});};
/* ---- tường thuật ---- */
const TW=[['"I\'ll finish it tomorrow."','He said he would finish it ___.','the next day',['tomorrow','yesterday','the day before']],['"I saw her yesterday."','She said she had seen her ___.','the day before',['yesterday','tomorrow','the next day']],['"I am busy now."','He said he was busy ___.','then',['now','today','tomorrow']],['"I live here."','She said she lived ___.','there',['here','now','this']],['"I like this song."','He said he liked ___ song.','that',['this','these','those']],['"We will leave next week."','They said they would leave ___.','the following week',['next week','last week','the week before']]];
G['reported-statements']=()=>{const nm=pick(NM),[N,pr]=nm,a=A(),f=a.f,o=a.o,t=rnd(7),e='Tường thuật: lùi một thì (hiện tại đơn → quá khứ đơn; tiếp diễn → quá khứ tiếp diễn; quá khứ đơn/hiện tại hoàn thành → quá khứ hoàn thành; will → would; can → could), đổi đại từ và trạng từ thời gian.';
  const pre=d=>`${d} ${N} said. → ${N} said (that) ${pr} `;
  if(t===0)return MC(`${pre(`"I ${f[0]} ${o} every day,"`)}___ ${o} every day.`,f[2],[f[1],f[0],`was ${f[4]}`,`has ${f[3]}`],e,{hint:`(${f[0]})`});
  if(t===1)return MC(`${pre(`"I am ${f[4]} ${o} now,"`)}___ ${o} then.`,`was ${f[4]}`,[`is ${f[4]}`,`am ${f[4]}`,f[2],`has been ${f[4]}`],e,{hint:`(${f[0]})`});
  if(t===2)return MC(`${pre(`"I ${f[2]} ${o} yesterday,"`)}___ ${o} the day before.`,`had ${f[3]}`,[f[1],`has ${f[3]}`,`will ${f[0]}`,`was ${f[4]}`],e,{hint:`(${f[0]})`});
  if(t===3)return MC(`${pre(`"I have ${f[3]} ${o} already,"`)}___ ${o} already.`,`had ${f[3]}`,[`has ${f[3]}`,`have ${f[3]}`,f[1],`will have ${f[3]}`],e,{hint:`(${f[0]})`});
  if(t===4)return MC(`${pre(`"I will ${f[0]} ${o} tomorrow,"`)}___ ${o} the next day.`,`would ${f[0]}`,[`will ${f[0]}`,`would ${f[1]}`,f[1],`will have ${f[3]}`],e,{hint:`(${f[0]})`});
  if(t===5)return MC(`${pre(`"I can ${f[0]} ${o},"`)}___ ${o}.`,`could ${f[0]}`,[`can ${f[0]}`,`cans ${f[0]}`,`could to ${f[0]}`,`was can ${f[0]}`],e,{hint:`(${f[0]})`});
  const [d,st,a2,w]=pick(TW);return MC(`${d} → ${st}`,a2,w,e);};
/* ---- mệnh đề quan hệ ---- */
G['relative-clauses-defining']=()=>{const t=rnd(4),o=['who','which','where','whose'],e='who = người; which/that = vật; where = nơi chốn; whose = sở hữu (whose + danh từ).';
  if(t===0)return MC(`The ${pick(['woman','man','girl','boy','teacher','doctor','neighbour','student'])} ___ ${pick(['lives next door is a nurse','works at the bank is my aunt','helped me yesterday was very kind','called me this morning is my teacher','sits next to me in class is from Canada'])}.`,'who',o.filter(x=>x!=='who'),e);
  if(t===1)return MC(`The ${pick(['book','phone','bag','jacket','laptop','watch','camera'])} ___ ${pick(['is on the table is mine','I bought yesterday was very expensive','my father gave me is old','broke yesterday was a gift'])}.`,'which',o.filter(x=>x!=='which'),e,{alt:['that']});
  if(t===2){const [n,c]=pick([['town','I was born is very small'],['restaurant','we had dinner last night was excellent'],['school','my sister studies is near here'],['hotel','we stayed in Da Nang was clean'],['village','my grandparents live is very quiet'],['café','we first met has closed'],['city','she grew up is huge'],['park','we play football is closed']]);return MC(`The ${n} ___ ${c}.`,'where',o.filter(x=>x!=='where'),e);}
  const [p,c]=pick([['girl','bag was stolen is crying'],['man','car broke down called a taxi'],['teacher','class I joined is from Canada'],['boy','phone fell in the water was upset'],['woman','dog barked all night apologised'],['student','project won the prize is my cousin']]);return MC(`The ${p} ___ ${c}.`,'whose',o.filter(x=>x!=='whose'),e);};
G['gerund-vs-infinitive']=()=>{if(rnd(3)){return gi(9,12)();}
  const M=[['I was tired, so I stopped ___ a coffee on my way home.','to buy',['buying','buy','bought'],'stop + to V = dừng lại để làm gì; stop + V-ing = ngừng hẳn việc đang làm.'],['He stopped ___ ten years ago and is much healthier now.','smoking',['to smoke','smoke','smoked'],'stop + V-ing = ngừng hẳn một thói quen.'],['Remember ___ the door before you leave.','to lock',['locking','lock','locked'],'remember + to V = nhớ phải làm; remember + V-ing = nhớ đã làm.'],["I remember ___ the door; I'm sure I did.",'locking',['to lock','lock','locked'],'remember + V-ing = nhớ là đã làm gì.'],['She forgot ___ her keys, so she could not get in.','to bring',['bringing','bring','brought'],'forget + to V = quên không làm; forget + V-ing = quên đã làm.'],["I'll never forget ___ the sea for the first time.",'seeing',['to see','see','saw'],'forget + V-ing (never forget) = không quên một trải nghiệm đã xảy ra.'],['I tried ___ the window to let in some air, but it was stuck.','to open',['opening','open','opened'],'try + to V = cố gắng làm (có thể không được); try + V-ing = thử làm xem sao.'],['He regrets ___ you that the flight is cancelled.','to tell',['telling','tell','told'],'regret + to V = tiếc phải thông báo; regret + V-ing = hối tiếc đã làm.'],['If you want better sleep, try ___ coffee after 3 p.m.','avoiding',['to avoid','avoid','avoided'],'try + V-ing = thử một biện pháp xem có hiệu quả không.']];
  const [st,a,w,e]=pick(M);return MC(st,a,w,e);};
const MD=[['{N} has been running for two hours. {P} ___ be tired.','must'],['{N} has lived in London for ten years. {P} ___ know the city very well.','must'],['{N} got 100% in every test. {P} ___ be very clever.','must'],['{N} is in Hanoi this week, so {P} ___ be at the party tonight.',"can't"],['{N} has just eaten a huge lunch. {P} ___ be hungry.',"can't"],['{N} is only five years old. {P} ___ be a doctor.',"can't"],["I'm not sure where {N} is. {P} ___ be at the library.",'might'],["{N} hasn't answered the phone. {P} ___ be in a meeting, but I don't know.",'might']],
 MP=[['The ground is wet. It ___ rained last night.','must have'],['I saw {N} at school all day yesterday, so {P} ___ been at the beach.',"can't have"],["I'm not sure why {N} is late. {P} ___ missed the bus.",'might have'],['The window is broken and the door is open. Someone ___ broken in.','must have'],['{N} was with me all evening, so {P} ___ sent that message.',"can't have"]];
G['modals-deduction']=()=>{const [N,pr]=pick(NM),past=rnd(3)===0,[st,a]=pick(past?MP:MD),rep=x=>x.replace(/{N}/g,N).replace(/{P}/g,cap(pr)).replace(/\b(so|and|but|because|while|if) (He|She|They)\b/g,(m,w,p)=>w+' '+p.toLowerCase());
  const all=past?['must have',"can't have",'might have','should have']:['must',"can't",'might',"mustn't"];
  return MC(rep(st),a,all.filter(x=>x!==a),'must = gần như chắc chắn là đúng; can\'t = gần như chắc chắn là không; might/may/could = có thể (không chắc). Quá khứ: modal + have + V3.',{n:3,mcOnly:true});};
G['question-tags']=()=>{const s=subj(),a=A(),f=a.f,t=rnd(5),pr=s.pr==='I'?'I':s.pr,au=s.s3?'does':'do',c=pick(['tired','busy','late','at home','happy']),e='Câu hỏi đuôi: câu khẳng định → đuôi phủ định; câu phủ định → đuôi khẳng định; dùng cùng trợ động từ/to be. (I am → aren\'t I?)',pr2=pr;
  const wrongPr=pick(['he','she','they','we','you','it'].filter(x=>x!==pr));
  if(t===0){const ans=s.be==='am'?"aren't I":`${s.be}n't ${pr2}`;return MC(`${s.w} ${s.be} ${c}, ___?`,ans,[`${s.be} ${pr2}`,`${s.be==='is'?'are':'is'}n't ${pr2}`,`${s.be}n't ${wrongPr}`],e,{mcOnly:true});}
  if(t===1){const ans=s.be==='am'?'am I':`${s.be} ${pr2}`;return MC(`${s.w} ${s.be==='am'?"'m not":s.be+"n't"} ${c}, ___?`.replace(`${s.w} 'm not`,"I'm not"),ans,[`${s.be}n't ${pr2}`,`${s.be==='is'?'are':'is'} ${pr2}`,`${s.be} ${wrongPr}`],e,{mcOnly:true});}
  if(t===2)return MC(`${s.w} ${vp(f,s)} ${a.o}, ___?`,`${au}n't ${pr2}`,[`${au} ${pr2}`,`${s.s3?'do':'does'}n't ${pr2}`,`${au}n't ${wrongPr}`],e,{mcOnly:true});
  if(t===3)return MC(`${s.w} ${s.s3?"doesn't":"don't"} ${f[0]} ${a.o}, ___?`,`${au} ${pr2}`,[`${au}n't ${pr2}`,`${s.s3?'do':'does'} ${pr2}`,`${au} ${wrongPr}`],e,{mcOnly:true});
  return MC(`${s.w} ${f[2]} ${a.o} ${pick(PAST_T)}, ___?`,`didn't ${pr2}`,[`did ${pr2}`,`${au}n't ${pr2}`,`didn't ${wrongPr}`],e,{mcOnly:true});};
G['future-continuous']=()=>{const s=subj(),a=A(),f=a.f;
  return MC(`${pick(['This time tomorrow','At 8 p.m. tomorrow','At noon next Sunday'])}, ${s.m} ___ ${a.o}.`,`will be ${f[4]}`,[`will have ${f[3]}`,f[1],f[2],`will be ${f[0]}`],'Tương lai tiếp diễn: will be + V-ing — hành động đang diễn ra tại một thời điểm xác định trong tương lai.',{hint:`(${f[0]})`});};
G['quantifiers']=()=>{const c=rnd(2),pos=rnd(2);
  const C=[['eggs','make an omelette'],['apples','make an apple pie'],['tickets','go to the show'],['books','read on the trip']],U=[['milk','make pancakes'],['money','buy a new bike'],['time','go for a walk'],['sugar','bake a cake']];
  const [n,act]=pick(c?C:U),ans=c?(pos?'a few':'few'):(pos?'a little':'little');
  return MC(`We have ___ ${n}, so we ${pos?'can':"can't"} ${act}.`,ans,['a few','few','a little','little'].filter(x=>x!==ans),'a few / a little = một ít (đủ dùng, nghĩa tích cực); few / little = hầu như không có (nghĩa tiêu cực). Few/a few + đếm được; little/a little + không đếm được.');};
G['causative-have-get']=()=>{const a=A(),f=a.f,t=rnd(3),ob=pick(['me','him','her','us','them']),s=subj(x=>x.w==='She'||x.w==='He'||x.w==='My brother'||x.w==='Our teacher');
  if(t===0)return MC(`${s.w} made ${ob} ___ ${a.o}.`,f[0],[f[2],f[4],`to ${f[0]}`],'make / let / have + tân ngữ + V nguyên mẫu (không "to").',{hint:`(${f[0]})`});
  if(t===1)return MC(`${s.w} let ${ob} ___ ${a.o}.`,f[0],[f[2],f[4],`to ${f[0]}`],'make / let / have + tân ngữ + V nguyên mẫu (không "to").',{hint:`(${f[0]})`});
  return MC(`${s.w} got ${ob} ___ ${a.o}.`,`to ${f[0]}`,[f[0],f[4],f[2]],'get + tân ngữ + to V (nhờ/thuyết phục ai làm gì).',{hint:`(${f[0]})`});};
G['wish-if-only']=()=>{const s=subj(x=>x.w!=='You'),t=rnd(2),ifo=rnd(2),lead=ifo?'If only':'I wish';
  if(t===0){const [k,r]=pick([['have','more free time'],['know','the answer'],['live','near the sea'],['speak','French'],['have','a bigger house'],['play','the guitar'],['know','how to cook'],['have','a car']]),f=VD[k];
    return MC(`${lead} ${s.m} ___ ${r}${ifo?'!':'.'}`,f[2],[vp(f,s),`would ${f[0]}`,`will ${f[0]}`,f[3]==='had'?'had had':f[4]],'Ước điều không có thật ở hiện tại: wish/if only + quá khứ đơn.',{hint:`(${f[0]})`});}
  const [k,r]=pick([['study','harder'],['take','that job'],['save','more money'],['listen','to my parents'],['learn','English earlier'],['go','to the party'],['buy','that house'],['tell','the truth']]),f=VD[k];
  return MC(`${lead} ${s.m} ___ ${r}${ifo?'!':'.'}`,`had ${f[3]}`,[f[2],`would have ${f[3]}`,`would ${f[0]}`,`have ${f[3]}`],'Hối tiếc về quá khứ: wish/if only + quá khứ hoàn thành (had + V3).',{hint:`(${f[0]})`});};
return {G,MC,shuf,pick,rnd,cap,uniq,VD};
})();
