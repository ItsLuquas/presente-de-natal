const $ = id => document.getElementById(id);
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ===== Configuração ===== */
const INICIO = new Date("2026-07-03T09:02:00-03:00"); // início do namoro (horário de Brasília)

const FALAS = {
  normal: [
    "Oi, Mariane! Miau! Fiz esse site só pra você 💕",
    "Sabia que você é a pessoa mais especial do mundo?",
    "Ronrom, ronrom... é o som de quem ama você.",
    "Me faz um carinho? Aqui na cabecinha 🥺",
    "Seu namorado te ama muito, miau!",
    "Cada dia com você é o meu favorito."
  ],
  natal: [
    "Feliz Natal, Mariane! 🎄 Miau!",
    "Meu presente favorito é ter você.",
    "Será que o Papai Noel traz atum?",
    "Ho ho ho... digo, miau miau!",
    "Nosso primeiro Natal juntos 🎁"
  ],
  anonovo: [
    "Feliz Ano Novo, Mariane! 🎆 Miau!",
    "Que 2027 seja ainda mais nosso.",
    "Nosso primeiro Ano Novo juntos 🥂",
    "Vesti branco pra trazer paz... e muito carinho.",
    "Três, dois, um... eu te amo!",
    "Meu maior desejo: mais um ano inteiro com você."
  ],
  halloween: [
    "Buuu! Brincadeira, Mariane 👻",
    "Sexta-feira 13? Eu só assusto de tanta fofura.",
    "Ki-ki-ki... ma-ma-ma... miau!",
    "Doces ou travessuras? Prefiro carinho.",
    "Não tenha medo, até de máscara eu te amo 🎃"
  ]
};

// ✏️ FOTOS DO VARAL: coloque as imagens na pasta "img" e preencha "src" e "legenda".
// Para adicionar outra, copie uma linha. Itens sem "src" aparecem como um quadrinho colorido.
const FOTOS = [
  { src: "img/foto 1.jpg", legenda: "Nossa primeira vez num parque de trampolim" },
  { src: "img/foto 2.jpg", legenda: "O dia que te entreguei nossas alianças" },
  { src: "img/foto 3.jpg", legenda: "O dia que fui no aniversário do Bernardo" },
  { src: "img/foto 4.jpg", legenda: "O dia que você veio para o aniversário do meu pai" },
  { src: "img/foto 5.jpg", legenda: "O dia que nós fomos no parque de diversões" },
  { src: "img/foto 6.jpg", legenda: "O dia que nós fomos para o aniversário da Luiza" },
  { src: "img/foto 7.jpg", legenda: "O dia que fomos no Tangará Clube" },
  { src: "img/foto 8.jpg", legenda: "O dia que fomos no aniversário da Alice" },
  { src: "img/foto 9.jpg", legenda: "Última foto nossa que você estava com o cabelo vermelho" }
];
const CORES_PH = ["#ffb3c1", "#ffd6a5", "#b8f2c9", "#9bf6ff", "#cdb4ff", "#fdf0a6"];

/* ===== Temas ===== */
let tema = "normal";
function setTema(t, falar = true) {
  tema = t;
  document.body.dataset.theme = t;
  document.querySelectorAll(".themes button").forEach(b =>
    b.setAttribute("aria-pressed", String(b.dataset.tema === t)));
  try { localStorage.setItem("tema", t); } catch (e) {}
  if (t === "anonovo" && falar) [0, 450, 900].forEach(d => setTimeout(fogos, d));
  if (falar) { indice = 0; dizer(FALAS[t][0]); }
}
document.querySelectorAll(".themes button").forEach(b =>
  b.addEventListener("click", () => setTema(b.dataset.tema)));

