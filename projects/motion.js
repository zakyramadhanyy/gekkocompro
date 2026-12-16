// GSAP + ScrollTrigger for the project pages (listing and detail). Behaviour such as menu and filter lives in projects.js.
// Visitors who ask for less motion, or a browser that fails to load GSAP, get the finished page without animation.
(() => {
  const root = document.documentElement, ready = () => root.classList.remove('anim');
  if (!window.gsap || !window.ScrollTrigger) { ready(); return; }
  gsap.registerPlugin(ScrollTrigger);
  const $ = s => document.querySelector(s), all = gsap.utils.toArray;

  // the picture moves slower than its frame; the scale hides the edges it would otherwise uncover
  const drift = (frame, amount = 6) => gsap.fromTo(frame.querySelector('.Drift'),
    { yPercent: -amount, scale: 1 + amount * 2.4 / 100 },
    { yPercent: amount, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: .4 } });

  // the frame opens from a narrow window to its full width while it scrolls in
  const expand = (frame, side) => gsap.fromTo(frame,
    { clipPath: `inset(0% ${side}% 0% ${side}%)` },
    { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: frame, start: 'top 95%', end: 'top 20%', scrub: .5 } });

  const rise = (targets, trigger, start = 'top 80%') => gsap.from(targets,
    { y: 40, opacity: 0, duration: 1, ease: 'power3.out', stagger: .12, scrollTrigger: { trigger, start, once: true } });

  /* ---------- /projects/ ---------- */
  const listing = desktop => {
    const cards = all('.WorkCard'), image = c => c.querySelector('.WorkCard-image'), text = c => c.querySelectorAll('.WorkCard-title,.WorkCard-category');
    gsap.from('.Filter', { y: 24, opacity: 0, duration: .9, delay: .35, ease: 'power3.out', clearProps: 'all' });
    gsap.set(cards.map(image), { clipPath: 'inset(100% 0% 0% 0%)' });
    gsap.set(cards.flatMap(c => [...text(c)]), { y: 24, opacity: 0 });
    const reveals = ScrollTrigger.batch(cards, {
      start: 'top 88%', once: true, interval: .1,
      onEnter: batch => {
        gsap.to(batch.map(image), { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power4.inOut', stagger: .1, overwrite: true });
        batch.forEach((c, i) => gsap.to(text(c), { y: 0, opacity: 1, duration: .8, delay: .65 + i * .1, ease: 'power3.out', stagger: .06, overwrite: true }));
      }
    });
    if (desktop) cards.forEach(c => drift(image(c), 4));

    // a filter moves the cards, so show the result at once and measure the page again
    const onFilter = () => {
      reveals.forEach(t => t.kill());
      const parts = cards.flatMap(c => [image(c), ...text(c)]);
      gsap.killTweensOf(parts); gsap.set(parts, { clearProps: 'clipPath,transform,opacity' });
      ScrollTrigger.refresh();
      gsap.fromTo(cards.filter(c => !c.hidden), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'power3.out', stagger: .05, overwrite: true, clearProps: 'transform,opacity' });
    };
    document.addEventListener('projects:filter', onFilter);
    return () => document.removeEventListener('projects:filter', onFilter);
  };

  /* ---------- /projects/<slug>/, from top to bottom ---------- */
  const detail = desktop => {
    gsap.from('.Project-hero img', { scale: 1.12, duration: 1.8, ease: 'power3.out' });
    gsap.to('.Project-hero .Drift', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: '.Project-hero', start: 'top top', end: 'bottom top', scrub: true } });
    rise('.Project-lead,.Project-facts', '.Project-summary', 'top 92%');

    const [first, ...others] = all('.Shot.--wide');
    expand(first, desktop ? 16 : 8); drift(first);

    all('.Story.--two .Story-block').forEach(b => rise(b.children, b));

    const row = $('.Shots-row'), columns = all('.Shots-row .Shot');
    if (desktop) {   // three columns arrive at different speeds and line up once the row is in view
      columns.forEach((c, i) => gsap.from(c, { y: [90, 220, 150][i], ease: 'none', scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom bottom', scrub: .5 } }));
    } else columns.forEach(c => drift(c, 5));

    drift($('.Shot.--large'));

    const closing = $('.Story:not(.--two)'), copy = closing.querySelector('.Story-text');
    rise(closing.querySelector('.Story-title'), closing, 'top 75%');
    gsap.fromTo(splitWords(copy), { opacity: .2 }, { opacity: 1, ease: 'none', stagger: .1, scrollTrigger: { trigger: copy, start: 'top 80%', end: 'bottom 50%', scrub: .4 } });

    others.forEach(s => { expand(s, desktop ? 16 : 8); drift(s); });

    nextProject();
  };

  const nextProject = () => {
    const next = $('.NextProject-image');
    rise('.NextProject-label,.NextProject-title', '.NextProject');
    gsap.from(next, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: next, start: 'top 85%', once: true } });
    drift(next, 5);
  };

  /* ---------- trial layout (Tanding Sport): full-screen images that lock while the next one rises over them ----------
     No snapping here: it fights with the browser's own scrolling and makes the fixed header jump. */
  const pins = () => {
    gsap.from('.Project-hero img', { scale: 1.12, duration: 1.8, ease: 'power3.out' });
    gsap.from('.Project-lead,.Project-facts', { y: 30, opacity: 0, duration: 1, delay: .5, stagger: .12, ease: 'power3.out' });
    gsap.to('.Project-hero .Drift', { yPercent: 20, ease: 'none', scrollTrigger: { trigger: '.Project-hero', start: 'top top', end: 'bottom top', scrub: true } });

    rise('.About-title', '.About', 'top 60%');
    all('.About-row').forEach(r => rise(r, r, 'top 88%'));

    // a locked image drifts up slowly while the next one, or the next project, covers it
    const items = all('.Pins-item');
    items.forEach((item, i) => gsap.to(item.querySelector('.Shot'), { yPercent: -14, ease: 'none',
      scrollTrigger: { trigger: items[i + 1] || '.NextProject', start: 'top bottom', end: 'top top', scrub: true } }));
    nextProject();
  };

  const splitWords = el => {
    if (!el.querySelector('span')) el.replaceChildren(...el.textContent.trim().split(/\s+/).flatMap((text, i) => {
      const s = document.createElement('span'); s.textContent = text; return i ? [' ', s] : [s];
    }));
    return el.children;
  };

  ready();   // GSAP takes over the hidden starting state from the stylesheet; nothing is painted in between
  gsap.matchMedia().add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 769px)' }, ({ conditions: { motion, desktop } }) => {
    if (!motion) return;
    if ($('.Pins')) return pins();
    return $('.Works') ? listing(desktop) : detail(desktop);
  });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());   // web fonts change line breaks, and with them every position below
})();
