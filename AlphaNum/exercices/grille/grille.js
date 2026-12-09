import { melanger } from "../../../outils.js";

// =========================================================
// grille.js — exercice « Retrouver une lettre »
// Une lettre est affichée au-dessus d'une grille : il faut
// cliquer sur toutes les cases où elle se trouve.
// =========================================================

// ---------- 1. Les réglages : on peut changer ces valeurs ----------

// La taille de la grille (menu « Grille »).
// cote : le nombre de cases par ligne (et par colonne).
// aTrouver : combien de fois la lettre cherchée est dans la grille.
const TAILLES = {
  petite: { cote: 5, aTrouver: 4 },
  moyenne: { cote: 6, aTrouver: 5 },
  grande: { cote: 7, aTrouver: 7 },
};

// La difficulté (menu « Niveau »).
// partRessemblantes : la part des autres cases qui reçoit une lettre
// qui ressemble à la lettre cherchée (0 = aucune, 0.7 = 70 %).
const NIVEAUX = {
  facile: { partRessemblantes: 0 },
  moyen: { partRessemblantes: 0.3 },
  difficile: { partRessemblantes: 0.7 },
};

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// Les lettres qui se ressemblent, rangées par groupes.
// Une lettre peut être dans plusieurs groupes (ex. N : avec M et avec H).
// Pour trouver les ressemblantes d'une lettre, on prend tous les
// groupes où elle se trouve.
const RESSEMBLANTES = {
  majuscules: [
    ["B", "D", "P", "R"],
    ["E", "F", "B", "K"],
    ["M", "N", "W"],
    ["N", "H", "M", "W"],
    ["O", "Q", "C", "G"],
    ["I", "L", "T", "J"],
    ["U", "V", "Y"],
    ["K", "X", "E", "Y"],
    ["A", "V", "Y"],
    ["S", "Z"],
  ],
  minuscules: [
    ["b", "d", "p", "q"],
    ["m", "n", "u", "h"],
    ["a", "o", "e", "c"],
    ["i", "j", "l", "t", "f"],
    ["v", "w", "y"],
    ["n", "r", "m", "v", "h"],
    ["g", "q", "y", "j"],
    ["h", "k", "b", "d", "n"],
    ["k", "x", "h"],
    ["s", "z"],
  ],
};

// Les lettres qu'on ne peut pas distinguer avec la police du site :
// le I majuscule et le l minuscule. En mode mélange, on ne met jamais
// l'une dans la grille quand on cherche l'autre.
const JUMELLES = { I: "l", l: "I" };

// Le plafond : une même lettre ressemblante n'est jamais mise plus de
// PLAFOND_RESSEMBLANTE fois le nombre de lettres à trouver.
// Ex. 7 S à trouver et un plafond de 2 → 14 Z au maximum.
// Évite une grille remplie d'une seule lettre (S et Z n'ont qu'une ressemblante).
const PLAFOND_RESSEMBLANTE = 2;

// ---------- 2. Le tirage de la grille ----------

// Une lettre prise au hasard dans une liste
function auHasard(liste) {
  return liste[Math.floor(Math.random() * liste.length)];
}

// Les casses du mode choisi : ["majuscules"], ["minuscules"],
// ou les deux en mode mélange
function cassesDuMode(mode) {
  return mode === "melange" ? ["majuscules", "minuscules"] : [mode];
}

// Une lettre écrite dans une casse : "B" → "b" en minuscules
function ecrireEn(lettre, casse) {
  return casse === "majuscules" ? lettre : lettre.toLowerCase();
}

// Les ressemblantes d'une lettre : toutes les lettres des groupes
// où elle se trouve, sans elle-même et sans doublon.
// new Set(…) garde chaque lettre une seule fois.
function ressemblantesDe(lettre, casse) {
  const groupes = RESSEMBLANTES[casse].filter((groupe) =>
    groupe.includes(lettre),
  );
  const lettres = new Set(groupes.flat());
  lettres.delete(lettre);
  return [...lettres];
}

// Fabrique une nouvelle grille.
// Renvoie les lettres à trouver (["B"], ["b"] ou ["B", "b"])
// et la liste des lettres de toutes les cases, dans le désordre.
function tirerGrille(mode, taille, niveau) {
  const { cote, aTrouver } = TAILLES[taille];
  const { partRessemblantes } = NIVEAUX[niveau];
  const casses = cassesDuMode(mode);

  // La lettre cherchée, en majuscule et/ou en minuscule
  const lettre = auHasard(ALPHABET);
  const lettresATrouver = casses.map((casse) => ecrireEn(lettre, casse));

  // Les lettres à ne jamais mettre dans la grille :
  // la lettre cherchée et ses jumelles (I et l)
  const interdites = new Set(lettresATrouver);
  for (const lettreATrouver of lettresATrouver) {
    const jumelle = JUMELLES[lettreATrouver];
    if (jumelle) interdites.add(jumelle);
  }

  // Panier 1 : les lettres qui ressemblent à la lettre cherchée
  const panierRessemblantes = casses
    .flatMap((casse, i) => ressemblantesDe(lettresATrouver[i], casse))
    .filter((possible) => !interdites.has(possible));

  // Panier 2 : toutes les autres lettres
  const panierAutres = casses
    .flatMap((casse) => ALPHABET.map((majuscule) => ecrireEn(majuscule, casse)))
    .filter(
      (possible) =>
        !interdites.has(possible) && !panierRessemblantes.includes(possible),
    );

  // Combien de cases pour chaque panier
  const nombreAutresCases = cote * cote - aTrouver;
  const nombreRessemblantes = Math.round(nombreAutresCases * partRessemblantes);

  // Les ressemblantes : on prépare un « sac » où chaque ressemblante est
  // mise autant de fois que le plafond, on le mélange, et on pioche dedans.
  // S'il n'y a pas assez de lettres dans le sac, on en prend moins :
  // les lettres « autres » complèteront.
  const plafond = PLAFOND_RESSEMBLANTE * aTrouver;
  const sac = panierRessemblantes.flatMap((ressemblante) =>
    Array(plafond).fill(ressemblante),
  );
  const ressemblantes = melanger(sac).slice(0, nombreRessemblantes);

  // On remplit la grille, puis on mélange.
  // Array.from({ length: n }, …) fabrique une liste de n éléments.
  // i % lettresATrouver.length : en mode mélange, on alterne B, b, B, b…
  const cases = [
    ...Array.from(
      { length: aTrouver },
      (_, i) => lettresATrouver[i % lettresATrouver.length],
    ),
    ...ressemblantes,
    ...Array.from({ length: nombreAutresCases - ressemblantes.length }, () =>
      auHasard(panierAutres),
    ),
  ];

  return { lettresATrouver, cases: melanger(cases) };
}