/* ===== Ambiente: corações, neve, estrelas, morcegos, luzes ===== */
const camada = $("hearts");
function coracao(x, y) {
  const h = document.createElement("span");
  h.className = "heart c" + Math.ceil(Math.random() * 3);
  h.textContent = "\u2665\uFE0E";
  h.style.fontSize = rand(14, 38) + "px";
  h.style.setProperty("--dx", rand(-50, 50) + "px");
  if (x !== undefined) {
    h.classList.add("pop");
    h.style.left = x + rand(-50, 50) + "px";
    h.style.top = y + rand(-20, 20) + "px";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 950);
  } else {
    h.style.left = rand(0, 100) + "%";
    h.style.animationDuration = rand(8, 15) + "s";
    camada.appendChild(h);
    h.addEventListener("animationend", () => h.remove());
  }
}
function floco() {
  const f = document.createElement("span");
  f.className = "snow";
  f.textContent = "\u2744\uFE0E";
  f.style.fontSize = rand(10, 22) + "px";
  f.style.left = rand(0, 100) + "%";
  f.style.setProperty("--dx", rand(-40, 40) + "px");
  f.style.animationDuration = rand(7, 14) + "s";
  camada.appendChild(f);
  f.addEventListener("animationend", () => f.remove());
}
const CORES_FESTA = ["#ffd56b", "#ff8fb1", "#7fd1ff", "#ffffff", "#b99cff", "#7be0a8"];
function confete() {
  const c = document.createElement("span");
  c.className = "confete";
  c.style.left = rand(0, 100) + "%";
  c.style.background = CORES_FESTA[Math.floor(rand(0, CORES_FESTA.length))];
  c.style.setProperty("--dx", rand(-60, 60) + "px");
  c.style.setProperty("--rot", rand(300, 900) + "deg");
  c.style.animationDuration = rand(5, 10) + "s";
  camada.appendChild(c);
  c.addEventListener("animationend", () => c.remove());
}
function fogos() {
  const x = rand(8, 92), y = rand(8, 48);
  const cor = CORES_FESTA[Math.floor(rand(0, CORES_FESTA.length))];
  for (let i = 0; i < 22; i++) {
    const a = i / 22 * Math.PI * 2, d = rand(60, 120);
    const s = document.createElement("span");
    s.className = "spark";
    s.style.cssText = `left:${x}%;top:${y}%;--c:${cor};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d + 40}px`;
    camada.appendChild(s);
    setTimeout(() => s.remove(), 1700);
  }
}
{
  for (let i = 0; i < 10; i++) setTimeout(coracao, i * 350);
  setInterval(() => camada.childElementCount < 60 && coracao(), 650);
  setInterval(() => tema === "anonovo" && camada.childElementCount < 120 && confete(), 200);
  setInterval(() => tema === "anonovo" && !document.hidden && fogos(), 1300);
  setInterval(() => tema === "natal" && camada.childElementCount < 90 && floco(), 320);
}
for (let i = 0; i < 34; i++) {
  const s = document.createElement("span");
  s.className = "star"; s.textContent = "\u2726";
  s.style.cssText = `left:${rand(0, 100)}%;top:${rand(0, 100)}%;font-size:${rand(8, 18)}px;animation-delay:${rand(0, 4)}s`;
  $("sky").appendChild(s);
}
for (let i = 0; i < 4; i++) {
  const b = document.createElement("span");
  b.className = "bat"; b.textContent = "🦇";
  b.style.cssText = `top:${rand(8, 45)}vh;animation-duration:${rand(14, 26)}s;animation-delay:-${rand(0, 20)}s`;
  $("bats").appendChild(b);
}
function luzes() {
  const W = innerWidth, passo = 90, n = Math.ceil(W / passo) + 1;
  let d = "M0 4", bulbos = "";
  for (let i = 0; i < n; i++) {
    const x = i * passo;
    d += `Q${x + passo / 2} 48 ${x + passo} 4`;
    const cx = x + passo / 2;
    bulbos += `<rect x="${cx - 3}" y="24" width="6" height="8" fill="#222"/>` +
      `<ellipse class="bulb b${i % 4}" cx="${cx}" cy="38" rx="7" ry="9" style="animation-delay:${(i % 5) * .3}s"/>`;
  }
  $("lights").setAttribute("viewBox", `0 0 ${W} 70`);
  $("lights").innerHTML = `<path d="${d}"/>${bulbos}`;
}
luzes();
addEventListener("resize", luzes);

