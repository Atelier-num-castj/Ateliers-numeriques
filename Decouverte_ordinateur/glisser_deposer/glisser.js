import {
  afficherMessage,
  espacesInsecables,
  texteAvecGras,
} from "../../outils.js";

// =========================================================
// glisser.js — exercice « Glisser-déposer »
// =========================================================

// ---------- 1. Les niveaux ----------
// Un niveau = une façon de glisser-déposer.
// cle          : donne la couleur et le décor (data-niveau="…" dans glisser.css)
// nom          : le texte de l'onglet
// titre        : le titre de l'écran « Commencer »
// introduction : la phrase de l'écran « Commencer » (** = gras)
// montrerNoms  : écrire le nom de chaque objet sous son dessin
// messages     : ce qu'on écrit sous la zone quand on lâche l'objet
//   bienPose     : au bon endroit
//   mauvaisDepot : sur un autre dépôt (une autre poubelle, un autre dossier)
//   aCote        : à côté de tout
// manches      : les exercices du niveau, du plus facile au plus difficile
//   description : note pour l'animateur, pas affichée à l'écran
//   consigne    : la phrase au-dessus de la zone (** = gras)
//   depots      : les endroits où on pose les objets
//     id     : son nom pour le code (et sa couleur pour les poubelles)
//     forme  : "rond" (pointillés), "bac" (poubelle) ou "icone" (ordinateur)
//     nom    : le nom écrit dessous (pas pour un rond)
//   objets      : ce qu'on déplace
//     depot  : l'id du dépôt où il faut le poser
//   Pour les deux :
//     dessin : l'emoji affiché
//     image  : OU BIEN le nom d'une image de assets/tri/ (sans « .svg »)
//     taille : la largeur en pixels
//     x, y   : la position du centre, en % de la zone
//              (x = de gauche à droite, y = de haut en bas)
const NIVEAUX = [
  {
    cle: "deplacer",
    nom: "Déplacer un objet",
    titre: "Déplacer un objet",
    introduction: "Tu vas **déplacer un objet** et le poser au bon endroit.",
    montrerNoms: false,
    messages: {
      bienPose: "✓ Bravo ! Le fruit est dans le panier.",
      mauvaisDepot: "✋ Ce n'est pas le bon endroit. Essaie encore.",
      aCote: "✋ Ce n'est pas le bon endroit. Essaie encore.",
    },
    manches: [
      {
        description: "Un gros fruit, le panier tout près.",
        consigne: "Mets la **pomme** dans le **panier**.",
        depots: [
          {
            id: "panier",
            forme: "rond",
            dessin: "🧺",
            taille: 170,
            x: 70,
            y: 50,
          },
        ],
        objets: [
          {
            nom: "pomme",
            dessin: "🍎",
            taille: 100,
            x: 20,
            y: 50,
            depot: "panier",
          },
        ],
      },
      {
        description: "Un fruit plus petit, le panier plus loin.",
        consigne: "Mets la **poire** dans le **panier**.",
        depots: [
          {
            id: "panier",
            forme: "rond",
            dessin: "🧺",
            taille: 150,
            x: 75,
            y: 65,
          },
        ],
        objets: [
          {
            nom: "poire",
            dessin: "🍐",
            taille: 80,
            x: 15,
            y: 30,
            depot: "panier",
          },
        ],
      },
      {
        description: "Un petit fruit, un petit panier, loin.",
        consigne: "Mets la **fraise** dans le **panier**.",
        depots: [
          {
            id: "panier",
            forme: "rond",
            dessin: "🧺",
            taille: 120,
            x: 80,
            y: 75,
          },
        ],
        objets: [
          {
            nom: "fraise",
            dessin: "🍓",
            taille: 60,
            x: 10,
            y: 20,
            depot: "panier",
          },
        ],
      },
    ],
  },
  {
    cle: "ranger",
    nom: "Trier les déchets",
    titre: "Trier les déchets",
    introduction:
      "Tu vas **ranger** chaque déchet dans **la bonne poubelle**. Lis bien le nom sous chaque déchet.",
    montrerNoms: true,
    messages: {
      bienPose: "✓ Oui, c'est la bonne poubelle.",
      mauvaisDepot: "✋ Ce n'est pas la bonne poubelle. Essaie encore.",
      aCote: "✋ Lâche le déchet sur une poubelle.",
    },
    manches: [
      {
        description: "2 poubelles, 2 déchets. Il faut croiser.",
        consigne:
          "Le **verre** va dans la poubelle **verte**. Les **emballages** vont dans la poubelle **jaune**.",
        depots: [
          {
            id: "verre",
            forme: "bac",
            nom: "Verre",
            dessin: "🗑️",
            taille: 92,
            x: 30,
            y: 74,
          },
          {
            id: "emballages",
            forme: "bac",
            nom: "Emballages",
            dessin: "🗑️",
            taille: 92,
            x: 70,
            y: 74,
          },
        ],
        objets: [
          {
            nom: "conserve",
            image: "conserve",
            taille: 60,
            x: 30,
            y: 24,
            depot: "emballages",
          },
          {
            nom: "bouteille",
            image: "bouteille",
            taille: 60,
            x: 70,
            y: 24,
            depot: "verre",
          },
        ],
      },
      {
        description: "3 poubelles (avec les ordures), 3 déchets.",
        consigne:
          "Verre : poubelle **verte**. Emballages : poubelle **jaune**. Le reste : poubelle **grise**.",
        depots: [
          {
            id: "verre",
            forme: "bac",
            nom: "Verre",
            dessin: "🗑️",
            taille: 92,
            x: 18,
            y: 74,
          },
          {
            id: "emballages",
            forme: "bac",
            nom: "Emballages",
            dessin: "🗑️",
            taille: 92,
            x: 50,
            y: 74,
          },
          {
            id: "ordures",
            forme: "bac",
            nom: "Ordures",
            dessin: "🗑️",
            taille: 92,
            x: 82,
            y: 74,
          },
        ],
        objets: [
          {
            nom: "éponge",
            image: "eponge",
            taille: 60,
            x: 18,
            y: 24,
            depot: "ordures",
          },
          {
            nom: "bouteille",
            image: "bouteille",
            taille: 60,
            x: 50,
            y: 24,
            depot: "verre",
          },
          {
            nom: "flacon",
            image: "flacon",
            taille: 60,
            x: 82,
            y: 24,
            depot: "emballages",
          },
        ],
      },
      {
        description: "3 poubelles, 5 déchets sur 2 lignes.",
        consigne:
          "Verre : poubelle **verte**. Emballages : poubelle **jaune**. Le reste : poubelle **grise**.",
        depots: [
          {
            id: "verre",
            forme: "bac",
            nom: "Verre",
            dessin: "🗑️",
            taille: 92,
            x: 18,
            y: 76,
          },
          {
            id: "emballages",
            forme: "bac",
            nom: "Emballages",
            dessin: "🗑️",
            taille: 92,
            x: 50,
            y: 76,
          },
          {
            id: "ordures",
            forme: "bac",
            nom: "Ordures",
            dessin: "🗑️",
            taille: 92,
            x: 82,
            y: 76,
          },
        ],
        objets: [
          {
            nom: "conserve",
            image: "conserve",
            taille: 55,
            x: 18,
            y: 14,
            depot: "emballages",
          },
          {
            nom: "pansement",
            image: "pansement",
            taille: 55,
            x: 50,
            y: 14,
            depot: "ordures",
          },
          {
            nom: "bouteille",
            image: "bouteille",
            taille: 55,
            x: 82,
            y: 14,
            depot: "verre",
          },
          {
            nom: "carton",
            image: "carton",
            taille: 55,
            x: 34,
            y: 38,
            depot: "emballages",
          },
          {
            nom: "éponge",
            image: "eponge",
            taille: 55,
            x: 66,
            y: 38,
            depot: "ordures",
          },
        ],
      },
      {
        description:
          "4 poubelles (avec le compost), 12 petits déchets sur 3 lignes : beaucoup de gestes.",
        consigne:
          "Verre : poubelle **verte**. Emballages : poubelle **jaune**. Restes de nourriture : **compost** marron. Le reste : poubelle **grise**.",
        depots: [
          {
            id: "verre",
            forme: "bac",
            nom: "Verre",
            dessin: "🗑️",
            taille: 72,
            x: 12.5,
            y: 80,
          },
          {
            id: "emballages",
            forme: "bac",
            nom: "Emballages",
            dessin: "🗑️",
            taille: 72,
            x: 37.5,
            y: 80,
          },
          {
            id: "compost",
            forme: "bac",
            nom: "Compost",
            dessin: "🗑️",
            taille: 72,
            x: 62.5,
            y: 80,
          },
          {
            id: "ordures",
            forme: "bac",
            nom: "Ordures",
            dessin: "🗑️",
            taille: 72,
            x: 87.5,
            y: 80,
          },
        ],
        objets: [
          {
            nom: "banane",
            image: "banane",
            taille: 44,
            x: 12.5,
            y: 12,
            depot: "compost",
          },
          {
            nom: "éponge",
            image: "eponge",
            taille: 44,
            x: 37.5,
            y: 12,
            depot: "ordures",
          },
          {
            nom: "bouteille",
            image: "bouteille",
            taille: 44,
            x: 62.5,
            y: 12,
            depot: "verre",
          },
          {
            nom: "carton",
            image: "carton",
            taille: 44,
            x: 87.5,
            y: 12,
            depot: "emballages",
          },
          {
            nom: "brique",
            image: "brique",
            taille: 44,
            x: 12.5,
            y: 31,
            depot: "emballages",
          },
          {
            nom: "œuf",
            image: "oeuf",
            taille: 44,
            x: 37.5,
            y: 31,
            depot: "compost",
          },
          {
            nom: "pansement",
            image: "pansement",
            taille: 44,
            x: 62.5,
            y: 31,
            depot: "ordures",
          },
          {
            nom: "pot",
            image: "bocal",
            taille: 44,
            x: 87.5,
            y: 31,
            depot: "verre",
          },
          {
            nom: "flacon",
            image: "flacon",
            taille: 44,
            x: 12.5,
            y: 50,
            depot: "emballages",
          },
          {
            nom: "pomme",
            image: "pomme",
            taille: 44,
            x: 37.5,
            y: 50,
            depot: "compost",
          },
          {
            nom: "conserve",
            image: "conserve",
            taille: 44,
            x: 62.5,
            y: 50,
            depot: "emballages",
          },
          {
            nom: "essuie-tout",
            image: "essuie-tout",
            taille: 44,
            x: 87.5,
            y: 50,
            depot: "ordures",
          },
        ],
      },
    ],
  },
  {
    cle: "ordinateur",
    nom: "Sur l'ordinateur",
    titre: "Sur l'ordinateur",
    introduction:
      "Tu vas ranger des **fichiers** sur le bureau d'un ordinateur. Lis bien les noms.",
    montrerNoms: true,
    messages: {
      bienPose: "✓ Oui, c'est le bon endroit.",
      mauvaisDepot: "✋ Ce n'est pas le bon endroit. Relis la consigne.",
      aCote: "✋ Lâche le fichier sur un dossier ou sur la corbeille.",
    },
    manches: [
      {
        description: "Une photo à mettre dans le seul dossier.",
        consigne: "Range la photo **vacances.jpg** dans le dossier **Photos**.",
        depots: [
          {
            id: "photos",
            forme: "icone",
            nom: "Photos",
            dessin: "📁",
            taille: 80,
            x: 75,
            y: 50,
          },
        ],
        objets: [
          {
            nom: "vacances.jpg",
            dessin: "🖼️",
            taille: 70,
            x: 25,
            y: 50,
            depot: "photos",
          },
        ],
      },
      {
        description: "Un fichier à jeter : un dossier et la corbeille.",
        consigne: "Mets le fichier **brouillon.txt** à la **corbeille**.",
        depots: [
          {
            id: "photos",
            forme: "icone",
            nom: "Photos",
            dessin: "📁",
            taille: 80,
            x: 75,
            y: 25,
          },
          {
            id: "corbeille",
            forme: "icone",
            nom: "Corbeille",
            dessin: "🗑️",
            taille: 80,
            x: 75,
            y: 75,
          },
        ],
        objets: [
          {
            nom: "brouillon.txt",
            dessin: "📄",
            taille: 70,
            x: 25,
            y: 50,
            depot: "corbeille",
          },
        ],
      },
      {
        description: "2 fichiers à ranger, 2 dossiers et la corbeille.",
        consigne:
          "Range **cv.pdf** dans **Documents** et **chat.jpg** dans **Photos**.",
        depots: [
          {
            id: "documents",
            forme: "icone",
            nom: "Documents",
            dessin: "📁",
            taille: 80,
            x: 78,
            y: 20,
          },
          {
            id: "photos",
            forme: "icone",
            nom: "Photos",
            dessin: "📁",
            taille: 80,
            x: 78,
            y: 50,
          },
          {
            id: "corbeille",
            forme: "icone",
            nom: "Corbeille",
            dessin: "🗑️",
            taille: 80,
            x: 78,
            y: 80,
          },
        ],
        objets: [
          {
            nom: "chat.jpg",
            dessin: "🖼️",
            taille: 70,
            x: 22,
            y: 30,
            depot: "photos",
          },
          {
            nom: "cv.pdf",
            dessin: "📄",
            taille: 70,
            x: 22,
            y: 70,
            depot: "documents",
          },
        ],
      },
      {
        description:
          "Ranger tout le bureau : 8 fichiers, 3 dossiers et la corbeille (où rien ne va). Il faut lire la fin du nom.",
        consigne:
          "Range ton bureau. Les photos (**.jpg**) vont dans **Photos**, les documents (**.pdf**) dans **Documents**, la musique (**.mp3**) dans **Musique**.",
        depots: [
          {
            id: "photos",
            forme: "icone",
            nom: "Photos",
            dessin: "📁",
            taille: 70,
            x: 12.5,
            y: 82,
          },
          {
            id: "documents",
            forme: "icone",
            nom: "Documents",
            dessin: "📁",
            taille: 70,
            x: 37.5,
            y: 82,
          },
          {
            id: "musique",
            forme: "icone",
            nom: "Musique",
            dessin: "📁",
            taille: 70,
            x: 62.5,
            y: 82,
          },
          {
            id: "corbeille",
            forme: "icone",
            nom: "Corbeille",
            dessin: "🗑️",
            taille: 70,
            x: 87.5,
            y: 82,
          },
        ],
        objets: [
          {
            nom: "facture.pdf",
            dessin: "📄",
            taille: 60,
            x: 17,
            y: 12,
            depot: "documents",
          },
          {
            nom: "plage.jpg",
            dessin: "🖼️",
            taille: 60,
            x: 50,
            y: 12,
            depot: "photos",
          },
          {
            nom: "danse.mp3",
            dessin: "🎵",
            taille: 60,
            x: 83,
            y: 12,
            depot: "musique",
          },
          {
            nom: "mamie.jpg",
            dessin: "🖼️",
            taille: 60,
            x: 17,
            y: 32,
            depot: "photos",
          },
          {
            nom: "loyer.pdf",
            dessin: "📄",
            taille: 60,
            x: 50,
            y: 32,
            depot: "documents",
          },
          {
            nom: "noel.jpg",
            dessin: "🖼️",
            taille: 60,
            x: 83,
            y: 32,
            depot: "photos",
          },
          {
            nom: "radio.mp3",
            dessin: "🎵",
            taille: 60,
            x: 33,
            y: 52,
            depot: "musique",
          },
          {
            nom: "cv.pdf",
            dessin: "📄",
            taille: 60,
            x: 67,
            y: 52,
            depot: "documents",
          },
        ],
      },
    ],
  },
];

