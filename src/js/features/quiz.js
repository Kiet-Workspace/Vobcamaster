/**
 * @file Practice tab: vocabulary quizzes (4 modes).
 */
const Q={mode:'en2vi',n:10,list:[],i:0,score:0,wrong:[],answered:false,on:false};
const MODES={en2vi:'Anh → Việt',vi2en:'Việt → Anh',cloze:'Điền từ (chọn)',typed:'Điền từ (gõ)'};
function renderQuizSetup(){
  Q.on=false;
  $('#quiz').innerHTML=`<div class="panel setup"><div><h2 style="font-size:22px;font-weight:800">Luyện tập</h2><p class="en" style="margin-top:2px">Từ bạn trả lời sai sẽ tự động được đưa vào lịch ôn tập.</p></div>
  <div><label>Dạng bài</label><div class="seg" id="qMode">${Object.keys(MODES).map(m=>`<button data-act="qmode" data-m="${m}" class="${Q.mode===m?'on':''}">${MODES[m]}</button>`).join('')}</div></div>
  ${scopeOpts('q')}
  <div><label>Số câu</label><div class="seg" id="qN">${[10,20,30,50].map(n=>`<button data-act="qn" data-n="${n}" class="${Q.n===n?'on':''}">${n}</button>`).join('')}</div></div>
  <div><label>Nguồn từ</label><select class="sel" id="qSrc"><option value="all">Tất cả từ trong phạm vi</option><option value="seen">Chỉ từ đã học</option><option value="fav">Chỉ từ đã lưu</option></select></div>
  <button class="btn pri" data-act="qStart" style="padding:13px">${ic('right')} Bắt đầu</button></div>`;
  $('#qTopic').value=keepScope.quiz[0];$('#qLv').value=keepScope.quiz[1];
  $('#qTopic').onchange=$('#qLv').onchange=()=>keepScope.quiz=[$('#qTopic').value,$('#qLv').value];
}
function distractors(it,n,textOf){
  const same=(BYPOS[it.pos]||[]).filter(x=>x!==it&&Math.abs(x.li-it.li)<=1);
  let c=shuffle(same.length>=8?same:W.filter(x=>x!==it&&(x.pos===it.pos||same.length<3)));
  const seen=new Set([textOf(it).toLowerCase()]),out=[];
  for(const x of c){const t=textOf(x).toLowerCase();if(seen.has(t))continue;seen.add(t);out.push(x);if(out.length>=n)break;}
  return out;
}
function mkQ(it,mode){
  const q={it,mode};
  if(mode==='en2vi'){q.opts=shuffle([it,...distractors(it,3,VM)]).map(x=>({t:VM(x),ok:x===it}));q.title=`<span class="badge lv" style="--lc:${LC[it.lv]}">${it.lv}</span> <span class="badge">${POSN[it.pos]}</span><br>${esc(it.w)}<br><span class="ipa" style="font-weight:600;font-size:.65em">${ipa(it)}</span>`;q.sub='Chọn nghĩa tiếng Việt đúng';}
  else if(mode==='vi2en'){q.opts=shuffle([it,...distractors(it,3,x=>x.w)]).map(x=>({t:x.w,ok:x===it}));q.title=esc(VM(it));q.sub=EN?'Chọn từ/cụm từ tiếng Anh tương ứng':'Chọn từ/cụm từ tiếng Anh tương ứng · '+esc(it.en);}
  else{
    const start=it.ex.indexOf(it.f)===0;
    const fix=s=>start?s.charAt(0).toUpperCase()+s.slice(1):(s==='I'?s:s.charAt(0).toLowerCase()+s.slice(1));
    q.sentence=it.ex.replace(it.f,'\u0000');
    q.answer=it.f;q.sub='Nghĩa: '+VM(it);
    if(mode==='cloze')q.opts=shuffle([it,...distractors(it,3,x=>x.f)]).map(x=>({t:x===it?it.f:fix(x.f),ok:x===it}));
  }
  return q;
}
function startQuiz(){
  const src=$('#qSrc').value;let pool=scope('q');
  if(src==='seen')pool=pool.filter(x=>P.w[x.k]);if(src==='fav')pool=pool.filter(x=>P.fav[x.k]);
  pool=pool.filter(x=>x.ex.indexOf(x.f)>=0);
  if(pool.length<4){toast('Cần ít nhất 4 từ trong phạm vi đã chọn');return;}
  Q.list=shuffle(pool).slice(0,Math.min(Q.n,pool.length)).map(x=>mkQ(x,Q.mode));Q.i=0;Q.score=0;Q.wrong=[];Q.on=true;renderQ();
}
function renderQ(){
  const el=$('#quiz');
  if(Q.i>=Q.list.length){Q.on=false;const pct=Math.round(Q.score/Q.list.length*100);
    el.innerHTML=`<div class="panel res"><div class="trophy">${ic('trophy')}</div><h3 style="font-size:24px;font-weight:800">Hoàn thành!</h3><p>Bạn đúng <b style="color:var(--brand)">${Q.score}/${Q.list.length}</b> câu (${pct}%).</p>
    ${Q.wrong.length?`<div class="meta">Cần ôn lại (đã thêm vào lịch ôn)</div><div class="wrong-list">${Q.wrong.map(w=>`<div><b>${esc(w.w)}</b><span>${esc(VM(w))}</span></div>`).join('')}</div><button class="btn" data-act="saveWrong">${ic('star')} Lưu các từ sai</button>`:'<p>Tuyệt vời, không sai câu nào!</p>'}
    <div class="tools"><button class="btn pri" data-act="qAgain">${ic('redo')} Làm lại</button><button class="btn" data-act="qBack">Đổi thiết lập</button></div></div>`;return;}
  const q=Q.list[Q.i];Q.answered=false;let body='';
  if(q.mode==='cloze'||q.mode==='typed'){
    const parts=q.sentence.split('\u0000');
    body=`<div class="ex">${esc(parts[0])}<span class="blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>${esc(parts[1]||'')}</div>`;
  }else body=`<h3>${q.title}</h3>`;
  let inp;
  if(q.mode==='typed')inp=`<div class="typed" id="tf"><input id="ti" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ đáp án (bắt đầu bằng “${esc(q.answer.charAt(0))}”, ${q.answer.length} ký tự)"><button class="btn pri" data-act="tcheck">Kiểm tra</button></div>`;
  else inp=`<div class="opts">${q.opts.map((o,k)=>`<button class="opt" data-act="ans" data-i="${k}"><kbd>${k+1}</kbd><span>${esc(o.t)}</span></button>`).join('')}</div>`;
  el.innerHTML=`<div class="q-top"><div><span class="meta">Điểm</span><div class="score" id="sc">${Q.score} / ${Q.list.length}</div></div><span class="meta">Câu ${Q.i+1} / ${Q.list.length}</span></div>
  <div class="prog"><i style="width:${Q.i/Q.list.length*100}%"></i></div>
  <div class="panel"><div class="q-box">${body}<p class="en">${q.sub}</p></div>${inp}<div id="qfb"></div><div id="qNext" style="margin-top:14px;text-align:right" hidden><button class="btn pri" data-act="qnext">Câu tiếp ${ic('right')}</button></div></div>`;
  if(q.mode==='typed'){$('#ti').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();answerTyped($('#ti').value);}};$('#ti').focus();}
}
function finishQ(ok,q){
  Q.answered=true;if(ok)Q.score++;else{Q.wrong.push(q.it);const t=today();const r=P.w[q.it.k]||(P.w[q.it.k]={b:0,d:t,s:0,x:0});r.b=Math.min(r.b,1)||1;r.d=t;r.x++;save();updDue();}
  bumpDay(false);save();$('#sc').textContent=`${Q.score} / ${Q.list.length}`;
  $('#qfb').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?'Chính xác!':'Chưa đúng'}</b><span><b>${esc(q.it.w)}</b> <span class="ipa">${ipa(q.it)}</span> — ${esc(VM(q.it))}</span><span class="en">${hlEx(q.it)}</span></div>`;
  $('#qNext').hidden=false;
}
function answer(i){
  if(Q.answered)return;const q=Q.list[Q.i];if(!q.opts||!q.opts[i])return;
  $$('.opt').forEach((b,k)=>{b.disabled=true;if(q.opts[k].ok)b.classList.add('ok');else if(k===i)b.classList.add('bad');});
  finishQ(q.opts[i].ok,q);
}
function answerTyped(v){
  if(Q.answered)return;const q=Q.list[Q.i];const n=s=>s.trim().toLowerCase().replace(/\s+/g,' ');
  const ok=n(v)===n(q.answer)||n(v)===q.it.k;const inp=$('#ti');inp.disabled=true;inp.classList.add(ok?'ok':'bad');finishQ(ok,q);
}
