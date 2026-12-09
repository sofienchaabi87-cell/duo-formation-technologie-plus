import React from 'react';
import { ArrowUp, Facebook, Globe, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONTACT } from '../data/catalogue';
import { APP_ROUTES } from '../data/routesMeta';
import { Link } from '../router/Router';
import { DuoLogo } from './DuoLogo';

interface FooterProps {
  onOpenLegal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  return (
    <footer className="bg-[#073317] text-emerald-100 pt-16 pb-8 border-t-4 border-[#65B32E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Colonne 1 : Marque */}
          <div className="lg:col-span-3 space-y-4">
            <Link to={APP_ROUTES.home} className="inline-block" aria-label="Accueil DUO Formation">
              <DuoLogo lightText />
            </Link>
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
            <h2 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Navigation</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: APP_ROUTES.home, label: 'Accueil' },
                { to: APP_ROUTES.poles, label: 'Pôles & Conseil' },
                { to: APP_ROUTES.methode, label: 'Méthode & TFP' },
                { to: APP_ROUTES.agenda, label: 'Agenda Séminaires' },
                { to: APP_ROUTES.ressources, label: 'Ressources & Guides' },
                { to: APP_ROUTES.galerie, label: 'Espace Galerie' },
                { to: APP_ROUTES.faq, label: 'FAQ' },
                { to: APP_ROUTES.contact, label: 'Contact' },
              ].map((nav) => (
                <li key={nav.to}>
                  <Link to={nav.to} className="hover:text-[#8ED448] transition-colors">
                    {nav.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 : Offres */}
          <div className="lg:col-span-3">
            <h2 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Nos Domaines</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: APP_ROUTES.catalogueSeminaires, label: 'Séminaires & Colloques' },
                { to: APP_ROUTES.catalogueFormations, label: 'Formations Courtes (2 à 5 j)' },
                { to: APP_ROUTES.catalogueAssistance, label: 'Ingénierie & Dossiers TFP' },
                { to: APP_ROUTES.catalogue, label: 'Tout le Catalogue' },
              ].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-[#8ED448] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to={APP_ROUTES.inscription}
                  className="hover:text-[#8ED448] transition-colors font-semibold text-[#8ED448]"
                >
                  Demander un devis sur-mesure
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 4 : Coordonnées */}
          <div className="lg:col-span-4">
            <h2 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Coordonnées</h2>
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
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8ED448] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-[13px] text-emerald-100/90">{SITE_CONTACT.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/75">
          <p>© {new Date().getFullYear()} DUO FORMATION - TECHNOLOGIE PLUS. Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <Link to={APP_ROUTES.legal} className="hover:text-white underline">
              Mentions légales &amp; Confidentialité
            </Link>
            {onOpenLegal && (
              <button
                type="button"
                onClick={onOpenLegal}
                className="hover:text-white underline cursor-pointer hidden sm:inline"
                title="Aperçu rapide des mentions légales"
              >
                Aperçu rapide
              </button>
            )}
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
