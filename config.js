/* =========================================================
   CONFIGURATION DU SITE — le seul fichier à modifier
   pour changer les textes, les contacts et les photos.
   (Les couleurs et polices sont dans assets/brand.css)
   ⚠ index.html contient une copie de quelques textes (nom, métier, présentation,
   prestations, ville, téléphone, WhatsApp, Instagram) pour les robots sans
   JavaScript : si vous les changez ici, recopiez-les aussi là-bas.
   ========================================================= */
window.SITE = {
  nom: "Vos Envies Mes Aiguilles",            // nom de la marque / de l'atelier
  nomLogo: ["Vos envies", "Mes aiguilles"],   // le nom écrit comme le logo : 1re partie droite, 2e en italique couleur fil
  monogramme: "V",                            // lettre au point de croix, affichée seulement si "logo" est vide
  logo: "images/logo/fleur.svg",              // le tournesol au cœur de bouton — laisser vide "" pour revenir à la lettre
  metier: "Broderie & créations textiles",
  accroche: "Vous avez l'envie, j'ai les aiguilles. Pièces uniques, cousues et brodées sur mesure.",
  presentation:                               // 2 phrases maximum : le site reste léger
    "Je couds, je brode et je personnalise : sacs, vêtements, déco et créations pour enfants. " +
    "Chaque pièce part de votre idée, ou d'un tissu à qui j'offre une seconde vie.",
  ville: "Théza et alentours",
  disponibilite: "Commandes ouvertes",        // petit badge vert ; vide = masqué
  texteCercle: "cousu & brodé à Théza · pièce unique · sur mesure · ",  // texte du badge tournant

  /* « Comment ça se passe » — vide [] pour masquer la section */
  etapes: [
    { titre: "On en parle", texte: "Vous me racontez votre idée." },
    { titre: "Je crée", texte: "Choix des tissus, couture et broderie." },
    { titre: "Vous recevez", texte: "En main propre ou par la poste." }
  ],

  /* Questions fréquentes — pas affichées sur l'accueil pour l'instant (composant C19) */
  faq: [
    { q: "Combien de temps faut-il pour une commande ?", r: "En général 2 à 4 semaines selon la pièce. Pour une date précise (naissance, mariage…), contactez-moi le plus tôt possible." },
    { q: "Puis-je apporter mon propre vêtement ?", r: "Oui ! Je brode sur vos vêtements et votre linge, après avoir vérifié ensemble que le tissu s'y prête." },
    { q: "Quels sont les tarifs ?", r: "Chaque création est différente : je vous fais un devis gratuit après avoir discuté de votre idée." },
    { q: "Envoyez-vous les créations ?", r: "Oui, envoi soigné partout en France, ou remise en main propre près de chez moi." }
  ],

  telephone: "06 62 44 17 94",
  whatsapp: "06 62 44 17 94",                 // numéro WhatsApp (souvent le même) ; vide "" = pas de bouton WhatsApp
  email: "",                                  // vide "" = aucun e-mail affiché sur le site
  instagram: "vema_66",                       // le nom du compte, sans @

  prestations: [
    "Personnalisation",
    "Sacs",
    "Déco",
    "Upcycling",
    "Enfants"
  ],

  /* Photos : SES créations, reprises de son compte Instagram (@vema_66) avec outils/instagram.py.
     Choix et légendes proposés : à valider avec elle (certaines pièces portent le prénom d'un client).
     Ordre de la galerie : les photos n° 1, 4, 7, 10 s'affichent en rond, les autres en portrait.
     Les anciennes photos d'exemple (Wikimedia) sont toujours dans images/exemples/, plus utilisées. */
  photoAccueil: { src: "images/veste-jean-mariee.jpg", alt: "Veste en jean brodée « Appelez-moi Madame »" },
  photoAtelier: { src: "images/sac-banane-doublure.jpg", alt: "Sac banane en velours ouvert sur sa doublure" },

  galerie: [
    { src: "images/serviette-cantine-herisson.webp", legende: "Serviette de cantine hérisson" },
    { src: "images/sac-theme-marin.jpg", legende: "Sac brodé, thème marin" },
    { src: "images/sac-a-dos-maternelle.jpg", legende: "Sac à dos de maternelle" },
    { src: "images/polo-brode.jpg", legende: "Polo brodé" },
    { src: "images/protege-carnet-de-sante.jpg", legende: "Protège carnet de santé" },
    { src: "images/trousse-de-toilette.jpg", legende: "Trousse de toilette personnalisée" },
    { src: "images/cape-de-bain-vache.jpg", legende: "Cape de bain enfant" },
    { src: "images/sac-a-dos-enfant.jpg", legende: "Sac à dos enfant" },
    { src: "images/sac-banane-cuir-dore.jpg", legende: "Sac banane en cuir doré" },
    { src: "images/mariniere-personnalisee.jpg", legende: "Marinière personnalisée" },
    { src: "images/bavoir-personnalise.webp", legende: "Bavoir personnalisé" },
    { src: "images/cadre-mural-brode.jpg", legende: "Cadre mural brodé" }
  ],

  /* Instagram : collez ici les liens de quelques publications à mettre en avant
     (ex. "https://www.instagram.com/p/XXXXXXXX/"). Elles ne se chargent qu'après
     un clic du visiteur (pas de cookie Instagram sans son accord).
     Laisser vide pour n'afficher que le bouton « Suivre sur Instagram ». */
  instagramPosts: [],

  palette: "",      // vide = palette par défaut du design ; sinon "craie", "indigo", "lin", "sauge", "encre", "poudre", "nuit"
  apercu: false     // true = affiche le sélecteur de couleurs (ou ajouter ?apercu à l'adresse)
};
