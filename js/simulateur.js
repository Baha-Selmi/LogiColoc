/* ==========================================================================
   LogiColoc — simulateur.js
   Simulateur de partage du loyer et des charges entre colocataires.
   Le résultat est recalculé en direct à chaque saisie (événement « input »).
   Paramètres d'URL acceptés (depuis la page détail) : ?loyer=900&colocs=3
   Dépend de : data.js (formatPrix)
   ========================================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const formulaire = document.getElementById("form-simulateur");
  if (!formulaire) return;

  /* Bornes et valeurs par défaut */
  const MIN_COLOCS = 2;
  const MAX_COLOCS = 8;
  const MOIS_ANNEE_UNIVERSITAIRE = 10;
  const DEFAUTS = { loyer: 900, eau: 20, elec: 60, internet: 45, colocs: 3 };

  /* Champs de saisie */
  const champs = {
    loyer: document.getElementById("sim-loyer"),
    eau: document.getElementById("sim-eau"),
    elec: document.getElementById("sim-elec"),
    internet: document.getElementById("sim-internet"),
  };
  const sortieColocs = document.getElementById("sim-colocs");
  const boutonMoins = document.getElementById("moins-colocs");
  const boutonPlus = document.getElementById("plus-colocs");

  /* Zones de résultat */
  const res = {
    part: document.getElementById("res-part"),
    loyerPers: document.getElementById("res-loyer-pers"),
    chargesPers: document.getElementById("res-charges-pers"),
    charges: document.getElementById("res-charges"),
    total: document.getElementById("res-total"),
    annee: document.getElementById("res-annee"),
    barre: document.getElementById("barre-repartition"),
  };
  const segments = {
    loyer: document.getElementById("part-loyer"),
    eau: document.getElementById("part-eau"),
    elec: document.getElementById("part-elec"),
    internet: document.getElementById("part-internet"),
  };

  let nbColocs = DEFAUTS.colocs;

  /* Lit un montant : champ vide = 0 ; valeur négative ou invalide = erreur */
  function lireMontant(champ) {
    const texte = champ.value.trim();
    const valeur = texte === "" ? 0 : Number(texte);
    const valide = Number.isFinite(valeur) && valeur >= 0;
    champ.classList.toggle("is-invalid", !valide);
    return valide ? valeur : 0;
  }

  /* Formatage en TND avec 3 décimales (millimes) */
  const tnd = (montant) => formatPrix(montant, 3);

  /* Calcul principal et mise à jour de l'affichage */
  function calculer() {
    const loyer = lireMontant(champs.loyer);
    const eau = lireMontant(champs.eau);
    const elec = lireMontant(champs.elec);
    const internet = lireMontant(champs.internet);

    const charges = eau + elec + internet;
    const total = loyer + charges;
    const part = total / nbColocs;

    // Affichage des résultats
    res.part.textContent = tnd(part);
    res.loyerPers.textContent = tnd(loyer / nbColocs);
    res.chargesPers.textContent = tnd(charges / nbColocs);
    res.charges.textContent = tnd(charges);
    res.total.textContent = tnd(total);
    res.annee.textContent = formatPrix(part * MOIS_ANNEE_UNIVERSITAIRE, 0);

    // Petite animation sur le résultat principal
    res.part.classList.remove("maj");
    void res.part.offsetWidth;
    res.part.classList.add("maj");

    // Barre de répartition (en pourcentage du total)
    const pourcent = (valeur) => (total > 0 ? (valeur / total) * 100 : 0);
    const parts = { loyer, eau, elec, internet };
    Object.keys(segments).forEach((cle) => {
      segments[cle].style.width = pourcent(parts[cle]) + "%";
    });
    res.barre.setAttribute(
      "aria-label",
      `Répartition : loyer ${Math.round(pourcent(loyer))} %, eau ${Math.round(pourcent(eau))} %, ` +
        `électricité ${Math.round(pourcent(elec))} %, internet ${Math.round(pourcent(internet))} %`
    );

    // État des boutons + / −
    sortieColocs.textContent = nbColocs;
    boutonMoins.disabled = nbColocs <= MIN_COLOCS;
    boutonPlus.disabled = nbColocs >= MAX_COLOCS;
  }

  /* Modifie le nombre de colocataires en restant dans les bornes */
  function changerColocs(delta) {
    nbColocs = Math.min(MAX_COLOCS, Math.max(MIN_COLOCS, nbColocs + delta));
    calculer();
  }

  /* Pré-remplissage depuis l'URL (bouton « Simuler le partage » d'une annonce) */
  function lireParametresUrl() {
    const parametres = new URLSearchParams(window.location.search);
    const loyer = Number(parametres.get("loyer"));
    const colocs = Number(parametres.get("colocs"));
    if (loyer > 0) champs.loyer.value = loyer;
    if (colocs >= MIN_COLOCS && colocs <= MAX_COLOCS) nbColocs = Math.round(colocs);
  }

  /* Remise aux valeurs par défaut */
  function reinitialiser() {
    champs.loyer.value = DEFAUTS.loyer;
    champs.eau.value = DEFAUTS.eau;
    champs.elec.value = DEFAUTS.elec;
    champs.internet.value = DEFAUTS.internet;
    nbColocs = DEFAUTS.colocs;
    calculer();
  }

  /* Écouteurs d'événements */
  formulaire.addEventListener("input", calculer);
  formulaire.addEventListener("submit", (e) => e.preventDefault());
  boutonMoins.addEventListener("click", () => changerColocs(-1));
  boutonPlus.addEventListener("click", () => changerColocs(1));
  document.getElementById("sim-reinitialiser").addEventListener("click", reinitialiser);

  /* Premier calcul */
  lireParametresUrl();
  calculer();
});
