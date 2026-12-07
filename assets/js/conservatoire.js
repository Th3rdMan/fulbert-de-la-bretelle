// Éléments communs aux trois espaces du Conservatoire de la Ceinture :
// le plan (trois cases, « Vous êtes ici ») et le retour au vestibule.
import { site, esc } from "./app.js";

const m = site.musee;

// Les trois espaces, dans l'ordre du plan. « cle » est celle de la page.
export const ESPACES = [
  { cle: "musee", href: "musee.html", nom: m.entree.nom },
  { cle: "trophees", href: "salle-des-trophees.html", nom: m.trophees.nom },
  { cle: "galerie-royale", href: "galerie-royale.html", nom: m.galerieRoyale.nom },
];
const espace = (cle) => ESPACES.find((e) => e.cle === cle);

// Plan : les deux salles en haut, l'Entrée en bas, sur toute la largeur.
export function plan(ici) {
  const caseDe = (cle, classe) => {
    const e = espace(cle);
    const nom = `<span class="plan-nom">${esc(e.nom)}</span>`;
    return e.cle === ici
      ? `<li class="plan-case ${classe} plan-ici" aria-current="location">${nom}<span class="plan-marque">${esc(m.plan.ici)}</span></li>`
      : `<li class="plan-case ${classe}"><a href="${e.href}">${nom}</a></li>`;
  };
  return `<nav class="plan-conservatoire" aria-label="${esc(m.plan.titre)}">
    <p class="plan-titre">${esc(m.plan.titre)}</p>
    <ol class="plan-cases">
      ${caseDe("trophees", "plan-gauche")}
      ${caseDe("galerie-royale", "plan-droite")}
      ${caseDe("musee", "plan-bas")}
    </ol>
  </nav>`;
}

export const retour = () =>
  `<p class="retour-vestibule"><a href="musee.html">${esc(m.retour)}</a></p>`;

// En-tête commun aux deux salles : retour et plan, puis le nom gravé.
export const enteteSalle = ({ cle, chapeau = "", suite = "" }) => `
  <div class="salle-chemin">
    ${retour()}
    ${plan(cle)}
  </div>
  <header class="musee-accueil apparait">
    <p class="surtitre">${esc(m.titre)}</p>
    <h1 class="nom-grave">${esc(espace(cle).nom)}</h1>
    ${chapeau ? `<p class="chapeau">${esc(chapeau)}</p>` : ""}
    ${suite}
  </header>`;
