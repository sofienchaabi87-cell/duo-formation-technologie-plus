import React, { Suspense, lazy, useCallback, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Facebook,
  FileText,
  Globe,
  Handshake,
  Instagram,
  Laptop,
  Mail,
  MapPin,
  Menu,
  Phone,
  Presentation,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  User,
  Users,
  X,
} from 'lucide-react';
import { DuoLogo, WhatsAppIcon } from './components/DuoLogo';
import { LegalModal } from './components/LegalModal';
import { ProgramModal } from './components/ProgramModal';
import { CATALOGUE_DATA, SITE_CONTACT } from './data/catalogue';
import { isFirebaseConfigured } from './lib/firebaseConfig';
import { LOCAL_STORAGE_KEYS, readLocalList, writeLocalList } from './lib/storage';
import {
  ContactFormData,
  ContactMessageRecord,
  InscriptionFormData,
  InscriptionRecord,
  ProgramItem,
  SuccessDossier,
  ToastState,
} from './types';

const AdminDashboard = lazy(() => import('./components/AdminDashboard'));

const INITIAL_REG_FORM: InscriptionFormData = {
  profil: 'Entreprise',
  nom: '',
  prenom: '',
  entreprise: '',
  fonction: '',
  nbParticipants: '5',
  telephone: '',
  email: '',
  programme: CATALOGUE_DATA[0].title,
  formatSouhaite: 'Séminaire / Inter-entreprise',
  message: '',
};

const INITIAL_CONTACT_FORM: ContactFormData = {
  nom: '',
  email: '',
  telephone: '',
  sujet: '',
  message: '',
};

const NAV_LINKS = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'services', label: 'Services & Assistance' },
  { id: 'catalogue', label: 'Catalogue' },
  { id: 'agenda', label: 'Agenda Séminaires' },
  { id: 'inscription', label: 'Inscription / Devis' },
  { id: 'contact', label: 'Contact' },
];

