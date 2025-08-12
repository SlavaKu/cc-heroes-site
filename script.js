async function loadJSON(path){ const r = await fetch(path); return r.json(); }
function el(tag, attrs={}, children=[]){
  const e=document.createElement(tag);
  Object.entries(attrs).forEach(([k,v])=> e.setAttribute(k,v));
  (Array.isArray(children)?children:[children]).forEach(c=>{
    if(typeof c==="string") e.appendChild(document.createTextNode(c));
    else if(c) e.appendChild(c);
  });
  return e;
}
(async ()=>{
  document.getElementById('year').textContent = new Date().getFullYear();
  const home = await loadJSON('content/home.json');
  document.getElementById('hero_title').textContent = home.hero_title;
  document.getElementById('hero_subtitle').textContent = home.hero_subtitle;
  document.getElementById('hero_badges').textContent = home.hero_badges || '';
  const benWrap = document.getElementById('benefits_list');
  (home.benefits||[]).forEach(b=>{
    benWrap.appendChild(
      el('div',{class:'benefit'},[ el('h3',{},b.title||''), el('p',{},b.text||'') ])
    );
  });
  const services = await loadJSON('content/services.json');
  const sWrap = document.getElementById('services_list');
  services.items.forEach(s=>{
    sWrap.appendChild(
      el('div',{class:'card'},[ el('h3',{},s.title), el('div',{class:'price'},`от $${s.price}`), el('p',{},s.summary||'') ])
    );
  });
  const steps = home.process_steps||[];
  const pWrap = document.getElementById('process_steps');
  steps.forEach(t=>{ pWrap.appendChild(el('li',{},[el('h3',{},t.title), el('p',{},t.text||'')])); });
  const gallery = await loadJSON('content/gallery.json');
  const gWrap = document.getElementById('gallery_grid');
  gallery.items.forEach(g=>{
    const it=el('div',{class:'item'},[ el('img',{src:g.after, alt:g.caption||'after'}), el('div',{class:'caption'},g.caption||'') ]);
    gWrap.appendChild(it);
  });
  if(home.video && home.video.src){ document.getElementById('video_src').src = home.video.src; }
  const reviews = await loadJSON('content/reviews.json');
  const rWrap = document.getElementById('reviews_list');
  reviews.items.forEach(rv=>{
    const stars = '★★★★★'.slice(0, Math.max(0, Math.min(5, rv.stars||5)));
    rWrap.appendChild( el('div',{class:'card review'},[ el('div',{class:'stars'},stars), el('div',{},rv.text), el('small',{},`— ${rv.author}`) ]) );
  });
  const coverage = await loadJSON('content/coverage.json');
  document.getElementById('coverage_desc').textContent = coverage.description || '';
  const cWrap = document.getElementById('coverage_tags');
  (coverage.areas||[]).forEach(a=> cWrap.appendChild(el('span',{class:'tag'},a)));
  const faq = await loadJSON('content/faq.json');
  const fWrap = document.getElementById('faq_list');
  (faq.items||[]).forEach(q=>{
    const block = el('div',{class:'item'},[ el('div',{class:'q'},q.q), el('div',{class:'a'},q.a) ]);
    fWrap.appendChild(block);
  });
})();