import { monterPage, site, esc, paragraphes, avisBaron, avecLettrine } from "../app.js";
import { filet, fleuron } from "../ornements.js";
import membres from "../../../data/membres-ordre.js";
import rangs, { horsRangs } from "../../../data/rangs.js";
import { piecesExposees } from "../decompte.js";

const o = site.ordre;
const total = piecesExposees;

const nomRang = (m) => {
  const r = rangs.find((x) => x.numero === m.rang);
  return r ? (m.feminin ? r.feminin : r.nom) : "";
};
const formes = (r) => (r.feminin && r.feminin !== r.nom ? `${r.nom} · ${r.feminin}` : r.nom);

export const rendre = () => `
<div class="conteneur">
  <header class="entete-page">
    <p class="surtitre">Ordre de chevalerie</p>
    <h1>${esc(o.nom)}</h1>
    ${filet()}
  </header>

  <section class="ordre-heros section">
    <img class="blason apparait" src="${esc(o.blason)}" width="512" height="512"
      alt="Blason de ${esc(o.nom.replace(/^L'/, "l'"))}.">
    <div class="apparait">
      <span class="statut">${esc(o.statut)}</span>
      <h2>La Charte</h2>
      <div class="mesure">${avecLettrine(o.charte)}</div>
    </div>
  </section>

  ${o.origines ? `<section class="section apparait" aria-labelledby="titre-origines">
    <div class="titre-section">${fleuron()}<h2 id="titre-origines">Les Origines</h2></div>
    <div class="mesure">${paragraphes(o.origines)}</div>
  </section>` : ""}

  <section class="section apparait" aria-labelledby="titre-code">
    <div class="titre-section">${fleuron()}<h2 id="titre-code">Le Code</h2></div>
    <ol class="code">
      ${o.code.map((a) => `<li><h3>${esc(a.titre)}</h3><p>${esc(a.texte)}</p></li>`).join("")}
    </ol>
  </section>

  <section class="section apparait" aria-labelledby="titre-rangs">
    <div class="titre-section">${fleuron()}<h2 id="titre-rangs">Les Rangs</h2></div>
    <ol class="rangs" reversed>
      ${[...rangs]
        .reverse()
        .map(
          (r) => `<li>
        <span class="rang-numero" aria-hidden="true">${esc(String(r.numero))}</span>
        <div>
          <h3>${esc(formes(r))}</h3>
          <p class="rang-condition">${esc(r.condition)}</p>
          ${r.pouvoir ? `<p>${esc(r.pouvoir)}</p>` : ""}
        </div>
      </li>`
        )
        .join("")}
    </ol>
    <ul class="hors-rangs">
      ${horsRangs
        .map(
          (h) => `<li>
        <h3>${esc(h.nom)}</h3>
        <p class="hors-rangs-nature">${esc(h.nature)}</p>
        <p>${esc(h.texte)}</p>
      </li>`
        )
        .join("")}
    </ul>
    ${o.noviciat ? `<div class="noviciat">
      <h3>Le noviciat</h3>
      <p>${esc(o.noviciat)}</p>
    </div>` : ""}
  </section>

  <div class="deux-colonnes section">
    <section class="apparait" aria-labelledby="titre-membres">
      <div class="titre-section">${fleuron()}<h2 id="titre-membres">Les Membres</h2></div>
      <div class="tableau-defile">
        <table class="membres">
          <caption class="sr-only">Membres de ${esc(o.nom.replace(/^L'/, "l'"))}</caption>
          <thead><tr><th scope="col">Nom</th><th scope="col">Rang</th><th scope="col">Depuis</th></tr></thead>
          <tbody>
            ${membres
              .map((m) => `<tr><td>${esc(m.nom)}</td><td>${esc(nomRang(m))}</td><td>${esc(m.depuis || "")}</td></tr>`)
              .join("")}
          </tbody>
        </table>
      </div>
      <p class="legende">Effectif : ${membres.length} membre${membres.length > 1 ? "s" : ""}.</p>
    </section>

    <section class="compteur-petit apparait" aria-labelledby="titre-bilan">
      <div class="titre-section">${fleuron()}<h2 id="titre-bilan">Le Bilan</h2></div>
      <strong class="compteur-chiffre">${total}</strong>
      <p class="compteur-libelle">Ceinture${total > 1 ? "s" : ""} confisquée${total > 1 ? "s" : ""}</p>
      <p><a class="lien-fleche" href="musee.html">Voir la collection</a></p>
    </section>
  </div>

  <section class="appel section apparait" aria-labelledby="titre-appel">
    <p class="surtitre">Appel à candidatures</p>
    <h2 id="titre-appel">L'Ordre recrute</h2>
    <p>${esc(o.nom)} accueille toute personne d'épée et d'honneur qui souscrit au Code. Sont requis :</p>
    <ul>
      <li>savoir tenir une lame, et la retenir ;</li>
      <li>tenir les puissants pour des adversaires, et le public pour un ami ;</li>
      <li>porter sa propre ceinture, au moins pour commencer.</li>
    </ul>
    <p>${esc(o.candidature)}</p>
    ${o.lienCandidature ? `<p><a class="bouton" href="${esc(o.lienCandidature)}">Candidater</a></p>` : ""}
  </section>

  ${avisBaron("ordre")}
</div>`;

export const page = { cle: "ordre", titre: o.nom };

if (typeof document !== "undefined") monterPage({ ...page, contenu: rendre() });
