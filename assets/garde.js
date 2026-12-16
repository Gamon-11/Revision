/* Révisions : connexion obligatoire.
 *
 * À mettre tout en haut du <head> de chaque page : <script src="/assets/garde.js"></script>
 * La page reste cachée tant qu'on n'a pas vérifié que la personne est connectée ET que son
 * compte a été accepté par un admin. Sinon, direction /connexion.
 * Pages libres : /connexion et la page 404.
 *
 * Limite : le site est statique, donc ce contrôle se fait dans le navigateur. Il cache les pages,
 * mais quelqu'un qui connaît l'adresse exacte d'un fichier (.md, .html) peut encore le télécharger.
 * Les données personnelles (progression, liste des comptes), elles, sont protégées par la base.
 */
(function () {
  "use strict";
  var path = location.pathname;
  if (/^\/(connexion|404)(\.html)?\/?$/.test(path)) return;

  var CLE_SESSION = "sb-ujyiqesrsugidqmqlrwb-auth-token"; // nom utilisé par supabase-js pour ce projet
  var ADMIN = /^\/admin(\.html)?\/?$/.test(path);
  var de = document.documentElement;

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function versConnexion() {
    var ici = path + location.search + location.hash;
    location.replace("/connexion" + (ici && ici !== "/" ? "?next=" + encodeURIComponent(ici) : ""));
  }

  // dans un atelier intégré à une fiche (iframe), c'est la page parente qui contrôle
  var integre = false;
  try { integre = window.top !== window.self && window.top.location.origin === location.origin; } catch (e) {}

  if (!get(CLE_SESSION)) { if (!integre) { cacher(); versConnexion(); } return; }

  var dejaOk = get("rv-statut") === "accepte" && (!ADMIN || get("rv-admin") === "1");
  if (!dejaOk) cacher();

  function cacher() {
    var st = document.createElement("style");
    st.id = "rv-garde";
    st.textContent = "body{visibility:hidden!important}";
    (document.head || de).appendChild(st);
  }
  function montrer() {
    var st = document.getElementById("rv-garde");
    if (st) st.remove();
  }

  function chargerRV() {
    if (window.RV && window.RV.client) return Promise.resolve(window.RV);
    return new Promise(function (ok, ko) {
      var s = document.createElement("script");
      s.src = "/assets/srs.js";
      s.onload = function () { ok(window.RV); };
      s.onerror = ko;
      document.head.appendChild(s);
    });
  }

  function verifier() {
    var RV;
    chargerRV().then(function (rv) {
      RV = rv;
      return RV.getUser();
    }).then(function (user) {
      if (!user) { try { localStorage.removeItem("rv-statut"); localStorage.removeItem("rv-admin"); } catch (e) {} return versConnexion(); }
      return RV.getProfile(user).then(function (p) {
        if (p.statut !== "accepte") return location.replace("/connexion");
        if (ADMIN && !p.est_admin) return location.replace("/");
        montrer();
      });
    }).catch(function () {
      // pas de réseau : on garde la page si on l'avait déjà validée, sinon on renvoie vers la connexion
      if (dejaOk) montrer(); else versConnexion();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", verifier);
  else verifier();
})();
