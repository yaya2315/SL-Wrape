(() => {
  const C = window.CONTENIDO;
  const $ = (s, r = document) => r.querySelector(s);
  const DAY = 86400000;
  const params = new URLSearchParams(location.search);
  const preview = params.has("leo"); // ?leo para probar antes de la fecha

  const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const ink = (id, cls = "") => `<svg class="ink ${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const sticker = (name, cls = "") => {
    const src = C.stickers && C.stickers[name];
    return src ? `<img class="sticker ${cls}" src="${src}" alt="">` : "";
  };
  const diasJuntos = () => Math.max(0, Math.floor((Date.now() - Date.parse(C.inicio)) / DAY));

  document.querySelectorAll(".js-yo-corto").forEach((el) => (el.textContent = C.yoCorto));
  $("#intro-name").textContent = C.ella;
  $("#head-avatar").src = C.portada;

  // ---------- papel roto, sellos y tickets ----------
  const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  function tornClip(edges, seed, amp = 5) {
    const r = rng(seed);
    const n = 30;
    const j = () => (r() < 0.15 ? amp * 1.6 : amp) * r();
    const p = [];
    if (edges.includes("t")) for (let i = 0; i <= n; i++) p.push(`${(i / n) * 100}% ${j().toFixed(1)}px`);
    else p.push("0 0", "100% 0");
    if (edges.includes("r")) for (let i = 0; i <= n; i++) p.push(`calc(100% - ${j().toFixed(1)}px) ${(i / n) * 100}%`);
    if (edges.includes("b")) for (let i = 0; i <= n; i++) p.push(`${100 - (i / n) * 100}% calc(100% - ${j().toFixed(1)}px)`);
    else p.push("100% 100%", "0 100%");
    if (edges.includes("l")) for (let i = 0; i <= n; i++) p.push(`${j().toFixed(1)}px ${100 - (i / n) * 100}%`);
    return `polygon(${p.join(",")})`;
  }
  function zigzag(teeth = 22, h = 8) {
    const p = ["0 0", "100% 0"];
    for (let i = 0; i <= teeth * 2; i++) p.push(`${100 - (i / (teeth * 2)) * 100}% calc(100% - ${i % 2 ? h : 0}px)`);
    return `polygon(${p.join(",")})`;
  }
  function blob(seed) {
    const r = rng(seed), p = [];
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2, rad = 46 + r() * 4;
      p.push(`${(50 + rad * Math.cos(a)).toFixed(1)}% ${(50 + rad * Math.sin(a)).toFixed(1)}%`);
    }
    return `polygon(${p.join(",")})`;
  }
  function dressPaper(root) {
    root.querySelectorAll("[data-torn]").forEach((el, i) => {
      el.style.clipPath = tornClip(el.dataset.torn, 7 + i * 131 + el.textContent.length, +(el.dataset.amp || 5));
    });
    root.querySelectorAll("[data-zigzag]").forEach((el) => (el.style.clipPath = zigzag()));
    root.querySelectorAll("[data-blob]").forEach((el, i) => (el.style.clipPath = blob(31 + i)));
  }

  // ---------- pantallas ----------
  const show = (id) => {
    document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("hidden", s.id !== id));
  };

  // ---------- cuenta regresiva ----------
  const apertura = Date.parse(C.apertura);
  let lockTimer = null;
  function tickLock() {
    const left = apertura - Date.now();
    if (left <= 0) {
      clearInterval(lockTimer);
      show("intro");
      return;
    }
    $("#cd-d").textContent = Math.floor(left / DAY);
    $("#cd-h").textContent = String(Math.floor((left % DAY) / 3600000)).padStart(2, "0");
    $("#cd-m").textContent = String(Math.floor((left % 3600000) / 60000)).padStart(2, "0");
    $("#cd-s").textContent = String(Math.floor((left % 60000) / 1000)).padStart(2, "0");
  }

  // ---------- historias ----------
  const dias = diasJuntos();
  const stories = [];
  const add = (html, { cls = "", dur = 7000, bg = "", video = false, media = video, stay = false, enter = null, leave = null, tick = null } = {}) =>
    stories.push({ html, cls, dur, bg, media, stay, enter, leave, tick });
  const fotos = Object.fromEntries(C.momentos.map((m) => [m.foto.split("/").pop().replace(".jpg", ""), m.foto]));

  // Portada
  add(`
    <div class="cover">
      <div class="cover-head">
        <p class="kicker fade" style="--d:.1s">nuestro</p>
        <h1 class="title-script place" style="--d:.2s">wrapped</h1>
        <p class="cover-year fade" style="--d:.45s">2026</p>
      </div>
      <div class="collage">
        <figure class="photo p-left place" style="--r:-6deg;--d:.5s">
          <span class="tape cream" style="--r:-8deg"></span>
          <img src="${fotos.colegio || C.portada}" alt="">
        </figure>
        <div class="heart-photo place" style="--d:.8s"><img src="${C.portada}" alt="Sofía y Leo"></div>
        <figure class="photo p-right place" style="--r:5deg;--d:1.05s">
          <span class="tape" style="--r:7deg"></span>
          <img src="${fotos.anillo || C.portada}" alt="">
        </figure>
        <div class="cover-note-wrap place" style="--d:1.4s">
          <p class="cover-note hand torn">para ${esc(C.ellaCorto)}, de ${esc(C.yoCorto)}</p>
        </div>
        ${sticker("snoopy")}
      </div>
      ${ink("d-sparkle", "ink-a")}
      ${ink("d-flower", "ink-b")}
    </div>`, { bg: "#e6c9c5", dur: 7000 });

  // Días juntos: boleto
  add(`
    <div class="days">
      <div class="ticket-wrap place" style="--d:.15s">
        <div class="ticket">
          <div class="ticket-top"><span>boleto nº 0001</span><span>admite 2</span></div>
          <p class="ticket-since">desde el 20 · 07 · 2023</p>
          <p class="ticket-num"><span data-count="${dias}" data-delay="500">0</span></p>
          <p class="ticket-label script">días juntos</p>
          <div class="ticket-perf"></div>
          <p class="ticket-foot">= ${fmt(dias * 24)} horas aguantándome</p>
        </div>
      </div>
      <p class="days-note fade" style="--d:2.1s">…y los que faltan</p>
      ${ink("d-heart", "ink-arrow")}
      ${ink("d-star", "ink-star")}
      ${sticker("kitty")}
    </div>`, { bg: "#d4bd9c", dur: 7000 });

  // Cifras: ticket de compra
  add(`
    <div class="stats">
      <div class="receipt-wrap place" style="--d:.15s">
        <div class="receipt" data-zigzag>
          <div class="receipt-head">
            <b>SOFÍA &amp; LEO</b>
            <small>ticket de consumo · desde 2023</small>
            <small>24/12/2026 · 00:00</small>
          </div>
          <hr class="rule">
          ${C.cifras.map((c, i) => `
            <div class="line fade" style="--d:${0.6 + i * 0.6}s"><span>${esc(c.texto)}</span><span class="dots"></span><b data-count="${c.numero}" data-delay="${600 + i * 600}">0</b></div>
            <p class="line-note fade" style="--d:${0.6 + i * 0.6}s">${esc(c.nota)}</p>`).join("")}
          <hr class="rule">
          <div class="line total fade" style="--d:${0.8 + C.cifras.length * 0.6}s"><span>TOTAL</span><span class="dots"></span><span class="script">te quiero</span></div>
          <p class="receipt-foot">gracias por su preferencia ♥<br>vuelva siempre</p>
          <div class="barcode"></div>
        </div>
      </div>
      ${ink("d-heart", "ink-heart")}
      ${sticker("melody")}
    </div>`, { bg: "#d3b6bb", dur: 8500 });

  // Apodos
  const rot = [-3, 2.5, -1.5, 3, -2.5, 1.5, -3.5, 2];
  const tones = ["#fdfaf4", "#f3e6cf", "#f6dede", "#e6e8d6", "#fdfaf4", "#f3e6cf", "#f6dede"];
  add(`
    <div class="nicks">
      <div class="nicks-head">
        <p class="kicker fade" style="--d:.1s">todas las formas</p>
        <h2 class="title-script place" style="--d:.2s">en que te digo</h2>
      </div>
      <div class="nicks-list">
        ${C.apodos.map((a, i) => `
          <div class="nick-wrap place" style="--d:${0.5 + i * 0.3}s;--r:${rot[i % rot.length]}deg">
            <p class="nick torn" style="--paper:${tones[i % tones.length]}">${esc(a)}</p>
          </div>`).join("")}
      </div>
      <p class="nicks-foot fade" style="--d:${0.7 + C.apodos.length * 0.3}s">…y todas significan lo mismo: <b>te quiero</b></p>
    </div>`, { bg: "#e6c9c5", dur: 8000 });

  // Lista de momentos
  add(`
    <div class="top5">
      <div class="card-wrap place" style="--d:.15s">
        <div class="index-card">
          <span class="tape cream" style="--r:-3deg"></span>
          <h2>nuestros 5 momentos</h2>
          <ol>
            ${C.momentos.map((m, i) => `<li class="fade" style="--d:${0.5 + i * 0.25}s"><b>0${i + 1}</b><span>${esc(m.titulo)}<small>${esc(m.fecha)}</small></span></li>`).join("")}
          </ol>
        </div>
      </div>
      <div class="thumbs place" style="--d:1.9s">
        ${C.momentos.map((m, i) => `<figure class="photo" style="--r:${rot[i] * 2}deg"><img src="${m.foto}" alt=""></figure>`).join("")}
      </div>
    </div>`, { bg: "#cfcfb8", dur: 7500 });

  // Cada momento
  const tapes = ["", "cream", "sage", "", "cream"];
  const doodles = ["d-heart", "d-star", "d-flower", "d-sparkle", "d-heart"];
  C.momentos.forEach((m, i) => {
    const side = i % 2 ? 1 : -1;
    add(`
      <div class="moment">
        <div class="moment-num fade" style="--d:.1s"><small>momento</small><span>nº ${i + 1}</span></div>
        <figure class="photo place" style="--r:${side * 2.5}deg;--d:.2s">
          <span class="tape ${tapes[i]}" style="--r:${-side * 4}deg"></span>
          <img src="${m.foto}" alt="${esc(m.titulo)}">
        </figure>
        <div class="cap-wrap place" style="--d:.7s;--r2:${-side * 2}deg">
          <div class="caption torn">
            <span class="stamp">${esc(m.fecha)}</span>
            <h3>${esc(m.titulo)}</h3>
            <p>${esc(m.texto)}</p>
          </div>
        </div>
        ${ink(doodles[i])}
      </div>`, { bg: m.color, dur: 7500 });
  });

  // Videos y álbum, intercalados
  const videoStory = (v, i) => {
    const side = i % 2 ? -1 : 1;
    add(`
      <div class="moment vstory">
        <div class="moment-num fade" style="--d:.1s"><small>en video</small><span>▶</span></div>
        <figure class="photo vframe place" style="--r:${side * 2}deg;--d:.2s">
          <span class="tape ${tapes[(i + 1) % tapes.length]}" style="--r:${-side * 5}deg"></span>
          <video src="${v.video}" poster="${v.poster || ""}" playsinline webkit-playsinline preload="metadata"></video>
          <button class="sound" type="button" hidden>toca para escuchar 🔊</button>
        </figure>
        <div class="cap-wrap place" style="--d:.6s;--r2:${-side * 2}deg">
          <div class="caption torn">
            <span class="stamp">${esc(v.fecha)}</span>
            <h3>${esc(v.titulo)}</h3>
            <p>${esc(v.texto)}</p>
          </div>
        </div>
      </div>`, { bg: ["#e2cbb8", "#d3b6bb", "#cfcfb8"][i % 3], dur: 15000, video: true });
  };
  const albumStory = (a, i) => {
    const r = i % 2 ? [3, -4, -2, 4] : [-4, 3, 4, -3];
    add(`
      <div class="album">
        <h2 class="title-script place" style="--d:.1s">${esc(a.titulo)}</h2>
        <div class="album-grid">
          ${a.fotos.slice(0, 4).map((f, k) => `
            <figure class="photo polaroid a${k} place" style="--r:${r[k]}deg;--d:${0.3 + k * 0.3}s">
              <span class="tape ${tapes[k]}" style="--r:${-r[k] * 1.5}deg"></span>
              <img src="${f.foto}" alt="" style="object-position:${f.pos || "50% 50%"}">
              <figcaption class="hand">${esc(f.pie || "")}</figcaption>
            </figure>`).join("")}
        </div>
        ${ink(i % 2 ? "d-star" : "d-heart", "album-ink")}
      </div>`, { bg: i % 2 ? "#e6c9c5" : "#d4bd9c", dur: 8000 });
  };
  const vids = C.videos || [], albs = C.album || [];
  for (let k = 0; k < Math.max(vids.length, albs.length); k++) {
    if (vids[k]) videoStory(vids[k], k);
    if (albs[k]) albumStory(albs[k], k);
  }

  // Nuestra canción
  const nextHint = `<p class="next-hint hand fade" style="--d:1.6s">toca aquí para seguir →</p>`;
  let spotify = null, songPlaying = false;
  if (C.cancion && C.cancion.spotify) {
    const c = C.cancion;
    add(`
      <div class="song">
        <div class="kicker fade" style="--d:.1s">nuestra canción</div>
        <div class="record place" style="--d:.25s">
          <div class="vinyl"><i></i></div>
          <div class="sleeve torn" style="--paper:#d9c3a0">
            <span class="sleeve-side hand">lado A</span>
            <span class="sleeve-title script">para ti</span>
            ${ink("d-heart", "sleeve-ink")}
          </div>
        </div>
        <div class="song-note-wrap place" style="--d:.7s">
          <div class="song-note torn" style="--paper:#f3e7d4">
            <h3>${esc(c.titulo)}</h3>
            <p class="type">${esc(c.artista)}</p>
            <p class="hand">${esc(c.nota || "")}</p>
          </div>
        </div>
        <div class="song-player fade" style="--d:1s"><div id="spotify-embed"></div></div>
        <p class="song-hint hand fade" style="--d:1.2s">dale play ↑ y escúchala conmigo</p>
        ${nextHint}
      </div>`, { cls: "s-song", bg: "#cfb7a9", dur: 0, leave: () => { if (spotify) spotify.pause(); } });
  }

  // Razones por las que la amo
  const razones = C.razones || [];
  const especial = C.razonEspecial || "";
  const totalRazones = razones.length + (especial ? 1 : 0);
  if (totalRazones) {
    const papers = ["#f3e7d4", "#efd9d4", "#e9e2cc", "#f6eee2", "#e6d2c0"];
    add(`
      <div class="reasons">
        <div class="kicker fade" style="--d:.1s">razones por las que</div>
        <h2 class="title-script place" style="--d:.2s">te amo</h2>
        <div class="folds">
          ${razones.map((r, i) => `
            <button class="fold place" type="button" data-i="${i}" style="--r:${((i * 37) % 13) - 6}deg;--d:${0.4 + i * 0.08}s;--paper:${papers[i % papers.length]}">
              <span class="hand">nº ${i + 1}</span>
            </button>`).join("")}
        </div>
        ${especial ? `
        <button class="fold fold-special place" type="button" data-i="special" style="--r:-1.5deg;--d:${0.5 + razones.length * 0.08}s">
          <span class="seal" aria-hidden="true">♥</span>
          <span class="hand">la más importante</span>
        </button>` : ""}
        <p class="reasons-count hand fade" style="--d:1s">toca cada papelito · <b>0</b> de ${totalRazones}</p>
        <div class="unfold" hidden>
          <div class="unfold-paper torn" style="--paper:#fffdf6">
            <small class="hand"></small>
            <p></p>
            ${ink("d-heart", "unfold-ink")}
          </div>
          <span class="unfold-close hand">toca para doblarlo otra vez</span>
        </div>
        ${nextHint}
      </div>`, { cls: "s-reasons", bg: "#e6c9c5", dur: 0, leave: (el) => { el.querySelector(".unfold").hidden = true; } });
  }

  const fmtTime = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

  // Carta: cada palabra es un <span> que se pinta de rojo cuando Leo la dice en el audio
  let wk = 0;
  const words = (txt) => esc(txt).split(/\s+/).filter(Boolean).map((w) => `<span class="w" data-k="${wk++}">${w}</span>`).join(" ");
  const tituloCarta = words(`Para ${C.ella}`);
  const parrafos = C.carta.map((p) => `<p>${words(p.replace("{dias}", fmt(dias)))}</p>`).join("");
  const T = C.cartaTiempos || [];
  let lastWord = -2;
  add(`
    <div class="letter-wrap">
      <div class="letter-shadow torn place" style="--d:.1s;--paper:#fffdf6">
        <article class="letter${C.notaDeVoz ? " karaoke" : ""}">
          <h2>${tituloCarta}</h2>
          ${parrafos}
          <p class="sign">${esc(C.yoCorto)}</p>
          ${ink("d-heart")}
        </article>
      </div>
      ${C.notaDeVoz ? `
      <div class="letter-audio fade" style="--d:.6s">
        <button class="la-play" type="button"><span class="la-icon">❚❚</span> <span class="la-label">pausar mi voz</span></button>
        <span class="la-time"><span class="vn-cur">0:00</span> / <span class="vn-dur">–</span></span>
        <button class="sound" type="button" hidden>toca para escucharme 🔊</button>
        <audio src="${C.notaDeVoz}" preload="auto"></audio>
      </div>` : ""}
      ${sticker("snoopy2")}
      ${nextHint}
    </div>`, {
    cls: "s-letter", bg: "#d8aeab", dur: 0, media: !!C.notaDeVoz, stay: true,
    enter: () => { lastWord = -2; },
    tick: (el) => {
      const a = el.querySelector("audio");
      if (!a) return;
      const t = a.currentTime;
      let k = -1;
      while (k + 1 < T.length && T[k + 1][0] <= t + 0.05) k++;
      const playing = !a.paused && !a.ended;
      el.querySelector(".la-icon").textContent = playing ? "❚❚" : "▶";
      el.querySelector(".la-label").textContent = playing ? "pausar mi voz" : a.ended ? "escucharme otra vez" : "escuchar mi voz";
      el.querySelector(".vn-cur").textContent = fmtTime(t);
      if (k === lastWord) return;
      lastWord = k;
      const ws = el.querySelectorAll(".w");
      ws.forEach((w, i) => { w.classList.toggle("said", i <= k); w.classList.toggle("now", i === k && t < T[k][1] + 0.25); });
      // mantiene la palabra que suena a la vista
      const now = ws[k], box = el.querySelector(".letter");
      if (now && playing) {
        const r = now.getBoundingClientRect(), b = box.getBoundingClientRect();
        if (r.bottom > b.bottom - 60 || r.top < b.top + 20) box.scrollTo({ top: box.scrollTop + (r.top - b.top) - b.height * 0.35, behavior: "smooth" });
      }
    },
  });

  // Y sigue contando (en vivo)
  const TZ = -6 * 3600e3;
  const pad2 = (n) => String(n).padStart(2, "0");
  function desde() {
    const a = new Date(Date.parse(C.inicio) + TZ), b = new Date(Date.now() + TZ);
    const sod = (d) => d.getUTCHours() * 3600 + d.getUTCMinutes() * 60 + d.getUTCSeconds();
    let y = b.getUTCFullYear() - a.getUTCFullYear(), m = b.getUTCMonth() - a.getUTCMonth(), d = b.getUTCDate() - a.getUTCDate();
    let secs = sod(b) - sod(a);
    if (secs < 0) { secs += 86400; d--; }
    if (d < 0) { m--; d += new Date(Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), 0)).getUTCDate(); }
    if (m < 0) { y--; m += 12; }
    return { y, m, d, h: Math.floor(secs / 3600), mi: Math.floor((secs % 3600) / 60), s: secs % 60 };
  }
  const plural = (n, a, b) => (n === 1 ? a : b);
  let lastSec = -1;
  add(`
    <div class="forever">
      <div class="kicker fade" style="--d:.1s">y sigue contando…</div>
      <div class="ledger-wrap place" style="--d:.3s">
        <div class="ledger torn" style="--paper:#f6eee2">
          <span class="tape sage" style="--r:-3deg"></span>
          <p class="ledger-since type">desde el 20 · jul · 2023</p>
          <div class="ledger-row"><b class="f-y">0</b><span class="hand f-yl">años</span></div>
          <div class="ledger-row"><b class="f-m">0</b><span class="hand f-ml">meses</span></div>
          <div class="ledger-row"><b class="f-d">0</b><span class="hand f-dl">días</span></div>
          <div class="ledger-clock type"><span class="f-h">00</span>:<span class="f-mi">00</span>:<span class="f-s">00</span></div>
          <p class="ledger-units hand">horas · minutos · segundos</p>
        </div>
      </div>
      <div class="forever-note-wrap place" style="--d:1.1s">
        <p class="forever-note torn hand" style="--paper:#efd9d4">y no quiero que pare nunca</p>
      </div>
      ${ink("d-heart", "forever-ink")}
      <button class="replay fade" style="--d:1.8s" type="button">ver otra vez</button>
    </div>`, {
    cls: "s-forever", bg: "#d8aeab", dur: 0,
    enter: () => { lastSec = -1; },
    tick: (el) => {
      const t = desde();
      if (t.s === lastSec) return;
      lastSec = t.s;
      const set = (c, v) => (el.querySelector(c).textContent = v);
      set(".f-y", t.y); set(".f-yl", plural(t.y, "año", "años"));
      set(".f-m", t.m); set(".f-ml", plural(t.m, "mes", "meses"));
      set(".f-d", t.d); set(".f-dl", plural(t.d, "día", "días"));
      set(".f-h", pad2(t.h)); set(".f-mi", pad2(t.mi)); set(".f-s", pad2(t.s));
    },
  });

  // ---------- reproductor ----------
  const stage = $("#stage");
  const bars = $("#bars");
  stage.innerHTML = stories.map((s, i) =>
    `<div class="story paper ${s.cls}" data-i="${i}" style="--bg:${s.bg || "#e6c9c5"}"><div class="story-inner">${s.html}</div></div>`
  ).join("");
  bars.innerHTML = stories.map(() => `<span class="bar"><i></i></span>`).join("");
  dressPaper(document);
  const els = [...stage.children];
  const fills = [...bars.querySelectorAll("i")];
  const vidOf = (i) => (stories[i] && stories[i].media ? els[i].querySelector("video, audio") : null);
  const allMedia = els.map((_, i) => vidOf(i)).filter(Boolean);
  els.forEach((el, i) => {
    const v = vidOf(i);
    if (!v) return;
    v.addEventListener("loadedmetadata", () => {
      if (!v.duration) return;
      stories[i].dur = v.duration * 1000;
      const d = el.querySelector(".vn-dur");
      if (d) d.textContent = fmtTime(v.duration);
    });
    const btn = el.querySelector(".sound");
    btn.addEventListener("click", () => { v.muted = false; btn.hidden = true; if (!paused) v.play().catch(() => {}); });
  });
  function playVideo(i) {
    const v = vidOf(i);
    if (!v) return;
    const btn = els[i].querySelector(".sound");
    v.currentTime = 0;
    v.muted = false;
    v.play().then(() => { btn.hidden = true; }).catch(() => {
      btn.hidden = false;
      if (v.tagName === "VIDEO") { v.muted = true; v.play().catch(() => {}); }
    });
    // precarga los siguientes videos
    for (let k = i + 1; k < Math.min(stories.length, i + 4); k++) { const n = vidOf(k); if (n) n.preload = "auto"; }
  }
  let wasPlaying = false;
  function setPaused(p) {
    paused = p;
    const v = vidOf(cur);
    if (!v) return;
    if (p) { wasPlaying = !v.paused && !v.ended; v.pause(); }
    else if (wasPlaying) v.play().catch(() => {});
  }

  let cur = -1, elapsed = 0, last = 0, paused = false, raf = 0;
  const countTimers = [];

  function runCounts(el) {
    countTimers.splice(0).forEach(clearTimeout);
    el.querySelectorAll("[data-count]").forEach((n) => {
      const target = +n.dataset.count;
      n.textContent = "0";
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { n.textContent = fmt(target); return; }
      countTimers.push(setTimeout(() => {
        const t0 = performance.now(), len = 1500;
        const step = (t) => {
          const p = Math.min(1, (t - t0) / len);
          n.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1 && n.closest(".story.active")) requestAnimationFrame(step);
          else n.textContent = fmt(target);
        };
        requestAnimationFrame(step);
      }, +(n.dataset.delay || 400)));
    });
  }

  function go(i) {
    if (i < 0) i = 0;
    if (i >= stories.length) return;
    if (cur >= 0) {
      els[cur].classList.remove("active");
      const pv = vidOf(cur); if (pv) pv.pause();
      if (stories[cur].leave) stories[cur].leave(els[cur]);
    }
    cur = i;
    fills.forEach((f, k) => (f.style.width = k < cur ? "100%" : "0%"));
    const el = els[cur];
    void el.offsetWidth; // reinicia animaciones
    el.classList.add("active");
    const letter = el.querySelector(".letter");
    if (letter) letter.scrollTop = 0;
    runCounts(el);
    if (stories[cur].enter) stories[cur].enter(el);
    playVideo(cur);
    elapsed = 0;
    last = performance.now();
  }
  // siguiente historia precargada desde el inicio
  for (let k = 0; k < 3; k++) { const n = vidOf(k); if (n) n.preload = "auto"; }

  function loop(t) {
    const s = stories[cur];
    const v = vidOf(cur);
    if (s && s.tick) s.tick(els[cur]);
    if (v) {
      if (v.duration) fills[cur].style.width = Math.min(100, (v.currentTime / v.duration) * 100) + "%";
      if (v.ended && !s.stay) go(cur + 1);
    } else if (!paused && s && s.dur) {
      elapsed += t - last;
      fills[cur].style.width = Math.min(100, (elapsed / s.dur) * 100) + "%";
      if (elapsed >= s.dur) go(cur + 1);
    } else if (s && !s.dur) {
      fills[cur].style.width = "100%";
    }
    last = t;
    raf = requestAnimationFrame(loop);
  }

  // Toques: izquierda = atrás, derecha = adelante, mantener = pausa
  let downAt = 0, downX = 0, downY = 0, moved = false, holdTimer = 0;
  const pauseHint = $("#pause-hint");
  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, audio, a, .unfold, iframe")) return;
    downAt = performance.now(); downX = e.clientX; downY = e.clientY; moved = false;
    holdTimer = setTimeout(() => { setPaused(true); pauseHint.classList.add("on"); }, 220);
  });
  stage.addEventListener("pointermove", (e) => {
    if (downAt && Math.hypot(e.clientX - downX, e.clientY - downY) > 10) moved = true;
  });
  const release = (e) => {
    if (!downAt) return;
    clearTimeout(holdTimer);
    const quick = performance.now() - downAt < 220;
    downAt = 0;
    if (paused) setPaused(false);
    pauseHint.classList.remove("on");
    if (!quick || moved || e.type === "pointercancel") return;
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    if (x < 0.3) go(cur - 1);
    else go(cur + 1);
  };
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);
  stage.addEventListener("contextmenu", (e) => e.preventDefault());

  document.addEventListener("keydown", (e) => {
    if ($("#stories").classList.contains("hidden")) return;
    if (e.key === "ArrowRight") go(cur + 1);
    if (e.key === "ArrowLeft") go(cur - 1);
  });
  document.addEventListener("visibilitychange", () => { if (cur >= 0) setPaused(document.hidden); });
  stage.querySelector(".replay").addEventListener("click", () => go(0));

  const la = stage.querySelector(".letter-audio");
  if (la) {
    const a = la.querySelector("audio");
    la.querySelector(".la-play").addEventListener("click", () => {
      if (a.paused || a.ended) { if (a.ended) a.currentTime = 0; a.muted = false; a.play().catch(() => {}); la.querySelector(".sound").hidden = true; }
      else a.pause();
    });
  }

  const rs = stage.querySelector(".s-reasons");
  if (rs) {
    const unfold = rs.querySelector(".unfold");
    const opened = new Set();
    rs.querySelectorAll(".fold").forEach((b) => b.addEventListener("click", () => {
      const esp = b.dataset.i === "special";
      const i = esp ? -1 : +b.dataset.i;
      opened.add(b.dataset.i);
      b.classList.add("opened");
      rs.querySelector(".reasons-count b").textContent = opened.size;
      unfold.classList.toggle("special", esp);
      unfold.querySelector("small").textContent = esp ? "la más importante" : `razón nº ${i + 1}`;
      unfold.querySelector("p").textContent = esp ? especial : razones[i];
      unfold.hidden = false;
      unfold.classList.remove("in"); void unfold.offsetWidth; unfold.classList.add("in");
    }));
    unfold.addEventListener("click", () => { unfold.hidden = true; });
  }

  // Spotify: se carga el reproductor oficial dentro de la historia de la canción
  if (C.cancion && C.cancion.spotify && $("#spotify-embed")) {
    window.onSpotifyIframeApiReady = (API) => {
      API.createController($("#spotify-embed"), { uri: C.cancion.spotify, width: "100%", height: 80 }, (ctrl) => {
        spotify = ctrl;
        ctrl.addListener("playback_update", (e) => {
          songPlaying = !e.data.isPaused;
          stage.querySelector(".s-song").classList.toggle("playing", songPlaying);
        });
      });
    };
    const sc = document.createElement("script");
    sc.src = "https://open.spotify.com/embed/iframe-api/v1";
    sc.async = true;
    document.head.appendChild(sc);
  }

  // ---------- abrir el sobre ----------

  $("#envelope").addEventListener("click", () => {
    const intro = $("#intro");
    if (intro.classList.contains("opening")) return;
    intro.classList.add("opening");
    // desbloquea el sonido en iPhone: play + pause dentro del toque
    allMedia.forEach((m) => { m.muted = false; const p = m.play(); m.pause(); if (p) p.catch(() => {}); });
    setTimeout(() => {
      show("stories");
      go(0);
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }, 1650);
  });

  // ---------- arranque ----------
  if (preview || Date.now() >= apertura) {
    show("intro");
  } else {
    show("lock");
    tickLock();
    lockTimer = setInterval(tickLock, 1000);
  }
})();
