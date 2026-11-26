/**
 * @file Study tab: spaced-repetition flashcards.
 */
const S={q:[],i:0,flip:false,res:[0,0,0,0],total:0,on:false,done:false};
const scopeOpts=(p)=>`<div class="two"><div><label>Chủ đề</label><select class="sel" id="${p}Topic">${topicOpts('Mọi chủ đề')}</select></div><div><label>Cấp độ</label><select class="sel" id="${p}Lv"><option value="ALL">Mọi cấp độ</option>${LV.map(l=>`<option>${l}</option>`).join('')}</select></div></div>`;
const scope=p=>{const t=$('#'+p+'Topic').value,l=$('#'+p+'Lv').value;return W.filter(x=>(t==='ALL'||x.t===t)&&(l==='ALL'||x.lv===l));};
const keepScope={study:['ALL','ALL'],quiz:['ALL','ALL']};
function plan(extra){
  const t=today(),pool=scope('s');
  const due=pool.filter(x=>P.w[x.k]&&P.w[x.k].d<=t).sort((a,b)=>P.w[a.k].d-P.w[b.k].d);
  const quota=extra!=null?extra:newLeft();
  const nw=shuffle(pool.filter(x=>!P.w[x.k])).sort((a,b)=>a.li-b.li).slice(0,quota);
  return {due,nw};
}
function renderStudySetup(){
  S.on=false;const el=$('#study');
  el.innerHTML=`<div class="panel setup"><div><h2 style="font-size:22px;font-weight:800">Học từ mới &amp; ôn tập</h2><p class="en" style="margin-top:2px">Phương pháp lặp lại ngắt quãng: từ bạn nhớ tốt sẽ xuất hiện thưa dần, từ khó sẽ quay lại sớm.</p></div>
  ${scopeOpts('s')}
  <div><label>Số từ mới mỗi ngày</label><select class="sel" id="sNew">${[5,10,15,20,30,50].map(n=>`<option${P.set.n===n?' selected':''}>${n}</option>`).join('')}</select></div>
  <div class="big-n" id="sPlan"></div><div id="sBtns" class="tools"></div></div>`;
  $('#sTopic').value=keepScope.study[0];$('#sLv').value=keepScope.study[1];
  const upd=()=>{keepScope.study=[$('#sTopic').value,$('#sLv').value];const p=plan();
    $('#sPlan').innerHTML=`<div><b>${p.due.length}</b><small>cần ôn hôm nay</small></div><div><b>${p.nw.length}</b><small>từ mới hôm nay</small></div>`;
    const tot=p.due.length+p.nw.length;
    $('#sBtns').innerHTML=tot?`<button class="btn pri" data-act="sStart" style="flex:1;padding:13px">${ic('right')} Bắt đầu (${tot} thẻ)</button>`:`<div class="empty" style="width:100%;padding:24px"><h3>Hôm nay bạn đã hoàn thành!</h3><p>Không còn thẻ nào cần ôn trong phạm vi này.</p><p style="margin-top:12px"><button class="btn pri" data-act="sMore">+10 từ mới</button></p></div>`;};
  $('#sTopic').onchange=$('#sLv').onchange=upd;
  $('#sNew').onchange=e=>{P.set.n=+e.target.value;save();upd();};
  upd();
}
function startStudy(extra){
  const p=plan(extra);S.q=[...p.due,...p.nw];S.i=0;S.flip=false;S.res=[0,0,0,0];S.total=S.q.length;S.on=true;S.done=false;renderCard();
}
function ivText(it,g){
  const r=P.w[it.k];if(g===0)return 'lát nữa';
  const b=!r?0:r.b;let nb=g===1?Math.max(1,b):Math.min(5,b+(g===2?1:(b===0?3:2)));
  const d=g===1?1:IV[nb];return d+' ngày';
}
function renderCard(){
  const el=$('#study');
  if(S.i>=S.q.length){S.on=false;S.done=true;const tot=S.res.reduce((a,b)=>a+b,0);
    el.innerHTML=`<div class="panel res"><div class="trophy">${ic('trophy')}</div><h3 style="font-size:24px;font-weight:800">Hoàn thành phiên học!</h3><p>Bạn đã xem <b>${S.total}</b> thẻ: ${S.res[3]} dễ · ${S.res[2]} nhớ · ${S.res[1]} khó · ${S.res[0]} chưa nhớ.</p><p class="en">Các thẻ sẽ tự quay lại đúng lúc để ôn.</p><div class="tools"><button class="btn pri" data-act="sBack">${ic('redo')} Quay lại</button></div></div>`;updDue();return;}
  const it=S.q[S.i],isNew=!P.w[it.k];S.flip=false;
  el.innerHTML=`<div class="row meta"><span>Thẻ ${Math.min(S.i+1,S.q.length)} / ${S.q.length}</span><span>${isNew?'Từ mới':'Ôn tập'}</span></div>
  <div class="prog"><i style="width:${S.i/S.q.length*100}%"></i></div>
  <div class="fc" id="fc" data-act="flip"><div class="fc-in">
    <div class="face front"><span style="display:flex;gap:6px;align-items:center">${lvBadge(it)}<span class="badge">${POSN[it.pos]}</span></span>
      <div><div class="big">${esc(it.w)}</div><div class="ipa">${ipa(it)}</div><div class="hint" style="margin-top:8px">${esc(TOPICS[it.t])}</div></div>
      <div class="hint">Nhấn hoặc Space để xem nghĩa</div></div>
    <div class="face back"><div class="big" style="font-size:26px">${esc(it.w)}</div><div class="ipa">${ipa(it)}</div><div class="vi">${esc(it.vi)}</div><div class="en">${esc(it.en)}</div><div class="ex">${hlEx(it)}</div>
</div>
  </div></div>
  <div class="rate" id="rate" style="visibility:hidden">${['Chưa nhớ','Khó','Nhớ','Dễ'].map((l,g)=>`<button class="r${g}" data-act="rate" data-g="${g}">${l}<small>${g+1} · ${ivText(it,g)}</small></button>`).join('')}</div>`;
}
function flipCard(){if(!S.on)return;S.flip=!S.flip;$('#fc').classList.toggle('flip',S.flip);$('#rate').style.visibility=S.flip?'visible':'hidden';}
function rate(g){
  if(!S.on||!S.flip)return;
  const it=S.q[S.i],t=today();let r=P.w[it.k];const isNew=!r;if(!r)r=P.w[it.k]={b:0,d:t,s:0,x:0};
  r.s++;
  if(g===0){r.b=1;r.d=t;r.x++;S.q.splice(Math.min(S.q.length,S.i+4),0,it);}
  else if(g===1){r.b=Math.max(1,r.b);r.d=t+1;}
  else if(g===2){r.b=Math.min(5,r.b+1);r.d=t+IV[r.b];}
  else{r.b=Math.min(5,r.b+(isNew?3:2));r.d=t+IV[r.b];}
  if(g!==0||isNew)S.res[g]++;
  bumpDay(isNew);save();S.i++;renderCard();renderHero();updDue();
}
function updDue(){const n=dueCount()+newLeft();const e=$('#dueDot');e.hidden=!n;e.textContent=n>99?'99+':n;}
