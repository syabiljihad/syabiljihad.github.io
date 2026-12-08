(() => {
  const P = PROFILE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const videoUrl = (id, q = "720p") => `https://video.wixstatic.com/video/${id}/${q}/mp4/file.mp4`;
  const hoverable = matchMedia("(hover: hover)").matches;

  // Creative Works tiles. "preview" plays on hover: a Wix video id, a local mp4, or an image.
  const TILES = [
    { cat: "motion", label: "Motion Design", wide: true, preview: { vimeo: "1253476319" } },
    { cat: "video", label: "Video Editing", preview: { video: "e6c19d_0d5f1597a22745c6b77cc5766073137f" } },
    { cat: "design", label: "Designs", preview: { img: "assets/img/samudera-2/01-t.webp" } },
    { cat: "vfx", label: "VFX/<br>Compositing", preview: { video: "e6c19d_1c4f2ac75324496297f1f5c0ba0b466e" } },
    { cat: "animation", label: "Video Animation", preview: { video: "e6c19d_d8ad058f273f40169c269233e74900f7" } },
    { cat: "branding", label: "Branding", preview: { mp4: "assets/img/noirbrew/01.mp4" } },
    { cat: "3d", label: "3D", preview: { video: "e6c19d_968db4de04bd4f279be8f927c8494701" } },
  ];

  /* ---------- content ---------- */
  $("#heroFirst").textContent = P.firstName;
  $("#heroLast").textContent = P.lastName;
  $("#heroName").setAttribute("aria-label", P.fullName);
  $("#heroPhoto").src = P.heroPhoto;
  $("#heroPhoto").alt = P.fullName;
  $("#heroTitle").textContent = P.title;
  if (P.currently) $("#heroNow").innerHTML = `Currently <b>${esc(P.currently.replace(/^currently\s*/i, ""))}</b>`;
  $("#navSocials").href = P.contact.socials;

  $("#profilePhoto").src = P.profilePhoto;
  $("#profilePhoto").alt = P.fullName;
  $("#aboutHi").textContent = `Hi! I'm ${P.fullName}`;
  $("#aboutText").textContent = P.about;
  $("#tools").innerHTML = P.tools
    .map((t) => `<div class="tool" data-name="${esc(t.name)}"${t.bg ? ` style="--tbg:${esc(t.bg)}"` : ""}><img src="${esc(t.icon)}" alt="${esc(t.name)}"><img class="c" src="${esc(t.hover)}" alt="" loading="lazy"></div>`)
    .join("");
  if (P.clients && P.clients.length)
    $("#clients").innerHTML = `<b>Recent clients</b>${P.clients.map((c) => `<span>${esc(c)}</span>`).join("")}`;
  else $("#clients").remove();
  const extra = [];
  if (P.otherSkills) extra.push(`<b>Also:</b> ${P.otherSkills.map(esc).join(" · ")}`);
  if (P.languages) extra.push(`<b>Languages:</b> ${P.languages.map(esc).join(", ")}`);
  $("#skillsExtra").innerHTML = extra.join("<br>");
  if ($("#eduList")) $("#eduList").innerHTML = (P.education || [])
    .map((e) => `<article class="edu fade"><span class="pill">${esc(e.years)}</span><h3>${esc(e.title)}</h3><p>${esc(e.school)}</p>${e.note ? `<p class="cgpa">${esc(e.note.replace(/[\d.]+/, "")).trim()}<b>${esc((e.note.match(/[\d.]+/) || [""])[0])}</b></p>` : ""}</article>`)
    .join("");
  if (P.resume) $("#resumeBtn").href = P.resume; else $("#resumeBtn").remove();

  $("#expList").innerHTML = P.experience
    .map(
      (e) => `<article class="exp fade">
        <div class="exp-date">
          <span>${esc(e.start[0])}</span><span class="pill">${esc(e.start[1])}</span>
          <span class="until">until</span>
          <span>${esc(e.end[0])}</span>${e.end[1] ? `<span class="pill">${esc(e.end[1])}</span>` : ""}
        </div>
        <div class="exp-body">
          <h3>${esc(e.company)}</h3>
          <p class="exp-role">${esc(e.role)}${e.place ? ` <span class="exp-place">· ${esc(e.place)}</span>` : ""}</p>
          <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        </div>
        ${e.logo
          ? `<div class="exp-logo ${/yadim/i.test(e.logo) ? "wide" : ""}"><img src="${esc(e.logo)}" alt="${esc(e.company)}" loading="lazy"></div>`
          : `<div class="exp-logo mark" aria-hidden="true">${esc(P.initials)}</div>`}
      </article>`
    )
    .join("");

  const tiles = TILES.filter((t) => WORKS.some((w) => w.category === t.cat));
  $("#tiles").innerHTML = tiles
    .map((t, i) => {
      const cols = WORKS.filter((w) => w.category === t.cat);
      const pv = t.preview;
      const bg = pv.vimeo
        ? `<div class="tile-bg tile-vimeo" data-vimeo="${esc(pv.vimeo)}" style="background-image:url(assets/vimeo/${esc(pv.vimeo)}.webp)"></div>`
        : pv.img
        ? `<img class="tile-bg" src="${esc(pv.img)}" alt="" loading="lazy">`
        : `<video class="tile-bg" muted loop playsinline preload="none" data-src="${esc(pv.mp4 || videoUrl(pv.video, "480p"))}"${pv.video ? ` poster="assets/posters/${pv.video.slice(7)}.webp"` : ""}></video>`;
      const pics = cols.flatMap((w) => w.items).filter((it) => it.type !== "loop").slice(0, 6);
      const mosaic = `<div class="tile-mosaic" aria-hidden="true">${pics.map((it) => `<img src="${esc(it.thumb)}" alt="" loading="lazy">`).join("")}</div>`;
      return `<button class="tile fade${t.wide ? " wide" : ""}" data-i="${i}">${mosaic}${bg}<span>${t.label}</span></button>`;
    })
    .join("");

  const C = P.contact;
  $("#emailLink").textContent = C.email;
  $("#emailLink").href = `mailto:${C.email}`;
  $("#phoneLink").textContent = C.phone;
  $("#phoneLink").href = `tel:${C.phone.replace(/[^\d+]/g, "")}`;
  $("#locationText").textContent = P.location || "";
  $("#year").textContent = new Date().getFullYear();
  $("#footName").textContent = P.fullName;

  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = `${$("#fFirst").value} ${$("#fLast").value}`.trim();
    const body = [$("#fMsg").value, "", name, $("#fEmail").value, $("#fPhone").value].filter((x, i) => i < 2 || x).join("\n");
    location.href = `mailto:${C.email}?subject=${encodeURIComponent("Portfolio enquiry" + (name ? " from " + name : ""))}&body=${encodeURIComponent(body)}`;
  });

  /* ---------- hero ---------- */
  function fitHero() {
    const el = $("#heroName");
    const hero = $("#hero");
    const cs = getComputedStyle(hero);
    let avail = hero.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (innerWidth > 860) avail -= $("#heroPhotoWrap").offsetWidth * 0.5;
    el.style.fontSize = "100px";
    const w = Math.max(...$$(".line", el).map((l) => l.scrollWidth));
    el.style.fontSize = Math.min(300, (100 * avail) / w) + "px";
  }
  fitHero();
  document.fonts && document.fonts.ready.then(fitHero);
  addEventListener("resize", fitHero);
  requestAnimationFrame(() => setTimeout(() => document.body.classList.add("loaded"), 100));

  if (hoverable) {
    // Photo drifts toward the cursor, but never more than MAX_X / MAX_Y px from home.
    const img = $("#heroPhoto");
    const MAX_X = 40, MAX_Y = 30;
    const clamp = (v, m) => Math.max(-m, Math.min(m, v));
    let tx = 0, ty = 0, cx = 0, cy = 0, rx = 0, ry = 0, crx = 0, cry = 0, running = false;
    img.style.transition = "none";
    const step = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      crx += (rx - crx) * 0.08; cry += (ry - cry) * 0.08;
      img.style.transform = `translate(${cx.toFixed(2)}px, ${cy.toFixed(2)}px) rotateY(${(-22 + cry).toFixed(2)}deg) rotateX(${(4 + crx).toFixed(2)}deg)`;
      if (Math.abs(tx - cx) + Math.abs(ty - cy) + Math.abs(rx - crx) + Math.abs(ry - cry) > 0.05) requestAnimationFrame(step);
      else running = false;
    };
    const kick = () => { if (!running) { running = true; requestAnimationFrame(step); } };
    $("#hero").addEventListener("mousemove", (e) => {
      const r = $("#heroPhotoWrap").getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      tx = clamp(dx * 0.1, MAX_X);
      ty = clamp(dy * 0.1, MAX_Y);
      ry = clamp(dx * 0.02, 12);
      rx = clamp(-dy * 0.015, 8);
      kick();
    });
    $("#hero").addEventListener("mouseleave", () => { tx = ty = rx = ry = 0; kick(); });
  }

  /* ---------- hero background clip ---------- */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const heroBg = $("#heroBg");
  if (!reduce) {
    heroBg.src = videoUrl("e6c19d_1c4f2ac75324496297f1f5c0ba0b466e", "480p");
    heroBg.addEventListener("canplay", () => heroBg.classList.add("on"), { once: true });
    heroBg.play().catch(() => {});
  }

  /* ---------- filmstrip of real work ---------- */
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pool = (test) => WORKS.flatMap((w) => w.items.filter((it) => it.strip !== false && test(it)).map((it) => ({ w, it })));
  // top row: moving work, weighted towards motion design, animation, 3D and video editing
  const VIDEO_MIX = { motion: 8, animation: 5, "3d": 3, video: 5, vfx: 2 };
  const vidBuckets = Object.entries(VIDEO_MIX).map(([cat, n]) =>
    shuffle(pool((it) => it.type === "video" || it.type === "vimeo").filter(({ w }) => w.category === cat)).slice(0, n));
  // spread each category evenly along the row so neighbours differ
  const topRow = vidBuckets
    .flatMap((b, c) => b.map((x, j) => ({ x, pos: (j + 0.5) / b.length + c * 0.013 })))
    .sort((a, b) => a.pos - b.pos)
    .map((o) => o.x);
  // bottom row: stills, in random order every visit
  const bottomRow = shuffle(pool((it) => it.type === "img")).slice(0, 22);
  const rows = [topRow, bottomRow];
  rows.forEach((row, r) => {
    const html = row
      .map(({ w, it }) => {
        const ratio = Math.min(Math.max(it.w / it.h, 0.6), 1.9);
        return `<figure class="strip-item" style="aspect-ratio:${ratio}" data-w="${WORKS.indexOf(w)}" data-k="${w.items.indexOf(it)}" title="${esc(w.title)}"><img src="${esc(it.thumb)}" alt="${esc(w.title)}" loading="lazy">${it.type === "video" ? '<div class="m-play"></div>' : ""}</figure>`;
      })
      .join("");
    $(`#strip${r + 1}`).innerHTML = html + html; // doubled so it never runs out
  });
  const strip = $("#strip"), s1 = $("#strip1"), s2 = $("#strip2");
  const mod = (a, n) => ((a % n) + n) % n;
  // d1/d2: extra offset per row from dragging; v1/v2: fling speed after release
  let drift = 0, lastT = 0, d1 = 0, d2 = 0, v1 = 0, v2 = 0;
  const moveStrip = (t) => {
    const r = strip.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) {
      if (!reduce && !drag) drift += (t - lastT) * 0.012; // slow idle drift
      if (!drag) { d1 += v1; d2 += v2; v1 *= 0.94; v2 *= 0.94; }
      const half1 = s1.scrollWidth / 2, half2 = s2.scrollWidth / 2;
      const base = scrollY * 0.35 + drift;
      s1.style.transform = `translateX(${-mod(base + d1, half1)}px)`;
      s2.style.transform = `translateX(${-half2 + mod(base + d2, half2)}px)`;
    }
    lastT = t;
    requestAnimationFrame(moveStrip);
  };
  requestAnimationFrame((t) => { lastT = t; moveStrip(t); });

  // drag / swipe sideways
  let drag = null, moved = 0;
  strip.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    const row = e.target.closest(".strip-row");
    if (!row) return;
    drag = { row: row === s1 ? 1 : 2, x: e.clientX, y: e.clientY, id: e.pointerId, axis: null };
    moved = 0; v1 = v2 = 0;
  });
  addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (!drag.axis) {
      if (Math.abs(dx) < 4 && Math.abs(e.clientY - drag.y) < 4) return;
      drag.axis = Math.abs(dx) > Math.abs(e.clientY - drag.y) ? "x" : "y";
      if (drag.axis === "y") { drag = null; return; } // let the page scroll
      strip.classList.add("dragging");
      try { strip.setPointerCapture(e.pointerId); } catch {}
    }
    drag.x = e.clientX;
    moved += Math.abs(dx);
    if (drag.row === 1) { d1 -= dx; v1 = -dx; } else { d2 += dx; v2 = dx; }
  });
  const endDrag = () => { if (drag) { drag = null; strip.classList.remove("dragging"); } };
  addEventListener("pointerup", endDrag);
  addEventListener("pointercancel", endDrag);
  strip.addEventListener("dragstart", (e) => e.preventDefault());
  strip.addEventListener("click", (e) => {
    if (moved > 6) { moved = 0; return; } // it was a drag, not a click
    const f = e.target.closest(".strip-item");
    if (!f) return;
    const w = WORKS[+f.dataset.w];
    flat = w.items.map((it) => ({ it, w }));
    openLb(+f.dataset.k);
  });

  /* ---------- experience timeline ---------- */
  const expList = $("#expList");
  addEventListener("scroll", () => {
    const r = expList.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
    expList.style.setProperty("--p", p.toFixed(3));
  }, { passive: true });

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
    { threshold: 0.12 }
  );
  $$(".fade").forEach((el) => io.observe(el));

  /* ---------- nav ---------- */
  const nav = $("#nav");
  $("#burger").addEventListener("click", () => {
    nav.classList.toggle("open");
    document.body.classList.toggle("lock", nav.classList.contains("open"));
  });
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); document.body.classList.remove("lock"); }));
  const secs = ["about", "works", "contact"].map((id) => document.getElementById(id));
  const onScroll = () => {
    nav.classList.toggle("solid", scrollY > 30);
    let cur = "";
    secs.forEach((s) => { if (scrollY >= s.offsetTop - innerHeight / 3) cur = s.id; });
    $$("#navLinks a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- tiles: hover preview + open ---------- */
  $$(".tile-vimeo").forEach((box) => {
    if (!hoverable) return;
    box.closest(".tile").addEventListener("mouseenter", () => {
      if (box.firstChild) return;
      box.innerHTML = `<iframe src="https://player.vimeo.com/video/${box.dataset.vimeo}?background=1&muted=1&loop=1&dnt=1" allow="autoplay" tabindex="-1" title=""></iframe>`;
      const f = box.firstChild; f.onload = () => setTimeout(() => f.classList.add("ready"), 900);
    }, { once: true });
  });
  $$(".tile").forEach((tile) => {
    const v = $("video", tile);
    if (!v) return;
    const load = () => { if (!v.src) v.src = v.dataset.src; };
    if (hoverable) {
      tile.addEventListener("mouseenter", () => { load(); v.play().catch(() => {}); });
      tile.addEventListener("mouseleave", () => v.pause());
    } else {
      // touch screens: just show the poster/first frame
      if (!v.poster) { v.preload = "metadata"; load(); }
    }
  });

  const panel = $("#panel"), body = $("#panelBody");
  let flat = [], lastFocus;
  function openCat(i) {
    const t = tiles[i];
    const cols = WORKS.filter((w) => w.category === t.cat);
    flat = [];
    $("#panelTitle").innerHTML = t.label.replace("<br>", "");
    body.innerHTML = cols
      .map((w) => {
        const html = w.items
          .map((it) => {
            const k = flat.push({ it, w }) - 1;
            return `<figure class="m-item"${it.type === "vimeo" ? ` data-vimeo="${esc(it.vimeo)}"` : ""} data-k="${k}"><img src="${esc(it.thumb)}" alt="${esc(it.title || w.title)}" loading="lazy" width="${it.w}" height="${it.h}">${it.type === "video" ? '<div class="m-play"></div>' : ""}${it.title ? `<figcaption>${esc(it.title)}</figcaption>` : ""}</figure>`;
          })
          .join("");
        return `<section class="group"><h4>${esc(w.title)}</h4><p>${esc(w.description)}</p><div class="masonry">${html}</div></section>`;
      })
      .join("");
    lastFocus = document.activeElement;
    layoutMasonry();
    panel.scrollTop = 0;
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    document.body.classList.add("lock");
    $("#panelClose").focus({ preventScroll: true });
  }
  // Justified rows: items keep their order left-to-right, every full row
  // stretches edge to edge at one height, and the last row sits on the left.
  let lastW = 0;
  function layoutMasonry() {
    const first = $(".masonry", body);
    const width = Math.floor(first ? first.clientWidth : innerWidth) - 1;
    lastW = width;
    const gap = 13;
    const target = width < 520 ? 150 : width < 900 ? 210 : 270;
    $$(".masonry", body).forEach((m) => {
      const items = [...m.querySelectorAll(".m-item")].sort((x, y) => x.dataset.k - y.dataset.k);
      const ar = (it) => { const img = it.querySelector("img"); return (+img.getAttribute("width") || 1) / (+img.getAttribute("height") || 1); };
      const rows = [];
      let row = [], sum = 0, lastH = 0;
      const flush = (full) => {
        const h = full ? (width - gap * (row.length - 1)) / sum : Math.min(target, lastH || target);
        lastH = h;
        const r = document.createElement("div");
        r.className = "m-row";
        row.forEach((it) => { it.style.width = `${(ar(it) * h).toFixed(2)}px`; it.style.height = `${h.toFixed(2)}px`; r.appendChild(it); });
        rows.push(r);
        row = []; sum = 0;
      };
      items.forEach((it) => {
        row.push(it); sum += ar(it);
        if (sum * target + gap * (row.length - 1) >= width) flush(true);
      });
      if (row.length) flush(false);
      m.replaceChildren(...rows);
    });
  }
  addEventListener("resize", () => { if (panel.classList.contains("open") && Math.abs(body.clientWidth - lastW) > 40) layoutMasonry(); });
  function closePanel() {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lock");
    lastFocus && lastFocus.focus({ preventScroll: true });
  }
  $("#tiles").addEventListener("click", (e) => { const t = e.target.closest(".tile"); if (t) openCat(+t.dataset.i); });
  $("#panelClose").addEventListener("click", closePanel);
  body.addEventListener("click", (e) => { const m = e.target.closest(".m-item"); if (m) openLb(+m.dataset.k); });
  if (hoverable) {
    body.addEventListener("mouseover", (e) => {
      const m = e.target.closest(".m-item[data-vimeo]");
      if (!m || m.querySelector("iframe")) return;
      const f = document.createElement("iframe");
      f.src = `https://player.vimeo.com/video/${m.dataset.vimeo}?background=1&muted=1&loop=1&dnt=1`;
      f.allow = "autoplay";
      f.tabIndex = -1;
      f.title = "";
      f.onload = () => setTimeout(() => f.classList.add("ready"), 700);
      m.insertBefore(f, m.querySelector("figcaption"));
    });
    body.addEventListener("mouseout", (e) => {
      const m = e.target.closest(".m-item[data-vimeo]");
      if (m && !m.contains(e.relatedTarget)) m.querySelector("iframe")?.remove();
    });
  }

  /* ---------- lightbox ---------- */
  const lb = $("#lightbox"), stage = $("#lbStage");
  let li = 0;
  function render() {
    const { it, w } = flat[li];
    stage.innerHTML = "";
    if (it.type === "video") {
      const v = document.createElement("video");
      Object.assign(v, { controls: true, autoplay: true, playsInline: true, poster: it.thumb, src: videoUrl(it.video) });
      v.onerror = () => { if (!v.dataset.fb) { v.dataset.fb = 1; v.src = videoUrl(it.video, "480p"); } };
      stage.appendChild(v);
    } else if (it.type === "vimeo") {
      stage.innerHTML = `<div class="lb-vimeo"><iframe src="https://player.vimeo.com/video/${esc(it.vimeo)}?autoplay=1&title=0&byline=0&portrait=0&dnt=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${esc(it.title || w.title)}"></iframe></div>`;
    } else if (it.type === "loop") {
      stage.innerHTML = `<video src="${esc(it.src)}" autoplay muted loop playsinline></video>`;
    } else {
      stage.innerHTML = `<img src="${esc(it.src)}" alt="${esc(w.title)}">`;
    }
    $("#lbCount").textContent = `${it.title || w.title}  ·  ${li + 1} / ${flat.length}`;
  }
  function openLb(k) { li = k; render(); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); }
  function closeLb() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); stage.innerHTML = ""; }
  const go = (d) => { li = (li + d + flat.length) % flat.length; render(); };
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => go(-1));
  $("#lbNext").addEventListener("click", () => go(1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target === stage) closeLb(); });
  let sx = null;
  lb.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    sx = null;
  });
  addEventListener("keydown", (e) => {
    if (lb.classList.contains("open")) {
      if (e.key === "Escape") closeLb();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    } else if (panel.classList.contains("open") && e.key === "Escape") closePanel();
  });
})();
