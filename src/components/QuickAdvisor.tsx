import React, { useMemo, useState } from 'react';
import { ArrowRight, Building2, CheckCircle2, Compass, RotateCcw, Sparkles, User } from 'lucide-react';
import { ProfilType, ProgramItem } from '../types';

interface QuickAdvisorProps {
  programs: ProgramItem[];
  onSelectProgram: (program: ProgramItem) => void;
  onApplyRecommendation: (
    programTitle: string,
    defaultFormat: string,
    profil: ProfilType
  ) => void;
}

type NeedType = 'Séminaires & Colloques' | 'Formations Courte Durée' | 'Assistance & Conseil';
type DomainType = 'Technique & Énergie' | 'Management & Commerce' | 'Qualité & Organisation';

export const QuickAdvisor: React.FC<QuickAdvisorProps> = ({
  programs,
  onSelectProgram,
  onApplyRecommendation,
}) => {
  const [profil, setProfil] = useState<ProfilType>('Entreprise');
  const [need, setNeed] = useState<NeedType>('Formations Courte Durée');
  const [domain, setDomain] = useState<DomainType>('Technique & Énergie');

  const recommendedPrograms = useMemo(() => {
    const byCategory = programs.filter((item) => item.category === need);
    const matchesDomain = (item: ProgramItem): boolean => {
      const text = `${item.title} ${item.description}`.toLowerCase();
      if (domain === 'Technique & Énergie') {
        return text.includes('énergie') || text.includes('froid') || text.includes('inverter') || text.includes('maintenance');
      }
      if (domain === 'Management & Commerce') {
        return text.includes('leadership') || text.includes('vente') || text.includes('communication') || text.includes('projet');
      }
      return text.includes('iso') || text.includes('hse') || text.includes('tfp') || text.includes('clé en main') || text.includes('projet');
    };

    const prioritized = byCategory.filter(matchesDomain);
    return (prioritized.length > 0 ? prioritized : byCategory).slice(0, 2);
  }, [programs, need, domain]);

  const defaultFormat =
    need === 'Assistance & Conseil'
      ? 'Assistance & Conseil (TFP / Événement)'
      : profil === 'Entreprise' && need === 'Formations Courte Durée'
        ? 'Intra-entreprise (Dans vos locaux / Hôtel)'
        : 'Séminaire / Inter-entreprise';

  return (
    <div className="mt-14 rounded-3xl bg-[#073317] text-white p-6 sm:p-10 shadow-2xl border border-[#65B32E]/25 relative overflow-hidden">
      <div className="absolute inset-0 bg-editorial-grid-dark pointer-events-none" />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Colonne gauche : 3 sélecteurs rapides */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#8ED448]">
                <Compass className="w-4 h-4" />
                <span>Orientateur Express • 30 Secondes</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold mt-1">
                Trouvez le programme adapté à votre besoin
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setProfil('Entreprise');
                setNeed('Formations Courte Durée');
                setDomain('Technique & Énergie');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-200 hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Réinitialiser</span>
            </button>
          </div>

          {/* Question 1 */}
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-emerald-200/80">
              01. Votre profil
            </div>
            <div className="grid grid-cols-2 gap-3">
              {(['Entreprise', 'Particulier'] as ProfilType[]).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setProfil(opt)}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                    profil === opt
                      ? 'bg-[#65B32E] text-white border-[#8ED448] shadow-md'
                      : 'bg-white/5 text-emerald-100 border-white/15 hover:bg-white/10'
                  }`}
                >
                  {opt === 'Entreprise' ? <Building2 className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  <span>{opt === 'Entreprise' ? 'Entreprise / DRH' : 'Particulier / Cadre'}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Question 2 */}
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-emerald-200/80">
              02. Type d'accompagnement souhaité
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(
                [
                  { val: 'Séminaires & Colloques', label: 'Séminaire / Colloque' },
                  { val: 'Formations Courte Durée', label: 'Formation (2-5 j)' },
                  { val: 'Assistance & Conseil', label: 'Conseil & TFP' },
                ] as { val: NeedType; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setNeed(opt.val)}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                    need === opt.val
                      ? 'bg-white text-[#073317] border-white shadow-md'
                      : 'bg-white/5 text-emerald-100 border-white/15 hover:bg-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Question 3 */}
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-emerald-200/80">
              03. Domaine prioritaire
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(['Technique & Énergie', 'Management & Commerce', 'Qualité & Organisation'] as DomainType[]).map(
                (opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setDomain(opt)}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                      domain === opt
                        ? 'bg-[#8ED448] text-[#073317] border-[#8ED448] shadow-md'
                        : 'bg-white/5 text-emerald-100 border-white/15 hover:bg-white/10'
                    }`}
                  >
                    {opt}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {/* Colonne droite : Recommandation instantanée */}
        <div className="lg:col-span-5 bg-white text-[#18221B] rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-emerald-100">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0B4619]">
              <Sparkles className="w-4 h-4 text-[#65B32E]" />
              <span>Recommandation DUO</span>
            </span>
            <span className="text-[11px] font-mono font-bold text-[#65B32E] bg-emerald-50 px-2.5 py-0.5 rounded-full">
              {profil}
            </span>
          </div>

          <div className="space-y-3">
            {recommendedPrograms.map((prog) => (
              <div
                key={prog.id}
                className="p-4 rounded-xl bg-[#F7FAF7] border border-emerald-100 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="text-[#0B4619]">{prog.duration}</span>
                  <span className="text-[#65B32E]">{prog.nextDate}</span>
                </div>
                <h4 className="font-extrabold text-sm text-[#073317] leading-snug">{prog.title}</h4>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onApplyRecommendation(prog.title, defaultFormat, profil)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B4619] hover:bg-[#65B32E] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8ED448]" />
                    <span>Demander un devis</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectProgram(prog)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-white border border-emerald-200 text-[#0B4619] hover:bg-emerald-50 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>Programme</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
