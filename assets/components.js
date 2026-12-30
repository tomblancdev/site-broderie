/* =========================================================
   COMPORTEMENTS DES COMPOSANTS « FIL » (à charger après site.js)
   Chaque composant s'active par un attribut data-… dans le HTML.
   ========================================================= */
(function () {
  "use strict";
  var S = window.SITE || {};
  var NS = "http://www.w3.org/2000/svg";
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(pointer: fine)").matches;
  var uid = 0;
  function svgEl(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function make(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  /* ---------- Icônes (sprite) : <svg class="ico"><use href="#i-tel"/></svg> ---------- */
  var ICONS = {
    tel: '<path d="M5 4h3.5l2 5-2.3 1.4a11 11 0 0 0 5.4 5.4L15 13.5l5 2V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    wa: '<path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z"/><circle cx="8.4" cy="12" r=".9" fill="currentColor"/><circle cx="12" cy="12" r=".9" fill="currentColor"/><circle cx="15.6" cy="12" r=".9" fill="currentColor"/>',
    insta: '<rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r=".9" fill="currentColor"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    share: '<path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5"/><path d="M8 11H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-2"/>',
    contact: '<circle cx="10" cy="8" r="4"/><path d="M3 20c.8-3.6 3.6-5.5 7-5.5s5 1 6 2.5M19 14v6m-3-3h6"/>',
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    needle: '<path d="M19.5 4.5 6 18l-1.5 1.5"/><ellipse cx="18" cy="6" rx="1" ry="2.6" transform="rotate(45 18 6)"/><path d="M4 13c-2 3 0 6 3 5s4-4 7-3"/>'
  };
  var sprite = svgEl("svg", { width: 0, height: 0, "aria-hidden": "true", style: "position:absolute" });
  Object.keys(ICONS).forEach(function (k) {
    var s = svgEl("symbol", { id: "i-" + k, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round" }, sprite);
    s.innerHTML = ICONS[k];
  });
  document.body.insertBefore(sprite, document.body.firstChild);

  /* ---------- C13 Message « copié » ---------- */
  var toastEl;
  function toast(msg) {
    if (!toastEl) { toastEl = make("div", "toast"); toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(function () { toastEl.classList.remove("show"); }, 2300);
  }
  function copy(text, msg) {
    function legacy() {
      var t = make("textarea"); t.value = text; t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); toast(msg); } catch (e) { toast(text); }
      t.remove();
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { toast(msg); }, legacy);
    else legacy();
  }
  window.Broderie = { toast: toast, copy: copy };

  /* ---------- C09 Apparition au défilement (+ déclencheur pour les autres) ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      e.target.dispatchEvent(new CustomEvent("inview"));
      io.unobserve(e.target);
    });
  }, { threshold: 0.18 }) : null;
  function onView(node, fn) {
    if (io && !reduced) { if (fn) node.addEventListener("inview", fn, { once: true }); io.observe(node); }
    else { node.classList.add("is-in"); if (fn) fn(); }
  }
  $$("[data-reveal]").forEach(function (n) { onView(n); });

  /* Révèle progressivement un tracé pointillé, sans déplacer les points (masque SVG) */
  function maskReveal(path) {
    var svg = path.ownerSVGElement;
    var defs = svg.querySelector("defs") || svgEl("defs", {}, svg);
    var L = path.getTotalLength(), id = "stm" + (++uid);
    var m = svgEl("mask", { id: id, maskUnits: "userSpaceOnUse", x: -5000, y: -5000, width: 100000, height: 100000 }, defs);
    var sw = parseFloat(getComputedStyle(path).strokeWidth) || 2;
    var mp = svgEl("path", { d: path.getAttribute("d"), fill: "none", stroke: "#fff", "stroke-width": sw * 3, "stroke-linecap": "round" }, m);
    if (path.getAttribute("transform")) mp.setAttribute("transform", path.getAttribute("transform"));
    mp.style.strokeDasharray = L + " " + (L + 10);
    mp.style.strokeDashoffset = L;
    path.setAttribute("mask", "url(#" + id + ")");
    return { el: mp, length: L, set: function (p) { mp.style.strokeDashoffset = L * (1 - Math.max(0, Math.min(1, p))); } };
  }

  /* ---------- C05 Soulignement brodé : <svg data-stitch-draw> avec des <path class="thread"> ---------- */
  $$("[data-stitch-draw]").forEach(function (svg) {
    var parts = $$("path.thread", svg).map(maskReveal);
    var dur = parseFloat(svg.getAttribute("data-stitch-draw")) || 1.6;
    function play() {
      parts.forEach(function (r, i) {
        r.el.style.transition = "none"; r.set(0);
        r.el.getBoundingClientRect();
        r.el.style.transition = "stroke-dashoffset " + dur + "s cubic-bezier(.6,.1,.3,1) " + (i * 0.25) + "s";
        requestAnimationFrame(function () { requestAnimationFrame(function () { r.set(1); }); });
      });
    }
    svg.replay = play;
    if (reduced) { parts.forEach(function (r) { r.set(1); }); return; }
    onView(svg, play);
  });

  /* ---------- C04 Fil au défilement : <div data-thread-page> (option data-thread-self = défilement interne) ---------- */
  $$("[data-thread-page]").forEach(function (host) {
    var self = host.hasAttribute("data-thread-self");
    var svg = svgEl("svg", { class: "page-thread", "aria-hidden": "true" });
    host.insertBefore(svg, host.firstChild);
    var path, reveal, needle, L = 0, ticking = false, lastW = 0, lastH = 0;
    function build() {
      var w = host.clientWidth, h = self ? host.scrollHeight : host.offsetHeight;
      if (w === lastW && Math.abs(h - lastH) < 40) return;
      lastW = w; lastH = h;
      svg.innerHTML = ""; svg.setAttribute("viewBox", "0 0 " + w + " " + h); svg.style.height = h + "px";
      var step = Math.max(self ? 220 : 520, (self ? host.clientHeight : innerHeight) * 0.75);
      var xs = [w * 0.035, w * 0.965, w * 0.12, w * 0.9], px = w * 0.78, py = -30, i = 0;
      var d = "M " + px + " " + py;
      while (py < h) {
        var ny = py + step, nx = xs[i++ % xs.length];
        d += " C " + px + " " + (py + step * 0.55) + ", " + nx + " " + (ny - step * 0.55) + ", " + nx + " " + ny;
        px = nx; py = ny;
      }
      path = svgEl("path", { d: d, class: "thread" }, svg);
      L = path.getTotalLength();
      reveal = maskReveal(path);
      needle = svgEl("g", { class: "needle" }, svg);
      svgEl("path", { d: "M0,-15 L1.7,7 L0,12 L-1.7,7 Z" }, needle);
      svgEl("ellipse", { cx: 0, cy: -10, rx: .6, ry: 2.4, fill: "var(--bg)" }, needle);
      if (reduced) { reveal.set(1); needle.style.display = "none"; return; }
      update();
    }
    function update() {
      ticking = false;
      if (!path) return;
      var top = self ? host.scrollTop : (scrollY - (host.getBoundingClientRect().top + scrollY));
      var view = self ? host.clientHeight : innerHeight;
      var p = Math.max(0, Math.min(1, (top + view * 0.72) / lastH));
      reveal.set(p);
      var a = path.getPointAtLength(L * p), b = path.getPointAtLength(Math.min(L, L * p + 2));
      var ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI - 90;
      needle.setAttribute("transform", "translate(" + a.x + " " + a.y + ") rotate(" + ang + ")");
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    (self ? host : window).addEventListener("scroll", req, { passive: true });
    var t; function rebuild() { clearTimeout(t); t = setTimeout(build, 150); }
    if ("ResizeObserver" in window) new ResizeObserver(rebuild).observe(host); else addEventListener("resize", rebuild);
    if (document.fonts) document.fonts.ready.then(rebuild);
    build();
  });

  /* ---------- C06 Monogramme au point de croix : <div class="xstitch" data-xstitch="M"> ---------- */
  function xstitch(box) {
    var ch = (box.getAttribute("data-xstitch") || S.monogramme || "M").slice(0, 2);
    var g = parseInt(box.getAttribute("data-grid"), 10) || 22;
    var c = document.createElement("canvas"); c.width = c.height = g;
    var x = c.getContext("2d");
    x.fillStyle = "#000"; x.textAlign = "center"; x.textBaseline = "middle";
    x.font = "600 " + Math.round(g * (ch.length > 1 ? 0.62 : 0.88)) + "px Fraunces, Georgia, serif";
    x.fillText(ch, g / 2, g / 2 + g * 0.05);
    var data = x.getImageData(0, 0, g, g).data;
    var svg = svgEl("svg", { viewBox: "0 0 " + g + " " + g, class: "xstitch-svg", role: "img", "aria-label": ch });
    var n = 0;
    for (var yy = 0; yy < g; yy++) for (var xx = 0; xx < g; xx++) {
      if (data[(yy * g + xx) * 4 + 3] < 120) continue;
      var gr = svgEl("g", { class: "xs" }, svg);
      gr.style.animationDelay = (n++ * 0.01 + Math.random() * 0.12).toFixed(3) + "s";
      svgEl("path", { d: "M" + (xx + .2) + " " + (yy + .2) + "L" + (xx + .8) + " " + (yy + .8) + "M" + (xx + .8) + " " + (yy + .2) + "L" + (xx + .2) + " " + (yy + .8) }, gr);
    }
    box.innerHTML = ""; box.appendChild(svg);
  }
  var fontReady = document.fonts ? document.fonts.load("600 40px Fraunces").catch(function () {}) : Promise.resolve();
  $$("[data-xstitch]").forEach(function (box) {
    if (S.logo && box.hasAttribute("data-logo")) return;
    fontReady.then(function () {
      xstitch(box);
      box.replay = function () { box.classList.remove("is-in"); xstitch(box); box.getBoundingClientRect(); box.classList.add("is-in"); };
      onView(box);
    });
  });

  /* ---------- C07 Badge au texte tournant : <div class="ring" data-ring="texte"> ---------- */
  $$("[data-ring]").forEach(function (box) {
    var txt = box.getAttribute("data-ring") || S.texteCercle || "";
    var svg = svgEl("svg", { viewBox: "0 0 200 200", class: "ring-svg", "aria-hidden": "true" });
    var id = "ring" + (++uid);
    svgEl("path", { id: id, d: "M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0", fill: "none" }, svg);
    var tp = svgEl("textPath", { href: "#" + id, textLength: String(Math.floor(2 * Math.PI * 80) - 6), lengthAdjust: "spacing" }, svgEl("text", {}, svg));
    tp.textContent = txt;
    box.insertBefore(svg, box.firstChild);
  });

  /* ---------- C08 Ruban défilant : <div class="marquee" data-marquee="prestations"> ---------- */
  $$("[data-marquee]").forEach(function (m) {
    var items = S[m.getAttribute("data-marquee")] || [];
    if (!items.length) { m.hidden = true; return; }
    var list = items.slice(); while (list.length < 8) list = list.concat(items);
    var track = make("div", "marquee-track"), group = make("div", "marquee-group");
    list.forEach(function (t) { group.appendChild(make("span", "", t)); });
    var clone = group.cloneNode(true); clone.setAttribute("aria-hidden", "true");
    track.appendChild(group); track.appendChild(clone);
    m.innerHTML = ""; m.appendChild(track);
  });

  /* ---------- C16 Galerie glissable à la souris ---------- */
  $$("[data-drag-scroll]").forEach(function (s) {
    if (!fine) return;
    var down = false, x0 = 0, l0 = 0, moved = false;
    s.addEventListener("pointerdown", function (e) { down = true; moved = false; x0 = e.clientX; l0 = s.scrollLeft; });
    addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - x0;
      if (!moved && Math.abs(dx) > 4) { moved = true; s.classList.add("dragging"); }
      if (moved) s.scrollLeft = l0 - dx;
    });
    addEventListener("pointerup", function () { if (!down) return; down = false; s.classList.remove("dragging"); });
    s.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  });

  /* ---------- C17 Liste à survol : <ul class="reveal-list" data-hover-reveal> ---------- */
  $$("[data-hover-reveal]").forEach(function (list) {
    if (!fine) return;
    var fl = make("div", "reveal-float"); fl.setAttribute("aria-hidden", "true"); document.body.appendChild(fl);
    var gal = S.galerie || [];
    $$("li", list).forEach(function (li, i) {
      li.addEventListener("mouseenter", function () {
        var g = gal.length ? gal[i % gal.length] : {};
        fl.innerHTML = "";
        if (g.src) { var img = new Image(); img.src = g.src; img.alt = ""; fl.appendChild(img); }
        else fl.appendChild(make("div", "g-ph ph-" + (i % 4)));
        fl.classList.add("show");
      });
      li.addEventListener("mouseleave", function () { fl.classList.remove("show"); });
    });
    list.addEventListener("mousemove", function (e) {
      fl.style.transform = "translate(" + (e.clientX + 28) + "px," + (e.clientY - 110) + "px) rotate(-4deg)";
    });
  });

  /* C16 Flèches : <button data-scroll="#galerie" data-dir="1"> */
  $$("[data-scroll]").forEach(function (b) {
    var target = document.querySelector(b.getAttribute("data-scroll"));
    if (!target) return;
    b.addEventListener("click", function () {
      var item = target.querySelector(".g-item");
      var step = item ? item.getBoundingClientRect().width + 20 : target.clientWidth * 0.8;
      target.scrollBy({ left: step * (parseFloat(b.getAttribute("data-dir")) || 1), behavior: reduced ? "auto" : "smooth" });
    });
  });

  /* C15 Barre mobile qui apparaît après le premier écran : <nav class="dock" data-dock-after="#accueil"> */
  $$("[data-dock-after]").forEach(function (dock) {
    var ref = document.querySelector(dock.getAttribute("data-dock-after"));
    if (!ref || !("IntersectionObserver" in window)) { dock.classList.add("show"); return; }
    new IntersectionObserver(function (es) { dock.classList.toggle("show", !es[0].isIntersecting); }, { threshold: 0.15 }).observe(ref);
  });

  /* ---------- C13 Copier : <button data-copy="email|telephone|url"> ---------- */
  $$("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      var k = b.getAttribute("data-copy");
      var v = k === "url" ? location.href.split("#")[0] : String(S[k] || "");
      copy(v, k === "email" ? "Adresse e-mail copiée ✓" : k === "telephone" ? "Numéro copié ✓" : "Lien copié ✓");
    });
  });

  /* ---------- C22 Partager : <button data-share> ---------- */
  $$("[data-share]").forEach(function (b) {
    b.addEventListener("click", function () {
      var url = location.href.split("#")[0];
      if (navigator.share) navigator.share({ title: S.nom, text: (S.nom || "") + " — " + (S.metier || ""), url: url }).catch(function () {});
      else copy(url, "Lien copié, prêt à être partagé ✓");
    });
  });

  /* ---------- C21 Ajouter aux contacts (fichier vCard) : <button data-vcard> ---------- */
  function esc(v) { return String(v || "").replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n"); }
  $$("[data-vcard]").forEach(function (b) {
    b.addEventListener("click", function () {
      var ig = String(S.instagram || "").replace(/^@/, "");
      var tel = String(S.telephone || "").replace(/[^\d+]/g, "").replace(/^0(\d{9})$/, "+33$1");
      var lines = ["BEGIN:VCARD", "VERSION:3.0", "FN:" + esc(S.nom), "ORG:" + esc(S.nom), "TITLE:" + esc(S.metier)];
      if (tel) lines.push("TEL;TYPE=CELL:" + tel);
      if (S.email) lines.push("EMAIL;TYPE=INTERNET:" + S.email);
      if (ig) lines.push("URL:https://www.instagram.com/" + ig + "/");
      if (location.protocol.indexOf("http") === 0) lines.push("URL:" + location.origin + "/");
      if (S.accroche) lines.push("NOTE:" + esc(S.accroche));
      lines.push("END:VCARD");
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/vcard;charset=utf-8" }));
      a.download = (String(S.nom || "contact").replace(/[^\w\- ]+/g, "").trim() || "contact") + ".vcf";
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      toast("Fiche contact téléchargée ✓");
    });
  });

  /* ---------- C18 / C19 Étapes et FAQ depuis config.js ---------- */
  $$("[data-steps]").forEach(function (ol) {
    (S.etapes || []).forEach(function (st, i) {
      var li = make("li"); li.setAttribute("data-reveal", String(Math.min(3, i + 1)));
      li.appendChild(make("span", "step-n", String(i + 1).padStart(2, "0")));
      li.appendChild(make("h3", "", st.titre)); li.appendChild(make("p", "", st.texte));
      ol.appendChild(li); onView(li);
    });
  });
  $$("[data-faq]").forEach(function (box) {
    (S.faq || []).forEach(function (f) {
      var d = make("details", "faq-item"); d.appendChild(make("summary", "", f.q)); d.appendChild(make("p", "", f.r)); box.appendChild(d);
    });
  });

  /* ---------- C23 Fil qui suit la souris : data-thread-cursor sur body ou sur un bloc ---------- */
  $$("[data-thread-cursor]").forEach(function (host) {
    if (!fine || reduced) return;
    var isBody = host === document.body;
    var c = make("canvas", "thread-cursor" + (isBody ? " fixed" : ""));
    c.setAttribute("aria-hidden", "true"); host.appendChild(c);
    var ctx = c.getContext("2d"), pts = [], raf = 0, dpr = Math.min(2, devicePixelRatio || 1);
    function size() {
      var w = isBody ? innerWidth : host.clientWidth, h = isBody ? innerHeight : host.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
    }
    size(); addEventListener("resize", size);
    (isBody ? window : host).addEventListener("pointermove", function (e) {
      var r = isBody ? { left: 0, top: 0 } : host.getBoundingClientRect();
      pts.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() });
      if (pts.length > 48) pts.shift();
      if (!raf) raf = requestAnimationFrame(draw);
    });
    function draw() {
      raf = 0;
      var now = performance.now();
      pts = pts.filter(function (p) { return now - p.t < 650; });
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, c.width, c.height);
      if (pts.length > 2) {
        ctx.strokeStyle = getComputedStyle(host).getPropertyValue("--accent").trim() || "#c33";
        ctx.lineWidth = 1.8; ctx.lineCap = "round"; ctx.setLineDash([8, 6]);
        ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
        for (var i = 1; i < pts.length - 1; i++) {
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, (pts[i].x + pts[i + 1].x) / 2, (pts[i].y + pts[i + 1].y) / 2);
        }
        ctx.stroke();
      }
      if (pts.length) raf = requestAnimationFrame(draw);
    }
  });

  /* ---------- C24 Brodez ici : <div class="stitch-pad" data-stitch-pad> ---------- */
  $$("[data-stitch-pad]").forEach(function (box) {
    var c = make("canvas"); box.insertBefore(c, box.firstChild);
    var ctx = c.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1), strokes = [], cur = null, colorVar = "--accent", GAP = 9;
    function pos(e) { var r = c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function redraw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, c.width, c.height);
      ctx.lineCap = "round"; ctx.lineWidth = 3.2;
      strokes.forEach(function (s) {
        var col = getComputedStyle(box).getPropertyValue(s.c).trim(), p = s.pts;
        for (var i = 1; i < p.length; i += 2) {
          ctx.strokeStyle = "rgba(0,0,0,.14)"; ctx.beginPath(); ctx.moveTo(p[i - 1].x + 1, p[i - 1].y + 1.6); ctx.lineTo(p[i].x + 1, p[i].y + 1.6); ctx.stroke();
          ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(p[i - 1].x, p[i - 1].y); ctx.lineTo(p[i].x, p[i].y); ctx.stroke();
        }
      });
    }
    function size() { var r = c.getBoundingClientRect(); c.width = r.width * dpr; c.height = r.height * dpr; redraw(); }
    c.addEventListener("pointerdown", function (e) { c.setPointerCapture(e.pointerId); cur = { c: colorVar, pts: [pos(e)] }; strokes.push(cur); var h = box.querySelector(".hint"); if (h) h.hidden = true; });
    c.addEventListener("pointermove", function (e) {
      if (!cur) return;
      var p = pos(e), l = cur.pts[cur.pts.length - 1], d = Math.hypot(p.x - l.x, p.y - l.y);
      if (d < GAP) return;
      for (var k = 1; k <= Math.floor(d / GAP); k++) cur.pts.push({ x: l.x + (p.x - l.x) * k * GAP / d, y: l.y + (p.y - l.y) * k * GAP / d });
      redraw();
    });
    ["pointerup", "pointercancel"].forEach(function (t) { c.addEventListener(t, function () { cur = null; }); });
    $$("[data-pad-color]", box).forEach(function (b) {
      b.style.background = "var(" + b.getAttribute("data-pad-color") + ")";
      b.addEventListener("click", function () {
        colorVar = b.getAttribute("data-pad-color");
        $$("[data-pad-color]", box).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      });
    });
    var clr = box.querySelector("[data-pad-clear]");
    if (clr) clr.addEventListener("click", function () { strokes = []; redraw(); });
    if ("ResizeObserver" in window) new ResizeObserver(size).observe(c); else size();
  });
})();
