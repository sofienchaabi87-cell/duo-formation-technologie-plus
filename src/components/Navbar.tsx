import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Facebook,
  FileText,
  Instagram,
  Mail,
  Menu,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { SITE_CONTACT } from '../data/catalogue';
import { APP_ROUTES, MAIN_NAV_ITEMS, NavItemConfig } from '../data/routesMeta';
import { Link, useRouter } from '../router/Router';
import { DuoLogo } from './DuoLogo';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  const { pathname, isActivePath } = useRouter();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);
  const navContainerRef = useRef<HTMLElement | null>(null);

  const isAdminActive = isActivePath(APP_ROUTES.admin);
  const isInscriptionActive = isActivePath(APP_ROUTES.inscription);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname, setMobileMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [setMobileMenuOpen]);

  const isNavItemActive = (item: NavItemConfig): boolean => {
    if (item.to === APP_ROUTES.home) {
      return pathname === APP_ROUTES.home;
    }
    if (item.matchPrefixes) {
      return item.matchPrefixes.some((prefix) => isActivePath(prefix));
    }
    return isActivePath(item.to);
  };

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

            <Link
              to={isAdminActive ? APP_ROUTES.home : APP_ROUTES.admin}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold transition-all ${
                isAdminActive
                  ? 'bg-[#65B32E] text-white shadow-sm'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{isAdminActive ? 'Retour au Site' : 'Espace Admin'}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* HEADER PRINCIPAL STICKY */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-950/10 shadow-[0_1px_12px_rgba(7,51,23,0.04)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link to={APP_ROUTES.home} className="text-left shrink-0" aria-label="Accueil DUO Formation">
            <DuoLogo animated />
          </Link>

          <nav
            ref={navContainerRef}
            className="hidden lg:flex items-center gap-2 xl:gap-3 text-sm font-semibold text-gray-700"
            aria-label="Navigation principale"
          >
            {MAIN_NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              const isDropdownOpen = openDropdown === item.id;

              if (item.children && item.children.length > 0) {
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.id)}
                    onMouseLeave={() => setOpenDropdown((curr) => (curr === item.id ? null : curr))}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenDropdown(isDropdownOpen ? null : item.id)}
                      aria-expanded={isDropdownOpen}
                      aria-haspopup="menu"
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
                        active
                          ? 'bg-emerald-50 text-[#073317] font-bold shadow-2xs ring-1 ring-[#65B32E]/30'
                          : 'text-gray-700 hover:text-[#073317] hover:bg-emerald-50/60'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#65B32E] transition-transform duration-200 ${
                          isDropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Pont invisible pour éviter la fermeture au survol */}
                    {isDropdownOpen && (
                      <div className="absolute left-0 top-full pt-2 w-80 z-50 animate-dropdown-in">
                        <div
                          role="menu"
                          className="bg-white rounded-2xl shadow-2xl border border-emerald-950/10 p-2 space-y-1"
                        >
                          {item.children.map((sub) => {
                            const subActive = pathname === sub.to;
                            return (
                              <Link
                                key={sub.to}
                                to={sub.to}
                                role="menuitem"
                                aria-current={subActive ? 'page' : undefined}
                                onClick={() => setOpenDropdown(null)}
                                className={`block px-3.5 py-2.5 rounded-xl transition-all ${
                                  subActive
                                    ? 'bg-[#073317] text-white shadow-sm'
                                    : 'hover:bg-[#F7FAF7] text-[#073317]'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-sm font-bold">{sub.label}</span>
                                  {subActive && (
                                    <span className="w-2 h-2 rounded-full bg-[#8ED448]" aria-hidden="true" />
                                  )}
                                </div>
                                {sub.description && (
                                  <p
                                    className={`text-xs mt-0.5 leading-snug ${
                                      subActive ? 'text-emerald-100/85' : 'text-gray-500'
                                    }`}
                                  >
                                    {sub.description}
                                  </p>
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.id}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-3.5 py-2 rounded-xl transition-all ${
                    active
                      ? 'bg-emerald-50 text-[#073317] font-bold shadow-2xs ring-1 ring-[#65B32E]/30'
                      : 'text-gray-700 hover:text-[#073317] hover:bg-emerald-50/60'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute bottom-1 left-3.5 right-3.5 h-0.5 rounded-full bg-[#65B32E]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <ThemeToggle />

            <Link
              to={APP_ROUTES.inscription}
              aria-current={isInscriptionActive ? 'page' : undefined}
              className={`hidden sm:inline-flex items-center gap-2 text-sm font-bold px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all duration-300 ${
                isInscriptionActive
                  ? 'bg-[#65B32E] text-white ring-2 ring-[#073317]/15'
                  : 'bg-[#073317] hover:bg-[#65B32E] text-white'
              }`}
            >
              <FileText className={`w-4 h-4 ${isInscriptionActive ? 'text-white' : 'text-[#8ED448]'}`} />
              <span>Devis / Inscription</span>
            </Link>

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

        {/* MENU RESPONSIVE TABLETTE & SMARTPHONE */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-emerald-100 px-4 py-4 space-y-1.5 shadow-xl max-h-[calc(100vh-5rem)] overflow-y-auto animate-dropdown-in">
            {MAIN_NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isExpanded = mobileExpandedId === item.id || (hasChildren && active);

              if (hasChildren && item.children) {
                return (
                  <div key={item.id} className="rounded-xl border border-emerald-950/10 overflow-hidden bg-[#F7FAF7]/60">
                    <button
                      type="button"
                      onClick={() => setMobileExpandedId(isExpanded && mobileExpandedId === item.id ? null : item.id)}
                      aria-expanded={isExpanded}
                      className={`w-full flex items-center justify-between px-4 py-3 text-sm font-bold cursor-pointer transition-colors ${
                        active ? 'text-[#073317] bg-emerald-50' : 'text-gray-700 hover:bg-emerald-50/70'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#65B32E] transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isExpanded && (
                      <div className="px-2 pb-2 pt-1 space-y-1 bg-white">
                        {item.children.map((sub) => {
                          const subActive = pathname === sub.to;
                          return (
                            <Link
                              key={sub.to}
                              to={sub.to}
                              aria-current={subActive ? 'page' : undefined}
                              className={`block px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                                subActive
                                  ? 'bg-[#073317] text-white font-bold'
                                  : 'text-gray-700 font-semibold hover:bg-emerald-50 hover:text-[#073317]'
                              }`}
                            >
                              {sub.label}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.id}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                    active
                      ? 'bg-[#073317] text-white'
                      : 'text-gray-700 hover:bg-emerald-50 hover:text-[#073317]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              to={APP_ROUTES.inscription}
              className="w-full mt-3 bg-[#073317] hover:bg-[#65B32E] text-white font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <FileText className="w-4 h-4 text-[#8ED448]" />
              <span>Demander un Devis / S'inscrire</span>
            </Link>
          </div>
        )}
      </header>
    </>
  );
};
