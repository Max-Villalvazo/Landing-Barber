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
  $('.book-cta').addEventListener('click', () => setMenu(false));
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

  /* Barra de reserva en móvil: fuera de la portada y del panel */
  const bar = $('#bookbar');
  const inView = new Set();
  const barWatch = new IntersectionObserver(entries => {
    entries.forEach(e => inView[e.isIntersecting ? 'add' : 'delete'](e.target.id));
    bar.classList.toggle('show', inView.size === 0);
  });
  [$('#home'), $('#book')].forEach(el => barWatch.observe(el));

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
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Mexico_City', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23'
    }).formatToParts(new Date()).map(x => [x.type, +x.value]));
    const date = offset => new Date(Date.UTC(p.year, p.month - 1, p.day + offset));
    const works = d => d.getUTCDay() !== 0 && !isHoliday(d);
    const today = works(date(0));
    const open = today && p.hour >= 15 && p.hour < 21;
    let next = 1;
    while (!works(date(next))) next++;
    const key = open ? 'open' : today && p.hour < 15 ? 'later' : next === 1 ? 'tomorrow' : 'next';
    const weekday = new Intl.DateTimeFormat(currentLang === 'es' ? 'es-MX' : 'en-US', { timeZone: 'UTC', weekday: 'long' }).format(date(next));
    const message = translations[currentLang].findus[key].replace('{day}', weekday);
    $('#status').textContent = message;
    $('#status').classList.toggle('open', open);
    $('#heroStatus').textContent = message;
    $$('#hours > div').forEach(row => row.classList.toggle('today', today && +row.dataset.day === date(0).getUTCDay()));
  }
  setInterval(status, 60000);
  document.addEventListener('langchange', status);
})();
