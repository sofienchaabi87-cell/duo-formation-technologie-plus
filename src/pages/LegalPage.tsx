import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SITE_CONTACT } from '../data/catalogue';
import { APP_ROUTES } from '../data/routesMeta';
import { Link } from '../router/Router';

export const LegalPage: React.FC = () => {
  return (
    <div className="page-enter">
      <PageHeader
        badge="Informations Réglementaires"
        title="Mentions Légales & Confidentialité"
        description="Informations relatives à l'éditeur du site et à la protection des données personnelles collectées par DUO Formation - Technologie Plus."
        breadcrumbs={[{ label: 'Mentions légales' }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F7FAF7] rounded-3xl p-7 sm:p-10 border border-emerald-950/10 space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
            <div className="flex items-center gap-2.5 text-[#073317] font-extrabold text-lg">
              <ShieldCheck className="w-5 h-5 text-[#65B32E]" />
              <h2>Éditeur du site</h2>
            </div>
            <p>
              <strong>DUO FORMATION - TECHNOLOGIE PLUS</strong> — Organisme tunisien spécialisé dans l'organisation de
              séminaires, formations professionnelles de courte durée et ingénierie de formation (TFP).
            </p>
            <p className="text-xs sm:text-sm text-gray-600">
              Email :{' '}
              <a href={`mailto:${SITE_CONTACT.email}`} className="text-[#0B4619] font-semibold underline">
                {SITE_CONTACT.email}
              </a>{' '}
              • Tél : {SITE_CONTACT.phones.map((p) => p.display).join(' / ')}
            </p>

            <div className="pt-2 border-t border-emerald-950/10">
              <h2 className="font-extrabold text-[#073317] text-lg mb-2">Protection des données personnelles</h2>
              <p>
                Les informations recueillies via les formulaires d'inscription, de demande de devis et de contact sont
                utilisées exclusivement par l'équipe DUO Formation pour traiter votre dossier, établir votre devis ou
                organiser votre participation.
              </p>
            </div>

            <div className="pt-2 border-t border-emerald-950/10">
              <h2 className="font-extrabold text-[#073317] text-lg mb-2">Vos droits</h2>
              <p>
                Conformément à la réglementation en vigueur sur la protection des données personnelles, vous pouvez
                demander la consultation, la rectification ou la suppression de vos informations en écrivant à{' '}
                <a href={`mailto:${SITE_CONTACT.email}`} className="text-[#0B4619] font-semibold underline">
                  {SITE_CONTACT.email}
                </a>
                .
              </p>
            </div>

            <div className="pt-4">
              <Link
                to={APP_ROUTES.home}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#073317] hover:bg-[#65B32E] text-white text-sm font-bold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Retour à l'accueil</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
