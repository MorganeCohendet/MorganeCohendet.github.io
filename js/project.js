(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const P = window.PROJECTS, D = window.DISCIPLINES;

  const slug = new URLSearchParams(location.search).get("p");
  const i = P.findIndex(p => p.slug === slug);
  if (i < 0) { location.replace("index.html#projets"); return; }
  const p = P[i], next = P[(i + 1) % P.length];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  document.title = `${p.title} — Morgane Cohendet`;
  $('meta[name="description"]').setAttribute("content", p.summary);

  /* ---------- En-tête ---------- */
  $("[data-p-count]").textContent = `(${String(i + 1).padStart(2, "0")}/${String(P.length).padStart(2, "0")})`;
  const t = $("[data-p-title]");
  t.textContent = p.title;
  // réduit la taille des titres longs pour qu'un mot ne soit jamais coupé
  const longest = Math.max(...p.title.split(" ").map(w => w.length));
  t.style.setProperty("--fit", Math.min(1, 8.5 / longest));
  const meta = [
    ["Disciplines", p.disciplines.map(k => D[k].label).join(", ")],
    p.context && ["Contexte", p.context],
    p.year && p.year !== "—" && ["Année", p.year],
  ].filter(Boolean);
  $("[data-p-meta]").innerHTML = meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");

  const cover = $("[data-p-cover]");
  cover.src = p.cover; cover.alt = `${p.title}, visuel principal`;

  /* ---------- Intro ---------- */
  $("[data-p-summary]").textContent = p.summary;
  $("[data-p-brief]").textContent = p.brief;
  $("[data-p-answer]").textContent = p.answer;
  $("[data-p-deliverables]").innerHTML = (p.deliverables || []).map(d => `<li>${esc(d)}</li>`).join("");
  if (p.colors && p.colors.length) {
    $("[data-p-colors]").innerHTML = p.colors.map(c => `<li style="--c:${c}" title="${c}"></li>`).join("");
  } else {
    $("[data-p-colors]").remove(); $("[data-p-colors-label]").remove();
  }

  /* ---------- Galerie : alterne pleine largeur / paires ---------- */
  const gal = $("[data-p-gallery]");
  const imgs = (p.gallery || []).filter(src => src !== p.cover || p.gallery.length < 3);
  const fig = src => `<figure class="g-item reveal-clip"><img src="${src}" alt="${esc(p.title)}" loading="lazy"></figure>`;
  let html = "", k = 0, full = true;
  while (k < imgs.length) {
    if (full || k === imgs.length - 1) { html += `<div class="g-row g-row--full">${fig(imgs[k])}</div>`; k += 1; }
    else { html += `<div class="g-row g-row--pair">${fig(imgs[k])}${fig(imgs[k + 1])}</div>`; k += 2; }
    full = !full;
  }
  gal.innerHTML = html;

  /* ---------- Projet suivant ---------- */
  const nx = $("[data-p-next]");
  nx.href = `projet.html?p=${next.slug}`;
  $("[data-p-next-title]").textContent = next.title;
  const nImg = $("[data-p-next-img]"); nImg.src = next.cover; nImg.alt = next.title;

  /* ---------- Apparitions ---------- */
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("is-loaded")));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    // les éléments masqués par clip-path ne sont pas détectés : on observe leur ligne
    const els = e.target.matches(".g-row") ? e.target.querySelectorAll(".reveal-clip") : [e.target];
    els.forEach(el => el.classList.add("is-in"));
    io.unobserve(e.target);
  }), { threshold: .12 });
  document.querySelectorAll(".reveal, .g-row").forEach(el => io.observe(el));

  $("[data-year]").textContent = new Date().getFullYear();
})();
