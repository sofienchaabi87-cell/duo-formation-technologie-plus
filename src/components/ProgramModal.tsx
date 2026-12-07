import React, { useEffect } from 'react';
import { BookOpen, CheckCircle2, ExternalLink, FileText, Target, X } from 'lucide-react';
import { getProgrammeRoute } from '../data/routesMeta';
import { Link } from '../router/Router';
import { ProgramItem } from '../types';

interface ProgramModalProps {
  program: ProgramItem | null;
  onClose: () => void;
  onRegister: (programTitle: string, defaultFormat: string) => void;
}

export const ProgramModal: React.FC<ProgramModalProps> = ({ program, onClose, onRegister }) => {
  useEffect(() => {
    if (!program) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-emerald-100">
        <div className="sticky top-0 bg-[#0B4619] text-white p-6 flex items-start justify-between gap-4 z-10">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#65B32E] text-white text-xs font-bold mb-2">
              {program.category} • {program.duration}
            </span>
            <h3 id="program-modal-title" className="text-xl sm:text-2xl font-extrabold leading-snug">
              {program.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer les détails du programme"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{program.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#F4F9F4] p-4 rounded-2xl">
            <div>
              <strong>Format :</strong> {program.format}
            </div>
            <div>
              <strong>Durée :</strong> {program.duration}
            </div>
            <div className="sm:col-span-2">
              <strong>Public cible :</strong> {program.publicCible}
            </div>
          </div>

          <div>
            <h4 className="font-extrabold text-[#0B4619] mb-3 flex items-center gap-2">
              <Target className="w-4 h-4 text-[#65B32E]" />
              <span>Objectifs Pédagogiques</span>
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              {program.objectifs.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#65B32E] shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-[#0B4619] mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#65B32E]" />
              <span>Programme Clé</span>
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              {program.programme.map((mod, idx) => (
                <li key={idx} className="flex items-start gap-2.5 bg-emerald-50/50 p-2.5 rounded-xl">
                  <span className="w-5 h-5 rounded-full bg-[#0B4619] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{mod}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
            <Link
              to={getProgrammeRoute(program.id)}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B4619] hover:text-[#65B32E] transition-colors"
            >
              <span>Ouvrir la page dédiée</span>
              <ExternalLink className="w-4 h-4" />
            </Link>
            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm cursor-pointer"
              >
                Fermer
              </button>
              <button
                type="button"
                onClick={() =>
                  onRegister(
                    program.title,
                    program.category === 'Assistance & Conseil'
                      ? 'Assistance & Conseil (TFP / Événement)'
                      : 'Séminaire / Inter-entreprise'
                  )
                }
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0B4619] to-[#65B32E] text-white font-bold text-sm shadow-md hover:shadow-lg cursor-pointer flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                <span>S'inscrire / Demander un devis</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
