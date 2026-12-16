// Behaviour of the project pages: menu, logo tone, scrollbar, title reveal, category filter. Scroll animation is in motion.js.
// Same class names and rules as the homepage script, without its loader and pinned timeline.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- menu ---------- */
  const burger = $('.TheNavigationBurger'), nav = $('#nav');
  const setNav = open => {
    burger.classList.toggle('--isOpen', open); nav.classList.toggle('--isOpen', open);
    burger.setAttribute('aria-expanded', String(open)); document.body.classList.toggle('is-locked', open);
    nav.inert = !open;
  };
  nav.inert = true;
  burger.addEventListener('click', () => setNav(!nav.classList.contains('--isOpen')));
  $('[data-go="contact"]', nav).addEventListener('click', () => setNav(false));   // the only menu link that stays on this page
  addEventListener('pageshow', e => { if (e.persisted) setNav(false); });          // coming back with the browser's back button
  const box = $('[data-cursor-box]');
  box.addEventListener('pointermove', e => { const r = box.getBoundingClientRect(); box.style.setProperty('--x', (e.clientX - r.left) + 'px'); box.style.setProperty('--y', (e.clientY - r.top) + 'px'); });

  /* ---------- titles: split into words, reveal when they enter ---------- */
  const splitIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); splitIO.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  $$('[data-split]').forEach(el => {
    const words = el.textContent.trim().split(/\s+/);
    el.replaceChildren(...words.flatMap((text, i) => {
      const w = document.createElement('span'), wi = document.createElement('span');
      w.className = 'w'; wi.className = 'wi'; wi.textContent = text; wi.style.setProperty('--i', i);
      w.append(wi); return i ? [' ', w] : [w];
    }));
    splitIO.observe(el);
  });

  /* ---------- scrollbar ---------- */
  const sb = $('.ScrollBar-component'), thumb = $('.ScrollBar-thumb');
  const maxScroll = () => document.documentElement.scrollHeight - innerHeight, track = () => innerHeight - 84;
  let grab = null, idle;
  thumb.addEventListener('pointerdown', e => { grab = e.clientY - thumb.getBoundingClientRect().top; sb.classList.add('--is-dragging'); thumb.setPointerCapture(e.pointerId); });
  thumb.addEventListener('pointermove', e => { if (grab !== null) scrollTo(0, Math.min(1, Math.max(0, (e.clientY - grab - 2) / track())) * maxScroll()); });
  ['pointerup', 'pointercancel'].forEach(t => thumb.addEventListener(t, () => { grab = null; sb.classList.remove('--is-dragging'); }));

  /* ---------- logo tone: navy lettering over a light background, white over a dark one ---------- */
  const header = $('.TheHeader'), logo = $('.TheHeader-logo');
  const luminance = css => { const [r, g, b, a = 1] = css.match(/[\d.]+/g).map(Number); return a < .5 ? null : (.2126 * r + .7152 * g + .0722 * b) / 255; };
  const updateTone = () => {
    const rc = logo.getBoundingClientRect();
    for (const el of document.elementsFromPoint(rc.left + rc.width / 2, rc.top + rc.height / 2)) {
      if (el.closest('.TheHeader,.TheNavigation,.ScrollBar-component')) continue;
      const l = luminance(getComputedStyle(el).backgroundColor);
      if (l !== null) { header.classList.toggle('is-light', l > .5); return; }
    }
  };

  let queued = false;
  const paint = () => {
    queued = false;
    thumb.style.transform = `translate3d(0,${maxScroll() > 0 ? scrollY / maxScroll() * track() : 0}px,0)`;
    updateTone();
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
  addEventListener('scroll', () => { sb.classList.add('--is-scrolling'); clearTimeout(idle); idle = setTimeout(() => sb.classList.remove('--is-scrolling'), 600); queue(); }, { passive: true });
  addEventListener('resize', queue); addEventListener('load', queue);
  paint();

  /* ---------- category filter (listing only) ---------- */
  const filter = $('[data-filter]');
  let closeFilter = () => false;
  if (filter) {
    const toggle = $('.Filter-button', filter), options = $$('.Filter-option', filter), cards = $$('.WorkCard');
    const setOpen = open => toggle.setAttribute('aria-expanded', String(open));
    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
    closeFilter = () => { if (!isOpen()) return false; setOpen(false); toggle.focus(); return true; };
    toggle.addEventListener('click', () => setOpen(!isOpen()));
    document.addEventListener('click', e => { if (!filter.contains(e.target)) setOpen(false); });
    filter.addEventListener('focusout', e => { if (e.relatedTarget && !filter.contains(e.relatedTarget)) setOpen(false); });
    options.forEach(o => o.addEventListener('click', () => {
      const cat = o.dataset.category;
      options.forEach(x => x.setAttribute('aria-pressed', String(x === o)));
      cards.forEach(c => { c.hidden = !!cat && c.dataset.category !== cat; });
      const n = cards.filter(c => !c.hidden).length;
      $('[data-filter-current]', filter).textContent = o.textContent;
      $('[data-filter-status]', filter).textContent = `${n} ${n === 1 ? 'project' : 'projects'} shown`;
      closeFilter(); queue(); document.dispatchEvent(new Event('projects:filter'));   // motion.js listens
    }));
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !closeFilter()) setNav(false); });
})();
