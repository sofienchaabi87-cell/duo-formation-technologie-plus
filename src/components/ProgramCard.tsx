import React from 'react';
import { Briefcase, Calendar, ChevronRight, Clock } from 'lucide-react';
import { getProgrammeRoute } from '../data/routesMeta';
import { Link } from '../router/Router';
import { ProgramItem } from '../types';

interface ProgramCardProps {
  program: ProgramItem;
  onOpenDetails: (program: ProgramItem) => void;
  onQuickRegister?: (program: ProgramItem) => void;
}

export const ProgramCard: React.FC<ProgramCardProps> = ({
  program,
  onOpenDetails,
  onQuickRegister,
}) => {
  const detailUrl = getProgrammeRoute(program.id);

  return (
    <article className="bg-white rounded-3xl p-6 border border-emerald-950/10 shadow-[0_2px_14px_rgba(7,51,23,0.04)] premium-card-hover flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-extrabold ${
              program.category === 'Séminaires & Colloques'
                ? 'bg-[#073317] text-white'
                : program.category === 'Formations Courte Durée'
                  ? 'bg-[#65B32E] text-white'
                  : 'bg-emerald-100 text-[#073317]'
            }`}
          >
            {program.category}
          </span>
          <span className="text-[11px] font-bold text-[#65B32E] bg-[#F7FAF7] border border-emerald-950/10 px-2.5 py-1 rounded-full">
            {program.badge}
          </span>
        </div>

        <h3 className="text-lg font-extrabold text-[#073317] leading-snug mb-2.5">
          <Link to={detailUrl} className="hover:text-[#65B32E] transition-colors">
            {program.title}
          </Link>
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-5">{program.description}</p>

        <div className="space-y-2 text-xs text-gray-600 bg-[#F7FAF7] p-4 rounded-2xl mb-6 border border-emerald-950/5">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#65B32E] shrink-0" />
            <span>
              <strong>Durée :</strong> {program.duration}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-[#65B32E] shrink-0" />
            <span>
              <strong>Format :</strong> {program.format}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#65B32E] shrink-0" />
            <span>
              <strong>Session :</strong> {program.nextDate}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Link
          to={detailUrl}
          className="flex-1 py-3 px-4 rounded-xl bg-emerald-50 hover:bg-[#073317] text-[#073317] hover:text-white font-bold text-sm transition-all flex items-center justify-center gap-2"
        >
          <span>Voir la fiche</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
        <button
          type="button"
          onClick={() => onOpenDetails(program)}
          className="py-3 px-3.5 rounded-xl bg-[#F7FAF7] hover:bg-emerald-50 border border-emerald-950/10 text-[#073317] font-bold text-xs transition-all cursor-pointer shrink-0"
          title="Aperçu rapide"
        >
          Aperçu
        </button>
        {onQuickRegister && (
          <button
            type="button"
            onClick={() => onQuickRegister(program)}
            className="py-3 px-4 rounded-xl bg-[#073317] hover:bg-[#65B32E] text-white font-bold text-sm transition-all cursor-pointer shrink-0"
          >
            Devis
          </button>
        )}
      </div>
    </article>
  );
};
