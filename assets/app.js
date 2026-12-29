/* Révisions : rendu des pages à partir de assets/data.js */
(function () {
  "use strict";
  var SITE = window.SITE;
  var body = document.body;
  var page = body.dataset.page;

  /* ---------- utilitaires ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function store(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) { return null; }
  }
  function findUv(id) { return SITE.uvs.filter(function (u) { return u.id === id; })[0]; }
  function findSection(uv, id) { return (uv.sections || []).filter(function (s) { return s.id === id; })[0]; }
  function allItems(section) {
    var out = [];
    (section.groupes || []).forEach(function (g) { g.items.forEach(function (it) { out.push(it); }); });
    return out;
  }
  var TYPES = { atelier: "Atelier", exercice: "Exercice", fiche: "Fiche", corrige: "Corrigé" };
  function itemHref(it) { return it.type === "atelier" ? it.href : "/fiche.html?src=" + encodeURIComponent(it.src); }

  /* ---------- thème : automatique (comme l'appareil), jour ou nuit ---------- */
  var THEMES = { auto: ["◐", "automatique (comme l'appareil)"], light: ["☀", "jour"], dark: ["☾", "nuit"] };
  var NEXT = { auto: "light", light: "dark", dark: "auto" };
  function themeChoice() { var t = store("rv-theme"); return THEMES[t] ? t : "auto"; }
  function applyTheme() {
    var c = themeChoice(), de = document.documentElement;
    if (c === "auto") delete de.dataset.theme; else de.dataset.theme = c;
    var m = document.querySelector('meta[name="theme-color"]');
    if (!m) { m = document.createElement("meta"); m.name = "theme-color"; document.head.appendChild(m); }
    m.content = getComputedStyle(de).getPropertyValue("--paper").trim() || "#ffffff";
  }
  applyTheme();
  if (window.matchMedia) {
    var mq = matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) mq.addEventListener("change", applyTheme);
  }

  /* ---------- en-tête ---------- */
  function header(crumbs) {
    var h = document.getElementById("top");
    if (!h) return;
    var c = crumbs.map(function (x, i) {
      var last = i === crumbs.length - 1;
      return (i ? '<span class="sep">/</span>' : "") +
        (last ? '<span class="here">' + esc(x[0]) + "</span>" : '<a href="' + x[1] + '">' + esc(x[0]) + "</a>");
    }).join("");
    var pseudo = store("rv-pseudo"); /* mis à jour par assets/srs.js */
    h.className = "top";
    h.innerHTML = '<div class="wrap"><a class="brand" href="/"><span class="logo" aria-hidden="true">R</span>' + esc(SITE.titre) + "</a>" +
      '<nav class="crumbs" aria-label="Fil d\'Ariane">' + c + '</nav><span class="spacer"></span>' +
      (pseudo ? '<a class="user-link" id="rv-user" href="/revision" title="Mon tableau de révision">' + esc(pseudo) + "</a>"
              : '<a class="user-link" id="rv-user" href="/connexion">Connexion</a>') +
      (pseudo && store("rv-admin") === "1" ? '<a class="user-link" href="/admin" title="Gérer les comptes">Admin</a>' : "") +
      '<button class="icon-btn" id="theme" type="button" aria-label="Changer de thème"></button></div>';
    var b = document.getElementById("theme");
    function paint() {
      var t = THEMES[themeChoice()];
      b.textContent = t[0];
      b.setAttribute("aria-label", "Thème : " + t[1] + ". Cliquer pour changer");
      b.title = "Thème : " + t[1];
    }
    paint();
    b.onclick = function () {
      store("rv-theme", NEXT[themeChoice()]);
      applyTheme();
      paint();
    };
  }

  function footer() {
    var f = document.getElementById("foot");
    if (f) f.innerHTML = '<div class="wrap">Site de révision personnel. Les ateliers marchent aussi hors ligne une fois chargés.</div>';
  }

  /* ---------- notes FSRS sur les cartes ----------
   * Connecté : chaque carte prend sur son bord gauche la couleur de la dernière note
   * (la plus basse si la carte regroupe plusieurs items), un gris léger si rien n'est
   * noté, et un badge « à revoir » si un item est dû aujourd'hui ou en retard.
   * Pas connecté : rien ne change. */
  var srsP = null;
  function srsCards() {
    if (!srsP) {
      srsP = loadSrs().then(function () { return window.RV.getUser(); }).then(function (user) {
        if (!user) return null;
        return window.RV.loadCards().then(function (rows) {
          var m = {};
          rows.forEach(function (r) { m[r.item_id] = r; });
          return m;
        });
      }).catch(function () { return null; });
    }
    return srsP;
  }
  function itemKey(it) {
    var p = it.type === "atelier" ? it.href : it.src;
    return p ? p.replace(/\?.*$/, "").replace(/#.*$/, "").replace(/\.html$/, "").replace(/\/index$/, "").replace(/\/$/, "") : "";
  }
  function rvAttr(items) {
    return ' data-rv="' + esc(items.map(itemKey).filter(Boolean).join(" ")) + '"';
  }
  function decorate(el, ids, cards) {
    var old = el.querySelector(":scope > .rv-due");
    if (old) old.remove();
    el.classList.remove("rv-rated", "rv-unrated");
    el.style.removeProperty("--rv-note");
    if (!cards || !ids.length) return;
    var finJour = window.RV.startOfDay(new Date()).getTime() + 864e5;
    var worst = 0, rated = 0, due = 0;
    ids.forEach(function (id) {
      var c = cards[id];
      if (!c) return;
      rated++;
      if (!worst || c.derniere_note < worst) worst = c.derniere_note;
      if (new Date(c.echeance).getTime() < finJour) due++;
    });
    if (worst) {
      el.classList.add("rv-rated");
      el.style.setProperty("--rv-note", window.RV.NOTES[worst - 1].couleur);
    } else {
      el.classList.add("rv-unrated");
    }
    if (ids.length > 1) el.title = rated + " / " + ids.length + " notés" + (due ? " · " + due + " à revoir" : "");
    else if (worst) el.title = "Dernière note : " + window.RV.NOTES[worst - 1].nom + (due ? " · à revoir" : "");
    else el.title = "Jamais noté";
    if (due) {
      var b = document.createElement("span");
      b.className = "rv-due";
      b.textContent = due > 1 ? due + " à revoir" : "à revoir";
      el.appendChild(b);
    }
  }
  function paintCards(root) {
    if (!root || !root.querySelector("[data-rv]")) return;
    srsCards().then(function (cards) {
      if (!cards) return;
      root.querySelectorAll("[data-rv]").forEach(function (el) {
        decorate(el, el.dataset.rv.split(" ").filter(Boolean), cards);
      });
    });
  }
  function loadSrs() {
    if (window.RV) return Promise.resolve();
    return new Promise(function (ok, ko) {
      var s = document.createElement("script");
      s.src = "/assets/srs.js";
      s.onload = ok;
      s.onerror = ko;
      document.head.appendChild(s);
    });
  }

  /* ---------- compte à rebours des finaux ----------
   * Lit uv.final ({ debut, fin, salle }) dans data.js. Dates affichées à l'heure de Paris. */
  function dateParis(iso, opts) {
    opts.timeZone = "Europe/Paris";
    return new Intl.DateTimeFormat("fr-FR", opts).format(new Date(iso));
  }
  function finalInfos(f) {
    var h = { hour: "2-digit", minute: "2-digit" };
    return {
      jour: dateParis(f.debut, { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
      heures: "de " + dateParis(f.debut, h) + " à " + dateParis(f.fin, h),
      salle: "salle " + f.salle
    };
  }
  function cdCarte(uv) {
    if (!uv.final) return "";
    var i = finalInfos(uv.final);
    return '<div class="cd-mini" data-cd="' + esc(uv.id) + '"><strong class="cd-texte"></strong>' +
      "<span>" + esc(i.jour) + ", " + esc(i.heures) + "</span><span>" + esc(i.salle.charAt(0).toUpperCase() + i.salle.slice(1)) + "</span></div>";
  }
  function cdPanneau(uv) {
    var hero = document.querySelector(".hero");
    if (!uv.final || !hero) return;
    var i = finalInfos(uv.final);
    var el = document.createElement("section");
    el.className = "cd";
    el.dataset.cd = uv.id;
    el.style.setProperty("--uv", uv.couleur || "");
    el.setAttribute("aria-label", "Compte à rebours du final " + uv.code);
    el.innerHTML = '<div class="cd-infos"><strong>Final ' + esc(uv.code) + "</strong><span>" + esc(i.jour) + ", " + esc(i.heures) +
      "</span><span>" + esc(i.salle.charAt(0).toUpperCase() + i.salle.slice(1)) + '</span></div><div class="cd-chiffres">' +
      [["j", "jours"], ["h", "heures"], ["m", "min"], ["s", "s"]].map(function (u) {
        return '<div><b data-u="' + u[0] + '">0</b><span>' + u[1] + "</span></div>";
      }).join("") + '</div><strong class="cd-texte" hidden></strong>';
    hero.insertAdjacentElement("afterend", el);
  }
  function deux(n) { return (n < 10 ? "0" : "") + n; }
  function cdTick() {
    var now = Date.now();
    document.querySelectorAll("[data-cd]").forEach(function (el) {
      var f = findUv(el.dataset.cd).final;
      var reste = Math.ceil((new Date(f.debut).getTime() - now) / 1000);
      var texte = el.querySelector(".cd-texte"), chiffres = el.querySelector(".cd-chiffres");
      var etat = reste > 0 ? "avant" : now < new Date(f.fin).getTime() ? "pendant" : "fini";
      var j = Math.floor(reste / 86400), h = Math.floor(reste / 3600) % 24, m = Math.floor(reste / 60) % 60, s = reste % 60;
      el.classList.toggle("cd-fini", etat === "fini");
      if (etat !== "avant") texte.textContent = etat === "pendant" ? "Final en cours" : "Final passé";
      else if (!chiffres) texte.textContent = "Dans " + (j ? j + " j " : "") + (j || h ? deux(h) + " h " : "") + deux(m) + " min " + deux(s) + " s";
      if (!chiffres) return;
      chiffres.hidden = etat !== "avant";
      texte.hidden = etat === "avant";
      if (etat !== "avant") return;
      var v = { j: j, h: deux(h), m: deux(m), s: deux(s) };
      chiffres.querySelectorAll("b").forEach(function (b) { b.textContent = v[b.dataset.u]; });
      chiffres.querySelector("span").textContent = j > 1 ? "jours" : "jour";
    });
  }
  function cdDemarrer() {
    if (!document.querySelector("[data-cd]")) return;
    cdTick();
    setInterval(cdTick, 1000);
  }

  /* ---------- accueil ---------- */
  function renderHome() {
    header([]);
    document.getElementById("hero-title").textContent = SITE.titre;
    document.getElementById("hero-lead").textContent = SITE.sousTitre;
    var g = document.getElementById("uvs");
    g.innerHTML = SITE.uvs.map(function (uv) {
      var n = 0, all = [];
      (uv.sections || []).forEach(function (s) { n += allItems(s).length; all = all.concat(allItems(s)); });
      return '<a class="card uv-card" style="--uv:' + esc(uv.couleur || "") + '" href="/' + esc(uv.id) + '"' + rvAttr(all) + '>' +
        '<span class="code">' + esc(uv.code) + "</span><h3>" + esc(uv.nom) + "</h3><p>" + esc(uv.resume) + "</p>" + cdCarte(uv) +
        '<div class="meta"><span class="chip">' + (uv.sections || []).length + " section" + ((uv.sections || []).length > 1 ? "s" : "") +
        '</span><span class="chip">' + n + " ressources</span>" + (uv.examen ? '<span class="chip tag">' + esc(uv.examen) + "</span>" : "") + "</div></a>";
    }).join("") +
      '<div class="card uv-card soon"><span class="code">+</span><h3>Autre UV</h3><p>Ajoute une entrée dans <code>assets/data.js</code> et un dossier à son nom.</p></div>';
    paintCards(g);
    cdDemarrer();
  }

  /* ---------- page UV ---------- */
  function renderUv() {
    var uv = findUv(body.dataset.uv);
    header([[uv.code, "/" + uv.id]]);
    cdPanneau(uv);
    cdDemarrer();
    var box = document.getElementById("sections");
    var secs = uv.sections || [];
    box.innerHTML = secs.map(function (s) {
      var items = allItems(s);
      var n = { atelier: 0, exercice: 0, fiche: 0 };
      items.forEach(function (i) { n[i.type === "corrige" ? "fiche" : i.type]++; });
      var chips = [["atelier", "atelier", "ateliers"], ["exercice", "exercice", "exercices"], ["fiche", "fiche ou corrigé", "fiches et corrigés"]]
        .filter(function (t) { return n[t[0]]; })
        .map(function (t) { return '<span class="chip ' + t[0] + '">' + n[t[0]] + " " + (n[t[0]] > 1 ? t[2] : t[1]) + "</span>"; }).join("");
      return '<a class="card" href="/' + esc(uv.id) + "/" + esc(s.id) + '"' + rvAttr(items) + '><h3>' + esc(s.titre) + "</h3><p>" + esc(s.resume) + "</p>" +
        '<div class="meta">' + chips + "</div></a>";
    }).join("") +
      (uv.prochaine ? '<div class="card uv-card soon" style="border-top-width:1px"><h3>Prochaine section</h3><p>' + esc(uv.prochaine) + '</p></div>' : "");
    var cnt = document.getElementById("sections-count");
    if (cnt) cnt.textContent = secs.length + " section" + (secs.length > 1 ? "s" : "");
    paintCards(box);
    initChecklist(uv.id);
  }

  /* Priorités : un item qui renvoie vers des ateliers prend la couleur de la dernière
   * note FSRS (liseré gauche) et un badge « à revoir » quand un atelier est dû ;
   * un item sans atelier garde sa case à cocher (gardée dans le navigateur). */
  function initChecklist(uvId) {
    var items = Array.prototype.slice.call(document.querySelectorAll(".prio > li"));
    if (!items.length) return;
    var key = "rv-check-" + uvId;
    var state = {};
    try { state = JSON.parse(store(key) || "{}") || {}; } catch (e) { state = {}; }
    var bar = document.querySelector(".progress span");
    var lbl = document.getElementById("progress-label");
    var cards = null; // null : pas connecté (ou pas encore chargé)

    function atelierLinks(li) {
      return Array.prototype.slice.call(li.querySelectorAll('a[href*="/ateliers/"]'));
    }
    items.forEach(function (li) {
      if (atelierLinks(li).length) {
        li.classList.add("has-atelier");
        var cb = li.querySelector("input[type=checkbox]");
        if (cb) cb.remove();
      }
    });
    var boxes = document.querySelectorAll(".prio input[type=checkbox]");

    function paint() {
      var done = 0;
      boxes.forEach(function (b) { b.closest("li").classList.toggle("done", b.checked); if (b.checked) done++; });
      items.forEach(function (li) {
        var links = atelierLinks(li);
        if (!links.length) return;
        var old = li.querySelector(".rv-due");
        if (old) old.remove();
        li.querySelectorAll(".rv-dot").forEach(function (d) { d.remove(); });
        li.style.removeProperty("--rv-note");
        li.classList.remove("rv-unrated", "rv-rated");
        if (!cards) return;
        var worst = 0, rated = 0, due = 0;
        var finJour = window.RV.startOfDay(new Date()).getTime() + 864e5;
        links.forEach(function (a) {
          var c = cards[window.RV.itemId(a.getAttribute("href"))];
          if (!c) return;
          rated++;
          if (!worst || c.derniere_note < worst) worst = c.derniere_note;
          var dueNow = new Date(c.echeance).getTime() < finJour;
          if (dueNow) due++;
          var n = window.RV.NOTES[c.derniere_note - 1];
          if (n) {
            var dot = document.createElement("span");
            dot.className = "rv-dot";
            dot.style.background = n.couleur;
            dot.title = "Dernière note : " + n.nom + (dueNow ? " · à revoir" : "");
            a.parentNode.insertBefore(dot, a);
          }
        });
        if (rated && worst) {
          li.classList.add("rv-rated");
          li.style.setProperty("--rv-note", window.RV.NOTES[worst - 1].couleur);
        } else {
          li.classList.add("rv-unrated");
        }
        if (rated === links.length) done++;
        if (due) {
          var b = document.createElement("a");
          b.className = "rv-due";
          b.href = "/revision";
          b.textContent = "à revoir";
          b.title = due > 1 ? due + " ateliers à revoir aujourd'hui" : "Atelier à revoir aujourd'hui";
          li.appendChild(b);
        }
      });
      var total = items.length;
      if (bar) bar.style.width = (100 * done / total) + "%";
      if (lbl) lbl.textContent = done + " / " + total + " faits";
    }

    boxes.forEach(function (b) {
      b.checked = !!state[b.id];
      b.addEventListener("change", function () { state[b.id] = b.checked; store(key, JSON.stringify(state)); paint(); });
    });
    paint();

    // notes FSRS : seulement si connecté, sinon rien ne s'affiche
    if (!document.querySelector(".prio li.has-atelier")) return;
    srsCards().then(function (m) { if (m) { cards = m; paint(); } });
  }

  /* ---------- page section ---------- */
  function renderSection() {
    var uv = findUv(body.dataset.uv);
    var s = findSection(uv, body.dataset.section);
    document.title = s.titre + " · " + uv.code;
    header([[uv.code, "/" + uv.id], [s.titre, ""]]);
    document.getElementById("kicker").textContent = uv.code + " · section";
    document.getElementById("hero-title").textContent = s.titre;
    document.getElementById("hero-lead").textContent = s.resume;

    var filter = store("rv-filter") || "tout";
    var q = "";
    var fbox = document.getElementById("filters");
    var present = {};
    allItems(s).forEach(function (it) { present[it.type] = 1; });
    var opts = [["tout", "Tout"], ["atelier", "Ateliers"], ["exercice", "Exercices"], ["fiche", "Fiches"], ["corrige", "Corrigés"]].filter(function (o) { return o[0] === "tout" || present[o[0]]; });
    if (filter !== "tout" && !present[filter]) filter = "tout";
    fbox.innerHTML = opts.map(function (o) { return '<button type="button" data-f="' + o[0] + '">' + o[1] + "</button>"; }).join("") +
      '<input type="search" id="q" placeholder="' + esc(s.recherche || "Chercher…") + '" aria-label="Chercher une ressource">';

    function card(it) {
      var tags = (it.tags || []).map(function (t) { return '<span class="chip tag">' + esc(t) + "</span>"; }).join("");
      return '<a class="card" href="' + esc(itemHref(it)) + '"' + rvAttr([it]) + '><div><span class="chip ' + it.type + '">' + TYPES[it.type] + "</span></div>" +
        "<h3>" + esc(it.titre) + "</h3><p>" + esc(it.resume) + '</p><div class="meta">' + tags + "</div></a>";
    }
    function draw() {
      fbox.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.f === filter); });
      var out = "";
      var total = 0;
      (s.groupes || []).forEach(function (g) {
        var items = g.items.filter(function (it) {
          if (filter !== "tout" && it.type !== filter) return false;
          if (!q) return true;
          var hay = (it.titre + " " + it.resume + " " + (it.tags || []).join(" ") + " " + g.titre).toLowerCase();
          return hay.indexOf(q) !== -1;
        });
        if (!items.length) return;
        total += items.length;
        out += '<h2 class="section-title">' + esc(g.titre) + '<span class="count">' + items.length + '</span></h2>' + (g.resume ? '<p class="group-lead">' + esc(g.resume) + '</p>' : '') + '<div class="grid">' + items.map(card).join("") + "</div>";
      });
      document.getElementById("groups").innerHTML = out || '<p class="empty">Rien ne correspond à cette recherche.</p>';
      paintCards(document.getElementById("groups"));
    }
    fbox.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      filter = b.dataset.f;
      store("rv-filter", filter);
      draw();
    });
    document.getElementById("q").addEventListener("input", function (e) { q = e.target.value.trim().toLowerCase(); draw(); });
    draw();
  }

  /* ---------- fiche Markdown ---------- */
  function locateItem(src) {
    var found = null;
    SITE.uvs.forEach(function (uv) {
      (uv.sections || []).forEach(function (s) {
        allItems(s).forEach(function (it) { if (it.src === src) found = { uv: uv, s: s, it: it }; });
      });
    });
    return found;
  }
  function slug(t) {
    return t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  /* les ateliers intégrés dans une fiche (?embed=1) envoient leur hauteur */
  window.addEventListener("message", function (e) {
    if (e.origin !== location.origin || !e.data || typeof e.data.rvEmbedHeight !== "number") return;
    document.querySelectorAll("iframe.embed").forEach(function (f) {
      if (f.contentWindow === e.source) f.style.height = Math.ceil(e.data.rvEmbedHeight) + 2 + "px";
    });
  });
  function renderFiche() {
    var src = new URLSearchParams(location.search).get("src") || "";
    var loc = locateItem(src);
    var out = document.getElementById("doc");
    if (!loc || !/^\/[\w\-\/]+\.md$/.test(src)) {
      header([["Fiche introuvable", ""]]);
      out.innerHTML = '<div class="err">Cette fiche n\'existe pas (ou n\'est pas déclarée dans <code>assets/data.js</code>). <a href="/">Retour à l\'accueil</a>.</div>';
      return;
    }
    header([[loc.uv.code, "/" + loc.uv.id], [loc.s.titre, "/" + loc.uv.id + "/" + loc.s.id], [loc.it.titre, ""]]);
    document.title = loc.it.titre + " · " + loc.uv.code;
    fetch(src).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function (md) {
      var html = window.marked.parse(md, { gfm: true });
      out.innerHTML = '<div class="doc-actions"><span class="chip ' + loc.it.type + '">' + TYPES[loc.it.type] + "</span>" +
        '<a class="chip tag" href="/' + loc.uv.id + "/" + loc.s.id + '">← ' + esc(loc.s.titre) + "</a>" +
        '<a class="chip tag" href="' + esc(src) + '" download>Télécharger le .md</a></div>' + html;
      out.querySelectorAll("table").forEach(function (t) {
        var w = document.createElement("div");
        w.className = "tbl";
        t.parentNode.insertBefore(w, t);
        w.appendChild(t);
      });
      out.querySelectorAll("pre > code.language-latex, pre > code.language-math, pre > code.language-tex").forEach(function (c) {
        var div = document.createElement("div");
        div.className = "math";
        try { window.katex.render(c.textContent, div, { displayMode: true, throwOnError: false }); }
        catch (e) { div.textContent = c.textContent; }
        c.parentNode.replaceWith(div);
      });
      var corrs = out.querySelectorAll("details.corr");
      if (corrs.length) {
        var bar = out.querySelector(".doc-actions");
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chip tag corr-all";
        btn.textContent = "Afficher toutes les corrections";
        btn.addEventListener("click", function () {
          var open = btn.dataset.open !== "1";
          corrs.forEach(function (d) { d.open = open; });
          btn.dataset.open = open ? "1" : "";
          btn.textContent = open ? "Masquer toutes les corrections" : "Afficher toutes les corrections";
        });
        bar.appendChild(btn);
      }
      var toc = document.getElementById("toc");
      var hs = out.querySelectorAll("h2");
      var links = [];
      hs.forEach(function (h) { h.id = slug(h.textContent); links.push('<a href="#' + h.id + '">' + esc(h.textContent) + "</a>"); });
      if (toc && links.length) {
        toc.innerHTML = '<div class="lbl">Sommaire</div>' + links.join("");
        if ("IntersectionObserver" in window) {
          var as = toc.querySelectorAll("a");
          var io = new IntersectionObserver(function (es) {
            es.forEach(function (e) {
              if (!e.isIntersecting) return;
              as.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); });
            });
          }, { rootMargin: "-80px 0px -70% 0px" });
          hs.forEach(function (h) { io.observe(h); });
        }
      }
      if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
      var titres = { exercice: "Exercice terminé ?", fiche: "Fiche relue ?", corrige: "Corrigé refait ?" };
      loadSrs().then(function () {
        window.RV.mountRating(itemKey(loc.it), { parent: out, titre: titres[loc.it.type] });
      }).catch(function () {});
    }).catch(function () {
      out.innerHTML = '<div class="err">Impossible de charger la fiche. Si tu as ouvert le fichier directement depuis le disque, lance plutôt un petit serveur : <code>npx serve .</code></div>';
    });
  }

  if (page === "home") renderHome();
  else if (page === "uv") renderUv();
  else if (page === "section") renderSection();
  else if (page === "fiche") renderFiche();
  else if (page === "revision") header([["Mes révisions", ""]]);
  else if (page === "connexion") header([["Connexion", ""]]);
  else if (page === "admin") header([["Admin", ""]]);
  else header([]);
  footer();
})();
