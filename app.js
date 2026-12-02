(() => {
  const $ = s => document.querySelector(s);
  const LS = "edh_v1";
  let st = { hechos: [] };
  try { st = JSON.parse(localStorage.getItem(LS)) || st; } catch (e) {}
  const save = () => { try { localStorage.setItem(LS, JSON.stringify(st)); } catch (e) {} };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- FEED (HOY) ----------
  // Mostra os dias do reto até hoje (horário de Madri), o mais recente primeiro.
  // Antes do início do reto, mostra o dia 1 como prévia. "?dia=AAAA-MM-DD" simula outra data (para testes).
  const qd = new URLSearchParams(location.search).get("dia");
  const hoyISO = qd || new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());
  let visibles = DIAS.filter(d => d.iso <= hoyISO).reverse();
  const antes = visibles.length === 0;
  if (antes) visibles = [DIAS[0]];
  const feed = $("#feed");
  let html = "";
  visibles.forEach((d, k) => {
    const i = DIAS.indexOf(d);
    const esHoy = d.iso === hoyISO;
    html += `
    <section class="card portada" data-dia="${i}">
      <div class="bg" style="background-image:url('${d.img}')"></div>
      <div class="kicker">${esc(RETO.nombre)} · Día ${d.dia} de ${RETO.total}</div>
      <h1>${esHoy ? "Hoy" : (antes ? "Empieza el 30" : esc(d.fecha.split(" ")[0]))}</h1>
      <p>${esc(d.fecha)} · ${esc(d.tiempo)}</p>
      <p>${esc(d.salmo.ref)} · ${esc(d.evangelio.ref)}</p>
      ${(window.AUDIOS || {})[d.dia] ? `<button class="escuchar" data-dia="${i}"><i>▶</i>Escuchar <small>· ${AUDIOS[d.dia].min} min</small></button>` : ""}
      <div class="desliza">↑ Desliza · 2 minutos</div>
    </section>
    <section class="card texto">
      <div class="kicker" style="color:var(--verde)">El Salmo de hoy</div>
      <div class="ref">${esc(d.salmo.ref)}</div>
      <div class="cita">${esc(d.salmo.texto)}</div>
      <p class="cuerpo" style="margin-top:22px">${esc(d.salmo.explica)}</p>
      <div class="provisional">Biblia Torres Amat · dominio público</div>
    </section>
    <section class="card texto verde">
      <div class="kicker">El Evangelio de hoy</div>
      <div class="ref">${esc(d.evangelio.ref)}</div>
      <div class="cita">${esc(d.evangelio.texto)}</div>
      <div class="provisional">Biblia Torres Amat · dominio público</div>
    </section>
    <section class="card texto">
      <div class="kicker" style="color:var(--verde)">Qué significa</div>
      <p class="cuerpo">${esc(d.evangelio.significa)}</p>
      <div class="kicker" style="color:var(--terra);margin-top:28px">Qué te dice hoy</div>
      <p class="cuerpo">${esc(d.evangelio.hoy)}</p>
    </section>
    <section class="card texto">
      <div class="marco">
        <div class="kicker" style="color:var(--verde)">Reza · 30 segundos</div>
        <p class="cuerpo" style="font-family:Georgia,serif;font-style:italic">${esc(d.oracion)}</p>
      </div>
      <p class="proposito"><b>Tu propósito de hoy:</b> ${esc(d.proposito)}</p>
      <button class="btn amen" data-dia="${i}">Amén 🙏</button>
    </section>`;
  });
  feed.innerHTML = html;

  // capa = topo escuro (marca em branco); demais = marca escura
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) document.body.classList.toggle("claro", !e.target.classList.contains("portada") && !e.target.classList.contains("verde"));
  }), { root: feed, threshold: .6 });
  feed.querySelectorAll(".card").forEach(c => io.observe(c));

  feed.addEventListener("click", e => {
    const b = e.target.closest(".amen"); if (!b) return;
    const k = "d" + b.dataset.dia;
    if (!st.hechos.includes(k)) { st.hechos.push(k); save(); }
    marcar(); toast("¡Día completado! 🔥 Racha: " + st.hechos.length);
    const next = b.closest(".card").nextElementSibling;
    if (next) setTimeout(() => next.scrollIntoView({ behavior: "smooth" }), 700);
  });

  function marcar() {
    feed.querySelectorAll(".amen").forEach(b => {
      const ok = st.hechos.includes("d" + b.dataset.dia);
      b.classList.toggle("hecho", ok); b.textContent = ok ? "Rezado ✓" : "Amén 🙏";
    });
    const n = st.hechos.length;
    $("#rachaTop b").textContent = n; $("#sRacha").textContent = n; $("#sDias").textContent = n; $("#sMin").textContent = n * 2;
    $("#semana").innerHTML = Array.from({ length: RETO.total }, (_, i) =>
      `<div class="${st.hechos.includes("d" + i) ? "ok" : ""}">${i + 1}</div>`).join("");
  }

  // ---------- AUDIO GUIADO ----------
  const aud = $("#aud");
  let diaAud = -1;
  const mmss = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";
  feed.addEventListener("click", e => {
    const b = e.target.closest(".escuchar"); if (!b) return;
    const i = +b.dataset.dia, d = DIAS[i];
    if (diaAud !== i) {
      diaAud = i; aud.src = AUDIOS[d.dia].src;
      $("#pTit").textContent = "Día " + d.dia + " · " + d.evangelio.ref;
      if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({
        title: "Día " + d.dia + " del Reto de Adviento", artist: "Evangelio de Hoy", album: d.fecha,
        artwork: [{ src: "icon-512.png", sizes: "512x512", type: "image/png" }] });
    }
    document.body.classList.add("oyendo"); aud.play().catch(() => {});
  });
  $("#pPlay").addEventListener("click", () => aud.paused ? aud.play().catch(() => {}) : aud.pause());
  aud.addEventListener("play", () => $("#pPlay").textContent = "❚❚");
  aud.addEventListener("pause", () => $("#pPlay").textContent = "▶");
  aud.addEventListener("loadedmetadata", () => $("#pDur").textContent = mmss(aud.duration));
  aud.addEventListener("timeupdate", () => {
    $("#pCur").textContent = mmss(aud.currentTime);
    $("#pProg").style.width = (aud.duration ? aud.currentTime / aud.duration * 100 : 0) + "%";
  });
  $("#pBar").addEventListener("click", e => {
    const r = e.currentTarget.getBoundingClientRect();
    if (aud.duration) aud.currentTime = (e.clientX - r.left) / r.width * aud.duration;
  });
  aud.addEventListener("ended", () => {
    const k = "d" + diaAud;
    if (!st.hechos.includes(k)) { st.hechos.push(k); save(); }
    marcar(); toast("¡Día completado! 🔥 Racha: " + st.hechos.length);
  });
  $("#pClose").addEventListener("click", () => { aud.pause(); document.body.classList.remove("oyendo"); });

  // ---------- ¿QUÉ TE PASA HOY? ----------
  $("#emos").innerHTML = EMOCIONES.map(e =>
    `<button class="emo" data-id="${e.id}" style="background-image:url('${e.img}')"><i>${e.icon}</i><span>${esc(e.label)}</span></button>`).join("");
  $("#emos").addEventListener("click", ev => {
    const b = ev.target.closest(".emo"); if (!b) return;
    const e = EMOCIONES.find(x => x.id === b.dataset.id);
    abrir(`<div class="sheet-img" style="background-image:url('${e.img}')"></div>
      <div class="sheet-body">
        <div class="kicker" style="color:var(--verde)">${e.icon} ${esc(e.label)}</div>
        <div class="ref">${esc(e.ref)}</div>
        <div class="cita">${esc(e.texto)}</div>
        <p class="cuerpo" style="margin-top:16px;font-size:18px">${esc(e.explica)}</p>
        <div class="marco" style="margin-top:18px"><p class="cuerpo" style="font-family:Georgia,serif;font-style:italic;font-size:18px">${esc(e.oracion)}</p></div>
        <div class="provisional">Biblia Torres Amat · dominio público</div>
        <button class="btn" data-close>Amén 🙏</button>
      </div>`);
  });

  // ---------- REZAR ----------
  document.querySelectorAll(".item").forEach(it => {
    it.style.setProperty("--bgimg", `url('${it.dataset.img}')`);
    it.addEventListener("click", () => toast("Disponible en la versión completa"));
  });

  // ---------- NAV / SHEET / TOAST ----------
  document.querySelectorAll(".tabs button").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".tabs button").forEach(x => x.classList.toggle("on", x === b));
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === "v-" + b.dataset.v));
    document.body.classList.toggle("claro", b.dataset.v !== "hoy");
  }));
  function abrir(h) { $("#sheetIn").innerHTML = h; $("#sheet").classList.add("open"); }
  $("#sheet").addEventListener("click", e => { if (e.target.id === "sheet" || e.target.closest("[data-close]")) $("#sheet").classList.remove("open"); });
  let tt; function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200); }

  // ---------- PWA ----------
  let promptEv = null;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); promptEv = e; });
  $("#instalar").addEventListener("click", () => {
    if (promptEv) promptEv.prompt();
    else toast(/iPhone|iPad/.test(navigator.userAgent) ? "Toca Compartir → «Añadir a pantalla de inicio»" : "Menú del navegador → «Instalar app»");
  });
  try { if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch(() => {}); } catch (e) {}

  marcar();
})();
