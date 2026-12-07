(() => {
  const d = PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const initials = d.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  // Basic info
  document.title = `${d.name} — ${d.role}`;
  $("logo").innerHTML = `${esc(d.name.split(" ")[0])}<span>.</span>`;
  $("heroName").textContent = d.name;
  $("heroRole").textContent = d.role;
  $("heroTagline").textContent = d.tagline;
  $("heroLocation").textContent = d.location ? `📍 ${d.location}` : "";
  $("footerName").textContent = d.name;
  $("year").textContent = new Date().getFullYear();
  if (!d.available) $("availBadge").remove();

  const resume = $("resumeBtn");
  if (d.resume) resume.href = d.resume; else resume.remove();

  const photo = $("heroPhoto");
  if (d.photo) photo.style.backgroundImage = `url("${d.photo}")`;
  else photo.textContent = initials;

  // About
  $("aboutText").innerHTML = d.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("stats").innerHTML = d.stats
    .map((s) => `<div class="stat card"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`)
    .join("");

  // Skills
  $("skillsGrid").innerHTML = d.skills
    .map(
      (g) => `<div class="skill-card card reveal"><h4>${esc(g.group)}</h4>
      <div class="chips">${g.items.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div></div>`
    )
    .join("");

  // Experience & education
  $("timeline").innerHTML = d.experience
    .map(
      (e) => `<div class="t-item card reveal">
      <div class="t-head"><h4>${esc(e.title)}</h4><span class="t-period">${esc(e.period)}</span></div>
      <div class="t-company">${esc(e.company)}</div>
      <ul>${(e.points || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>`
    )
    .join("");
  $("education").innerHTML = d.education
    .map(
      (e) => `<div class="t-item card reveal">
      <div class="t-head"><h4>${esc(e.title)}</h4><span class="t-period">${esc(e.period)}</span></div>
      <div class="t-company">${esc(e.place)}</div></div>`
    )
    .join("");

  // Projects
  $("projectsGrid").innerHTML = d.projects
    .map((p) => {
      const img = p.image
        ? `<div class="project-img" style="background-image:url('${esc(p.image)}')"></div>`
        : `<div class="project-img">${esc(p.title[0])}</div>`;
      const link = p.link && p.link !== "#"
        ? `<a class="project-link" href="${esc(p.link)}" target="_blank" rel="noopener">View project →</a>` : "";
      return `<article class="project card reveal">${img}
        <div class="project-body">
          <span class="project-cat">${esc(p.category)}</span>
          <h4>${esc(p.title)}</h4>
          <p>${esc(p.description)}</p>
          <div class="chips">${(p.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
          ${link}
        </div></article>`;
    })
    .join("");

  // Contact
  const c = d.contact;
  $("emailBtn").href = `mailto:${c.email}`;
  const icons = {
    email: '<path d="M4 4h16v16H4z"/><path d="m4 6 8 7 8-7"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  };
  const items = [
    c.email && { href: `mailto:${c.email}`, label: c.email, icon: icons.email },
    c.phone && { href: `tel:${c.phone.replace(/[^\d+]/g, "")}`, label: c.phone, icon: icons.phone },
    c.linkedin && { href: c.linkedin, label: "LinkedIn", icon: icons.link },
    c.github && { href: c.github, label: "GitHub", icon: icons.link },
    c.behance && { href: c.behance, label: "Behance", icon: icons.link },
    c.instagram && { href: c.instagram, label: "Instagram", icon: icons.link },
  ].filter(Boolean);
  $("contactList").innerHTML = items
    .map((i) => {
      const ext = i.href.startsWith("http") ? ' target="_blank" rel="noopener"' : "";
      return `<a href="${esc(i.href)}"${ext}><svg viewBox="0 0 24 24">${i.icon}</svg>${esc(i.label)}</a>`;
    })
    .join("");

  // Theme toggle
  const root = document.documentElement;
  if (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches) root.dataset.theme = "dark";
  $("themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", root.dataset.theme);
  });

  // Mobile menu
  const nav = $("navLinks");
  $("menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
  nav.addEventListener("click", (e) => e.target.tagName === "A" && nav.classList.remove("open"));

  // Nav shadow + active link
  const header = document.querySelector(".nav");
  const links = [...nav.querySelectorAll("a")];
  const onScroll = () => {
    header.classList.toggle("scrolled", scrollY > 10);
    let current = "";
    document.querySelectorAll("section[id]").forEach((s) => {
      if (scrollY >= s.offsetTop - 120) current = s.id;
    });
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && (en.target.classList.add("visible"), io.unobserve(en.target))),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
