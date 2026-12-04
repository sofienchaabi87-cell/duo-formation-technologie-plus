import React from 'react';
import { ArrowUp, Facebook, Globe, Instagram, Mail, Phone } from 'lucide-react';
import { SITE_CONTACT } from '../data/catalogue';
import { DuoLogo } from './DuoLogo';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
  onSelectCategory: (category: string) => void;
  onOpenLegal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onScrollToSection,
  onSelectCategory,
  onOpenLegal,
}) => {
  return (
    <footer className="bg-[#073317] text-emerald-100 pt-16 pb-8 border-t-4 border-[#65B32E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Colonne 1 : Marque */}
          <div className="lg:col-span-3 space-y-4">
            <DuoLogo lightText />
            <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed max-w-sm">
              Technologie et savoir-faire, en Duo vers l'excellence. Organisme tunisien d'assistance aux entreprises,
              d'organisation de séminaires et de formations professionnelles de courte durée.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={SITE_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Page Facebook Duo Formation"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#65B32E] text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Compte Instagram @duoformationtech"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#65B32E] text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Colonne 2 : Navigation */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'accueil', label: 'Accueil' },
                { id: 'services', label: 'Pôles & Conseil' },
                { id: 'methode', label: 'Méthode & TFP' },
                { id: 'agenda', label: 'Agenda Séminaires' },
                { id: 'galerie', label: 'Espace Galerie' },
                { id: 'faq', label: 'FAQ' },
              ].map((nav) => (
                <li key={nav.id}>
                  <a
                    href={`#${nav.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onScrollToSection(nav.id);
                    }}
                    className="hover:text-[#8ED448] transition-colors"
                  >
                    {nav.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 : Offres */}
          <div className="lg:col-span-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Nos Domaines</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { cat: 'Séminaires & Colloques', label: 'Séminaires & Colloques' },
                { cat: 'Formations Courte Durée', label: 'Formations Courtes (2 à 5 j)' },
                { cat: 'Assistance & Conseil', label: 'Ingénierie & Dossiers TFP' },
              ].map((item) => (
                <li key={item.cat}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(item.cat);
                      onScrollToSection('catalogue');
                    }}
                    className="hover:text-[#8ED448] transition-colors text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="#inscription"
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollToSection('inscription');
                  }}
                  className="hover:text-[#8ED448] transition-colors font-semibold text-[#8ED448]"
                >
                  Demander un devis sur-mesure
                </a>
              </li>
            </ul>
          </div>

          {/* Colonne 4 : Coordonnées */}
          <div className="lg:col-span-4">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Coordonnées</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#8ED448] shrink-0 mt-0.5" />
                <span className="flex flex-wrap gap-x-1.5">
                  {SITE_CONTACT.phones.map((p, idx) => (
                    <React.Fragment key={p.href}>
                      <a href={p.href} className="hover:text-[#8ED448] transition-colors">
                        {p.display}
                      </a>
                      {idx < SITE_CONTACT.phones.length - 1 && <span className="text-white/30">/</span>}
                    </React.Fragment>
                  ))}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#8ED448] shrink-0" />
                <a
                  href={`mailto:${SITE_CONTACT.email}`}
                  className="text-xs sm:text-[13px] break-all sm:break-normal hover:text-[#8ED448] transition-colors"
                >
                  {SITE_CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#8ED448] shrink-0" />
                <a
                  href={SITE_CONTACT.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#8ED448] transition-colors"
                >
                  {SITE_CONTACT.websiteDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/75">
          <p>© {new Date().getFullYear()} DUO FORMATION - TECHNOLOGIE PLUS. Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenLegal}
              className="hover:text-white underline cursor-pointer"
            >
              Mentions légales &amp; Confidentialité
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Revenir en haut de la page"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#65B32E] text-white font-semibold transition-colors cursor-pointer"
            >
              <span>Haut</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
