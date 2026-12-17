/* ═══════════════════════════════════════════════════════════════
   ROYAL SACRED · GOLD EDITION — main.js
   Sobre · Portada · Calendario · Cuenta regresiva · Audio
   ═══════════════════════════════════════════════════════════════ */

/* ══════════ DATOS DEL EVENTO — editar aquí ══════════ */

const INVITATION = {
  nombre:   "Florencia",
  eyebrow:  "Mi Primera Comunión",
  fechaCorta: "Domingo · 27 · Diciembre · 2026",
  fechaLarga: "Domingo 27 de diciembre de 2026",

  /* Objetivo de la cuenta regresiva: 27 dic 2026, 12:00 M. */
  evento: new Date(2026, 11, 27, 12, 0, 0),

  /* WhatsApp — número con código de país (57 = Colombia) */
  whatsapp: "573107180804",
  mensaje: "Hola, deseo confirmar mi asistencia a la Primera Comunión de Florencia, el domingo 27 de diciembre.",
};

/* ══════════ Utilidades ══════════ */

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const MESES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

/* ══════════ 00 · Sobre de apertura ══════════ */

const screen   = $("#envelopeScreen");
const body     = document.body;
let   opened   = false;

function openInvitation() {
  if (opened) return;
  opened = true;

  /* El gesto de apertura desbloquea el audio */
  playMusic();
  showSoundToggle();

  if (reduceMotion) {
    screen.classList.add("is-open");
    screen.setAttribute("aria-hidden", "true");
    body.classList.remove("is-locked");
    body.classList.add("is-revealed");
    return;
  }

  screen.classList.add("is-opening");

  setTimeout(() => {
    screen.classList.add("is-open");
    screen.setAttribute("aria-hidden", "true");
    body.classList.remove("is-locked");
    body.classList.add("is-revealed");
  }, 1750);
}

screen.addEventListener("click", openInvitation);
screen.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openInvitation(); }
});
screen.addEventListener("contextmenu", (e) => e.preventDefault());

/* ══════════ Audio en bucle infinito ══════════ */

const music    = $("#bgMusic");
const soundBtn = $("#soundToggle");
let   musicOn  = false;

music.loop = true; // refuerzo explícito del bucle

function showSoundToggle() {
  soundBtn.hidden = false;
  requestAnimationFrame(() => soundBtn.classList.add("is-visible"));
}

async function playMusic() {
  try {
    await music.play();
    musicOn = true;
    soundBtn.classList.add("is-playing");
  } catch {
    musicOn = false;
    soundBtn.classList.remove("is-playing");
  }
}

function pauseMusic() {
  music.pause();
  musicOn = false;
  soundBtn.classList.remove("is-playing");
}

/* Si por alguna razón el `loop` no actúa, reiniciamos al terminar */
music.addEventListener("ended", () => {
  if (musicOn) { music.currentTime = 0; music.play().catch(() => {}); }
});

soundBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  musicOn ? pauseMusic() : playMusic();
});

/* ══════════ 03 · Calendario del mes del evento ══════════ */

function buildCalendar() {
  const grid = $("#calendarGrid");
  const title = $("#calendarMonth");
  if (!grid) return;

  const y = INVITATION.evento.getFullYear();
  const m = INVITATION.evento.getMonth();
  const diaEvento = INVITATION.evento.getDate();

  if (title) title.textContent = `${MESES[m]} ${y}`;

  /* Lunes = 0 … Domingo = 6 */
  const primerDia = new Date(y, m, 1).getDay();
  const offset = (primerDia + 6) % 7;
  const diasMes = new Date(y, m + 1, 0).getDate();

  const fragment = document.createDocumentFragment();

  for (let i = 0; i < offset; i++) {
    const cell = document.createElement("span");
    cell.className = "is-empty";
    cell.textContent = "·";
    fragment.appendChild(cell);
  }

  for (let d = 1; d <= diasMes; d++) {
    const cell = document.createElement("span");
    cell.textContent = d;
    if (d === diaEvento) {
      cell.className = "is-event";
      cell.setAttribute("aria-label", `Día del evento: ${d} de ${MESES[m]}`);
    }
    fragment.appendChild(cell);
  }

  grid.appendChild(fragment);
}

