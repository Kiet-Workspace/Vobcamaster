/**
 * @file Language switch (VI/EN): UI translation layer, DOM translator, MutationObserver.
 */
let LANG='vi';{let v=null;try{v=localStorage.getItem('vm_lang');}catch(e){}
  if(!v){const m=/lang=(en|vi)/.exec(location.hash||'');if(m)v=m[1];}
  if(!v){const m=/^vm_lang=(en|vi)/.exec(window.name||'');if(m)v=m[1];}
  LANG=v==='en'?'en':'vi';}
const EN=LANG==='en';
document.documentElement.lang=LANG;
const VIRE=/[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
/* UIX: see dictionary.js */
const UIF=Object.keys(UIX).filter(k=>k.length>=5).sort((a,b)=>b.length-a.length);
const RULES=[
 [/Hiển thị (\d+) \/ (\d+) mục/g,'Showing $1 / $2 items'],
 [/Đã lưu \((\d+)\)/g,'Saved ($1)'],
 [/Chỉ chủ điểm đã ôn \((\d+)\)/g,'Reviewed topics only ($1)'],
 [/Bắt đầu \((\d+) thẻ\)/g,'Start ($1 cards)'],
 [/Thẻ (\d+) \/ (\d+)/g,'Card $1 / $2'],
 [/Câu (\d+) \/ (\d+)/g,'Question $1 / $2'],
 [/thẻ: (\d+) dễ · (\d+) nhớ · (\d+) khó · (\d+) chưa nhớ\./g,'cards: $1 easy · $2 good · $3 hard · $4 again.'],
 [/câu \((\d+)%\)\./g,'questions ($1%).'],
 [/Bài đã kể \((\d+)\)/g,'Stories told ($1)'],
 [/(\d+\/\d+) từ/g,'$1 words'],
 [/^(\d+) từ$/g,'$1 words'],
 [/(\d+) thuộc · (\d+) đang học \/ (\d+)/g,'$1 mastered · $2 learning / $3'],
 [/(\d+) lượt/g,'$1 activities'],
 [/(\d+) chủ điểm/g,'$1 topics'],
 [/Chọn chủ điểm · đã chọn (\d+)\/(\d+)/g,'Select topics · $1/$2 selected'],
 [/Tạo bài \((\d+) câu\)/g,'Generate set ($1 questions)'],
 [/Chỉ còn (\d+) câu mới cho các chủ điểm đã chọn/g,'Only $1 new questions left for the selected topics'],
 [/Xem lại (\d+) câu sai/g,'Review $1 wrong answers'],
 [/Gõ đáp án \(bắt đầu bằng “(.)”, (\d+) ký tự\)/g,'Type your answer (starts with “$1”, $2 letters)'],
 [/(\d+) ngày/g,'$1d'],
];
function tr(s){
  if(!EN||!s||!VIRE.test(s))return s;
  const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s);let c=m[2];
  if(Object.prototype.hasOwnProperty.call(UIX,c))return m[1]+UIX[c]+m[3];
  for(const [re,f] of RULES)c=c.replace(re,f);
  if(VIRE.test(c)){for(const k of UIF){if(c.includes(k))c=c.split(k).join(UIX[k]);}}
  return m[1]+c+m[3];
}
{const _c=window.confirm.bind(window);window.confirm=s=>_c(tr(s));}
const VM=it=>EN?it.en:it.vi;
const ATTRS=['placeholder','title','aria-label'];
function trAttrs(el){if(el.id==='langBtn')return;for(const a of ATTRS){const v=el.getAttribute&&el.getAttribute(a);if(v&&VIRE.test(v)){const n=tr(v);if(n!==v)el.setAttribute(a,n);}}}
function trNode(n){
  if(n.nodeType===3){const p=n.parentElement;if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName)||p.closest('.vi,.gvi'))return;const v=n.nodeValue;if(VIRE.test(v)){const x=tr(v);if(x!==v)n.nodeValue=x;}return;}
  if(n.nodeType!==1||/^(SCRIPT|STYLE)$/.test(n.tagName))return;
  if(n.closest&&n.closest('.vi,.gvi'))return;
  trAttrs(n);
  n.querySelectorAll('[placeholder],[title],[aria-label]').forEach(trAttrs);
  const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let x;const L=[];while((x=w.nextNode()))L.push(x);L.forEach(trNode);
}
function startI18N(){
  if(!EN)return;
  document.title=tr(document.title);
  trNode(document.body);
  new MutationObserver(ms=>{for(const m of ms){
    if(m.type==='childList')m.addedNodes.forEach(trNode);
    else if(m.type==='characterData')trNode(m.target);
    else if(m.type==='attributes')trAttrs(m.target);}
  }).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});
}
const stashP=()=>{const m=/^vm_lang=(?:en|vi)\|([\s\S]*)$/.exec(window.name||'');return m?m[1]:null;};
const EXM=EN?VM_DATA.explanationsEn:{};
const EXE=s=>(EN&&s)?(EXM[s]||s):s;
