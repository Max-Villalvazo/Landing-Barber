# Urban Barber: plan de implementación paso a paso

Basado en [`mejoras.md`](./mejoras.md) y [`propuesta-rediseno.md`](./propuesta-rediseno.md).

**Cómo usar este plan.** Ejecuta las fases en orden. Cada paso indica los archivos que toca y cómo saber que quedó terminado. No avances a la siguiente fase hasta cerrar la anterior. Haz un commit por fase para poder revertir una sola sin perder el resto.

**Reglas para todo el trabajo:**

- Todo texto visible nuevo debe tener clave `data-i18n` y traducción en **ES y EN** dentro de `scripts/i18n.js`.
- Usa solo la paleta de `css/glass.css` (variables `:root` y `[data-theme="light"]`). No agregues colores nuevos.
- No uses las imágenes `images/barbershop*.png` como fotos de trabajos.
- Cualquier cambio visible se prueba en **móvil, escritorio, tema claro y oscuro**, y en **ES y EN**.

---

## Fase 0. Datos y decisiones que necesito de ti (bloqueante)

Sin estos datos no se puede terminar varias fases. Consíguelos antes de empezar la fase 4.

| # | Dato | Lo usa | Estado (24 dic 2026) |
|---|---|---|---|
| 0.1 | Teléfono correcto | Fases 1, 2 | **Listo:** 312 434 6300 |
| 0.2 | Horario real | Fases 1, 2 | **Listo:** lunes a viernes de 3:00 a 9:00 p.m. (última cita 7:00 p.m.) y sábados de 8:00 a.m. a 4:00 p.m. (última cita 2:00 p.m., por confirmar). Cerrado en días festivos oficiales (`scripts/holidays.js`) |
| 0.3 | Colonia y Facebook correctos | Fases 1, 2 | **Listo:** colonia Linda Vista; se quitó el enlace de Facebook por ahora |
| 0.4 | Corregir la ficha de Fresha | Fase 1 | La ficha es del negocio. **Pendiente del dueño:** cambiar en Fresha el teléfono a 312 434 6300 y el horario a lunes a viernes de 3:00 a 9:00 p.m. y sábados de 8:00 a.m. a 4:00 p.m. |
| 0.5 | Políticas | Fase 4 | **Listo:** solo con cita; agendar con mínimo 1 hora de anticipación; 15 min de tolerancia; cancelar mínimo 1 hora antes; pago en efectivo o transferencia |
| 0.6 | Precio y duración de cada servicio | Fase 3 | Corte: 45 min. Combos: de 1 h a 1 h 20 min aprox. Los servicios sin precio se quitaron de la web. **Pendiente:** duración de barba, facial y niños |
| 0.7 | Nombre y foto del barbero | Fase 4 | Un solo barbero, el dueño. Nombre a mostrar y foto: **pendientes** |
| 0.8 | 6 a 12 fotos de trabajos y del local, con permiso de clientes | Fase 4 | 7 fotos de cortes en `images/haircuts/`. Permiso de clientes: **por confirmar**. Fotos del local: faltan |
| 0.9 | ¿Agenda con pagos (plataforma) o seguir con WhatsApp? | Fase 6 | **Listo:** seguir con WhatsApp |

**Hecho cuando:** tienes respuesta escrita para 0.1 a 0.6 y 0.9. Las fotos (0.7 y 0.8) pueden llegar después.

---

## Fase 1. Corregir datos y coherencia

Objetivo: que la web diga lo mismo que Google y Fresha.

1. **Confirmar el horario y el teléfono** y reemplazar en `index.html`: `#hours` (líneas de `data-day`), el enlace de WhatsApp en el pie, y el `#bookSend` de la sección de reserva.
2. **Corregir la dirección** en `<address>` y en el `<iframe>` del mapa si la colonia cambia.
3. **Corregir el año del pie** (`footer.rights` en `i18n.js` y el texto de `index.html`). Usar el año actual.
4. **Revisar "Sirviendo desde 2022"** (`hero.eyebrow`). Confirmar el año real.
5. ~~Quitar el "Limpieza facial" duplicado~~. **Hecho:** se quitó toda la tarjeta "Otros Servicios" porque sus servicios no tenían precio.
6. **Corregir textos en inglés** en `i18n.js`: "Service" a "Services", la reseña "she gives" y el texto "Hecho por".
7. **Reclamar o corregir la ficha de Fresha** (fuera del código).

**Hecho cuando:** un cliente que busca en Google y en Fresha ve el mismo teléfono, horario, dirección y año. Revisa ES y EN.

