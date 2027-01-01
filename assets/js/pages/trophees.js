import { monterPage, site, esc, avisBaron, numero, romain } from "../app.js";
import { filet, socle, ceinture, chausses, icones } from "../ornements.js";
import ceintures from "../../../data/ceintures.js";
import prises from "../../../data/prises.js";
import { piecesExposees, prisesRefusees, enLettres } from "../decompte.js";
import { enteteSalle, retour } from "../conservatoire.js";

// La Salle des Trophées : la collection de l'Ordre (Salle I, Salle annexe),
// telle qu'elle occupait autrefois la page unique du Conservatoire.

const m = site.musee;

// Les prises homologuées rejoignent la collection, après les ceintures.
const pieces = [
  ...ceintures,
  ...prises
    .filter((p) => p.homologuee)
    .map((p) => ({ id: p.id, porteur: p.nom, titre: p.numero, lieu: p.lieu, date: p.date, image: p.image, confisqueePar: p.soumisPar })),
];
// Salle annexe : de la plus ancienne à la plus récente d'après « tri »
// (AAAA-MM-JJ ; à date égale, l'ordre du fichier est conservé). Le chiffre
// romain du cartel se déduit du rang dans cet ordre.
const refusees = prises
  .filter((p) => !p.homologuee)
  .map((p, rang) => ({ p, rang }))
  .sort((a, b) => (a.p.tri || "").localeCompare(b.p.tri || "") || a.rang - b.rang)
  .map(({ p }, i) => ({ ...p, numero: `${p.numero} ${romain(i + 1)}` }));
const total = piecesExposees;
// Le motif commence toujours par une majuscule après « Motif du refus : ».
const majuscule = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : "");

// Vitrine vide, non numérotée : la salle en garde toujours quelques-unes
// après la dernière pièce exposée.
const vitrineLibre = () => `<li class="vitrine vitrine-libre apparait">
      <div class="vitrine-caisse" role="img" aria-label="Vitrine vide">
        <div class="vitrine-interieur">
          <div class="vitrine-socle">${socle()}</div>
          <p class="vitrine-mention">${esc(m.salle.vitrineVide)}</p>
        </div>
      </div>
      <div class="vitrine-pied" aria-hidden="true"></div>
    </li>`;

const vitrine = (piece, i) => {
  const n = numero(i + 1);
  const visuel = piece.image
    ? `<img src="${esc(piece.image)}" alt="Ceinture de ${esc(piece.porteur)}" loading="lazy">`
    : ceinture();
  return `<li class="vitrine${piece.image ? " vitrine-carte" : ""} apparait" id="${esc(piece.id)}">
    <div class="vitrine-caisse">
      <div class="vitrine-interieur">
        <div class="vitrine-piece">${visuel}</div>
        ${piece.image ? "" : `<div class="vitrine-socle">${socle()}</div>`}
      </div>
    </div>
    <div class="vitrine-pied" aria-hidden="true"></div>
    <div class="cartel">
      <span class="cartel-numero">N° ${n}${piece.date ? ` · ${esc(piece.date)}` : ""}</span>
      ${
        piece.confisqueePar
          ? `<div class="cartel-plaque">
        <p class="cartel-titre">${esc(piece.porteur)}</p>
        <p class="cartel-detail cartel-titre-porteur"><strong>${esc(piece.titre)}</strong></p>
      </div>
      <p class="cartel-detail cartel-soumission"><span aria-hidden="true">⚔ </span>Confisquée par ${esc(piece.confisqueePar)}</p>`
          : `<div class="cartel-plaque">
        <p class="cartel-titre">${esc(piece.porteur)}</p>
        <p class="cartel-detail">${esc(piece.titre)}${piece.lieu ? `. Confisquée à ${esc(piece.lieu)}` : ""}.</p>
      </div>`
      }
      ${piece.description ? `<p class="cartel-detail">${esc(piece.description)}</p>` : ""}
      ${piece.recit ? `<p class="cartel-recit">${esc(piece.recit)}</p>` : ""}
    </div>
  </li>`;
};

