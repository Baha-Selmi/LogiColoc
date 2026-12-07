/* ==========================================================================
   LogiColoc — data.js
   Données fictives des annonces (stockées en JavaScript et non en JSON
   pour que le site fonctionne en ouvrant simplement index.html, sans serveur).
   ========================================================================== */

"use strict";

/* Liste des villes couvertes par la plateforme */
const VILLES = ["Tunis", "Sousse", "Monastir", "Sfax", "Kairouan"];

/* Banque d'images libres de droits (Unsplash) — intérieurs de logements.
   Paramètres : largeur 900 px, recadrage, qualité 70 pour alléger le chargement. */
const IMG = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=70`;

const PHOTOS = {
  salon1: IMG("1502672260266-1c1ef2d93688"),
  salon2: IMG("1493809842364-78817add7ffb"),
  salon3: IMG("1586023492125-27b2c045efd7"),
  salon4: IMG("1512918728675-ed5a9ecdebfd"),
  salon5: IMG("1513694203232-719a280e022f"),
  salon6: IMG("1567767292278-a4f21aa2d36e"),
  chambre1: IMG("1505691938895-1758d7feb511"),
  chambre2: IMG("1540518614846-7eded433c457"),
  chambre3: IMG("1522771739844-6a9f6d5f14af"),
  chambre4: IMG("1595526114035-0d45ed16cfbf"),
  chambre5: IMG("1631049307264-da0ec9d70304"),
  cuisine1: IMG("1484154218962-a197022b5858"),
  cuisine2: IMG("1556911220-bff31c812dba"),
  appart1: IMG("1522708323590-d24dbb6b0267"),
  appart2: IMG("1560448204-e02f11c3d0e2"),
  appart3: IMG("1560185007-cde436f6a4d0"),
};

/* Image de secours (SVG intégré) affichée si une photo ne se charge pas
   (par exemple sans connexion Internet). */
const IMAGE_SECOURS =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">' +
      '<rect width="900" height="600" fill="#E8EEF5"/>' +
      '<path d="M450 210 330 310h40v100h160V310h40z" fill="#1F4E79" opacity=".35"/>' +
      '<text x="450" y="470" font-family="Arial" font-size="30" fill="#1F4E79" opacity=".6" text-anchor="middle">LogiColoc</text>' +
      "</svg>"
  );

/* --------------------------------------------------------------------------
   Annonces fictives (18)
   Champs : id, titre, ville, quartier, type, prix (TND/mois), chambres,
   surface (m²), colocMax, meuble, equipements, description, images,
   aLaUne (affichée sur l'accueil), proche (repère pour les étudiants)
   -------------------------------------------------------------------------- */
const ANNONCES = [
  {
    id: 1,
    titre: "Appartement S+2 lumineux près d'El Manar",
    ville: "Tunis",
    quartier: "El Manar 2",
    type: "Appartement",
    prix: 950,
    chambres: 2,
    surface: 85,
    colocMax: 3,
    meuble: true,
    equipements: ["Wi-Fi", "Climatisation", "Chauffage", "Machine à laver", "Cuisine équipée", "Ascenseur"],
    description:
      "Bel appartement au 3e étage avec ascenseur, entièrement meublé et très lumineux. Idéal pour 2 ou 3 étudiants de la Faculté des Sciences de Tunis. Commerces, transports et salle de sport à proximité.",
    images: [PHOTOS.salon1, PHOTOS.chambre1, PHOTOS.cuisine1],
    aLaUne: true,
    proche: "10 min à pied du campus El Manar",
  },
  {
    id: 2,
    titre: "Chambre en colocation à l'Ariana",
    ville: "Tunis",
    quartier: "Ariana Soghra",
    type: "Chambre en colocation",
    prix: 320,
    chambres: 1,
    surface: 14,
    colocMax: 4,
    meuble: true,
    equipements: ["Wi-Fi", "Machine à laver", "Cuisine partagée", "Balcon"],
    description:
      "Chambre privée meublée dans un appartement partagé avec 3 étudiants. Ambiance calme et studieuse, charges d'eau et Internet comprises dans le loyer.",
    images: [PHOTOS.chambre2, PHOTOS.salon2, PHOTOS.cuisine2],
    aLaUne: false,
    proche: "Métro léger ligne 2 à 5 min",
  },
  {
    id: 3,
    titre: "Studio moderne à Lafayette",
    ville: "Tunis",
    quartier: "Lafayette",
    type: "Studio",
    prix: 580,
    chambres: 1,
    surface: 35,
    colocMax: 1,
    meuble: true,
    equipements: ["Wi-Fi", "Climatisation", "Kitchenette", "Ascenseur", "Concierge"],
    description:
      "Studio rénové en plein centre-ville, parfait pour un étudiant seul. Proche de nombreuses écoles et des lignes de bus et de métro vers tous les campus.",
    images: [PHOTOS.appart1, PHOTOS.chambre3, PHOTOS.cuisine1],
    aLaUne: false,
    proche: "Centre-ville, toutes lignes de métro",
  },
  {
    id: 4,
    titre: "Appartement S+3 pour colocation à La Marsa",
    ville: "Tunis",
    quartier: "La Marsa",
    type: "Appartement",
    prix: 1200,
    chambres: 3,
    surface: 120,
    colocMax: 4,
    meuble: true,
    equipements: ["Wi-Fi", "Climatisation", "Chauffage", "Cuisine équipée", "Terrasse", "Parking"],
    description:
      "Grand appartement avec terrasse à 10 minutes de la plage. Trois chambres spacieuses et deux salles de bain : parfait pour une colocation de 3 à 4 étudiants.",
    images: [PHOTOS.salon3, PHOTOS.chambre5, PHOTOS.cuisine2],
    aLaUne: false,
    proche: "TGM La Marsa à 7 min",
  },
  {
    id: 5,
    titre: "Appartement S+2 proche Sahloul",
    ville: "Sousse",
    quartier: "Sahloul",
    type: "Appartement",
    prix: 750,
    chambres: 2,
    surface: 80,
    colocMax: 3,
    meuble: true,
    equipements: ["Wi-Fi", "Climatisation", "Machine à laver", "Cuisine équipée", "Balcon"],
    description:
      "Appartement meublé au 1er étage dans une résidence calme et sécurisée. Idéal pour les étudiants en médecine grâce à la proximité de l'hôpital Sahloul et de la Faculté de Médecine.",
    images: [PHOTOS.salon4, PHOTOS.chambre1, PHOTOS.cuisine1],
    aLaUne: true,
    proche: "5 min de la Faculté de Médecine de Sousse",
  },
  {
    id: 6,
    titre: "Chambre en colocation à Khezama",
    ville: "Sousse",
    quartier: "Khezama Est",
    type: "Chambre en colocation",
    prix: 280,
    chambres: 1,
    surface: 12,
    colocMax: 3,
    meuble: true,
    equipements: ["Wi-Fi", "Cuisine partagée", "Machine à laver", "Climatisation"],
    description:
      "Chambre meublée dans une colocation sympa de 3 étudiants. Appartement propre et bien entretenu, proche de la zone touristique et des transports vers les instituts.",
    images: [PHOTOS.chambre4, PHOTOS.salon5, PHOTOS.cuisine2],
    aLaUne: false,
    proche: "Louage et bus à 3 min",
  },
  {
    id: 7,
    titre: "Studio cosy près de l'ISITCom",
    ville: "Sousse",
    quartier: "Hammam Sousse",
    type: "Studio",
    prix: 450,
    chambres: 1,
    surface: 30,
    colocMax: 1,
    meuble: true,
    equipements: ["Wi-Fi", "Kitchenette", "Chauffage", "Climatisation"],
    description:
      "Studio indépendant au rez-de-chaussée d'une villa, avec entrée privée. Calme, idéal pour réviser. Le propriétaire habite à l'étage et est très arrangeant.",
    images: [PHOTOS.appart2, PHOTOS.chambre3, PHOTOS.cuisine1],
    aLaUne: false,
    proche: "8 min à pied de l'ISITCom",
  },
  {
    id: 8,
    titre: "Appartement S+3 à Sousse Riadh",
    ville: "Sousse",
    quartier: "Cité Riadh",
    type: "Appartement",
    prix: 820,
    chambres: 3,
    surface: 105,
    colocMax: 4,
    meuble: false,
    equipements: ["Chauffage", "Cuisine équipée", "Balcon", "Parking"],
    description:
      "Grand appartement non meublé, parfait pour une colocation à petit prix par personne. Quartier vivant avec boulangeries, cafés et supermarché à deux pas.",
    images: [PHOTOS.salon6, PHOTOS.chambre2, PHOTOS.cuisine2],
    aLaUne: false,
    proche: "Bus direct vers la cité universitaire",
  },
  {
    id: 9,
    titre: "Appartement S+2 face à la Faculté des Sciences",
    ville: "Monastir",
    quartier: "Skanes",
    type: "Appartement",
    prix: 650,
    chambres: 2,
    surface: 75,
    colocMax: 3,
    meuble: true,
    equipements: ["Wi-Fi", "Climatisation", "Machine à laver", "Cuisine équipée"],
    description:
      "Appartement entièrement meublé juste en face de la Faculté des Sciences de Monastir : vous pouvez aller en cours à pied ! Résidence propre avec gardien.",
    images: [PHOTOS.appart3, PHOTOS.chambre1, PHOTOS.cuisine1],
    aLaUne: true,
    proche: "2 min de la Faculté des Sciences de Monastir",
  },
  {
    id: 10,
    titre: "Chambre en colocation près de la Faculté de Pharmacie",
    ville: "Monastir",
    quartier: "Centre-ville",
    type: "Chambre en colocation",
    prix: 250,
    chambres: 1,
    surface: 13,
    colocMax: 3,
    meuble: true,
    equipements: ["Wi-Fi", "Cuisine partagée", "Chauffage"],
    description:
      "Chambre individuelle dans un appartement partagé avec deux étudiants en pharmacie. Internet compris dans le loyer.",
    images: [PHOTOS.chambre5, PHOTOS.salon2, PHOTOS.cuisine2],
    aLaUne: false,
    proche: "5 min de la Faculté de Pharmacie",
  },
  {
    id: 11,
    titre: "Studio vue mer à Monastir",
    ville: "Monastir",
    quartier: "Corniche",
    type: "Studio",
    prix: 500,
    chambres: 1,
    surface: 32,
    colocMax: 1,
    meuble: true,
    equipements: ["Wi-Fi", "Climatisation", "Kitchenette", "Balcon"],
    description:
      "Joli studio avec balcon et vue sur la mer, entièrement équipé. Proche de la corniche et du centre. Disponible de septembre à juin.",
    images: [PHOTOS.appart1, PHOTOS.chambre4, PHOTOS.cuisine1],
    aLaUne: false,
    proche: "Métro du Sahel à 6 min",
  },
  {
    id: 12,
    titre: "Appartement S+3 spacieux à Monastir",
    ville: "Monastir",
    quartier: "Cité El Bassatine",
    type: "Appartement",
    prix: 780,
    chambres: 3,
    surface: 110,
    colocMax: 4,
    meuble: true,
    equipements: ["Wi-Fi", "Climatisation", "Chauffage", "Machine à laver", "Cuisine équipée", "Parking"],
    description:
      "Appartement familial aménagé pour la colocation étudiante : trois chambres meublées avec bureaux, grand salon et deux salles d'eau.",
    images: [PHOTOS.salon3, PHOTOS.chambre2, PHOTOS.cuisine2],
    aLaUne: false,
    proche: "Bus vers la Faculté de Médecine Dentaire",
  },
  {
    id: 13,
    titre: "Appartement S+2 route El Ain",
    ville: "Sfax",
    quartier: "Route El Ain",
    type: "Appartement",
    prix: 600,
    chambres: 2,
    surface: 78,
    colocMax: 3,
    meuble: true,
    equipements: ["Wi-Fi", "Climatisation", "Cuisine équipée", "Ascenseur"],
    description:
      "Appartement récent et meublé, proche de l'ENIS et de la Faculté des Sciences de Sfax. Résidence avec ascenseur et place de parking.",
    images: [PHOTOS.salon1, PHOTOS.chambre3, PHOTOS.cuisine1],
    aLaUne: true,
    proche: "10 min de l'ENIS",
  },
  {
    id: 14,
    titre: "Chambre en colocation à Sfax centre",
    ville: "Sfax",
    quartier: "Sfax Ville",
    type: "Chambre en colocation",
    prix: 220,
    chambres: 1,
    surface: 12,
    colocMax: 4,
    meuble: true,
    equipements: ["Wi-Fi", "Cuisine partagée", "Machine à laver"],
    description:
      "Chambre dans une grande colocation de 4 étudiants, ambiance conviviale. Proche de la médina, des cafés et des transports en commun.",
    images: [PHOTOS.chambre1, PHOTOS.salon5, PHOTOS.cuisine2],
    aLaUne: false,
    proche: "Gare routière à 10 min",
  },
  {
    id: 15,
    titre: "Studio neuf route de Gremda",
    ville: "Sfax",
    quartier: "Route Gremda",
    type: "Studio",
    prix: 400,
    chambres: 1,
    surface: 28,
    colocMax: 1,
    meuble: true,
    equipements: ["Wi-Fi", "Kitchenette", "Climatisation", "Chauffage"],
    description:
      "Studio neuf jamais habité, très bien isolé, idéal pour un étudiant en master ou en doctorat qui recherche le calme.",
    images: [PHOTOS.appart2, PHOTOS.chambre5, PHOTOS.cuisine1],
    aLaUne: false,
    proche: "Bus vers la FSEG Sfax",
  },
  {
    id: 16,
    titre: "Appartement S+2 près de l'Université de Kairouan",
    ville: "Kairouan",
    quartier: "Raccada",
    type: "Appartement",
    prix: 450,
    chambres: 2,
    surface: 82,
    colocMax: 3,
    meuble: true,
    equipements: ["Wi-Fi", "Climatisation", "Chauffage", "Cuisine équipée"],
    description:
      "Appartement meublé au calme, à proximité des instituts universitaires. Loyer très abordable pour une colocation à 2 ou 3.",
    images: [PHOTOS.salon4, PHOTOS.chambre4, PHOTOS.cuisine2],
    aLaUne: true,
    proche: "7 min de l'ISIG Kairouan",
  },
  {
    id: 17,
    titre: "Chambre en colocation à Kairouan centre",
    ville: "Kairouan",
    quartier: "Cité Ennasr",
    type: "Chambre en colocation",
    prix: 180,
    chambres: 1,
    surface: 12,
    colocMax: 3,
    meuble: true,
    equipements: ["Wi-Fi", "Cuisine partagée", "Chauffage"],
    description:
      "Chambre simple et propre dans un appartement partagé avec deux étudiants. Le prix le plus bas de la plateforme, eau incluse.",
    images: [PHOTOS.chambre2, PHOTOS.salon6, PHOTOS.cuisine1],
    aLaUne: false,
    proche: "Proche de la médina et du marché",
  },
  {
    id: 18,
    titre: "Appartement S+3 rénové à Kairouan",
    ville: "Kairouan",
    quartier: "Cité Mansoura",
    type: "Appartement",
    prix: 550,
    chambres: 3,
    surface: 100,
    colocMax: 4,
    meuble: false,
    equipements: ["Chauffage", "Cuisine équipée", "Terrasse", "Parking"],
    description:
      "Appartement entièrement rénové avec grande terrasse. Non meublé, il permet une colocation à 4 pour moins de 140 TND par personne.",
    images: [PHOTOS.salon2, PHOTOS.chambre3, PHOTOS.cuisine2],
    aLaUne: false,
    proche: "Bus vers la Faculté des Lettres",
  },
];

/* Formate un montant en dinars tunisiens (ex. : 1 200 TND).
   decimales : nombre de décimales à afficher (0 par défaut). */
function formatPrix(montant, decimales = 0) {
  return (
    montant.toLocaleString("fr-FR", {
      minimumFractionDigits: decimales,
      maximumFractionDigits: decimales,
    }) + " TND"
  );
}

/* Retourne l'annonce correspondant à un identifiant (ou undefined) */
function trouverAnnonce(id) {
  return ANNONCES.find((annonce) => annonce.id === Number(id));
}
