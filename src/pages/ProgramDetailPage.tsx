import React, { useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Target,
  Users,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ProgramCard } from '../components/ProgramCard';
import { APP_ROUTES, CATEGORY_TO_CATALOGUE_ROUTE } from '../data/routesMeta';
import { Link } from '../router/Router';
import { ProfilType, ProgramItem } from '../types';

interface ProgramDetailPageProps {
  program: ProgramItem;
  allPrograms: ProgramItem[];
  onSelectProgramModal: (program: ProgramItem) => void;
  onStartRegistration: (programTitle: string, defaultFormat: string, profil?: ProfilType) => void;
}

export const ProgramDetailPage: React.FC<ProgramDetailPageProps> = ({
  program,
  allPrograms,
  onSelectProgramModal,
  onStartRegistration,
}) => {
  const categoryRoute = CATEGORY_TO_CATALOGUE_ROUTE[program.category] ?? APP_ROUTES.catalogue;
  const defaultFormat =
    program.category === 'Assistance & Conseil'
      ? 'Assistance & Conseil (TFP / Événement)'
      : 'Séminaire / Inter-entreprise';

  const relatedPrograms = useMemo(
    () =>
      allPrograms
        .filter((p) => p.id !== program.id && p.category === program.category)
        .slice(0, 3),
    [allPrograms, program.id, program.category]
  );

  return (
    <div className="page-enter">
      <PageHeader
        badge={`${program.category} • ${program.badge}`}
        title={program.h1 || program.title}
        description={program.description}
        breadcrumbs={[
          { label: 'Catalogue', to: APP_ROUTES.catalogue },
          { label: program.category, to: categoryRoute },
          { label: program.title },
        ]}
        actions={
          <button
            type="button"
            onClick={() => onStartRegistration(program.title, defaultFormat)}
            className="inline-flex items-center gap-2 bg-[#073317] hover:bg-[#65B32E] text-white font-bold px-6 py-3.5 rounded-xl text-sm shadow-sm transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4 text-[#8ED448]" />
            <span>S'inscrire / Demander un devis</span>
          </button>
        }
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Contenu principal */}
            <div className="lg:col-span-8 space-y-8">
              <div className="bg-[#F7FAF7] rounded-3xl p-6 sm:p-8 border border-emerald-950/10 space-y-4">
                <h2 className="text-xl font-extrabold text-[#073317] flex items-center gap-2.5">
                  <Target className="w-5 h-5 text-[#65B32E]" />
                  <span>Objectifs Pédagogiques</span>
                </h2>
                <ul className="space-y-3 text-sm sm:text-base text-gray-700">
                  {program.objectifs.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#65B32E] shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-950/10 shadow-xs space-y-4">
                <h2 className="text-xl font-extrabold text-[#073317] flex items-center gap-2.5">
                  <BookOpen className="w-5 h-5 text-[#65B32E]" />
                  <span>Programme Détaillé</span>
                </h2>
                <ol className="space-y-3 text-sm sm:text-base text-gray-700">
                  {program.programme.map((mod, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 bg-[#F7FAF7] p-4 rounded-2xl border border-emerald-950/5"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#073317] text-[#8ED448] text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="font-medium">{mod}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Encadré latéral informations pratiques */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="rounded-3xl bg-[#073317] text-white p-6 sm:p-7 shadow-xl border border-[#65B32E]/30 space-y-5">
                <h2 className="text-lg font-extrabold text-white">Informations Pratiques</h2>

                <div className="space-y-3 text-sm text-emerald-100">
                  <div className="flex items-start gap-3 bg-white/5 p-3.5 rounded-2xl border border-white/10">
                    <Clock className="w-4 h-4 text-[#8ED448] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-emerald-200/75 font-bold">
                        Durée
                      </div>
                      <div className="font-semibold text-white">{program.duration}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white/5 p-3.5 rounded-2xl border border-white/10">
                    <Briefcase className="w-4 h-4 text-[#8ED448] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-emerald-200/75 font-bold">
                        Format
                      </div>
                      <div className="font-semibold text-white">{program.format}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white/5 p-3.5 rounded-2xl border border-white/10">
                    <Calendar className="w-4 h-4 text-[#8ED448] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-emerald-200/75 font-bold">
                        Prochaine Session
                      </div>
                      <div className="font-semibold text-white">{program.nextDate}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white/5 p-3.5 rounded-2xl border border-white/10">
                    <Users className="w-4 h-4 text-[#8ED448] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-emerald-200/75 font-bold">
                        Public Cible
                      </div>
                      <div className="text-xs sm:text-sm text-emerald-50 mt-0.5 leading-relaxed">
                        {program.publicCible}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white/5 p-3.5 rounded-2xl border border-white/10">
                    <Award className="w-4 h-4 text-[#8ED448] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-emerald-200/75 font-bold">
                        Financement &amp; Certification
                      </div>
                      <div className="text-xs text-emerald-50 mt-0.5">
                        Éligible TFP (Tunisie) • Attestation &amp; supports inclus
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onStartRegistration(program.title, defaultFormat)}
                  className="w-full py-3.5 rounded-xl bg-[#8ED448] hover:bg-white text-[#073317] font-extrabold text-sm transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md"
                >
                  <span>Réserver / Demander un Devis</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <Link
                to={categoryRoute}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#073317] hover:text-[#65B32E] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Retour à {program.category}</span>
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {relatedPrograms.length > 0 && (
        <section className="py-14 bg-[#F7FAF7] border-t border-emerald-950/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold text-[#073317] mb-8">
              Programmes similaires dans « {program.category} »
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {relatedPrograms.map((item) => (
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
          </div>
        </section>
      )}
    </div>
  );
};
