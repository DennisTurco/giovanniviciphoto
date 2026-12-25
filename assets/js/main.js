(function () {
  "use strict";

  var S = window.SITE;
  var page = document.body.getAttribute("data-page");

  /* ---------- Utilità ---------- */
  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function catName(id) {
    var c = S.categorie.filter(function (x) { return x.id === id; })[0];
    return c ? c.nome : "";
  }
  function thumb(f) { return "assets/img/thumb/" + f + ".webp"; }
  function full(f) { return "assets/img/full/" + f + ".webp"; }

  var ICONS = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8.5h2.5V5H14c-2.2 0-3.8 1.7-3.8 3.9V11H8v3.4h2.2V21h3.4v-6.6h2.6l.5-3.4h-3.1V9.2c0-.4.3-.7.7-.7z" fill="currentColor" stroke="none"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.2 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5 12 13l8.5-6.5"/></svg>'
  };

  var LOGO = '<img class="logo-mark" src="assets/img/favicon-192.png" alt="" width="54" height="54">';

  function socialLinks(cls) {
    return ["instagram", "facebook", "youtube"].map(function (k) {
      var label = k.charAt(0).toUpperCase() + k.slice(1);
      return '<a class="' + cls + '" href="' + esc(S.social[k]) + '" target="_blank" rel="noopener" aria-label="' + label + '">' + ICONS[k] + "</a>";
    }).join("");
  }

  /* ---------- Header ---------- */
  var NAV = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "gallery", label: "Gallery", href: "gallery.html" },
    { id: "about", label: "About", href: "chi-sono.html" },
    { id: "collabora", label: "Collaborazione", href: "collabora.html" }
  ];

  var header = el("header", { class: "site-header" + (page === "home" ? " is-transparent" : "") });
  header.innerHTML =
    '<div class="container header-inner">' +
    '<a class="brand" href="index.html" aria-label="' + esc(S.nome) + ' - Home">' + LOGO +
    '<span class="brand-text"><span class="brand-name">' + esc(S.nome) + '</span><span class="brand-sub">' + esc(S.sottotitolo) + "</span></span></a>" +
    '<nav class="main-nav" id="main-nav" aria-label="Menu principale"><ul>' +
    NAV.map(function (n) {
      return '<li><a href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : "") + ">" + n.label + "</a></li>";
    }).join("") +
    '</ul><div class="nav-social">' + socialLinks("icon-link") + "</div></nav>" +
    '<button class="nav-toggle" aria-label="Apri il menu" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span></span></button>' +
    "</div>";
  document.body.insertBefore(header, document.body.firstChild);

  var toggle = header.querySelector(".nav-toggle");
  toggle.addEventListener("click", function () {
    var open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Chiudi il menu" : "Apri il menu");
  });

  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Footer ---------- */
  var footer = el("footer", { class: "site-footer" });
  footer.innerHTML =
    '<div class="container footer-inner">' +
    '<div class="footer-brand"><a class="brand" href="index.html">' + LOGO +
    '<span class="brand-text"><span class="brand-name">' + esc(S.nome) + '</span><span class="brand-sub">' + esc(S.sottotitolo) + "</span></span></a></div>" +
    '<div class="footer-contact"><a class="footer-mail" href="mailto:' + esc(S.email) + '">' + ICONS.mail + "<span>" + esc(S.email) + "</span></a>" +
    '<a class="btn btn-primary btn-sm" href="collabora.html">Collabora con me</a></div>' +
    '<div class="footer-social">' + socialLinks("icon-link") + "</div>" +
    "</div>" +
    '<div class="container footer-bottom"><span>&copy; ' + new Date().getFullYear() + " " + esc(S.nome) + ' &middot; Tutte le foto sono protette da copyright</span>' +
    '<span>Sito realizzato da <a href="#">Shard</a></span></div>';
  document.body.appendChild(footer);

  /* ---------- Lightbox ---------- */
  var lb, lbImg, lbCap, lbStrip, lbList = [], lbIndex = 0, zoomed = false;

  function buildLightbox() {
    lb = el("div", { class: "lightbox", role: "dialog", "aria-modal": "true", "aria-label": "Visualizzatore foto", hidden: "" });
    lb.innerHTML =
      '<button class="lb-btn lb-close" aria-label="Chiudi">&times;</button>' +
      '<button class="lb-btn lb-prev" aria-label="Foto precedente">&#8249;</button>' +
      '<button class="lb-btn lb-next" aria-label="Foto successiva">&#8250;</button>' +
      '<figure class="lb-stage"><img alt=""><figcaption></figcaption></figure>' +
      '<div class="lb-strip" role="group" aria-label="Tutte le foto"></div>' +
      '<div class="lb-shutter" aria-hidden="true"></div>' +
      '<p class="lb-hint">Clic sulla foto per ingrandire &middot; frecce per scorrere &middot; Esc per chiudere</p>';
    document.body.appendChild(lb);
    lbImg = lb.querySelector("img");
    lbCap = lb.querySelector("figcaption");
    lbStrip = lb.querySelector(".lb-strip");
    lbStrip.addEventListener("click", function (e) {
      var f = e.target.closest(".lb-frame");
      if (f) show(+f.getAttribute("data-i"));
    });

    lb.querySelector(".lb-close").addEventListener("click", closeLb);
    lb.querySelector(".lb-prev").addEventListener("click", function () { step(-1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb-stage")) closeLb(); });

    lbImg.addEventListener("click", function (e) {
      zoomed = !zoomed;
      lb.classList.toggle("is-zoomed", zoomed);
      if (zoomed) pan(e); else lbImg.style.transformOrigin = "50% 50%";
    });
    lbImg.addEventListener("mousemove", function (e) { if (zoomed) pan(e); });

    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLb();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
    });

    var x0 = null;
    lb.addEventListener("touchstart", function (e) { x0 = e.target.closest(".lb-strip") ? null : e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (x0 === null || zoomed) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      x0 = null;
    });
  }
  function pan(e) {
    var r = lbImg.getBoundingClientRect();
    var x = ((e.clientX - r.left) / r.width) * 100;
    var y = ((e.clientY - r.top) / r.height) * 100;
    lbImg.style.transformOrigin = x + "% " + y + "%";
  }
  function show(i) {
    lbIndex = (i + lbList.length) % lbList.length;
    var f = lbList[lbIndex];
    zoomed = false;
    lb.classList.remove("is-zoomed");
    lbImg.style.transformOrigin = "50% 50%";
    lb.classList.add("is-loading");
    lbImg.onload = function () { lb.classList.remove("is-loading"); };
    lbImg.src = full(f.file);
    lbImg.alt = f.titolo;
    lbCap.innerHTML = "<strong>" + esc(f.titolo) + "</strong><span>" + esc(catName(f.categoria)) + " &middot; " + (lbIndex + 1) + " / " + lbList.length + " &middot; &copy; " + esc(S.nome) + "</span>";

    // Striscia di pellicola: evidenzia il fotogramma aperto e lo porta al centro
    var frames = lbStrip.querySelectorAll(".lb-frame");
    frames.forEach(function (b, n) {
      var on = n === lbIndex;
      b.classList.toggle("is-current", on);
      if (on) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
    var cur = frames[lbIndex];
    if (cur) lbStrip.scrollTo({ left: cur.offsetLeft - lbStrip.clientWidth / 2 + cur.offsetWidth / 2, behavior: "smooth" });
  }
  function renderStrip() {
    lbStrip.innerHTML = lbList.map(function (f, n) {
      return '<button class="lb-frame" data-i="' + n + '" aria-label="Foto ' + (n + 1) + ": " + esc(f.titolo) + '">' +
        '<img src="' + thumb(f.file) + '" alt="" loading="lazy" decoding="async"></button>';
    }).join("");
  }
  // Otturatore: le due tendine si aprono quando la foto compare
  function shutter() {
    lb.classList.remove("is-shooting");
    void lb.offsetWidth; // riavvia l'animazione
    lb.classList.add("is-shooting");
  }
  var lastFocus;
  function openLb(list, i) {
    if (!lb) buildLightbox();
    lastFocus = document.activeElement;
    lbList = list;
    renderStrip();
    lb.hidden = false;
    document.body.classList.add("no-scroll");
    shutter();
    show(i);
    lb.querySelector(".lb-close").focus();
  }
  function closeLb() {
    lb.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }
  function step(d) { show(lbIndex + d); }

  /* ---------- Griglia foto ---------- */
  function renderGrid(container, list) {
    container.innerHTML = list.map(function (f, i) {
      return '<figure class="tile reveal" style="--d:' + (i % 6) * 60 + 'ms">' +
        '<button class="tile-btn" data-i="' + i + '" aria-label="Apri ' + esc(f.titolo) + '">' +
        '<span class="tile-num" aria-hidden="true">' + (i < 9 ? "0" : "") + (i + 1) + "</span>" +
        '<img src="' + thumb(f.file) + '" alt="' + esc(f.titolo) + '" loading="lazy" decoding="async">' +
        '<figcaption><span class="tile-cat">' + esc(catName(f.categoria)) + '</span><span class="tile-title">' + esc(f.titolo) + "</span></figcaption>" +
        "</button></figure>";
    }).join("");
    container.querySelectorAll(".tile-btn").forEach(function (b) {
      b.addEventListener("click", function () { openLb(list, +b.getAttribute("data-i")); });
    });
    observeReveal(container);
  }

  /* ---------- Animazioni all'ingresso ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function observeReveal(root) {
    (root || document).querySelectorAll(".reveal:not(.is-visible)").forEach(function (n) {
      if (io) io.observe(n); else n.classList.add("is-visible");
    });
  }

  /* ---------- Pagine ---------- */
  if (page === "home") {
    var featured = S.foto.filter(function (f) { return f.inEvidenza; }).slice(0, 20);
    renderGrid(document.getElementById("home-grid"), featured);
    document.getElementById("home-bio").textContent = S.chiSonoBreve;
  }

  if (page === "gallery") {
    var filters = document.getElementById("filters");
    var grid = document.getElementById("gallery-grid");
    var cats = [{ id: "tutte", nome: "Tutte" }].concat(S.categorie);

    filters.innerHTML = cats.map(function (c) {
      var n = c.id === "tutte" ? S.foto.length : S.foto.filter(function (f) { return f.categoria === c.id; }).length;
      return '<button class="chip" role="tab" data-cat="' + c.id + '">' + esc(c.nome) + "<sup>" + n + "</sup></button>";
    }).join("") + '<span class="filter-index" aria-hidden="true"></span>';

    // Indice della scala: si sposta sotto la categoria scelta
    var index = filters.querySelector(".filter-index");
    function moveIndex() {
      var active = filters.querySelector(".chip.is-active");
      if (!active) return;
      var label = active.firstChild; // il testo, senza il numero
      var r = document.createRange();
      r.selectNodeContents(label);
      var box = r.getBoundingClientRect(), fb = filters.getBoundingClientRect();
      index.style.transform = "translateX(" + (box.left + box.width / 2 - fb.left + filters.scrollLeft) + "px)";
    }
    window.addEventListener("resize", moveIndex);
    if (document.fonts) document.fonts.ready.then(moveIndex);

    function apply(cat) {
      if (!cats.some(function (c) { return c.id === cat; })) cat = "tutte";
      filters.querySelectorAll(".chip").forEach(function (b) {
        var on = b.getAttribute("data-cat") === cat;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on);
        if (on && b.scrollIntoView && filters.scrollWidth > filters.clientWidth) b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      });
      moveIndex();
      var list = cat === "tutte" ? S.foto : S.foto.filter(function (f) { return f.categoria === cat; });
      grid.classList.add("is-changing");
      setTimeout(function () {
        renderGrid(grid, list);
        grid.classList.remove("is-changing");
      }, 180);
    }
    filters.addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      var cat = b.getAttribute("data-cat");
      history.replaceState(null, "", cat === "tutte" ? location.pathname : "#" + cat);
      apply(cat);
    });
    apply(location.hash.slice(1) || "tutte");
  }

  if (page === "about") {
    document.getElementById("about-text").innerHTML = S.chiSono.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    document.getElementById("gear").innerHTML = S.attrezzatura.map(function (g, i) {
      return '<div class="gear-card reveal" style="--d:' + i * 80 + 'ms"><h3>' + esc(g.gruppo) + "</h3><ul>" +
        g.voci.map(function (v) {
          if (typeof v === "string") v = { nome: v };
          var img = v.img
            ? '<span class="gear-thumb"><img src="assets/img/attrezzatura/' + esc(v.img) + '" alt="" loading="lazy" decoding="async"></span>'
            : "";
          return "<li>" + img + '<span class="gear-text"><span class="gear-name">' + esc(v.nome) + "</span>" +
            (v.tipo ? '<span class="gear-type">' + esc(v.tipo) + "</span>" : "") + "</span></li>";
        }).join("") + "</ul></div>";
    }).join("");
  }

  if (page === "collabora") {
    var form = document.getElementById("contact-form");
    var chips = form.querySelectorAll(".choice");
    var tipo = form.querySelector("[name=tipo]");
    var msg = form.querySelector("[name=messaggio]");
    var counter = document.getElementById("msg-count");
    var MAX = +msg.getAttribute("maxlength");

    var PROMPTS = {
      "Servizio fotografico": "Ciao Giovanni, vorrei organizzare un servizio fotografico per…",
      "Evento / air show": "Ciao Giovanni, stiamo organizzando un evento aeronautico e…",
      "Licenza immagini": "Ciao Giovanni, mi interessa utilizzare una tua foto per…",
      "Altro": "Ciao Giovanni, ti scrivo perché…"
    };

    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        chips.forEach(function (x) { x.classList.toggle("is-active", x === c); x.setAttribute("aria-pressed", x === c); });
        tipo.value = c.getAttribute("data-value");
        msg.setAttribute("placeholder", PROMPTS[tipo.value] || "");
      });
    });

    function count() { counter.textContent = msg.value.length + " / " + MAX; }
    msg.addEventListener("input", count);
    count();

    function validate(field) {
      var wrap = field.closest(".field");
      var ok = field.checkValidity() && field.value.trim() !== "";
      wrap.classList.toggle("has-error", !ok);
      return ok;
    }
    form.querySelectorAll("input[required], textarea[required]").forEach(function (f) {
      f.addEventListener("blur", function () { if (f.value) validate(f); });
      f.addEventListener("input", function () { if (f.closest(".field").classList.contains("has-error")) validate(f); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fields = form.querySelectorAll("input[required], textarea[required]");
      var allOk = true, first = null;
      fields.forEach(function (f) { if (!validate(f)) { allOk = false; first = first || f; } });
      if (!allOk) { first.focus(); return; }

      var btn = form.querySelector("button[type=submit]");
      btn.disabled = true;
      btn.classList.add("is-sending");
      // Demo: nessun invio reale. Nella versione finale qui si chiama il CRM.
      setTimeout(function () {
        var nome = form.querySelector("[name=nome]").value.trim().split(" ")[0];
        document.getElementById("form-success-name").textContent = nome;
        form.closest(".form-card").classList.add("is-sent");
        form.reset();
        count();
      }, 1100);
    });

    document.getElementById("form-again").addEventListener("click", function () {
      var card = form.closest(".form-card");
      card.classList.remove("is-sent");
      var btn = form.querySelector("button[type=submit]");
      btn.disabled = false;
      btn.classList.remove("is-sending");
      chips.forEach(function (x) { x.classList.remove("is-active"); x.setAttribute("aria-pressed", "false"); });
      tipo.value = "";
    });

    document.getElementById("direct-mail").href = "mailto:" + S.email;
    document.getElementById("direct-mail").textContent = S.email;
  }

  observeReveal();
})();
