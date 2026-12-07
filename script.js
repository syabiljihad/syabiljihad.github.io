(() => {
  const P = PROFILE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const videoUrl = (id, q = "720p") => `https://video.wixstatic.com/video/${id}/${q}/mp4/file.mp4`;
  const REEL_VIDEO = "e6c19d_1c4f2ac75324496297f1f5c0ba0b466e";

  /* ---------------- CONTENT ---------------- */
  $("#heroFirst").textContent = P.firstName;
  $("#heroLast").textContent = P.lastName;
  $("#heroTitle").setAttribute("aria-label", P.fullName);
  $("#heroPhoto").src = P.heroPhoto;
  $("#heroPhoto").alt = P.fullName;
  $("#heroIntro").textContent = P.intro;
  $("#heroLocation").textContent = `Based in ${P.location}`;
  if (!P.available) $("#heroAvail").remove();

  const rot = $("#roleRotator");
  rot.innerHTML = P.roles.map((r) => `<span>${esc(r)}</span>`).join("");
  const roleEls = $$("span", rot);
  let ri = 0;
  roleEls[0].classList.add("in");
  setInterval(() => {
    roleEls[ri].classList.replace("in", "out");
    const prev = roleEls[ri];
    setTimeout(() => prev.classList.remove("out"), 700);
    ri = (ri + 1) % roleEls.length;
    roleEls[ri].classList.add("in");
  }, 2200);

  const mq = P.services.map((s) => `<span>${esc(s)}</span>`).join("");
  $("#marquee").innerHTML = mq + mq + mq + mq;

  // About
  $("#profilePhoto").src = P.profilePhoto;
  $("#profilePhoto").alt = P.fullName;
  $("#aboutName").textContent = P.fullName;
  $("#aboutLead").innerHTML = `Hi! I'm <em>${esc(P.fullName)}</em> — I turn ideas into videos, motion and visuals people actually stop to watch.`;
  $("#aboutText").innerHTML = P.about.map((p) => `<p>${esc(p)}</p>`).join("");

  const allItems = WORKS.flatMap((w) => w.items);
  const videoCount = new Set(allItems.filter((i) => i.type === "video").map((i) => i.video)).size;
  const designCount = allItems.filter((i) => i.type !== "video").length;
  const firstYear = Math.min(...P.experience.map((e) => parseInt(e.start.slice(-4), 10)));
  const years = new Date().getFullYear() - firstYear;
  const stats = [
    { n: years, l: "Years of experience" },
    { n: videoCount, l: "Videos & animations" },
    { n: designCount, l: "Designs & visuals" },
  ];
  $("#stats").innerHTML = stats
    .map((s) => `<div class="stat reveal"><strong data-count="${s.n}">0<sup>+</sup></strong><span>${esc(s.l)}</span></div>`)
    .join("");

  $("#tools").innerHTML = P.tools
    .map((t) => `<div class="tool" style="--c:${t.color}"><b>${esc(t.short)}</b><span>${esc(t.name)}</span></div>`)
    .join("");
  const resume = $("#resumeBtn");
  if (P.resume) resume.href = P.resume; else resume.remove();

  // Experience
  $("#expList").innerHTML = P.experience
    .map(
      (e) => `<article class="exp-item reveal">
        <div class="exp-date">${esc(e.start)}<b class="${e.end === "Present" ? "now" : ""}">→ ${esc(e.end)}</b></div>
        <div class="exp-main">
          <h3>${esc(e.company)}</h3>
          <p class="exp-role">${esc(e.role)}</p>
          <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        </div>
        ${e.logo ? `<div class="exp-logo ${/yadim/i.test(e.logo) ? "wide" : ""}"><img src="${esc(e.logo)}" alt="${esc(e.company)} logo" loading="lazy"></div>` : "<div></div>"}
      </article>`
    )
    .join("");

  // Works
  const CATS = [
    ["all", "All"],
    ["video", "Video Editing"],
    ["vfx", "VFX / Compositing"],
    ["animation", "Animation"],
    ["3d", "3D"],
    ["branding", "Branding"],
    ["design", "Design"],
  ];
  $("#filters").innerHTML = CATS.filter(([k]) => k === "all" || WORKS.some((w) => w.category === k))
    .map(([k, label]) => {
      const n = k === "all" ? WORKS.length : WORKS.filter((w) => w.category === k).length;
      return `<button class="filter ${k === "all" ? "active" : ""}" data-filter="${k}" data-cursor="hover" role="tab">${label}<sup>${n}</sup></button>`;
    })
    .join("");

  const catLabel = Object.fromEntries(CATS);
  $("#worksGrid").innerHTML = WORKS.map((w, i) => {
    const cover = w.items[w.cover] || w.items[0];
    const flips = w.items.filter((it) => it !== cover).slice(0, 4);
    const nV = w.items.filter((x) => x.type === "video").length;
    const nI = w.items.length - nV;
    const count = [nV && `${nV} video${nV > 1 ? "s" : ""}`, nI && `${nI} visual${nI > 1 ? "s" : ""}`].filter(Boolean).join(" · ");
    return `<article class="work reveal" data-cat="${w.category}" data-index="${i}" data-cursor="label" data-cursor-label="Open" tabindex="0">
      <div class="work-media">
        <span class="work-badge mono">${esc(catLabel[w.category] || w.category)}</span>
        <img src="${esc(cover.thumb)}" alt="${esc(w.title)}" loading="lazy">
        ${flips.map((f) => `<img class="flip" data-src="${esc(f.thumb)}" alt="">`).join("")}
        <span class="work-count mono">${count}</span>
      </div>
      <div class="work-info">
        <div><h3>${esc(w.title)}</h3><p>${esc(w.subtitle)} — ${esc(w.description)}</p></div>
        <span class="work-arrow">↗</span>
      </div>
    </article>`;
  }).join("");

  // Contact
  const C = P.contact;
  $("#contactBig").href = `mailto:${C.email}`;
  $("#emailText").textContent = C.email;
  const phone = $("#phoneLink");
  phone.textContent = C.phone.replace(/^\+60(\d{2})(\d{3})(\d+)/, "+60 $1-$2 $3");
  phone.href = C.whatsapp ? `https://wa.me/${C.whatsapp}` : `tel:${C.phone}`;
  if (C.whatsapp) { phone.target = "_blank"; phone.rel = "noopener"; }
  $("#socials").innerHTML = C.socials
    .map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener" data-cursor="hover">${esc(s.label)} ↗</a>`)
    .join("");
  $("#year").textContent = new Date().getFullYear();
  $("#footName").textContent = P.fullName;
  const tick = () => {
    $("#localTime").textContent =
      new Date().toLocaleTimeString("en-GB", { timeZone: P.timezone, hour: "2-digit", minute: "2-digit" }) + " (MYT, GMT+8)";
  };
  tick();
  setInterval(tick, 30000);

  $("#copyEmail").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(C.email);
      $("#copyLabel").textContent = "Copied ✓";
    } catch {
      location.href = `mailto:${C.email}`;
    }
    setTimeout(() => ($("#copyLabel").textContent = "Copy"), 2000);
  });
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#fName").value.trim();
    const company = $("#fCompany").value.trim();
    const subject = `Hello from ${name}${company ? " (" + company + ")" : ""}`;
    location.href = `mailto:${C.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent($("#fMsg").value)}`;
  });

  /* ---------------- SPLIT TEXT ---------------- */
  $$(".split").forEach((el) => {
    let k = 0;
    el.innerHTML = el.textContent
      .split(" ")
      .map((w) => `<span class="wordwrap">${[...w].map((c) => `<span class="char" style="transition-delay:${(k++) * 0.03}s">${esc(c)}</span>`).join("")}</span>`)
      .join(" ");
  });

  /* ---------------- FIT BIG TEXT ---------------- */
  // Scale giant headings so the widest line fits the available width.
  function fit(el, avail, max) {
    el.style.fontSize = "100px";
    const w = Math.max(...$$(".line", el).map((l) => l.scrollWidth));
    el.style.fontSize = Math.min(max, (100 * avail) / w) + "px";
  }
  const fitAll = () => {
    const pad = parseFloat(getComputedStyle($("#hero")).paddingLeft) * 2;
    const inner = document.documentElement.clientWidth - pad;
    const card = innerWidth > 980 ? $("#heroCard").offsetWidth * 0.55 : 0;
    fit($("#heroTitle"), inner - card, 320);
    fit($("#contactBig"), inner, 230);
  };
  fitAll();
  document.fonts && document.fonts.ready.then(fitAll);
  addEventListener("resize", fitAll);

  /* ---------------- PRELOADER ---------------- */
  const loader = $("#loader");
  const start = performance.now();
  const MIN = reduce ? 0 : 1400;
  let loaded = false;
  addEventListener("load", () => (loaded = true));
  setTimeout(() => (loaded = true), 4000); // never wait forever
  const loop = (t) => {
    const p = Math.min(1, (t - start) / MIN);
    const val = Math.floor((loaded ? p : Math.min(p, 0.9)) * 100);
    $("#loaderCount").textContent = val;
    $("#loaderBar").style.width = val + "%";
    if (val >= 100) {
      loader.classList.add("done");
      document.body.classList.remove("is-loading");
      setTimeout(() => document.body.classList.add("ready"), 250);
      setTimeout(() => loader.remove(), 1400);
    } else requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  /* ---------------- REVEAL ---------------- */
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("visible");
        const c = $("[data-count]", en.target);
        if (c) countUp(c);
        io.unobserve(en.target);
      }),
    { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
  );
  $$(".reveal, .split").forEach((el) => io.observe(el));

  function countUp(el) {
    const to = +el.dataset.count;
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / 1600);
      el.firstChild.nodeValue = Math.round(to * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------------- NAV ---------------- */
  const nav = $("#nav");
  $("#burger").addEventListener("click", () => {
    nav.classList.toggle("open");
    document.body.classList.toggle("no-scroll", nav.classList.contains("open"));
  });
  $$("#navLinks a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      document.body.classList.remove("no-scroll");
    })
  );
  const sections = ["about", "experience", "works", "contact"].map((id) => document.getElementById(id));
  let lastY = 0;
  const progress = $("#progress");
  const heroTitle = $("#heroTitle");
  const reel = $("#reel");

  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle("scrolled", y > 40);
    nav.classList.toggle("hide", y > lastY && y > 600 && !nav.classList.contains("open"));
    lastY = y;
    progress.style.transform = `scaleX(${y / (document.documentElement.scrollHeight - innerHeight || 1)})`;
    let cur = "";
    sections.forEach((s) => { if (y >= s.offsetTop - innerHeight / 3) cur = s.id; });
    $$("#navLinks a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
    if (!reduce) {
      if (y < innerHeight) heroTitle.style.transform = `translateY(${y * 0.25}px)`;
      const r = reel.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, 1 - r.top / innerHeight));
      const inset = (1 - p) * 8;
      reel.style.clipPath = `inset(${inset}% ${inset * 0.75}% round ${p > 0.98 ? 0 : 28}px)`;
    }
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- REEL VIDEO (lazy) ---------------- */
  const reelVideo = $("#reelVideo");
  new IntersectionObserver(
    ([en]) => {
      if (en.isIntersecting) {
        if (!reelVideo.src) {
          reelVideo.src = videoUrl(REEL_VIDEO);
          reelVideo.onerror = () => (reelVideo.src = videoUrl(REEL_VIDEO, "480p"));
        }
        if (!reduce) reelVideo.play().catch(() => {});
      } else reelVideo.pause();
    },
    { rootMargin: "200px" }
  ).observe(reel);
  reelVideo.poster = `assets/posters/${REEL_VIDEO.slice(7)}.webp`;

  /* ---------------- CURSOR ---------------- */
  if (fine) {
    const cur = $("#cursor"), dot = $("#cursorDot"), lab = $("#cursorLabel");
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      cur.style.opacity = dot.style.opacity = 1;
      dot.style.transform = `translate(${mx}px, ${my}px)`;
    });
    const raf = () => {
      cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18;
      cur.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(raf);
    };
    raf();
    document.addEventListener("mouseover", (e) => {
      const t = e.target.closest("[data-cursor], a, button, input, textarea");
      cur.classList.remove("hover", "label");
      if (!t) return;
      if (t.dataset.cursor === "label" || t.dataset.cursorLabel) {
        lab.textContent = t.dataset.cursorLabel || "View";
        cur.classList.add("label");
      } else cur.classList.add("hover");
    });
    document.addEventListener("mouseleave", () => (cur.style.opacity = dot.style.opacity = 0));

    // magnetic buttons
    $$(".magnetic, .nav-cta, .close").forEach((b) => {
      b.addEventListener("mousemove", (e) => {
        const r = b.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        b.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      b.addEventListener("mouseleave", () => (b.style.transform = ""));
    });

    // hero card tilt
    const hero = $("#hero"), inner = $("#heroCardInner"), shine = $(".hero-card-shine");
    hero.addEventListener("mousemove", (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      inner.style.transform = `rotateY(${-18 + x * 30}deg) rotateX(${6 - y * 20}deg) rotateZ(4deg)`;
      shine.style.transform = `translateX(${x * 60}%)`;
    });
    hero.addEventListener("mouseleave", () => (inner.style.transform = ""));

    // work cards: flip through thumbnails on hover
    $$(".work").forEach((card) => {
      const flips = $$("img.flip", card);
      let timer, k = -1;
      card.addEventListener("mouseenter", () => {
        if (!flips.length) return;
        flips.forEach((f) => { if (!f.src) f.src = f.dataset.src; });
        timer = setInterval(() => {
          flips.forEach((f) => f.classList.remove("on"));
          k = (k + 1) % (flips.length + 1);
          if (k < flips.length) flips[k].classList.add("on");
        }, 650);
      });
      card.addEventListener("mouseleave", () => {
        clearInterval(timer); k = -1;
        flips.forEach((f) => f.classList.remove("on"));
      });
    });
  }

  /* ---------------- FILTERS ---------------- */
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest(".filter");
    if (!b) return;
    $$(".filter").forEach((f) => f.classList.toggle("active", f === b));
    const k = b.dataset.filter;
    $$(".work").forEach((w) => {
      const show = k === "all" || w.dataset.cat === k;
      w.classList.toggle("hidden", !show);
      if (show) { w.classList.remove("visible"); requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add("visible"))); }
    });
  });

  /* ---------------- PANEL ---------------- */
  const panel = $("#panel"), grid = $("#panelGrid");
  let current = null, lastFocus = null;
  function openPanel(i) {
    current = WORKS[i];
    lastFocus = document.activeElement;
    const cl = catLabel[current.category] || "";
    $("#panelCat").textContent = cl === current.subtitle ? cl : `${cl} · ${current.subtitle}`;
    $("#panelTitle").textContent = current.title;
    $("#panelDesc").textContent = current.description;
    grid.innerHTML = current.items
      .map(
        (it, k) => `<figure class="m-item" data-k="${k}" data-cursor="label" data-cursor-label="${it.type === "video" ? "Play" : "View"}" style="transition-delay:${Math.min(k, 12) * 0.05}s;aspect-ratio:${it.w}/${it.h}">
          <img src="${esc(it.thumb)}" alt="${esc(current.title)} ${k + 1}" loading="lazy" width="${it.w}" height="${it.h}">
          ${it.type === "video" ? '<div class="m-play"><span>▶</span></div>' : ""}
        </figure>`
      )
      .join("");
    panel.scrollTop = 0;
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    $("#panelClose").focus({ preventScroll: true });
  }
  function closePanel() {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    lastFocus && lastFocus.focus({ preventScroll: true });
  }
  $("#worksGrid").addEventListener("click", (e) => {
    const w = e.target.closest(".work");
    if (w) openPanel(+w.dataset.index);
  });
  $("#worksGrid").addEventListener("keydown", (e) => {
    const w = e.target.closest(".work");
    if (w && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openPanel(+w.dataset.index); }
  });
  $("#panelClose").addEventListener("click", closePanel);
  grid.addEventListener("click", (e) => {
    const m = e.target.closest(".m-item");
    if (m) openLb(+m.dataset.k);
  });

  /* ---------------- LIGHTBOX ---------------- */
  const lb = $("#lightbox"), stage = $("#lbStage");
  let li = 0;
  function renderLb() {
    const it = current.items[li];
    stage.innerHTML = "";
    if (it.type === "video") {
      const v = document.createElement("video");
      v.controls = true; v.autoplay = true; v.playsInline = true;
      v.poster = it.thumb;
      v.src = videoUrl(it.video);
      v.onerror = () => { if (!v.dataset.fb) { v.dataset.fb = 1; v.src = videoUrl(it.video, "480p"); } };
      stage.appendChild(v);
    } else if (it.type === "loop") {
      stage.innerHTML = `<video src="${esc(it.src)}" autoplay muted loop playsinline poster="${esc(it.thumb)}"></video>`;
    } else {
      stage.innerHTML = `<img src="${esc(it.src)}" alt="${esc(current.title)}">`;
    }
    $("#lbCount").textContent = `${String(li + 1).padStart(2, "0")} / ${String(current.items.length).padStart(2, "0")}`;
  }
  function openLb(k) {
    li = k; renderLb();
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
    $("#lbClose").focus({ preventScroll: true });
  }
  function closeLb() {
    lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
    stage.innerHTML = "";
  }
  const go = (d) => { li = (li + d + current.items.length) % current.items.length; renderLb(); };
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
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    } else if (panel.classList.contains("open") && e.key === "Escape") closePanel();
  });
})();
