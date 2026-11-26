/**
 * @file Progress tab: statistics, export / import.
 */
function renderStats(){
  let done=0,learn=0;const byL={},byT={};
  LV.forEach(l=>byL[l]={n:0,d:0,l:0});Object.keys(TOPICS).forEach(t=>byT[t]={n:0,d:0,l:0});
  W.forEach(x=>{const s=stOf(x);byL[x.lv].n++;byT[x.t].n++;if(s==='done'){done++;byL[x.lv].d++;byT[x.t].d++;}else if(s==='learn'){learn++;byL[x.lv].l++;byT[x.t].l++;}});
  const t=today();let streak=0,d=(P.days[t]&&(P.days[t].n+P.days[t].r))?t:t-1;
  while(P.days[d]&&(P.days[d].n+P.days[d].r)>0){streak++;d--;}
  const td=P.days[t]||{n:0,r:0};
  const bar=(lab,o,col)=>`<div class="brow"><div class="bl"><span>${lab}</span><span>${o.d} thuộc · ${o.l} đang học / ${o.n}</span></div><div class="stack"><i class="d" style="width:${o.d/o.n*100}%"></i><i class="l" style="width:${o.l/o.n*100}%"></i></div></div>`;
  const days=[];for(let k=13;k>=0;k--){const dd=t-k,o=P.days[dd]||{n:0,r:0};const dt=new Date((dd)*864e5);days.push({v:o.n+o.r,l:dt.getUTCDate()});}
  const mx=Math.max(5,...days.map(x=>x.v));
  $('#stats').innerHTML=`<div class="tiles">
    <div class="tile"><small>Đã thuộc</small><b style="color:var(--ok)">${done}</b></div>
    <div class="tile"><small>Đang học</small><b style="color:var(--warn)">${learn}</b></div>
    <div class="tile"><small>Chưa học</small><b>${W.length-done-learn}</b></div>
    <div class="tile"><small>Đã lưu</small><b>${Object.keys(P.fav).length}</b></div>
    <div class="tile"><small>Chuỗi ngày học</small><b style="color:var(--brand)">${streak}</b></div>
    <div class="tile"><small>Ngữ pháp đã ôn</small><b>${gRev()}<span style="font-size:15px;color:var(--muted)"> / ${GRAM.length}</span></b></div>
    <div class="tile"><small>Bài tập ngữ pháp</small><b>${P.ex.n}</b></div>
    <div class="tile"><small>Bài đã kể</small><b>${(P.stories||[]).length}</b></div>
    <div class="tile"><small>Hôm nay</small><b>${td.n+td.r}</b></div></div>
  <div class="panel" style="margin-bottom:14px"><h3>Hoạt động 14 ngày gần nhất</h3><div class="act">${days.map(x=>`<div title="${x.v} lượt"><i style="height:${x.v/mx*88}%"></i><small>${x.l}</small></div>`).join('')}</div></div>
  <div class="two-col"><div class="panel"><h3>Theo cấp độ</h3><div class="bars">${LV.map(l=>bar(l,byL[l])).join('')}</div></div>
  <div class="panel"><h3>Theo chủ đề</h3><div class="bars">${Object.keys(TOPICS).map(k=>bar(TOPICS[k],byT[k])).join('')}</div></div></div>
  <div class="panel" style="margin-top:14px"><h3>Dữ liệu của bạn</h3><p class="en" style="margin-bottom:10px">Tiến độ được lưu trong trình duyệt này. Hãy xuất file để sao lưu hoặc chuyển sang thiết bị khác.</p>
  <div class="tools"><button class="btn" data-act="export">Xuất tiến độ</button><button class="btn" data-act="import">Nhập tiến độ</button><button class="btn danger" data-act="reset">Xóa toàn bộ tiến độ</button></div><input type="file" id="file" accept="application/json" hidden></div>`;
  $('#file').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o||typeof o.w!=='object')throw 0;P={w:o.w||{},fav:o.fav||{},days:o.days||{},stories:Array.isArray(o.stories)?o.stories:[],gram:(o.gram&&typeof o.gram==='object')?o.gram:{},ex:exNorm(o.ex),set:Object.assign({n:10,auto:false},o.set)};save();toast('Đã nhập tiến độ');renderStats();renderHero();updDue();renderToggles();}catch(x){toast('File không hợp lệ');}};r.readAsText(f);};
}
