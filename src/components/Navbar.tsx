import React, { useEffect } from 'react';
import { Facebook, FileText, Instagram, Mail, Menu, Phone, ShieldCheck, X } from 'lucide-react';
import { SITE_CONTACT } from '../data/catalogue';
import { DuoLogo } from './DuoLogo';

export const NAV_LINKS = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'services', label: 'Pôles & Conseil' },
  { id: 'methode', label: 'Méthode & TFP' },
  { id: 'catalogue', label: 'Catalogue' },
  { id: 'agenda', label: 'Agenda' },
  { id: 'galerie', label: 'Galerie' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeView: 'home' | 'admin';
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenAdmin: () => void;
  onOpenHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  mobileMenuOpen,
  setMobileMenuOpen,
  onScrollToSection,
  onOpenAdmin,
  onOpenHome,
}) => {
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  return (
    <>
      {/* TOP BAR INSTITUTIONNELLE */}
      <div className="bg-[#073317] text-emerald-50 text-xs py-2.5 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <div className="flex items-center gap-1.5 font-medium">
              <Phone className="w-3.5 h-3.5 text-[#8ED448] shrink-0" />
              <div className="flex flex-wrap items-center gap-1.5">
                {SITE_CONTACT.phones.map((p, idx) => (
                  <React.Fragment key={p.href}>
                    <a href={p.href} className="hover:text-[#8ED448] transition-colors">
                      {p.display}
                    </a>
                    {idx < SITE_CONTACT.phones.length - 1 && <span className="text-white/30">/</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="hidden md:flex items-center gap-1.5 hover:text-[#8ED448] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#8ED448]" />
              <span>{SITE_CONTACT.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <div className="hidden sm:flex items-center gap-2.5 pr-3 border-r border-white/15">
              <a
                href={SITE_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Facebook : ${SITE_CONTACT.facebookLabel}`}
                aria-label="Page Facebook Duo Formation Technologie Plus"
                className="hover:text-[#8ED448] transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href={SITE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Instagram : ${SITE_CONTACT.instagramLabel}`}
                aria-label="Compte Instagram @duoformationtech"
                className="hover:text-[#8ED448] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => (activeView === 'admin' ? onOpenHome() : onOpenAdmin())}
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

      {/* HEADER PRINCIPAL STICKY */}
      <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-emerald-950/10 shadow-[0_1px_12px_rgba(7,51,23,0.04)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              onScrollToSection('accueil');
            }}
            className="text-left shrink-0"
          >
            <DuoLogo animated />
          </a>

          <nav
            className="hidden lg:flex items-center gap-7 text-sm font-semibold text-gray-700"
            aria-label="Navigation principale"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToSection(link.id);
                }}
                className="relative py-1 hover:text-[#073317] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-[#65B32E] hover:after:w-full after:transition-all after:duration-200"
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
                onScrollToSection('inscription');
              }}
              className="hidden sm:inline-flex items-center gap-2 bg-[#073317] hover:bg-[#65B32E] text-white text-sm font-bold px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all duration-300"
            >
              <FileText className="w-4 h-4 text-[#8ED448]" />
              <span>Devis / Inscription</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-emerald-50 text-[#073317] hover:bg-emerald-100 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-emerald-100 px-4 py-4 space-y-1.5 shadow-xl">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToSection(item.id);
                }}
                className="block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-gray-700 hover:bg-emerald-50 hover:text-[#073317]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => onScrollToSection('inscription')}
              className="w-full mt-2 bg-[#073317] hover:bg-[#65B32E] text-white font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <FileText className="w-4 h-4 text-[#8ED448]" />
              <span>Demander un Devis / S'inscrire</span>
            </button>
          </div>
        )}
      </header>
    </>
  );
};
