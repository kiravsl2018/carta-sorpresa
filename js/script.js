/* ===========================
   Carta sorpresa · 3 años
   Todo lo personal está aquí arriba, en CONFIG
   =========================== */

const CONFIG = {
  nombre: "Paola",
  // 3 de diciembre de 2023 a las 20:23 (hora de España)
  inicio: new Date("2023-12-03T20:23:00+01:00"),
  // Salida del viaje a Italia
  viaje: new Date("2027-01-02T00:00:00+01:00"),
  viajeFin: new Date("2027-01-06T00:00:00+01:00"),

  fotos: [
    { src: "img/07-selfie.jpg",  texto: "Tú y yo" },
    { src: "img/02-manos.jpg",   texto: "De la mano, siempre" },
    { src: "img/01-terraza.jpg", texto: "Esa mirada que me sigue enamorando" },
    { src: "img/06-feria.jpg",   texto: "Nuestras noches de feria" },
    { src: "img/05-beso.jpg",    texto: "Mi sitio favorito" },
    { src: "img/04-cocina.jpg",  texto: "Aunque te escondas, te veo" },
    { src: "img/03-vaquera.jpg", texto: "La vaquera más bonita del oeste (versión mini)" }
  ],

  carta: `Hace tres años, un 3 de diciembre a las 20:23, empezó lo mejor que me ha pasado.

Desde entonces han pasado muchos días, muchas risas, algún que otro enfado y un montón de momentos que guardo como si fueran oro. Contigo todo es más fácil, incluso lo difícil.

Gracias por aguantarme, por cuidarme y por ser mi casa aunque estemos lejos. Gracias por cada abrazo, por cada "¿has comido?" y por cada plan improvisado.

No sé qué nos traerá el futuro, pero sé que lo quiero contigo.

Feliz aniversario, mi amor. Por muchos años más.`
};

/* ---------- Nombre en todos los sitios ---------- */
document.querySelectorAll("[data-name]").forEach(el => (el.textContent = CONFIG.nombre));

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ===========================
   1. Sobre de entrada
   =========================== */
const intro = document.getElementById("intro");
const envelope = document.getElementById("envelope");

envelope.addEventListener("click", () => {
  if (envelope.classList.contains("is-open")) return;
  envelope.classList.add("is-open");
  const r = envelope.getBoundingClientRect();
  setTimeout(() => burstHearts(r.left + r.width / 2, r.top + r.height / 2, 24), 500);
  setTimeout(() => {
    intro.classList.add("is-gone");
    document.body.classList.remove("locked");
    revealVisible();
  }, reduceMotion ? 200 : 1700);
});

/* ===========================
   2. Corazones flotando de fondo
   =========================== */
const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");
let hearts = [];

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function newHeart(startAnywhere) {
  return {
    x: Math.random() * innerWidth,
    y: startAnywhere ? Math.random() * innerHeight : innerHeight + 20,
    size: 6 + Math.random() * 14,
    speed: 0.25 + Math.random() * 0.6,
    drift: Math.random() * Math.PI * 2,
    alpha: 0.12 + Math.random() * 0.25
  };
}

function drawHeart(x, y, s, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s / 16, s / 16);
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.bezierCurveTo(0, 0, -6, -2, -8, 2);
  ctx.bezierCurveTo(-10, 6, -6, 10, 0, 14);
  ctx.bezierCurveTo(6, 10, 10, 6, 8, 2);
  ctx.bezierCurveTo(6, -2, 0, 0, 0, 4);
  ctx.fillStyle = `rgba(214, 112, 136, ${alpha})`;
  ctx.fill();
  ctx.restore();
}

function animateHearts() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  hearts.forEach((h, i) => {
    h.y -= h.speed;
    h.drift += 0.01;
    drawHeart(h.x + Math.sin(h.drift) * 12, h.y, h.size, h.alpha);
    if (h.y < -30) hearts[i] = newHeart(false);
  });
  requestAnimationFrame(animateHearts);
}

resizeCanvas();
addEventListener("resize", resizeCanvas);
if (!reduceMotion) {
  const total = innerWidth < 600 ? 18 : 32;
  hearts = Array.from({ length: total }, () => newHeart(true));
  animateHearts();
}

/* Explosión de corazones (al abrir el sobre y al pulsar el botón final) */
function burstHearts(x, y, amount = 18) {
  if (reduceMotion) return;
  const emojis = ["❤", "💕", "💖", "💗"];
  for (let i = 0; i < amount; i++) {
    const el = document.createElement("span");
    el.className = "burst-heart";
    el.textContent = emojis[i % emojis.length];
    const angle = Math.random() * Math.PI * 2;
    const dist = 80 + Math.random() * 160;
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    el.style.setProperty("--dy", Math.sin(angle) * dist - 60 + "px");
    el.style.setProperty("--rot", (Math.random() * 60 - 30) + "deg");
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1500);
  }
}

/* ===========================
   3. Contador en directo
   =========================== */
const $ = id => document.getElementById(id);
const fmt = n => n.toLocaleString("es-ES");

