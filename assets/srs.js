/* Révisions : connexion (Supabase) et révision espacée des ateliers (FSRS).
 *
 * Utilisé par :
 *   - chaque atelier : <script src="/assets/srs.js" data-atelier defer></script>
 *     ajoute en bas de page le bloc « Note la difficulté » (Again / Hard / Good / Easy) ;
 *   - connexion.html et revision.html (tableau de bord), qui appellent window.RV.
 *
 * Les bibliothèques sont dans assets/vendor (aucun CDN) et ne sont chargées qu'au besoin.
 */
(function () {
  "use strict";
  // déjà chargé (par assets/garde.js ou app.js) : ne pas créer un second client Supabase
  if (window.RV && window.RV.client) {
    var me = document.currentScript;
    if (me && me.hasAttribute("data-atelier")) {
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { window.RV.mountRating(); });
      else window.RV.mountRating();
    }
    return;
  }

  /* ---------- configuration ---------- */
  var SUPABASE_URL = "https://ujyiqesrsugidqmqlrwb.supabase.co";
  var SUPABASE_KEY = "sb_publishable_j8yFInweE7pZ6t7oy0JrhA_BmOMMXVB"; // clé publique, protégée par les règles RLS
  var FSRS_OPTIONS = {
    version: "FSRS-6",       // intervalles en jours (pas d'étapes de quelques minutes : un atelier, ça se refait le lendemain au plus tôt)
    enableShortTerm: false,
    desiredRetention: 0.9,   // 90 % de chances de s'en souvenir le jour de la révision
    enableFuzz: true,        // étale un peu les dates pour éviter que tout tombe le même jour
    maximumInterval: 365
  };
  var NOUVEAUX_PAR_JOUR = 3; // valeur par défaut, modifiable sur le tableau de bord

  var NOTES = [
    { n: 1, cle: "again", nom: "Again", fr: "À revoir", couleur: "#d64545" },
    { n: 2, cle: "hard", nom: "Hard", fr: "Difficile", couleur: "#e8891c" },
    { n: 3, cle: "good", nom: "Good", fr: "Bien", couleur: "#5cbf6a" },
    { n: 4, cle: "easy", nom: "Easy", fr: "Facile", couleur: "#1e7a3a" }
  ];

  var thisScript = document.currentScript;

  /* ---------- chargement paresseux des bibliothèques ---------- */
  var loaded = {};
  function loadScript(src) {
    if (!loaded[src]) {
      loaded[src] = new Promise(function (ok, ko) {
        var s = document.createElement("script");
        s.src = src;
        s.onload = ok;
        s.onerror = function () { ko(new Error("Impossible de charger " + src)); };
        document.head.appendChild(s);
      });
    }
    return loaded[src];
  }

  var clientP = null;
  function client() {
    if (!clientP) {
      clientP = loadScript("/assets/vendor/supabase.js").then(function () {
        return window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
          auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
        });
      });
    }
    return clientP;
  }

  var schedP = null;
  function scheduler() {
    if (!schedP) {
      schedP = loadScript("/assets/vendor/ts-fsrs.umd.js").then(function () {
        return window.FSRS.DefaultScheduler(FSRS_OPTIONS);
      });
    }
    return schedP;
  }

  /* ---------- utilisateur ---------- */
  function getUser() {
    return client().then(function (sb) {
      return sb.auth.getSession().then(function (r) {
        return r.data && r.data.session ? r.data.session.user : null;
      });
    });
  }

  function cachePseudo(p, profil) {
    try {
      if (p) localStorage.setItem("rv-pseudo", p); else localStorage.removeItem("rv-pseudo");
      if (profil && profil.statut) localStorage.setItem("rv-statut", profil.statut); else if (!p) localStorage.removeItem("rv-statut");
      if (profil && profil.est_admin) localStorage.setItem("rv-admin", "1"); else if (!p || profil) localStorage.removeItem("rv-admin");
    } catch (e) {}
    var a = document.getElementById("rv-user");
    if (a) {
      a.textContent = p || "Connexion";
      a.href = p ? "/revision" : "/connexion";
    }
  }

  function getProfile(user) {
    return client().then(function (sb) {
      return sb.from("profiles").select("pseudo, nouveaux_par_jour, statut, est_admin").eq("id", user.id).maybeSingle().then(function (r) {
        if (r.error) throw r.error;
        var p = r.data;
        if (!p) {
          // le profil est normalement créé à l'inscription ; filet de sécurité
          var pseudo = (user.user_metadata && user.user_metadata.pseudo) || (user.email || "").split("@")[0];
          return sb.from("profiles").insert({ id: user.id, pseudo: pseudo }).select("pseudo, nouveaux_par_jour, statut, est_admin").single().then(function (r2) {
            if (r2.error) throw r2.error;
            cachePseudo(r2.data.pseudo, r2.data);
            return r2.data;
          });
        }
        cachePseudo(p.pseudo, p);
        return p;
      });
    });
  }

  function updateProfile(user, fields) {
    return client().then(function (sb) {
      return sb.from("profiles").update(fields).eq("id", user.id).select("pseudo, nouveaux_par_jour, statut, est_admin").single().then(function (r) {
        if (r.error) throw r.error;
        cachePseudo(r.data.pseudo, r.data);
        return r.data;
      });
    });
  }

  function signOut() {
    return client().then(function (sb) { return sb.auth.signOut(); }).then(function () { cachePseudo(null); });
  }

  /* ---------- identifiant d'un atelier ----------
   * Vercel (cleanUrls) sert /a/b.html à l'adresse /a/b : on retire .html pour que
   * l'identifiant soit le même en local et en ligne. */
  function itemId(path) {
    return decodeURI(String(path || "")).replace(/\?.*$/, "").replace(/#.*$/, "").replace(/\.html$/, "").replace(/\/index$/, "").replace(/\/$/, "");
  }

  /* ---------- cartes ---------- */
  function hydrate(c) {
    if (!c) return null;
    var o = {};
    for (var k in c) o[k] = c[k];
    o.dueAt = c.dueAt ? new Date(c.dueAt) : new Date();
    o.lastReviewAt = c.lastReviewAt ? new Date(c.lastReviewAt) : null;
    return o;
  }

  function loadCards() {
    return client().then(function (sb) {
      return sb.from("cartes").select("item_id, carte, echeance, derniere_note, derniere_revision, nb_revisions, created_at").then(function (r) {
        if (r.error) throw r.error;
        return r.data || [];
      });
    });
  }

  function loadCard(id) {
    return client().then(function (sb) {
      return sb.from("cartes").select("item_id, carte, carte_precedente, echeance, derniere_note, derniere_revision, nb_revisions, created_at").eq("item_id", id).maybeSingle().then(function (r) {
        if (r.error) throw r.error;
        return r.data;
      });
    });
  }

  /* intervalles proposés par chaque bouton, comme sous les boutons d'Anki */
  function preview(row, corriger) {
    return scheduler().then(function (s) {
      var now = new Date();
      var base = baseCard(s, row, corriger, now);
      var out = {};
      var it = s.preview({ card: base, now: now });
      for (var p of it) out[p.grade] = p.card.dueAt;
      return out;
    });
  }

  function baseCard(s, row, corriger, now) {
    if (row && corriger) return row.carte_precedente ? hydrate(row.carte_precedente) : s.newCard({ now: now });
    if (row) return hydrate(row.carte);
    return s.newCard({ now: now });
  }

  /* enregistre une note ; corriger = true remplace la note donnée aujourd'hui */
  function rate(id, note, row, corriger) {
    return Promise.all([client(), scheduler(), getUser()]).then(function (x) {
      var sb = x[0], s = x[1], user = x[2];
      if (!user) throw new Error("Session expirée : reconnecte-toi.");
      var now = new Date();
      var base = baseCard(s, row, corriger, now);
      var res = s.review({ card: base, grade: note, now: now });
      var card = JSON.parse(JSON.stringify(res.card));
      var data = {
        user_id: user.id,
        item_id: id,
        carte: card,
        carte_precedente: corriger ? (row.carte_precedente || null) : (row ? row.carte : null),
        echeance: card.dueAt,
        derniere_note: note,
        derniere_revision: now.toISOString(),
        nb_revisions: row ? (corriger ? row.nb_revisions : row.nb_revisions + 1) : 1,
        updated_at: now.toISOString()
      };
      return sb.from("cartes").upsert(data, { onConflict: "user_id,item_id" }).select("item_id, carte, carte_precedente, echeance, derniere_note, derniere_revision, nb_revisions, created_at").single().then(function (r) {
        if (r.error) throw r.error;
        // historique (sert aux statistiques et, plus tard, à optimiser FSRS)
        return sb.from("revisions").insert({ user_id: user.id, item_id: id, note: note, correction: !!corriger, journal: JSON.parse(JSON.stringify(res.revlog)) }).then(function () { return r.data; });
      });
    });
  }

  /* ---------- dates ---------- */
  function startOfDay(d) { var x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
  function daysBetween(a, b) { return Math.round((startOfDay(b) - startOfDay(a)) / 864e5); }
  function isToday(d) { return d && daysBetween(new Date(), new Date(d)) === 0; }
  function humanDelay(due) {
    var n = daysBetween(new Date(), due);
    if (n <= 0) return "aujourd'hui";
    if (n === 1) return "demain";
    if (n < 14) return "dans " + n + " j";
    if (n < 60) return "dans " + Math.round(n / 7) + " sem";
    if (n < 365) return "dans " + Math.round(n / 30) + " mois";
    return "dans " + (Math.round(n / 36.5) / 10) + " an";
  }
  function shortInterval(due) {
    var n = Math.max(1, daysBetween(new Date(), due));
    if (n < 14) return n + " j";
    if (n < 60) return Math.round(n / 7) + " sem";
    if (n < 365) return Math.round(n / 30) + " mois";
    return Math.round(n / 36.5) / 10 + " an";
  }
  function fmtDate(d) {
    return new Date(d).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function errText(e) {
    var m = (e && (e.message || e.error_description)) || String(e);
    if (/Invalid login credentials/i.test(m)) return "Email ou mot de passe incorrect.";
    if (/Email not confirmed/i.test(m)) return "Ton email n'est pas encore confirmé : clique sur le lien reçu par mail.";
    if (/User already registered/i.test(m)) return "Un compte existe déjà avec cet email. Connecte-toi.";
    if (/Password should be at least/i.test(m)) return "Mot de passe trop court (" + m.replace(/\D+/g, " ").trim().split(" ")[0] + " caractères minimum).";
    if (/rate limit|too many/i.test(m)) return "Trop de tentatives, réessaie dans quelques minutes.";
    if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return "Pas de connexion au serveur. Vérifie ta connexion internet.";
    if (/relation .* does not exist|schema cache/i.test(m)) return "La base n'est pas prête (le script SQL n'a pas été lancé dans Supabase).";
    if (/Réservé aux admins/i.test(m)) return "Cette page est réservée aux admins.";
    if (/column .*(statut|est_admin).* does not exist/i.test(m)) return "La base n'est pas à jour : relance supabase/migration.sql dans Supabase.";
    if (/permission denied|row-level security/i.test(m)) return "Accès refusé par la base (droits ou règles RLS manquants).";
    return m;
  }

  /* ---------- bloc de notation en bas d'un atelier ---------- */
  var CSS =
    ".rv-rate{--rv-bg:#ffffff;--rv-ink:#17212b;--rv-muted:#525d6b;--rv-line:#d3d9e1;--rv-accent:#2347b8;" +
    "max-width:760px;margin:40px auto 32px;padding:20px 22px;border:1px solid var(--rv-line);border-radius:12px;background:var(--rv-bg);color:var(--rv-ink);" +
    "font:15px/1.5 'IBM Plex Sans','Segoe UI',system-ui,sans-serif;box-shadow:0 1px 0 rgba(23,33,43,.06)}" +
    "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .rv-rate{--rv-bg:#1b2220;--rv-ink:#e4e8e3;--rv-muted:#a0aaa4;--rv-line:#2f3936;--rv-accent:#98b5ff}}" +
    ":root[data-theme=dark] .rv-rate{--rv-bg:#1b2220;--rv-ink:#e4e8e3;--rv-muted:#a0aaa4;--rv-line:#2f3936;--rv-accent:#98b5ff}" +
    ".rv-rate h2{font:800 1.15rem/1.3 'Bricolage Grotesque','Segoe UI',system-ui,sans-serif;margin:0 0 4px;border:0;padding:0}" +
    ".rv-rate p{margin:0 0 12px;color:var(--rv-muted);font-size:.92rem}" +
    ".rv-rate a{color:var(--rv-accent);font-weight:600}" +
    ".rv-btns{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}" +
    "@media (max-width:520px){.rv-btns{grid-template-columns:repeat(2,minmax(0,1fr))}}" +
    ".rv-btns button{appearance:none;border:2px solid var(--c);background:transparent;color:var(--rv-ink);border-radius:8px;min-height:52px;padding:10px 6px;cursor:pointer;font:600 .95rem/1.2 'IBM Plex Sans',system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;gap:3px}" +
    ".rv-btns button:hover,.rv-btns button:focus-visible{background:var(--c);color:#fff;outline:none}" +
    ".rv-btns button small{font-weight:500;font-size:.78rem;opacity:.8}" +
    ".rv-btns button[disabled]{opacity:.5;cursor:wait}" +
    ".rv-done{display:flex;flex-wrap:wrap;gap:10px;align-items:center}" +
    ".rv-pill{display:inline-block;padding:3px 10px;border-radius:5px;color:#fff;font-weight:700;font-size:.85rem}" +
    ".rv-link{appearance:none;border:0;background:none;padding:0;color:var(--rv-accent);font:inherit;font-weight:600;cursor:pointer;text-decoration:underline}" +
    ".rv-err{color:#c23b3b;font-size:.9rem;margin-top:10px}";

  /* id : identifiant de l'item (par défaut, l'adresse de la page) ;
   * opts.parent : où placer le bloc (par défaut, en bas de body) ;
   * opts.titre : titre du bloc (par défaut « Atelier terminé ? »). */
  function mountRating(id, opts) {
    opts = opts || {};
    var qs = new URLSearchParams(location.search);
    if (qs.get("embed") === "1" || window.top !== window.self) return; // pas dans un atelier intégré à une fiche
    if (typeof id !== "string") id = itemId(location.pathname);
    var T = opts.titre || "Atelier terminé ?";
    var st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    var box = document.createElement("section");
    box.className = "rv-rate";
    box.setAttribute("aria-label", "Révision espacée");
    box.innerHTML = "<h2>" + T + "</h2><p>Chargement…</p>";
    (opts.parent || document.body).appendChild(box);
    var here = encodeURIComponent(location.pathname);

    getUser().then(function (user) {
      if (!user) {
        box.innerHTML = "<h2>" + T + "</h2><p>Connecte-toi pour noter sa difficulté et le retrouver au bon moment dans ton tableau de révision.</p>" +
          '<a href="/connexion?next=' + here + '">Se connecter ou créer un compte →</a>';
        return;
      }
      getProfile(user).catch(function () {});
      return loadCard(id).then(function (row) { draw(row, false); });
    }).catch(function (e) {
      box.innerHTML = "<h2>" + T + "</h2><p class=\"rv-err\">" + esc(errText(e)) + "</p>";
    });

    function draw(row, corriger) {
      if (row && isToday(row.derniere_revision) && !corriger) return drawDone(row);
      box.innerHTML = "<h2>" + (corriger ? "Corriger ta note" : T + " Note la difficulté") + "</h2>" +
        "<p>" + (row && !corriger ? "Dernière note : " + label(row.derniere_note) + ". " : "") +
        "Sois honnête : c'est ce qui règle la date de la prochaine révision.</p>" +
        '<div class="rv-btns">' + NOTES.map(function (n) {
          return '<button type="button" data-n="' + n.n + '" style="--c:' + n.couleur + '">' + n.nom + "<small>" + n.fr + '</small><small class="rv-iv">…</small></button>';
        }).join("") + "</div>" + (corriger ? '<p style="margin:10px 0 0"><button type="button" class="rv-link" data-cancel>Annuler</button></p>' : "") +
        '<div class="rv-err" hidden></div>';
      preview(row, corriger).then(function (p) {
        box.querySelectorAll("button[data-n]").forEach(function (b) {
          b.querySelector(".rv-iv").textContent = "revoir dans " + shortInterval(p[b.dataset.n]);
        });
      }).catch(function () {});
      box.querySelectorAll("button[data-n]").forEach(function (b) {
        b.onclick = function () {
          box.querySelectorAll("button[data-n]").forEach(function (x) { x.disabled = true; });
          rate(id, +b.dataset.n, row, corriger).then(drawDone).catch(function (e) {
            var er = box.querySelector(".rv-err");
            er.hidden = false;
            er.textContent = errText(e);
            box.querySelectorAll("button[data-n]").forEach(function (x) { x.disabled = false; });
          });
        };
      });
      var c = box.querySelector("[data-cancel]");
      if (c) c.onclick = function () { drawDone(row); };
    }

    function drawDone(row) {
      var n = NOTES[row.derniere_note - 1];
      box.innerHTML = "<h2>C'est noté</h2>" +
        '<div class="rv-done"><span class="rv-pill" style="background:' + n.couleur + '">' + n.nom + "</span>" +
        "<span>Prochaine révision : <strong>" + esc(fmtDate(row.echeance)) + "</strong> (" + humanDelay(row.echeance) + ").</span></div>" +
        '<p style="margin:12px 0 0"><a href="/revision">Mon tableau de révision →</a> · <button type="button" class="rv-link" data-fix>Corriger ma note</button></p>';
      box.querySelector("[data-fix]").onclick = function () { draw(row, true); };
    }
  }

  function label(n) { var x = NOTES[n - 1]; return x ? x.nom : "?"; }

  window.RV = {
    NOTES: NOTES,
    NOUVEAUX_PAR_JOUR: NOUVEAUX_PAR_JOUR,
    client: client,
    getUser: getUser,
    getProfile: getProfile,
    updateProfile: updateProfile,
    signOut: signOut,
    itemId: itemId,
    loadCards: loadCards,
    loadCard: loadCard,
    rate: rate,
    hydrate: hydrate,
    startOfDay: startOfDay,
    daysBetween: daysBetween,
    isToday: isToday,
    humanDelay: humanDelay,
    fmtDate: fmtDate,
    errText: errText,
    esc: esc,
    mountRating: mountRating
  };

  if (thisScript && thisScript.hasAttribute("data-atelier")) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { mountRating(); });
    else mountRating();
  }
})();
