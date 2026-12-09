import React from 'react';
import { ArrowRight, FileText, Mail } from 'lucide-react';
import { FaqSection } from '../components/FaqSection';
import { PageHeader } from '../components/PageHeader';
import { APP_ROUTES } from '../data/routesMeta';
import { Link } from '../router/Router';

export const FaqPage: React.FC = () => {
  return (
    <div className="page-enter">
      <PageHeader
        badge="Questions Fréquentes"
        title="Questions fréquentes : formation, inscription et TFP"
        description="Réponses pratiques concernant le financement TFP en Tunisie, les formats Inter et Intra-entreprise, l'organisation logistique et les attestations."
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <FaqSection />

      <section className="py-14 bg-white border-t border-emerald-950/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#073317] text-white p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-xl sm:text-2xl font-extrabold">Vous avez une question spécifique ?</h2>
              <p className="text-sm text-emerald-100/85">
                Notre équipe pédagogique et commerciale vous répond sous 24h ouvrées pour étudier votre besoin ou
                votre dossier TFP.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to={APP_ROUTES.contact}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold transition-colors"
              >
                <Mail className="w-4 h-4 text-[#8ED448]" />
                <span>Nous contacter</span>
              </Link>
              <Link
                to={APP_ROUTES.inscription}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#65B32E] hover:bg-[#8ED448] hover:text-[#073317] text-white text-sm font-bold transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Demander un devis</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
