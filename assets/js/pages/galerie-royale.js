// La Galerie Royale du Conservatoire (galerie-royale.html) : l'Histoire de
// Ruthvénie vue par Fulbert. Œuvres dans data/galerie-royale.js.
import { monterPage, site, esc, numero, paragraphes } from "../app.js";
import { filet, socle, icones } from "../ornements.js";
import { enteteSalle, retour } from "../conservatoire.js";
import galerieRoyale from "../../../data/galerie-royale.js";

const m = site.musee;
const g = m.galerieRoyale;

// De la plus ancienne à la plus récente d'après « tri » ; à date égale,
// l'ordre du fichier est conservé.
const oeuvres = galerieRoyale
  .map((o, rang) => ({ o, rang }))
  .sort((x, y) => (x.o.tri || "").localeCompare(y.o.tri || "") || x.rang - y.rang)
  .map(({ o }) => o);

const oeuvre = (o, i) => `<article class="oeuvre apparait" id="${esc(o.id)}" aria-labelledby="titre-${esc(o.id)}">
    <button type="button" class="oeuvre-visuel" data-index="${i}" aria-label="Agrandir : ${esc(o.titre)}">
      <img src="${esc(o.image)}" alt="${esc(o.titre)}, ${esc(o.technique)}." loading="lazy">
    </button>
    <div class="cartel cartel-oeuvre">
      <span class="cartel-numero">N° ${numero(i + 1)}${o.date ? ` · ${esc(o.date)}` : ""}</span>
      <h2 class="cartel-titre" id="titre-${esc(o.id)}">${esc(o.titre)}</h2>
      <p class="cartel-detail">${esc(o.technique)}. De la main de ${esc(site.nom)}.</p>
      <div class="cartel-legende">${paragraphes(o.legende)}</div>
    </div>
  </article>`;

const emplacementLibre = () => `<li class="oeuvre-libre apparait">
      <div class="oeuvre-libre-socle" role="img" aria-label="Emplacement vide">${socle()}</div>
      <p class="cartel-numero">${esc(g.emplacementVide)}</p>
      <p class="cartel-detail">${esc(g.emplacementNote)}</p>
    </li>`;

export const rendre = () => `
<div class="conteneur">
  ${enteteSalle({ cle: "galerie-royale", chapeau: g.chapeau })}

  <aside class="avertissement-conservatoire apparait" aria-labelledby="titre-avertissement">
    <p class="surtitre" id="titre-avertissement">${esc(g.avertissement.titre)}</p>
    <p>${esc(g.avertissement.texte)}</p>
  </aside>

  <section class="salle salle-royale" aria-label="${esc(g.nom)}">
    ${oeuvres.map(oeuvre).join("")}
    ${g.emplacementsLibres ? `<ul class="oeuvres-libres">${Array.from({ length: g.emplacementsLibres }, emplacementLibre).join("")}</ul>` : ""}
  </section>

  <dialog class="visionneuse" aria-label="Œuvre agrandie">
    <button class="bouton-icone fermer" type="button" aria-label="Fermer">${icones.fermer}</button>
    <figure><img alt=""><figcaption><strong></strong><span></span></figcaption></figure>
  </dialog>

  ${filet()}

  ${retour()}
</div>`;

export const page = { cle: "galerie-royale", rubrique: "musee", titre: g.nom };

export function apres() {
  const dialogue = document.querySelector(".visionneuse");
  const img = dialogue.querySelector("img");
  let declencheur = null;
  document.querySelectorAll(".oeuvre-visuel").forEach((b) => {
    b.addEventListener("click", () => {
      const o = oeuvres[Number(b.dataset.index)];
      img.src = o.image;
      img.alt = b.querySelector("img").alt;
      dialogue.querySelector("figcaption strong").textContent = o.titre;
      dialogue.querySelector("figcaption span").textContent = `${o.technique}${o.date ? `, ${o.date}` : ""}`;
      declencheur = b;
      dialogue.showModal();
    });
  });
  dialogue.querySelector(".fermer").addEventListener("click", () => dialogue.close());
  dialogue.addEventListener("click", (ev) => { if (ev.target === dialogue) dialogue.close(); });
  dialogue.addEventListener("close", () => declencheur && declencheur.focus());
}

if (typeof document !== "undefined") {
  monterPage({ ...page, contenu: rendre() });
  apres();
}
