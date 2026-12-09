export type ProgramCategory =
  | 'Séminaires & Colloques'
  | 'Formations Courte Durée'
  | 'Assistance & Conseil';

export interface ProgramDayModule {
  dayLabel: string;
  topics: string[];
}

export interface ProgramFaqItem {
  question: string;
  answer: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  category: ProgramCategory;
  duration: string;
  format: string;
  nextDate: string;
  badge: string;
  publicCible: string;
  description: string;
  objectifs: string[];
  programme: string[];
  order?: number;
  seoPath?: string;
  seoTitle?: string;
  seoDescription?: string;
  h1?: string;
  introSummary?: string;
  prerequis?: string;
  programmeDetaille?: ProgramDayModule[];
  methodesPedagogiques?: string[];
  evaluationAttestation?: string;
  locationLabel?: string;
  startDateIso?: string;
  endDateIso?: string;
  workloadIso?: string;
  faq?: ProgramFaqItem[];
  relatedIds?: string[];
}

export type GalleryCategory = 'Séminaires' | 'Formations' | 'Ateliers' | 'Événements';

export interface GalleryPhoto {
  id: string;
  title: string;
  caption?: string;
  category: GalleryCategory;
  dateLabel?: string;
  imageUrl: string;
  createdAt: number;
}

export type ProfilType = 'Entreprise' | 'Particulier';

export type InscriptionStatus = 'En attente' | 'Devis envoyé' | 'Confirmé' | 'Annulé';

export type MessageStatus = 'Nouveau' | 'Traité';

export interface InscriptionFormData {
  profil: ProfilType;
  nom: string;
  prenom: string;
  entreprise: string;
  fonction: string;
  nbParticipants: string;
  telephone: string;
  email: string;
  programme: string;
  formatSouhaite: string;
  message: string;
}

export interface InscriptionRecord extends InscriptionFormData {
  id: string;
  dossierNumber: string;
  status: InscriptionStatus;
  createdAt: number;
  createdDateStr: string;
}

export interface ContactFormData {
  nom: string;
  email: string;
  telephone: string;
  sujet: string;
  message: string;
}

export interface ContactMessageRecord extends ContactFormData {
  id: string;
  status: MessageStatus;
  createdAt: number;
  createdDateStr: string;
}

export interface ToastState {
  message: string;
  type: 'success' | 'error';
}

export interface SuccessDossier {
  dossierNumber: string;
  nomComplet: string;
  programme: string;
  profil: ProfilType;
  telephone: string;
}

export interface DeleteConfirmation {
  type: 'inscription' | 'message' | 'program' | 'photo';
  id: string;
  label: string;
}
