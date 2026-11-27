/**
 * @file Idioms & Slang tab: situation-based bank with real examples/dialogues, filters, saved/mastered marks and a fill-in quiz.
 */
const IDI=VM_DATA.idioms.map(x=>({...x,k:'i'+x.id,hay:norm([x.p,x.vi,x.en,x.form,x.ex.map(e=>e[0]).join(' ')].join(' '))}));
const SITS=[['work','Công việc & văn phòng'],['chat','Trò chuyện & xã giao'],['money','Tiền bạc & mua sắm'],['feel','Cảm xúc & tâm trạng'],['win','Thành công & thất bại'],['love','Tình yêu & các mối quan hệ'],['opin','Ý kiến, đồng ý & phản đối'],['prob','Rắc rối & khó khăn'],['online','Mạng xã hội & Gen Z'],['food','Ăn uống & đi chơi'],['time','Thời gian & nỗ lực'],['react','Phản ứng & bất ngờ']];
const SIT_N=Object.fromEntries(SITS);
const REG_L={formal:'Trang trọng',neutral:'Trung tính',informal:'Thân mật',vulgar:'Thô tục'};
const TYPE_L={idiom:'Thành ngữ',slang:'Slang'};
const RG_L={us:'US',uk:'UK',au:'AU'};
const I={sit:'ALL',type:'ALL',reg:'ALL',saved:false,q:'',quiz:null};

