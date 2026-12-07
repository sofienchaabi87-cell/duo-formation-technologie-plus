import React from 'react';
import { ArrowRight, Compass, Home } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { APP_ROUTES } from '../data/routesMeta';
import { Link } from '../router/Router';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="page-enter">
      <PageHeader
        badge="Erreur 404"
        title="Page introuvable"
        description="La page que vous recherchez n'existe pas ou son adresse a changé."
        breadcrumbs={[{ label: 'Page introuvable' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-emerald-50 text-[#073317] font-mono text-3xl font-extrabold border border-emerald-950/10">
            404
          </div>
          <p className="text-gray-600 text-sm sm:text-base">
            Utilisez les liens ci-dessous pour revenir à la page d'accueil ou explorer nos séminaires et formations.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to={APP_ROUTES.home}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#073317] hover:bg-[#65B32E] text-white text-sm font-bold transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Retour à l'accueil</span>
            </Link>
            <Link
              to={APP_ROUTES.catalogue}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F7FAF7] hover:bg-emerald-50 border border-emerald-950/10 text-[#073317] text-sm font-bold transition-colors"
            >
              <Compass className="w-4 h-4 text-[#65B32E]" />
              <span>Explorer le catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
