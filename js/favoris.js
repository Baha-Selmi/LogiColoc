/* ==========================================================================
   LogiColoc — favoris.js
   Gestion des favoris avec le localStorage du navigateur :
   lecture, ajout/retrait, compteur dans la navbar et page « Mes favoris ».
   Dépend de : data.js (ANNONCES, trouverAnnonce)
   ========================================================================== */

"use strict";

/* Clé utilisée pour stocker la liste des favoris */
const CLE_FAVORIS = "logicoloc_favoris";

/* Lit la liste des identifiants favoris (tableau de nombres).
   Le try/catch protège contre un contenu corrompu ou un localStorage bloqué. */
function lireFavoris() {
  try {
    const brut = localStorage.getItem(CLE_FAVORIS);
    const liste = brut ? JSON.parse(brut) : [];
    // On ne garde que les identifiants qui existent encore dans les données
    return Array.isArray(liste) ? liste.filter((id) => trouverAnnonce(id)) : [];
  } catch (erreur) {
    console.warn("Impossible de lire les favoris :", erreur);
    return [];
  }
}

/* Enregistre la liste des favoris puis met à jour l'affichage */
function enregistrerFavoris(liste) {
  try {
    localStorage.setItem(CLE_FAVORIS, JSON.stringify(liste));
  } catch (erreur) {
    console.warn("Impossible d'enregistrer les favoris :", erreur);
  }
  majCompteurFavoris(true);
  // Événement personnalisé : permet aux autres scripts de réagir au changement
  document.dispatchEvent(new CustomEvent("favoris:change", { detail: { liste } }));
}

/* Indique si une annonce est en favori */
function estFavori(id) {
  return lireFavoris().includes(Number(id));
}

/* Ajoute ou retire une annonce des favoris.
   Retourne true si l'annonce vient d'être ajoutée, false si elle a été retirée. */
function basculerFavori(id) {
  id = Number(id);
  const liste = lireFavoris();
  const position = liste.indexOf(id);
  let ajoute;

  if (position === -1) {
    liste.push(id);
    ajoute = true;
  } else {
    liste.splice(position, 1);
    ajoute = false;
  }

  enregistrerFavoris(liste);
  return ajoute;
}

/* Vide complètement la liste des favoris */
function viderFavoris() {
  enregistrerFavoris([]);
}

/* Met à jour tous les badges compteurs de la navbar.
   anime = true : petite animation « pulse » pour attirer l'œil. */
function majCompteurFavoris(anime = false) {
  const total = lireFavoris().length;

  document.querySelectorAll(".compteur-favoris").forEach((badge) => {
    badge.textContent = total;
    badge.setAttribute("aria-label", `${total} favori${total > 1 ? "s" : ""}`);

    if (anime) {
      badge.classList.remove("anime");
      void badge.offsetWidth; // force le navigateur à relancer l'animation
      badge.classList.add("anime");
    }
  });
}

/* Synchronise l'apparence de tous les boutons « favori » d'une annonce
   (cartes et bouton de la page détail) avec l'état réel. */
function majBoutonsFavori(id) {
  const actif = estFavori(id);

  document.querySelectorAll(`[data-favori="${id}"]`).forEach((bouton) => {
    bouton.classList.toggle("actif", actif);
    bouton.setAttribute("aria-pressed", String(actif));

    const icone = bouton.querySelector("i");
    if (icone) {
      icone.className = actif ? "bi bi-heart-fill" : "bi bi-heart";
    }

    // Bouton de la page détail : on met aussi à jour le texte
    const libelle = bouton.querySelector(".libelle-favori");
    if (libelle) {
      libelle.textContent = actif ? "Retirer des favoris" : "Ajouter aux favoris";
    } else {
      const titre = bouton.dataset.titre || "cette annonce";
      bouton.setAttribute("aria-label", actif ? `Retirer ${titre} des favoris` : `Ajouter ${titre} aux favoris`);
    }
  });
}

/* --------------------------------------------------------------------------
   Page favoris.html : affiche les annonces sauvegardées
   -------------------------------------------------------------------------- */
function afficherPageFavoris() {
  const conteneur = document.getElementById("liste-favoris");
  if (!conteneur) return; // on n'est pas sur la page des favoris

  const etatVide = document.getElementById("favoris-vide");
  const barre = document.getElementById("barre-favoris");
  const compteur = document.getElementById("nombre-favoris");
  const annonces = lireFavoris().map(trouverAnnonce);

  conteneur.innerHTML = annonces.map(creerCarteAnnonce).join("");
  compteur.textContent = annonces.length;

  const vide = annonces.length === 0;
  etatVide.classList.toggle("d-none", !vide);
  barre.classList.toggle("d-none", vide);
}

/* Initialisation au chargement de la page */
document.addEventListener("DOMContentLoaded", () => {
  majCompteurFavoris();
  afficherPageFavoris();

  // Bouton « Tout supprimer » de la page favoris (avec confirmation par modal)
  const boutonConfirmerVider = document.getElementById("confirmer-vider");
  if (boutonConfirmerVider) {
    boutonConfirmerVider.addEventListener("click", () => {
      viderFavoris();
      bootstrap.Modal.getOrCreateInstance(document.getElementById("modal-vider")).hide();
      afficherToast("Tous vos favoris ont été supprimés.", "info");
    });
  }

  // Sur la page favoris, on rafraîchit la liste quand un favori est retiré
  document.addEventListener("favoris:change", afficherPageFavoris);

  // Synchronisation entre plusieurs onglets ouverts
  window.addEventListener("storage", (evenement) => {
    if (evenement.key === CLE_FAVORIS) {
      majCompteurFavoris();
      afficherPageFavoris();
      document.querySelectorAll("[data-favori]").forEach((b) => majBoutonsFavori(b.dataset.favori));
    }
  });
});
