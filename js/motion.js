(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const $$ = s => [...document.querySelectorAll(s)];

  // Scroll progress + header shadow
  const bar = Object.assign(document.createElement('div'), { id: 'progress' });
  document.body.append(bar);
  const hdr = document.querySelector('header,nav');
  addEventListener('scroll', () => {
    bar.style.scale = (scrollY / (document.documentElement.scrollHeight - innerHeight) || 0) + ' 1';
    hdr?.classList.toggle('scrolled', scrollY > 20);
  }, { passive: true });

  // Hero headline: words rise one by one
  $$('.page-view h1').forEach(h => {
    let i = 0;
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3 && c.textContent.trim()) {
        const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(t => {
          if (!t.trim()) return f.append(t);
          const w = document.createElement('span'), s = document.createElement('span');
          w.className = 'w'; s.textContent = t; s.style.setProperty('--i', i++); w.append(s); f.append(w);
        });
        c.replaceWith(f);
      } else if (c.nodeType === 1) walk(c);
    });
    walk(h);
  });

  // Reveals with varied directions, staggered by position
  const dirs = ['up', 'left', 'right', 'zoom', 'up'];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target); e.target.classList.add('in');
    e.target.querySelectorAll('[data-count]').forEach(el => {
      const end = +el.dataset.count, t0 = performance.now();
      const tick = t => { const p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  }), { threshold: .12 });
  $$('.page-view h2, .page-view h3, .page-view .grid > *, .page-view details, .page-view section p').forEach((el, n) => {
    if (el.closest('footer') || el.closest('iframe')) return;
    const sibs = [...el.parentNode.children], k = sibs.indexOf(el);
    el.classList.add('rv', el.matches('.grid > *') ? dirs[k % dirs.length] : 'up');
    el.style.transitionDelay = (k % 4) * 110 + 'ms';
    io.observe(el);
  });

  // 3D tilt + spotlight on cards (mouse devices only)
  if (matchMedia('(hover:hover)').matches) {
    $$('.page-view .grid > div.bg-white, .page-view .grid > div.rounded-xl, .page-view .grid > div.rounded-2xl').forEach(c => {
      c.classList.add('tilt');
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty('--ry', (x - .5) * 12 + 'deg'); c.style.setProperty('--rx', (.5 - y) * 12 + 'deg');
        c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
        c.classList.add('on');
      });
      c.addEventListener('pointerleave', () => c.classList.remove('on'));
    });
    // Magnetic gold buttons
    $$('a[class*="bg-gold"],button[class*="bg-gold"]').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .15}px,${(e.clientY - r.top - r.height / 2) * .25}px)`; });
      b.addEventListener('pointerleave', () => b.style.transform = '');
    });
    // Hero glow follows cursor
    const hero = document.querySelector('.page-view section');
    if (hero) {
      hero.style.position = hero.style.position || 'relative';
      const g = document.createElement('div'); g.className = 'hero-glow'; hero.prepend(g);
      hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); g.style.setProperty('--gx', (e.clientX - r.left) / r.width * 100 + '%'); g.style.setProperty('--gy', (e.clientY - r.top) / r.height * 100 + '%'); });
    }
  }
})();
