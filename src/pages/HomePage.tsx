import React, { useMemo } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  Camera,
  CheckCircle2,
  Compass,
  FileText,
  Handshake,
  HelpCircle,
  Laptop,
  MapPin,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { ProgramCard } from '../components/ProgramCard';
import { CATALOGUE_DATA, METHODOLOGY_STEPS } from '../data/catalogue';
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

export const HomePage: React.FC<HomePageProps> = ({
  programs,
  galleryPhotos,
  onSelectProgramModal,
  onStartRegistration,
}) => {
  const galleryCount = galleryPhotos.length;
  const previewPhotos = useMemo(() => galleryPhotos.slice(0, 4), [galleryPhotos]);
  const upcomingSeminars = useMemo(
    () => programs.filter((item) => item.category === 'Séminaires & Colloques'),
    [programs]
  );

  const featuredSeminar = upcomingSeminars[0] ?? programs[0] ?? CATALOGUE_DATA[0];

  const highlightedPrograms = useMemo(() => {
    const picks: ProgramItem[] = [];
    const sem = programs.find((p) => p.category === 'Séminaires & Colloques');
    const form = programs.find((p) => p.category === 'Formations Courte Durée');
    const assist = programs.find((p) => p.category === 'Assistance & Conseil');
    if (sem) picks.push(sem);
    if (form) picks.push(form);
    if (assist) picks.push(assist);
    return picks.length > 0 ? picks : programs.slice(0, 3);
  }, [programs]);

  return (
    <div className="page-enter">
      {/* 1. HERO SECTION ÉDITORIALE */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
          <img
            src="/images/hero-formation-bg.jpg"
            alt="Séminaire et formation professionnelle en entreprise"
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-100"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Colonne gauche */}
            <div className="lg:col-span-7 space-y-6 bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl border border-emerald-950/10">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-card text-[#073317] text-xs sm:text-sm font-bold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#65B32E] animate-pulse" />
                <span>Tunisie • Séminaires • Formations Courtes • Conseil TFP</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#073317] leading-[1.08] tracking-tight">
                Technologie et savoir-faire,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#52A324] via-[#65B32E] to-[#0B4619] dark:from-[#8ED448] dark:via-[#76C043] dark:to-[#d9f99d]">
                  en Duo vers l'excellence
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl border-l-4 border-[#65B32E] pl-4">
                Organisme tunisien dédié à l'<strong>organisation de séminaires et colloques</strong>, aux{' '}
                <strong>formations de courte durée (2 à 5 jours)</strong> en Inter et Intra-entreprise, ainsi qu'à l'
                <strong>ingénierie de formation et dossiers TFP</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to={APP_ROUTES.catalogue}
                  className="inline-flex items-center gap-2.5 bg-[#073317] hover:bg-[#65B32E] text-white font-bold px-7 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <span>Explorer nos Programmes</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to={APP_ROUTES.inscription}
                  className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-[#073317] font-bold px-7 py-4 rounded-2xl border border-emerald-950/15 shadow-sm transition-all"
                >
                  <FileText className="w-5 h-5 text-[#65B32E]" />
                  <span>Demander un Devis / S'inscrire</span>
                </Link>
              </div>

              {/* Métriques clés */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
                {[
                  { val: '+150', lbl: 'Séminaires organisés' },
                  { val: '2 à 5 j', lbl: 'Formations courtes' },
                  { val: 'Clé en main', lbl: 'Accompagnement' },
                  { val: '98%', lbl: 'Satisfaction clients' },
                ].map((k, i) => (
                  <div
                    key={i}
                    className="bg-white/90 border border-emerald-950/10 rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(7,51,23,0.03)]"
                  >
                    <div className="text-lg sm:text-xl font-extrabold font-mono text-[#073317]">{k.val}</div>
                    <div className="text-[11px] font-semibold text-gray-500 mt-0.5">{k.lbl}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Colonne droite : Carte Séminaire Phare */}
            <div className="lg:col-span-5 relative flex justify-center items-center py-4 lg:py-6">
              <div className="relative w-full max-w-md animate-float-slow">
                <div className="rounded-3xl bg-gradient-to-br from-[#073317] via-[#0B4619] to-[#115C26] p-6 sm:p-8 shadow-2xl border border-[#8ED448]/30 text-white relative overflow-hidden">
                  <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#8ED448]/20 rounded-full blur-2xl" />

                  <div className="flex items-center justify-between mb-5 relative z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#65B32E] text-white text-xs font-bold">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Prochain Séminaire Phare</span>
                    </span>
                    <span className="text-xs font-mono text-emerald-200 bg-white/10 px-2.5 py-1 rounded-full">
                      {featuredSeminar.duration}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-extrabold leading-snug mb-4 relative z-10">
                    {featuredSeminar.title}
                  </h2>

                  <div className="space-y-2.5 text-xs sm:text-sm text-emerald-100 mb-6 relative z-10 bg-white/5 p-4 rounded-2xl border border-white/10">
                    <div className="flex items-center gap-2.5">
                      <Calendar className="w-4 h-4 text-[#8ED448] shrink-0" />
                      <span>{featuredSeminar.nextDate}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#8ED448] shrink-0" />
                      <span>{featuredSeminar.format}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Award className="w-4 h-4 text-[#8ED448] shrink-0" />
                      <span>Attestation &amp; support technique inclus</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onStartRegistration(featuredSeminar.title, 'Séminaire / Inter-entreprise')
                    }
                    className="w-full py-3.5 rounded-xl bg-white hover:bg-[#8ED448] text-[#073317] dark:bg-white dark:text-[#073317] dark:hover:bg-[#8ED448] font-extrabold text-sm transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md relative z-10"
                  >
                    <span>Réserver ma place / Devis groupe</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="hidden sm:flex items-center gap-2.5 glass-card px-4 py-3 rounded-2xl shadow-lg absolute -top-5 -left-6 animate-float-medium">
                  <div className="w-10 h-10 rounded-xl bg-[#65B32E]/15 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-[#65B32E]" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-[#073317]">Inter &amp; Intra-Entreprise</div>
                    <div className="text-[11px] text-gray-500">Sur-mesure &amp; Éligible TFP</div>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-2.5 glass-card px-4 py-3 rounded-2xl shadow-lg absolute -bottom-5 -right-4 animate-float-reverse">
                  <div className="w-10 h-10 rounded-xl bg-[#073317] flex items-center justify-center text-[#8ED448]">
                    <Handshake className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-[#073317]">Assistance Clé en Main</div>
                    <div className="text-[11px] text-gray-500">Logistique, experts &amp; suivi</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BANDEAU DES 4 PILIERS */}
      <section className="relative bg-[#073317] text-white py-14 sm:py-16 border-y border-[#65B32E]/30">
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
                <h2 className="text-base font-bold text-white mb-1.5">{pillar.title}</h2>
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
                Trois Pôles Complémentaires
              </h2>
              <p className="text-gray-600 mt-2 text-sm sm:text-base">
                Sélectionnez un pôle pour découvrir l'accompagnement détaillé ou explorer les programmes associés.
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

      {/* 4. APERÇU PROGRAMMES PHARES & ORIENTATEUR */}
      <section className="py-16 lg:py-20 bg-[#F7FAF7] border-b border-emerald-950/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#65B32E]">
                Catalogue &amp; Agenda
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#073317] mt-2">
                Programmes &amp; Séminaires à la Une
              </h2>
              <p className="text-gray-600 mt-2 text-sm sm:text-base">
                Un aperçu de nos thématiques phares. Parcourez l'ensemble du catalogue ou filtrez par domaine.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to={APP_ROUTES.agenda}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-emerald-950/15 text-sm font-bold text-[#073317] hover:bg-emerald-50 transition-colors"
              >
                <Calendar className="w-4 h-4 text-[#65B32E]" />
                <span>Voir l'Agenda</span>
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

          {/* Raccourci Méthodologie & Orientateur Express */}
          <div className="rounded-3xl bg-[#073317] text-white p-7 sm:p-10 relative overflow-hidden shadow-xl">
            <div className="absolute inset-0 bg-editorial-grid-dark pointer-events-none" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#8ED448]">
                  <Compass className="w-4 h-4" />
                  <span>Ingénierie &amp; Financement TFP</span>
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold leading-snug">
                  De l'audit des besoins au montage de votre dossier TFP
                </h3>
                <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
                  Notre démarche structurée en {METHODOLOGY_STEPS.length} étapes garantit un retour opérationnel
                  mesurable et l'optimisation de votre budget formation. Utilisez notre Orientateur Express pour trouver
                  votre programme en 30 secondes.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    to={APP_ROUTES.methode}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#65B32E] hover:bg-[#8ED448] hover:text-[#073317] text-white font-bold text-sm transition-colors"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Lancer l'Orientateur Express</span>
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

      {/* 5. NOS ACTIVITÉS DE FORMATION EN IMAGES (APERÇU FACEBOOK / GALERIE) */}
      {previewPhotos.length > 0 && (
        <section className="py-16 bg-white border-b border-emerald-950/10">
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
                  Sessions Power BI, ateliers pratiques et programmes certifiants en Tunisie.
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
                  className="group rounded-2xl overflow-hidden bg-[#F7FAF7] border border-emerald-950/10 premium-card-hover flex flex-col"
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

      {/* 6. ACCÈS RAPIDES GALERIE, CONTACT & DEVIS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              to={APP_ROUTES.galerie}
              className="group p-6 rounded-3xl bg-[#F7FAF7] border border-emerald-950/10 premium-card-hover flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="w-11 h-11 rounded-2xl bg-[#073317] text-[#8ED448] flex items-center justify-center">
                  <Camera className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#073317]">Espace Galerie Photos</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Découvrez nos conférences, ateliers techniques et remises d'attestations en images
                  {galleryCount > 0 ? ` (${galleryCount} photos publiées)` : ''}.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#073317] group-hover:text-[#65B32E]">
                <span>Ouvrir la galerie</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              to={APP_ROUTES.inscription}
              className="group p-6 rounded-3xl bg-[#F7FAF7] border border-emerald-950/10 premium-card-hover flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="w-11 h-11 rounded-2xl bg-[#65B32E] text-white flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#073317]">Devis &amp; Inscriptions</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Entreprise ou particulier, obtenez votre numéro de dossier immédiat et une proposition chiffrée sous
                  24h.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#073317] group-hover:text-[#65B32E]">
                <span>Demander un devis</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              to={APP_ROUTES.contact}
              className="group p-6 rounded-3xl bg-[#F7FAF7] border border-emerald-950/10 premium-card-hover flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="w-11 h-11 rounded-2xl bg-[#073317] text-[#8ED448] flex items-center justify-center">
                  <Handshake className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#073317]">Contact &amp; Assistance</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Échangez directement avec notre équipe par téléphone, WhatsApp, email ou messagerie rapide.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#073317] group-hover:text-[#65B32E]">
                <span>Contacter l'équipe</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
