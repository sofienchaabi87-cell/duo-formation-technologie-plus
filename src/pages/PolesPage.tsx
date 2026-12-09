import React from 'react';
import { ArrowRight, Building2, CheckCircle2, FileText, Handshake, Users } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { POLES_DATA } from '../data/poles';
import { APP_ROUTES } from '../data/routesMeta';
import { Link } from '../router/Router';

export const PolesPage: React.FC = () => {
  return (
    <div className="page-enter">
      <PageHeader
        badge="Notre Cœur de Métier"
        title="Trois pôles pour développer les compétences de vos équipes"
        description="Nous accompagnons les entreprises, institutions et professionnels tunisiens à travers trois expertises complémentaires, de la conception à l'évaluation."
        breadcrumbs={[{ label: 'Pôles & Conseil' }]}
        actions={
          <Link
            to={APP_ROUTES.inscription}
            className="inline-flex items-center gap-2 bg-[#073317] hover:bg-[#65B32E] text-white font-bold px-5 py-3 rounded-xl text-sm shadow-sm transition-colors"
          >
            <FileText className="w-4 h-4 text-[#8ED448]" />
            <span>Parler à un conseiller formation</span>
          </Link>
        }
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {POLES_DATA.map((pole) => {
              const Illustration = pole.illustration;
              return (
                <article
                  key={pole.num}
                  className="bg-[#F7FAF7] rounded-3xl p-7 border border-emerald-950/10 premium-card-hover flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs font-bold text-[#65B32E] bg-white px-3 py-1 rounded-full border border-emerald-950/10">
                        PÔLE {pole.num}
                      </span>
                    </div>
                    <div className="mb-6">
                      <Illustration />
                    </div>
                    <h2 className="text-xl font-extrabold text-[#073317] mb-3">{pole.title}</h2>
                    <p className="text-sm text-gray-600 leading-relaxed mb-5">{pole.desc}</p>
                    <ul className="space-y-2.5 mb-6">
                      {pole.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs sm:text-sm font-medium text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-[#65B32E] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={pole.catalogueRoute}
                    className="inline-flex items-center justify-between w-full px-4 py-3 rounded-xl bg-white border border-emerald-950/10 text-sm font-bold text-[#073317] hover:bg-[#073317] hover:text-white transition-all"
                  >
                    <span>Voir les programmes associés</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Formats d'intervention */}
      <section className="py-16 bg-[#F7FAF7] border-t border-emerald-950/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#65B32E]">
              Modalités d'Intervention
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#073317] mt-2">
              Des formats flexibles adaptés à vos équipes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Users,
                title: 'Inter-Entreprise & Séminaires',
                desc: 'Sessions planifiées à Tunis, Hammamet et Sousse réunissant des professionnels de plusieurs entreprises pour favoriser le partage d’expériences.',
                route: APP_ROUTES.agenda,
                cta: "Consulter l'agenda",
              },
              {
                icon: Building2,
                title: 'Intra-Entreprise Sur-Mesure',
                desc: 'Intervention exclusive dans vos locaux ou en hôtel, avec programmes adaptés à vos équipements, contraintes et objectifs stratégiques.',
                route: APP_ROUTES.inscription,
                cta: 'Demander un devis Intra',
              },
              {
                icon: Handshake,
                title: 'Ingénierie & Financement TFP',
                desc: 'Audit des compétences, élaboration du plan de formation annuel et montage administratif complet de vos dossiers TFP.',
                route: APP_ROUTES.methode,
                cta: 'Découvrir la méthode TFP',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-emerald-950/10 flex flex-col justify-between gap-5 shadow-xs"
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-[#073317] flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-[#65B32E]" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#073317]">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
                <Link
                  to={item.route}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#073317] hover:text-[#65B32E] transition-colors"
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
