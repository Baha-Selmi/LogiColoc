/* ==========================================================================
   LogiColoc — main.js
   Fonctions communes à toutes les pages :
     - génération des cartes d'annonces
     - notifications (toasts Bootstrap)
     - gestion des clics sur les boutons « favori »
     - lien actif de la navbar, année du pied de page
     - page d'accueil : annonces à la une, recherche rapide, tuiles villes
     - page détail : affichage d'un logement (?id=N)
   Dépend de : bootstrap.bundle, data.js, favoris.js
   ========================================================================== */

"use strict";

/* Icônes Bootstrap Icons associées à chaque équipement */
const ICONES_EQUIPEMENTS = {
  "Wi-Fi": "bi-wifi",
  Climatisation: "bi-snow",
  Chauffage: "bi-thermometer-sun",
  "Machine à laver": "bi-droplet",
  "Cuisine équipée": "bi-egg-fried",
  "Cuisine partagée": "bi-egg-fried",
  Kitchenette: "bi-cup-hot",
  Ascenseur: "bi-arrow-down-up",
  Balcon: "bi-brightness-high",
  Terrasse: "bi-brightness-high",
  Parking: "bi-p-square",
  Concierge: "bi-person-badge",
};

/* --------------------------------------------------------------------------
   1. Carte d'annonce (réutilisée sur l'accueil, la liste et les favoris)
   -------------------------------------------------------------------------- */
function creerCarteAnnonce(annonce) {
  const favori = estFavori(annonce.id);
  const libelleChambres = `${annonce.chambres} chambre${annonce.chambres > 1 ? "s" : ""}`;

  return `
    <div class="col apparition">
      <article class="card carte-annonce h-100">
        <div class="carte-img">
          <img src="${annonce.images[0]}" alt="Photo : ${annonce.titre}" loading="lazy" width="900" height="600">
          <span class="badge badge-type">${annonce.type}</span>
          <button type="button" class="btn-favori ${favori ? "actif" : ""}"
                  data-favori="${annonce.id}" data-titre="${annonce.titre.replace(/"/g, "&quot;")}"
                  aria-pressed="${favori}"
                  aria-label="${favori ? "Retirer" : "Ajouter"} ${annonce.titre.replace(/"/g, "&quot;")} ${favori ? "des" : "aux"} favoris">
            <i class="bi ${favori ? "bi-heart-fill" : "bi-heart"}" aria-hidden="true"></i>
          </button>
        </div>
        <div class="card-body d-flex flex-column">
          <p class="carte-lieu"><i class="bi bi-geo-alt-fill" aria-hidden="true"></i> ${annonce.quartier}, ${annonce.ville}</p>
          <h3 class="h6 card-title">${annonce.titre}</h3>
          <ul class="carte-infos">
            <li><i class="bi bi-door-closed" aria-hidden="true"></i>${libelleChambres}</li>
            <li><i class="bi bi-arrows-fullscreen" aria-hidden="true"></i>${annonce.surface} m²</li>
            <li><i class="bi bi-people" aria-hidden="true"></i>${annonce.colocMax} pers. max</li>
          </ul>
          <div class="mt-auto d-flex justify-content-between align-items-center gap-2">
            <p class="carte-prix">${formatPrix(annonce.prix)} <small>/ mois</small></p>
            <a href="logement.html?id=${annonce.id}" class="btn btn-sm btn-outline-primary rounded-pill px-3">
              Voir<span class="visually-hidden"> le logement : ${annonce.titre}</span>
            </a>
          </div>
        </div>
      </article>
    </div>`;
}

/* --------------------------------------------------------------------------
   2. Notifications (toasts Bootstrap)
   type : "succes" | "info" | "erreur"
   -------------------------------------------------------------------------- */
