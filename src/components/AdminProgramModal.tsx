import React, { useEffect, useState } from 'react';
import { Save, X } from 'lucide-react';
import { ProgramCategory, ProgramItem } from '../types';

interface AdminProgramModalProps {
  open: boolean;
  initialProgram: ProgramItem | null;
  onClose: () => void;
  onSave: (program: ProgramItem, isEdit: boolean) => Promise<void>;
}

const EMPTY_PROGRAM: Omit<ProgramItem, 'id'> = {
  title: '',
  category: 'Séminaires & Colloques',
  duration: '2 Jours',
  format: 'Séminaire (Hôtel / Centre de conférences)',
  nextDate: '',
  badge: 'Nouveau',
  publicCible: '',
  description: '',
  objectifs: [''],
  programme: [''],
};

export const AdminProgramModal: React.FC<AdminProgramModalProps> = ({
  open,
  initialProgram,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProgramCategory>('Séminaires & Colloques');
  const [duration, setDuration] = useState('2 Jours');
  const [format, setFormat] = useState('');
  const [nextDate, setNextDate] = useState('');
  const [badge, setBadge] = useState('');
  const [publicCible, setPublicCible] = useState('');
  const [description, setDescription] = useState('');
  const [objectifsText, setObjectifsText] = useState('');
  const [programmeText, setProgrammeText] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    const src = initialProgram ?? EMPTY_PROGRAM;
    setTitle(src.title);
    setCategory(src.category);
    setDuration(src.duration);
    setFormat(src.format);
    setNextDate(src.nextDate);
    setBadge(src.badge);
    setPublicCible(src.publicCible);
    setDescription(src.description);
    setObjectifsText(src.objectifs.filter(Boolean).join('\n'));
    setProgrammeText(src.programme.filter(Boolean).join('\n'));
  }, [open, initialProgram]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const objectifs = objectifsText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      const programme = programmeText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);

      const id =
        initialProgram?.id ??
        `prog-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;

      await onSave(
        {
          id,
          title: title.trim(),
          category,
          duration: duration.trim(),
          format: format.trim(),
          nextDate: nextDate.trim() || 'À définir',
          badge: badge.trim() || 'Programme',
          publicCible: publicCible.trim() || 'Professionnels et entreprises',
          description: description.trim(),
          objectifs: objectifs.length > 0 ? objectifs : ['Maîtriser les compétences clés du thème'],
          programme: programme.length > 0 ? programme : ['Modules théoriques et ateliers pratiques'],
          order: initialProgram?.order,
        },
        Boolean(initialProgram)
      );
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-program-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-emerald-100">
        <div className="sticky top-0 bg-[#073317] text-white p-5 flex items-center justify-between gap-4 z-10">
          <h3 id="admin-program-modal-title" className="text-lg sm:text-xl font-extrabold">
            {initialProgram ? 'Modifier le programme / la date' : 'Ajouter un séminaire ou une formation'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-sm">
          <div>
            <label htmlFor="prog-title" className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Titre du séminaire / formation *
            </label>
            <input
              id="prog-title"
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Maîtrise Énergétique & Audit Industriel"
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7FAF7] border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="prog-cat" className="block text-xs font-bold uppercase text-gray-600 mb-1">
                Catégorie *
              </label>
              <select
                id="prog-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as ProgramCategory)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7FAF7] border border-emerald-200 font-semibold text-[#073317] focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
              >
                <option value="Séminaires & Colloques">Séminaires &amp; Colloques</option>
                <option value="Formations Courte Durée">Formations Courte Durée</option>
                <option value="Assistance & Conseil">Assistance &amp; Conseil</option>
              </select>
            </div>
            <div>
              <label htmlFor="prog-date" className="block text-xs font-bold uppercase text-gray-600 mb-1">
                Date &amp; Lieu de session *
              </label>
              <input
                id="prog-date"
                required
                type="text"
                value={nextDate}
                onChange={(e) => setNextDate(e.target.value)}
                placeholder="Ex: 15 - 16 Mars 2027 • Tunis"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7FAF7] border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="prog-dur" className="block text-xs font-bold uppercase text-gray-600 mb-1">
                Durée *
              </label>
              <input
                id="prog-dur"
                required
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="Ex: 2 Jours"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7FAF7] border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
              />
            </div>
            <div>
              <label htmlFor="prog-fmt" className="block text-xs font-bold uppercase text-gray-600 mb-1">
                Format *
              </label>
              <input
                id="prog-fmt"
                required
                type="text"
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                placeholder="Ex: Inter ou Intra-entreprise"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7FAF7] border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
              />
            </div>
            <div>
              <label htmlFor="prog-badge" className="block text-xs font-bold uppercase text-gray-600 mb-1">
                Badge
              </label>
              <input
                id="prog-badge"
                type="text"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                placeholder="Ex: Séminaire Phare"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7FAF7] border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="prog-public" className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Public cible
            </label>
            <input
              id="prog-public"
              type="text"
              value={publicCible}
              onChange={(e) => setPublicCible(e.target.value)}
              placeholder="Ex: Ingénieurs, managers, responsables maintenance..."
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7FAF7] border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
            />
          </div>

          <div>
            <label htmlFor="prog-desc" className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Description *
            </label>
            <textarea
              id="prog-desc"
              required
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Présentation synthétique du programme..."
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7FAF7] border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="prog-obj" className="block text-xs font-bold uppercase text-gray-600 mb-1">
                Objectifs (1 par ligne)
              </label>
              <textarea
                id="prog-obj"
                rows={4}
                value={objectifsText}
                onChange={(e) => setObjectifsText(e.target.value)}
                placeholder={'Objectif 1\nObjectif 2\nObjectif 3'}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
              />
            </div>
            <div>
              <label htmlFor="prog-mod" className="block text-xs font-bold uppercase text-gray-600 mb-1">
                Modules du programme (1 par ligne)
              </label>
              <textarea
                id="prog-mod"
                rows={4}
                value={programmeText}
                onChange={(e) => setProgrammeText(e.target.value)}
                placeholder={'Module 1\nModule 2\nModule 3'}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7FAF7] border border-emerald-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#65B32E]"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-gray-100 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold cursor-pointer"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#073317] hover:bg-[#65B32E] text-white font-bold cursor-pointer disabled:opacity-60"
            >
              <Save className="w-4 h-4 text-[#8ED448]" />
              <span>{saving ? 'Enregistrement...' : 'Enregistrer'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
