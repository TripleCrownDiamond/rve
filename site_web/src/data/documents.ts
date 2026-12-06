/**
 * Documents publiables.
 *
 * Les statuts et le règlement intérieur ont été retirés du site : ce sont
 * des pièces de gouvernance interne, utiles pour renseigner les contenus du
 * site mais pas destinées au téléchargement public. Les fichiers eux-mêmes
 * ont été supprimés de `public/`, afin qu'aucune URL devinée ne les serve.
 *
 * Restent ici les documents que le réseau choisit de diffuser : rapports
 * d'activités, études, guides, notes de plaidoyer, communiqués.
 */

export type CategorieDocument =
  | 'Plan stratégique'
  | 'Rapport'
  | 'Étude'
  | 'Guide'
  | 'Note de plaidoyer'
  | 'Communiqué';

export interface DocumentPublic {
  id: string;
  titre: string;
  categorie: CategorieDocument;
  annee: string;
  format: string;
  poids: string;
  pages?: number;
  description: string;
  url: string;
}

export const CATEGORIES_DOCUMENTS: CategorieDocument[] = [
  'Plan stratégique',
  'Rapport',
  'Étude',
  'Guide',
  'Note de plaidoyer',
  'Communiqué',
];

/**
 * Le plan stratégique quinquennal, seul document validé pour la diffusion.
 *
 * Il est exporté à part parce que la page du réseau l'affiche en propre, avec
 * ses axes et son bouton de téléchargement : le poids et le nombre de pages
 * y sont lus ici plutôt que recopiés, faute de quoi ils finiraient par
 * diverger du fichier servi.
 */
export const PLAN_STRATEGIQUE: DocumentPublic = {
  id: 'plan-strategique-2027-2031',
  titre: 'Plan stratégique quinquennal 2027-2031',
  categorie: 'Plan stratégique',
  annee: '2026',
  format: 'PDF',
  poids: '1,3 Mo',
  pages: 57,
  description:
    'Le cap du réseau pour 2027-2031 : cinq axes stratégiques, dix-huit objectifs spécifiques, cadre de résultats, budget prévisionnel et dispositif de suivi-évaluation. Version validée, novembre 2026.',
  url: '/assets/documents/Plan_strategique_RVE-Benin_2027-2031.pdf',
};

export const DOCUMENTS: DocumentPublic[] = [PLAN_STRATEGIQUE];
