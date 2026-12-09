import React from 'react';
import { ArrowRight, CheckCircle2, FileCheck2, HelpCircle } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { QuickAdvisor } from '../components/QuickAdvisor';
import { METHODOLOGY_STEPS } from '../data/catalogue';
import { APP_ROUTES } from '../data/routesMeta';
import { Link } from '../router/Router';
import { ProfilType, ProgramItem } from '../types';

interface MethodePageProps {
  programs: ProgramItem[];
  onSelectProgramModal: (program: ProgramItem) => void;
  onStartRegistration: (programTitle: string, defaultFormat: string, profil?: ProfilType) => void;
}

export const MethodePage: React.FC<MethodePageProps> = ({
  programs,
  onSelectProgramModal,
  onStartRegistration,
}) => {
  return (
    <div className="page-enter">
      <PageHeader
        badge="Ingénierie & Accompagnement"
        title="Financer vos formations avec la TFP en 4 étapes"
        description="Un parcours structuré en 4 étapes, de l'audit initial au montage des dossiers TFP jusqu'à la certification et l'évaluation des acquis."
        breadcrumbs={[{ label: 'Méthode & TFP' }]}
        actions={
          <Link
            to={APP_ROUTES.faq}
            className="inline-flex items-center gap-2 bg-white hover:bg-emerald-50 text-[#073317] font-bold px-5 py-3 rounded-xl text-sm border border-emerald-950/15 transition-colors"
          >
            <HelpCircle className="w-4 h-4 text-[#65B32E]" />
            <span>FAQ Financement TFP</span>
          </Link>
        }
      />

      <section className="py-16 lg:py-20 bg-[#F7FAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {METHODOLOGY_STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-white rounded-2xl p-6 border border-emerald-950/10 shadow-[0_2px_12px_rgba(7,51,23,0.03)] premium-card-hover"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-xl bg-[#073317] text-[#8ED448] font-mono font-bold text-sm flex items-center justify-center">
                    {step.num}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#65B32E]">
                    {step.subtitle}
                  </span>
                </div>
                <h2 className="text-lg font-extrabold text-[#073317] mb-2">{step.title}</h2>
                <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          {/* Focus TFP */}
          <div className="mt-12 bg-white rounded-3xl p-7 sm:p-10 border border-emerald-950/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#65B32E]">
                <FileCheck2 className="w-4 h-4" />
                <span>Accompagnement TFP Tunisie</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#073317]">
                Optimisez votre budget grâce à la Taxe à la Formation Professionnelle (TFP)
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                DUO Formation &amp; Technologie Plus accompagne les directions RH et générales dans la structuration de
                leur plan annuel et la constitution administrative des dossiers TFP, pour des actions de formation
                conformes et rentabilisées.
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
                <Link
                  to={APP_ROUTES.inscription}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#073317] hover:bg-[#65B32E] text-white text-sm font-bold transition-colors"
                >
                  <span>Demander un accompagnement TFP</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={APP_ROUTES.catalogueAssistance}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F7FAF7] hover:bg-emerald-50 border border-emerald-950/10 text-[#073317] text-sm font-bold transition-colors"
                >
                  <span>Voir les offres Conseil</span>
                </Link>
                <Link
                  to="/services/ingenierie-formation-dossier-tfp"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-950/10 text-[#073317] text-sm font-bold transition-colors"
                >
                  <span>montage de dossier TFP</span>
                  <ArrowRight className="w-4 h-4 text-[#65B32E]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F7FAF7] rounded-2xl p-6 border border-emerald-950/10 space-y-3">
              <h3 className="font-extrabold text-sm uppercase tracking-wider text-[#073317]">
                Ce que nous prenons en charge :
              </h3>
              <ul className="space-y-2.5 text-sm text-gray-700">
                {[
                  'Diagnostic des besoins en compétences par service',
                  'Rédaction des cahiers des charges et fiches pédagogiques',
                  'Montage administratif et suivi des dossiers TFP',
                  'Évaluation à chaud / à froid et remise des attestations',
                ].map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#65B32E] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <QuickAdvisor
            programs={programs}
            onSelectProgram={onSelectProgramModal}
            onApplyRecommendation={(title, fmt, prof) => onStartRegistration(title, fmt, prof)}
          />
        </div>
      </section>
    </div>
  );
};