// Le dossier des images (depuis glisser.html).
// Icônes Twemoji (licence CC BY 4.0), téléchargées sur github.com/jdecked/twemoji
const DOSSIER_IMAGES = "../../assets/tri/";

// Le temps entre le dernier objet bien posé et la fenêtre « Bravo »,
// pour voir l'objet arriver à sa place (en millisecondes)
const DELAI_BRAVO = 800;

// ---------- 2. Les éléments de la page ----------
const page = document.getElementById("page");
const listeNiveaux = document.getElementById("niveaux");
const plateau = document.querySelector(".plateau");
const consigne = document.getElementById("consigne");
const zone = document.getElementById("zone");
const ecran = document.getElementById("ecran");
const ecranTitre = document.getElementById("ecran-titre");
const ecranTexte = document.getElementById("ecran-texte");
const ecranBouton = document.getElementById("ecran-bouton");
const lienSuivant = document.getElementById("activite-suivante");
const texteManche = document.getElementById("manche");
const message = document.getElementById("message");
const bravo = document.getElementById("bravo");
const bravoTexte = document.getElementById("bravo-texte");
const bravoBouton = document.getElementById("bravo-bouton");

// ---------- 3. L'état du jeu ----------
// Ces variables changent pendant la partie (d'où let, et pas const)
let numeroNiveau = 0; // position du niveau en cours dans NIVEAUX (0 = le premier)
const niveauxFaits = new Set(); // les numéros des niveaux terminés
let numeroManche = 0; // position de l'exercice en cours dans le niveau
let objetsRestants = 0; // combien d'objets il reste à poser dans cet exercice
// Pendant qu'on glisse : { objet, decalageX, decalageY }
// (null = on ne glisse rien)
let glissement = null;
let minuteurBravo = null; // le délai avant la fenêtre « Bravo »
let actionSuivante = null; // ce que fait le bouton de la fenêtre « Bravo »

