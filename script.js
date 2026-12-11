const boutonsMenu = document.querySelectorAll(".lien-menu");
const sections = document.querySelectorAll(".onglet");
const navigation = document.querySelector(".navigation");
const boutonMenu = document.querySelector(".menu-toggle");
const idsSections = new Set(Array.from(sections, function (section) {
  return section.id;
}));

function afficherOnglet(id) {
  if (!idsSections.has(id)) {
    id = "accueil";
  }

  sections.forEach(function (section) {
    section.classList.toggle("active", section.id === id);
  });

  boutonsMenu.forEach(function (bouton) {
    const actif = bouton.dataset.onglet === id;
    bouton.classList.toggle("actif", actif);
    if (actif) {
      bouton.setAttribute("aria-current", "page");
    } else {
      bouton.removeAttribute("aria-current");
    }
  });

  navigation.classList.remove("open");
  boutonMenu.setAttribute("aria-expanded", "false");
  boutonMenu.setAttribute("aria-label", "Ouvrir le menu");
}

function afficherDepuisAdresse() {
  const id = window.location.hash.slice(1);
  afficherOnglet(idsSections.has(id) ? id : "accueil");
}

boutonsMenu.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    const id = bouton.dataset.onglet;
    if (!idsSections.has(id)) {
      return;
    }
    window.history.pushState(null, "", "#" + id);
    afficherOnglet(id);
  });
});

document.querySelectorAll("[data-destination]").forEach(function (bouton) {
  bouton.addEventListener("click", function (event) {
    event.preventDefault();
    const id = bouton.dataset.destination;
    if (!idsSections.has(id)) {
      return;
    }
    window.history.pushState(null, "", "#" + id);
    afficherOnglet(id);
  });
});

boutonMenu.addEventListener("click", function () {
  const ouvert = navigation.classList.toggle("open");
  boutonMenu.setAttribute("aria-expanded", String(ouvert));
  boutonMenu.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
});

window.addEventListener("popstate", afficherDepuisAdresse);
window.addEventListener("hashchange", afficherDepuisAdresse);
document.getElementById("annee").textContent = new Date().getFullYear();

const zoneVeille = document.getElementById("liste-veille");
for (let index = 1; index <= 3; index += 1) {
  const emplacement = document.createElement("article");
  emplacement.className = "veille-slot";
  const titre = document.createElement("strong");
  titre.textContent = "Article " + String(index).padStart(2, "0") + " à ajouter";
  const details = document.createElement("span");
  details.textContent = "Prévoir la date, la source, le lien, un résumé personnel et l’intérêt pour le métier.";
  emplacement.append(titre, details);
  zoneVeille.appendChild(emplacement);
}

afficherDepuisAdresse();
