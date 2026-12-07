import { Suspense, lazy, useCallback, useRef, useState } from 'react';
import { CheckCircle2, RefreshCw } from 'lucide-react';
import { WhatsAppIcon } from './components/DuoLogo';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { ProgramModal } from './components/ProgramModal';
import { SITE_CONTACT } from './data/catalogue';
import { APP_ROUTES } from './data/routesMeta';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import { useSiteContent } from './hooks/useSiteContent';
import { HomePage } from './pages/HomePage';
import { useRouter } from './router/Router';
import { ProfilType, ProgramItem, ToastState } from './types';
import type { AdminTabType } from './components/AdminDashboard';

const AdminDashboard = lazy(() => import('./components/AdminDashboard'));
const PolesPage = lazy(() =>
  import('./pages/PolesPage').then((m) => ({ default: m.PolesPage }))
);
const MethodePage = lazy(() =>
  import('./pages/MethodePage').then((m) => ({ default: m.MethodePage }))
);
const CataloguePage = lazy(() =>
  import('./pages/CataloguePage').then((m) => ({ default: m.CataloguePage }))
);
const AgendaPage = lazy(() =>
  import('./pages/AgendaPage').then((m) => ({ default: m.AgendaPage }))
);
const GaleriePage = lazy(() =>
  import('./pages/GaleriePage').then((m) => ({ default: m.GaleriePage }))
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const InscriptionPage = lazy(() =>
  import('./pages/InscriptionPage').then((m) => ({ default: m.InscriptionPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const LegalPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.LegalPage }))
);
const ProgramDetailPage = lazy(() =>
  import('./pages/ProgramDetailPage').then((m) => ({ default: m.ProgramDetailPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const PageLoader = () => (
  <div className="max-w-7xl mx-auto px-4 py-24 min-h-[55vh] flex items-center justify-center">
    <div className="flex flex-col items-center gap-3 text-gray-500">
      <RefreshCw className="w-7 h-7 animate-spin text-[#65B32E]" />
      <span className="text-sm font-medium">Chargement de la page...</span>
    </div>
  </div>
);

const VALID_ADMIN_TABS: AdminTabType[] = ['inscriptions', 'messages', 'formations', 'galerie'];

export default function App() {
  const { pathname, search, navigate } = useRouter();
  const { programs, galleryPhotos } = useSiteContent();

  const isProgrammePath = pathname.startsWith(APP_ROUTES.programmePrefix);
  const programmeId = isProgrammePath
    ? decodeURIComponent(pathname.slice(APP_ROUTES.programmePrefix.length))
    : undefined;
  const activeProgram = programmeId ? programs.find((p) => p.id === programmeId) : undefined;
  const isUnknownProgrammeRoute = Boolean(isProgrammePath && !activeProgram);

  useDocumentMeta(pathname, programs, activeProgram, isUnknownProgrammeRoute);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProgramModal, setSelectedProgramModal] = useState<ProgramItem | null>(null);
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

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

  const handleStartRegistration = useCallback(
    (programTitle: string, defaultFormat = 'Séminaire / Inter-entreprise', profil?: ProfilType) => {
      setSelectedProgramModal(null);
      navigate(APP_ROUTES.inscription, {
        state: {
          programme: programTitle,
          formatSouhaite: defaultFormat,
          profil,
        },
      });
    },
    [navigate]
  );

  const isAdminRoute = pathname === APP_ROUTES.admin;
  const tabParam = new URLSearchParams(search).get('tab') as AdminTabType | null;
  const adminInitialTab: AdminTabType =
    tabParam && VALID_ADMIN_TABS.includes(tabParam) ? tabParam : 'inscriptions';

  const renderRouteContent = () => {
    switch (pathname) {
      case APP_ROUTES.home:
        return (
          <HomePage
            programs={programs}
            galleryCount={galleryPhotos.length}
            onSelectProgramModal={setSelectedProgramModal}
            onStartRegistration={handleStartRegistration}
          />
        );
      case APP_ROUTES.poles:
        return <PolesPage />;
      case APP_ROUTES.methode:
        return (
          <MethodePage
            programs={programs}
            onSelectProgramModal={setSelectedProgramModal}
            onStartRegistration={handleStartRegistration}
          />
        );
      case APP_ROUTES.catalogue:
        return (
          <CataloguePage
            programs={programs}
            onSelectProgramModal={setSelectedProgramModal}
            onStartRegistration={handleStartRegistration}
          />
        );
      case APP_ROUTES.catalogueSeminaires:
        return (
          <CataloguePage
            programs={programs}
            categorySlug="seminaires"
            onSelectProgramModal={setSelectedProgramModal}
            onStartRegistration={handleStartRegistration}
          />
        );
      case APP_ROUTES.catalogueFormations:
        return (
          <CataloguePage
            programs={programs}
            categorySlug="formations-courtes"
            onSelectProgramModal={setSelectedProgramModal}
            onStartRegistration={handleStartRegistration}
          />
        );
      case APP_ROUTES.catalogueAssistance:
        return (
          <CataloguePage
            programs={programs}
            categorySlug="assistance-conseil"
            onSelectProgramModal={setSelectedProgramModal}
            onStartRegistration={handleStartRegistration}
          />
        );
      case APP_ROUTES.agenda:
        return (
          <AgendaPage
            programs={programs}
            onSelectProgramModal={setSelectedProgramModal}
            onStartRegistration={handleStartRegistration}
          />
        );
      case APP_ROUTES.galerie:
        return <GaleriePage photos={galleryPhotos} />;
      case APP_ROUTES.faq:
        return <FaqPage />;
      case APP_ROUTES.inscription:
        return <InscriptionPage programs={programs} showToast={showToast} />;
      case APP_ROUTES.contact:
        return <ContactPage showToast={showToast} />;
      case APP_ROUTES.legal:
        return <LegalPage />;
      case APP_ROUTES.admin:
        return (
          <AdminDashboard
            onBackToSite={() => navigate(APP_ROUTES.home)}
            showToast={showToast}
            initialTab={adminInitialTab}
          />
        );
      default:
        if (activeProgram) {
          return (
            <ProgramDetailPage
              program={activeProgram}
              allPrograms={programs}
              onSelectProgramModal={setSelectedProgramModal}
              onStartRegistration={handleStartRegistration}
            />
          );
        }
        return <NotFoundPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAF7] text-[#18221B] font-sans selection:bg-[#65B32E]/20 selection:text-[#073317] overflow-x-hidden">
      {/* NOTIFICATION TOAST */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 animate-float-medium" role="status" aria-live="polite">
          <div
            className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl border text-sm font-medium ${
              toast.type === 'error'
                ? 'bg-red-50 border-red-200 text-red-800'
                : 'bg-[#073317] border-[#65B32E]/40 text-white'
            }`}
          >
            <CheckCircle2
              className={`w-5 h-5 shrink-0 ${toast.type === 'error' ? 'text-red-500' : 'text-[#8ED448]'}`}
            />
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* HEADER & NAVIGATION */}
      <Navbar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

      {/* CONTENU PRINCIPAL DE LA PAGE ACTIVE */}
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>{renderRouteContent()}</Suspense>
      </main>

      {/* FOOTER */}
      <Footer onOpenLegal={() => setLegalModalOpen(true)} />

      {/* BOUTON FLOTTANT WHATSAPP (Uniquement sur le site public) */}
      {!isAdminRoute && (
        <a
          href={`https://wa.me/${SITE_CONTACT.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          title="Contactez-nous sur WhatsApp : 54 392 445"
          aria-label="Contacter DUO Formation sur WhatsApp"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-2xl flex items-center justify-center transition-transform hover:scale-110 animate-float-medium"
        >
          <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
        </a>
      )}

      {/* MODALES */}
      <ProgramModal
        program={selectedProgramModal}
        onClose={() => setSelectedProgramModal(null)}
        onRegister={(title, defaultFormat) => handleStartRegistration(title, defaultFormat)}
      />

      <LegalModal open={legalModalOpen} onClose={() => setLegalModalOpen(false)} />
    </div>
  );
}
