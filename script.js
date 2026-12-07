(() => {
  const P = PROFILE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const videoUrl = (id, q = "720p") => `https://video.wixstatic.com/video/${id}/${q}/mp4/file.mp4`;
  const hoverable = matchMedia("(hover: hover)").matches;

  // Creative Works tiles. "preview" plays on hover: a Wix video id, a local mp4, or an image.
  const TILES = [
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
  $("#navSocials").href = P.contact.socials;

  $("#profilePhoto").src = P.profilePhoto;
  $("#profilePhoto").alt = P.fullName;
  $("#aboutHi").textContent = `Hi! I'm ${P.fullName}`;
  $("#aboutText").textContent = P.about;
  $("#tools").innerHTML = P.tools
    .map((t) => `<div class="tool" data-name="${esc(t.name)}"><img src="${esc(t.icon)}" alt="${esc(t.name)}"><img class="c" src="${esc(t.hover)}" alt="" loading="lazy"></div>`)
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
          <p class="exp-role">${esc(e.role)}</p>
          <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        </div>
        <div class="exp-logo ${/yadim/i.test(e.logo) ? "wide" : ""}"><img src="${esc(e.logo)}" alt="${esc(e.company)}" loading="lazy"></div>
      </article>`
    )
    .join("");

  const tiles = TILES.filter((t) => WORKS.some((w) => w.category === t.cat));
  $("#tiles").innerHTML = tiles
    .map((t, i) => {
      const cols = WORKS.filter((w) => w.category === t.cat);
      const n = cols.reduce((a, w) => a + w.items.length, 0);
      const pv = t.preview;
      const bg = pv.img
        ? `<img class="tile-bg" src="${esc(pv.img)}" alt="" loading="lazy">`
        : `<video class="tile-bg" muted loop playsinline preload="none" data-src="${esc(pv.mp4 || videoUrl(pv.video, "480p"))}"${pv.video ? ` poster="assets/posters/${pv.video.slice(7)}.webp"` : ""}></video>`;
      return `<button class="tile fade" data-i="${i}">${bg}<span>${t.label}</span><small>${n} works</small></button>`;
    })
    .join("");

  const C = P.contact;
  $("#emailLink").textContent = C.email;
  $("#emailLink").href = `mailto:${C.email}`;
  $("#phoneLink").textContent = C.phone;
  $("#phoneLink").href = `tel:${C.phone}`;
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
    const img = $("#heroPhoto");
    $("#hero").addEventListener("mousemove", (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      img.style.transform = `rotateY(${-22 + x * 24}deg) rotateX(${4 - y * 14}deg)`;
    });
    $("#hero").addEventListener("mouseleave", () => (img.style.transform = ""));
  }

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
            return `<figure class="m-item" data-k="${k}"><img src="${esc(it.thumb)}" alt="${esc(w.title)}" loading="lazy" width="${it.w}" height="${it.h}">${it.type === "video" ? '<div class="m-play"></div>' : ""}</figure>`;
          })
          .join("");
        return `<section class="group"><h4>${esc(w.title)}</h4><p>${esc(w.description)}</p><div class="masonry">${html}</div></section>`;
      })
      .join("");
    lastFocus = document.activeElement;
    panel.scrollTop = 0;
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    document.body.classList.add("lock");
    $("#panelClose").focus({ preventScroll: true });
  }
  function closePanel() {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lock");
    lastFocus && lastFocus.focus({ preventScroll: true });
  }
  $("#tiles").addEventListener("click", (e) => { const t = e.target.closest(".tile"); if (t) openCat(+t.dataset.i); });
  $("#panelClose").addEventListener("click", closePanel);
  body.addEventListener("click", (e) => { const m = e.target.closest(".m-item"); if (m) openLb(+m.dataset.k); });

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
    } else if (it.type === "loop") {
      stage.innerHTML = `<video src="${esc(it.src)}" autoplay muted loop playsinline></video>`;
    } else {
      stage.innerHTML = `<img src="${esc(it.src)}" alt="${esc(w.title)}">`;
    }
    $("#lbCount").textContent = `${w.title}  ·  ${li + 1} / ${flat.length}`;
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
