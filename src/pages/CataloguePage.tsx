import React, { useMemo, useState } from 'react';
import { FileText, Search, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ProgramCard } from '../components/ProgramCard';
import {
  APP_ROUTES,
  CATALOGUE_SLUG_TO_CATEGORY,
  CATEGORY_TO_CATALOGUE_ROUTE,
} from '../data/routesMeta';
import { Link, useRouter } from '../router/Router';
import { ProfilType, ProgramCategory, ProgramItem } from '../types';

interface CataloguePageProps {
  programs: ProgramItem[];
  categorySlug?: string;
  onSelectProgramModal: (program: ProgramItem) => void;
  onStartRegistration: (programTitle: string, defaultFormat: string, profil?: ProfilType) => void;
}

const CATEGORIES: ('Tous' | ProgramCategory)[] = [
  'Tous',
  'Séminaires & Colloques',
  'Formations Courte Durée',
  'Assistance & Conseil',
];

export const CataloguePage: React.FC<CataloguePageProps> = ({
  programs,
  categorySlug,
  onSelectProgramModal,
  onStartRegistration,
}) => {
  const { navigate } = useRouter();
  const [searchQuery, setSearchQuery] = useState<string>('');

  const activeCategory: 'Tous' | ProgramCategory =
    (categorySlug && CATALOGUE_SLUG_TO_CATEGORY[categorySlug]) || 'Tous';

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Tous: programs.length };
    for (const item of programs) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [programs]);

  const filteredCatalogue = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return programs.filter((item) => {
      const matchCat = activeCategory === 'Tous' || item.category === activeCategory;
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.publicCible.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [programs, activeCategory, searchQuery]);

  const breadcrumbs =
    activeCategory === 'Tous'
      ? [{ label: 'Catalogue' }]
      : [{ label: 'Catalogue', to: APP_ROUTES.catalogue }, { label: activeCategory }];

  const headerTitle =
    activeCategory === 'Séminaires & Colloques'
      ? 'Séminaires professionnels à Tunis'
      : activeCategory === 'Formations Courte Durée'
        ? 'Formations courtes de 2 à 5 jours, inter et intra-entreprise'
        : activeCategory === 'Assistance & Conseil'
          ? 'Assistance, ingénierie de formation et conseil'
          : 'Catalogue des formations et séminaires 2027';

  const headerDescription =
    activeCategory === 'Séminaires & Colloques'
      ? 'Séminaires techniques, conférences executive et journées réglementaires organisés en Tunisie.'
      : activeCategory === 'Formations Courte Durée'
        ? 'Sessions intensives de 2 à 5 jours en Inter ou Intra-entreprise axées sur la pratique.'
        : activeCategory === 'Assistance & Conseil'
          ? 'Ingénierie de formation, montage de dossiers TFP et organisation clé en main de vos événements.'
          : 'Explorez nos thématiques phares en séminaires, formations courte durée et assistance aux entreprises.';

  return (
    <div className="page-enter">
      <PageHeader
        badge="Programmes & Prestations"
        title={headerTitle}
        description={headerDescription}
        breadcrumbs={breadcrumbs}
        actions={
          <Link
            to={APP_ROUTES.inscription}
            className="inline-flex items-center gap-2 bg-[#073317] hover:bg-[#65B32E] text-white font-bold px-5 py-3 rounded-xl text-sm shadow-sm transition-colors"
          >
            <FileText className="w-4 h-4 text-[#8ED448]" />
            <span>Demander un devis sur-mesure</span>
          </Link>
        }
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Barre filtres avec routes URL distinctes + compteurs */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10 bg-[#F7FAF7] p-3 rounded-2xl border border-emerald-950/10">
            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
              {CATEGORIES.map((cat) => {
                const targetRoute = CATEGORY_TO_CATALOGUE_ROUTE[cat] ?? APP_ROUTES.catalogue;
                const isSelected = activeCategory === cat;
                return (
                  <button
                    type="button"
                    key={cat}
                    onClick={() => navigate(targetRoute, { scrollBehavior: 'preserve' })}
                    aria-pressed={isSelected}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-[#073317] text-white shadow'
                        : 'bg-white text-[#073317] border border-emerald-950/10 hover:bg-emerald-50'
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[11px] font-mono px-1.5 py-0.5 rounded-full ${
                        isSelected ? 'bg-white/15 text-[#8ED448]' : 'bg-emerald-50 text-[#65B32E]'
                      }`}
                    >
                      {categoryCounts[cat] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un thème, mot-clé..."
                aria-label="Rechercher un programme dans le catalogue"
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-emerald-950/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Effacer la recherche"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {filteredCatalogue.length === 0 ? (
            <div className="text-center py-16 bg-[#F7FAF7] rounded-3xl border border-emerald-950/10 space-y-4">
              <p className="text-gray-600 font-medium">Aucun programme ne correspond à votre recherche.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  navigate(APP_ROUTES.catalogue);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#073317] text-white text-sm font-bold hover:bg-[#65B32E] transition-colors cursor-pointer"
              >
                Afficher tous les programmes
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredCatalogue.map((item) => (
                <ProgramCard
                  key={item.id}
                  program={item}
                  onOpenDetails={onSelectProgramModal}
                  onQuickRegister={(prog) =>
                    onStartRegistration(
                      prog.title,
                      prog.category === 'Assistance & Conseil'
                        ? 'Assistance & Conseil (TFP / Événement)'
                        : 'Séminaire / Inter-entreprise'
                    )
                  }
                />
              ))}
            </div>
          )}

          {activeCategory === 'Séminaires & Colloques' && (
            <div className="mt-10 rounded-3xl bg-[#F7FAF7] border border-emerald-950/10 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-lg font-extrabold text-[#073317]">
                  Besoin d&apos;un événement dédié à votre entreprise ?
                </h2>
                <p className="text-sm text-gray-600">
                  Nous gérons la conception, les intervenants et la logistique hôtelière complète à Tunis, Hammamet ou Sousse.
                </p>
              </div>
              <Link
                to="/services/organisation-seminaire-cle-en-main"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#073317] hover:bg-[#65B32E] text-white text-sm font-bold transition-colors shrink-0"
              >
                <span>organiser votre propre séminaire</span>
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