// Raccourcis pour lire le niveau et l'exercice en cours
const niveauEnCours = () => NIVEAUX[numeroNiveau];
const mancheEnCours = () => niveauEnCours().manches[numeroManche];

// ---------- 4. L'affichage ----------

// Crée un onglet par niveau, en haut du jeu : un <li> qui contient un <button>
function afficherOnglets() {
  const onglets = NIVEAUX.map((niveau, index) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.textContent = niveau.nom;
    bouton.dataset.niveau = niveau.cle; // → sa couleur
    bouton.classList.toggle("actif", index === numeroNiveau);
    bouton.classList.toggle("fait", niveauxFaits.has(index));
    if (index === numeroNiveau) {
      bouton.setAttribute("aria-current", "step"); // « c'est l'étape en cours »
    }
    bouton.addEventListener("click", () => choisirNiveau(index));

    const onglet = document.createElement("li");
    onglet.append(bouton);
    return onglet;
  });
  listeNiveaux.replaceChildren(...onglets);
}

// Affiche l'écran par-dessus la zone de jeu.
// « action » est la fonction lancée quand on clique sur le bouton.
function afficherEcran(titre, texte, texteBouton, action) {
  lienSuivant.hidden = true; // afficherFin() le montrera
  consigne.hidden = true;

  ecranTitre.textContent = espacesInsecables(titre);
  ecranTexte.replaceChildren(...texteAvecGras(texte)); // ** = gras
  ecranBouton.textContent = texteBouton;
  ecranBouton.onclick = action;
  ecran.hidden = false;
  // Le focus permet de valider avec Entrée.
  // focusVisible: false : pas de contour orange, même au chargement de la page.
  ecranBouton.focus({ preventScroll: true, focusVisible: false });
}

