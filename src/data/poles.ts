import React from 'react';
import {
  ConsultingIllustration,
  SeminarIllustration,
  TrainingIllustration,
} from '../components/PoleIllustrations';
import { APP_ROUTES } from './routesMeta';
import { ProgramCategory } from '../types';

export interface PoleDefinition {
  num: string;
  title: string;
  shortDesc: string;
  desc: string;
  points: string[];
  actionCat: ProgramCategory;
  catalogueRoute: string;
  illustration: React.FC;
}

export const POLES_DATA: PoleDefinition[] = [
  {
    num: '01',
    title: 'Séminaires professionnels clé en main',
    shortDesc:
      'Conception thématique, logistique hôtelière complète, intervenants experts et coordination événementielle.',
    desc: "Conception thématique, logistique hôtelière complète, mobilisation d'intervenants experts, gestion des participants et couverture événementielle.",
    points: [
      'Séminaires techniques, sectoriels & corporate',
      'Logistique hôtelière & salles de conférences',
      'Gestion des inscriptions, badges & supports',
    ],
    actionCat: 'Séminaires & Colloques',
    catalogueRoute: APP_ROUTES.catalogueSeminaires,
    illustration: SeminarIllustration,
  },
  {
    num: '02',
    title: 'Formations courtes inter et intra-entreprise',
    shortDesc:
      'Sessions intensives de 2 à 5 jours en Inter ou Intra-entreprise orientées vers la pratique métier.',
    desc: "Sessions intensives de 2 à 5 jours en inter-entreprise ou intra-entreprise, orientées vers l'acquisition rapide de savoir-faire opérationnels.",
    points: [
      'Formats flexibles : Inter ou Intra-entreprise',
      'Pédagogie 100% pratique par études de cas',
      'Formateurs seniors issus du monde professionnel',
    ],
    actionCat: 'Formations Courte Durée',
    catalogueRoute: APP_ROUTES.catalogueFormations,
    illustration: TrainingIllustration,
  },
  {
    num: '03',
    title: 'Ingénierie de formation et assistance TFP',
    shortDesc:
      'Ingénierie de formation, diagnostic des compétences et montage complet des dossiers TFP.',
    desc: 'Ingénierie de formation, diagnostic des besoins en compétences, montage de dossiers de financement (TFP) et accompagnement organisationnel.',
    points: [
      'Audit et plan de formation annuel sur-mesure',
      'Montage & suivi des dossiers TFP',
      'Assistance technique et logistique dédiée',
    ],
    actionCat: 'Assistance & Conseil',
    catalogueRoute: APP_ROUTES.catalogueAssistance,
    illustration: ConsultingIllustration,
  },
];
