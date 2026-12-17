# MISIÓN 01 — Ingeniería inversa del diseño y propuesta visual

**Proyecto:** Invitación digital de Primera Comunión — concepto *ROYAL SACRED · GOLD EDITION*
**Referencia:** https://mis.xv-eliana.momentsbybl.com/ (Moments by Be Legends · Mis XV Años)
**Fecha:** 17 de diciembre de 2026
**Estado:** ⏳ PENDIENTE DE VALIDACIÓN DEL DIRECCIONAMIENTO ARTÍSTICO

---

## 1. Evidencia de investigación (código inspeccionado, no suposiciones)

Se descargó y analizó el HTML crítico, el CSS (93 KB) y el bundle JS (545 KB) de la referencia.

### 1.1 Tecnología detectada

| Aspecto | Hallazgo (evidencia) |
| --- | --- |
| Framework | SPA React + Vite (bundles `index-*.js`, `routes-*.js`, hidratación SSR) |
| Estilos | Utilidades tipo Tailwind + CSS propio con ~40 `@keyframes` |
| Fuentes | Google Fonts: **Allura, Cormorant Garamond (300–700), Montserrat (300–600)** |
| Paleta real en CSS | Oro `#c9a15b` / `#e5c98f`, marfil `#fff9f7`, vino rosado `#70474f`, rosas `#fbeaec` `#f4cdd3` `#f6c3ce` |
| Audio | `<audio loop preload="auto" playsInline>` + desbloqueo por gesto (`touchstart` ×7, `pointerdown` ×4 en bundle) |
| Scroll reveal | Clase `reveal` + `IntersectionObserver` (2 referencias en bundle) |
| Cuenta regresiva | `setInterval` (6 usos) → markup `00 Días · 00 Horas · 00 Minutos · 00 Segundos` |
| Entrada | Overlay `invitation-waiting` + keyframes `invitation-reveal` / `magic-veil` (velo inicial) |
| CTA social | `wa.me/573105250416?text=...` (mensaje precodificado) y `maps.google.com/?q=lat,long` |

**Límite de la evidencia:** no se ejecutó la página en navegador; las animaciones se documentaron desde CSS/HTML, no desde render observado.

### 1.2 Arquitectura observada (6 bloques `<section>`)

| # | Bloque | Composición observada |
| --- | --- | --- |
| 00 | Velo de entrada | `invitation-waiting` + "Toca la pantalla para activar el sonido" |
| 01 | Portada | `min-h-[88dvh]`, tiara con `drop-shadow`, 5 destellos `sparkle-pop` escalonados, eyebrow "Mis XV Años" (`tracking-[0.42em]` uppercase), H1 `name-shine` con `rise-in` escalonado (0.5s/0.7s), foto sangrada al borde inferior (`w-[108%]`) |
| 02 | Mensaje + calendario | Párrafo emotivo, rejilla del mes con `accordion-down/up`, día resaltado, hora con ícono |
| 03 | Cuenta regresiva | 4 cifras `00` con unidades en versalitas |
| 04 | Lugar | Ícono pin, H2, dirección, botón "Ver ubicación" |
| 05 | Vestimenta + confirmación | Imagen de paleta, texto de color reservado, H2 + botón WhatsApp |
| 06 | Cierre | "Hecho con amor por" + logo + pista de sonido |

### 1.3 Catálogo de motion (~40 keyframes, categorizado)

- **Entrada:** `rise-in`, `crown-drop`, `princess-rise`, `invitation-reveal`, `magic-veil`
- **Ambiente:** `butterfly-path-1/2/3`, `butterfly-flap`, `dust-float`, `glitter-float`, `star-twinkle`, `halo-breathe`, `sparkle-pop`
- **Brillo editorial:** `name-sheen`, `title-shine`, `shimmer-line`, `glitter-sweep`
- **Interacción:** `tap-ripple`, `hand-tap`, `glow-burst` (pulso de "toca la pantalla")
- **Acordionado:** `accordion-down/up` (calendario), `caret-blink`

