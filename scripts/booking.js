// Reserva: servicio, día y hora, y sale el mensaje de WhatsApp ya escrito.
// No consulta disponibilidad: la barbería confirma respondiendo el chat.
(() => {
  const PHONE = '523124346300';
  const FIRST = 15 * 60; // primera cita, en minutos desde medianoche
  const LAST = 19 * 60;  // última cita (se cierra a las 21:00)
  const STEP = 30;       // intervalo entre citas
  const NOTICE = 60;     // anticipación mínima para el mismo día
  const DAYS = 7;        // días hábiles que se ofrecen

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

  function slots(offset, minute) {
    const list = [];
    for (let m = FIRST; m <= LAST; m += STEP) if (offset > 0 || m >= minute + NOTICE) list.push(m);
    return list;
  }

  function days() {
    const t = now();
    const list = [];
    for (let offset = 0; list.length < DAYS; offset++) {
      const date = new Date(Date.UTC(t.year, t.month - 1, t.day + offset));
      const times = slots(offset, t.minute);
      if (date.getUTCDay() === 0 || isHoliday(date) || !times.length) continue; // domingos y festivos cerrado
      list.push({ key: date.toISOString().slice(0, 10), date, offset, times });
    }
    return list;
  }

  function chips(box, items, group) {
    box.replaceChildren(...items.map(([value, name]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = name;
      b.dataset.value = value;
      b.addEventListener('click', () => { pick[group] = value; render(); });
      return b;
    }));
  }

  function render() {
    const open = days();
    const day = open.find(d => d.key === pick.day);
    if (!day) pick.day = null;
    const times = (day || open[open.length - 1]).times;
    if (!times.includes(+pick.time)) pick.time = null;

    // Los botones solo se rehacen si cambian las opciones, para no perder el foco
    const state = [currentLang, open.map(d => d.key + d.times.length), times].join('|');
    if (state !== drawn) {
      drawn = state;
      chips($('#bookService'), rows.map(a => {
        const id = a.dataset.service;
        return [id, price(id) ? `${label(id)} · ${price(id)}` : label(id)];
      }), 'service');
      chips($('#bookDay'), open.map(d => [d.key, d.offset === 0 ? text().today : d.offset === 1 ? text().tomorrow
        : format(d.date, { weekday: 'short', day: 'numeric', month: 'short' })]), 'day');
      chips($('#bookTime'), times.map(m => [String(m), clock(m)]), 'time');
    }
    for (const [group, box] of [['service', '#bookService'], ['day', '#bookDay'], ['time', '#bookTime']]) {
      document.querySelectorAll(`${box} button`).forEach(b => b.setAttribute('aria-pressed', b.dataset.value === pick[group]));
    }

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

  rows[0] && document.querySelectorAll('#services a[data-service]').forEach(a =>
    a.addEventListener('click', () => { pick.service = a.dataset.service; render(); }));
  // Si la página quedó abierta, la hora elegida puede haber pasado
  send.addEventListener('click', e => { render(); if (!send.hasAttribute('href')) e.preventDefault(); });
  document.addEventListener('langchange', render);
  setInterval(render, 60000);
  render();
})();
