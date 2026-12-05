// Décomptes de prises, calculés depuis data/prises.js et data/ceintures.js.
// Toutes les pages (accueil, Ordre, Conservatoire, avis du Baron) passent
// par ici : aucun nombre de prises n'est écrit en dur dans le site.
import ceintures from "../../data/ceintures.js";
import prises from "../../data/prises.js";

export const prisesTotal = prises.length;
export const prisesHomologuees = prises.filter((p) => p.homologuee).length;
export const prisesRefusees = prisesTotal - prisesHomologuees;
// Pièces exposées : ceintures confisquées + prises homologuées.
export const piecesExposees = ceintures.length + prisesHomologuees;

const LETTRES = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix",
  "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf", "vingt"];

// Nombre en toutes lettres jusqu'à vingt, en chiffres au-delà.
// feminin : « une » au lieu de « un » ; majuscule : première lettre capitale.
export const enLettres = (n, { feminin = false, majuscule = false } = {}) => {
  let t = LETTRES[n] ?? String(n);
  if (n === 1 && feminin) t = "une";
  return majuscule ? t.charAt(0).toUpperCase() + t.slice(1) : t;
};
