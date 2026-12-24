(() => {
  const root = document.documentElement;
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

  /* Abierto o cerrado, con la hora de Colima */
  function status() {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Mexico_City', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23'
    }).formatToParts(new Date()).map(x => [x.type, +x.value]));
    const date = offset => new Date(Date.UTC(p.year, p.month - 1, p.day + offset));
    const today = hoursFor(date(0));
    const open = !!today && p.hour >= today.open && p.hour < today.close;
    let next = 1;
    while (!hoursFor(date(next))) next++;
    const key = open ? 'open' : today && p.hour < today.open ? 'later' : next === 1 ? 'tomorrow' : 'next';
    const weekday = new Intl.DateTimeFormat(currentLang === 'es' ? 'es-MX' : 'en-US', { timeZone: 'UTC', weekday: 'long' }).format(date(next));
    const hour = open ? today.close : key === 'later' ? today.open : hoursFor(date(next)).open;
    const time = `${(hour + 11) % 12 + 1} ${hour < 12 ? 'a.m.' : 'p.m.'}`;
    const message = translations[currentLang].findus[key].replace('{day}', weekday).replace('{time}', time);
    $('#status').textContent = message;
    $('#status').classList.toggle('open', open);
    $('#heroStatus').textContent = message;
  }
  setInterval(status, 60000);
  document.addEventListener('langchange', status);
})();