// ---------- 3. Les éléments de la page ----------
const menuLettres = document.getElementById("lettres");
const menuTaille = document.getElementById("taille");
const menuNiveau = document.getElementById("niveau");
const lettreCherchee = document.getElementById("lettre-cherchee");
const grille = document.getElementById("grille");
const messageScore = document.getElementById("score");
const boutonNouvelleGrille = document.getElementById("nouvelle-grille");

// ---------- 4. Ce qui change pendant le jeu ----------
let lettresATrouver = []; // ex. ["B"], ou ["B", "b"] en mode mélange
let resteATrouver = 0; // combien de bonnes lettres ne sont pas encore cliquées
let nombreBons = 0;
let nombreMauvais = 0;

// ---------- 5. Afficher une nouvelle grille ----------
function nouvelleGrille() {
  const tirage = tirerGrille(
    menuLettres.value,
    menuTaille.value,
    menuNiveau.value,
  );
  lettresATrouver = tirage.lettresATrouver;
  resteATrouver = TAILLES[menuTaille.value].aTrouver;
  nombreBons = 0;
  nombreMauvais = 0;

  // La lettre cherchée dans le cadre orange : « B », ou « B b »
  lettreCherchee.textContent = tirage.lettresATrouver.join(" ");

  // grille.css lit data-taille pour choisir le nombre de colonnes
  grille.dataset.taille = menuTaille.value;

  // Une case = un bouton avec une lettre
  const cases = tirage.cases.map((lettre) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "case";
    bouton.textContent = lettre;
    return bouton;
  });
  grille.replaceChildren(...cases);

  // On efface le score et le bouton de la grille précédente
  messageScore.textContent = "";
  boutonNouvelleGrille.hidden = true;
}

// ---------- 6. Cliquer sur une case ----------
// Un seul écouteur sur toute la grille (et pas un par case) :
// closest(".case") retrouve la case sur laquelle on a cliqué.
function cliquerCase(evenement) {
  const caseCliquee = evenement.target.closest(".case");

  // On ne fait rien : à côté d'une case, sur une case déjà coloriée,
  // ou quand la grille est finie
  if (
    !caseCliquee ||
    caseCliquee.classList.contains("bonne") ||
    caseCliquee.classList.contains("mauvaise") ||
    resteATrouver === 0
  ) {
    return;
  }

  const lettre = caseCliquee.textContent;

  if (lettresATrouver.includes(lettre)) {
    caseCliquee.classList.add("bonne");
    caseCliquee.setAttribute("aria-label", `${lettre}, trouvée`);
    nombreBons++;
    resteATrouver--;
  } else {
    caseCliquee.classList.add("mauvaise");
    caseCliquee.setAttribute("aria-label", `${lettre}, erreur`);
    nombreMauvais++;
  }

  // Toutes les bonnes lettres sont trouvées : c'est fini
  if (resteATrouver === 0) {
    afficherScore();
  }
}

// ---------- 7. La fin : le score et « Nouvelle grille » ----------
// .succes (vert) et .erreur (rouge) viennent de styles.css.
// \u00a0 : espace insécable avant les deux-points.
function afficherScore() {
  const bons = document.createElement("span");
  bons.className = "succes";
  bons.textContent = `✓ Bon\u00a0: ${nombreBons}`;

  const mauvais = document.createElement("span");
  mauvais.className = "erreur";
  mauvais.textContent = `✗ Mauvais\u00a0: ${nombreMauvais}`;

  messageScore.replaceChildren(bons, " · ", mauvais);
  boutonNouvelleGrille.hidden = false;
  boutonNouvelleGrille.focus(); // au clavier, on est déjà sur le bouton
}

// ---------- 8. Démarrage ----------
// Quand on change un réglage, une nouvelle grille arrive tout de suite
for (const menu of [menuLettres, menuTaille, menuNiveau]) {
  menu.addEventListener("change", nouvelleGrille);
}

grille.addEventListener("click", cliquerCase);
boutonNouvelleGrille.addEventListener("click", nouvelleGrille);

nouvelleGrille();