// Présente le niveau en cours : couleur, onglets, écran « Commencer »
function presenterNiveau() {
  const niveau = niveauEnCours();
  page.dataset.niveau = niveau.cle; // → couleur et décor du niveau
  afficherOnglets();
  texteManche.textContent = "";
  afficherEcran(
    niveau.titre,
    `${niveau.introduction} ${niveau.manches.length} Exercices.`,
    "Commencer",
    () => {
      numeroManche = 0;
      demarrerManche();
    },
  );
}

// Quand on clique sur un onglet : on arrête l'exercice en cours
// et on présente le niveau choisi
function choisirNiveau(index) {
  arreterManche();
  afficherMessage(message, "");
  numeroNiveau = index;
  presenterNiveau();
}

// L'écran de fin : bravo, « Recommencer » ou « Activité suivante »
function afficherFin() {
  texteManche.textContent = "";
  afficherEcran(
    "Bravo, tu as réussi tous les niveaux !",
    "Tu sais **glisser-déposer** : déplacer un objet, le ranger au bon endroit, et ranger des fichiers sur l'ordinateur.",
    "Recommencer",
    () => {
      niveauxFaits.clear();
      numeroNiveau = 0;
      presenterNiveau();
    },
  );
  lienSuivant.hidden = false;
}

// ---------- 5. Les exercices ----------

