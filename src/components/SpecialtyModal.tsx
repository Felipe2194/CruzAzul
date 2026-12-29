import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { type Especialidad } from '../data/sanatorio';

interface SpecialtyModalProps {
  especialidad: Especialidad | null;
  onClose: () => void;
  onOpenTurnos: () => void;
}

export const SpecialtyModal: React.FC<SpecialtyModalProps> = ({
  especialidad,
  onClose,
  onOpenTurnos,
}) => {
  useEffect(() => {
    if (!especialidad) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [especialidad, onClose]);

  if (!especialidad) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="specialty-modal-title"
    >
      <div className="fixed inset-0 bg-cruz-950/70" onClick={onClose} />

      <div className="relative z-10 w-full overflow-hidden rounded-t-lg border-t-4 border-cruz-900 bg-[#f8fafd] shadow-2xl sm:max-w-md sm:rounded-lg sm:border sm:border-t-4 sm:border-cruz-200 sm:border-t-cruz-900">
        <div className="flex items-start justify-between gap-4 border-b border-cruz-200 px-6 py-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-cruz-700">
              {especialidad.categoria}
            </p>
            <h3
              id="specialty-modal-title"
              className="mt-1 font-display text-2xl font-bold leading-snug text-cruz-950"
            >
              {especialidad.nombre}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-cruz-200 bg-white text-slate-800 hover:bg-cruz-50 cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-5">
          <p className="text-base leading-relaxed text-slate-800">
            {especialidad.descripcion}
          </p>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenTurnos();
              }}
              className="btn-base btn-md btn-primary flex-1"
            >
              Sacar turno
            </button>
            <button
              type="button"
              onClick={onClose}
              className="btn-base btn-md btn-secondary"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
