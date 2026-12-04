import React, { useEffect } from 'react';
import { DeleteConfirmation } from '../types';

interface ConfirmModalProps {
  confirmation: DeleteConfirmation | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({ confirmation, onCancel, onConfirm }) => {
  useEffect(() => {
    if (!confirmation) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmation, onCancel]);

  if (!confirmation) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-red-100 space-y-4">
        <h3 id="confirm-modal-title" className="text-lg font-extrabold text-gray-900">
          Confirmer la suppression
        </h3>
        <p className="text-sm text-gray-600">
          Voulez-vous vraiment supprimer <strong>{confirmation.label}</strong> ? Cette action est irréversible.
        </p>
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-sm font-bold text-gray-700 cursor-pointer"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-sm font-bold text-white cursor-pointer"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
};
