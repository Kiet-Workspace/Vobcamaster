/**
 * @file Application bootstrap.
 */
(function init(){
  io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)&&D.shown<D.list.length)more();},{rootMargin:'700px'});io.observe($('#sentinel'));
  $('#icLogo').innerHTML=ic('book');$('#icT1').innerHTML=ic('book');$('#icT2').innerHTML=ic('cards');$('#icT3').innerHTML=ic('target');$('#icT4').innerHTML=ic('chart');$('#icT5').innerHTML=ic('pen');$('#icT6').innerHTML=ic('gram');$('#icT7').innerHTML=ic('list');$('#icGS').innerHTML=ic('search');$('#icT8').innerHTML=ic('chat');$('#icIS').innerHTML=ic('search');$('#iclr').innerHTML=ic('x');$('#gclr').innerHTML=ic('x');
  $('#icSearch').innerHTML=ic('search');$('#clr').innerHTML=ic('x');$('#icEmpty').innerHTML=ic('search');
  { const lb=$('#langBtn');lb.textContent=EN?'VI':'EN';lb.title=EN?'Tiếng Việt':'English';lb.setAttribute('aria-label',EN?'Tiếng Việt':'English'); }
  load();setTheme(store.get('vm_theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
  fillSelects();renderLv();renderToggles();renderHero();updDue();apply();startI18N();
})();
