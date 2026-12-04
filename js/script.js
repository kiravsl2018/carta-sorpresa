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

  // Primer párrafo de la carta (se escribe solo, letra a letra)
  intro: `Hace tres años, un 3 de diciembre a las 20:23, empezó lo mejor que me ha pasado.

Una carta normal se me quedaba corta, así que te he hecho esta un poquito más especial.`,

  // Cada foto va con su título, su párrafo y su pie de foto
  fotos: [
    {
      src: "img/03-vaquera.jpg",
      titulo: "Antes de conocerte",
      texto: "Empiezo por aquí porque esta foto me puede. Ver como ese lado coqueto, esa sonrisita, esa mirada pícara no se han ido después de tantísimos años me encanta de tí, porque nunca sé que tontería vas a soltar que nadie se espere. Esa forma única tuya de sonreír y que hasta el día mas oscuro se vuelva azul me tiene enamorado. Y nunca me voy a cansar de eso.",
      pie: "La vaquera más bonita del oeste"
    },
    {
      src: "img/07-selfie.jpg",
      titulo: "Tú y yo",
      texto: "Y luego llegaste tú, la de ahora. No necesito nada más que esto: estar a tu lado, hacer el tonto, sonreír, y sin saber muy bien por qué, enamorarme cada día más por tí.",
      pie: "Así de simple"
    },
    {
      src: "img/02-manos.jpg",
      titulo: "De copeteoo",
      texto: "Me encanta cogerte de la mano. En la calle, en una terraza o en el sofá. Es lo más pequeño del mundo y a la vez lo que más tranquilo me deja. Si alguna vez dudas, mira esta foto y le dices: Red Label con Coca-Cola porfavor.",
      pie: "Siempre"
    },
    {
      src: "img/01-terraza.jpg",
      titulo: "Esa mirada",
      texto: "Que te digo mi vida, tu y tu gusto porque te hagan fotos. Se nota en tu mirada que estabas super comoda jeje. Pero bueno que le hacemos yo te he comprado asi y tengo la fe de que nos hagamos mas fotitos, que no veas la que he liado para hacerte esta cartita xdd",
      pie: "Mi vista favorita"
    },
    {
      src: "img/06-feria.jpg",
      titulo: "Nuestras noches",
      texto: "Es una foto simple. Tu, yo, un besico, pero cada vez que la veo o me acuerdo del momento, me hace recordar los momentos preciosos que hemos pasado durante estos 3 años.",
      pie: "Tú y nadie más"
    },
    {
      src: "img/05-beso.jpg",
      titulo: "Mi sitio favorito",
      texto: "Da igual el día que haya tenido: llegas tú, me das uno de estos y se me olvida todo. Tus besos son mi sitio favorito del mundo.",
      pie: "Aquí me quedo"
    },
    {
      src: "img/04-cocina.jpg",
      titulo: "Tú siendo tú",
      texto: "También te quiero asi: con la capucha puesta, la taza en la mano y tapándote la cara porque no quieres foto. La Paola de andar por casa es mi favorita, que lo sepas. Y la Paola vergonzosa es la mejor, eres una persona muuy grande pero cuando te pones vergonzosa-graciosa te vuelves super diminuta y me pareces la cosa mas mona del mundo entero",
      pie: "Aunque te escondas, te veo"
    }
  ],

  // Último párrafo, antes de la firma
  cierre: `Gracias por estos tres años. Por aguantarme, por cuidarme, por cada abrazo y por cada plan improvisado. Contigo todo es más fácil, incluso lo difícil.

Parte mala de la carta: Siento mucho ser tan pesado, intenso, repetitivo, agonbiante, repelente, mal hablado, y un largo etc de cosas que hago regular, se que soy el unico capaz de sacarte de las casillas pero bueno que yo me esfuerzo en no hacerlo ehh, que tampoco es todo malo jo.
Que eso, que te amo que te adoro, que lo siento por ser como soy y te juro que voy a cambiar por ti mi amor, por una vida entera contigo.

No sé qué nos traerá el futuro, pero sé que lo quiero contigo.

Feliz aniversario al amor de mi vida. Por muchos años más.`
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
   5. La carta: intro, fotos con su párrafo y cierre
   =========================== */
const entries = $("entries");
const escapeHTML = t => t.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

CONFIG.fotos.forEach((foto, i) => {
  const entry = document.createElement("div");
  entry.className = "entry";
  const rot = (i % 2 ? 1 : -1) * (1.5 + Math.random() * 2);
  entry.innerHTML = `
    <div class="entry__photo reveal">
      <figure class="polaroid" tabindex="0" style="--rot:${rot}deg" aria-label="Ver foto en grande">
        <img src="${foto.src}" alt="${escapeHTML(foto.pie)}" loading="lazy">
        <figcaption>${escapeHTML(foto.pie)}</figcaption>
      </figure>
    </div>
    <div class="entry__body reveal">
      <h3 class="entry__heading">${escapeHTML(foto.titulo)}</h3>
      <p class="letter__text">${escapeHTML(foto.texto)}</p>
    </div>`;
  const fig = entry.querySelector(".polaroid");
  fig.addEventListener("click", () => openLightbox(i));
  fig.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(i); } });
  entries.appendChild(entry);
});

$("letter-closing").textContent = CONFIG.cierre;

/* Visor de fotos a pantalla completa */
const lb = $("lightbox");
const lbImg = $("lb-img");
const lbCaption = $("lb-caption");
let current = 0;

function showPhoto(i) {
  current = (i + CONFIG.fotos.length) % CONFIG.fotos.length;
  lbImg.src = CONFIG.fotos[current].src;
  lbImg.alt = CONFIG.fotos[current].pie;
  lbCaption.textContent = CONFIG.fotos[current].pie;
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
   6. Primer párrafo que se escribe solo
   (el texto completo ya ocupa su sitio, así la página no salta)
   =========================== */
const intro_p = $("letter-intro");
intro_p.innerHTML = `<span class="typed"></span><span class="ghost"></span>`;
const typed = intro_p.querySelector(".typed");
const ghost = intro_p.querySelector(".ghost");
ghost.textContent = CONFIG.intro;
let letterStarted = false;

function typeLetter() {
  if (letterStarted) return;
  letterStarted = true;
  const text = CONFIG.intro;
  if (reduceMotion) { typed.textContent = text; ghost.textContent = ""; return; }
  intro_p.classList.add("typing");
  let i = 0;
  (function step() {
    i++;
    typed.textContent = text.slice(0, i);
    ghost.textContent = text.slice(i);
    if (i < text.length) {
      const ch = text[i - 1];
      setTimeout(step, ch === "\n" ? 350 : ".,:".includes(ch) ? 170 : 32);
    } else {
      intro_p.classList.remove("typing");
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
    if (entry.target === intro_p) setTimeout(typeLetter, 500);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });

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
