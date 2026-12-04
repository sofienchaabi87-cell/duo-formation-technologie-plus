import React, { useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { SITE_CONTACT } from '../data/catalogue';

interface LegalModalProps {
  open: boolean;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-emerald-100">
        <div className="sticky top-0 bg-[#0B4619] text-white p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#8ED448]" />
            <h3 id="legal-modal-title" className="text-lg font-extrabold">
              Mentions Légales &amp; Confidentialité
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer les mentions légales"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm text-gray-700 leading-relaxed">
          <div>
            <h4 className="font-bold text-[#0B4619] mb-1">Éditeur du site</h4>
            <p>
              <strong>DUO FORMATION - TECHNOLOGIE PLUS</strong> — Organisme tunisien spécialisé dans l'organisation de
              séminaires, formations professionnelles de courte durée et ingénierie de formation (TFP).
            </p>
            <p className="mt-1 text-xs text-gray-600">
              Email : {SITE_CONTACT.email} • Tél : {SITE_CONTACT.phones.map((p) => p.display).join(' / ')}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-[#0B4619] mb-1">Protection des données personnelles</h4>
            <p>
              Les informations recueillies via les formulaires d'inscription, de demande de devis et de contact sont
              utilisées exclusivement par l'équipe DUO Formation pour traiter votre dossier, établir votre devis ou
              organiser votre participation.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-[#0B4619] mb-1">Vos droits</h4>
            <p>
              Conformément à la réglementation en vigueur sur la protection des données personnelles, vous pouvez demander
              la consultation, la rectification ou la suppression de vos informations en écrivant à{' '}
              <a href={`mailto:${SITE_CONTACT.email}`} className="text-[#0B4619] font-semibold underline">
                {SITE_CONTACT.email}
              </a>
              .
            </p>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-[#0B4619] text-white font-bold text-sm hover:bg-[#65B32E] transition-colors cursor-pointer"
            >
              Compris
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