**Commit sugerido:** `fix: unify contact data and copy`

---

## Fase 2. Metadatos, SEO y accesibilidad básica

Objetivo: que los enlaces compartidos se vean bien y que aparezcas en búsquedas locales.

1. **Agregar en `<head>` de `index.html`:**
   - `<link rel="icon" href="./images/logo.svg">`
   - `og:title`, `og:description`, `og:image` (usar `images/urbanBarber.jpeg` o similar), `og:url` y `og:type`.
   - `<meta name="theme-color">` con `#070708`.
2. **Agregar JSON-LD `HairSalon`** en un `<script type="application/ld+json">` dentro de `<head>`. Incluir nombre, dirección, teléfono, horario (`openingHours`), URL, redes y, si se tiene, `aggregateRating`. Solo con datos verificados de la fase 1.
3. **Agregar enlace "Saltar al contenido"** como primer elemento de `<body>`, con estilo que solo aparece al recibir foco. Apunta a `#home` o `<main>`.
4. **Revisar contraste del texto secundario** (`--soft`) dentro de tarjetas. Ajustar en `css/glass.css` si no cumple 4.5:1, según `propuesta-rediseno.md`.

**Hecho cuando:**
- Compartir la URL en WhatsApp muestra título, descripción e imagen.
- Google Rich Results Test acepta el JSON-LD sin errores.
- Navegar solo con teclado muestra el enlace de salto.

**Commit sugerido:** `feat: add social meta, structured data and skip link`

---

## Fase 3. Reserva visible y precios completos

Objetivo: que reservar esté siempre a la vista y que el cliente sepa cuánto dura y cuánto cuesta.

1. **Agregar duración en cada servicio** en `index.html` (dentro de `<span>` junto al nombre, por ejemplo "45 min") con datos del paso 0.6.
2. ~~Agregar precio a "Otros Servicios"~~. **Ya no aplica:** se quitaron de la web.
3. **Mantener sincronizados** los `data-service` de `index.html` con los servicios que lee `scripts/booking.js`. Si cambias un nombre o precio, revisa `booking.js` para no romper el mensaje de WhatsApp.
4. **Revisar la barra fija `#bookbar`** en móvil: que no tape el pie ni el botón de WhatsApp flotante.
5. **Enlazar "Ver todas las reseñas"** en la franja del 5.0 (`hero.google` en `index.html`), apuntando al perfil de Google (`maps.google.com/?cid=...` ya existe).
6. **Pedir reseñas a clientes satisfechos** (fuera del código). Meta: pasar de 6 a 15 reseñas en Google. Actualizar la calificación de la portada cuando cambie.

**Hecho cuando:** en móvil, el botón Reservar se ve sin hacer scroll, cada servicio muestra precio y duración, y el mensaje de WhatsApp sigue saliendo bien al elegir un servicio.

**Commit sugerido:** `feat: show duration and complete prices, link all reviews`

---

## Fase 4. Contenido nuevo: políticas, equipo y galería

Objetivo: resolver las preguntas que hoy llegan por WhatsApp y dar confianza con rostros y trabajos reales. Requiere datos de la fase 0.

### 4a. Preguntas frecuentes y políticas

1. Agregar `<section id="faq">` en `index.html`, entre `#feedback` y `#book`.
2. Usar `<details>` y `<summary>` (sin JavaScript) para cada pregunta: cancelaciones, llegadas tarde, walk-ins, formas de pago, cambios de look, niños, si se necesita cita.
3. Agregar las claves en `scripts/i18n.js` (ES y EN) con prefijo `faq.`.
4. Agregar un enlace "Preguntas frecuentes" en el menú (`nav`) y en el menú móvil (`#mobile-menu`).

**Hecho cuando:** cada respuesta está en ES y EN, y el menú lleva a la sección.

### 4b. Equipo

1. Agregar `<section id="equipo">` con una tarjeta por barbero: foto, nombre, especialidad y botón "Reservar con [nombre]".
2. El botón lleva a `#book` y preselecciona al barbero. Para eso, en `scripts/booking.js` agregar un chip de barbero en la sección 1 o pasar el nombre en el mensaje de WhatsApp (`wa.me/...?text=`).
3. Guardar las fotos en `images/equipo/` con nombres en minúsculas y sin espacios. Comprimir a menos de 300 KB cada una.
4. Usar `loading="lazy"` y `alt` con el nombre del barbero.

**Hecho cuando:** cada barbero tiene foto, nombre y botón que lleva a reserva con su nombre en el mensaje.