export default function App() {
  const [activeView, setActiveView] = useState<'home' | 'admin'>(() =>
    typeof window !== 'undefined' && window.location.hash === '#admin' ? 'admin' : 'home'
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProgramModal, setSelectedProgramModal] = useState<ProgramItem | null>(null);
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [regForm, setRegForm] = useState<InscriptionFormData>(INITIAL_REG_FORM);
  const [regSubmitting, setRegSubmitting] = useState(false);
  const [regSuccessDossier, setRegSuccessDossier] = useState<SuccessDossier | null>(null);

  const [contactForm, setContactForm] = useState<ContactFormData>(INITIAL_CONTACT_FORM);
  const [contactSubmitting, setContactSubmitting] = useState(false);

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 4000);
  }, []);

  const openAdminView = () => {
    setMobileMenuOpen(false);
    setActiveView('admin');
    window.history.replaceState(null, '', '#admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openHomeView = () => {
    setActiveView('home');
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', '#accueil');
    }
  };

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (activeView !== 'home') {
      setActiveView('home');
      window.history.replaceState(null, '', `#${sectionId}`);
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProgramForReg = (
    programTitle: string,
    defaultFormat = 'Séminaire / Inter-entreprise'
  ) => {
    setRegForm((prev) => ({ ...prev, programme: programTitle, formatSouhaite: defaultFormat }));
    setSelectedProgramModal(null);
    setRegSuccessDossier(null);
    scrollToSection('inscription');
  };

  const filteredCatalogue = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return CATALOGUE_DATA.filter((item) => {
      const matchCat = selectedCategory === 'Tous' || item.category === selectedCategory;
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const upcomingSeminars = useMemo(
    () => CATALOGUE_DATA.filter((item) => item.category === 'Séminaires & Colloques'),
    []
  );

  const handleInscriptionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegSubmitting(true);
    try {
      const randomDigits = Math.floor(1000 + Math.random() * 9000);
      const currentYear = new Date().getFullYear();
      const dossierNumber = `DUO-${currentYear}-${randomDigits}`;
      const newRecordData = {
        ...regForm,
        dossierNumber,
        status: 'En attente' as const,
        createdAt: Date.now(),
        createdDateStr: new Date().toLocaleString('fr-TN'),
      };

      if (isFirebaseConfigured) {
        const { addPublicDocument } = await import('./lib/firebase');
        await addPublicDocument('inscriptions_devis', newRecordData);
      } else {
        const existing = readLocalList<InscriptionRecord>(LOCAL_STORAGE_KEYS.inscriptions);
        const created: InscriptionRecord = {
          id: `local-${Date.now()}-${randomDigits}`,
          ...newRecordData,
        };
        writeLocalList(LOCAL_STORAGE_KEYS.inscriptions, [created, ...existing]);
      }

      setRegSuccessDossier({
        dossierNumber,
        nomComplet:
          regForm.profil === 'Entreprise' && regForm.entreprise
            ? `${regForm.prenom} ${regForm.nom} (${regForm.entreprise})`
            : `${regForm.prenom} ${regForm.nom}`,
        programme: regForm.programme,
        profil: regForm.profil,
        telephone: regForm.telephone,
      });

      setRegForm({
        ...INITIAL_REG_FORM,
        profil: regForm.profil,
      });

      showToast(`Demande enregistrée ! Dossier ${dossierNumber}`);
    } catch (err) {
      console.error('Erreur soumission inscription/devis:', err);
      showToast("Une erreur est survenue lors de l'envoi.", 'error');
    } finally {
      setRegSubmitting(false);
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitting(true);
    try {
      const newMessageData = {
        ...contactForm,
        status: 'Nouveau' as const,
        createdAt: Date.now(),
        createdDateStr: new Date().toLocaleString('fr-TN'),
      };

      if (isFirebaseConfigured) {
        const { addPublicDocument } = await import('./lib/firebase');
        await addPublicDocument('messages', newMessageData);
      } else {
        const existing = readLocalList<ContactMessageRecord>(LOCAL_STORAGE_KEYS.messages);
        const created: ContactMessageRecord = {
          id: `local-msg-${Date.now()}`,
          ...newMessageData,
        };
        writeLocalList(LOCAL_STORAGE_KEYS.messages, [created, ...existing]);
      }

      setContactForm(INITIAL_CONTACT_FORM);
      showToast('Votre message a bien été transmis à notre équipe !');
    } catch (err) {
      console.error('Erreur envoi message:', err);
      showToast("Erreur lors de l'envoi du message.", 'error');
    } finally {
      setContactSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F9F4] text-[#1F2937] font-sans selection:bg-[#65B32E]/20 selection:text-[#0B4619] overflow-x-hidden">
      {/* NOTIFICATION TOAST */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 animate-float-medium" role="status" aria-live="polite">
          <div
            className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl border text-sm font-medium ${
              toast.type === 'error'
                ? 'bg-red-50 border-red-200 text-red-800'
                : 'bg-[#0B4619] border-[#65B32E]/40 text-white'
            }`}
          >
            <CheckCircle2
              className={`w-5 h-5 shrink-0 ${toast.type === 'error' ? 'text-red-500' : 'text-[#76C043]'}`}
            />
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* 1. BARRE SUPÉRIEURE (TOP BAR) */}
      <div className="bg-[#0B4619] text-emerald-50 text-xs py-2.5 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <div className="flex items-center gap-1.5 font-medium">
              <Phone className="w-3.5 h-3.5 text-[#76C043] shrink-0" />
              <div className="flex flex-wrap items-center gap-1">
                {SITE_CONTACT.phones.map((p, idx) => (
                  <React.Fragment key={p.href}>
                    <a href={p.href} className="hover:text-[#76C043] transition-colors">
                      {p.display}
                    </a>
                    {idx < SITE_CONTACT.phones.length - 1 && <span className="text-white/40">/</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="hidden md:flex items-center gap-1.5 hover:text-[#76C043] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#76C043]" />
              <span>{SITE_CONTACT.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <div className="hidden sm:flex items-center gap-2.5 pr-3 border-r border-white/20">
              <a
                href={SITE_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Facebook : ${SITE_CONTACT.facebookLabel}`}
                aria-label="Page Facebook Duo Formation Technologie Plus"
                className="hover:text-[#76C043] transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href={SITE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Instagram : ${SITE_CONTACT.instagramLabel}`}
                aria-label="Compte Instagram @duoformationtech"
                className="hover:text-[#76C043] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
            <button
              type="button"
              onClick={() => (activeView === 'admin' ? openHomeView() : openAdminView())}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold transition-all cursor-pointer ${
                activeView === 'admin'
                  ? 'bg-[#65B32E] text-white shadow-sm'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{activeView === 'admin' ? 'Retour au Site' : 'Espace Admin'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. NAVIGATION FIXE */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-emerald-900/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('accueil');
            }}
            className="text-left"
          >
            <DuoLogo />
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-gray-700" aria-label="Navigation principale">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="hover:text-[#0B4619] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#inscription"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('inscription');
              }}
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-[#0B4619] to-[#0D5221] hover:from-[#0D5221] hover:to-[#65B32E] text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
            >
              <FileText className="w-4 h-4 text-[#76C043]" />
              <span>Devis / Inscription</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-emerald-50 text-[#0B4619] hover:bg-emerald-100 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-emerald-100 px-4 py-4 space-y-2 shadow-lg">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className="block w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-700 hover:bg-emerald-50 hover:text-[#0B4619]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('inscription')}
              className="w-full mt-2 bg-[#0B4619] text-white font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#76C043]" />
              <span>Demander un Devis / S'inscrire</span>
            </button>
          </div>
        )}
      </header>

      {/* VUE PRINCIPALE OU ESPACE ADMIN */}
      {activeView === 'admin' ? (
        <Suspense
          fallback={
            <main className="max-w-7xl mx-auto px-4 py-20 min-h-[70vh] flex items-center justify-center">
              <div className="flex flex-col items-center gap-3 text-gray-500">
                <RefreshCw className="w-7 h-7 animate-spin text-[#65B32E]" />
                <span className="text-sm font-medium">Chargement de l'Espace Administration...</span>
              </div>
            </main>
          }
        >
          <AdminDashboard onBackToSite={openHomeView} showToast={showToast} />
        </Suspense>
      ) : (
        <main>
          {/* HERO SECTION */}
          <section id="accueil" className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#76C043]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 -left-24 w-80 h-80 bg-[#0B4619]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-6 space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-[#0B4619] text-xs sm:text-sm font-bold shadow-sm animate-float-medium">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#65B32E] animate-pulse" />
                    <span>Séminaires • Formations Courte Durée • Assistance Entreprises</span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-[#0B4619] leading-[1.12] tracking-tight">
                    Technologie et savoir-faire,{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#65B32E] to-[#0D5221]">
                      en Duo vers l'excellence
                    </span>
                  </h1>

                  <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl">
                    Société tunisienne spécialisée dans l'
                    <strong>organisation de séminaires et colloques professionnels</strong>, les{' '}
                    <strong>formations de courte durée (2 à 5 jours)</strong> en Inter et Intra-entreprises, ainsi que
                    l'<strong>assistance et l'ingénierie de formation</strong> sur-mesure.
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => scrollToSection('catalogue')}
                      className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#0B4619] to-[#0D5221] hover:from-[#0D5221] hover:to-[#65B32E] text-white font-bold px-7 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                    >
                      <span>Découvrir nos Séminaires &amp; Formations</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection('inscription')}
                      className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-[#0B4619] font-bold px-7 py-4 rounded-2xl border border-emerald-200 shadow-sm transition-all cursor-pointer"
                    >
                      <FileText className="w-5 h-5 text-[#65B32E]" />
                      <span>Demander un Devis / S'inscrire</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
                    {[
                      { val: '+150', lbl: 'Séminaires organisés' },
                      { val: '2 à 5 j', lbl: 'Formations courtes' },
                      { val: 'Clé en main', lbl: 'Accompagnement' },
                      { val: '98%', lbl: 'Satisfaction clients' },
                    ].map((k, i) => (
                      <div key={i} className="bg-white/80 border border-emerald-100 rounded-2xl p-3 text-center shadow-sm">
                        <div className="text-base sm:text-lg font-extrabold text-[#0B4619]">{k.val}</div>
                        <div className="text-[11px] font-semibold text-gray-500">{k.lbl}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Carte Flottante Séminaire Phare */}
                <div className="lg:col-span-6 relative flex justify-center items-center py-6">
                  <div className="relative w-full max-w-md animate-float-slow">
                    <div className="rounded-3xl bg-gradient-to-br from-[#0B4619] via-[#0D5221] to-[#13692C] p-6 sm:p-8 shadow-2xl border border-[#76C043]/35 text-white relative overflow-hidden">
                      <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#76C043]/25 rounded-full blur-2xl" />

                      <div className="flex items-center justify-between mb-5">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#65B32E] text-white text-xs font-bold">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Prochain Séminaire Phare</span>
                        </span>
                        <span className="text-xs font-mono text-emerald-200">2 Jours</span>
                      </div>

                      <h2 className="text-xl sm:text-2xl font-extrabold leading-snug mb-3">
                        Efficacité Énergétique, Froid Industriel &amp; Nouveaux Fluides Frigorigènes
                      </h2>

                      <div className="space-y-2 text-xs sm:text-sm text-emerald-100 mb-6">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-[#8ED448]" />
                          <span>18 - 19 Janvier 2027</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#8ED448]" />
                          <span>Hôtel &amp; Centre de Conférences — Tunis</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Award className="w-4 h-4 text-[#8ED448]" />
                          <span>Attestation de participation &amp; support technique</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleSelectProgramForReg(CATALOGUE_DATA[0].title, 'Séminaire / Inter-entreprise')
                        }
                        className="w-full py-3.5 rounded-xl bg-white hover:bg-[#8ED448] text-[#0B4619] font-extrabold text-sm transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md"
                      >
                        <span>Réserver ma place / Devis groupe</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="hidden sm:flex items-center gap-2.5 glass-card px-4 py-3 rounded-2xl shadow-lg absolute -top-6 -left-8 animate-float-medium">
                      <div className="w-10 h-10 rounded-xl bg-[#65B32E]/15 flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-[#65B32E]" />
                      </div>
                      <div>
                        <div className="text-sm font-extrabold text-[#0B4619]">Inter &amp; Intra-Entreprise</div>
                        <div className="text-[11px] text-gray-500">Sur-mesure &amp; Éligible TFP</div>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-2.5 glass-card px-4 py-3 rounded-2xl shadow-lg absolute -bottom-6 -right-6 animate-float-reverse">
                      <div className="w-10 h-10 rounded-xl bg-[#0B4619] flex items-center justify-center text-[#8ED448]">
                        <Handshake className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-extrabold text-[#0B4619]">Assistance Clé en Main</div>
                        <div className="text-[11px] text-gray-500">Logistique, experts &amp; suivi</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. BANDEAU DES 4 PILIERS */}
          <section className="relative bg-gradient-to-r from-[#0B4619] via-[#0D5221] to-[#0B4619] text-white py-14 sm:py-16">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#76C043] via-[#65B32E] to-[#76C043]" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
                    className="flex flex-col items-center text-center group p-4 rounded-2xl hover:bg-white/5 transition-colors"
                  >
                    <div className="w-16 h-16 rounded-full border-2 border-[#76C043] bg-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <pillar.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1.5">{pillar.title}</h3>
                    <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. NOS PÔLES D'ACTIVITÉ & ASSISTANCE */}
          <section id="services" className="py-20 bg-white border-b border-emerald-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <span className="text-xs font-bold uppercase tracking-widest text-[#65B32E]">
                  Notre Cœur de Métier
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B4619] mt-2">
                  Nos Pôles d'Activité &amp; Assistance
                </h2>
                <p className="text-gray-600 mt-3 text-sm sm:text-base">
                  Nous accompagnons les entreprises, institutions et professionnels à travers trois expertises
                  complémentaires.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {[
                  {
                    icon: Presentation,
                    title: 'Organisation de Séminaires & Colloques',
                    desc: "Conception thématique, logistique hôtelière complète, mobilisation d'intervenants experts, gestion des participants et couverture événementielle.",
                    points: [
                      'Séminaires techniques, sectoriels & corporate',
                      'Logistique hôtelière & salles de conférences',
                      'Gestion des inscriptions, badges & supports',
                    ],
                    actionCat: 'Séminaires & Colloques',
                  },
                  {
                    icon: Clock,
                    title: 'Formations Courte Durée',
                    desc: "Sessions intensives de 2 à 5 jours en inter-entreprise ou intra-entreprise, orientées vers l'acquisition rapide de savoir-faire opérationnels.",
                    points: [
                      'Formats flexibles : Inter ou Intra-entreprise',
                      'Pédagogie 100% pratique par études de cas',
                      'Formateurs seniors issus du monde professionnel',
                    ],
                    actionCat: 'Formations Courte Durée',
                  },
                  {
                    icon: Handshake,
                    title: 'Assistance & Conseil aux Entreprises',
                    desc: 'Ingénierie de formation, diagnostic des besoins en compétences, montage de dossiers de financement (TFP) et accompagnement organisationnel.',
                    points: [
                      'Audit et plan de formation annuel sur-mesure',
                      'Montage & suivi des dossiers TFP',
                      'Assistance technique et logistique dédiée',
                    ],
                    actionCat: 'Assistance & Conseil',
                  },
                ].map((pole, idx) => (
                  <div
                    key={idx}
                    className="bg-[#F4F9F4] rounded-3xl p-8 border border-emerald-100 anti-gravity-hover flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-14 h-14 rounded-2xl bg-[#0B4619] text-[#8ED448] flex items-center justify-center mb-6 shadow-md">
                        <pole.icon className="w-7 h-7" />
                      </div>
                      <h3 className="text-xl font-extrabold text-[#0B4619] mb-3">{pole.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed mb-5">{pole.desc}</p>
                      <ul className="space-y-2.5 mb-6">
                        {pole.points.map((pt, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs sm:text-sm font-medium text-gray-700">
                            <CheckCircle2 className="w-4 h-4 text-[#65B32E] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory(pole.actionCat);
                        scrollToSection('catalogue');
                      }}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#0B4619] hover:text-[#65B32E] transition-colors cursor-pointer"
                    >
                      <span>Voir les programmes associés</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. CATALOGUE INTERACTIF */}
          <section id="catalogue" className="py-20 lg:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <span className="text-xs font-bold uppercase tracking-widest text-[#65B32E]">
                  Programmes &amp; Prestations
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B4619] mt-2">
                  Catalogue Séminaires &amp; Formations
                </h2>
                <p className="text-gray-600 mt-3 text-sm sm:text-base">
                  Explorez nos thématiques phares en séminaires, formations courte durée et assistance aux entreprises.
                </p>
              </div>

              <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10 bg-white p-3 rounded-2xl shadow-sm border border-emerald-100">
                <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
                  {['Tous', 'Séminaires & Colloques', 'Formations Courte Durée', 'Assistance & Conseil'].map((cat) => (
                    <button
                      type="button"
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        selectedCategory === cat
                          ? 'bg-[#0B4619] text-white shadow'
                          : 'bg-emerald-50/70 text-[#0B4619] hover:bg-emerald-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="relative w-full lg:w-72">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher un thème..."
                    aria-label="Rechercher un programme dans le catalogue"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F4F9F4] border border-emerald-200/70 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                  />
                </div>
              </div>

              {filteredCatalogue.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-3xl border border-emerald-100">
                  <p className="text-gray-500 font-medium">Aucun programme ne correspond à votre recherche.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {filteredCatalogue.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm anti-gravity-hover flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span
                            className={`px-3 py-1 rounded-full text-[11px] font-extrabold ${
                              item.category === 'Séminaires & Colloques'
                                ? 'bg-[#0B4619] text-white'
                                : item.category === 'Formations Courte Durée'
                                  ? 'bg-[#65B32E] text-white'
                                  : 'bg-emerald-100 text-[#0B4619]'
                            }`}
                          >
                            {item.category}
                          </span>
                          <span className="text-[11px] font-bold text-[#65B32E] bg-[#F4F9F4] px-2.5 py-1 rounded-full">
                            {item.badge}
                          </span>
                        </div>

                        <h3 className="text-lg font-extrabold text-[#0B4619] leading-snug mb-2.5">{item.title}</h3>
                        <p className="text-sm text-gray-600 leading-relaxed mb-5">{item.description}</p>

                        <div className="space-y-2 text-xs text-gray-600 bg-[#F4F9F4] p-4 rounded-2xl mb-6">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-[#65B32E] shrink-0" />
                            <span>
                              <strong>Durée :</strong> {item.duration}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-[#65B32E] shrink-0" />
                            <span>
                              <strong>Format :</strong> {item.format}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-[#65B32E] shrink-0" />
                            <span>
                              <strong>Session :</strong> {item.nextDate}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProgramModal(item)}
                        className="w-full py-3 px-4 rounded-xl bg-emerald-50 hover:bg-[#0B4619] text-[#0B4619] hover:text-white font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Voir les détails &amp; programme</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* AGENDA DES PROCHAINS SÉMINAIRES */}
          <section id="agenda" className="py-16 bg-white border-y border-emerald-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#65B32E]">
                    Calendrier Événementiel
                  </span>
                  <h2 className="text-3xl font-extrabold text-[#0B4619] mt-1">
                    Agenda des Prochains Séminaires
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToSection('inscription')}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0B4619] hover:text-[#65B32E] cursor-pointer"
                >
                  <span>Organiser un séminaire privé pour votre entreprise</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {upcomingSeminars.map((sem) => (
                  <div
                    key={sem.id}
                    className="p-6 rounded-3xl bg-[#F4F9F4] border border-emerald-100 flex flex-col justify-between gap-4 anti-gravity-hover"
                  >
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B4619] bg-white px-3 py-1.5 rounded-full border border-emerald-200 mb-4">
                        <Calendar className="w-3.5 h-3.5 text-[#65B32E]" />
                        <span>{sem.nextDate}</span>
                      </div>
                      <h3 className="text-base font-extrabold text-[#0B4619] leading-snug mb-2">{sem.title}</h3>
                      <p className="text-xs text-gray-600">
                        {sem.format} • {sem.duration}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectProgramForReg(sem.title, 'Séminaire / Inter-entreprise')}
                      className="w-full py-2.5 rounded-xl bg-[#0B4619] hover:bg-[#65B32E] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      S'inscrire / Demander un devis
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 6. FORMULAIRE D'INSCRIPTION & DEMANDE DE DEVIS */}
          <section id="inscription" className="py-20 lg:py-24">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-10">
                <span className="text-xs font-bold uppercase tracking-widest text-[#65B32E]">
                  Inscriptions &amp; Devis Sur-Mesure
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B4619] mt-2">
                  S'inscrire ou Demander un Devis
                </h2>
                <p className="text-gray-600 mt-2 text-sm sm:text-base">
                  Particulier ou Entreprise, recevez votre numéro de dossier immédiatement et une réponse sous 24h.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-emerald-100">
                {!isFirebaseConfigured && !regSuccessDossier && (
                  <div className="mb-6 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Mode Démonstration Local :</strong> les demandes sont enregistrées dans votre navigateur
                      pour test. Pour une confirmation immédiate avec notre équipe, utilisez aussi le bouton WhatsApp
                      après validation.
                    </span>
                  </div>
                )}

                {regSuccessDossier ? (
                  <div className="text-center py-8 space-y-5">
                    <div className="w-20 h-20 rounded-full bg-emerald-100 text-[#0B4619] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-11 h-11 text-[#65B32E]" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-[#0B4619]">Demande Enregistrée avec Succès !</h3>
                    <p className="text-gray-600 max-w-md mx-auto text-sm sm:text-base">
                      Merci <strong>{regSuccessDossier.nomComplet}</strong>. Votre demande ({regSuccessDossier.profil})
                      pour <strong className="text-[#0B4619]">{regSuccessDossier.programme}</strong> a bien été
                      enregistrée.
                    </p>
                    <div className="inline-block bg-[#F4F9F4] border-2 border-dashed border-[#65B32E] px-8 py-4 rounded-2xl">
                      <div className="text-xs uppercase font-bold text-gray-500">Votre Numéro de Dossier</div>
                      <div className="text-2xl sm:text-3xl font-mono font-extrabold text-[#0B4619] mt-1">
                        {regSuccessDossier.dossierNumber}
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">
                      Notre équipe commerciale et pédagogique vous contactera sous 24h avec le programme détaillé et
                      votre devis.
                    </p>
                    <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={`https://wa.me/${SITE_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                          `Bonjour DUO Formation, je viens d'enregistrer le dossier ${regSuccessDossier.dossierNumber} (${regSuccessDossier.nomComplet}) pour : ${regSuccessDossier.programme}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Confirmer sur WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setRegSuccessDossier(null)}
                        className="px-6 py-3 rounded-xl bg-[#0B4619] text-white font-bold text-sm hover:bg-[#65B32E] transition-colors cursor-pointer"
                      >
                        Effectuer une autre demande
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleInscriptionSubmit} className="space-y-5">
                    <div>
                      <span className="block text-xs font-bold uppercase text-gray-600 mb-2">Vous êtes : *</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setRegForm({ ...regForm, profil: 'Entreprise' })}
                          className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-2xl border-2 font-bold text-sm transition-all cursor-pointer ${
                            regForm.profil === 'Entreprise'
                              ? 'border-[#0B4619] bg-emerald-50 text-[#0B4619]'
                              : 'border-gray-200 bg-white text-gray-600 hover:border-emerald-200'
                          }`}
                        >
                          <Building2 className="w-5 h-5 text-[#65B32E]" />
                          <span>Entreprise / Organisme</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setRegForm({ ...regForm, profil: 'Particulier' })}
                          className={`flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-2xl border-2 font-bold text-sm transition-all cursor-pointer ${
                            regForm.profil === 'Particulier'
                              ? 'border-[#0B4619] bg-emerald-50 text-[#0B4619]'
                              : 'border-gray-200 bg-white text-gray-600 hover:border-emerald-200'
                          }`}
                        >
                          <User className="w-5 h-5 text-[#65B32E]" />
                          <span>Particulier / Participant</span>
                        </button>
                      </div>
                    </div>

                    {regForm.profil === 'Entreprise' && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                        <div className="sm:col-span-2">
                          <label htmlFor="reg-entreprise" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                            Nom de l'Entreprise / Organisme *
                          </label>
                          <input
                            id="reg-entreprise"
                            required
                            type="text"
                            value={regForm.entreprise}
                            onChange={(e) => setRegForm({ ...regForm, entreprise: e.target.value })}
                            placeholder="Ex: Société Tunisienne d'Industrie"
                            className="w-full px-4 py-3 rounded-xl bg-white border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                          />
                        </div>
                        <div>
                          <label htmlFor="reg-nb" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                            Nb. Participants *
                          </label>
                          <input
                            id="reg-nb"
                            required
                            type="number"
                            min="1"
                            value={regForm.nbParticipants}
                            onChange={(e) => setRegForm({ ...regForm, nbParticipants: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-white border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                          />
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <div>
                        <label htmlFor="reg-nom" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                          Nom *
                        </label>
                        <input
                          id="reg-nom"
                          required
                          type="text"
                          value={regForm.nom}
                          onChange={(e) => setRegForm({ ...regForm, nom: e.target.value })}
                          placeholder="Votre nom"
                          className="w-full px-4 py-3 rounded-xl bg-[#F4F9F4] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                        />
                      </div>
                      <div>
                        <label htmlFor="reg-prenom" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                          Prénom *
                        </label>
                        <input
                          id="reg-prenom"
                          required
                          type="text"
                          value={regForm.prenom}
                          onChange={(e) => setRegForm({ ...regForm, prenom: e.target.value })}
                          placeholder="Votre prénom"
                          className="w-full px-4 py-3 rounded-xl bg-[#F4F9F4] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                        />
                      </div>
                      <div>
                        <label htmlFor="reg-fonction" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                          Fonction / Poste
                        </label>
                        <input
                          id="reg-fonction"
                          type="text"
                          value={regForm.fonction}
                          onChange={(e) => setRegForm({ ...regForm, fonction: e.target.value })}
                          placeholder="Ex: Resp. RH, Ingénieur..."
                          className="w-full px-4 py-3 rounded-xl bg-[#F4F9F4] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="reg-tel" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                          Téléphone (WhatsApp) *
                        </label>
                        <input
                          id="reg-tel"
                          required
                          type="tel"
                          value={regForm.telephone}
                          onChange={(e) => setRegForm({ ...regForm, telephone: e.target.value })}
                          placeholder="Ex: 54 123 456"
                          className="w-full px-4 py-3 rounded-xl bg-[#F4F9F4] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                        />
                      </div>
                      <div>
                        <label htmlFor="reg-email" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                          Email Professionnel / Personnel *
                        </label>
                        <input
                          id="reg-email"
                          required
                          type="email"
                          value={regForm.email}
                          onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                          placeholder="exemple@entreprise.tn"
                          className="w-full px-4 py-3 rounded-xl bg-[#F4F9F4] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="reg-prog" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                          Séminaire, Formation ou Assistance *
                        </label>
                        <select
                          id="reg-prog"
                          value={regForm.programme}
                          onChange={(e) => setRegForm({ ...regForm, programme: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#F4F9F4] border border-emerald-200 text-sm font-semibold text-[#0B4619] focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                        >
                          {CATALOGUE_DATA.map((item) => (
                            <option key={item.id} value={item.title}>
                              [{item.category}] {item.title}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="reg-format" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                          Format Souhaité *
                        </label>
                        <select
                          id="reg-format"
                          value={regForm.formatSouhaite}
                          onChange={(e) => setRegForm({ ...regForm, formatSouhaite: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-[#F4F9F4] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                        >
                          <option value="Séminaire / Inter-entreprise">Séminaire / Inter-entreprise</option>
                          <option value="Intra-entreprise (Dans vos locaux / Hôtel)">
                            Intra-entreprise (Sur-mesure)
                          </option>
                          <option value="Assistance & Conseil (TFP / Événement)">
                            Assistance &amp; Conseil (TFP / Événement)
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="reg-message" className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                        Précisions sur votre besoin (Dates souhaitées, ville, financement TFP...)
                      </label>
                      <textarea
                        id="reg-message"
                        rows={3}
                        value={regForm.message}
                        onChange={(e) => setRegForm({ ...regForm, message: e.target.value })}
                        placeholder="Décrivez vos attentes ou posez vos questions..."
                        className="w-full px-4 py-3 rounded-xl bg-[#F4F9F4] border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={regSubmitting}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#0B4619] to-[#0D5221] hover:from-[#0D5221] hover:to-[#65B32E] text-white font-extrabold text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      {regSubmitting ? (
                        <>
                          <RefreshCw className="w-5 h-5 animate-spin" />
                          <span>Enregistrement en cours...</span>
                        </>
                      ) : (
                        <>
                          <Check className="w-5 h-5 text-[#8ED448]" />
                          <span>
                            {regForm.profil === 'Entreprise'
                              ? 'Envoyer ma Demande de Devis'
                              : 'Valider mon Inscription'}
                          </span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>

          {/* 7. SECTION CONTACT */}
          <section id="contact" className="py-20 bg-white border-t border-emerald-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#65B32E]">
                      Contact &amp; Assistance
                    </span>
                    <h2 className="text-3xl font-extrabold text-[#0B4619] mt-2">Parlons de votre projet</h2>
                    <p className="text-sm text-gray-600 mt-2">
                      Besoin d'organiser un séminaire, de planifier une formation courte durée ou d'un accompagnement
                      TFP ? Contactez notre équipe.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#F4F9F4] border border-emerald-100">
                      <div className="w-11 h-11 rounded-xl bg-[#65B32E] text-white flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold uppercase text-gray-500">Téléphones &amp; WhatsApp</div>
                        <div className="text-sm sm:text-base font-extrabold text-[#0B4619] mt-0.5 flex flex-wrap gap-x-2">
                          {SITE_CONTACT.phones.map((p, idx) => (
                            <React.Fragment key={p.href}>
                              <a href={p.href} className="hover:text-[#65B32E] transition-colors">
                                {p.display}
                              </a>
                              {idx < SITE_CONTACT.phones.length - 1 && <span className="text-gray-400">/</span>}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#F4F9F4] border border-emerald-100">
                      <div className="w-11 h-11 rounded-xl bg-[#0B4619] text-[#8ED448] flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold uppercase text-gray-500">Email Officiel</div>
                        <a
                          href={`mailto:${SITE_CONTACT.email}`}
                          className="text-sm font-bold text-[#0B4619] hover:text-[#65B32E] break-all"
                        >
                          {SITE_CONTACT.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#F4F9F4] border border-emerald-100">
                      <div className="w-11 h-11 rounded-xl bg-[#0B4619] text-[#8ED448] flex items-center justify-center shrink-0">
                        <Globe className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold uppercase text-gray-500">Site Web &amp; Réseaux</div>
                        <a
                          href={SITE_CONTACT.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-bold text-[#0B4619] hover:text-[#65B32E] transition-colors"
                        >
                          {SITE_CONTACT.websiteDisplay}
                        </a>
                        <div className="flex flex-wrap gap-3 mt-1.5 text-xs font-semibold text-gray-600">
                          <a
                            href={SITE_CONTACT.facebookUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                          >
                            <Facebook className="w-3.5 h-3.5 text-blue-600" />
                            <span>{SITE_CONTACT.facebookLabel}</span>
                          </a>
                          <a
                            href={SITE_CONTACT.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 hover:text-pink-600 transition-colors"
                          >
                            <Instagram className="w-3.5 h-3.5 text-pink-600" />
                            <span>{SITE_CONTACT.instagramLabel}</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <form
                    onSubmit={handleContactSubmit}
                    className="bg-[#F4F9F4] p-6 sm:p-8 rounded-3xl border border-emerald-100 space-y-4"
                  >
                    <h3 className="text-xl font-extrabold text-[#0B4619] mb-2">Message Rapide / Assistance</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        required
                        type="text"
                        aria-label="Votre Nom ou Entreprise"
                        value={contactForm.nom}
                        onChange={(e) => setContactForm({ ...contactForm, nom: e.target.value })}
                        placeholder="Votre Nom / Entreprise *"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                      />
                      <input
                        required
                        type="tel"
                        aria-label="Votre Téléphone"
                        value={contactForm.telephone}
                        onChange={(e) => setContactForm({ ...contactForm, telephone: e.target.value })}
                        placeholder="Téléphone *"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        required
                        type="email"
                        aria-label="Votre Adresse Email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="Adresse Email *"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                      />
                      <input
                        required
                        type="text"
                        aria-label="Objet du message"
                        value={contactForm.sujet}
                        onChange={(e) => setContactForm({ ...contactForm, sujet: e.target.value })}
                        placeholder="Objet (Séminaire, Intra, TFP...) *"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                      />
                    </div>
                    <textarea
                      required
                      rows={4}
                      aria-label="Votre message"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Votre message..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
                    />
                    <button
                      type="submit"
                      disabled={contactSubmitting}
                      className="inline-flex items-center justify-center gap-2 bg-[#0B4619] hover:bg-[#65B32E] text-white font-bold px-7 py-3.5 rounded-xl transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <Send className="w-4 h-4" />
                      <span>{contactSubmitting ? 'Envoi...' : 'Envoyer le message'}</span>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* FOOTER */}
      <footer className="bg-[#0B4619] text-emerald-100 pt-14 pb-8 border-t-4 border-[#65B32E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
            <div className="space-y-4">
              <DuoLogo lightText />
              <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed max-w-xs">
                Technologie et savoir-faire, en Duo vers l'excellence. Société d'assistance, d'organisation de séminaires
                et de formations professionnelles de courte durée en Tunisie.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm">
                {[
                  { id: 'services', label: 'Services & Assistance' },
                  { id: 'catalogue', label: 'Catalogue Séminaires & Formations' },
                  { id: 'agenda', label: 'Agenda des Séminaires' },
                  { id: 'inscription', label: 'Inscription / Demande de Devis' },
                ].map((nav) => (
                  <li key={nav.id}>
                    <a
                      href={`#${nav.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(nav.id);
                      }}
                      className="hover:text-[#76C043] transition-colors"
                    >
                      {nav.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Coordonnées</h4>
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-[#76C043] shrink-0 mt-0.5" />
                  <span className="flex flex-wrap gap-x-1.5">
                    {SITE_CONTACT.phones.map((p, idx) => (
                      <React.Fragment key={p.href}>
                        <a href={p.href} className="hover:text-[#76C043] transition-colors">
                          {p.display}
                        </a>
                        {idx < SITE_CONTACT.phones.length - 1 && <span className="text-white/40">/</span>}
                      </React.Fragment>
                    ))}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#76C043] shrink-0" />
                  <a href={`mailto:${SITE_CONTACT.email}`} className="break-all hover:text-[#76C043] transition-colors">
                    {SITE_CONTACT.email}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#76C043] shrink-0" />
                  <a
                    href={SITE_CONTACT.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#76C043] transition-colors"
                  >
                    {SITE_CONTACT.websiteDisplay}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-200/70">
            <p>© {new Date().getFullYear()} DUO FORMATION - TECHNOLOGIE PLUS. Tous droits réservés.</p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setLegalModalOpen(true)}
                className="hover:text-white underline cursor-pointer"
              >
                Mentions légales &amp; Confidentialité
              </button>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline">Tunisie</span>
            </div>
          </div>
        </div>
      </footer>

      {/* BOUTON FLOTTANT WHATSAPP */}
      <a
        href={`https://wa.me/${SITE_CONTACT.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        title="Contactez-nous sur WhatsApp : 54 392 445"
        aria-label="Contacter DUO Formation sur WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-2xl flex items-center justify-center transition-transform hover:scale-110 animate-float-medium"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>

      {/* MODALES */}
      <ProgramModal
        program={selectedProgramModal}
        onClose={() => setSelectedProgramModal(null)}
        onRegister={handleSelectProgramForReg}
      />

      <LegalModal open={legalModalOpen} onClose={() => setLegalModalOpen(false)} />
    </div>
  );
}