// Crée un élément (un objet ou un dépôt) et le place dans la zone.
// classe : "objet" ou "depot" — reglage : une ligne de depots ou d'objets
// nom : le nom écrit sous le dessin (rien si on ne l'écrit pas)
function creerElement(classe, reglage, nom) {
  const element = document.createElement("div");
  element.className = classe;

  // Le dessin : une image (fichier SVG) ou un emoji
  let dessin;
  if (reglage.image) {
    dessin = document.createElement("img");
    dessin.src = `${DOSSIER_IMAGES}${reglage.image}.svg`;
    dessin.alt = ""; // décorative : le nom est écrit dessous
    dessin.draggable = false; // le navigateur ne lance pas son glisser d'image
  } else {
    dessin = document.createElement("span");
    dessin.setAttribute("aria-hidden", "true"); // l'emoji est décoratif
    dessin.textContent = reglage.dessin;
  }
  dessin.className = "dessin";
  element.append(dessin);

  if (nom) {
    const etiquette = document.createElement("span");
    etiquette.className = "etiquette";
    etiquette.textContent = nom;
    element.append(etiquette);
  }

  // Le JS donne les chiffres, le CSS fait la mise en page
  placer(element, reglage);
  element.style.setProperty("--taille", `${reglage.taille}px`);
  return element;
}

