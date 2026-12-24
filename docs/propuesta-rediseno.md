# Urban Barber: análisis de competencia y propuesta de rediseño

Fecha de consulta: 23 de diciembre de 2026. No se modificó el código del sitio.

**Supuestos.** La petición no indicaba ciudad ni URLs. Se usó la dirección publicada en el sitio (Villa de Álvarez, Colima) y se entendió que "maxweb" es este proyecto.

## 0. Antes de rediseñar: hay una ficha que te contradice

[Fresha tiene una ficha "Urban barber"](https://www.fresha.com/lvp/black-barber-calle-luis-arvizu-negrete-ciudad-de-villa-de-alvarez-kq0kNz) en tu misma calle y número, con datos distintos a los de tu página:

| Dato | Tu página | Ficha de Fresha |
|---|---|---|
| Teléfono | 312 434 6300 | 313 122 9021 |
| Horario | Lun a sáb, 15:00 a 21:00 | Lun a vie 10:00 a 19:00; sáb 9:00 a 15:00 |
| Sitio web | este | urban.stardest.com |

La URL de la ficha dice `black-barber` y tu enlace de Facebook es `facebook.com/BlackBarber`. Puede ser un nombre anterior del negocio; no se pudo confirmar.

**Qué hacer:** confirmar los datos correctos, reclamar o corregir la ficha y comprobar que el Facebook sea el tuyo. Revisa también la colonia: tu página dice "Col. México" y el mapa de Google dice "Linda Vista".

## Paleta actual

Definida en `css/glass.css` (variables `:root` y `[data-theme="light"]`), la única hoja que carga `index.html`. Los colores con transparencia se anotan en hex de 8 dígitos.

| Rol | Variable | Tema oscuro | Tema claro |
|---|---|---|---|
| Fondo | `--bg` | `#070708` | `#E4E4E6` |
| Texto principal | `--text` | `#F4F4F5` | `#0D0D0F` |
| Texto secundario | `--soft` | `#B8B8BD` | `#4A4A50` |
| Primario (botón sólido) | `--solid` | `#F4F4F5` | `#0D0D0F` |
| Texto sobre primario | `--on-solid` | `#0A0A0B` | `#F7F7F8` |
| Bordes y divisores | `--line` | `#FFFFFF21` | `#00000021` |
| Vidrio, base | `--glass` | `#FFFFFF0E` | `#FFFFFF57` |
| Vidrio, parte alta | `--glass-top` | `#FFFFFF1C` | `#FFFFFF99` |
| Canto del vidrio | `--rim` / `--rim-low` | `#FFFFFF8C` / `#FFFFFF1A` | `#FFFFFF` / `#FFFFFF80` |
| Sombra | `--shade` | `#00000073` | `#28283229` |

- **No hay color de acento.** La identidad es monocroma y el acento es el contraste sólido (blanco o negro).
- Tonos fuera de las variables: degradado del título `#FFFFFF` a `#8D8D94`, y el fondo animado de `scripts/backdrop.js`, que genera grises.
- `css/barberShop.css`, `css/responsive.css` y `frameworks/natasha/nat.css` contienen colores anteriores (dorado `#FFBE13`, café `#74492E`, verde `#00FF88`). No están enlazados, así que no se consideran parte de la paleta.

## 1. Análisis de competencia

**Sobre el tráfico.** No se obtuvieron cifras de visitas ni de citas, ni siquiera estimadas. Por eso no se puede afirmar cuáles son las barberías "más visitadas". Se eligieron las que tienen presencia en línea visible en la zona. Las calificaciones de directorios son orientativas y pueden estar desactualizadas.

### Tabla comparativa

"s/d" significa sin dato visible.

| Negocio | Canal de cita | Precio del corte | Reseñas | Horario publicado | Fotos | Barberos |
|---|---|---|---|---|---|---|
| **Urban Barber (tú)** | WhatsApp sin mensaje prellenado | $200 | 3 testimonios; 5.0 (6) en Google | Sí, con estado abierto/cerrado | Ninguna de trabajos | s/d |
| [Méndez](https://mendezbarberia.com/) (V. de Álvarez y Colima) | Agenda en línea (AgendaPro), WhatsApp y llamada | $250 (según buscador) | 5.0 (29) en AgendaPro | Enlace "Ubicación y horario" | Local y equipo | 6 |
| [Los Santos](https://lossantosbarber.com/) (Colima) | WhatsApp y llamada; "Reservar" lleva a contacto | $150 | 3 testimonios, sin calificación | Sí | Galería de trabajos | 6 |
| [Alfa](https://www.instagram.com/alfabarbershop1/) (V. de Álvarez) | Llamada; solo Instagram | s/d | s/d | s/d | Publicaciones | s/d |
| [Edwin Barber Studio](https://www.fresha.com/lvp/edwin-barber-studio-jose-d-ruiz-villa-de-alvarez-vv1zJZ) | Llamada (Fresha) | s/d | 4.9 (39) en AgendaPro, según buscador | Sí (Fresha) | s/d | s/d |
| [Alejandro's](https://www.fresha.com/lvp/alejandros-barber-h-josefa-ortiz-de-dominguez-villa-de-alvarez-G5DyG3) | Llamada (Fresha) y web | s/d | s/d en la ficha | Sí (Fresha) | s/d | s/d |
| [RA Peluquería](https://www.fresha.com/lp/en/bt/barbershops/in/mx-colima/villa-de-%C3%A1lvarez) | Fresha | $200 (30 min) | 5.0 (760 a 772) en Fresha | s/d | s/d | s/d |
| [Imperial](https://cazalo.mx/listings/imperial-barbershop/) | Llamada (el número parece de relleno) | s/d | 4.4 (7) | Sí | Solo logo | s/d |

### Las dos con sitio propio

| Aspecto | Méndez | Los Santos |
|---|---|---|
| Orden | Menú: Paquetes, Paquete Rey, Nosotros, Cursos, Reseñas, Sucursales, Agendar | Portada con sedes, autolavado, Nosotros, Servicios, Precios, Equipo, Galería, Horario, Testimonios, Ubicaciones |
| Llamados a la acción | "Agendar" en la barra; tres botones en portada (agenda, WhatsApp, llamar); WhatsApp flotante | "Reservar" en portada; WhatsApp flotante |
| Fondo | Foto del local oscurecida | Carrusel de fotos; barra azul muy oscuro |
| Tipografía y jerarquía | Serif grande con una palabra en color de acento, texto sans, cifras destacadas | Sans condensada en mayúsculas |
| Espaciado | Columna izquierda, bloques compactos; en móvil los tres botones caben en la primera pantalla | Portada muy alta; en la captura móvil el carrusel salió en negro |
| Confianza | Desde 2013, 6 barberos, 2 sucursales, seguidores | Precios completos, equipo, galería, horario |

El orden de Méndez sale de su menú: el cuerpo de la página no se pudo leer completo. Las capturas solo permiten valorar bien la portada.

### Flujo de reserva

| Negocio | Pasos | Campos |
|---|---|---|
| Méndez (AgendaPro) | Servicio, profesional y hora, confirmación, datos y posible pago | La plantilla incluye nombre, apellidos, email, teléfono, identificación fiscal, dirección y comentarios. No se verificó cuáles exige en la práctica |
| Los Santos | Abrir WhatsApp o llamar y conversar | Ninguno en la web |
| Alfa, Edwin, Alejandro's, Imperial | Llamar | Ninguno en la web |
| **Tú** | 1 toque, abrir chat, redactar, negociar servicio y hora | Ninguno, pero el cliente escribe todo |

Nota: una de las direcciones de Méndez en AgendaPro (`mendezbarberia.agendapro.com/mx`) decía que no aceptaba reservas; la otra (`mendezbarberia.site.agendapro.com/mx`) sí mostraba el catálogo.

## 2. Diagnóstico

### Lo que hacen mejor y tú no

1. **Fotos.** Méndez y Los Santos muestran local, equipo o cortes. Tú solo muestras el logo, dos veces (barra y sección Nosotros).
2. **Acceso permanente a la cita.** Ambos tienen botón flotante de WhatsApp y Méndez además "Agendar" en la barra. En tu móvil no hay ningún botón de cita entre la portada y la sección de contacto.
3. **Cifras de confianza arriba.** Méndez pone años, barberos y sucursales en la portada. Tu 5.0 en Google solo se ve dentro del mapa, al final.
4. **Elegir servicio y hora sin conversar** (Méndez).
5. **Saber quién te va a atender** (Méndez y Los Santos).

### Lo que haces mejor

- Identidad visual coherente y distinta: los dos sitios revisados usan oscuro con dorado.
- Precios claros y agrupados, con combos. Varios competidores no muestran ninguno.
- Indicador "abierto / abrimos a las" calculado en vivo y día actual resaltado.
- Español e inglés, tema claro y oscuro.
- Sitio estático propio, sin registro ni intermediarios.
- Respeto a `prefers-reduced-motion` y `prefers-reduced-transparency`.

### Legibilidad y contraste

Ratios calculados sobre grises planos con la fórmula WCAG (mínimo 4.5:1 para texto normal). El fondo real es animado, así que son una aproximación; no se midió píxel a píxel.

| Caso (tema oscuro) | `--text` | `--soft` |
|---|---|---|
| Sobre `--bg` `#070708` | 18.3 | 10.2 |
| Brillo medio del satén (~`#242426`) | 14.1 | 7.8 |
| Zona clara del satén (~`#4A4A4C`) | 8.0 | 4.5 (límite) |
| La misma zona con vidrio encima | 5.9 a 6.9 | **3.3 a 3.8 (no cumple)** |
| Pico teórico junto al cursor (~`#6E6E70`) | 4.6 | **2.6 (no cumple)** |

- El riesgo está en el texto secundario dentro de tarjetas cuando pasa un pliegue claro: horarios, autores de reseñas y el texto de Nosotros.
- En tema claro los casos calculados cumplen (mínimo 4.9).
- Los destellos del fondo pueden pasar por detrás del texto.
- La lente de la portada deforma las letras de "Barber" y dificulta leer el nombre.
- El párrafo de Nosotros es un bloque largo y gris, pesado en móvil.

### Otros detalles encontrados

- "Limpieza facial" aparece dos veces, una con precio y otra sin él.
- "Otros Servicios" no tiene precios ni "desde $X".
- En inglés: "Service" debería ser "Services", una reseña dice "she gives" y el pie muestra "Hecho por".
- El pie dice 2025.
- Las imágenes `images/barbershop*.png` no deben usarse como fotos tuyas: `barbershop2.png` muestra el letrero de otra barbería y `barbershop.png` parece de archivo.

## 3. Estructura propuesta de la página de inicio

1. **Barra:** logo, Servicios, Trabajos, Ubicación, idioma, tema y **Reservar** (sólido, visible también en móvil).
2. **Portada:** nombre, una línea que diga qué y dónde ("Barbería en Villa de Álvarez"), botón **Reservar cita**, enlace "Ver precios" y una franja de confianza: `5.0 en Google (6)`, `Corte $200`, `Abierto hasta las 9 p.m.`
3. **Servicios y precios:** combos primero. Cada fila es un botón que abre la reserva con ese servicio elegido.
4. **Trabajos:** 6 a 8 fotos reales, con permiso de cada cliente.
5. **Reseñas:** las tres actuales más enlace "Ver todas en Google".
6. **Reserva:** panel de la sección 5.
7. **Ubicación y horario:** mapa, dirección, "Cómo llegar" y horario.
8. **Nosotros:** dos párrafos cortos, foto del equipo y la cita.
9. **Pie:** teléfono, redes y créditos.

El cambio principal es bajar "Nosotros", que hoy ocupa la segunda pantalla, y subir precios y trabajos.

## 4. Fondos y tratamiento visual (solo tu paleta)

| Zona | Fondo | Texto | Notas |
|---|---|---|---|
| Portada | Satén animado actual | `--text` | Único lugar con el efecto a plena intensidad |
| Servicios, reserva, horario | Panel con `--bg` al 70 % bajo el degradado del vidrio | `--text` y `--soft` | Sobre la zona `#4A4A4C` queda cerca de `#1B1B1C` y `--soft` sube a unos 8.7 |
| Trabajos | `--bg` sólido | `--text` | Las fotos necesitan un fondo quieto |
| Reseñas y Nosotros | Vidrio actual sobre satén atenuado con `--bg` al 40 % | `--text` | Separa secciones sin colores nuevos |
| Barra fija inferior (móvil) | `--bg` al 85 % con borde `--line` | Botón `--solid` | Aparece al salir de la portada |
| Opción de invertir | Una sola sección con `--solid` de fondo y `--on-solid` de texto (cerca de 18:1) | | Sugerida para Reserva |

- Jerarquía: `--text` para lo que se decide (servicio, precio, hora); `--soft` solo para apoyo.
- El sólido se reserva para la acción principal y la opción seleccionada. Lo secundario va con borde `--line`. Para controles táctiles conviene un borde más visible, `--soft`.
- Lente: quitarla o limitarla a escritorio y fuera de las letras.
- Destellos: reducirlos fuera de la portada.
- Fotos en color natural o en escala de grises, a decidir con fotos reales. La escala de grises encaja con la marca; el color muestra mejor las decoloraciones.

## 5. Tipografía, tamaños y jerarquía

Se conservan Marcellus (títulos y precios) y Hanken Grotesk (texto).

| Elemento | Hoy | Propuesto |
|---|---|---|
| H1 | `clamp(3.3rem, 12vw, 10rem)` | `clamp(3rem, 10vw, 7.5rem)`, para que los botones y la confianza entren en la primera pantalla |
| H2 | `clamp(2.1rem, 4.6vw, 3.9rem)` | `clamp(2rem, 3.6vw, 3rem)` |
| H3 | `clamp(1.5rem, 2.1vw, 1.9rem)` | 1.5rem |
| Texto | 17 px / 1.7 | 17 px / 1.6, máximo 60 caracteres por línea |
| Nombre del servicio | 17 px | 18 px, peso 500, en `--text` |
| Precio | 1.3rem | 1.6rem |
| Apoyo (duración, notas) | varios | 15 px mínimo, `--soft` |
| Cita inspiracional | tarjeta con serif | Más discreta, sin tarjeta |

- Alinear todos los H2 a la izquierda (hoy "Lo que dicen de nosotros" va centrado).
- Espacio entre secciones: de `clamp(4rem, 8vw, 7rem)` a `clamp(3rem, 6vw, 5rem)`.
- Textos más directos: la portada actual repite "Bienvenido", igual que el título de Nosotros.

## 6. Flujo de agenda propuesto

### Recomendado: panel en la página que arma el mensaje de WhatsApp

1. **Servicio** (ya elegido si vienes de la lista de precios).
2. **Día y hora:** fichas generadas con tu horario (hoy, mañana, otro día).
3. **Enviar por WhatsApp:** se abre el chat con el texto escrito.

> Hola, quiero agendar: Corte + Arreglo de barba ($300), viernes a las 5:00 p.m.

- Son 4 toques más "Enviar" en WhatsApp, y **cero campos**: tu barbería ya recibe el número y el nombre de perfil.
- No necesita servidor ni cuentas.
- **Límite:** no conoce la disponibilidad real. Debe decir "Solicitar horario" y la cita queda confirmada cuando respondes.
- Antes de construirlo necesitas definir la duración de cada servicio y el intervalo entre citas.

### Si quieres disponibilidad real

Enlazar un sistema de agenda (AgendaPro o Fresha, que ya usan negocios de la zona). Evita citas dobles, pero puede tener costo, pide más datos y saca al cliente de tu página. Revisa condiciones y precios antes de decidir.

### Primer paso, casi sin esfuerzo

Añadir un mensaje prellenado a los enlaces actuales: `https://wa.me/523124346300?text=Hola%2C%20quiero%20agendar%20una%20cita`.

## 7. Lista priorizada

### Impacto alto

1. Corregir o reclamar la ficha de Fresha y verificar teléfono, horario, colonia y Facebook.
2. Botón "Reservar" en la barra y barra fija en móvil.
3. Mensaje prellenado en WhatsApp y, después, el panel de 3 pasos.
4. Fotos reales de trabajos, local y equipo.
5. Franja de confianza en la portada, con enlace a las reseñas de Google.
6. Reforzar el fondo de las tarjetas para que `--soft` cumpla contraste.

### Impacto medio

7. Reordenar: precios y trabajos antes que Nosotros.
8. Precios o "desde $X" en Otros Servicios; quitar el facial duplicado; añadir duraciones.
9. Ajustar la escala tipográfica y acortar textos.
10. Invitar a clientes satisfechos a reseñar en Google (hoy hay 6).
11. Retirar o limitar la lente y atenuar destellos.

### Impacto bajo

12. Corregir los textos en inglés y el año del pie.
13. Añadir datos estructurados `HairSalon` y etiquetas para compartir.
14. Borrar CSS y scripts que no se usan (`barberShop.css`, `responsive.css`, `nat.css`, `menu.js`, `header.js`), tras confirmar que nada más los necesita.

## Fuentes consultadas

Las páginas se consultaron el 23 de diciembre de 2026.

- [Méndez Barbería](https://mendezbarberia.com/)
- [Méndez en AgendaPro, catálogo](https://mendezbarberia.site.agendapro.com/mx)
- [Méndez en AgendaPro, otra dirección](https://mendezbarberia.agendapro.com/mx)
- [Los Santos Barber](https://lossantosbarber.com/)
- [Alfa Barber Shop en Instagram](https://www.instagram.com/alfabarbershop1/)
- [Fresha: barberías en Villa de Álvarez](https://www.fresha.com/lp/en/bt/barbershops/in/mx-colima/villa-de-%C3%A1lvarez)
- [Fresha: Urban barber](https://www.fresha.com/lvp/black-barber-calle-luis-arvizu-negrete-ciudad-de-villa-de-alvarez-kq0kNz)
- [Fresha: Edwin Barber Studio](https://www.fresha.com/lvp/edwin-barber-studio-jose-d-ruiz-villa-de-alvarez-vv1zJZ)
- [Fresha: Alejandro's Barber](https://www.fresha.com/lvp/alejandros-barber-h-josefa-ortiz-de-dominguez-villa-de-alvarez-G5DyG3)
- [AgendaPro: barberías en Colima](https://agendapro.com/mp/mx/barberias-colima) (listado leído solo en parte, a través del buscador)
- [Cazalo: Imperial Barbershop](https://cazalo.mx/listings/imperial-barbershop/)
- Reseñas de Urban Barber en Google: visibles en el mapa incrustado de la página.