$("since-date").textContent = CONFIG.inicio.toLocaleDateString("es-ES", {
  day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Madrid"
}) + " a las 20:23";

function updateCounter() {
  const diff = Math.max(0, Date.now() - CONFIG.inicio.getTime());
  const secs = Math.floor(diff / 1000);
  $("c-days").textContent = fmt(Math.floor(secs / 86400));
  $("c-hours").textContent = Math.floor((secs % 86400) / 3600);
  $("c-mins").textContent = Math.floor((secs % 3600) / 60);
  $("c-secs").textContent = secs % 60;

  // Números divertidos
  const now = new Date();
  let months = (now.getFullYear() - CONFIG.inicio.getFullYear()) * 12 + (now.getMonth() - CONFIG.inicio.getMonth());
  if (now.getDate() < CONFIG.inicio.getDate()) months--;
  $("s-months").textContent = months;
  $("s-weeks").textContent = fmt(Math.floor(secs / 604800));
  $("s-heartbeats").textContent = fmt(Math.floor((secs / 60) * 72)); // ~72 latidos por minuto
}
updateCounter();
setInterval(updateCounter, 1000);

/* ===========================
   4. Cuenta atrás del viaje
   =========================== */
function updateTrip() {
  const now = Date.now();
  const el = $("trip-countdown");
  if (now >= CONFIG.viajeFin.getTime()) {
    el.textContent = "Viaje cumplido ✓ ¿A dónde vamos ahora?";
  } else if (now >= CONFIG.viaje.getTime()) {
    el.textContent = "¡Ya estamos en Italia! 🇮🇹";
  } else {
    const days = Math.ceil((CONFIG.viaje.getTime() - now) / 86400000);
    el.textContent = days === 1 ? "¡Nos vamos mañana! ✈️" : `Faltan ${days} días para irnos ✈️`;
  }
}
updateTrip();
setInterval(updateTrip, 60000);

/* ===========================
   5. Galería + visor
   =========================== */
const gallery = $("gallery");
CONFIG.fotos.forEach((foto, i) => {
  const fig = document.createElement("figure");
  fig.className = "polaroid reveal";
  fig.tabIndex = 0;
  fig.style.setProperty("--rot", `${(i % 2 ? 1 : -1) * (1 + Math.random() * 2.5)}deg`);
  fig.style.transitionDelay = `${(i % 3) * 0.08}s`;
  fig.innerHTML = `<img src="${foto.src}" alt="${foto.texto}" loading="lazy"><figcaption>${foto.texto}</figcaption>`;
  fig.addEventListener("click", () => openLightbox(i));
  fig.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(i); } });
  gallery.appendChild(fig);
});

const lb = $("lightbox");
const lbImg = $("lb-img");
const lbCaption = $("lb-caption");
let current = 0;

function showPhoto(i) {
  current = (i + CONFIG.fotos.length) % CONFIG.fotos.length;
  lbImg.src = CONFIG.fotos[current].src;
  lbImg.alt = CONFIG.fotos[current].texto;
  lbCaption.textContent = CONFIG.fotos[current].texto;
}
function openLightbox(i) {
  showPhoto(i);
  lb.hidden = false;
  document.body.classList.add("locked");
  $("lb-close").focus();
}
function closeLightbox() {
  lb.hidden = true;
  document.body.classList.remove("locked");
}

$("lb-close").addEventListener("click", closeLightbox);
$("lb-prev").addEventListener("click", () => showPhoto(current - 1));
$("lb-next").addEventListener("click", () => showPhoto(current + 1));
lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });

document.addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showPhoto(current - 1);
  if (e.key === "ArrowRight") showPhoto(current + 1);
});

// Deslizar con el dedo en el móvil
let touchX = null;
lb.addEventListener("touchstart", e => (touchX = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) showPhoto(current + (dx < 0 ? 1 : -1));
  touchX = null;
});

/* ===========================
   6. Carta que se escribe sola
   =========================== */
const letterBody = $("letter-body");
let letterStarted = false;

function typeLetter() {
  if (letterStarted) return;
  letterStarted = true;
  const text = CONFIG.carta;
  if (reduceMotion) { letterBody.textContent = text; return; }
  letterBody.classList.add("typing");
  let i = 0;
  (function step() {
    letterBody.textContent = text.slice(0, ++i);
    if (i < text.length) {
      const ch = text[i - 1];
      setTimeout(step, ch === "\n" ? 380 : ".,".includes(ch) ? 180 : 28);
    } else {
      letterBody.classList.remove("typing");
    }
  })();
}

/* ===========================
   7. Aparecer al hacer scroll
   =========================== */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    if (entry.target.classList.contains("letter__paper")) typeLetter();
    observer.unobserve(entry.target);
  });
}, { threshold: 0.2 });

function revealVisible() {
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

/* ===========================
   8. Botón final
   =========================== */
$("love-btn").addEventListener("click", e => {
  const r = e.currentTarget.getBoundingClientRect();
  burstHearts(r.left + r.width / 2, r.top + r.height / 2, 30);
  $("love-answer").hidden = false;
  e.currentTarget.textContent = "Otra vez ❤";
});
