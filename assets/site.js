(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const menu = document.getElementById('mobileMenu');
  const hamburger = document.getElementById('hamburger');
  const main = document.querySelector('main');
  const footer = document.querySelector('footer');
  function closeMenu() {
    menu.hidden = true;
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation');
    hamburger.textContent = 'Menu +';
    document.body.classList.remove('menu-open');
    main.inert = footer.inert = false;
  }
  hamburger.addEventListener('click', () => {
    if (!menu.hidden) { closeMenu(); return; }
    menu.hidden = false;
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Close navigation');
    hamburger.textContent = 'Close −';
    document.body.classList.add('menu-open');
    main.inert = footer.inert = true;
    menu.querySelector('a').focus();
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    closeMenu();
    const target = a.hash && document.querySelector(a.hash);
    if (target) { target.setAttribute('tabindex', '-1'); target.focus({preventScroll:true}); }
  }));
  matchMedia('(min-width: 801px)').addEventListener('change', e => { if(e.matches) closeMenu(); });
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && !menu.hidden) { closeMenu(); hamburger.focus(); }
    const modalOpen = certModal.classList.contains('open');
    if(e.key !== 'Tab' || (!modalOpen && menu.hidden)) return;
    const stops = modalOpen ? [...certModal.querySelectorAll('button,a[href],iframe')]: [hamburger,...menu.querySelectorAll('a')];
    const first = stops[0], last = stops[stops.length - 1];
    if(e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  const theme = document.getElementById('themeToggle');
  let saved;
  try { saved = localStorage.getItem('portfolio-theme'); } catch {}
  function setTheme(value) {
    document.documentElement.dataset.theme = value;
    theme.textContent = value === 'dark' ? 'Light' : 'Dark';
    theme.setAttribute('aria-label', `Switch to ${value === 'dark' ? 'light' : 'dark'} theme`);
  }
  setTheme(saved === 'light' ? 'light' : 'dark');
  theme.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch {}
  });
  const progress = document.getElementById('scrollProgress');
  const back = document.getElementById('backTop');
  let ticking = false;
  function updateScroll() {
    const extent = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${extent > 0 ? Math.min(1,scrollY / extent):0})`;
    back.hidden = scrollY < innerHeight;
    ticking = false;
  }
  addEventListener('scroll', () => { if(!ticking) { ticking = true; requestAnimationFrame(updateScroll); } }, {passive:true});
  addEventListener('resize', updateScroll);
  back.addEventListener('click', () => scrollTo({top:0, behavior: reduced.matches ? 'instant':'smooth'}));
  updateScroll();
  if('IntersectionObserver' in window) {
    const activeAnimations = new Set();
    reduced.addEventListener('change', event => {
      if(event.matches) {
        activeAnimations.forEach(animation => animation.cancel());
        activeAnimations.clear();
      }
    });
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      const element = entry.target;
      reveal.unobserve(element);
      if(reduced.matches || typeof element.animate !== 'function') return;
      const image = element.matches('.hero-photo, .project-visual, .project-evidence figure, .camp-editorial figure, .camp-card img, .t-media');
      const group = element.closest('.hero-copy, .section-heading, .sec-head, .project-meta, .project-copy, .about-grid, .timeline, .skill-block, .camp-feature-heading, .camp-grid, .contact-panel');
      const siblings = group ? [...group.children].filter(child => child.matches('h1,h2,h3,p,.eyebrow,.sec-tag,.cta-row,.card,.t-item,.camp-card,.project-credit,.text-link')) : [];
      const order = Math.max(0, siblings.indexOf(element));
      const delay = Math.min(order, 3) * 65;
      const frames = image
        ? [{opacity:.28, clipPath:'inset(0 0 14% 0)', transform:'translateY(18px)'}, {opacity:1, clipPath:'inset(0 0 0 0)', transform:'translateY(0)'}]
        : [{opacity:.18, transform:'translateY(22px)'}, {opacity:1, transform:'translateY(0)'}];
      const animation = element.animate(frames, {duration:image ? 580 : 460, delay, easing:'cubic-bezier(.2,.65,.3,1)', fill:'backwards'});
      activeAnimations.add(animation);
      animation.onfinish = () => activeAnimations.delete(animation);
      animation.oncancel = () => activeAnimations.delete(animation);
    }), {threshold:0, rootMargin:'0px 0px -48px 0px'});
    // Animation starts only after an element enters view. Without JS or WAAPI,
    // the markup remains fully visible and readable.
    const revealSelector = [
      '.hero-copy > *', '.hero-photo', '.hero-bottom > *',
      '.section-heading .sec-tag', '.section-heading h2', '.section-heading > p',
      '.sec-head > .sec-tag', '.sec-head > h2', '.sec-head > p',
      '.project-eyebrow', '.project-visual', '.project-meta > *', '.project-copy > *',
      '.project-evidence .evidence-heading > *', '.project-evidence figure',
      '.about-grid .card', '.timeline .t-item', '.skill-block',
      '.camp-feature-heading > *', '.camp-editorial figure', '.camp-feature blockquote',
      '.camp-card > img', '.camp-card .camp-body', '.cert-grid .cert-card',
      '.contact-panel > *', '.footer-signature'
    ].join(',');
    document.querySelectorAll(revealSelector).forEach(element => reveal.observe(element));
    const links = [...document.querySelectorAll('.site-header nav a')];
    const sections = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting) links.forEach(link => {
        if(link.hash === `#${entry.target.id}`) link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    }), {rootMargin:'-15% 0px -55% 0px'});
    document.querySelectorAll('main section[id]').forEach(section => sections.observe(section));
  }
})();
