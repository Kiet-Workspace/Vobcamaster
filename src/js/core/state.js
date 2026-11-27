/**
 * @file Persistent state (progress, favourites, settings) and localStorage wrapper.
 */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const KEY='vm_v1';
let P={w:{},fav:{},days:{},stories:[],gram:{},ex:{seen:[],n:0,ok:0,by:{},sel:[]},idi:{fav:{},known:{}},set:{n:10,auto:false}};
/** Validates/normalises a saved-state object (used by load() and by progress import). */
function normState(o){const obj=v=>(v&&typeof v==='object'&&!Array.isArray(v))?v:{};return {w:obj(o.w),fav:obj(o.fav),days:obj(o.days),stories:Array.isArray(o.stories)?o.stories:[],gram:obj(o.gram),ex:exNorm(o.ex),idi:{fav:obj(obj(o.idi).fav),known:obj(obj(o.idi).known)},set:Object.assign({n:10,auto:false},o.set)};}
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
function load(){const r=store.get(KEY)||stashP();if(r){try{const o=JSON.parse(r);P=normState(o);}catch(e){}}}
const save=()=>store.set(KEY,JSON.stringify(P));
const today=()=>{const n=new Date();return Math.floor((n.getTime()-n.getTimezoneOffset()*6e4)/864e5);};
const IV=[0,1,3,7,14,30];
const stOf=it=>{const r=P.w[it.k];return !r?'new':r.b>=4?'done':'learn';};
const ST_L={new:'Chưa học',learn:'Đang học',done:'Đã thuộc'};
function bumpDay(isNew){const d=today();const o=P.days[d]||(P.days[d]={n:0,r:0});if(isNew)o.n++;else o.r++;}
const dueCount=()=>{const t=today();let c=0;for(const k in P.w)if(P.w[k].d<=t)c++;return c;};
const newLeft=()=>Math.max(0,P.set.n-((P.days[today()]||{}).n||0));
