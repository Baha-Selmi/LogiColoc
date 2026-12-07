/* ==========================================================================
   LogiColoc — contact.js
   Validation du formulaire de contact :
     - nom : au moins 3 lettres
     - e-mail : format valide
     - téléphone tunisien : 8 chiffres (espaces tolérés), commençant par 2 à 9
     - message : au moins 10 caractères
   Messages d'erreur sous chaque champ + toast de confirmation à l'envoi.
   Paramètre d'URL accepté : ?annonce=N (sujet et message pré-remplis)
   Dépend de : data.js (trouverAnnonce), main.js (afficherToast)
   ========================================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const formulaire = document.getElementById("form-contact");
  if (!formulaire) return;

  const LONGUEUR_MIN_MESSAGE = 10;

  /* Règles de validation : chaque fonction retourne un message d'erreur,
     ou une chaîne vide si la valeur est correcte. */
  const REGLES = {
    nom(valeur) {
      if (!valeur) return "Veuillez indiquer votre nom.";
      const lettres = valeur.replace(/[^A-Za-zÀ-ÿ]/g, "").length;
      if (lettres < 3) return "Le nom doit contenir au moins 3 lettres.";
      if (!/^[A-Za-zÀ-ÿ\s'-]+$/.test(valeur)) return "Le nom ne doit contenir que des lettres, espaces, apostrophes ou tirets.";
      return "";
    },
    email(valeur) {
      if (!valeur) return "Veuillez indiquer votre adresse e-mail.";
      if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(valeur)) return "Adresse e-mail invalide (exemple : nom@domaine.tn).";
      return "";
    },
    telephone(valeur) {
      const chiffres = valeur.replace(/\s/g, "");
      if (!chiffres) return "Veuillez indiquer votre numéro de téléphone.";
      if (!/^\d+$/.test(chiffres)) return "Le numéro ne doit contenir que des chiffres.";
      if (chiffres.length !== 8) return `Le numéro doit contenir exactement 8 chiffres (actuellement ${chiffres.length}).`;
      if (!/^[2-9]/.test(chiffres)) return "Un numéro tunisien commence par un chiffre entre 2 et 9.";
      return "";
    },
    message(valeur) {
      if (!valeur) return "Veuillez écrire votre message.";
      if (valeur.length < LONGUEUR_MIN_MESSAGE) {
        return `Le message doit contenir au moins ${LONGUEUR_MIN_MESSAGE} caractères (encore ${LONGUEUR_MIN_MESSAGE - valeur.length}).`;
      }
      return "";
    },
  };

  /* Champs à valider (nom de la règle → élément) */
  const champs = {
    nom: document.getElementById("contact-nom"),
    email: document.getElementById("contact-email"),
    telephone: document.getElementById("contact-telephone"),
    message: document.getElementById("contact-message"),
  };
  const compteurMessage = document.getElementById("compteur-message");

  /* Valide un champ et affiche (ou masque) son message d'erreur */
  function validerChamp(nom) {
    const champ = champs[nom];
    const erreur = REGLES[nom](champ.value.trim());
    const zoneErreur = document.getElementById(`erreur-${nom}`);

    zoneErreur.textContent = erreur;
    champ.classList.toggle("is-invalid", erreur !== "");
    champ.classList.toggle("is-valid", erreur === "");
    champ.setAttribute("aria-invalid", String(erreur !== ""));
    return erreur === "";
  }

  /* Compteur de caractères du message */
  function majCompteur() {
    const n = champs.message.value.trim().length;
    compteurMessage.textContent = `${n} caractère${n > 1 ? "s" : ""} (minimum ${LONGUEUR_MIN_MESSAGE})`;
    compteurMessage.classList.toggle("ok", n >= LONGUEUR_MIN_MESSAGE);
  }

  /* Validation à la sortie du champ, puis en direct une fois qu'il a été signalé en erreur */
  Object.keys(champs).forEach((nom) => {
    champs[nom].addEventListener("blur", () => {
      if (champs[nom].value.trim() !== "") validerChamp(nom);
    });
    champs[nom].addEventListener("input", () => {
      if (champs[nom].classList.contains("is-invalid") || champs[nom].classList.contains("is-valid")) {
        validerChamp(nom);
      }
      if (nom === "message") majCompteur();
    });
  });

  /* Envoi du formulaire */
  formulaire.addEventListener("submit", (evenement) => {
    evenement.preventDefault(); // pas de backend : on simule l'envoi

    // On valide TOUS les champs (pas d'arrêt au premier) pour afficher toutes les erreurs
    const resultats = Object.keys(champs).map(validerChamp);
    const formulaireValide = resultats.every(Boolean);

    if (!formulaireValide) {
      // On place le focus sur le premier champ en erreur
      formulaire.querySelector(".is-invalid").focus();
      afficherToast("Veuillez corriger les champs signalés en rouge.", "erreur");
      return;
    }

    const prenom = champs.nom.value.trim().split(/\s+/)[0];
    afficherToast(`Merci ${prenom} ! Votre message a bien été envoyé. Nous vous répondrons sous 24 h.`, "succes");

    // Remise à zéro du formulaire
    formulaire.reset();
    Object.values(champs).forEach((champ) => {
      champ.classList.remove("is-valid", "is-invalid");
      champ.removeAttribute("aria-invalid");
    });
    majCompteur();
  });

  /* Pré-remplissage si l'on vient de la page d'un logement */
  const idAnnonce = new URLSearchParams(window.location.search).get("annonce");
  const annonce = idAnnonce ? trouverAnnonce(idAnnonce) : null;
  if (annonce) {
    document.getElementById("contact-sujet").value = "Demande de visite";
    champs.message.value =
      `Bonjour, je suis intéressé(e) par l'annonce « ${annonce.titre} » (${annonce.quartier}, ${annonce.ville}, ` +
      `${formatPrix(annonce.prix)}/mois). Serait-il possible d'organiser une visite ?`;
  }
  majCompteur();
});
