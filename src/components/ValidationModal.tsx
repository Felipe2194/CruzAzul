import React, { useEffect } from 'react';
import { ClipboardList, X } from 'lucide-react';
import { getResumenValidacion, sanatorioData } from '../data/sanatorio';

interface ValidationModalProps {
  open: boolean;
  onClose: () => void;
}

export const ValidationModal: React.FC<ValidationModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  const resumen = getResumenValidacion();

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="validation-modal-title"
    >
      <div className="fixed inset-0 bg-cruz-950/70" onClick={onClose} />

      <div className="relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-lg border border-cruz-200 bg-[#edf3fa] shadow-2xl sm:max-w-2xl sm:rounded-lg">
        <div className="flex items-center justify-between gap-4 bg-cruz-950 px-5 py-4 text-white sm:px-6">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="h-5 w-5 text-cruz-200" aria-hidden="true" />
            <h3 id="validation-modal-title" className="font-display text-xl font-bold text-white sm:text-2xl">
              Datos a confirmar
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-white/25 text-white hover:bg-white/15 cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-cruz-200 bg-cruz-200 sm:grid-cols-4">
            <div className="bg-[#f8fafd] p-4">
              <dt className="text-xs font-semibold text-slate-600">Servicios base</dt>
              <dd className="mt-1 text-2xl font-bold text-cruz-950 tabular-nums">
                {resumen.serviciosConfirmados}/{sanatorioData.servicios.length}
              </dd>
            </div>
            <div className="bg-[#f8fafd] p-4">
              <dt className="text-xs font-semibold text-slate-600">Especialidades</dt>
              <dd className="mt-1 text-2xl font-bold text-cruz-950 tabular-nums">
                {sanatorioData.especialidades.length}
              </dd>
            </div>
            <div className="bg-amber-50 p-4">
              <dt className="text-xs font-semibold text-amber-900">Por validar</dt>
              <dd className="mt-1 text-2xl font-bold text-amber-900 tabular-nums">
                {resumen.contactosPendientes}
              </dd>
            </div>
            <div className="bg-[#f8fafd] p-4">
              <dt className="text-xs font-semibold text-slate-600">Obras sociales</dt>
              <dd className="mt-1 text-2xl font-bold text-cruz-950 tabular-nums">
                {sanatorioData.obrasSociales.length}
              </dd>
            </div>
          </dl>

          <p className="border-l-4 border-cruz-900 bg-[#f8fafd] px-4 py-3 text-sm text-slate-800">
            Archivo único de edición:{' '}
            <code className="font-mono text-xs font-bold text-cruz-900">
              {sanatorioData.metaDemo.archivoConfig}
            </code>
          </p>

          <ul className="divide-y divide-cruz-200 overflow-hidden rounded-lg border border-cruz-200 bg-[#f8fafd]">
            {sanatorioData.checklistValidacion.map((c, idx) => (
              <li key={idx} className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-base font-bold text-cruz-950">
                    {idx + 1}. {c.item}
                  </p>
                  <span
                    className={`rounded border px-2 py-0.5 text-xs font-bold ${
                      c.prioridad === 'Alta'
                        ? 'border-urgencia-600/35 bg-urgencia-50 text-urgencia-700'
                        : 'border-cruz-200 bg-cruz-50 text-cruz-900'
                    }`}
                  >
                    {c.prioridad}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">{c.detalle}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