### 1.4 Decisiones de diseño de la referencia que SÍ reutilizamos (patrones, no apariencia)

1. Portada a pantalla completa con pieza gráfica central + nombre tipográfico protagonista.
2. Eyebrow en versalitas con tracking amplio sobre el nombre.
3. Reveals escalonados al hacer scroll (IntersectionObserver).
4. Cuenta regresiva de 4 unidades con tipografía display.
5. Bloque de calendario con el día resaltado.
6. CTA de confirmación por WhatsApp con mensaje precodificado.
7. Enlace directo a Google Maps.
8. Activación de audio por gesto del usuario (política de autoplay).
9. Cierre con créditos + control de sonido.

### 1.5 Lo que se rediseña por completo

| Referencia (XV) | Nuestra propuesta (Primera Comunión) |
| --- | --- |
| Tiara / corona | **Cruz dorada delicada** con arco/halo sutil |
| Mariposas animadas | **Motas de luz y destellos** (`light-dust`, `sparkle-cross`) |
| Foto recortada tipo princesa | **Retrato editorial en marco arqueado** (arco sacro) |
| Rosa / fucsia / vino | **Marfil / champagne / dorado** |
| "Color rosado reservado" | **Código de vestimenta** con muestras de paleta |
| Estética quinceañera | **Sacred / Heavenly + Luxury Editorial** |
| Sin galería, sin recepción | **Galería fotográfica + bloque de recepción** (adiciones propias) |

**Diferenciador crítico:** las tipografías de la referencia son exactamente Allura + Cormorant Garamond + Montserrat. La diferenciación no será tipográfica sino de **composición, paleta, ornamento y contención en el motion**.

---

## 2. PROPUESTA — ROYAL SACRED · GOLD EDITION

### 2.1 Paleta con roles definidos

| Rol | Color | Uso |
| --- | --- | --- |
| Fondo base | Ivory `#F8F5ED` | Fondo global de la página |
| Superficie | Champagne `#E9DFC9` | Tarjetas, bloques alternos, calendario |
| Acento principal | Gold `#C6A66B` | Líneas, ornamentos, botones, cruz |
| Brillo | Gold Light `#E5C98F` | Destellos, sheen, hover |
| Neutro estructural | Beige `#D8D0C4` | Bordes, divisores, iconografía secundaria |
| Elevación | Blanco `#FFFFFF` | Tarjetas elevadas, galería |
| Texto principal | Bronze Deep `#4A4235` | Cuerpo de texto (legibilidad sobre marfil) |
| Título sobre marfil | Gold Dark `#8A7445` | H2/H3 ornamentales (contraste AA verificado) |

### 2.2 Tipografía

- **Cormorant Garamond** (300/400/500/600): nombre protagonista, H2, cifras de cuenta regresiva.
- **Montserrat** (300/400/500/600): eyebrows en versalitas (`tracking 0.3–0.42em`), cuerpo, botones, unidades.
- **Allura**: toques caligráficos puntuales — "Primera Comunión", saludos, firma del cierre. **Nunca** en información funcional.

### 2.3 Sistema de motion (presupuesto: "calm luxury")

- Duración base 0.6–1.2s, easing `cubic-bezier(0.22, 1, 0.36, 1)`.
- Reveals al scroll con `IntersectionObserver`, stagger de 100–150 ms.
- Un solo elemento "shine" por pantalla (sheen del nombre en portada).
- Destellos `sparkle-pop` sutiles, opacidad ≤ 0.9, sin parpadeo rápido.
- `prefers-reduced-motion`: desactiva ambientes, mantiene reveals instantáneos.
- **Evitar:** mariposas, glitter intenso, rebotes, animaciones > 1.5 s.

### 2.4 Sobre de apertura (decisión adoptada ✅)

La referencia **no** tiene sobre: tiene un velo con "toca la pantalla para activar el sonido".
Nuestra propuesta **fusiona ambas cosas en un solo gesto**:

1. Pantalla completa marfil con sobre dorado y lacre en forma de cruz.
2. Eyebrow en Allura: *"Hay una invitación para ti"* + indicador "Toca para abrir".
3. Al tocar: el lacre se rompe (200 ms), la solapa gira en 3D (0.9 s), la tarjeta sube y la portada se revela.
4. **Ese mismo toque desbloquea el audio** (cumple la política de autoplay con un gesto natural).
5. Control flotante de sonido visible a partir de ahí.

### 2.5 Arquitectura de secciones (12 bloques)

| # | Sección | Diseño | Funcional |
| --- | --- | --- | --- |
| 00 | Sobre de apertura | Sobre + lacre con cruz, full-screen | Desbloquea audio, transición a portada |
| 01 | Portada | Cruz dorada + arco, eyebrow "Primera Comunión", nombre display, retrato en marco arqueado, destellos | — |
| 02 | Mensaje familiar | Card champagne, cita inicial en Allura, texto en Montserrat | — |
| 03 | Fecha y calendario | Calendario del mes con día resaltado en gold, hora con ícono | — |
| 04 | Cuenta regresiva | 4 cifras Cormorant + unidades Montserrat versalitas | `setInterval` dinámico |
| 05 | Ceremonia religiosa | H2, iglesia, dirección, horario, botón "Ver en Google Maps" | Enlace `maps.google.com` |
| 06 | Recepción (si existe) | Mismo patrón que ceremonia, tono distinto | Enlace Maps |
| 07 | Código de vestimenta | Muestras de color en círculos (paleta) + recomendación | — |
| 08 | Galería | Grid editorial 2–3 columnas con lightbox suave | Lightbox JS |
| 09 | Confirmación | H2 + texto + botón WhatsApp con mensaje predefinido | `wa.me` con mensaje codificado |
| 10 | Despedida | Agradecimiento en Allura, foto de cierre o cruz ornamental | — |
| 11 | Cierre / créditos | Versalitas, control de sonido persistente | Toggle audio |

### 2.6 Decisiones técnicas

- **HTML5 + CSS3 + JavaScript vanilla, sin build.** La referencia usa React/Vite; nosotros no, a propósito: despliegue en cualquier hosting estático (Netlify, GitHub Pages, Vercel) sin dependencias.
- Estructura:

```
primera_comunion/
├── index.html
├── css/
│   ├── styles.css        ← sistema de diseño (variables, tipografía, motion)
│   └── sections.css      ← secciones concretas
├── js/
│   ├── main.js           ← boot, reveals, audio, sobre
│   ├── countdown.js      ← cuenta regresiva
│   └── gallery.js        ← lightbox
├── assets/
│   ├── img/              ← fotos de la niña, cruz, ornamentos
│   └── audio/            ← música ambiental (mp3)
└── MISION-01-propuesta.md
```

- Responsive mobile-first (el 95% del tráfico de invitaciones es móvil), `dvh` para portada, imágenes `loading="lazy"` salvo portada.

---

## 3. Criterios de calidad (aceptación de la misión)

1. La fotografía de la niña es el protagonista absoluto de portada y galería.
2. Cada sección es coherente con el sistema (paleta, tipografía, motion).
3. Cero elementos de quinceañera: ni coronas, ni rosados dominantes, ni mariposas.
4. La invitación no parece plantilla genérica: composición editorial, ornamento propio.
5. Funciona impecable en un iPhone de 375 px y en desktop.
6. Sobre → portada → scroll → WhatsApp, con audio, sin fricción.

---

## 4. Pendiente antes de Misión 02

- [ ] Validar dirección artística y estructura (esta propuesta).
- [ ] Datos reales: nombre, fecha, hora, iglesia, dirección, recepción, WhatsApp, código de vestimenta.
- [ ] Fotografías de la niña (portada + galería).
- [ ] Música ambiental (archivo o decisión de omitir).
