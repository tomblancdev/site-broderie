/* Remplit les pages à partir de config.js — pas besoin de modifier ce fichier. */
(function () {
  var S = window.SITE || {};
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var handle = String(S.instagram || "").replace(/^@/, "");

  function telHref(t) {
    var d = String(t || "").replace(/[^\d+]/g, "");
    if (/^0\d{9}$/.test(d)) d = "+33" + d.slice(1);   // numéro français → format international
    return "tel:" + d;
  }
  function waHref(t) {                                // lien WhatsApp : https://wa.me/ + numéro international sans « + »
    var d = String(t || "").replace(/\D/g, "");
    if (/^0\d{9}$/.test(d)) d = "33" + d.slice(1);   // numéro français → format international
    return "https://wa.me/" + d;
  }
  function isEmpty(v) { return v == null || v === "" || (Array.isArray(v) && !v.length); }

  // Titre de l'onglet : celui écrit dans la page (c'est lui que lisent Google et les aperçus de lien) ;
  // on ne le fabrique à partir de config.js que si la page n'en a pas.
  if (S.nom && !document.title.trim()) document.title = S.nom + (S.metier ? " — " + S.metier : "");

  // Palette
  var params = new URLSearchParams(location.search);
  var saved = null;
  try { saved = sessionStorage.getItem("palette"); } catch (e) {}
  var preview = S.apercu || params.has("apercu");
  var pal = params.get("palette") || (preview && saved) || S.palette;
  if (pal) document.documentElement.setAttribute("data-palette", pal);

  // Textes : <span data-site="nom"></span>
  $$("[data-site]").forEach(function (el) {
    var k = el.getAttribute("data-site");
    if (k === "instagram") { if (handle) el.textContent = "@" + handle; return; }
    if (k === "annee") { el.textContent = new Date().getFullYear(); return; }
    // Nom écrit comme le logo : <span data-site="nom" data-wordmark> (ou data-wordmark="stack" pour deux lignes)
    if (k === "nom" && el.hasAttribute("data-wordmark") && Array.isArray(S.nomLogo) && S.nomLogo.length === 2) {
      var a = document.createElement("span"), b = document.createElement("em");
      a.textContent = S.nomLogo[0]; b.textContent = S.nomLogo[1];
      el.textContent = ""; el.appendChild(a); el.appendChild(document.createTextNode(" ")); el.appendChild(b);
      el.classList.add("wordmark"); if (el.getAttribute("data-wordmark") === "stack") el.classList.add("stack");
      return;
    }
    if (!isEmpty(S[k])) el.textContent = S[k];
  });

  // Liens : <a data-href="telephone|whatsapp|email|instagram">
  $$("[data-href]").forEach(function (el) {
    var k = el.getAttribute("data-href");
    if (k === "telephone" && S.telephone) el.href = telHref(S.telephone);
    else if (k === "email" && S.email) el.href = "mailto:" + S.email;
    else if (k === "whatsapp" && S.whatsapp) { el.href = waHref(S.whatsapp); el.target = "_blank"; el.rel = "noopener"; }
    else if (k === "instagram" && handle) {
      el.href = "https://www.instagram.com/" + handle + "/";
      el.target = "_blank"; el.rel = "noopener";
    }
  });

  // Masquer un bloc si l'info est vide : <div data-if="telephone">
  $$("[data-if]").forEach(function (el) {
    var k = el.getAttribute("data-if");
    var v = k === "instagram" ? handle : S[k];
    el.hidden = isEmpty(v);                            // vide = masqué ; rempli = affiché, même si la page le masquait
  });

  // Logo image facultatif
  if (S.logo) $$("[data-logo]").forEach(function (el) {
    el.innerHTML = "";
    var img = new Image(); img.src = S.logo; img.alt = S.nom || "Logo"; el.appendChild(img);
  });

  // Listes : <ul data-list="prestations">
  $$("[data-list]").forEach(function (ul) {
    ul.innerHTML = "";                                 // la page contient déjà une copie (pour les robots) : on la remplace
    (S[ul.getAttribute("data-list")] || []).forEach(function (t) {
      var li = document.createElement("li"); li.textContent = t; ul.appendChild(li);
    });
  });

  // Photo seule : <div data-photo="photoAccueil"> (garde l'emplacement « photo à venir » si vide)
  $$("[data-photo]").forEach(function (box) {
    var p = S[box.getAttribute("data-photo")];
    if (!p || !p.src) return;
    var img = new Image(); img.src = p.src; img.alt = p.alt || ""; img.decoding = "async";
    if (box.hasAttribute("data-lazy")) img.loading = "lazy";
    box.innerHTML = ""; box.appendChild(img);
  });

  // Crédits photo (page mentions légales) : <ul data-credits>
  $$("[data-credits]").forEach(function (ul) {
    var all = [S.photoAccueil, S.photoAtelier].concat(S.galerie || []);
    all.forEach(function (p) {
      if (!p || !p.credit) return;
      var li = document.createElement("li");
      li.appendChild(document.createTextNode((p.legende ? p.legende + " — " : "") + p.credit + " "));
      if (p.source) { var a = document.createElement("a"); a.href = p.source; a.textContent = "(source)"; a.rel = "noopener"; a.target = "_blank"; li.appendChild(a); }
      ul.appendChild(li);
    });
    if (!ul.children.length) (ul.closest("[data-credits-block]") || ul).hidden = true;
  });

  // Galerie : <div data-gallery="6">
  $$("[data-gallery]").forEach(function (box) {
    var max = parseInt(box.getAttribute("data-gallery"), 10) || 99;
    (S.galerie || []).slice(0, max).forEach(function (g, i) {
      var fig = document.createElement("figure"); fig.className = "g-item";
      if (g.src) {
        var img = new Image(); img.src = g.src; img.alt = g.legende || ""; img.loading = "lazy"; fig.appendChild(img);
      } else {
        var ph = document.createElement("div"); ph.className = "g-ph ph-" + (i % 4);
        ph.setAttribute("role", "img"); ph.setAttribute("aria-label", "Photo à venir"); fig.appendChild(ph);
      }
      if (g.legende && box.getAttribute("data-captions") !== "off") {
        var c = document.createElement("figcaption"); c.textContent = g.legende; fig.appendChild(c);
      }
      box.appendChild(fig);
    });
  });

  // Instagram : publications chargées seulement après un clic (respect RGPD / cookies Meta)
  $$("[data-insta-load]").forEach(function (btn) {
    var posts = S.instagramPosts || [];
    var zone = document.querySelector(btn.getAttribute("data-insta-load"));
    if (!posts.length || !zone) { (btn.closest("[data-insta-optin]") || btn).hidden = true; return; }
    btn.addEventListener("click", function () {
      posts.forEach(function (url) {
        var b = document.createElement("blockquote");
        b.className = "instagram-media";
        b.setAttribute("data-instgrm-permalink", url);
        b.setAttribute("data-instgrm-version", "14");
        var a = document.createElement("a"); a.href = url; a.textContent = "Voir sur Instagram"; b.appendChild(a);
        zone.appendChild(b);
      });
      var s = document.createElement("script"); s.async = true; s.src = "https://www.instagram.com/embed.js";
      document.body.appendChild(s);
      (btn.closest("[data-insta-optin]") || btn).hidden = true;
    });
  });

  // Sélecteur de palette en mode aperçu
  if (preview) {
    var names = { craie: "#d24a2c", indigo: "#2f46a6", lin: "#b4553c", sauge: "#4f7a5d", encre: "#151515", poudre: "#b94f73", nuit: "#1e1b22" };
    var bar = document.createElement("div"); bar.className = "palette-switch";
    bar.appendChild(document.createTextNode("Couleurs"));
    Object.keys(names).forEach(function (n) {
      var b = document.createElement("button"); b.type = "button"; b.title = n; b.style.background = names[n];
      b.setAttribute("aria-pressed", String(document.documentElement.getAttribute("data-palette") === n));
      b.addEventListener("click", function () {
        document.documentElement.setAttribute("data-palette", n);
        try { sessionStorage.setItem("palette", n); } catch (e) {}
        $$("button", bar).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      });
      bar.appendChild(b);
    });
    if (window.self === window.top) document.body.appendChild(bar);
  }
})();