// Les visuels de la Salle annexe sont déjà des vitrines avec leur cartel
// gravé : on les montre tels quels, agrandissables au clic.
const vitrineRefusee = (p, i) => `<li class="prise-refusee apparait" id="${esc(p.id)}">
    ${
      p.image
        ? `<button type="button" class="prise-visuel" data-index="${i}" aria-label="Agrandir : ${esc(p.nom)}">
      <img src="${esc(p.image)}" alt="${esc(p.nom)} sous vitrine, ${esc(p.lieu)}, ${esc(p.date)}" loading="lazy" width="1200" height="1200">
    </button>`
        : `<div class="prise-visuel prise-sans-image" aria-hidden="true">${chausses()}</div>`
    }
    <div class="cartel cartel-refus">
      <div class="cartel-identite">
        <span class="cartel-numero">${esc(p.numero)}</span>
        <p class="cartel-titre">${esc(p.nom)}</p>
        <p class="cartel-detail">${esc(p.lieu)} · ${esc(p.date)}</p>
        ${p.soumisPar ? `<p class="cartel-detail cartel-soumission"><span aria-hidden="true">⚔ </span>${esc(m.salleAnnexe.libelleSoumission)} ${esc(p.soumisPar)}</p>` : ""}
        <span class="sr-only">${esc(m.salleAnnexe.tampon)}.</span>
      </div>
      <p class="cartel-motif"><span>${esc(m.salleAnnexe.libelleMotif)} :</span> ${esc(majuscule(p.motif))}</p>
    </div>
  </li>`;

const vitrines = pieces.map(vitrine).join("") + Array.from({ length: m.emplacementsLibres }, vitrineLibre).join("");

export const rendre = () => `
<div class="conteneur">
  ${enteteSalle({
    cle: "trophees",
    chapeau: total === 0 ? m.chapeauVide : m.chapeau.replace("{n}", total),
    suite: `<dl class="musee-registre">
      <div><dt>Pièces exposées</dt><dd>${total}</dd></div>
      <div><dt>Prises non homologuées</dt><dd>${prisesRefusees}</dd></div>
      <div><dt>Entrée</dt><dd>Libre</dd></div>
    </dl>`,
  })}

  <section class="salle" aria-labelledby="titre-salle">
    <div class="salle-titre">
      <p class="surtitre">${esc(m.salle.surtitre)}</p>
      <h2 id="titre-salle">${esc(m.salle.titre)}</h2>
      <p>${esc(m.salle.chapeau)}</p>
    </div>
    <ul class="vitrines">${vitrines}</ul>
  </section>

  ${
    refusees.length
      ? `${filet()}
  <section class="salle salle-annexe" aria-labelledby="titre-annexe">
    <div class="salle-titre">
      <p class="surtitre">${esc(m.salleAnnexe.surtitre)}</p>
      <h2 id="titre-annexe">${esc(m.salleAnnexe.titre)}</h2>
      <p>${esc((prisesRefusees === 1 ? m.salleAnnexe.chapeauSingulier : m.salleAnnexe.chapeau).replace("{N}", enLettres(prisesRefusees, { feminin: true, majuscule: true })))}</p>
    </div>
    <ul class="vitrines vitrines-annexe">${refusees.map(vitrineRefusee).join("")}</ul>
    <p class="salle-mention">${esc(m.salleAnnexe.mention)}</p>
  </section>
  <dialog class="visionneuse" aria-label="Pièce agrandie">
    <button class="bouton-icone fermer" type="button" aria-label="Fermer">${icones.fermer}</button>
    <figure><img alt=""><figcaption><strong></strong><span></span></figcaption></figure>
  </dialog>`
      : ""
  }

  ${filet()}

  <p class="musee-avertissement">${esc(m.avertissement)}</p>

  ${avisBaron("trophees", { N: enLettres(prisesRefusees, { feminin: true, majuscule: true }) })}

  ${retour()}
</div>`;

export const page = { cle: "trophees", rubrique: "musee", titre: m.trophees.nom };

export function apres() {
  const dialogue = document.querySelector(".visionneuse");
  if (!dialogue) return;
  const img = dialogue.querySelector("img");
  let declencheur = null;

  document.querySelectorAll(".prise-visuel[data-index]").forEach((b) => {
    b.addEventListener("click", () => {
      const p = refusees[Number(b.dataset.index)];
      img.src = p.image;
      img.alt = b.querySelector("img").alt;
      dialogue.querySelector("figcaption strong").textContent = `${p.numero} · ${p.nom}`;
      dialogue.querySelector("figcaption span").textContent = `${m.salleAnnexe.libelleMotif} : ${majuscule(p.motif)}`;
      declencheur = b;
      dialogue.showModal();
    });
  });
  dialogue.querySelector(".fermer").addEventListener("click", () => dialogue.close());
  dialogue.addEventListener("click", (e) => { if (e.target === dialogue) dialogue.close(); });
  dialogue.addEventListener("close", () => declencheur && declencheur.focus());
}

if (typeof document !== "undefined") {
  monterPage({ ...page, contenu: rendre() });
  apres();
}
