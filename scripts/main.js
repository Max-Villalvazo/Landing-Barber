(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const $ = q => document.querySelector(q);
  const $$ = q => [...document.querySelectorAll(q)];

  /* Tema */
  $('#themeToggle').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('bs-theme', root.dataset.theme);
  });

  /* Menú móvil */
  const menu = $('#mobile-menu');
  const menuButton = $('#openMenu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    menu.inert = !open;
    menuButton.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  menuButton.addEventListener('click', () => setMenu(menu.inert));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  matchMedia('(min-width: 821px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  /* Sección activa */
  const links = $$('.item-menu');
  const sections = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting && links.some(a => a.hash === '#' + e.target.id)) {
      links.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
    }
  }), { rootMargin: '-50% 0px -50% 0px' });
  $$('main > section').forEach(s => sections.observe(s));

  /* Entradas */
  const enter = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); enter.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$('.card, main h2').forEach(el => enter.observe(el));

  /* Lente de vidrio sobre el título: deriva sola o sigue al cursor */
  const home = $('#home');
  const title = $('#home h1');
  const lens = $('.lens');
  const mouse = { x: 0, y: 0, last: -Infinity };
  let x = 0, y = 0, placed = false, visible = false, frame = 0;
  home.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.last = performance.now();
  }, { passive: true });
  function place(now) {
    const area = home.getBoundingClientRect();
    const box = title.getBoundingClientRect();
    const t = now / 1000 * 0.32;
    let tx = box.left + box.width * (0.5 - 0.46 * Math.cos(t)) - area.left;
    let ty = box.top + box.height * (0.5 + 0.22 * Math.sin(t * 2.3)) - area.top;
    if (now - mouse.last < 2200) { tx = mouse.x - area.left; ty = mouse.y - area.top; }
    // Se queda a la altura del título para no tapar el texto de abajo
    ty = Math.max(box.top - area.top, Math.min(box.top + box.height * 0.72 - area.top, ty));
    x = placed ? x + (tx - x) * 0.05 : tx;
    y = placed ? y + (ty - y) * 0.05 : ty;
    placed = true;
    lens.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  }
  function loop(now) { frame = 0; place(now); start(); }
  function start() {
    if (visible && !frame && !document.hidden && !reduced.matches) frame = requestAnimationFrame(loop);
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); }).observe(home);
  document.addEventListener('visibilitychange', start);
  addEventListener('resize', () => { placed = false; place(reduced.matches ? 3000 : performance.now()); });
  document.fonts.ready.then(() => { placed = false; place(reduced.matches ? 3000 : performance.now()); });

  /* Abierto o cerrado, con la hora de Colima */
  function status() {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Mexico_City', weekday: 'short', hour: 'numeric', hourCycle: 'h23'
    }).formatToParts(new Date()).map(p => [p.type, p.value]));
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
    const hour = +parts.hour;
    const open = day > 0 && hour >= 15 && hour < 21;
    let key = 'tomorrow';
    if (open) key = 'open';
    else if (day > 0 && hour < 15) key = 'later';
    else if (day === 6) key = 'monday';
    $('#status').textContent = translations[currentLang].findus[key];
    $('#status').classList.toggle('open', open);
    $$('#hours > div').forEach(row => row.classList.toggle('today', +row.dataset.day === day));
  }
  setInterval(status, 60000);
  document.addEventListener('langchange', status);
})();