// Place un élément sur un point (x, y) donné en % de la zone
function placer(element, point) {
  element.style.setProperty("--x", `${point.x}%`);
  element.style.setProperty("--y", `${point.y}%`);
}

// Enlève les objets et les dépôts, et annule ce qui était prévu « pour plus tard »
function arreterManche() {
  clearTimeout(minuteurBravo);
  glissement = null;
  for (const ancien of zone.querySelectorAll(".objet, .depot")) {
    ancien.remove();
  }
}

// Lance l'exercice en cours : on vide la zone, puis on pose
// les dépôts et les objets
function demarrerManche() {
  const niveau = niveauEnCours();
  const manche = mancheEnCours();
  arreterManche();
  ecran.hidden = true;
  afficherMessage(message, "");
  texteManche.textContent = `Exercice ${numeroManche + 1} sur ${niveau.manches.length}`;
  consigne.replaceChildren(...texteAvecGras(manche.consigne));
  consigne.hidden = false;

  // Les dépôts d'abord, les objets ensuite : les objets passent par-dessus
  for (const reglage of manche.depots) {
    const nom = reglage.forme === "rond" ? "" : reglage.nom;
    const depot = creerElement("depot", reglage, nom);
    depot.classList.add(reglage.forme); // rond, bac ou icone
    depot.dataset.depot = reglage.id; // → la couleur de la poubelle
    zone.append(depot);
  }
  manche.objets.forEach((reglage, index) => {
    const nom = niveau.montrerNoms ? reglage.nom : "";
    const objet = creerElement("objet", reglage, nom);
    objet.dataset.index = index; // pour retrouver son réglage
    zone.append(objet);
  });
  objetsRestants = manche.objets.length;
}

// ---------- 6. Glisser l'objet ----------
// Les Pointer Events marchent pareil à la souris, au pavé tactile
// et au doigt. Un glisser se fait en 3 temps :
//   pointerdown : on appuie   → on attrape l'objet
//   pointermove : on bouge    → l'objet suit
//   pointerup   : on relâche  → on lâche l'objet