/* ══════════ 04 · Cuenta regresiva ══════════ */

function pad(n) { return String(n).padStart(2, "0"); }

function updateCountdown() {
  const now = new Date();
  let diff = INVITATION.evento - now;

  if (diff <= 0) {
    /* Evento en curso o pasado: mostramos 00 */
    diff = 0;
  }

  const dias     = Math.floor(diff / 86400000);
  const horas    = Math.floor((diff % 86400000) / 3600000);
  const minutos  = Math.floor((diff % 3600000) / 60000);
  const segundos = Math.floor((diff % 60000) / 1000);

  const el = $("#countdown");
  if (!el) return;

  el.querySelector("[data-days]").textContent     = pad(dias);
  el.querySelector("[data-hours]").textContent    = pad(horas);
  el.querySelector("[data-minutes]").textContent  = pad(minutos);
  el.querySelector("[data-seconds]").textContent  = pad(segundos);
}

/* ══════════ 09 · Formulario RSVP → WhatsApp ══════════ */

function initRsvp() {
  const form     = $("#rsvpForm");
  const direct   = $("#whatsappDirect");
  const nameIn   = $("#rsvpName");
  const attend   = $("#rsvpAttend");
  const guestsF  = $("#rsvpGuestsField");
  const guests   = $("#rsvpGuests");
  const message  = $("#rsvpMessage");

  const waBase = INVITATION.whatsapp ? `https://wa.me/${INVITATION.whatsapp}` : "";

  /* Enlace directo (siempre disponible) */
  if (direct) {
    if (waBase) {
      direct.href = `${waBase}?text=${encodeURIComponent(INVITATION.mensaje)}`;
    } else {
      direct.hidden = true;
    }
  }

  if (!form || !waBase) return;

  /* Ocultar "número de personas" si no asiste */
  attend.addEventListener("change", () => {
    guestsF.hidden = attend.value === "no";
  });

  /* Quitar error al escribir */
  nameIn.addEventListener("input", () => {
    nameIn.closest(".rsvp__field").classList.remove("is-invalid");
  });

  /* Envío */
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = nameIn.value.trim();
    if (!nombre) {
      nameIn.closest(".rsvp__field").classList.add("is-invalid");
      nameIn.focus();
      return;
    }

    const asiste = attend.value === "si";
    const personas = guests.value;
    const extra = message.value.trim();

    let texto = "Hola\n";
    texto += "Deseo confirmar mi asistencia a la Primera Comunión de Florencia.\n\n";
    texto += `Nombre: ${nombre}\n`;
    texto += `Asistencia: ${asiste ? "Sí, con gusto" : "No podré asistir"}\n`;
    if (asiste) texto += `Personas: ${personas}\n`;
    if (extra)  texto += `Mensaje: ${extra}\n`;
    texto += "\nDomingo 27 de diciembre de 2026";

    window.open(`${waBase}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  });
}

/* ══════════ Reveals al hacer scroll ══════════ */

function initReveals() {
  const targets = $$("[data-reveal]");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -6% 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ══════════ Portada · datos ══════════ */

function applyData() {
  const name = $("#coverName");
  if (name) name.textContent = INVITATION.nombre;

  const eyebrow = $("#coverEyebrow");
  if (eyebrow) eyebrow.textContent = INVITATION.eyebrow;

  const date = $("#coverDate");
  if (date) {
    date.innerHTML = `
      <span class="cover__date-rule" aria-hidden="true"></span>
      ${INVITATION.fechaCorta}
      <span class="cover__date-rule" aria-hidden="true"></span>`;
  }
}

/* ══════════ Boot ══════════ */

applyData();
buildCalendar();
initRsvp();
updateCountdown();
setInterval(updateCountdown, 1000);
initReveals();
