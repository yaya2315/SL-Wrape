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
  const add = (html, { cls = "", dur = 7000, bg = "", video = false } = {}) => stories.push({ html, cls, dur, bg, video });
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

  // Carta
  const parrafos = C.carta.map((p) => `<p>${esc(p).replace("{dias}", fmt(dias))}</p>`).join("");
  add(`
    <div class="letter-wrap">
      <div class="letter-shadow torn place" style="--d:.1s;--paper:#fffdf6">
        <article class="letter">
          <h2>Para ${esc(C.ella)}</h2>
          ${parrafos}
          <p class="sign">${esc(C.yoCorto)}</p>
          ${C.notaDeVoz ? `<audio class="voice" controls src="${C.notaDeVoz}"></audio>` : ""}
          ${ink("d-heart")}
        </article>
      </div>
      <button class="replay" type="button">ver otra vez</button>
      ${sticker("snoopy2")}
    </div>`, { cls: "s-letter", bg: "#d8aeab", dur: 0 });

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
  const vidOf = (i) => (stories[i] && stories[i].video ? els[i].querySelector("video") : null);
  els.forEach((el, i) => {
    const v = vidOf(i);
    if (!v) return;
    v.addEventListener("loadedmetadata", () => { if (v.duration) stories[i].dur = v.duration * 1000; });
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
      v.muted = true; btn.hidden = false;
      v.play().catch(() => {});
    });
    // precarga los siguientes videos
    for (let k = i + 1; k < Math.min(stories.length, i + 4); k++) { const n = vidOf(k); if (n) n.preload = "auto"; }
  }
  function setPaused(p) {
    paused = p;
    const v = vidOf(cur);
    if (v) { if (p) v.pause(); else v.play().catch(() => {}); }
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
    if (cur >= 0) { els[cur].classList.remove("active"); const pv = vidOf(cur); if (pv) pv.pause(); }
    cur = i;
    fills.forEach((f, k) => (f.style.width = k < cur ? "100%" : "0%"));
    const el = els[cur];
    void el.offsetWidth; // reinicia animaciones
    el.classList.add("active");
    const letter = el.querySelector(".letter");
    if (letter) letter.scrollTop = 0;
    runCounts(el);
    playVideo(cur);
    elapsed = 0;
    last = performance.now();
  }
  // siguiente historia precargada desde el inicio
  for (let k = 0; k < 3; k++) { const n = vidOf(k); if (n) n.preload = "auto"; }

  function loop(t) {
    const s = stories[cur];
    const v = vidOf(cur);
    if (v) {
      if (v.duration) fills[cur].style.width = Math.min(100, (v.currentTime / v.duration) * 100) + "%";
      if (v.ended) go(cur + 1);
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
    if (e.target.closest("button, audio, a")) return;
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
    else if (stories[cur].dur) go(cur + 1);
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

  // ---------- abrir el sobre ----------
  let song = null;
  if (C.cancion) { song = new Audio(C.cancion); song.loop = true; song.volume = 0.6; }

  $("#envelope").addEventListener("click", () => {
    const intro = $("#intro");
    if (intro.classList.contains("opening")) return;
    intro.classList.add("opening");
    if (song) song.play().catch(() => {});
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
