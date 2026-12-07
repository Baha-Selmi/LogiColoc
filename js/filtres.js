/* ==========================================================================
   LogiColoc — filtres.js
   Filtres combinés de la page annonces.html :
   ville + budget maximum + nombre de chambres (+ tri par prix).
   Les critères peuvent aussi arriver par l'URL depuis la recherche rapide
   de l'accueil (ex. : annonces.html?ville=Sousse&budget=500&chambres=2).
   Dépend de : data.js, favoris.js, main.js (creerCarteAnnonce)
   ========================================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const formulaire = document.getElementById("form-filtres");
  if (!formulaire) return;

  /* Références vers les éléments de la page */
  const champVille = document.getElementById("filtre-ville");
  const champBudget = document.getElementById("filtre-budget");
  const champChambres = document.getElementById("filtre-chambres");
  const champTri = document.getElementById("filtre-tri");
  const affichageBudget = document.getElementById("valeur-budget");
  const liste = document.getElementById("liste-annonces");
  const compteur = document.getElementById("compteur-resultats");
  const aucunResultat = document.getElementById("aucun-resultat");
  const boutonReinitialiser = document.getElementById("btn-reinitialiser");

  /* Applique les critères présents dans l'URL (venant de l'accueil) */
  function lireCriteresUrl() {
    const parametres = new URLSearchParams(window.location.search);

    const ville = parametres.get("ville");
    if (ville && VILLES.includes(ville)) champVille.value = ville;

    const budget = Number(parametres.get("budget"));
    if (budget > 0) {
      // On borne la valeur entre le minimum et le maximum du curseur
      const min = Number(champBudget.min);
      const max = Number(champBudget.max);
      champBudget.value = Math.min(Math.max(budget, min), max);
    }

    const chambres = parametres.get("chambres");
    if (["1", "2", "3"].includes(chambres)) champChambres.value = chambres;
  }

  /* Filtre les annonces selon tous les critères puis les affiche */
  function appliquerFiltres() {
    const ville = champVille.value;
    const budgetMax = Number(champBudget.value);
    const chambres = Number(champChambres.value); // 0 = toutes
    const tri = champTri.value;

    affichageBudget.textContent = formatPrix(budgetMax);

    // Filtres combinés : une annonce doit respecter TOUS les critères
    let resultats = ANNONCES.filter((annonce) => {
      const okVille = !ville || annonce.ville === ville;
      const okBudget = annonce.prix <= budgetMax;
      const okChambres = !chambres || (chambres === 3 ? annonce.chambres >= 3 : annonce.chambres === chambres);
      return okVille && okBudget && okChambres;
    });

    // Tri (sur une copie, pour ne pas modifier le tableau d'origine)
    if (tri === "prix-asc") resultats = [...resultats].sort((a, b) => a.prix - b.prix);
    if (tri === "prix-desc") resultats = [...resultats].sort((a, b) => b.prix - a.prix);

    // Affichage des cartes
    liste.innerHTML = resultats.map(creerCarteAnnonce).join("");

    // Compteur de résultats (accordé au singulier / pluriel)
    const n = resultats.length;
    compteur.innerHTML =
      n === 0
        ? "<strong>Aucun</strong> logement trouvé"
        : `<strong>${n}</strong> logement${n > 1 ? "s" : ""} trouvé${n > 1 ? "s" : ""}`;

    // Message « aucun résultat »
    aucunResultat.classList.toggle("d-none", n > 0);
    liste.classList.toggle("d-none", n === 0);
  }

  /* Mise à jour en direct à chaque modification d'un filtre */
  formulaire.addEventListener("input", appliquerFiltres);
  formulaire.addEventListener("change", appliquerFiltres);
  formulaire.addEventListener("submit", (e) => e.preventDefault());

  /* Bouton « Réinitialiser » du formulaire : l'événement reset a lieu AVANT
     la remise à zéro des champs, d'où le setTimeout. On nettoie aussi l'URL. */
  formulaire.addEventListener("reset", () => {
    setTimeout(() => {
      history.replaceState(null, "", window.location.pathname);
      appliquerFiltres();
    }, 0);
  });

  /* Bouton du message « aucun résultat » */
  boutonReinitialiser.addEventListener("click", () => formulaire.reset());

  /* Premier affichage */
  lireCriteresUrl();
  appliquerFiltres();
});
