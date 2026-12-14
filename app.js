(() => {
  const C = window.CONTENIDO;
  const $ = (s, r = document) => r.querySelector(s);
  const DAY = 86400000;
  const params = new URLSearchParams(location.search);
  const preview = params.has("leo"); // ?leo para probar antes de la fecha

  const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const icon = (id, cls = "") => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const diasJuntos = () => Math.max(0, Math.floor((Date.now() - Date.parse(C.inicio)) / DAY));

  document.querySelectorAll(".js-yo-corto").forEach((el) => (el.textContent = C.yoCorto));
  $("#intro-name").textContent = C.ella;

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
    const d = Math.floor(left / DAY);
    const h = Math.floor((left % DAY) / 3600000);
    const m = Math.floor((left % 3600000) / 60000);
    const s = Math.floor((left % 60000) / 1000);
    $("#cd-d").textContent = d;
    $("#cd-h").textContent = String(h).padStart(2, "0");
    $("#cd-m").textContent = String(m).padStart(2, "0");
    $("#cd-s").textContent = String(s).padStart(2, "0");
  }

  // ---------- construir historias ----------
  const dias = diasJuntos();
  const stories = [];
  const add = (html, { cls = "", dur = 7000, bg = "" } = {}) => stories.push({ html, cls, dur, bg });

  // Portada
  add(`
    <div class="cover">
      <div class="cover-card pop" style="--d:.15s">
        <b class="cover-year">2026</b>
        <i class="cover-sub">nuestro wrapped</i>
        <small>para ${esc(C.ellaCorto)}, de ${esc(C.yoCorto)}</small>
      </div>
      <figure class="polaroid cover-photo pop" style="--d:.55s">
        <img src="${C.portada}" alt="Sofía y Leo sacando la lengua">
        <figcaption>nosotros ♥</figcaption>
      </figure>
      ${icon("i-bow", "st st-bow pop")}
      ${icon("i-spark", "st st-spark1 pop")}
      ${icon("i-heart", "st st-heart1 pop")}
    </div>`, { cls: "s-cover", dur: 6500 });

  // Días juntos
  add(`
    <div class="center">
      <p class="kicker pop" style="--d:.1s">Desde el 20 de julio de 2023…</p>
      <p class="big-num pop" style="--d:.3s"><span data-count="${dias}">0</span></p>
      <p class="big-label pop" style="--d:.5s">días juntos</p>
      <p class="pill pop" style="--d:1.4s">son ${fmt(dias * 24)} horas aguantándome 😅</p>
      ${icon("i-heart", "st st-h-a pop")}
      ${icon("i-heart", "st st-h-b pop")}
      ${icon("i-spark", "st st-s-a pop")}
    </div>`, { cls: "s-days", dur: 7000 });

  // Cifras
  add(`
    <div class="stats">
      <h2 class="h2 pop" style="--d:.1s">Nosotros<br><i>en cifras</i></h2>
      <ul>
        ${C.cifras.map((c, i) => `
          <li class="pop" style="--d:${0.45 + i * 0.55}s">
            ${icon(c.icono, "stat-ico")}
            <div>
              <b data-count="${c.numero}" data-delay="${450 + i * 550}">0</b>
              <span>${esc(c.texto)}</span>
              <small>${esc(c.nota)}</small>
            </div>
          </li>`).join("")}
      </ul>
    </div>`, { cls: "s-stats", dur: 8500 });

  // Apodos
  const rot = [-6, 4, -3, 7, -5, 3, -8, 5];
  const tones = ["#ff8fb8", "#ffd84d", "#fff", "#bfe3ff", "#e9dcff", "#ffc9c9", "#c8f0c0"];
  add(`
    <div class="nicks">
      <h2 class="h2 pop" style="--d:.1s">Todas las formas<br><i>en que te digo</i></h2>
      <div class="chips">
        ${C.apodos.map((a, i) => `<span class="chip pop" style="--d:${0.5 + i * 0.35}s;--r:${rot[i % rot.length]}deg;background:${tones[i % tones.length]}">${esc(a)}</span>`).join("")}
      </div>
      ${icon("i-ketchup", "ketchup pop")}
      <p class="nicks-foot pop" style="--d:${0.6 + C.apodos.length * 0.35}s">…y todas significan lo mismo: <b>te quiero</b>.</p>
    </div>`, { cls: "s-nicks", dur: 8000 });

  // Lista de momentos
  add(`
    <div class="top5">
      <h2 class="h2 pop" style="--d:.1s">Nuestros 5<br><i>momentos</i></h2>
      ${icon("i-spark", "st st-top pop")}
      <ol>
        ${C.momentos.map((m, i) => `<li class="pop" style="--d:${0.4 + i * 0.25}s"><b>${i + 1}</b><span>${esc(m.titulo)}<small>${esc(m.fecha)}</small></span></li>`).join("")}
      </ol>
      <div class="thumbs pop" style="--d:1.8s">
        ${C.momentos.map((m, i) => `<img src="${m.foto}" alt="" style="--r:${rot[i]}deg">`).join("")}
      </div>
    </div>`, { cls: "s-top5", dur: 7500 });

  // Cada momento
  const decos = ["i-heart", "i-bow", "i-candy", "i-spark", "i-heart"];
  C.momentos.forEach((m, i) => {
    add(`
      <div class="moment">
        <span class="moment-num pop" style="--d:.1s">#${i + 1}</span>
        <figure class="polaroid moment-photo pop" style="--d:.25s;--r:${i % 2 ? 2.5 : -2.5}deg">
          <span class="tape"></span>
          <img src="${m.foto}" alt="${esc(m.titulo)}">
        </figure>
        <h3 class="moment-title pop" style="--d:.6s">${esc(m.titulo)}</h3>
        <p class="moment-date pop" style="--d:.75s">${esc(m.fecha)}</p>
        <p class="moment-text pop" style="--d:.95s">${esc(m.texto)}</p>
        ${icon(decos[i], "st st-m pop")}
      </div>`, { cls: "s-moment", dur: 7500, bg: m.color });
  });

  // Carta
  const parrafos = C.carta.map((p) => `<p>${esc(p).replace("{dias}", fmt(dias))}</p>`).join("");
  add(`
    <div class="letter-wrap">
      <article class="letter pop" style="--d:.1s">
        ${icon("i-bow", "letter-bow")}
        <h2>Para ${esc(C.ella)}</h2>
        ${parrafos}
        <p class="sign">— ${esc(C.yoCorto)}</p>
        ${C.notaDeVoz ? `<audio class="voice" controls src="${C.notaDeVoz}"></audio>` : ""}
        <div class="letter-doodles">${icon("i-puppy")}${icon("i-heart")}${icon("i-bunny")}</div>
      </article>
      <button class="replay" type="button">Ver otra vez ↺</button>
    </div>`, { cls: "s-letter", dur: 0 });

  // ---------- reproductor ----------
  const stage = $("#stage");
  const bars = $("#bars");
  stage.innerHTML = stories.map((s, i) =>
    `<div class="story ${s.cls}" data-i="${i}" ${s.bg ? `style="--bg:${s.bg}"` : ""}><div class="story-inner">${s.html}</div></div>`
  ).join("");
  bars.innerHTML = stories.map(() => `<span class="bar"><i></i></span>`).join("");
  const els = [...stage.children];
  const fills = [...bars.querySelectorAll("i")];

  let cur = -1, elapsed = 0, last = 0, paused = false, raf = 0;
  const countTimers = [];

  function runCounts(el) {
    countTimers.splice(0).forEach(clearTimeout);
    el.querySelectorAll("[data-count]").forEach((n) => {
      const target = +n.dataset.count;
      const delay = +(n.dataset.delay || 350);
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
      }, delay));
    });
  }

  function go(i) {
    if (i < 0) i = 0;
    if (i >= stories.length) return;
    if (cur >= 0) els[cur].classList.remove("active");
    cur = i;
    fills.forEach((f, k) => (f.style.width = k < cur ? "100%" : "0%"));
    const el = els[cur];
    $("#stories").classList.toggle("dark", el.classList.contains("s-days"));
    void el.offsetWidth; // reinicia animaciones
    el.classList.add("active");
    const letter = el.querySelector(".letter");
    if (letter) letter.scrollTop = 0;
    runCounts(el);
    elapsed = 0;
    last = performance.now();
  }

  function loop(t) {
    const s = stories[cur];
    if (!paused && s && s.dur) {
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
    holdTimer = setTimeout(() => { paused = true; pauseHint.classList.add("on"); }, 220);
  });
  stage.addEventListener("pointermove", (e) => {
    if (downAt && Math.hypot(e.clientX - downX, e.clientY - downY) > 10) moved = true;
  });
  const release = (e) => {
    if (!downAt) return;
    clearTimeout(holdTimer);
    const quick = performance.now() - downAt < 220;
    downAt = 0;
    paused = false; pauseHint.classList.remove("on");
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
  document.addEventListener("visibilitychange", () => { paused = document.hidden; });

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
    }, 1500);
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
