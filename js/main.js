(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = window.PROJECTS, D = window.DISCIPLINES;

  /* ---------- Pastilles de texte circulaire ---------- */
  const ICONS = {
    waves: '<path d="M80 93q5-5 10 0t10 0t10 0t10 0M80 101q5-5 10 0t10 0t10 0t10 0M80 109q5-5 10 0t10 0t10 0t10 0"/>',
    heart: '<path d="M100 114c-14-9-20-16-20-23a10 10 0 0 1 20-3a10 10 0 0 1 20 3c0 7-6 14-20 23z"/>',
    sun:   '<circle cx="100" cy="100" r="11"/><path d="M100 76v8M100 116v8M76 100h8M116 100h8M83 83l6 6M111 111l6 6M83 117l6-6M111 89l6-6"/>',
  };
  $$(".tile--ring").forEach((el, i) => {
    const id = `ring-path-${i}`;
    const text = (el.dataset.text || "").repeat(3);
    el.innerHTML = `
      <svg class="ring" viewBox="0 0 200 200" aria-hidden="true">
        <defs><path id="${id}" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0"/></defs>
        <text class="ring__text"><textPath href="#${id}" textLength="485" lengthAdjust="spacing">${el.dataset.text}</textPath></text>
        <g class="ring__icon">${ICONS[el.dataset.icon] || ""}</g>
      </svg>`;
  });

  /* ---------- Entrée de la grille ---------- */
  $$(".bento > *").forEach((el, i) => el.style.setProperty("--i", i));
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("is-loaded")));

  /* ---------- Bandes disciplines ---------- */
  const BAND_COLORS = {
    branding:     { bg: "#E2D2BE", fg: "#111111" },
    packaging:    { bg: "#CF8CFF", fg: "#111111" },
    print:        { bg: "#6E1A21", fg: "#F2EEE6" },
    web:          { bg: "#0F4630", fg: "#F2EEE6" },
    illustration: { bg: "#111111", fg: "#F2EEE6" },
  };
  const bands = $("[data-bands]");
  Object.entries(D).forEach(([key, d], i) => {
    const list = P.filter(p => p.disciplines.includes(key));
    const c = BAND_COLORS[key];
    const b = document.createElement("button");
    b.className = "band" + (i === 0 ? " is-open" : "");
    b.style.setProperty("--bg", c.bg);
    b.style.setProperty("--fg", c.fg);
    b.setAttribute("aria-expanded", i === 0);
    b.innerHTML = `
      <span class="band__rail">
        <span class="band__badge">${d.letter}</span>
        <span class="band__label">${d.short || d.label}</span>
        <span class="band__arrow">→</span>
      </span>
      <span class="band__panel">
        <span class="band__count">${String(list.length).padStart(2, "0")} projets</span>
        <span class="band__thumbs">${list.slice(0, 5).map(p => `<img src="${p.cover}" alt="" loading="lazy">`).join("")}</span>
        <span class="band__names">${list.map(p => p.title).join(" · ")}<br><u>Voir les projets ${d.label.toLowerCase()} ↓</u></span>
      </span>`;
    const open = () => {
      $$(".band", bands).forEach(x => { x.classList.toggle("is-open", x === b); x.setAttribute("aria-expanded", x === b); });
    };
    b.addEventListener("mouseenter", () => { if (matchMedia("(hover:hover)").matches) open(); });
    b.addEventListener("click", () => {
      if (!b.classList.contains("is-open")) return open();
      setFilter(key);
      $("#projets").scrollIntoView({ behavior: "smooth" });
    });
    bands.appendChild(b);
  });

  /* ---------- Index des projets + filtres ---------- */
  const list = $("[data-index]");
  list.innerHTML = P.map((p, i) => `
    <li class="row" data-disc="${p.disciplines.join(" ")}">
      <a href="projet.html?p=${p.slug}" data-cover="${p.cover}">
        <span class="row__num">${String(i + 1).padStart(2, "0")}</span>
        <img class="row__thumb" src="${p.cover}" alt="" loading="lazy">
        <span class="row__title">${p.title}</span>
        <span class="row__disc">${p.disciplines.map(k => D[k].label).join(", ")}</span>
        <span class="row__ctx">${p.context || ""}</span>
        <span class="row__year">${p.year}</span>
        <span class="row__arrow">→</span>
      </a>
    </li>`).join("");

  const filters = $("[data-filters]");
  filters.innerHTML = [["all", "Tous"], ...Object.entries(D).map(([k, d]) => [k, d.label])]
    .map(([k, l]) => `<button data-filter="${k}" aria-pressed="${k === "all"}">${l}</button>`).join("");
  const count = $("[data-count]");
  function setFilter(key) {
    $$("button", filters).forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === key));
    let n = 0;
    $$(".row", list).forEach(r => {
      const show = key === "all" || r.dataset.disc.split(" ").includes(key);
      r.classList.toggle("is-hidden", !show);
      if (show) n++;
    });
    count.textContent = `(${n})`;
  }
  filters.addEventListener("click", e => { const b = e.target.closest("button"); if (b) setFilter(b.dataset.filter); });
  setFilter("all");


  /* ---------- Aperçu circulaire qui suit le curseur ---------- */
  const prev = $(".cursor-preview"), prevImg = $("img", prev);
  let x = 0, y = 0, cx = 0, cy = 0, raf;
  const loop = () => { cx += (x - cx) * .18; cy += (y - cy) * .18; prev.style.left = cx + "px"; prev.style.top = cy + "px"; raf = requestAnimationFrame(loop); };
  list.addEventListener("mousemove", e => { x = e.clientX; y = e.clientY; });
  list.addEventListener("mouseover", e => {
    const a = e.target.closest("a[data-cover]"); if (!a) return;
    if (prevImg.getAttribute("src") !== a.dataset.cover) prevImg.src = a.dataset.cover;
    if (!prev.classList.contains("is-on")) { cx = x = e.clientX; cy = y = e.clientY; prev.classList.add("is-on"); cancelAnimationFrame(raf); loop(); }
  });
  list.addEventListener("mouseleave", () => { prev.classList.remove("is-on"); cancelAnimationFrame(raf); });

  /* ---------- Apparitions au scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: .15 });
  $$(".reveal").forEach(el => io.observe(el));

  $("[data-year]").textContent = new Date().getFullYear();

})();
