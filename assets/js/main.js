/* NakamaHub — scripts communs */
(function () {
  "use strict";

  // Menu mobile
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("nav.main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Marque le lien actif dans la navigation
  var path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav.main-nav a").forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === path) {
      link.classList.add("active");
    }
  });

  // Année automatique dans le pied de page
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Formulaire de contact (site statique : ouvre le client mail pré-rempli)
  var form = document.querySelector("form.contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector("#name").value.trim();
      var email = form.querySelector("#email").value.trim();
      var subject = form.querySelector("#subject").value.trim();
      var message = form.querySelector("#message").value.trim();
      var status = form.querySelector(".form-status");

      if (!name || !email || !message) {
        if (status) {
          status.style.display = "block";
          status.textContent = "Merci de remplir tous les champs obligatoires.";
        }
        return;
      }

      var body = "Nom : " + name + "\nE-mail : " + email + "\n\n" + message;
      var mailto =
        "mailto:contact@nakamahub.com?subject=" +
        encodeURIComponent("[NakamaHub] " + (subject || "Nouveau message")) +
        "&body=" +
        encodeURIComponent(body);

      if (status) {
        status.style.display = "block";
        status.textContent = "Ouverture de ton logiciel de messagerie…";
      }
      window.location.href = mailto;
    });
  }
})();
