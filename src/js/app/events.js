/**
 * @file Tab navigation, delegated click handler and keyboard shortcuts.
 */
let tab='dict';
function setTab(t){
  tab=t;['dict','study','quiz','story','gram','idi','ex','stats'].forEach(x=>$('#v-'+x).hidden=x!==t);
  $$('.tab').forEach(b=>b.classList.toggle('on',b.dataset.tab===t));window.scrollTo({top:0});
  if(t==='study'&&!S.on&&!S.done)renderStudySetup();if(t==='study'&&S.done)renderStudySetup();
  if(t==='quiz'&&!Q.on)renderQuizSetup();
  if(t==='story'&&!STY.sc)renderStorySetup();
  if(t==='gram')renderGram();
  if(t==='idi')renderIdi();
  if(t==='ex'&&!X.on)renderExSetup();
  if(t==='stats')renderStats();
  if(t==='dict'){renderHero();apply();}
}
function setTheme(t){document.documentElement.dataset.theme=t;store.set('vm_theme',t);$('#themeBtn').innerHTML=ic(t==='dark'?'sun':'moon');}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');if(!el)return;const a=el.dataset.act;
  switch(a){
    case 'tab':setTab(el.dataset.tab);break;
    case 'lang':{const nl=EN?'vi':'en';store.set('vm_lang',nl);try{location.hash='lang='+nl;}catch(e){}let ok=store.get('vm_lang')===nl;try{window.name='vm_lang='+nl+(ok?'':'|'+JSON.stringify(P));}catch(e){}location.reload();break;}
    case 'theme':setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');break;
    case 'lv':D.lv=el.dataset.v;renderLv();apply();break;
    case 'favOnly':D.fav=!D.fav;renderToggles();apply();break;
    case 'veil':D.veil=!D.veil;renderToggles();paint();break;
    case 'peek':el.classList.toggle('open');break;
    case 'clear':D.q='';$('#q').value='';el.hidden=true;apply();$('#q').focus();break;
    case 'resetF':D.lv='ALL';D.t='ALL';D.pos='ALL';D.st='ALL';D.fav=false;D.q='';$('#q').value='';$('#clr').hidden=true;$('#fTopic').value='ALL';$('#fPos').value='ALL';$('#fSt').value='ALL';renderLv();renderToggles();apply();break;
    case 'shuffleList':D.list=shuffle(D.list);paint();break;
    case 'fav':{const k=el.dataset.k;if(P.fav[k]){delete P.fav[k];}else P.fav[k]=1;save();el.classList.toggle('on',!!P.fav[k]);renderToggles();if(D.fav&&!P.fav[k])apply();toast(P.fav[k]?'Đã lưu':'Đã bỏ lưu');break;}
    case 'known':{const k=el.dataset.k;P.w[k]={b:5,d:today()+IV[5],s:1,x:0};save();bumpDay(true);save();renderHero();updDue();const c=el.closest('.card');if(D.st==='ALL'&&D.lv!=='x'){const bd=c.querySelector('.badge.new,.badge.learn');if(bd){bd.className='badge done';bd.textContent=ST_L.done;}el.remove();}else apply();toast('Đã đánh dấu thuộc');break;}
    case 'sStart':startStudy();break;
    case 'sMore':startStudy(10);break;
    case 'sBack':S.done=false;renderStudySetup();break;
    case 'flip':flipCard();break;
    case 'rate':rate(+el.dataset.g);break;
    case 'qmode':Q.mode=el.dataset.m;$$('#qMode button').forEach(b=>b.classList.toggle('on',b.dataset.m===Q.mode));break;
    case 'qn':Q.n=+el.dataset.n;$$('#qN button').forEach(b=>b.classList.toggle('on',+b.dataset.n===Q.n));break;
    case 'qStart':startQuiz();break;
    case 'ans':answer(+el.dataset.i);break;
    case 'qnext':Q.i++;renderQ();break;
    case 'qAgain':startQuiz();if(!Q.on)renderQuizSetup();break;
    case 'qBack':renderQuizSetup();break;
    case 'saveWrong':Q.wrong.forEach(w=>P.fav[w.k]=1);save();toast('Đã lưu các từ sai');el.remove();break;
    case 'sgen':startStory(keepS.id);break;
    case 'sgen2':startStory('RND');break;
    case 'sregen':newWords();break;
    case 'sback':renderStorySetup();break;
    case 'wc':el.classList.toggle('open');break;
    case 'suse':{const ta=$('#sTa');if(!ta.value.trim()){ta.value=STY.sc.starter+' ';STY.text=ta.value;updateUsed();}ta.focus();break;}
    case 'smic':toggleMic();break;
    case 'sclear':STY.text='';$('#sTa').value='';updateUsed();$('#sResult').innerHTML='';break;
    case 'sfin':finishStory();break;
    case 'smiss':{STY.missing.forEach(k=>P.fav[k]=1);save();toast('Đã lưu các từ chưa dùng');el.remove();break;}
    case 'scopy':copyText(STY.text);break;
    case 'hcopy':{const h=(P.stories||[]).find(x=>String(x.id)===el.dataset.id);if(h)copyText(h.text);break;}
    case 'hdel':P.stories=(P.stories||[]).filter(x=>String(x.id)!==el.dataset.id);save();renderStorySetup();break;
    case 'glv':G.lv=el.dataset.v;renderGram();break;
    case 'gcat':G.cat=el.dataset.v;renderGram();break;
    case 'isit':I.sit=el.dataset.v;renderIdi();break;
    case 'iclear':I.q='';$('#iq').value='';el.hidden=true;renderIdi();$('#iq').focus();break;
    case 'itog':I.saved=!I.saved;renderIdi();break;
    case 'ifav':{const k=el.dataset.k;if(P.idi.fav[k])delete P.idi.fav[k];else P.idi.fav[k]=1;save();el.classList.toggle('on',!!P.idi.fav[k]);idStats();$('#tgSaved').innerHTML=`${ic('star')} Đã lưu (${IDI.filter(x=>P.idi.fav[x.k]).length})`;if(I.saved&&!P.idi.fav[k])renderIdi();toast(P.idi.fav[k]?'Đã lưu':'Đã bỏ lưu');break;}
    case 'iknown':{const k=el.dataset.k;if(P.idi.known[k])delete P.idi.known[k];else P.idi.known[k]=1;save();el.classList.toggle('on',!!P.idi.known[k]);el.innerHTML=(P.idi.known[k]?ic('check')+' ':'')+'Đã thuộc';idStats();toast(P.idi.known[k]?'Đã đánh dấu thuộc':'Đã bỏ đánh dấu');break;}
    case 'iquiz':startIQ();break;
    case 'iback':I.quiz=null;renderIdi();break;
    case 'iqans':iqAnswer(+el.dataset.i);break;
    case 'iqnext':I.quiz.i++;renderIQ();break;
    case 'gclear':G.q='';$('#gq').value='';el.hidden=true;renderGram();$('#gq').focus();break;
    case 'gReviewed':G.rev=!G.rev;renderGram();break;
    case 'gExpand':$$('#gList details').forEach(d=>d.open=true);break;
    case 'gCollapse':$$('#gList details').forEach(d=>d.open=false);break;
    case 'greview':{e.preventDefault();e.stopPropagation();const id=el.dataset.id;P.gram=P.gram||{};if(P.gram[id])delete P.gram[id];else P.gram[id]=1;save();
      el.classList.toggle('on',!!P.gram[id]);gStats();if(G.rev&&!P.gram[id])renderGram();toast(P.gram[id]?'Đã đánh dấu đã ôn':'Đã bỏ đánh dấu');break;}
    case 'xtopic':{const id=el.dataset.id;X.sel.has(id)?X.sel.delete(id):X.sel.add(id);xSaveSel();renderExSetup();break;}
    case 'xlv':{const ids=XT.filter(g=>g.lv===el.dataset.v).map(g=>g.id),all=ids.every(i=>X.sel.has(i));ids.forEach(i=>all?X.sel.delete(i):X.sel.add(i));xSaveSel();renderExSetup();break;}
    case 'xall':XT.forEach(g=>X.sel.add(g.id));xSaveSel();renderExSetup();break;
    case 'xnone':X.sel.clear();xSaveSel();renderExSetup();break;
    case 'xn':X.n=+el.dataset.n;renderExSetup();break;
    case 'xmode':X.mode=el.dataset.m;renderExSetup();break;
    case 'xstart':case 'xagain':startEx();break;
    case 'xback':renderExSetup();break;
    case 'xans':xAnswer(+el.dataset.i);break;
    case 'xskip':xSkip();break;
    case 'xnext':X.i++;renderX();break;
    case 'xcheck':xTyped($('#xi').value);break;
    case 'tcheck':answerTyped($('#ti').value);break;
    case 'xclear':if(confirm('Xóa lịch sử các câu đã làm? Sau đó các câu cũ có thể xuất hiện lại.')){P.ex.seen=[];EXS=null;save();renderExSetup();toast('Đã xóa lịch sử câu đã làm');}break;
    case 'xtheory':{const id=el.dataset.id;setTab('gram');G.lv='ALL';G.cat='ALL';G.q='';G.rev=false;$('#gq').value='';$('#gclr').hidden=true;renderGram();const d=$('#g-'+id);if(d){d.open=true;d.scrollIntoView({block:'start'});}break;}
    case 'export':{const b=new Blob([JSON.stringify(P)],{type:'application/json'});const u=URL.createObjectURL(b);const x=document.createElement('a');x.href=u;x.download='vocabmaster-tien-do.json';x.click();setTimeout(()=>URL.revokeObjectURL(u),500);break;}
    case 'import':$('#file').click();break;
    case 'reset':if(confirm('Xóa toàn bộ tiến độ học và danh sách đã lưu?')){P={w:{},fav:{},days:{},stories:[],gram:{},ex:exNorm(),set:P.set};X.init=false;X.on=false;save();renderStats();renderHero();updDue();renderToggles();toast('Đã xóa tiến độ');}break;
  }
});
let dT;
$('#q').addEventListener('input',e=>{const v=e.target.value.trim();$('#clr').hidden=!v;clearTimeout(dT);dT=setTimeout(()=>{D.q=v;apply();},90);});
let iT;$('#iq').addEventListener('input',e=>{const v=e.target.value.trim();$('#iclr').hidden=!v;clearTimeout(iT);iT=setTimeout(()=>{I.q=v;renderIdi();},120);});
$('#iType').addEventListener('change',e=>{I.type=e.target.value;renderIdi();});
$('#iReg').addEventListener('change',e=>{I.reg=e.target.value;renderIdi();});
let gT;$('#gq').addEventListener('input',e=>{const v=e.target.value.trim();$('#gclr').hidden=!v;clearTimeout(gT);gT=setTimeout(()=>{G.q=v;renderGram();},120);});
$('#fTopic').onchange=e=>{D.t=e.target.value;apply();};
$('#fPos').onchange=e=>{D.pos=e.target.value;apply();};
$('#fSt').onchange=e=>{D.st=e.target.value;apply();};
document.addEventListener('keydown',e=>{
  const typing=/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName);
  if(e.key==='Escape'&&typing){document.activeElement.blur();return;}
  if(typing){return;}
  if(tab==='dict'&&e.key==='/'){e.preventDefault();$('#q').focus();return;}
  if(tab==='idi'&&I.quiz){if(/^[1-4]$/.test(e.key))iqAnswer(+e.key-1);else if((e.key==='Enter'||e.key===' ')&&I.quiz.answered){e.preventDefault();I.quiz.i++;renderIQ();}return;}
  if(tab==='idi'&&e.key==='/'){e.preventDefault();$('#iq').focus();return;}
  if(tab==='gram'&&e.key==='/'){e.preventDefault();$('#gq').focus();return;}
  if(tab==='study'&&S.on){
    if(e.key===' '){e.preventDefault();flipCard();}
    else if(/^[1-4]$/.test(e.key))rate(+e.key-1);
  }else if(tab==='quiz'&&Q.on){
    if(/^[1-4]$/.test(e.key)&&Q.list[Q.i]&&Q.list[Q.i].opts)answer(+e.key-1);
    else if(e.key==='Enter'&&Q.answered){Q.i++;renderQ();}
  }else if(tab==='ex'&&X.on&&X.list[X.i]){
    if(/^[1-4]$/.test(e.key)&&X.list[X.i].k==='mc')xAnswer(+e.key-1);
    else if(e.key==='Enter'&&X.answered){X.i++;renderX();}
  }
});
