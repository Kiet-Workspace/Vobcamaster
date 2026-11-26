/**
 * @file Dictionary tab: search, filters, infinite list.
 */
const D={lv:'ALL',t:'ALL',pos:'ALL',st:'ALL',fav:false,q:'',veil:false,list:[],shown:0,hq:''};
const PAGE=48;let io;
function card(it,q){
  const st=stOf(it),f=!!P.fav[it.k];
  return `<article class="card${D.veil?' veil':''}" style="--lc:${LC[it.lv]}" ${D.veil?'data-act="peek"':''}>
  <div class="card-h"><div><h3>${hlTxt(it.w,q)}</h3><div class="ipa">${ipa(it)}</div><div class="tags">${lvBadge(it)}<span class="badge">${POSN[it.pos]}</span><span class="badge ${st}">${ST_L[st]}</span></div></div>
  <div style="display:flex"><button class="ib${f?' on':''}" data-act="fav" data-k="${esc(it.k)}" aria-label="Lưu">${ic('star')}</button></div></div>
  <div class="mv"><div class="vi">${hlTxt(it.vi,q)}</div><div class="en">${hlTxt(it.en,q)}</div></div>
  <div class="ex mv">${hlEx(it)}</div>
  <div class="acts"><small>${esc(TOPICS[it.t])}</small>${st==='done'?'':`<button class="mini" data-act="known" data-k="${esc(it.k)}">Đã biết</button>`}</div></article>`;
}
function filter(){
  const toks=D.q?norm(D.q).split(/\s+/).filter(Boolean):[];D.hq=toks[0]||'';
  let l=W.filter(it=>(D.lv==='ALL'||it.lv===D.lv)&&(D.t==='ALL'||it.t===D.t)&&(D.pos==='ALL'||it.pos===D.pos)&&(D.st==='ALL'||stOf(it)===D.st)&&(!D.fav||P.fav[it.k])&&toks.every(k=>it.hay.includes(k)));
  if(toks.length){const k=toks[0];const sc=it=>it.nk===k?0:it.nk.startsWith(k)?1:it.nk.includes(k)?2:3;l=l.map(x=>[sc(x),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);}
  D.list=l;
}
function paint(){
  const box=$('#results');$('#count').textContent=`Hiển thị ${D.list.length} / ${W.length} mục`;D.shown=0;
  if(!D.list.length){box.innerHTML='';$('#empty').hidden=false;$('#sentinel').hidden=true;return;}
  $('#empty').hidden=true;box.innerHTML='<div class="grid" id="grid"></div>';more();
}
function more(){
  const g=$('#grid');if(!g)return;const n=D.list.slice(D.shown,D.shown+PAGE);
  g.insertAdjacentHTML('beforeend',n.map(it=>card(it,D.hq)).join(''));D.shown+=n.length;
  const s=$('#sentinel');s.hidden=D.shown>=D.list.length;if(!s.hidden){io.unobserve(s);io.observe(s);}
}
const apply=()=>{filter();paint();};
function renderLv(){
  const c={};W.forEach(x=>c[x.lv]=(c[x.lv]||0)+1);
  $('#lvChips').innerHTML=`<button class="chip${D.lv==='ALL'?' on':''}" data-act="lv" data-v="ALL">Tất cả<small>${W.length}</small></button>`+LV.map(l=>`<button class="chip${D.lv===l?' on':''}" data-act="lv" data-v="${l}">${l}<small>${c[l]||0}</small></button>`).join('');
}
function fillSelects(){
  const tc={};W.forEach(x=>tc[x.t]=(tc[x.t]||0)+1);
  const topicOpts=(all)=>`<option value="ALL">${all}</option>`+Object.keys(TOPICS).map(k=>`<option value="${k}">${TOPICS[k]} (${tc[k]||0})</option>`).join('');
  $('#fTopic').innerHTML=topicOpts('Mọi chủ đề');
  const pc={};W.forEach(x=>pc[x.pos]=(pc[x.pos]||0)+1);
  $('#fPos').innerHTML='<option value="ALL">Mọi loại từ</option>'+Object.keys(POSN).filter(p=>pc[p]).map(p=>`<option value="${p}">${POSN[p]} (${pc[p]})</option>`).join('');
  window.topicOpts=topicOpts;
}
function renderToggles(){
  $('#tgFav').className='tog'+(D.fav?' on':'');$('#tgFav').innerHTML=ic('star')+' Đã lưu ('+Object.keys(P.fav).length+')';
  $('#tgVeil').className='tog'+(D.veil?' on':'');$('#tgVeil').innerHTML=ic('eye')+' Tự kiểm tra (ẩn nghĩa)';
}
function renderHero(){
  let d=0,l=0;for(const k in P.w){if(P.w[k].b>=4)d++;else l++;}
  $('#hstats').innerHTML=`<span><b>${W.length}</b> mục</span><span><b>${d}</b> đã thuộc</span><span><b>${l}</b> đang học</span>`;
}
