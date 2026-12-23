// Liquid glass: el borde de cada vidrio refracta lo que tiene detrás.
// La refracción usa un filtro SVG en backdrop-filter, que hoy solo dibuja
// Chromium; en los demás navegadores queda el vidrio esmerilado de CSS.
(() => {
  const items = [...document.querySelectorAll('.glass:not(.map-card)')];
  const svg = document.getElementById('lenses');
  const chromium = navigator.userAgentData?.brands.some(b => b.brand === 'Chromium')
    || /Chrome\//.test(navigator.userAgent);
  const roomy = matchMedia('(min-width: 821px)');

  // Mapa de desplazamiento: rojo = eje x, verde = eje y, 128 = sin cambio
  function lensMap(w, h, radius, bezel) {
    const step = 2;
    const cw = Math.ceil(w / step), ch = Math.ceil(h / step);
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d');
    const image = ctx.createImageData(cw, ch);
    const hx = w / 2 - radius, hy = h / 2 - radius;
    for (let y = 0; y < ch; y++) {
      for (let x = 0; x < cw; x++) {
        const px = (x + 0.5) * step - w / 2, py = (y + 0.5) * step - h / 2;
        const qx = Math.abs(px) - hx, qy = Math.abs(py) - hy;
        let nx = 0, ny = 0, depth;
        if (qx > 0 && qy > 0) {
          const l = Math.hypot(qx, qy) || 1;
          nx = qx / l; ny = qy / l; depth = radius - l;
        } else if (qx > qy) { nx = 1; depth = radius - qx; } else { ny = 1; depth = radius - qy; }
        const k = Math.max(0, Math.min(1, 1 - depth / bezel));
        const bend = 1 - Math.sqrt(1 - k * k); // perfil de lente convexa
        const i = (y * cw + x) * 4;
        image.data[i] = 128 - Math.sign(px) * nx * bend * 127;
        image.data[i + 1] = 128 - Math.sign(py) * ny * bend * 127;
        image.data[i + 2] = 128;
        image.data[i + 3] = 255;
      }
    }
    ctx.putImageData(image, 0, 0);
    return canvas.toDataURL();
  }

  function build(el, index) {
    const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
    if (!w || !h || el.dataset.size === `${w}x${h}`) return;
    el.dataset.size = `${w}x${h}`;
    const isLens = !!el.closest('.lens');
    const radius = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2);
    const bezel = isLens ? w * 0.48 : Math.min(34, h / 2);
    const strength = isLens ? w * 0.3 : Math.min(90, h * 0.9);
    const id = `lens-${index}`;
    document.getElementById(id)?.remove();
    svg.insertAdjacentHTML('beforeend', `
      <filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
        <feImage href="${lensMap(w, h, radius, bezel)}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="map"/>
        <feGaussianBlur in="SourceGraphic" stdDeviation="${isLens ? 0.01 : 2}" result="soft"/>
        <feDisplacementMap in="soft" in2="map" scale="${strength}" xChannelSelector="R" yChannelSelector="G"/>
      </filter>`);
    el.style.setProperty('--lens', `url(#${id})`);
    el.classList.add('refracts');
  }

  if (chromium) {
    const sizes = new ResizeObserver(entries => {
      if (roomy.matches) entries.forEach(e => build(e.target, items.indexOf(e.target)));
    });
    items.forEach(el => sizes.observe(el));
    roomy.addEventListener('change', () => items.forEach((el, i) => {
      if (roomy.matches) build(el, i);
      else { el.classList.remove('refracts'); delete el.dataset.size; }
    }));
  }

  // El reflejo del borde sigue al cursor
  const seen = new Set();
  const watch = new IntersectionObserver(entries => entries.forEach(e => seen[e.isIntersecting ? 'add' : 'delete'](e.target)));
  items.forEach(el => watch.observe(el));
  let queued = false, mx = 0, my = 0;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX;
    my = e.clientY;
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const boxes = [...seen].map(el => [el, el.getBoundingClientRect()]);
      boxes.forEach(([el, b]) => {
        el.style.setProperty('--gx', `${mx - b.left}px`);
        el.style.setProperty('--gy', `${my - b.top}px`);
      });
    });
  }, { passive: true });
})();
