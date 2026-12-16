/* Page admin : accepter, refuser, supprimer des comptes, donner les droits d'admin.
 * Tout passe par des fonctions de la base (admin_*) qui vérifient que l'appelant est admin. */
(function () {
  "use strict";
  var RV = window.RV, esc = RV.esc;
  var box = document.getElementById("admin");
  var moi = null;

  function date(d) {
    return d ? new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "jamais";
  }

  function rpc(nom, args) {
    return RV.client().then(function (sb) {
      return sb.rpc(nom, args).then(function (r) { if (r.error) throw r.error; return r.data; });
    });
  }

  function ligne(u) {
    var c = { en_attente: "var(--hard)", accepte: "var(--good)", refuse: "var(--again)" }[u.statut];
    var acts = [];
    var soi = u.id === moi;
    if (!soi) {
      if (u.statut !== "accepte") acts.push('<button class="btn ok-btn" data-a="accepte">Accepter</button>');
      if (u.statut === "en_attente") acts.push('<button class="btn no-btn" data-a="refuse">Refuser</button>');
      if (u.statut === "accepte") acts.push('<button class="btn ghost" data-a="refuse">Retirer l\'accès</button>');
      if (u.statut === "accepte") acts.push('<button class="btn ghost" data-a="admin">' + (u.est_admin ? "Retirer admin" : "Rendre admin") + "</button>");
      if (u.statut !== "en_attente") acts.push('<button class="btn ghost" data-a="suppr">Supprimer</button>');
    }
    return '<div class="adm-row" style="--c:' + c + '" data-id="' + esc(u.id) + '">' +
      '<div class="adm-who"><b>' + esc(u.pseudo) + (u.est_admin ? ' <span class="adm-tag" style="display:inline">admin</span>' : "") + (soi ? ' <span class="adm-tag" style="display:inline">toi</span>' : "") + "</b>" +
      "<span>" + esc(u.email) + "</span><span>Inscrit le " + esc(date(u.inscrit_le)) + " · dernière connexion : " + esc(date(u.derniere_connexion)) + "</span></div>" +
      '<div class="adm-acts">' + acts.join("") + "</div></div>";
  }

  function bloc(titre, liste, vide, badge) {
    return '<section class="adm-bloc"><h2>' + titre + (liste.length ? ' <span class="' + (badge ? "adm-badge" : "count") + '">' + liste.length + "</span>" : "") + "</h2>" +
      (liste.length ? '<div class="adm-list">' + liste.map(ligne).join("") + "</div>" : '<p class="empty">' + vide + "</p>") + "</section>";
  }

  function charger() {
    return rpc("admin_utilisateurs").then(function (us) {
      var f = function (s) { return us.filter(function (u) { return u.statut === s; }); };
      box.innerHTML = '<div class="err" id="adm-err" hidden></div>' +
        bloc("Demandes en attente", f("en_attente"), "Aucune demande pour l'instant.", true) +
        bloc("Comptes acceptés", f("accepte"), "Aucun compte.") +
        bloc("Comptes refusés", f("refuse"), "Aucun compte refusé.");
      box.querySelectorAll("[data-a]").forEach(function (b) { b.onclick = function () { agir(b); }; });
    });
  }

  function agir(b) {
    var row = b.closest(".adm-row");
    var id = row.dataset.id, a = b.dataset.a;
    var nom = row.querySelector("b").firstChild.textContent;
    var p;
    if (a === "suppr") {
      if (!confirm("Supprimer définitivement le compte de " + nom + " et toute sa progression ?")) return;
      p = rpc("admin_supprimer", { cible: id });
    } else if (a === "admin") {
      var devient = /Rendre/.test(b.textContent);
      if (devient && !confirm(nom + " pourra accepter, refuser et supprimer des comptes. Continuer ?")) return;
      p = rpc("admin_definir_admin", { cible: id, valeur: devient });
    } else {
      p = rpc("admin_definir_statut", { cible: id, nouveau: a });
    }
    row.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
    p.then(charger).catch(function (e) {
      var er = document.getElementById("adm-err");
      er.hidden = false;
      er.textContent = RV.errText(e);
      row.querySelectorAll("button").forEach(function (x) { x.disabled = false; });
    });
  }

  RV.getUser().then(function (user) {
    if (!user) { location.replace("/connexion?next=%2Fadmin"); return; }
    moi = user.id;
    return RV.getProfile(user).then(function (p) {
      if (!p.est_admin) { box.innerHTML = '<div class="err">Cette page est réservée aux admins.</div>'; return; }
      return charger();
    });
  }).catch(function (e) {
    box.innerHTML = '<div class="err">' + esc(RV.errText(e)) + "</div>";
  });
})();