/* ===== Gatinho ===== */
const gato = $("cat"), balao = $("bubble");
let indice = 0, mudo, ocioso, feliz;
function dizer(texto) {
  balao.textContent = texto;
  balao.style.animation = "none"; void balao.offsetWidth; balao.style.animation = "";
  gato.classList.add("talking");
  clearTimeout(mudo);
  mudo = setTimeout(() => gato.classList.remove("talking"), 1400);
  clearTimeout(ocioso);
  ocioso = setTimeout(proxima, 9000);
}
function proxima() {
  if (gato.classList.contains("sleepy")) return;
  indice = (indice + 1) % FALAS[tema].length;
  dizer(FALAS[tema][indice]);
}
/* Miado sintetizado (sem arquivo de áudio). Para mudar o volume, ajuste VOLUME_MIAU (0 a 1). */
const VOLUME_MIAU = 0.2;
let audio;
function miar() {
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === "suspended") audio.resume();
    const t = audio.currentTime, dur = rand(0.5, 0.65), base = rand(500, 600);
    const osc = audio.createOscillator(); osc.type = "sawtooth";
    osc.frequency.setValueAtTime(base, t);
    osc.frequency.linearRampToValueAtTime(base * 1.7, t + dur * 0.35);   // "mi"
    osc.frequency.linearRampToValueAtTime(base * 0.8, t + dur);          // "au"
    const lfo = audio.createOscillator(), lfoGanho = audio.createGain();  // tremidinho na voz
    lfo.frequency.value = 6; lfoGanho.gain.value = 9;
    lfo.connect(lfoGanho).connect(osc.frequency);
    const filtro = audio.createBiquadFilter(); filtro.type = "bandpass"; filtro.Q.value = 3;
    filtro.frequency.setValueAtTime(800, t);
    filtro.frequency.linearRampToValueAtTime(1800, t + dur * 0.35);
    filtro.frequency.linearRampToValueAtTime(700, t + dur);
    const g = audio.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(VOLUME_MIAU, t + 0.07);
    g.gain.linearRampToValueAtTime(VOLUME_MIAU * 0.7, t + dur * 0.4);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    osc.connect(filtro).connect(g).connect(audio.destination);
    osc.start(t); lfo.start(t); osc.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
  } catch (e) {}
}
function carinho() {
  miar();
  $("nota").classList.add("some");
  gato.classList.remove("hop"); void gato.offsetWidth; gato.classList.add("hop");
  gato.classList.add("happy");
  clearTimeout(feliz);
  feliz = setTimeout(() => gato.classList.remove("happy"), 1600);
  const r = gato.getBoundingClientRect();
  for (let i = 0; i < 6; i++) coracao(r.left + r.width / 2, r.top + 40);
  proxima();
}
gato.addEventListener("click", carinho);
gato.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); carinho(); }
});
gato.addEventListener("pointerenter", e => e.pointerType === "mouse" && gato.classList.add("happy"));
gato.addEventListener("pointerleave", () => gato.classList.remove("happy"));
function seguir(x, y) {
  const r = gato.getBoundingClientRect();
  const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height * 0.3);
  const d = Math.hypot(dx, dy) || 1, f = Math.min(1, d / 200);
  gato.style.setProperty("--px", (dx / d * f * 7).toFixed(1) + "px");
  gato.style.setProperty("--py", (dy / d * f * 5).toFixed(1) + "px");
  gato.style.setProperty("--rot", clamp(dx / innerWidth * 14, -6, 6).toFixed(1) + "deg");
  gato.style.setProperty("--hx", clamp(dx / innerWidth * 12, -5, 5).toFixed(1) + "px");
}
addEventListener("mousemove", e => seguir(e.clientX, e.clientY));
addEventListener("touchmove", e => seguir(e.touches[0].clientX, e.touches[0].clientY), { passive: true });

/* ===== Contador ===== */
function tempo(agora) {
  const noMes = k => new Date(INICIO.getFullYear(), INICIO.getMonth() + k, INICIO.getDate(),
                              INICIO.getHours(), INICIO.getMinutes(), 0);
  let m = (agora.getFullYear() - INICIO.getFullYear()) * 12 + agora.getMonth() - INICIO.getMonth();
  if (noMes(m) > agora) m--;
  m = Math.max(0, m);
  let r = Math.max(0, agora - noMes(m));
  const dias = Math.floor(r / 864e5); r %= 864e5;
  const horas = Math.floor(r / 36e5); r %= 36e5;
  return { anos: Math.floor(m / 12), meses: m % 12, dias, horas, min: Math.floor(r / 6e4), seg: Math.floor(r % 6e4 / 1000) };
}
const UNIDADES = [
  ["anos", "ano", "anos", t => t.meses / 12], ["meses", "mês", "meses", t => t.dias / 30],
  ["dias", "dia", "dias", t => t.horas / 24], ["horas", "hora", "horas", t => t.min / 60],
  ["min", "minuto", "minutos", t => t.seg / 60], ["seg", "segundo", "segundos", t => t.seg / 60]
];
const caixas = UNIDADES.map(([k]) => {
  const u = document.createElement("div"); u.className = "unit";
  u.innerHTML = `<div class="ring"><b></b></div><span></span>`;
  $("units").appendChild(u);
  return u;
});
function atualizarTimer() {
  const agora = new Date(), t = tempo(agora);
  UNIDADES.forEach(([k, s, p, frac], i) => {
    const u = caixas[i];
    u.hidden = k === "anos" && t.anos === 0;
    u.querySelector("b").textContent = t[k];
    u.querySelector("span").textContent = t[k] === 1 ? s : p;
    u.querySelector(".ring").style.setProperty("--p", (frac(t) * 100).toFixed(1));
  });
  const total = Math.max(0, Math.floor((agora - INICIO) / 864e5));
  $("since").textContent = `desde 03/07/2026 às 09:02 · ${total} dias de nós dois`;
}
atualizarTimer();
setInterval(atualizarTimer, 1000);

