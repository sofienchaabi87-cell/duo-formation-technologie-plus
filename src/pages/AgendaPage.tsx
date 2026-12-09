import React, { useMemo } from 'react';
import { ArrowRight, Building2, Calendar, Clock, MapPin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { APP_ROUTES, getProgrammeRoute } from '../data/routesMeta';
import { Link } from '../router/Router';
import { ProfilType, ProgramItem } from '../types';

interface AgendaPageProps {
  programs: ProgramItem[];
  onSelectProgramModal: (program: ProgramItem) => void;
  onStartRegistration: (programTitle: string, defaultFormat: string, profil?: ProfilType) => void;
}

export const AgendaPage: React.FC<AgendaPageProps> = ({
  programs,
  onSelectProgramModal,
  onStartRegistration,
}) => {
  const upcomingSeminars = useMemo(
    () => programs.filter((item) => item.category === 'Séminaires & Colloques'),
    [programs]
  );

  return (
    <div className="page-enter">
      <PageHeader
        badge="Calendrier Événementiel"
        title="Prochaines sessions de formation et séminaires"
        description="Retrouvez nos prochaines sessions planifiées à Tunis, Hammamet et Sousse. Réservez votre place ou demandez un devis groupe pour vos équipes."
        breadcrumbs={[{ label: 'Agenda' }]}
        actions={
          <Link
            to={APP_ROUTES.inscription}
            className="inline-flex items-center gap-2 bg-[#073317] hover:bg-[#65B32E] text-white font-bold px-5 py-3 rounded-xl text-sm shadow-sm transition-colors"
          >
            <span>Organiser un séminaire privé</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        }
      />

      <section className="py-16 lg:py-20 bg-[#F7FAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {upcomingSeminars.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-emerald-950/10 space-y-4">
              <p className="text-gray-600 font-medium">
                Aucun séminaire n'est actuellement programmé dans l'agenda public.
              </p>
              <Link
                to={APP_ROUTES.catalogue}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#073317] text-white text-sm font-bold hover:bg-[#65B32E] transition-colors"
              >
                <span>Consulter le catalogue complet</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {upcomingSeminars.map((sem) => (
                <article
                  key={sem.id}
                  className="p-6 rounded-3xl bg-white border border-emerald-950/10 flex flex-col justify-between gap-5 premium-card-hover shadow-[0_2px_14px_rgba(7,51,23,0.04)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#073317] bg-[#F7FAF7] px-3 py-1.5 rounded-full border border-emerald-950/10">
                        <Calendar className="w-3.5 h-3.5 text-[#65B32E]" />
                        <span>{sem.nextDate}</span>
                      </div>
                      <span className="text-[11px] font-bold text-[#65B32E] bg-emerald-50 px-2.5 py-1 rounded-full">
                        {sem.badge}
                      </span>
                    </div>
                    <h2 className="text-lg font-extrabold text-[#073317] leading-snug mb-2.5">
                      <Link to={getProgrammeRoute(sem)} className="hover:text-[#65B32E] transition-colors">
                        {sem.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">{sem.description}</p>
                    <div className="space-y-1.5 text-xs text-gray-600 bg-[#F7FAF7] p-3.5 rounded-2xl border border-emerald-950/5">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#65B32E] shrink-0" />
                        <span>{sem.format}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#65B32E] shrink-0" />
                        <span>Durée : {sem.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onStartRegistration(sem.title, 'Séminaire / Inter-entreprise')}
                      className="flex-1 py-3 px-4 rounded-xl bg-[#073317] hover:bg-[#65B32E] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                    >
                      S'inscrire / Devis
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProgramModal(sem)}
                      className="py-3 px-4 rounded-xl bg-[#F7FAF7] hover:bg-emerald-50 border border-emerald-950/10 text-[#073317] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                    >
                      Détails
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Encart événement privé */}
          <div className="rounded-3xl bg-[#073317] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8ED448]">
                <Building2 className="w-4 h-4" />
                <span>Séminaires Intra-Entreprise &amp; Clé en Main</span>
              </div>
              <h2 className="text-2xl font-extrabold">
                Vous souhaitez organiser un séminaire privé aux dates de votre choix ?
              </h2>
              <p className="text-sm text-emerald-100/85 leading-relaxed">
                Notre équipe prend en charge la conception sur-mesure, la logistique hôtelière, les experts et le
                montage de votre dossier TFP.
              </p>
            </div>
            <Link
              to={APP_ROUTES.inscription}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white hover:bg-[#8ED448] text-[#073317] font-extrabold text-sm transition-colors shrink-0"
            >
              <span>Demander une proposition</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
