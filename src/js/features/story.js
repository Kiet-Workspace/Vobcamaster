/**
 * @file Storytelling tab: topic + hint words, speech input, history.
 */
const SEN=EN?VM_DATA.storiesEn:{};
const STORIES=VM_DATA.stories.map(s=>EN&&SEN[s.id]?{...s,cat:SEN[s.id].cat,qs:SEN[s.id].qs,vi:''}:s);
const SCAT=[...new Set(STORIES.map(s=>s.cat))];
const keepS={id:'RND',n:8,lv:'A2-B2',pref:true};
const STY={sc:null,words:[],mt:[],text:'',last:null,rec:null,listening:false,missing:[]};
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
const STOPW=new Set(['a','an','the','your','my','his','her','their','our','someone','something','sb','sth','to','of','in','on','at','for','with','and','or']);
const rxEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function stem(w){w=w.toLowerCase();if(w.length<=3)return w;if(w.length>5)return w.replace(/(ing|ed|es|ly|s|y|e)$/,'');return w.replace(/(s|e)$/,'');}
function matcher(it){
  const tk=it.k.split(/[\s-]+/).filter(t=>t&&!STOPW.has(t));
  const res=tk.map(t=>new RegExp('(^|[^a-z])'+(t.length<=3?rxEsc(t)+'($|[^a-z])':rxEsc(stem(t)))));
  const f=it.f.toLowerCase();
  return txt=>(f.length>0&&txt.includes(f))||(res.length>0&&res.every(r=>r.test(txt)));
}
function pickWords(sc,n,lv,pref){
  const [lo,hi]={ALL:[0,4],'A1-B1':[0,2],'A2-B2':[1,3],'B1-C1':[2,4]}[lv]||[0,4];
  const inR=x=>x.li>=lo&&x.li<=hi;
  const pool=sc.pool.map(k=>BYK.get(k)).filter(Boolean);
  let c=pool.filter(inR);
  if(c.length<n){const extra=W.filter(x=>x.t===sc.t&&inR(x)&&!pool.includes(x));c=c.concat(shuffle(extra).slice(0,n-c.length));}
  if(c.length<n)c=c.concat(shuffle(pool.filter(x=>!inR(x))).slice(0,n-c.length));
  const rank={learn:0,new:1,done:2};
  c=c.map(x=>[(pref?rank[stOf(x)]:0)+Math.random()*1.6,x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  const out=[],cnt={},capN=Math.ceil(n*.45);
  for(const x of c){if(out.length>=n)break;if(x.pos==='n'&&(cnt.n||0)>=capN)continue;out.push(x);cnt[x.pos]=(cnt[x.pos]||0)+1;}
  for(const x of c){if(out.length>=n)break;if(!out.includes(x))out.push(x);}
  return shuffle(out);
}
function renderStorySetup(){
  stopMic();STY.sc=null;const hist=P.stories||[];
  $('#story').innerHTML=`<div class="panel setup"><div><h2 style="font-size:22px;font-weight:800">Kể chuyện bằng từ vựng</h2><p class="en" style="margin-top:2px">Nhận một chủ đề cùng bộ từ thông dụng gợi ý, tự hình dung câu chuyện rồi kể lại bằng tiếng Anh (viết hoặc nói).</p></div>
  <div><label>Chủ đề</label><select class="sel" id="kId"><option value="RND">Ngẫu nhiên – bất ngờ cho tôi một chủ đề</option>${SCAT.map(c=>`<optgroup label="${esc(c)}">${STORIES.filter(s=>s.cat===c).map(s=>`<option value="${s.id}">${esc(s.en)}${s.vi?' — '+esc(s.vi):''}</option>`).join('')}</optgroup>`).join('')}</select></div>
  <div class="two"><div><label>Số từ gợi ý</label><select class="sel" id="kN">${[6,8,10,12,15].map(n=>`<option>${n}</option>`).join('')}</select></div>
  <div><label>Mức độ từ</label><select class="sel" id="kLv"><option value="ALL">Tất cả cấp độ</option><option value="A1-B1">A1 – B1 (dễ)</option><option value="A2-B2">A2 – B2 (vừa)</option><option value="B1-C1">B1 – C1 (khó)</option></select></div></div>
  <label style="display:flex;gap:8px;align-items:center;text-transform:none;letter-spacing:0;font-size:14px;color:var(--text);margin:0"><input type="checkbox" id="kPref"> Ưu tiên từ tôi chưa thuộc</label>
  <button class="btn pri" data-act="sgen" style="padding:13px">${ic('shuffle')} Gợi ý chủ đề &amp; từ vựng</button></div>
  ${hist.length?`<div class="panel"><h3>Bài đã kể (${hist.length})</h3><div class="hist">${hist.map(h=>`<details><summary><b>${esc(h.en)}</b> <span class="en">· ${h.u}/${h.n} từ · ${new Date(h.id).toLocaleDateString(EN?'en-US':'vi-VN')}</span></summary><p class="htxt">${esc(h.text)}</p><div class="tools"><button class="mini" data-act="hcopy" data-id="${h.id}">Sao chép</button><button class="mini" data-act="hdel" data-id="${h.id}">Xóa</button></div></details>`).join('')}</div></div>`:''}`;
  $('#kId').value=keepS.id;$('#kN').value=keepS.n;$('#kLv').value=keepS.lv;$('#kPref').checked=keepS.pref;
  $('#kId').onchange=e=>keepS.id=e.target.value;$('#kN').onchange=e=>keepS.n=+e.target.value;$('#kLv').onchange=e=>keepS.lv=e.target.value;$('#kPref').onchange=e=>keepS.pref=e.target.checked;
}
function startStory(id){
  const list=id==='RND'?STORIES.filter(s=>s.id!==STY.last):STORIES.filter(s=>s.id===id);
  STY.sc=list[Math.random()*list.length|0];STY.last=STY.sc.id;STY.text='';newWords();
}
function newWords(){
  STY.words=pickWords(STY.sc,keepS.n,keepS.lv,keepS.pref);STY.mt=STY.words.map(matcher);renderStory();window.scrollTo({top:0,behavior:'smooth'});
}
function renderStory(){
  const sc=STY.sc;
  $('#story').innerHTML=`<div class="row"><button class="btn" data-act="sback">← Thiết lập</button><div class="tools"><button class="btn" data-act="sregen">${ic('shuffle')} Đổi bộ từ</button><button class="btn" data-act="sgen2">Chủ đề khác</button></div></div>
  <div class="panel"><div class="meta">${esc(sc.cat)} · thử thách kể chuyện</div><h2 class="sc-title">${esc(sc.en)}</h2>${sc.vi?`<p class="en" style="font-size:16px">${esc(sc.vi)}</p>`:''}
  <div class="starter"><div class="meta" style="margin-bottom:4px;font-style:normal">Gợi ý mở đầu</div>${esc(sc.starter)}<div class="tools" style="margin-top:8px"><button class="mini" data-act="suse">Dùng làm câu mở đầu</button></div></div>
  <div class="meta" style="margin:16px 0 6px">Trả lời trong đầu để dựng câu chuyện</div><ol class="qs">${sc.qs.map(q=>`<li>${esc(q)}</li>`).join('')}</ol></div>
  <div class="panel"><div class="row"><h3 style="margin:0">Từ vựng gợi ý</h3><div style="min-width:150px;text-align:right"><b id="sUsed">0 / ${STY.words.length}</b> <span class="en">đã dùng</span><div class="prog" style="margin-top:4px"><i id="sBar" style="width:0"></i></div></div></div>
  <p class="en" style="margin:6px 0 12px">Bấm vào từ để xem nghĩa và ví dụ. Từ sẽ sáng xanh khi bạn dùng trong bài.</p>
  <div class="wgrid">${STY.words.map((w,i)=>`<div class="wc" data-act="wc" data-i="${i}"><div class="wtop"><b>${esc(w.w)}</b><span class="badge">${POSN[w.pos]}</span><span class="wchk">${ic('check')}</span></div><div class="ipa">${ipa(w)}</div><div class="vi" style="font-size:14px">${esc(w.vi)}</div><div class="wi"><div class="en">${esc(w.en)}</div><div class="ex" style="margin-top:6px;font-size:13px">${hlEx(w)}</div></div></div>`).join('')}</div></div>
  <div class="panel"><div class="row" style="margin-bottom:8px"><h3 style="margin:0">Câu chuyện của bạn</h3><span class="meta" id="sWc">0 từ</span></div>
  <textarea class="story" id="sTa" placeholder="Viết hoặc nói câu chuyện của bạn bằng tiếng Anh…" spellcheck="false"></textarea>
  <div class="tools" style="margin-top:10px">${SRC?`<button class="btn" id="micBtn" data-act="smic">${ic('mic')} <span>Nói để nhập</span></button>`:''}<button class="btn" data-act="sclear">Xóa</button><button class="btn pri" data-act="sfin" style="margin-left:auto">${ic('check')} Hoàn thành</button></div></div>
  <div id="sResult"></div>`;
  const ta=$('#sTa');ta.value=STY.text;let tm;ta.oninput=()=>{STY.text=ta.value;clearTimeout(tm);tm=setTimeout(updateUsed,120);};updateUsed();
}
function updateUsed(){
  const t=STY.text.toLowerCase();let u=0;
  STY.words.forEach((w,i)=>{const on=STY.mt[i](t);const el=$(`.wc[data-i="${i}"]`);if(el)el.classList.toggle('used',on);if(on)u++;});
  const n=STY.words.length;$('#sUsed').textContent=`${u} / ${n}`;$('#sBar').style.width=(n?u/n*100:0)+'%';
  $('#sWc').textContent=(STY.text.trim()?STY.text.trim().split(/\s+/).length:0)+' từ';
}
function finishStory(){
  const text=STY.text.trim();if(!text)return toast('Hãy viết hoặc nói vài câu trước nhé');
  stopMic();const t=text.toLowerCase();
  const used=STY.words.filter((w,i)=>STY.mt[i](t)),miss=STY.words.filter((w,i)=>!STY.mt[i](t));STY.missing=miss.map(w=>w.k);
  P.stories=[{id:Date.now(),en:STY.sc.en,vi:STY.sc.vi,text,u:used.length,n:STY.words.length}].concat(P.stories||[]).slice(0,30);bumpDay(false);save();
  const wc=text.split(/\s+/).length;
  $('#sResult').innerHTML=`<div class="panel res"><div class="trophy">${ic('trophy')}</div><h3 style="font-size:22px;font-weight:800">${miss.length?'Làm tốt lắm!':'Xuất sắc!'}</h3><p>Bạn kể <b>${wc}</b> từ và dùng <b style="color:var(--brand)">${used.length}/${STY.words.length}</b> từ gợi ý. Bài đã được lưu vào lịch sử.</p>
  ${miss.length?`<div class="meta">Chưa dùng – thử đưa vào lần sau</div><div class="wrong-list">${miss.map(w=>`<div><b>${esc(w.w)}</b><span>${esc(w.ex)}</span></div>`).join('')}</div><button class="btn" data-act="smiss">${ic('star')} Lưu các từ chưa dùng</button>`:'<p>Bạn đã dùng hết các từ gợi ý!</p>'}
  <div class="tools"><button class="btn" data-act="scopy">Sao chép bài</button><button class="btn pri" data-act="sgen2">${ic('redo')} Chủ đề tiếp theo</button></div></div>`;
  $('#sResult').scrollIntoView({behavior:'smooth',block:'center'});
}
function copyText(t){
  if(!t.trim())return toast('Không có nội dung');
  try{navigator.clipboard.writeText(t).then(()=>toast('Đã sao chép'),()=>toast('Không sao chép được'));}catch(e){toast('Không sao chép được');}
}
function setMic(){const b=$('#micBtn');if(!b)return;b.classList.toggle('mic-on',STY.listening);b.querySelector('span').textContent=STY.listening?'Đang nghe… bấm để dừng':'Nói để nhập';}
function stopMic(){if(STY.rec&&STY.listening){try{STY.rec.stop();}catch(e){}}STY.listening=false;}
function toggleMic(){
  if(!SRC)return toast('Trình duyệt chưa hỗ trợ nhận giọng nói');
  if(STY.listening){stopMic();setMic();return;}
  try{
    const r=new SRC();r.lang='en-US';r.continuous=true;r.interimResults=false;
    r.onresult=e=>{let s='';for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)s+=e.results[i][0].transcript+' ';
      const ta=$('#sTa');if(!ta||!s.trim())return;ta.value=ta.value+(ta.value&&!/\s$/.test(ta.value)?' ':'')+s.trim()+' ';STY.text=ta.value;updateUsed();};
    r.onend=()=>{STY.listening=false;setMic();};
    r.onerror=()=>{STY.listening=false;setMic();toast('Không bật được micro');};
    STY.rec=r;STY.listening=true;r.start();setMic();
  }catch(e){STY.listening=false;setMic();toast('Không bật được micro');}
}
