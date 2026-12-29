import React, { useEffect } from 'react';
import { CheckCircle2, ClipboardList, FileCode2, X } from 'lucide-react';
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
      <div
        className="fixed inset-0 bg-cruz-950/60 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:max-w-2xl sm:rounded-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 bg-cruz-950 px-5 py-4 text-white sm:px-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-cruz-100">
              <ClipboardList className="h-3.5 w-3.5" />
              Resumen de relevamiento · {sanatorioData.metaDemo.fechaRelevamiento}
            </div>
            <h3
              id="validation-modal-title"
              className="mt-1 text-xl font-bold text-white"
            >
              Datos a confirmar con administración
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white/75 transition hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="Cerrar resumen"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-6 space-y-5">
          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-2xl font-bold text-cruz-950 tabular-nums">
                {resumen.serviciosConfirmados}/{sanatorioData.servicios.length}
              </p>
              <p className="text-[11px] font-medium text-slate-600">
                Servicios base confirmados
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-2xl font-bold text-cruz-950 tabular-nums">
                {sanatorioData.especialidades.length}
              </p>
              <p className="text-[11px] font-medium text-slate-600">
                Especialidades relevadas
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3">
              <p className="text-2xl font-bold text-amber-800 tabular-nums">
                {resumen.contactosPendientes}
              </p>
              <p className="text-[11px] font-medium text-amber-900">
                Canales por validar
              </p>
            </div>
            <div className="rounded-xl border border-cruz-100 bg-cruz-50/70 p-3">
              <p className="text-2xl font-bold text-cruz-900 tabular-nums">
                {sanatorioData.obrasSociales.length}
              </p>
              <p className="text-[11px] font-medium text-cruz-800">
                Coberturas listadas
              </p>
            </div>
          </div>

          {/* Single file config explanation */}
          <div className="flex items-start gap-3 rounded-xl border border-cruz-100 bg-cruz-50/60 p-4">
            <FileCode2 className="mt-0.5 h-5 w-5 shrink-0 text-cruz-700" />
            <div className="text-xs leading-relaxed text-slate-700">
              <p className="font-semibold text-cruz-950">
                Actualización simple desde un único archivo
              </p>
              <p className="mt-1">
                Todos los teléfonos, WhatsApp, horarios, especialidades y obras sociales viven en{' '}
                <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] font-semibold text-cruz-900 ring-1 ring-cruz-100">
                  {sanatorioData.metaDemo.archivoConfig}
                </code>
                . No hay números inventados: las líneas sin verificar llevan el aviso correspondiente y se pueden activar en minutos.
              </p>
            </div>
          </div>

          {/* Checklist */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Checklist para la reunión con el sanatorio
            </h4>
            <ul className="space-y-2.5">
              {sanatorioData.checklistValidacion.map((c, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cruz-700/70" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900">{c.item}</p>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                          c.prioridad === 'Alta'
                            ? 'bg-urgencia-50 text-urgencia-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        Prioridad {c.prioridad}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      {c.detalle}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
