// L'Entrée du Conservatoire de la Ceinture (musee.html) : vestibule,
// coupole peinte, portes des deux salles, informations pratiques et plan.
import { monterPage, site, baron, esc } from "../app.js";
import { filet, fleuron, ceinture, socle } from "../ornements.js";
import { piecesExposees, prisesRefusees } from "../decompte.js";
import { plan, ESPACES } from "../conservatoire.js";
import galerieRoyale from "../../../data/galerie-royale.js";
import ceintures from "../../../data/ceintures.js";
import prises from "../../../data/prises.js";

const m = site.musee;
const e = m.entree;

const valeurs = { exposees: piecesExposees, refusees: prisesRefusees, oeuvres: galerieRoyale.length };
const remplir = (t) => t.replace(/\{(\w+)\}/g, (tout, k) => (k in valeurs ? valeurs[k] : tout));

const porte = (cle, cleTexte, motif) => {
  const s = ESPACES.find((x) => x.cle === cle);
  return `<li class="porte apparait">
      <a href="${s.href}">
        <span class="porte-fronton nom-grave">${esc(s.nom)}</span>
        <span class="porte-baie" aria-hidden="true">
          <span class="porte-motif">${motif}</span>
          <span class="porte-entrer">${esc(e.portes.entrer)}</span>
        </span>
        <span class="porte-legende">${esc(remplir(e.portes[cleTexte])).replace(/\n/g, "<br>")}</span>
      </a>
    </li>`;
};

const infos = e.infos.lignes;

export const rendre = () => `
<div class="conteneur">
  <header class="musee-accueil apparait">
    <p class="surtitre">${esc(m.surtitre)}</p>
    <h1>${esc(m.titre)}</h1>
    <p class="chapeau">${esc(e.chapeau)}</p>
  </header>

  <figure class="coupole apparait" id="coupole">
    <p class="surtitre">${esc(e.coupole.surtitre)}</p>
    <div class="coupole-voute">
      <img src="${esc(e.coupole.image)}" alt="${esc(e.coupole.alt)}" loading="lazy">
    </div>
    <figcaption class="cartel cartel-coupole">
      <p class="cartel-titre">${esc(e.coupole.titre)}</p>
      <p class="cartel-detail">${esc(e.coupole.cartel)}</p>
    </figcaption>
  </figure>

  <section class="section portes-section" aria-labelledby="titre-portes">
    <div class="titre-section">${fleuron()}<h2 id="titre-portes">${esc(e.portes.titre)}</h2></div>
    <ul class="portes">
      ${porte("trophees", "trophees", ceinture())}
      ${porte("galerie-royale", "galerieRoyale", `<span class="porte-socle">${socle()}</span>`)}
    </ul>
  </section>

  ${filet()}

  <div class="vestibule section">
    <section class="apparait" aria-labelledby="titre-infos">
      <h2 class="vestibule-titre" id="titre-infos">${esc(e.infos.titre)}</h2>
      <dl class="infos-pratiques">
        ${infos.map((l) => `<div><dt>${esc(l.libelle)}</dt><dd>${esc(l.texte)}</dd></div>`).join("")}
      </dl>
    </section>

    <section class="apparait" aria-labelledby="titre-reglement">
      <h2 class="vestibule-titre" id="titre-reglement">${esc(e.reglement.titre)}</h2>
      <ol class="reglement">
        ${e.reglement.articles.map((t) => `<li>${esc(t)}</li>`).join("")}
      </ol>
    </section>
  </div>

  <div class="vestibule-pied section">
    <aside class="gardien apparait" aria-labelledby="titre-gardien">
      <img src="${esc(baron.image)}" width="96" height="96" loading="lazy"
        alt="Monsieur le Baron, kanard blanc à la couronne de travers, au regard méprisant.">
      <div>
        <p class="surtitre" id="titre-gardien">${esc(e.gardien.titre)}</p>
        <p class="gardien-nom">${esc(e.gardien.nom)}</p>
        <p>${esc(e.gardien.texte)}</p>
      </div>
    </aside>
    ${plan("musee")}
  </div>
</div>`;

export const page = { cle: "musee", titre: m.titre };

// Anciens liens musee.html#<pièce> (avant le déménagement de la collection) :
// on renvoie le visiteur à la pièce, dans la Salle des Trophées.
const ANCIENNES_ANCRES = new Set([...ceintures, ...prises].map((p) => p.id));

if (typeof document !== "undefined") {
  const ancre = decodeURIComponent(location.hash.slice(1));
  if (ANCIENNES_ANCRES.has(ancre)) location.replace(`salle-des-trophees.html#${encodeURIComponent(ancre)}`);
  else monterPage({ ...page, contenu: rendre() });
}
