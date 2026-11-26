/**
 * @file Constants and in-memory vocabulary model built from VM_DATA.
 */
const TOPICS={'01':'Đời sống hằng ngày','02':'Sức khỏe & cảm xúc','03':'Công việc & kinh doanh','04':'Học tập, khoa học & công nghệ','05':'Du lịch & thiên nhiên','06':'Xã hội & truyền thông','07':'Cụm động từ','08':'Thành ngữ & collocation','09':'Từ cốt lõi','10':'Từ học thuật','11':'Cơ bản A1–A2'};
const POSN={n:'danh từ',v:'động từ',adj:'tính từ',adv:'trạng từ',prep:'giới từ',conj:'liên từ',phr:'cụm từ',pron:'đại từ',det:'từ hạn định',interj:'thán từ'};
const LV=['A1','A2','B1','B2','C1'];
const LC={A1:'var(--l1)',A2:'var(--l2)',B1:'var(--l3)',B2:'var(--l4)',C1:'var(--l5)'};
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'d').toLowerCase();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const W=VM_DATA.vocabulary.map((r,i)=>({i,w:r[0],pos:r[1],lv:r[2],vi:r[3],en:r[4],ex:r[5],f:r[6],t:r[7],k:r[0].toLowerCase(),li:LV.indexOf(r[2]),ip:r[8]||''}));
const ipa=it=>it.ip?'/'+esc(it.ip)+'/':'';
W.forEach(x=>{x.hay=norm(x.w+' '+x.vi+' '+x.en);x.nk=norm(x.w);});
const BYK=new Map(W.map(x=>[x.k,x]));
const BYPOS={};W.forEach(x=>(BYPOS[x.pos]=BYPOS[x.pos]||[]).push(x));
