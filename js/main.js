(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // menu mobile
  const burger = $('.burger'), menu = $('#menu');
  burger.addEventListener('click', () => {
    const o = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', o);
  });
  $$('#menu a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));
  // topo + link ativo
  const topo = $('#topo');
  addEventListener('scroll', () => topo.classList.toggle('sc', scrollY > 20), { passive: true });
  const links = $$('.menu a[href^="#"]');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));
  // aparecer ao rolar
  const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); rv.unobserve(e.target); } }), { threshold: .12 });
  $$('.reveal').forEach(el => rv.observe(el));
  // galeria ampliada
  const lb = $('#lb'), lbImg = $('img', lb), fotos = $$('.foto img');
  let cur = 0;
  const show = i => { cur = (i + fotos.length) % fotos.length; lbImg.src = fotos[cur].src; lbImg.alt = fotos[cur].alt; };
  $$('.foto').forEach((b, i) => b.addEventListener('click', () => { show(i); lb.hidden = false; }));
  $('.lb-x').onclick = () => lb.hidden = true;
  $('.lb-p').onclick = () => show(cur - 1);
  $('.lb-n').onclick = () => show(cur + 1);
  lb.addEventListener('click', e => { if (e.target === lb) lb.hidden = true; });
  addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lb.hidden = true;
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  // depoimentos aprovados (API do Worker)
  const deps = $('#deps');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  fetch('/api/depoimentos').then(r => r.ok ? r.json() : null).then(d => {
    if (!d || !d.depoimentos || !d.depoimentos.length) return;
    deps.insertAdjacentHTML('beforeend', d.depoimentos.slice(0, 6).map(x =>
      `<figure class="dep vis"><div class="est" aria-label="${+x.nota} de 5 estrelas">${'★'.repeat(+x.nota)}${'☆'.repeat(5 - x.nota)}</div><blockquote>${esc(x.mensagem)}</blockquote><figcaption>${esc(x.nome)}</figcaption></figure>`).join(''));
  }).catch(() => {});
})();
