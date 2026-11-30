import { sansAccents } from "../../../outils.js";

// Les mots à recopier, rangés par thème pour s'y retrouver.
// Tout en minuscules (l'affichage les met en majuscules).
// Les accents sont permis : la personne peut taper sans accent.
const MOTS = [
  // Se présenter
  "bonjour",
  "merci",
  "oui",
  "non",
  "nom",
  "prénom",
  "femme",
  "homme",
  "âge",
  "adresse",
  "téléphone",
  "signature",
  // La famille
  "maman",
  "papa",
  "enfant",
  "bébé",
  // En ville
  "rue",
  "maison",
  "école",
  "mairie",
  "parc",
  "gare",
  "bus",
  "tram",
  "métro",
  "voiture",
  // Le temps
  "jour",
  "nuit",
  "matin",
  "soir",
  "hier",
  "demain",
  // Les animaux
  "chat",
  "chien",
  // Les lieux
  "lyon",
  "villeurbanne",
  "france",
  // La santé
  "médecin",
  "docteur",
  "pharmacie",
  "hôpital",
  // Les courses
  "pain",
  "eau",
  "lait",
  "fruit",
  "magasin",
  "prix",
  "euro",
  // Les démarches
  "travail",
  "papier",
  "poste",
  "banque",
  "date",
];

const modele = document.getElementById("modele");
const reponseMot = document.getElementById("reponse");
const compteur = document.getElementById("compteur");
let score = 0;

let motActuel = modele.textContent;
let motsRestants = [...MOTS];
let dernierValide = "";

document.addEventListener("click", () => {
  reponseMot.focus();
});

function nouveauMot() {
  if (motsRestants.length === 0) {
    motsRestants = [...MOTS];
  }

  const index = Math.floor(Math.random() * motsRestants.length);
  motActuel = motsRestants[index];
  motsRestants.splice(index, 1);
  return motActuel;
}

function majLettres() {
  const nb = reponseMot.value.length;
  [...modele.children].forEach((span, i) => {
    span.classList.toggle("fait", i < nb);
    span.classList.toggle("courante", i === nb);
  });
}

function afficherMot() {
  const mot = nouveauMot();

  modele.replaceChildren(
    ...mot.split("").map((lettre) => {
      const span = document.createElement("span");
      span.textContent = lettre;
      return span;
    }),
  );
  dernierValide = "";
  reponseMot.value = "";
  reponseMot.maxLength = mot.length;
  majLettres();
}

reponseMot.addEventListener("input", () => {
  const nom = motActuel;

  const saisie = reponseMot.value.toLowerCase();
  // Le début du mot attendu, de la même longueur que ce qui est tapé
  const debutAttendu = nom.slice(0, saisie.length);

  // On compare SANS les accents : taper "pre" est accepté pour "pré"
  if (sansAccents(saisie) !== sansAccents(debutAttendu)) {
    reponseMot.value = dernierValide;
    reponseMot.classList.add("invalide");
    majLettres();
    setTimeout(() => {
      reponseMot.classList.remove("invalide");
    }, 400);
    return;
  }

  // On affiche la bonne orthographe : "pre" devient "pré"
  dernierValide = debutAttendu;
  reponseMot.value = debutAttendu;
  majLettres();

  if (debutAttendu === nom) {
    reponseMot.value = "✓ Bravo !";
    reponseMot.disabled = true;
    reponseMot.classList.add("valide");
    score++;
    compteur.textContent = score;
    setTimeout(() => {
      reponseMot.classList.remove("valide");
      reponseMot.disabled = false;
      afficherMot();
      reponseMot.focus();
    }, 1000);
  }
});

afficherMot();
