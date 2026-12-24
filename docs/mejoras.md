# Urban Barber: qué hacen las mejores barberías en línea y qué te falta

Fecha de revisión: 24 de diciembre de 2026.

**Alcance y límites.** Esta revisión combina dos fuentes: (1) comparativas y colecciones de diseño de barberías publicadas por constructores y plataformas de reserva, y (2) el código actual de este proyecto (`index.html`, `scripts/booking.js`). No abrí cada sitio citado para probar su flujo de reserva, así que trata los ejemplos como pistas y no como verificados. Muchas de las fuentes son de proveedores que venden software, así que sesgan hacia sus propias herramientas.

Complementa a [`propuesta-rediseno.md`](./propuesta-rediseno.md), que ya compara a los competidores locales de Villa de Álvarez. Aquí el foco es **qué patrones se repiten en las mejores páginas** y **cuáles te faltan**.

---

## 1. Lo que se repite en las mejores páginas

Las colecciones de diseño (por ejemplo [GlossGenius](https://glossgenius.com/blog/barber-website), [UENI](https://ueni.com/blog/barber-websites/), [Booknetic](https://www.booknetic.com/blog/barbershop-website-templates) y [Nanoglobals](https://nanoglobals.com/barbershop-websites/)) coinciden en estos puntos:

1. **Reservar siempre visible.** El botón de cita aparece en la barra superior en todas las páginas, no solo al final.
2. **Galería de trabajos.** Cortes reales, antes y después, y fotos del local. Se considera uno de los factores que más animan a reservar.
3. **Precios claros, con duración.** Menú de servicios con precio y, idealmente, tiempo estimado.
4. **Equipo con rostro.** Sección de barberos con foto, especialidad y enlace para reservar con cada uno.
5. **Reseñas visibles y reales.** Calificación de Google o de la plataforma de reservas en la portada, con enlace a todas las reseñas.
6. **Política clara.** Cancelaciones, llegadas tarde, si se aceptan walk-ins y qué pasa con pagos o anticipos.
7. **Ubicación y horario fáciles de encontrar.** Dirección, mapa, horario y estado abierto/cerrado.
8. **Redes con contenido.** Instagram no solo como enlace, sino con publicaciones recientes o una muestra visual.
9. **Pensado para el celular.** Probar el flujo de reserva en móvil es una recomendación repetida.
10. **Datos estructurados y metadatos** para que se vea bien al compartir y en búsquedas locales (Google Business Profile, schema.org, Open Graph).

---

## 2. Qué te falta frente a esos patrones

Revisé `index.html` y `scripts/booking.js` de la copia de trabajo actual. Lo marcado como **No** no aparece en el código.

| Patrón | ¿Lo tienes? | Evidencia en el proyecto |
|---|---|---|
| Reservar visible en todo momento | Parcial | Hay "Reservar" en la barra y una barra fija `#bookbar`, pero el resultado final es un mensaje de WhatsApp |
| Galería de trabajos | **No** | Solo hay logos e imágenes de marca; `images/barbershop*.png` no son trabajos tuyos (ver `propuesta-rediseno.md`) |
| Precios con duración | **No** | Hay precios, pero no tiempos. "Otros Servicios" no tiene precios |
| Sección de equipo | **No** | No hay barberos ni fotos del equipo |
| Reseñas visibles | Parcial | Tres testimonios escritos a mano y una calificación de 5.0 enlazada dentro de la portada; no hay enlace a todas las reseñas |
| Política de cancelación y llegadas | **No** | No existe sección de políticas ni preguntas frecuentes |
| Walk-ins | **No** | No se menciona si se aceptan clientes sin cita |
| Horario y estado abierto/cerrado | Sí | `#status` y `#hours` con el día actual resaltado |
| Mensaje prellenado de reserva | **Sí** | `scripts/booking.js` arma el mensaje con servicio, día y hora (`wa.me/...?text=...`). Esto corrige lo que dice `propuesta-rediseno.md` ("sin mensaje prellenado"); esa parte ya está resuelta en la copia de trabajo |
| Reserva con calendario real | **No** | La disponibilidad sale de un cálculo fijo en `booking.js`, no de una agenda; no sabe qué horas están ocupadas |
| Pago o anticipo en línea | **No** | No hay cobro ni depósito |
| Galería o publicaciones de Instagram | **No** | Solo un enlace al perfil |
| Metadatos para compartir (Open Graph) | **No** | `index.html` no tiene `og:*` ni `link rel="icon"` |
| Datos estructurados (`HairSalon`) | **No** | No hay JSON-LD |
| Página de productos o paquetes | **No** | Competidores como Méndez tienen paquetes y cursos (ver `propuesta-rediseno.md`) |
| Accesibilidad: enlace "saltar al contenido" | **No** | No hay enlace de salto en el `<body>` |

---

## 3. Mejoras, ordenadas por impacto y esfuerzo

### Impacto alto, esfuerzo bajo

1. **Agregar una sección de preguntas frecuentes y políticas.** Cancelaciones, llegadas tarde, walk-ins, formas de pago y qué pasa si llegas con un cambio de look. Reduce mensajes repetidos por WhatsApp. Es solo HTML y texto.
2. **Indicar precio y duración en cada servicio**, incluido "Otros Servicios". Así el cliente sabe cuánto tiempo le tomará la cita antes de escribir.
3. **Agregar `og:title`, `og:description`, `og:image` y un `link rel="icon"`** en `<head>`. Sin esto, los enlaces compartidos en WhatsApp e Instagram se ven pobres.
4. **Agregar datos estructurados `HairSalon`** (JSON-LD) con nombre, dirección, teléfono, horario y calificación. Ayuda a que aparezcas bien en búsquedas locales.
5. **Enlazar "Ver todas las reseñas"** al perfil de Google, en la misma franja donde aparece el 5.0.

### Impacto alto, esfuerzo medio

6. **Galería de trabajos reales.** Entre 6 y 12 fotos de cortes y barbas, con permiso de los clientes. Es lo que más repiten las fuentes y lo que hoy más te falta. Mientras no tengas fotos propias, no uses las de archivo.
7. **Sección de equipo.** Foto, especialidad y botón "Reservar con [nombre]" que prellene el mensaje con el barbero elegido. Esto también prepara el terreno para una agenda por barbero.
8. **Mostrar publicaciones recientes de Instagram** (con un widget o enlazando tres imágenes manuales). Le da vida a la página sin tener que actualizarla.

### Impacto medio, esfuerzo medio

9. **Página o sección de paquetes y productos.** Combos de cortes con membresía, tarjetas de regalo o venta de pomadas. Los competidores locales ya ofrecen paquetes; esto te da una razón para volver.
10. **Reserva con agenda real** si el volumen lo justifica. Las plataformas como Booksy, Fresha, AgendaPro y Koalendar resuelven disponibilidad, recordatorios y cobro de anticipo. Las fuentes citan reducciones de ausencias, pero las cifras vienen de proveedores y no las verifiqué. Hay un costo mensual y compromiso con una plataforma; decide después de ver precios vigentes.
11. **Recordatorios automáticos** por WhatsApp o SMS antes de la cita. Es una función típica de las plataformas de reserva.

### Impacto bajo, o pulido

12. **Enlace "Saltar al contenido"** y revisión de contraste en el texto secundario (ya lo señala `propuesta-rediseno.md`).
13. **Corregir la coherencia de datos.** El año del pie (2025), "Sirviendo desde 2022" y el horario deben coincidir con la ficha real. La propuesta ya señala una ficha de Fresha con datos distintos; resuélvelo antes de cualquier otra mejora.
14. **Idioma.** Si atiendes a turistas o clientes de habla inglesa, revisa los textos en inglés ya señalados en la propuesta.

---

## 4. Lo que tú haces mejor (para no perderlo)

- **Mensaje de WhatsApp prellenado** con servicio, día y hora, que los competidores locales no tienen.
- **Estado abierto/cerrado en vivo** y día actual resaltado.
- **Identidad visual consistente**, tema claro y oscuro, y respeto a `prefers-reduced-motion`.
- **Sin intermediarios ni registro.** El cliente no tiene que crear cuenta para pedir cita.

---

## 5. Siguiente paso sugerido

Si quieres avanzar sin esperar fotos ni decisiones grandes, el orden recomendado es: **1, 2, 3, 5 y 6 (sin fotos aún: sección de equipo con textos)**. Luego decide si vale la pena una plataforma de reserva con agenda real (punto 10), comparando precios vigentes de Booksy, Fresha, AgendaPro y Koalendar.

---

## Fuentes consultadas

- [GlossGenius: 12 mejores diseños de sitios para barberías](https://glossgenius.com/blog/barber-website)
- [UENI: 30 ejemplos de sitios de barberías](https://ueni.com/blog/barber-websites/)
- [Booknetic: plantillas de sitios para barberías](https://www.booknetic.com/blog/barbershop-website-templates)
- [Nanoglobals: 20 ejemplos de sitios para barberías (2026)](https://nanoglobals.com/barbershop-websites/)
- [Colorlib: sitios para barberías](https://colorlib.com/wp/barbershop-websites/)
- [HubSpot: sitios para barberías](https://blog.hubspot.com/website/barbershop-websites)
- [Wix: cómo hacer un sitio para barbería](https://www.wix.com/blog/how-to-make-a-barbershop-website)
- [Booksy para barberías](https://biz.booksy.com/barbers)
- [Fresha para barberías](https://www.fresha.com/for-business/barbershop)
- [Capterra: software para barberías](https://www.capterra.co.uk/directory/31458/barbershop/software)
- [Nicepage: plantillas de barbería](https://nicepage.com/es/k/barbero-plantillas-web)
- [Koalendar para barberías](https://koalendar.com/es/software-agendar-citas-para/barberias)