// 1. On appuie sur l'objet
function attraper(evenement) {
  const objet = evenement.target.closest(".objet");
  // Seulement sur l'objet, et seulement avec le bouton gauche
  // (button 0 = bouton gauche, ou le doigt sur un écran tactile)
  if (!objet || evenement.button !== 0) return;
  // Déjà posé au bon endroit : on ne le reprend plus
  if (objet.classList.contains("depose")) return;

  evenement.preventDefault(); // le navigateur ne lance pas son propre glisser
  objet.classList.remove("se-place"); // il suit la souris tout de suite
  afficherMessage(message, ""); // on efface « Ce n'est pas le bon endroit »
  // L'objet garde la souris, même si elle va plus vite que lui
  objet.setPointerCapture(evenement.pointerId);
  objet.classList.add("attrape");

  // L'endroit où on a attrapé l'objet, par rapport à son centre :
  // il reste sous la souris pendant tout le glisser
  const cadreObjet = objet.getBoundingClientRect();
  glissement = {
    objet,
    decalageX: evenement.clientX - (cadreObjet.left + cadreObjet.width / 2),
    decalageY: evenement.clientY - (cadreObjet.top + cadreObjet.height / 2),
  };
}

// 2. On bouge en gardant le bouton enfoncé
function deplacer(evenement) {
  if (!glissement) return; // on bouge sans rien tenir : rien à faire

  const cadreZone = zone.getBoundingClientRect();
  // Position du centre de l'objet, comptée depuis le coin de la zone
  const x = evenement.clientX - glissement.decalageX - cadreZone.left;
  const y = evenement.clientY - glissement.decalageY - cadreZone.top;
  // On reste dans la zone : entre 0 et sa largeur (ou sa hauteur)
  const xDansZone = Math.min(Math.max(x, 0), cadreZone.width);
  const yDansZone = Math.min(Math.max(y, 0), cadreZone.height);

  // Pendant le glisser, la position est en pixels (et plus en %)
  glissement.objet.style.setProperty("--x", `${xDansZone}px`);
  glissement.objet.style.setProperty("--y", `${yDansZone}px`);

  // Le dépôt sous l'objet s'éclaire : « tu peux lâcher ici »
  const depotVise = depotSous(glissement.objet);
  for (const depot of zone.querySelectorAll(".depot")) {
    depot.classList.toggle("vise", depot === depotVise);
  }
}

// Le dépôt qui est sous le centre de l'objet (null s'il n'y en a pas).
// Rond : le centre de l'objet doit être dans le cercle.
// Poubelle ou icône : le centre de l'objet doit être dans le rectangle.
function depotSous(objet) {
  const cadreObjet = objet.getBoundingClientRect();
  const centreX = cadreObjet.left + cadreObjet.width / 2;
  const centreY = cadreObjet.top + cadreObjet.height / 2;

  for (const depot of zone.querySelectorAll(".depot")) {
    const cadre = depot.getBoundingClientRect();
    if (depot.classList.contains("rond")) {
      // L'écart entre les deux centres, puis la distance en ligne droite
      // (Math.hypot = Pythagore), comparée au rayon du cercle
      const ecartX = centreX - (cadre.left + cadre.width / 2);
      const ecartY = centreY - (cadre.top + cadre.height / 2);
      if (Math.hypot(ecartX, ecartY) <= cadre.width / 2) return depot;
    } else if (
      centreX >= cadre.left &&
      centreX <= cadre.right &&
      centreY >= cadre.top &&
      centreY <= cadre.bottom
    ) {
      return depot;
    }
  }
  return null;
}

