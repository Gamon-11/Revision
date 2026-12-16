/* Page connexion : se connecter, créer un compte (email + mot de passe + pseudo), mot de passe oublié. */
(function () {
  "use strict";
  var RV = window.RV, esc = RV.esc;
  var box = document.getElementById("auth");
  var titre = document.getElementById("titre");
  var qs = new URLSearchParams(location.search);
  var next = qs.get("next") || "/";
  if (!/^\/(?!\/)/.test(next)) next = "/"; // seulement une page de ce site
  var recovery = /type=recovery/.test(location.hash) || qs.get("mode") === "reset";

  function go() { location.href = next; }

  // après connexion : on n'entre que si un admin a accepté le compte
  function entrer(user) {
    return RV.getProfile(user).then(function (p) {
      if (p.statut === "accepte") return go();
      connected(user, p);
    });
  }

  function field(name, lbl, type, extra, hint) {
    return '<label>' + lbl + (hint ? " <small>" + hint + "</small>" : "") +
      '<input name="' + name + '" type="' + type + '" ' + (extra || "") + "></label>";
  }

  function form(mode) {
    titre.textContent = { login: "Connexion", signup: "Créer un compte", forgot: "Mot de passe oublié", reset: "Nouveau mot de passe" }[mode];
    var tabs = mode === "login" || mode === "signup"
      ? '<div class="tabs" role="tablist"><button type="button" role="tab" data-m="login" aria-selected="' + (mode === "login") + '">Se connecter</button>' +
        '<button type="button" role="tab" data-m="signup" aria-selected="' + (mode === "signup") + '">Créer un compte</button></div>'
      : "";
    var f = "";
    if (mode === "signup") f += field("pseudo", "Pseudo", "text", 'required maxlength="30" autocomplete="nickname"', "affiché sur ton tableau");
    if (mode !== "reset") f += field("email", "Email", "email", 'required autocomplete="email"');
    if (mode !== "forgot") f += field("password", mode === "reset" ? "Nouveau mot de passe" : "Mot de passe", "password",
      'required autocomplete="' + (mode === "login" ? "current-password" : "new-password") + '"');
    var btn = { login: "Se connecter", signup: "Créer mon compte", forgot: "Recevoir un lien par email", reset: "Enregistrer" }[mode];
    var after = mode === "login" ? '<button type="button" class="linkish" data-m="forgot">Mot de passe oublié ?</button>'
      : mode === "forgot" ? '<button type="button" class="linkish" data-m="login">← Retour à la connexion</button>' : "";
    box.innerHTML = tabs + '<form class="form" novalidate>' + f + '<button class="btn" type="submit">' + btn + "</button>" + after +
      '<div class="msg" aria-live="polite"></div></form>';
    box.querySelectorAll("[data-m]").forEach(function (b) { b.onclick = function () { form(b.dataset.m); }; });
    var first = box.querySelector("input");
    if (first) first.focus();
    var fm = box.querySelector("form");
    fm.onsubmit = function (e) {
      e.preventDefault();
      var v = {};
      fm.querySelectorAll("input").forEach(function (i) { v[i.name] = i.name === "password" ? i.value : i.value.trim(); });
      var msg = fm.querySelector(".msg");
      function show(cls, t) { msg.className = "msg " + cls; msg.innerHTML = t; }
      if (mode === "signup" && !v.pseudo) return show("err", "Choisis un pseudo.");
      if (mode !== "reset" && !/^\S+@\S+\.\S+$/.test(v.email || "")) return show("err", "Entre une adresse email valide.");
      if (mode !== "forgot" && !v.password) return show("err", "Entre un mot de passe.");
      var sub = fm.querySelector("button[type=submit]");
      sub.disabled = true;
      RV.client().then(function (sb) {
        if (mode === "login") {
          return sb.auth.signInWithPassword({ email: v.email, password: v.password }).then(function (r) {
            if (r.error) throw r.error;
            return entrer(r.data.user);
          });
        }
        if (mode === "signup") {
          return sb.auth.signUp({
            email: v.email, password: v.password,
            options: { data: { pseudo: v.pseudo }, emailRedirectTo: location.origin + "/connexion?next=" + encodeURIComponent(next) }
          }).then(function (r) {
            if (r.error) throw r.error;
            if (r.data.session) return entrer(r.data.user);
            // confirmation d'email activée dans Supabase
            show("ok", "Compte créé. Ouvre le mail de confirmation envoyé à <strong>" + esc(v.email) + "</strong> puis clique sur le lien (pense aux spams). Un admin devra ensuite valider ton compte.");
          });
        }
        if (mode === "forgot") {
          return sb.auth.resetPasswordForEmail(v.email, { redirectTo: location.origin + "/connexion?mode=reset" }).then(function (r) {
            if (r.error) throw r.error;
            show("ok", "Si un compte existe pour cette adresse, un lien vient d'être envoyé. Ouvre-le pour choisir un nouveau mot de passe.");
          });
        }
        if (mode === "reset") {
          return sb.auth.updateUser({ password: v.password }).then(function (r) {
            if (r.error) throw r.error;
            history.replaceState(null, "", "/connexion");
            show("ok", "Mot de passe changé. Redirection…");
            setTimeout(function () { location.href = "/revision"; }, 1200);
          });
        }
      }).catch(function (er) {
        show("err", esc(RV.errText(er)));
      }).then(function () { sub.disabled = false; });
    };
  }

  function connected(user, profile) {
    titre.textContent = "Bonjour " + profile.pseudo;
    if (profile.statut !== "accepte") {
      var refuse = profile.statut === "refuse";
      box.innerHTML = '<div class="form"><p style="margin:0">' + (refuse
        ? "Ta demande d'accès pour <strong>" + esc(user.email) + "</strong> a été refusée."
        : "Ton compte <strong>" + esc(user.email) + "</strong> est créé. Il attend la validation d'un admin : tu pourras entrer dès qu'il sera accepté.") +
        "</p>" + (refuse ? "" : '<button type="button" class="btn" id="recheck">Vérifier à nouveau</button>') +
        '<button type="button" class="btn ghost" id="out">Se déconnecter</button><div class="msg" aria-live="polite"></div></div>';
      var rc = document.getElementById("recheck");
      if (rc) rc.onclick = function () {
        rc.disabled = true;
        entrer(user).catch(function (e) { box.querySelector(".msg").className = "msg err"; box.querySelector(".msg").textContent = RV.errText(e); })
          .then(function () { var m = box.querySelector(".msg"); if (m && !m.textContent) m.textContent = "Toujours en attente."; rc.disabled = false; });
      };
      document.getElementById("out").onclick = function () { RV.signOut().then(function () { form("login"); }); };
      return;
    }
    box.innerHTML = '<div class="form"><p style="margin:0">Tu es connecté·e avec <strong>' + esc(user.email) + "</strong>.</p>" +
      '<a class="btn" style="text-align:center;text-decoration:none" href="' + esc(next) + '">Continuer →</a>' +
      '<button type="button" class="btn ghost" id="out">Se déconnecter</button></div>';
    document.getElementById("out").onclick = function () { RV.signOut().then(function () { form("login"); }); };
  }

  RV.client().then(function (sb) {
    sb.auth.onAuthStateChange(function (ev) {
      if (ev === "PASSWORD_RECOVERY") { recovery = true; setTimeout(function () { form("reset"); }, 0); }
    });
    return RV.getUser();
  }).then(function (user) {
    if (recovery && user) return form("reset");
    if (!user) return form(qs.get("mode") === "signup" ? "signup" : "login");
    return RV.getProfile(user).then(function (p) { connected(user, p); });
  }).catch(function (e) {
    box.innerHTML = '<div class="err">' + esc(RV.errText(e)) + "</div>";
  });
})();
