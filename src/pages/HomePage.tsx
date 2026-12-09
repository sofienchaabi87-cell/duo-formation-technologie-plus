import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronDown,
  Compass,
  FileCheck2,
  Handshake,
  HelpCircle,
  Laptop,
  TrendingUp,
  Users,
} from 'lucide-react';
import { ProgramCard } from '../components/ProgramCard';
import { FAQ_DATA, METHODOLOGY_STEPS } from '../data/catalogue';
import { POLES_DATA } from '../data/poles';
import { APP_ROUTES } from '../data/routesMeta';
import { Link } from '../router/Router';
import { GalleryPhoto, ProfilType, ProgramItem } from '../types';

interface HomePageProps {
  programs: ProgramItem[];
  galleryPhotos: GalleryPhoto[];
  onSelectProgramModal: (program: ProgramItem) => void;
  onStartRegistration: (programTitle: string, defaultFormat: string, profil?: ProfilType) => void;
}

const HOME_WHY_CHOOSE = [
  {
    icon: Users,
    title: 'Formateurs seniors issus du terrain',
    desc: 'Nos formateurs et intervenants sont des praticiens reconnus en Tunisie (ingénieurs, directeurs commerciaux, auditeurs ISO/HSE et experts TFP) qui privilégient les cas concrets et les mises en situation réelles.',
  },
  {
    icon: Award,
    title: 'Attestations et supports pédagogiques inclus',
    desc: 'Chaque participant reçoit une attestation nominative de participation ainsi que des supports de cours complets, grilles d’évaluation à chaud et recommandations pratiques applicables dès le retour en poste.',
  },
  {
    icon: Building2,
    title: 'Logistique hôtelière clé en main',
    desc: 'Pour nos séminaires à Tunis, Hammamet et Sousse ou vos conventions d’entreprise, nous gérons l’intégralité de la logistique : salles équipées, accueil, pauses-café, déjeuners, badges et coordination jour J.',
  },
  {
    icon: FileCheck2,
    title: 'Accompagnement complet des dossiers TFP',
    desc: 'Nous vous assistons de l’audit des compétences jusqu’au montage administratif du dossier de financement TFP (droits de tirage et avance TFP), afin d’optimiser votre budget formation en toute conformité.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  programs,
  galleryPhotos,
  onSelectProgramModal,
  onStartRegistration,
}) => {
  const galleryCount = galleryPhotos.length;
  const previewPhotos = useMemo(() => galleryPhotos.slice(0, 4), [galleryPhotos]);
  const homeFaqItems = useMemo(() => FAQ_DATA.slice(0, 4), []);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_DATA[0]?.id ?? null);

  const highlightedPrograms = useMemo(() => {
    const picks: ProgramItem[] = [];
    const sem = programs.find((p) => p.id === 'sem-energie-froid') ?? programs.find((p) => p.category === 'Séminaires & Colloques');
    const form = programs.find((p) => p.id === 'form-vente-b2b') ?? programs.find((p) => p.category === 'Formations Courte Durée');
    const assist = programs.find((p) => p.id === 'assist-seminaire-cle-en-main') ?? programs.find((p) => p.category === 'Assistance & Conseil');
    if (sem) picks.push(sem);
    if (form) picks.push(form);
    if (assist) picks.push(assist);
    return picks.length > 0 ? picks : programs.slice(0, 3);
  }, [programs]);

  return (
    <div className="page-enter">
      {/* 1. HERO SECTION ÉDITORIALE */}
      <section className="relative pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16 flex items-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          <img
            src="/images/hero-formation-bg.jpg"
            alt="Séminaire et formation professionnelle en entreprise en Tunisie"
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-white/92 via-white/80 to-white/45 dark:from-[#073317]/92 dark:via-[#073317]/80 dark:to-[#073317]/55" />
        </div>

        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl bg-white/85 dark:bg-[#073317]/85 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-10 border border-emerald-950/10 dark:border-white/15 shadow-xl space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F7FAF7] dark:bg-white/10 border border-emerald-950/10 text-[#073317] dark:text-[#8ED448] text-xs font-extrabold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#65B32E]" />
              <span>DUO Formation &amp; Technologie Plus • Tunisie</span>
            </span>

            <h1 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold text-[#073317] dark:text-white leading-[1.15] tracking-tight">
              Formations professionnelles, séminaires et assistance TFP en Tunisie
            </h1>

            <p className="text-sm sm:text-base text-gray-700 dark:text-emerald-50/90 leading-relaxed">
              DUO Formation &amp; Technologie Plus accompagne les entreprises et professionnels en{' '}
              <strong>Tunisie</strong> dans le développement des compétences opérationnelles. Spécialisé en{' '}
              <strong>formation professionnelle</strong> de courte durée (2 à 5 jours), notre organisme conçoit des
              parcours pratiques en <strong>inter et intra-entreprise</strong> à Tunis, Hammamet et Sousse : vente B2B,
              gestion de projet, communication, maintenance inverter et Power BI. Nous assurons également
              l&apos;organisation de séminaires clé en main, l&apos;ingénierie de formation et le montage de vos dossiers{' '}
              <strong>TFP</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to={APP_ROUTES.catalogue}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#073317] hover:bg-[#65B32E] text-white text-sm font-bold shadow-sm transition-colors"
              >
                <span>Découvrir le catalogue 2027</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={APP_ROUTES.inscription}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#65B32E] hover:bg-[#8ED448] hover:text-[#073317] text-white text-sm font-bold shadow-sm transition-colors"
              >
                <span>Demander un devis</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BANDEAU DES 4 PILIERS */}
      <section className="relative bg-[#073317] text-white py-12 sm:py-14 border-y border-[#65B32E]/30">
        <div className="absolute inset-0 bg-editorial-grid-dark pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              {
                icon: Laptop,
                title: 'Formations Professionnelles',
                desc: 'Courte durée (2 à 5 jours) & programmes sur-mesure adaptés aux métiers.',
              },
              {
                icon: Users,
                title: 'Compétences Pratiques',
                desc: 'Ateliers opérationnels, études de cas réels et mise en application immédiate.',
              },
              {
                icon: Award,
                title: 'Certifications Reconnues',
                desc: 'Attestations de participation et certificats professionnels agréés.',
              },
              {
                icon: TrendingUp,
                title: 'Insertion & Performance',
                desc: 'Accompagnement des équipes et montée en compétences durable.',
              },
            ].map((pillar, idx) => (
              <div
                key={idx}
                className="flex flex-col items-start text-left group p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#8ED448]/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl border border-[#8ED448]/40 bg-[#65B32E]/20 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <pillar.icon className="w-6 h-6 text-[#8ED448]" />
                </div>
                <div className="text-base font-bold text-white mb-1.5">{pillar.title}</div>
                <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. APERÇU DES PÔLES D'EXPERTISE */}
      <section className="py-16 lg:py-20 bg-white border-b border-emerald-950/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#65B32E]">
                Notre Cœur de Métier
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#073317] mt-2">
                Nos 3 pôles d&apos;accompagnement
              </h2>
              <p className="text-gray-600 mt-2 text-sm sm:text-base">
                Sélectionnez un pôle pour découvrir l&apos;accompagnement détaillé ou explorer les programmes associés.
              </p>
            </div>
            <Link
              to={APP_ROUTES.poles}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#073317] hover:text-[#65B32E] transition-colors shrink-0"
            >
              <span>Découvrir nos Pôles &amp; Conseil</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {POLES_DATA.map((pole) => {
              const Illustration = pole.illustration;
              return (
                <div
                  key={pole.num}
                  className="bg-[#F7FAF7] rounded-3xl p-6 sm:p-7 border border-emerald-950/10 premium-card-hover flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-bold text-[#65B32E] bg-white px-3 py-1 rounded-full border border-emerald-950/10">
                        PÔLE {pole.num}
                      </span>
                    </div>
                    <div className="mb-5">
                      <Illustration />
                    </div>
                    <h3 className="text-xl font-extrabold text-[#073317] mb-2">{pole.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-5">{pole.shortDesc}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <Link
                      to={pole.catalogueRoute}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#073317] hover:bg-[#65B32E] text-white text-xs sm:text-sm font-bold transition-colors"
                    >
                      <span>Voir les programmes</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to={APP_ROUTES.poles}
                      className="px-4 py-3 rounded-xl bg-white border border-emerald-950/10 text-xs sm:text-sm font-bold text-[#073317] hover:bg-emerald-50 transition-colors"
                    >
                      En savoir plus
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FORMATIONS ET SÉMINAIRES À LA UNE + MÉTHODE TFP */}
      <section className="py-16 lg:py-20 bg-[#F7FAF7] border-b border-emerald-950/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-[#65B32E]">
                  Catalogue &amp; Agenda 2027
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#073317] mt-2">
                  Formations et séminaires à la une
                </h2>
                <p className="text-gray-600 mt-2 text-sm sm:text-base">
                  Un aperçu de nos thématiques phares en Tunisie. Parcourez l&apos;ensemble du catalogue ou filtrez par
                  domaine.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to={APP_ROUTES.agenda}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-emerald-950/15 text-sm font-bold text-[#073317] hover:bg-emerald-50 transition-colors"
                >
                  <Calendar className="w-4 h-4 text-[#65B32E]" />
                  <span>Voir l&apos;Agenda</span>
                </Link>
                <Link
                  to={APP_ROUTES.catalogue}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#073317] hover:bg-[#65B32E] text-white text-sm font-bold transition-colors"
                >
                  <span>Tout le Catalogue ({programs.length})</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {highlightedPrograms.map((prog) => (
                <ProgramCard
                  key={prog.id}
                  program={prog}
                  onOpenDetails={onSelectProgramModal}
                  onQuickRegister={(item) =>
                    onStartRegistration(
                      item.title,
                      item.category === 'Assistance & Conseil'
                        ? 'Assistance & Conseil (TFP / Événement)'
                        : 'Séminaire / Inter-entreprise'
                    )
                  }
                />
              ))}
            </div>
          </div>

          {/* Financer vos formations avec la TFP en 4 étapes */}
          <div className="rounded-3xl bg-[#073317] text-white p-7 sm:p-10 relative overflow-hidden shadow-xl">
            <div className="absolute inset-0 bg-editorial-grid-dark pointer-events-none" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#8ED448]">
                  <Compass className="w-4 h-4" />
                  <span>Ingénierie &amp; Financement TFP</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold leading-snug">
                  Financer vos formations avec la TFP en 4 étapes
                </h2>
                <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
                  Notre démarche structurée en {METHODOLOGY_STEPS.length} étapes garantit un retour opérationnel
                  mesurable et l&apos;optimisation de votre budget grâce aux mécanismes TFP en Tunisie. Utilisez notre
                  Orientateur Express pour trouver votre programme en 30 secondes.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    to={APP_ROUTES.methode}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#65B32E] hover:bg-[#8ED448] hover:text-[#073317] text-white font-bold text-sm transition-colors"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Découvrir la méthode TFP</span>
                  </Link>
                  <Link
                    to={APP_ROUTES.faq}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors"
                  >
                    <HelpCircle className="w-4 h-4 text-[#8ED448]" />
                    <span>Questions Fréquentes (TFP)</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                {METHODOLOGY_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="p-4 rounded-2xl bg-white/[0.06] border border-white/10 space-y-1.5"
                  >
                    <span className="font-mono text-xs font-bold text-[#8ED448]">ÉTAPE {step.num}</span>
                    <div className="text-sm font-bold text-white leading-snug">{step.title}</div>
                    <div className="text-[11px] text-emerald-100/75">{step.subtitle}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. POURQUOI CHOISIR DUO FORMATION & TECHNOLOGIE PLUS */}
      <section className="py-16 lg:py-20 bg-white border-b border-emerald-950/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#65B32E]">
              Nos Engagements Qualité
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#073317] mt-2">
              Pourquoi choisir DUO Formation &amp; Technologie Plus
            </h2>
            <p className="text-gray-600 mt-2 text-sm sm:text-base">
              Quatre piliers concrets pour garantir l&apos;efficacité de vos séminaires et formations en entreprise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HOME_WHY_CHOOSE.map((arg, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-3xl bg-[#F7FAF7] border border-emerald-950/10 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#073317] text-[#8ED448] flex items-center justify-center shrink-0">
                  <arg.icon className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-extrabold text-[#073317]">{arg.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{arg.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. NOS ACTIVITÉS DE FORMATION EN IMAGES */}
      {previewPhotos.length > 0 && (
        <section className="py-16 bg-[#F7FAF7] border-b border-emerald-950/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#65B32E]">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Activités Récentes</span>
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#073317] mt-2">
                  Nos Formations &amp; Séminaires en Images
                </h2>
                <p className="text-gray-600 mt-2 text-sm sm:text-base">
                  Sessions Power BI, ateliers pratiques et programmes certifiants organisés en Tunisie.
                </p>
              </div>
              <Link
                to={APP_ROUTES.galerie}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#073317] hover:bg-[#65B32E] text-white text-sm font-bold transition-colors shrink-0"
              >
                <span>Voir toute la galerie ({galleryCount})</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {previewPhotos.map((photo) => (
                <Link
                  key={photo.id}
                  to={APP_ROUTES.galerie}
                  className="group rounded-2xl overflow-hidden bg-white border border-emerald-950/10 premium-card-hover flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-emerald-950/5">
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#073317] text-[10px] font-extrabold shadow-xs">
                      {photo.category}
                    </span>
                  </div>
                  <div className="p-4 space-y-1">
                    {photo.dateLabel && (
                      <div className="text-[11px] font-semibold text-[#65B32E]">{photo.dateLabel}</div>
                    )}
                    <h3 className="font-extrabold text-sm text-[#073317] leading-snug line-clamp-2">
                      {photo.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. MINI-FAQ SUR L'ACCUEIL */}
      <section className="py-16 lg:py-20 bg-white border-b border-emerald-950/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#65B32E]">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Réponses Pratiques</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#073317] mt-2">Questions fréquentes</h2>
            </div>
            <Link
              to={APP_ROUTES.faq}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#073317] hover:text-[#65B32E] transition-colors shrink-0"
            >
              <span>Consulter toute la FAQ</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-3">
            {homeFaqItems.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-colors bg-[#F7FAF7] ${
                    isOpen ? 'border-[#65B32E]/50 shadow-sm' : 'border-emerald-950/10'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <h3 className="font-bold text-sm sm:text-base text-[#073317] leading-snug">{item.question}</h3>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                        isOpen ? 'bg-[#073317] text-[#8ED448] rotate-180' : 'bg-white text-[#0B4619]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>
                  <div className="px-6 pb-4 text-sm text-gray-600 leading-relaxed">{item.answer}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. ACCÈS RAPIDES RESSOURCES, CONTACT & DEVIS */}
      <section className="py-16 bg-[#F7FAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              to={APP_ROUTES.ressources}
              className="group p-6 rounded-3xl bg-white border border-emerald-950/10 premium-card-hover flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="w-11 h-11 rounded-2xl bg-[#073317] text-[#8ED448] flex items-center justify-center">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#073317]">Ressources &amp; Guides TFP</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Guides pratiques pour les DRH et ingénieurs : financement avance TFP, fluides à faible PRG, plan de
                  formation annuel et maintenance inverter.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#073317] group-hover:text-[#65B32E]">
                <span>Lire nos guides</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              to={APP_ROUTES.inscription}
              className="group p-6 rounded-3xl bg-white border border-emerald-950/10 premium-card-hover flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="w-11 h-11 rounded-2xl bg-[#65B32E] text-white flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#073317]">Devis &amp; Inscriptions</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Entreprise ou particulier, obtenez votre numéro de dossier immédiat et une proposition chiffrée sous
                  24h ouvrées.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#073317] group-hover:text-[#65B32E]">
                <span>Demander un devis</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              to={APP_ROUTES.contact}
              className="group p-6 rounded-3xl bg-white border border-emerald-950/10 premium-card-hover flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="w-11 h-11 rounded-2xl bg-[#073317] text-[#8ED448] flex items-center justify-center">
                  <Handshake className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#073317]">Contact &amp; Assistance</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Échangez directement avec notre équipe à Ariana / Tunis par téléphone, WhatsApp, email ou messagerie
                  rapide.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#073317] group-hover:text-[#65B32E]">
                <span>Contacter l&apos;équipe</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