// 3. On relâche le bouton
// (pointercancel : le système a interrompu le geste, ce n'est pas un échec)
function lacher(evenement) {
  if (!glissement) return;
  const { objet } = glissement;
  objet.classList.remove("attrape");
  glissement = null;
  for (const depot of zone.querySelectorAll(".depot.vise")) {
    depot.classList.remove("vise");
  }

  const niveau = niveauEnCours();
  const manche = mancheEnCours();
  const reglage = manche.objets[objet.dataset.index];
  const depot = evenement.type === "pointerup" ? depotSous(objet) : null;
  const reussi = depot !== null && depot.dataset.depot === reglage.depot;

  // L'objet va tout seul à sa place : au milieu du dépôt, ou à son départ
  objet.classList.add("se-place");

  if (!reussi) {
    placer(objet, reglage);
    if (depot) {
      afficherMessage(
        message,
        espacesInsecables(niveau.messages.mauvaisDepot),
        "attention",
      );
    } else if (evenement.type === "pointerup") {
      afficherMessage(
        message,
        espacesInsecables(niveau.messages.aCote),
        "attention",
      );
    }
    return;
  }

  // Réussi : l'objet va au milieu du dépôt et on ne peut plus le prendre.
  // Dans un panier (rond), il reste visible ;
  // dans une poubelle ou un dossier, il rentre dedans.
  placer(
    objet,
    manche.depots.find((d) => d.id === reglage.depot),
  );
  objet.classList.add("depose");
  if (!depot.classList.contains("rond")) {
    objet.classList.add("rentre");
  }
  afficherMessage(
    message,
    espacesInsecables(niveau.messages.bienPose),
    "succes",
  );

  objetsRestants--;
  if (objetsRestants === 0) {
    minuteurBravo = setTimeout(ouvrirBravo, DELAI_BRAVO);
  }
}

// Un seul écouteur par événement, sur la zone (qui ne change pas) :
// les objets sont recréés à chaque exercice, mais leurs événements
// remontent jusqu'à la zone
zone.addEventListener("pointerdown", attraper);
zone.addEventListener("pointermove", deplacer);
zone.addEventListener("pointerup", lacher);
zone.addEventListener("pointercancel", lacher);

// ---------- 7. La fenêtre « Bravo » ----------

// Ouvre la fenêtre et prépare son bouton : exercice suivant,
// niveau suivant, ou fin
function ouvrirBravo() {
  const niveau = niveauEnCours();
  let phrase;
  let texteBouton;

  if (numeroManche < niveau.manches.length - 1) {
    // 1. Il reste des exercices dans ce niveau
    phrase = "Tu as réussi l'exercice !";
    texteBouton = "Exercice suivant →";
    actionSuivante = () => {
      numeroManche++;
      demarrerManche();
    };
  } else {
    // 2. Le niveau est terminé : la coche ✓ apparaît sur l'onglet
    niveauxFaits.add(numeroNiveau);
    afficherOnglets();

    if (niveauxFaits.size === NIVEAUX.length) {
      // 3. Tous les niveaux sont réussis, dans n'importe quel ordre
      phrase = "Tu as réussi tous les niveaux !";
      texteBouton = "Terminer →";
      actionSuivante = afficherFin;
    } else {
      // 4. Sinon, le premier niveau pas encore réussi
      const suivant = NIVEAUX.findIndex((_, index) => !niveauxFaits.has(index));
      phrase = `Tu as réussi le niveau « ${niveau.nom} » !`;
      texteBouton = "Niveau suivant →";
      actionSuivante = () => {
        numeroNiveau = suivant;
        presenterNiveau();
        // On remonte aux onglets, pour voir le nouveau niveau
        listeNiveaux.scrollIntoView({ block: "start" });
      };
    }
  }

  bravoTexte.textContent = espacesInsecables(phrase);
  bravoBouton.textContent = texteBouton;
  bravo.showModal(); // la fenêtre s'ouvre au milieu de l'écran, le fond s'assombrit
  bravoBouton.focus({ focusVisible: false }); // Entrée marche, sans contour
}

// Le bouton ferme la fenêtre, enlève les objets, puis lance la suite
bravoBouton.addEventListener("click", () => {
  bravo.close();
  arreterManche();
  afficherMessage(message, "");
  plateau.scrollIntoView({ block: "nearest" }); // le jeu reste bien visible
  actionSuivante();
});

// La touche Échap ferme normalement une fenêtre <dialog>.
// Ici on l'empêche : sans le bouton, on resterait bloqué sans suite.
bravo.addEventListener("cancel", (evenement) => {
  evenement.preventDefault();
});

// ---------- 8. Démarrage ----------
presenterNiveau();
