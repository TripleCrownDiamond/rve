import React from 'react';
import { Download } from 'lucide-react';
import { Reveal } from './Reveal';
import { TitreSection } from './ui';
import { PLAN_STRATEGIQUE } from '../data/documents';

/**
 * Le plan stratégique quinquennal, sur la page du réseau.
 *
 * Le document n'est pas mis en ligne page par page : la section en donne la
 * structure et les ordres de grandeur, puis renvoie au PDF. C'est la seule
 * façon de tenir les deux exigences à la fois, laisser le plan lisible d'un
 * coup d'œil et ne pas transformer la page en un document de 57 pages.
 *
 * Les chiffres affichés décrivent ce que le plan couvre. Ce ne sont pas des
 * cibles de résultat : le réseau n'en a pas encore publié, et en inventer
 * ici reviendrait à l'engager sur des promesses qu'il n'a pas prises.
 */

const AXES = [
  'Gouvernance et fonctionnement institutionnel',
  'Communication et visibilité',
  'Mobilisation de ressources et pérennité financière',
  'Renforcement des capacités des organisations membres',
  'Plaidoyer et promotion du droit civique, politique et socio-économique',
] as const;

const REPERES = [
  { valeur: '5', libelle: 'axes stratégiques' },
  { valeur: '18', libelle: 'objectifs spécifiques' },
  { valeur: '4', libelle: 'pôles thématiques' },
  { valeur: '5 ans', libelle: 'de 2027 à 2031' },
] as const;

export const PlanStrategiqueSection: React.FC = () => (
  <section
    id="plan-strategique"
    aria-labelledby="plan-strategique-titre"
    className="border-t border-line bg-surface-raised"
  >
    <div className="mx-auto w-full max-w-[1240px] px-6 py-20 sm:px-8 lg:px-10 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="text-[0.8125rem] font-semibold text-rve-green-ink">
            Plan stratégique
          </p>
          <TitreSection
            titre="Notre plan stratégique 2027-2031"
            className="mt-3"
          />
          <p className="mt-4 max-w-[52ch] leading-relaxed text-ink-soft">
            Premier plan quinquennal du réseau, il fixe le cap : stabiliser la
            gouvernance, rendre le réseau visible, sécuriser ses ressources,
            outiller ses organisations membres et porter leur plaidoyer.
          </p>
        </Reveal>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          <ol className="flex flex-col">
            {AXES.map((axe, i) => (
              <li
                key={axe}
                className="flex items-baseline gap-5 border-t border-line py-4 last:border-b"
              >
                <span
                  className="w-7 shrink-0 font-display text-[0.8125rem] font-bold text-rve-yellow-ink"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-[0.9375rem] font-bold leading-snug text-ink sm:text-base">
                  {axe}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      <div className="mt-14 border-t border-line pt-10">
        <p className="text-[0.8125rem] font-semibold text-rve-green-ink">
          Ce que couvre le plan
        </p>
        {/* Chaque colonne est inversée : le chiffre se lit en premier, mais
            c'est le libellé qui est le terme et le chiffre sa valeur. Posés
            dans l'autre sens, ils obligeraient à masquer un libellé pour les
            lecteurs d'écran, qui l'annonceraient alors deux fois. */}
        <dl className="mt-6 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {REPERES.map((r) => (
            <div key={r.libelle} className="flex flex-col-reverse">
              <dt className="mt-2 text-[0.8125rem] leading-snug text-ink-muted">
                {r.libelle}
              </dt>
              <dd className="font-display text-3xl font-extrabold leading-none text-ink sm:text-4xl">
                {r.valeur}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={PLAN_STRATEGIQUE.url}
            download
            className="inline-flex items-center gap-2 rounded-bouton bg-rve-green px-6 py-3.5 text-sm font-bold text-white transition-colors duration-150 hover:bg-rve-green-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rve-green-ink"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Télécharger le plan stratégique (PDF)
          </a>
          <span className="text-[0.8125rem] text-ink-muted">
            {PLAN_STRATEGIQUE.pages} pages · {PLAN_STRATEGIQUE.format} ·{' '}
            {PLAN_STRATEGIQUE.poids}
          </span>
        </div>
      </div>
    </div>
  </section>
);