### 4c. Galería de trabajos

1. Agregar `<section id="galeria">` con una cuadrícula de 6 a 12 fotos reales (`images/trabajos/`).
2. Comprimir cada foto a menos de 300 KB, con ancho máximo de 1200 px.
3. Usar `loading="lazy"`, `alt` descriptivo (por ejemplo "Degradado bajo con barba recortada") y `width`/`height` para evitar saltos de diseño.
4. Mostrar la galería en un grid con las mismas tarjetas `glass` del resto de la página. No usar carrusel automático.
5. Retirar la imagen `images/barbershop2.png` del sitio si sigue en uso.

**Hecho cuando:** hay al menos 6 trabajos reales, se ven bien en móvil y el peso de la página no sube más de lo razonable.

### 4d. Publicaciones de Instagram

1. Opción simple: 3 a 6 fotos de Instagram guardadas en `images/instagram/`, enlazadas a la publicación original.
2. Opción con widget: solo si el widget no carga scripts de terceros pesados ni rompe el tema claro/oscuro.

**Hecho cuando:** la sección muestra publicaciones recientes y cada imagen abre la publicación en Instagram.

**Commits sugeridos:** `feat: add faq and policies`, `feat: add barber team section`, `feat: add work gallery`.

---

## Fase 5. Paquetes y productos (opcional)

Solo si quieres vender paquetes o productos. Requiere decidir precios.

1. Agregar `<section id="paquetes">` con combos de servicios y precio mensual o por visitas, si lo decides.
2. Si vendes productos o tarjetas de regalo, primero decide si el pago será en tienda o por WhatsApp. No agregues pagos en línea sin decidirlo antes.
3. Mantener la misma estructura de tarjetas `glass`.

**Hecho cuando:** los paquetes tienen precio, qué incluyen y cómo se compran.

**Commit sugerido:** `feat: add packages section`

---

## Fase 6. Decisión sobre agenda con pagos (fuera del código)

Esta fase no cambia el código. Sirve para decidir si pasar de WhatsApp a una plataforma.

1. Compara precios vigentes de Booksy, Fresha, AgendaPro y Koalendar. Revisa comisiones, cobro de anticipo y recordatorios. Los precios de las fuentes cambian; confírmalos en cada sitio.
2. Si eliges una plataforma, la página solo necesita un botón de reserva que apunte a ella. El flujo de WhatsApp puede quedarse como respaldo.
3. Revisa que la ficha de la plataforma tenga el mismo teléfono, horario y dirección que la fase 1.

**Hecho cuando:** tienes una decisión escrita (sí o no) y, si es sí, una cuenta creada con datos correctos.

---

## Fase 7. Verificación final

Antes de considerar el trabajo terminado, revisa todo esto:

- [ ] Móvil (ancho de 375 px), escritorio y tablet: sin desbordes horizontales ni elementos tapados.
- [ ] Tema claro y oscuro: todo el texto cumple contraste 4.5:1 en tarjetas.
- [ ] Idioma ES y EN: no quedan claves sin traducir (`data-i18n` sin texto en `i18n.js`).
- [ ] `prefers-reduced-motion` y `prefers-reduced-transparency` siguen funcionando.
- [ ] Reserva por WhatsApp: el mensaje incluye servicio, día y hora correctos.
- [ ] Horario abierto/cerrado coincide con el horario real.
- [ ] Validador HTML (validator.w3.org) sin errores nuevos.
- [ ] Lighthouse en móvil: accesibilidad y SEO en 90 o más. Anota el puntaje antes y después.
- [ ] Las rutas de imágenes existen (`images/...`) y ninguna pesa más de 300 KB.
- [ ] Enlaces de Instagram y Google Maps abren en pestaña nueva con `rel="noopener"`.

**Commit sugerido:** `chore: final QA fixes`

---

## Resumen de orden

| Fase | Qué | Depende de | Bloquea |
|---|---|---|---|
| 0 | Datos y decisiones | Tú | 1, 3, 4 |
| 1 | Corregir datos | 0.1 a 0.4 | 2 |
| 2 | SEO y accesibilidad | 1 | 7 |
| 3 | Reserva y precios | 0.6 | 7 |
| 4 | Políticas, equipo y galería | 0.5, 0.7, 0.8 | 7 |
| 5 | Paquetes (opcional) | Decisión de precios | — |
| 6 | Agenda con pagos (opcional) | 0.9, fase 1 | — |
| 7 | Verificación final | Fases 1 a 4 | — |
