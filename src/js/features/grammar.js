/**
 * @file Grammar tab: 72 topics A1–C1.
 */
const GEN_EN=EN?VM_DATA.grammarEn:{};
const GRAM=VM_DATA.grammar.map((g,i)=>(EN&&GEN_EN[g.id]?{...g,...GEN_EN[g.id],vi:g.en}:g)).map((g,i)=>({...g,o:i,hay:norm([g.en,g.vi,g.sum,g.cat,g.signals.join(' '),g.form.join(' ')].join(' '))})).sort((a,b)=>LV.indexOf(a.lv)-LV.indexOf(b.lv)||a.o-b.o);
const GCAT=[...new Set(GRAM.map(g=>g.cat))];
const G={lv:'ALL',cat:'ALL',q:'',rev:false};
const gRev=()=>Object.keys(P.gram||{}).filter(k=>GRAM.some(g=>g.id===k)).length;
function gFilter(){const toks=G.q?norm(G.q).split(/\s+/).filter(Boolean):[];return GRAM.filter(g=>(G.lv==='ALL'||g.lv===G.lv)&&(G.cat==='ALL'||g.cat===G.cat)&&(!G.rev||(P.gram||{})[g.id])&&toks.every(k=>g.hay.includes(k)));}
function gCard(g,open){
  const rv=!!(P.gram||{})[g.id];
  const form=g.form.map(l=>{const i=l.indexOf(':');return (i>0&&i<=28)?`<div class="gf"><b>${esc(l.slice(0,i))}</b><code>${esc(l.slice(i+1).trim())}</code></div>`:`<div class="gf"><code>${esc(l)}</code></div>`;}).join('');
  return `<details class="gcard" id="g-${esc(g.id)}" style="--lc:${LC[g.lv]}"${open?' open':''}><summary><span class="badge lv" style="--lc:${LC[g.lv]}">${g.lv}</span><span class="gt"><b>${esc(g.en)}</b>${EN?'':`<small>${esc(g.vi)}</small>`}</span><span class="gcat">${esc(g.cat)}</span><button class="ib gck${rv?' on':''}" data-act="greview" data-id="${esc(g.id)}" aria-label="Đánh dấu đã ôn" title="Đánh dấu đã ôn">${ic('check')}</button></summary>
  <div class="gbody"><p class="gsum">${esc(g.sum)}</p>
  <div class="gsec"><div class="meta">Công thức</div><div class="gform">${form}</div></div>
  <div class="gsec"><div class="meta">Cách dùng</div><ul>${g.use.map(u=>`<li>${esc(u)}</li>`).join('')}</ul></div>
  ${g.signals.length?`<div class="gsec"><div class="meta">Dấu hiệu nhận biết</div><div class="gsig">${g.signals.map(s=>`<span class="badge">${esc(s)}</span>`).join('')}</div></div>`:''}
  <div class="gsec"><div class="meta">Ví dụ</div><div class="gex">${g.ex.map(e=>`<div><span class="gen">${esc(e[0])}</span><span class="gvi">${esc(e[1])}</span></div>`).join('')}</div></div>
  <div class="gsec gtips"><div class="meta">Lưu ý &amp; lỗi thường gặp</div><ul>${g.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div></div></details>`;
}
function gStats(){const n=gRev();$('#gstats').innerHTML=`<span><b>${GRAM.length}</b> chủ điểm</span><span><b>${n}</b> đã ôn</span>`;$('#tgRev').innerHTML=ic('check')+' Chỉ chủ điểm đã ôn ('+n+')';}
function renderGram(){
  const cnt={};GRAM.forEach(g=>cnt[g.lv]=(cnt[g.lv]||0)+1);
  $('#gLv').innerHTML=`<button class="chip${G.lv==='ALL'?' on':''}" data-act="glv" data-v="ALL">Tất cả<small>${GRAM.length}</small></button>`+LV.map(l=>`<button class="chip${G.lv===l?' on':''}" data-act="glv" data-v="${l}">${l}<small>${cnt[l]||0}</small></button>`).join('');
  $('#gCat').innerHTML=`<button class="chip${G.cat==='ALL'?' on':''}" data-act="gcat" data-v="ALL">Mọi nhóm</button>`+GCAT.map(c=>`<button class="chip${G.cat===c?' on':''}" data-act="gcat" data-v="${esc(c)}">${esc(c)}</button>`).join('');
  const l=gFilter();$('#gCount').textContent=`${l.length} chủ điểm`;
  $('#tgRev').className='tog'+(G.rev?' on':'');gStats();
  $('#gList').innerHTML=l.length?l.map(g=>gCard(g,l.length===1)).join(''):'<div class="empty"><h3>Không tìm thấy chủ điểm</h3><p>Thử từ khóa khác hoặc bỏ bớt bộ lọc.</p></div>';
}