/* ===== Varal de polaroids ===== */
const lb = $("lightbox");
const vista = "IntersectionObserver" in window
  ? new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("swing"); vista.unobserve(e.target); }
    }), { threshold: .2 })
  : null;

function montarFotos(lista) {
  const box = $("fotos");
  box.innerHTML = "";
  lista.forEach((f, i) => {
    const fig = document.createElement("figure");
    fig.className = "polaroid";
    fig.style.setProperty("--i", i % 4);
    const pin = document.createElement("i"); pin.className = "pin";
    let foto;
    if (f.src) {
      foto = document.createElement("img");
      foto.src = f.src; foto.alt = f.legenda; foto.loading = "lazy"; foto.className = "photo";
      fig.tabIndex = 0;
      const abrir = () => { $("lb-img").src = f.src; $("lb-img").alt = f.legenda; $("lb-cap").textContent = f.legenda; lb.showModal(); };
      fig.addEventListener("click", abrir);
      fig.addEventListener("keydown", e => e.key === "Enter" && abrir());
    } else {
      foto = document.createElement("div");
      foto.className = "photo ph"; foto.textContent = "\u2665\uFE0E";
      foto.style.background = CORES_PH[i % CORES_PH.length];
    }
    const cap = document.createElement("figcaption"); cap.textContent = f.legenda;
    fig.append(pin, foto, cap);
    box.appendChild(fig);
    vista && vista.observe(fig);
  });
  desenharLinha();
}
$("lb-close").addEventListener("click", () => lb.close());
lb.addEventListener("click", e => e.target === lb && lb.close());

function desenharLinha() {
  const varal = $("varal"), svg = $("line");
  const W = varal.clientWidth, H = varal.clientHeight, vr = varal.getBoundingClientRect();
  svg.setAttribute("width", W); svg.setAttribute("height", H);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const linhas = {};
  varal.querySelectorAll(".pin").forEach(p => {
    const r = p.getBoundingClientRect();
    (linhas[p.parentElement.offsetTop] ||= []).push({ x: r.left - vr.left + r.width / 2, y: r.top - vr.top + 9 });
  });
  let d = "", pregos = "";
  Object.values(linhas).forEach(row => {
    row.sort((a, b) => a.x - b.x);
    const pts = [{ x: 14, y: row[0].y - 16 }, ...row, { x: W - 14, y: row[row.length - 1].y - 16 }];
    d += `M${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      const sag = Math.min(46, (b.x - a.x) / 3 + 12);       // quanto a corda "cai" entre dois pontos
      d += `Q${(a.x + b.x) / 2} ${Math.max(a.y, b.y) + sag} ${b.x} ${b.y}`;
    }
    pregos += `<circle cx="${pts[0].x}" cy="${pts[0].y}" r="5"/><circle cx="${pts[pts.length - 1].x}" cy="${pts[pts.length - 1].y}" r="5"/>`;
  });
  svg.innerHTML = `<path d="${d}"/>${pregos}`;
}
new ResizeObserver(desenharLinha).observe($("fotos"));
document.fonts && document.fonts.ready.then(desenharLinha);
montarFotos(FOTOS);

/* ===== História: quebras no meio das frases viram espaço; linha em branco vira parágrafo ===== */
(() => {
  const el = $("historia");
  const partes = el.textContent.trim().split(/\n\s*\n/).map(s => s.replace(/\s*\n\s*/g, " ").trim());
  el.textContent = "";
  partes.forEach(t => { const p = document.createElement("span"); p.className = "par"; p.textContent = t; el.appendChild(p); });
})();

/* ===== Vida própria do gatinho: piscar irregular e soninho ===== */
function piscar() {
  gato.classList.add("blink");
  setTimeout(() => gato.classList.remove("blink"), 130);
  if (Math.random() < 0.25) setTimeout(() => {          // às vezes pisca duas vezes
    gato.classList.add("blink"); setTimeout(() => gato.classList.remove("blink"), 120);
  }, 280);
  setTimeout(piscar, rand(2200, 6500));
}
setTimeout(piscar, 2500);
let sono;
function dormir() { gato.classList.add("sleepy"); dizer("Zzz... miau... 😴"); }
function atividade() {
  if (gato.classList.contains("sleepy")) { gato.classList.remove("sleepy"); dizer("Hm? Ah, você voltou! 🥺"); }
  clearTimeout(sono); sono = setTimeout(dormir, 30000);
}
["mousemove", "click", "touchstart", "keydown", "scroll"].forEach(ev => addEventListener(ev, atividade, { passive: true }));
atividade();

/* ===== Início ===== */
let salvo = null;
try { salvo = localStorage.getItem("tema"); } catch (e) {}
setTema(FALAS[salvo] ? salvo : "normal", false);
dizer(FALAS[tema][0]);
