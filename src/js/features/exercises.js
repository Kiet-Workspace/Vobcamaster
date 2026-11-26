/**
 * @file Grammar exercises tab: UI around the EXG generator (no-repeat history).
 */
function exNorm(x){x=x&&typeof x==='object'?x:{};return {seen:Array.isArray(x.seen)?x.seen.slice(-20000):[],n:+x.n||0,ok:+x.ok||0,by:(x.by&&typeof x.by==='object')?x.by:{},sel:Array.isArray(x.sel)?x.sel:[]};}
let EXS=null;
const exSeen=()=>{if(!EXS||EXS.src!==P.ex.seen)EXS={src:P.ex.seen,set:new Set(P.ex.seen)};return EXS;};
const XT=GRAM.filter(g=>EXG.has(g.id));
const XG={};GRAM.forEach(g=>XG[g.id]=g);
const X={init:false,sel:new Set(),n:10,mode:'mc',list:[],i:0,score:0,wrong:[],by:{},answered:false,on:false};
const xSaveSel=()=>{P.ex.sel=[...X.sel];save();};
const XM={mc:'Trắc nghiệm',type:'Tự gõ đáp án',mix:'Hỗn hợp'};
function renderExSetup(){
  X.on=false;
  if(!X.init){X.init=true;P.ex=P.ex||exNorm();(P.ex.sel||[]).forEach(i=>{if(XG[i]&&EXG.has(i))X.sel.add(i);});}
  const n=P.ex.n,pct=n?Math.round(P.ex.ok/n*100):0;
  const grp=LV.map(l=>{const ts=XT.filter(g=>g.lv===l);if(!ts.length)return '';const all=ts.every(g=>X.sel.has(g.id));
    return `<div><div class="xh"><b style="color:${LC[l]}">${l} <span class="hint" style="font-weight:600">· ${ts.length} chủ điểm</span></b><button class="mini" data-act="xlv" data-v="${l}">${all?'Bỏ chọn cấp này':'Chọn cả cấp'}</button></div><div class="xtl">${ts.map(g=>{const b=P.ex.by[g.id];return `<button class="xt${X.sel.has(g.id)?' on':''}" data-act="xtopic" data-id="${esc(g.id)}" title="${esc(g.en)}">${esc(g.vi)}${b&&b.n?`<small>${b.n}</small>`:''}</button>`;}).join('')}</div></div>`;}).join('');
  $('#xr').innerHTML=`<div class="panel setup"><div><h2 style="font-size:22px;font-weight:800">Bài tập ngữ pháp</h2><p class="en" style="margin-top:2px">Mỗi lần bấm “Tạo bài” bạn nhận bộ câu hỏi mới được sinh ngẫu nhiên; câu đã làm sẽ không xuất hiện lại.</p></div>
  <div class="xsum"><span><b>${n}</b> câu đã làm</span><span><b>${pct}%</b> đúng</span><span><b>${exSeen().set.size}</b> câu đã ghi nhớ</span></div>
  <div><label>Số câu</label><div class="seg">${[5,10,15,20,30].map(k=>`<button data-act="xn" data-n="${k}" class="${X.n===k?'on':''}">${k}</button>`).join('')}</div></div>
  <div><label>Dạng bài</label><div class="seg">${Object.keys(XM).map(m=>`<button data-act="xmode" data-m="${m}" class="${X.mode===m?'on':''}">${XM[m]}</button>`).join('')}</div>${X.mode!=='mc'?'<p class="hint" style="margin-top:6px">Chế độ gõ chỉ chấp nhận đáp án đã định sẵn (có thể viết tắt như don’t / do not).</p>':''}</div>
  <div><label>Chọn chủ điểm · đã chọn ${X.sel.size}/${XT.length}</label><div class="tools" style="margin:0 0 4px"><button class="mini" data-act="xall">Chọn tất cả</button><button class="mini" data-act="xnone">Bỏ chọn hết</button></div>${grp}</div>
  <div class="xbar"><button class="btn pri" data-act="xstart">${ic('right')} Tạo bài (${X.n} câu)</button></div>
  <button class="mini" data-act="xclear" style="justify-self:center">Xóa lịch sử câu đã làm</button></div>`;
}
function startEx(){
  if(!X.sel.size){toast('Hãy chọn ít nhất một chủ điểm');return;}
  const ids=shuffle([...X.sel]),tmp=new Set(exSeen().set),dead=new Set();let list=[],k=0;
  while(list.length<X.n&&dead.size<ids.length){const id=ids[k++%ids.length];if(dead.has(id))continue;const q=EXG.make(id,tmp);if(!q){dead.add(id);continue;}tmp.add(q.sig);
    q.k=X.mode==='mix'?(q.mcOnly?'mc':(Math.random()<.5?'mc':'type')):(X.mode==='type'&&!q.mcOnly?'type':'mc');list.push(q);}
  if(!list.length){toast('Các chủ điểm đã chọn đã hết câu mới. Hãy chọn thêm chủ điểm hoặc xóa lịch sử.');return;}
  X.list=shuffle(list);X.i=0;X.score=0;X.wrong=[];X.by={};X.on=true;renderX();
  if(list.length<X.n)toast(`Chỉ còn ${list.length} câu mới cho các chủ điểm đã chọn`);
}
const xParts=q=>q.stem.split('___');
const xFilled=q=>{const p=xParts(q);return esc(p[0])+'<b>'+esc(q.ans)+'</b>'+esc(p[1]||'');};
function renderX(){
  if(X.i>=X.list.length){renderXRes();return;}
  const q=X.list[X.i],g=XG[q.id],p=xParts(q);X.answered=false;
  const hint=(q.k==='type'&&q.hint)?` <span class="xhint">${esc(EXE(q.hint))}</span>`:'';
  const body=`<div class="ex">${esc(p[0])}<span class="blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>${hint}${esc(p[1]||'')}</div>`;
  const inp=q.k==='type'?`<div class="typed" id="xf"><input id="xi" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ phần điền vào chỗ trống"><button class="btn pri" data-act="xcheck">Kiểm tra</button></div><div style="text-align:center;margin-top:8px"><button class="mini" data-act="xskip">Bỏ qua · xem đáp án</button></div>`
   :`<div class="opts">${q.opts.map((o,j)=>`<button class="opt" data-act="xans" data-i="${j}"><kbd>${j+1}</kbd><span>${esc(o)}</span></button>`).join('')}</div>`;
  $('#xr').innerHTML=`<div class="q-top"><div><span class="meta">Điểm</span><div class="score" id="xsc">${X.score} / ${X.list.length}</div></div><span class="meta">Câu ${X.i+1} / ${X.list.length}</span></div>
  <div class="prog"><i style="width:${X.i/X.list.length*100}%"></i></div>
  <div class="panel"><div class="q-box"><div class="xr-top"><span class="badge lv" style="--lc:${LC[g.lv]}">${g.lv}</span><span class="badge">${esc(g.vi)}</span></div>${body}<p class="en">${esc(EXE(q.ins)||(q.k==='type'?'Điền vào chỗ trống':'Chọn đáp án đúng'))}</p></div>${inp}<div id="xfb"></div><div id="xNext" style="margin-top:14px;text-align:right" hidden><button class="btn pri" data-act="xnext">Câu tiếp ${ic('right')}</button></div></div>`;
  if(q.k==='type'){$('#xi').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();xTyped($('#xi').value);}};$('#xi').focus();}
}
function xFinish(ok,q,given){
  X.answered=true;if(ok)X.score++;else X.wrong.push({q,given});
  const b=X.by[q.id]||(X.by[q.id]={n:0,ok:0});b.n++;if(ok)b.ok++;
  const e=exSeen();if(!e.set.has(q.sig)){e.set.add(q.sig);P.ex.seen.push(q.sig);if(P.ex.seen.length>20000){P.ex.seen.splice(0,2000);EXS=null;}}
  P.ex.n++;if(ok)P.ex.ok++;const t=P.ex.by[q.id]||(P.ex.by[q.id]={n:0,ok:0});t.n++;if(ok)t.ok++;bumpDay(false);save();
  $('#xsc').textContent=`${X.score} / ${X.list.length}`;
  $('#xfb').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?'Chính xác!':'Chưa đúng'}</b><span>${xFilled(q)}</span><span class="en">${esc(EXE(q.e))}</span><div><button class="mini" data-act="xtheory" data-id="${esc(q.id)}">Xem lý thuyết: ${esc(XG[q.id].vi)}</button></div></div>`;
  $('#xNext').hidden=false;
}
function xAnswer(i){
  if(X.answered)return;const q=X.list[X.i];if(!q||q.k!=='mc'||q.opts[i]==null)return;
  $$('#xr .opt').forEach((b,k)=>{b.disabled=true;if(q.opts[k]===q.ans)b.classList.add('ok');else if(k===i)b.classList.add('bad');});
  xFinish(q.opts[i]===q.ans,q,q.opts[i]);
}
const xNz=s=>s.toLowerCase().replace(/[’‘`]/g,"'").replace(/\s+/g,' ').trim().replace(/\bcannot\b|\bcan not\b/g,"can't").replace(/\bwill not\b/g,"won't").replace(/\b(do|does|did|is|are|was|were|has|have|had|would|should|could|must|need)\s+not\b/g,"$1n't");
function xTyped(v){
  if(X.answered)return;const q=X.list[X.i],n=xNz(v);if(!n){return;}
  const ok=[q.ans,...(q.alt||[])].some(a=>xNz(a)===n),inp=$('#xi');inp.disabled=true;inp.classList.add(ok?'ok':'bad');xFinish(ok,q,v);
}
function xSkip(){if(X.answered)return;const q=X.list[X.i],inp=$('#xi');if(inp)inp.disabled=true;xFinish(false,q,'(bỏ qua)');}
function renderXRes(){
  X.on=false;const n=X.list.length,pct=Math.round(X.score/n*100);
  const rows=Object.keys(X.by).map(id=>`<div><b>${esc(XG[id].vi)}</b><span>${X.by[id].ok}/${X.by[id].n}</span></div>`).join('');
  const weak=Object.keys(X.by).filter(id=>X.by[id].ok<X.by[id].n);
  $('#xr').innerHTML=`<div class="panel res"><div class="trophy">${ic('trophy')}</div><h3 style="font-size:24px;font-weight:800">Hoàn thành!</h3><p>Bạn đúng <b style="color:var(--brand)">${X.score}/${n}</b> câu (${pct}%).</p>
  <div class="meta">Theo chủ điểm</div><div class="wrong-list">${rows}</div>
  ${X.wrong.length?`<details class="xw"><summary>Xem lại ${X.wrong.length} câu sai</summary>${X.wrong.map(w=>`<div><span>${xFilled(w.q)}</span><span class="gvi">Bạn chọn: ${esc(w.given)}</span><span class="gvi">${esc(EXE(w.q.e))}</span></div>`).join('')}</details>`:'<p>Tuyệt vời, không sai câu nào!</p>'}
  <div class="tools"><button class="btn pri" data-act="xagain">${ic('redo')} Tạo bộ bài mới</button><button class="btn" data-act="xback">Đổi thiết lập</button>${weak.length?`<button class="btn" data-act="xtheory" data-id="${esc(weak[0])}">Ôn lý thuyết: ${esc(XG[weak[0]].vi)}</button>`:''}</div></div>`;
}