function afficherToast(message, type = "succes") {
  // Création du conteneur de toasts la première fois
  let conteneur = document.getElementById("conteneur-toasts");
  if (!conteneur) {
    conteneur = document.createElement("div");
    conteneur.id = "conteneur-toasts";
    conteneur.className = "toast-container position-fixed bottom-0 end-0 p-3";
    conteneur.style.zIndex = "1100";
    document.body.appendChild(conteneur);
  }

  const styles = {
    succes: { classe: "text-bg-success", icone: "bi-check-circle-fill" },
    info: { classe: "text-bg-primary", icone: "bi-info-circle-fill" },
    erreur: { classe: "text-bg-danger", icone: "bi-exclamation-triangle-fill" },
  };
  const style = styles[type] || styles.succes;

  const toast = document.createElement("div");
  toast.className = `toast align-items-center border-0 ${style.classe}`;
  toast.setAttribute("role", type === "erreur" ? "alert" : "status");
  toast.setAttribute("aria-live", type === "erreur" ? "assertive" : "polite");
  toast.setAttribute("aria-atomic", "true");
  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body"><i class="bi ${style.icone} me-2" aria-hidden="true"></i>${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Fermer"></button>
    </div>`;
  conteneur.appendChild(toast);

  const instance = new bootstrap.Toast(toast, { delay: 3000 });
  instance.show();
  // Nettoyage du DOM une fois le toast masqué
  toast.addEventListener("hidden.bs.toast", () => toast.remove());
}

/* --------------------------------------------------------------------------
   3. Clics sur les boutons favori (délégation d'événement :
      fonctionne aussi pour les cartes générées dynamiquement)
   -------------------------------------------------------------------------- */
document.addEventListener("click", (evenement) => {
  const bouton = evenement.target.closest("[data-favori]");
  if (!bouton) return;

  const id = Number(bouton.dataset.favori);
  const ajoute = basculerFavori(id);
  majBoutonsFavori(id);

  // Petite animation du cœur
  bouton.classList.remove("anime");
  void bouton.offsetWidth;
  bouton.classList.add("anime");

  const titre = trouverAnnonce(id).titre;
  afficherToast(
    ajoute ? `« ${titre} » a été ajouté à vos favoris.` : `« ${titre} » a été retiré de vos favoris.`,
    ajoute ? "succes" : "info"
  );
});

/* Image de secours si une photo ne se charge pas (écoute en phase de capture,
   car l'événement « error » des images ne remonte pas). */
document.addEventListener(
  "error",
  (evenement) => {
    const image = evenement.target;
    if (image.tagName === "IMG" && image.src !== IMAGE_SECOURS) {
      image.src = IMAGE_SECOURS;
    }
  },
  true
);

/* --------------------------------------------------------------------------
   4. Éléments communs : lien actif, année, listes de villes
   -------------------------------------------------------------------------- */
function marquerLienActif() {
  let page = window.location.pathname.split("/").pop() || "index.html";
  if (page === "logement.html") page = "annonces.html"; // le détail dépend des annonces

  document.querySelectorAll(".navbar-lc .nav-link").forEach((lien) => {
    if (lien.getAttribute("href") === page) {
      lien.classList.add("active");
      lien.setAttribute("aria-current", "page");
    }
  });
}

/* Remplit les listes déroulantes marquées data-villes avec les villes */
function remplirListesVilles() {
  document.querySelectorAll("select[data-villes]").forEach((liste) => {
    VILLES.forEach((ville) => liste.add(new Option(ville, ville)));
  });
}

/* --------------------------------------------------------------------------
   5. Page d'accueil
   -------------------------------------------------------------------------- */
function initAccueil() {
  // Annonces à la une
  const conteneurUne = document.getElementById("annonces-une");
  if (conteneurUne) {
    conteneurUne.innerHTML = ANNONCES.filter((a) => a.aLaUne).map(creerCarteAnnonce).join("");
  }

  // Tuiles des villes avec le nombre d'annonces et le prix minimum
  const conteneurVilles = document.getElementById("tuiles-villes");
  if (conteneurVilles) {
    conteneurVilles.innerHTML = VILLES.map((ville) => {
      const annoncesVille = ANNONCES.filter((a) => a.ville === ville);
      const prixMin = Math.min(...annoncesVille.map((a) => a.prix));
      return `
        <div class="col">
          <a class="tuile-ville" href="annonces.html?ville=${encodeURIComponent(ville)}">
            <i class="bi bi-buildings" aria-hidden="true"></i>
            <strong>${ville}</strong>
            <small>${annoncesVille.length} annonces · dès ${formatPrix(prixMin)}</small>
          </a>
        </div>`;
    }).join("");
  }

  // Chiffres clés du hero
  const nbAnnonces = document.getElementById("chiffre-annonces");
  if (nbAnnonces) nbAnnonces.textContent = ANNONCES.length;
  const prixMini = document.getElementById("chiffre-prix-min");
  if (prixMini) prixMini.textContent = formatPrix(Math.min(...ANNONCES.map((a) => a.prix)));

  // Recherche rapide : redirige vers annonces.html avec les critères dans l'URL
  const formulaire = document.getElementById("form-recherche");
  if (formulaire) {
    formulaire.addEventListener("submit", (evenement) => {
      evenement.preventDefault();
      const parametres = new URLSearchParams();
      const ville = formulaire.elements["ville"].value;
      const budget = formulaire.elements["budget"].value;
      const chambres = formulaire.elements["chambres"].value;
      if (ville) parametres.set("ville", ville);
      if (budget) parametres.set("budget", budget);
      if (chambres) parametres.set("chambres", chambres);
      const requete = parametres.toString();
      window.location.href = "annonces.html" + (requete ? "?" + requete : "");
    });
  }
}

/* --------------------------------------------------------------------------
   6. Page détail d'un logement (logement.html?id=N)
   -------------------------------------------------------------------------- */
function initDetailLogement() {
  const conteneur = document.getElementById("detail-logement");
  if (!conteneur) return;

  const id = new URLSearchParams(window.location.search).get("id");
  const annonce = trouverAnnonce(id);
  const titrePage = document.getElementById("titre-logement");
  const sousTitre = document.getElementById("lieu-logement");
  const filAriane = document.getElementById("fil-ariane-actuel");

  // Identifiant absent ou inconnu : message d'erreur clair
  if (!annonce) {
    titrePage.textContent = "Logement introuvable";
    sousTitre.textContent = "Cette annonce n'existe pas ou a été retirée.";
    filAriane.textContent = "Introuvable";
    conteneur.innerHTML = `
      <div class="etat-vide">
        <i class="bi bi-house-x" aria-hidden="true"></i>
        <h2 class="h4 mt-3">Oups, ce logement est introuvable</h2>
        <p class="text-muted-lc">Le lien est peut-être incorrect. Parcourez nos annonces disponibles.</p>
        <a href="annonces.html" class="btn btn-primary rounded-pill px-4">Voir toutes les annonces</a>
      </div>`;
    return;
  }

  // En-tête de page
  document.title = `${annonce.titre} — LogiColoc`;
  titrePage.textContent = annonce.titre;
  sousTitre.innerHTML = `<i class="bi bi-geo-alt-fill" aria-hidden="true"></i> ${annonce.quartier}, ${annonce.ville} · ${annonce.proche}`;
  filAriane.textContent = annonce.titre;

  const favori = estFavori(annonce.id);
  const partMin = annonce.prix / annonce.colocMax;

  // Carrousel Bootstrap : indicateurs + diapositives
  const indicateurs = annonce.images
    .map(
      (_, i) => `<button type="button" data-bs-target="#carrousel-logement" data-bs-slide-to="${i}"
        ${i === 0 ? 'class="active" aria-current="true"' : ""} aria-label="Photo ${i + 1}"></button>`
    )
    .join("");
  const diapositives = annonce.images
    .map(
      (src, i) => `
      <div class="carousel-item ${i === 0 ? "active" : ""}">
        <img src="${src}" class="d-block" alt="${annonce.titre} — photo ${i + 1} sur ${annonce.images.length}" width="900" height="600">
      </div>`
    )
    .join("");

  const equipements = annonce.equipements
    .map((e) => `<li><i class="bi ${ICONES_EQUIPEMENTS[e] || "bi-check2-circle"}" aria-hidden="true"></i>${e}</li>`)
    .join("");

  conteneur.innerHTML = `
    <div class="row g-4 g-lg-5">
      <div class="col-lg-8">
        <div id="carrousel-logement" class="carousel slide carrousel-logement mb-4" data-bs-ride="carousel" aria-label="Photos du logement">
          <div class="carousel-indicators">${indicateurs}</div>
          <div class="carousel-inner">${diapositives}</div>
          <button class="carousel-control-prev" type="button" data-bs-target="#carrousel-logement" data-bs-slide="prev">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Photo précédente</span>
          </button>
          <button class="carousel-control-next" type="button" data-bs-target="#carrousel-logement" data-bs-slide="next">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Photo suivante</span>
          </button>
        </div>

        <section aria-labelledby="titre-caracteristiques" class="mb-4">
          <h2 id="titre-caracteristiques" class="h4 mb-3">Caractéristiques</h2>
          <div class="caracteristiques">
            <div class="caracteristique"><i class="bi bi-house" aria-hidden="true"></i><strong>${annonce.type}</strong><span>Type</span></div>
            <div class="caracteristique"><i class="bi bi-door-closed" aria-hidden="true"></i><strong>${annonce.chambres}</strong><span>Chambre(s)</span></div>
            <div class="caracteristique"><i class="bi bi-arrows-fullscreen" aria-hidden="true"></i><strong>${annonce.surface} m²</strong><span>Surface</span></div>
            <div class="caracteristique"><i class="bi bi-people" aria-hidden="true"></i><strong>${annonce.colocMax}</strong><span>Occupants max</span></div>
            <div class="caracteristique"><i class="bi bi-lamp" aria-hidden="true"></i><strong>${annonce.meuble ? "Oui" : "Non"}</strong><span>Meublé</span></div>
          </div>
        </section>

        <section aria-labelledby="titre-description" class="mb-4">
          <h2 id="titre-description" class="h4 mb-3">Description</h2>
          <p>${annonce.description}</p>
        </section>

        <section aria-labelledby="titre-equipements">
          <h2 id="titre-equipements" class="h4 mb-3">Équipements</h2>
          <ul class="liste-equipements">${equipements}</ul>
        </section>
      </div>

      <aside class="col-lg-4" aria-label="Prix et actions">
        <div class="carte-prix-detail">
          <p class="prix-detail mb-1">${formatPrix(annonce.prix)} <small>/ mois</small></p>
          <p class="text-muted-lc small mb-3">
            Soit environ <strong>${formatPrix(partMin)}</strong> par personne à ${annonce.colocMax}
            ${annonce.colocMax > 1 ? "colocataires" : "occupant"} (hors charges).
          </p>
          <div class="d-grid gap-2">
            <button type="button" class="btn btn-outline-primary rounded-pill btn-favori-detail ${favori ? "actif" : ""}"
                    data-favori="${annonce.id}" aria-pressed="${favori}">
              <i class="bi ${favori ? "bi-heart-fill" : "bi-heart"}" aria-hidden="true"></i>
              <span class="libelle-favori">${favori ? "Retirer des favoris" : "Ajouter aux favoris"}</span>
            </button>
            <a href="simulateur.html?loyer=${annonce.prix}&colocs=${Math.max(2, annonce.colocMax)}" class="btn btn-primary rounded-pill">
              <i class="bi bi-calculator" aria-hidden="true"></i> Simuler le partage
            </a>
            <a href="contact.html?annonce=${annonce.id}" class="btn btn-accent rounded-pill">
              <i class="bi bi-envelope" aria-hidden="true"></i> Contacter le propriétaire
            </a>
          </div>
          <hr>
          <ul class="list-unstyled small mb-0 text-muted-lc">
            <li class="mb-1"><i class="bi bi-geo-alt text-primary me-1" aria-hidden="true"></i>${annonce.proche}</li>
            <li><i class="bi bi-shield-check text-primary me-1" aria-hidden="true"></i>Annonce vérifiée par LogiColoc</li>
          </ul>
        </div>
      </aside>
    </div>`;

  // Logements similaires : même ville, hors annonce courante (3 maximum)
  const similaires = ANNONCES.filter((a) => a.ville === annonce.ville && a.id !== annonce.id).slice(0, 3);
  const conteneurSimilaires = document.getElementById("logements-similaires");
  if (conteneurSimilaires && similaires.length) {
    conteneurSimilaires.innerHTML = similaires.map(creerCarteAnnonce).join("");
    document.getElementById("section-similaires").classList.remove("d-none");
    document.getElementById("ville-similaires").textContent = annonce.ville;
  }
}

/* --------------------------------------------------------------------------
   7. Initialisation générale
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  marquerLienActif();
  remplirListesVilles();

  const annee = document.getElementById("annee");
  if (annee) annee.textContent = new Date().getFullYear();

  initAccueil();
  initDetailLogement();
});