/** Wraps the first occurrence of `form` inside `s` with <mark>. */
function idHL(s,form){const i=s.toLowerCase().indexOf(String(form).toLowerCase());if(i<0)return esc(s);return esc(s.slice(0,i))+'<mark>'+esc(s.slice(i,i+form.length))+'</mark>'+esc(s.slice(i+form.length));}
function idFilter(){
  const toks=norm(I.q).split(/\s+/).filter(Boolean);
  return IDI.filter(x=>(I.sit==='ALL'||x.sit===I.sit)&&(I.type==='ALL'||x.t===I.type)&&(I.reg==='ALL'||x.reg===I.reg)&&(!I.saved||P.idi.fav[x.k])&&toks.every(t=>x.hay.includes(t)));
}
function idCard(x){
  const f=!!P.idi.fav[x.k],kn=!!P.idi.known[x.k];
  const dlg=x.dlg.map(d=>`<div><span>${idHL(d[0],x.form)}</span><small class="vi">${esc(d[1])}</small></div>`).join('');
  const more=x.ex.slice(1).map(e=>`<div class="ex">${idHL(e[0],x.form)}<small class="vi">${esc(e[1])}</small></div>`).join('');
  return `<article class="card idc" style="--lc:${LC[x.lv]}">
  <div class="card-h"><div><h3>${esc(x.p)}</h3><div class="tags">${lvBadge(x)}<span class="badge ${x.t==='slang'?'new':'learn'}">${TYPE_L[x.t]}</span><span class="badge">${REG_L[x.reg]}</span>${RG_L[x.rg]?`<span class="badge">${RG_L[x.rg]}</span>`:''}</div></div>
  <div style="display:flex"><button class="ib${f?' on':''}" data-act="ifav" data-k="${x.k}" aria-label="Lưu">${ic('star')}</button></div></div>
  <div class="mv"><div class="vi">${esc(x.vi)}</div><div class="en">${esc(x.en)}</div></div>
  <div class="ex mv">${idHL(x.ex[0][0],x.form)}<small class="vi">${esc(x.ex[0][1])}</small></div>
  <details class="more"><summary>Ví dụ &amp; hội thoại</summary>${more}<div class="dlg">${dlg}</div><p class="note">${esc(x.note[EN?'en':'vi'])}</p></details>
  <div class="acts"><small>${SIT_N[x.sit]}</small><button class="mini${kn?' on':''}" data-act="iknown" data-k="${x.k}">${kn?ic('check')+' ':''}Đã thuộc</button></div></article>`;
}
function idStats(){
  const kn=IDI.filter(x=>P.idi.known[x.k]).length,fv=IDI.filter(x=>P.idi.fav[x.k]).length;
  $('#iStats').innerHTML=`<span><b>${IDI.length}</b> mục</span><span><b>${fv}</b> đã lưu</span><span><b>${kn}</b> đã thuộc</span>`;
}
function renderIdi(){
  if(I.quiz){renderIQ();return;}
  $('#iBrowse').hidden=false;$('#iQuiz').hidden=true;
  const cnt={};IDI.forEach(x=>cnt[x.sit]=(cnt[x.sit]||0)+1);
  $('#iSit').innerHTML=`<button class="chip${I.sit==='ALL'?' on':''}" data-act="isit" data-v="ALL">Mọi tình huống<small>${IDI.length}</small></button>`+SITS.map(([id,n])=>`<button class="chip${I.sit===id?' on':''}" data-act="isit" data-v="${id}">${n}<small>${cnt[id]||0}</small></button>`).join('');
  const sel=(id,cur,opts)=>{const e=$(id);if(!e.options.length)e.innerHTML=opts.map(([v,t])=>`<option value="${v}">${t}</option>`).join('');e.value=cur;};
  sel('#iType',I.type,[['ALL','Mọi loại'],['idiom','Thành ngữ'],['slang','Slang']]);
  sel('#iReg',I.reg,[['ALL','Mọi sắc thái'],['neutral','Trung tính'],['informal','Thân mật'],['formal','Trang trọng']]);
  const l=idFilter();
  $('#iCount').textContent=`${l.length} / ${IDI.length} mục`.replace(/^(\d+) \/ (\d+) mục$/,'Hiển thị $1 / $2 mục');
  $('#tgSaved').className='tog'+(I.saved?' on':'');$('#tgSaved').innerHTML=`${ic('star')} Đã lưu (${IDI.filter(x=>P.idi.fav[x.k]).length})`;
  idStats();
  $('#iList').innerHTML=l.length?l.map(idCard).join(''):'<div class="empty"><h3>Không tìm thấy mục phù hợp</h3><p>Thử từ khóa khác hoặc bỏ bớt bộ lọc.</p></div>';
}
/* ---------- Quiz: fill the blank with the right expression ---------- */
function startIQ(){
  const pool=idFilter();
  if(pool.length<4){toast('Cần ít nhất 4 mục để làm quiz');return;}
  const picks=shuffle(pool).slice(0,10);
  I.quiz={list:picks.map(x=>{
    const i=x.ex[0][0].toLowerCase().indexOf(x.form.toLowerCase());
    const same=shuffle(IDI.filter(y=>y!==x&&y.sit===x.sit&&y.t===x.t));
    const rest=shuffle(IDI.filter(y=>y!==x&&!same.includes(y)));
    const wrong=[...same,...rest].filter((y,k,a)=>a.findIndex(z=>z.p===y.p)===k).slice(0,3);
    return {it:x,before:x.ex[0][0].slice(0,i),after:x.ex[0][0].slice(i+x.form.length),opts:shuffle([x,...wrong]).map(y=>({t:y.p,ok:y===x}))};
  }),i:0,score:0,answered:false};
  renderIQ();window.scrollTo({top:0});
}
function renderIQ(){
  const Z=I.quiz;$('#iBrowse').hidden=true;const el=$('#iQuiz');el.hidden=false;
  if(Z.i>=Z.list.length){
    const n=Z.list.length,p=Math.round(Z.score/n*100);
    el.innerHTML=`<div class="panel" style="text-align:center"><h2>Hoàn thành!</h2><p class="en" style="margin:10px 0 18px">Bạn đúng <b>${Z.score}/${n}</b> câu (${p}%).</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button class="btn pri" data-act="iquiz">${ic('redo')} Làm lại</button><button class="btn" data-act="iback">Quay lại danh sách</button></div></div>`;
    bumpDay(false);save();return;
  }
  const q=Z.list[Z.i];Z.answered=false;
  el.innerHTML=`<div class="q-top"><div><span class="meta">Điểm</span><div class="score" id="isc">${Z.score} / ${Z.list.length}</div></div><span class="meta">Câu ${Z.i+1} / ${Z.list.length}</span></div>
  <div class="prog"><i style="width:${Z.i/Z.list.length*100}%"></i></div>
  <div class="panel"><div class="q-box"><div class="ex">${esc(q.before)}<span class="blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>${esc(q.after)}</div><p class="vi">${esc(q.it.ex[0][1])}</p><p class="en">Chọn cụm từ phù hợp nhất</p></div>
  <div class="opts">${q.opts.map((o,k)=>`<button class="opt" data-act="iqans" data-i="${k}"><kbd>${k+1}</kbd><span>${esc(o.t)}</span></button>`).join('')}</div>
  <div id="iqfb"></div><div id="iqNext" style="margin-top:14px;text-align:right" hidden><button class="btn pri" data-act="iqnext">Câu tiếp ${ic('right')}</button></div><div style="margin-top:10px"><button class="mini" data-act="iback">Thoát quiz</button></div></div>`;
}
function iqAnswer(i){
  const Z=I.quiz;if(!Z||Z.answered)return;const q=Z.list[Z.i];if(!q.opts[i])return;Z.answered=true;
  const ok=q.opts[i].ok;if(ok)Z.score++;
  $$('#iQuiz .opt').forEach((b,k)=>{b.disabled=true;if(q.opts[k].ok)b.classList.add('ok');else if(k===i)b.classList.add('bad');});
  $('#isc').textContent=`${Z.score} / ${Z.list.length}`;
  $('#iqfb').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?'Chính xác!':'Chưa đúng'}</b><span><b>${esc(q.it.p)}</b> — <span class="vi">${esc(q.it.vi)} · </span>${esc(q.it.en)}</span><span class="en">${idHL(q.it.ex[0][0],q.it.form)}</span></div>`;
  $('#iqNext').hidden=false;
}
