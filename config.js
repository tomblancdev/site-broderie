/* =========================================================
   CONFIGURATION DU SITE — le seul fichier à modifier
   pour changer les textes, les contacts et les photos.
   (Les couleurs et polices sont dans assets/brand.css)
   ========================================================= */
window.SITE = {
  nom: "Atelier Marie",                       // nom de la marque / de l'atelier
  monogramme: "M",                            // lettre affichée dans le rond (design « Carte »)
  logo: "",                                   // ex. "images/logo.svg" — laisser vide pour un logo texte
  metier: "Broderie & créations textiles",
  accroche: "Des pièces brodées à la main, uniques ou sur-mesure.",
  presentation:                               // 2 phrases maximum : le site reste léger
    "Je brode à la main vêtements, linge et petits objets. " +
    "Chaque pièce est unique, et je peux aussi personnaliser les vôtres.",
  ville: "Lyon et alentours",
  disponibilite: "Commandes ouvertes",        // petit badge vert ; vide = masqué
  texteCercle: "brodé à la main · pièce unique · fait avec soin · ",  // texte du badge tournant

  /* « Comment ça se passe » — vide [] pour masquer la section */
  etapes: [
    { titre: "On en parle", texte: "Vous me racontez votre idée." },
    { titre: "Je brode", texte: "Dessin, couleurs, puis broderie à la main." },
    { titre: "Vous recevez", texte: "En main propre ou par la poste." }
  ],

  /* Questions fréquentes — pas affichées sur l'accueil pour l'instant (composant C19) */
  faq: [
    { q: "Combien de temps faut-il pour une commande ?", r: "En général 2 à 4 semaines selon la pièce. Pour une date précise (naissance, mariage…), contactez-moi le plus tôt possible." },
    { q: "Puis-je apporter mon propre vêtement ?", r: "Oui ! Je brode sur vos vêtements et votre linge, après avoir vérifié ensemble que le tissu s'y prête." },
    { q: "Quels sont les tarifs ?", r: "Chaque création est différente : je vous fais un devis gratuit après avoir discuté de votre idée." },
    { q: "Envoyez-vous les créations ?", r: "Oui, envoi soigné partout en France, ou remise en main propre près de chez moi." }
  ],

  telephone: "06 12 34 56 78",
  email: "contact@exemple.fr",
  instagram: "atelier.exemple",               // le nom du compte, sans @

  prestations: [
    "Créations brodées à la main",
    "Personnalisation de vêtements",
    "Cadeaux sur-mesure (naissance, mariage…)",
    "Ateliers d'initiation à la broderie"
  ],

  /* Photos : EXEMPLES libres de droits (Wikimedia Commons) en attendant les vraies photos.
     ⚠ À remplacer par ses propres créations avant la mise en ligne : un client doit voir SON travail.
     "credit" et "source" alimentent la page Mentions légales (obligatoire pour ces licences). */
  photoAccueil: { src: "images/exemples/atelier-tambour.jpg", credit: "Shixart1985 · CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Embroidered_fabric_rests_on_a_wooden_table_with_tools_beside_it_during_a_craft_session_in_a_sunny_outdoor_setting.jpg" },
  photoAtelier: { src: "images/exemples/fil-et-aiguille.jpg", credit: "Albarubescens · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Knot_on_embroidery_thread.jpg" },

  galerie: [
    { src: "images/exemples/tambour-point-epine.jpg", legende: "Tambour au point d'épine", credit: "Hey Paul Studios from Kansas City, MO, United States · CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Feather_Stitch_Green,_Blue,_and_Grey_Embroidery_Hoop_Art._Hand_Embroidered._(8355465843).jpg" },
    { src: "images/exemples/pendentif-points-noeud.jpg", legende: "Pendentif aux points de nœud", credit: "Hey Paul Studios from Kansas City, MO, United States · CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Hand_Embroidered_Mini_Hoop_Necklace-Festive_French_Knots_(15244142526).jpg" },
    { src: "images/exemples/point-de-croix-jardin.jpg", legende: "Jardin au point de croix", credit: "Friedrich Haag · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:002_2021_03_05_Handarbeit.jpg" },
    { src: "images/exemples/pendentif-bleu-orange.jpg", legende: "Mini-tambour bleu et orange", credit: "Hey Paul Studios from Kansas City, MO, United States · CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Hand_Embroidered_Mini_Hoop_Necklace-Vibrant_Blue_Orange_and_White_(15080402109).jpg" },
    { src: "images/exemples/point-avant-coton.jpg", legende: "Point avant sur coton", credit: "Kritzolina · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Embroidery_on_a_shawl_from_Punjab_05.jpg" },
    { src: "images/exemples/pendentif-picot.jpg", legende: "Pendentif au picot tissé", credit: "Hey Paul Studios from Kansas City, MO, United States · CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Hand_Embroidered_Mini_Hoop_Necklace-Woven_Picot_(15080444890).jpg" }
  ],

  /* Instagram : collez ici les liens de quelques publications à mettre en avant
     (ex. "https://www.instagram.com/p/XXXXXXXX/"). Elles ne se chargent qu'après
     un clic du visiteur (pas de cookie Instagram sans son accord).
     Laisser vide pour n'afficher que le bouton « Suivre sur Instagram ». */
  instagramPosts: [],

  palette: "",      // vide = palette par défaut du design ; sinon "craie", "indigo", "lin", "sauge", "encre", "poudre", "nuit"
  apercu: true      // true = affiche le sélecteur de couleurs (à passer à false à la mise en ligne)
};
