/* Tableau de révision : ateliers en retard, à revoir aujourd'hui, nouveaux (limite par jour), à venir. */
(function () {
  "use strict";
  var RV = window.RV, esc = RV.esc, SITE = window.SITE;
  var dash = document.getElementById("dash");

  /* les ateliers déclarés dans assets/data.js, plus les exercices, fiches et corrigés
   * déjà notés (ceux jamais notés ne sont pas proposés comme « nouveaux ») */
  function ateliers(byId) {
    var out = [];
    SITE.uvs.forEach(function (uv) {
      (uv.sections || []).forEach(function (s) {
        (s.groupes || []).forEach(function (g) {
          g.items.forEach(function (it) {
            if (it.type === "atelier" && it.href) out.push({ id: RV.itemId(it.href), it: it, uv: uv, s: s, href: it.href });
            else if (it.src && byId[RV.itemId(it.src)]) out.push({ id: RV.itemId(it.src), it: it, uv: uv, s: s, href: "/fiche.html?src=" + encodeURIComponent(it.src) });
          });
        });
      });
    });
    return out;
  }

  function couleur(n) { return n ? "var(--" + RV.NOTES[n - 1].cle + ")" : "var(--line)"; }

  function carte(a, row, cls) {
    var when, pill;
    if (!row) {
      when = "nouveau";
      pill = '<span class="note" style="background:var(--muted)">Nouveau</span>';
    } else {
      var n = RV.NOTES[row.derniere_note - 1];
      var d = RV.daysBetween(new Date(), new Date(row.echeance));
      when = d < 0 ? "en retard de " + (-d) + " j" : RV.humanDelay(row.echeance);
      pill = '<span class="note" style="background:' + couleur(row.derniere_note) + '">' + n.nom + "</span>";
    }
    var title = row ? "Dernière note : " + RV.NOTES[row.derniere_note - 1].nom + " · " + row.nb_revisions + " révision" + (row.nb_revisions > 1 ? "s" : "") + " · prochaine le " + RV.fmtDate(row.echeance) : "Jamais fait";
    return '<a class="card rv-card ' + (cls || "") + '" style="--c:' + couleur(row && row.derniere_note) + '" href="' + esc(a.href) + '" title="' + esc(title) + '">' +
      '<div class="top-line"><span class="chip tag">' + esc(a.uv.code) + " · " + esc(a.s.titre) + "</span>" + pill + "</div>" +
      "<h3>" + esc(a.it.titre) + "</h3><p>" + esc(a.it.resume) + '</p><div class="meta"><span class="when">' + esc(when) + "</span></div></a>";
  }

  function bloc(titre, lead, items) {
    if (!items.length) return "";
    return '<h2 class="section-title">' + titre + '<span class="count">' + items.length + "</span></h2>" +
      (lead ? '<p class="group-lead">' + lead + "</p>" : "") + '<div class="rv-list">' + items.join("") + "</div>";
  }

  function render(user, profile, rows) {
    document.getElementById("hello").textContent = "Salut " + profile.pseudo;
    document.title = "Révisions de " + profile.pseudo;
    var byId = {};
    rows.forEach(function (r) { byId[r.item_id] = r; });
    var today0 = RV.startOfDay(new Date());
    var tomorrow0 = new Date(today0); tomorrow0.setDate(tomorrow0.getDate() + 1);

    var late = [], todayL = [], fresh = [], later = [];
    ateliers(byId).forEach(function (a) {
      var r = byId[a.id];
      if (!r) return fresh.push(a);
      var due = new Date(r.echeance);
      if (due < today0) late.push([a, r]);
      else if (due < tomorrow0) todayL.push([a, r]);
      else later.push([a, r]);
    });
    var byDue = function (x, y) { return new Date(x[1].echeance) - new Date(y[1].echeance); };
    late.sort(byDue); todayL.sort(byDue); later.sort(byDue);

    var limite = profile.nouveaux_par_jour;
    var introduits = rows.filter(function (r) { return new Date(r.created_at) >= today0; }).length;
    var restants = Math.max(0, limite - introduits);
    var nouveaux = fresh.slice(0, restants);
    var attente = fresh.slice(restants);
    var faits = rows.filter(function (r) { return new Date(r.derniere_revision) >= today0; }).length;

    var aFaire = late.length + todayL.length + nouveaux.length;
    document.getElementById("lead").textContent = aFaire
      ? "Il te reste " + aFaire + " atelier" + (aFaire > 1 ? "s" : "") + " à faire aujourd'hui. À la fin de chaque atelier, note sa difficulté : la date de la prochaine révision en dépend."
      : (faits ? "Tout est fait pour aujourd'hui. Reviens demain !" : "Rien à revoir aujourd'hui.");

    document.getElementById("stats").innerHTML =
      '<div class="stat late"><b>' + late.length + "</b><span>en retard</span></div>" +
      '<div class="stat today"><b>' + todayL.length + "</b><span>à revoir aujourd'hui</span></div>" +
      '<div class="stat new"><b>' + nouveaux.length + "</b><span>nouveaux (" + introduits + "/" + limite + " commencés aujourd'hui)</span></div>" +
      '<div class="stat"><b>' + faits + "</b><span>faits aujourd'hui</span></div>";
    document.getElementById("legend").innerHTML = "Couleur = dernière note : " + RV.NOTES.map(function (n) {
      return '<span><i style="background:var(--' + n.cle + ')"></i>' + n.nom + " (" + n.fr.toLowerCase() + ")</span>";
    }).join("") + '<span><i style="background:var(--line)"></i>Jamais fait</span>';

    var mk = function (cls) { return function (x) { return carte(x[0], x[1], cls); }; };
    var html =
      bloc("En retard", "La date prévue est passée : commence par ceux-là.", late.map(mk("late"))) +
      bloc("À revoir aujourd'hui", "", todayL.map(mk(""))) +
      bloc("Nouveaux du jour", "Ateliers jamais faits, " + limite + " maximum par jour (réglable en bas de page).", nouveaux.map(function (a) { return carte(a, null, ""); })) +
      bloc("À venir", "Déjà notés : ils reviendront à la date indiquée.", later.map(mk("")));
    if (attente.length) {
      html += '<details style="margin-top:28px"><summary class="section-title" style="cursor:pointer;font-family:var(--font-display);font-size:1.1rem">Nouveaux en attente <span class="count">' + attente.length + "</span></summary>" +
        '<p class="group-lead">Ils arriveront les prochains jours. Tu peux quand même en ouvrir un : le noter le fera entrer dans ton planning.</p>' +
        '<div class="rv-list">' + attente.map(function (a) { return carte(a, null, ""); }).join("") + "</div></details>";
    }
    if (!aFaire && !later.length && !attente.length) html = '<p class="empty">Aucun atelier déclaré dans assets/data.js.</p>';
    dash.innerHTML = html;

    var st = document.getElementById("settings");
    st.hidden = false;
    st.innerHTML = '<label>Pseudo <input type="text" id="set-pseudo" maxlength="30" value="' + esc(profile.pseudo) + '"></label>' +
      '<label>Nouveaux ateliers par jour <input type="number" id="set-new" min="0" max="50" value="' + limite + '"></label>' +
      '<button type="button" class="btn ghost" id="set-save">Enregistrer</button><span id="set-msg"></span><span class="spacer"></span>' +
      '<span>' + esc(user.email) + '</span><button type="button" class="btn ghost" id="logout">Se déconnecter</button>';
    document.getElementById("set-save").onclick = function () {
      var p = document.getElementById("set-pseudo").value.trim();
      var n = Math.max(0, Math.min(50, parseInt(document.getElementById("set-new").value, 10) || 0));
      var m = document.getElementById("set-msg");
      if (!p) { m.textContent = "Le pseudo ne peut pas être vide."; return; }
      RV.updateProfile(user, { pseudo: p, nouveaux_par_jour: n }).then(function (np) {
        render(user, np, rows);
        document.getElementById("set-msg").textContent = "Enregistré.";
      }).catch(function (e) { m.textContent = RV.errText(e); });
    };
    document.getElementById("logout").onclick = function () { RV.signOut().then(function () { location.href = "/connexion"; }); };
  }

  RV.getUser().then(function (user) {
    if (!user) { location.replace("/connexion?next=%2Frevision"); return; }
    return Promise.all([RV.getProfile(user), RV.loadCards()]).then(function (x) { render(user, x[0], x[1]); });
  }).catch(function (e) {
    dash.innerHTML = '<div class="err">' + esc(RV.errText(e)) + "</div>";
  });
})();
