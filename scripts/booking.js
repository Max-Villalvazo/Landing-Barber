// Reserva: servicio, día y hora, y sale el mensaje de WhatsApp ya escrito.
// No consulta disponibilidad: la barbería confirma respondiendo el chat.
(() => {
  const PHONE = '523124346300';
  const STEP = 30;   // intervalo entre citas
  const NOTICE = 60; // anticipación mínima para el mismo día
  const DAYS = 7;    // días hábiles que se ofrecen

  const $ = q => document.querySelector(q);
  const rows = [...document.querySelectorAll('#services a[data-service]')]
    .filter((a, i, all) => all.findIndex(b => b.dataset.service === a.dataset.service) === i);
  const send = $('#bookSend');
  const pick = { service: null, day: null, time: null };
  let drawn = '';

  const text = () => translations[currentLang].book;
  const label = id => translations[currentLang].services[id];
  const price = id => rows.find(a => a.dataset.service === id).querySelector('b')?.textContent;
  const clock = m => `${(Math.floor(m / 60) + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'a.m.' : 'p.m.'}`;
  const format = (date, options) => new Intl.DateTimeFormat(currentLang === 'es' ? 'es-MX' : 'en-US', { timeZone: 'UTC', ...options }).format(date);

  // Fecha y minuto actuales en la barbería, sin importar dónde esté el visitante
  function now() {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Mexico_City', year: 'numeric', month: 'numeric', day: 'numeric',
      hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
    }).formatToParts(new Date()).map(x => [x.type, +x.value]));
    return { year: p.year, month: p.month, day: p.day, minute: p.hour * 60 + p.minute };
  }

  // Horas de cita en minutos desde medianoche; vacío si ese día está cerrado
  function slots(date, offset, minute) {
    const list = [];
    const hours = hoursFor(date);
    if (hours) for (let m = hours.open * 60; m <= hours.last * 60; m += STEP) if (offset > 0 || m >= minute + NOTICE) list.push(m);
    return list;
  }

  function days() {
    const t = now();
    const list = [];
    for (let offset = 0; list.length < DAYS; offset++) {
      const date = new Date(Date.UTC(t.year, t.month - 1, t.day + offset));
      const times = slots(date, offset, t.minute);
      if (!times.length) continue;
      list.push({ key: date.toISOString().slice(0, 10), date, offset, times });
    }
    return list;
  }

  const fields = { service: $('#bookService'), day: $('#bookDay'), time: $('#bookTime') };

  function fill(select, items, hint = text().choose) {
    const empty = new Option(hint, '');
    empty.disabled = empty.hidden = true;
    select.replaceChildren(empty, ...items.map(([value, name]) => new Option(name, value)));
  }

  function render() {
    const open = days();
    const day = open.find(d => d.key === pick.day);
    if (!day) pick.day = null;
    const times = day ? day.times : []; // las horas dependen del día
    if (!times.includes(+pick.time)) pick.time = null;

    // Las opciones solo se rehacen si cambian, para no cerrar un menú abierto
    const state = [currentLang, open.map(d => d.key + d.times.length), times].join('|');
    if (state !== drawn) {
      drawn = state;
      fill(fields.service, rows.map(a => {
        const id = a.dataset.service;
        return [id, price(id) ? `${label(id)} · ${price(id)}` : label(id)];
      }));
      fill(fields.day, open.map(d => [d.key, d.offset === 0 ? text().today : d.offset === 1 ? text().tomorrow
        : format(d.date, { weekday: 'long', day: 'numeric', month: 'long' })]));
      fill(fields.time, times.map(m => [String(m), clock(m)]), day ? text().choose : text().day_first);
    }
    fields.time.disabled = !day;
    for (const group in fields) fields[group].value = pick[group] || '';

    const ready = pick.service && pick.day && pick.time;
    let message = text().pick;
    if (ready) {
      const service = label(pick.service) + (price(pick.service) ? ` (${price(pick.service)})` : '');
      message = text().message
        .replace('{service}', service)
        .replace('{date}', format(day.date, { weekday: 'long', day: 'numeric', month: 'long' }))
        .replace('{time}', clock(+pick.time))
        .replace(/\.\.$/, '.');
      send.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
    } else {
      send.removeAttribute('href');
    }
    send.setAttribute('aria-disabled', !ready);
    $('#bookSummary').textContent = message;
  }

  for (const group in fields) {
    fields[group].addEventListener('change', () => { pick[group] = fields[group].value; render(); });
  }
  rows[0] && document.querySelectorAll('#services a[data-service]').forEach(a =>
    a.addEventListener('click', () => { pick.service = a.dataset.service; render(); }));
  // Si la página quedó abierta, la hora elegida puede haber pasado
  send.addEventListener('click', e => { render(); if (!send.hasAttribute('href')) e.preventDefault(); });
  document.addEventListener('langchange', render);
  setInterval(render, 60000);
  render();
})();
