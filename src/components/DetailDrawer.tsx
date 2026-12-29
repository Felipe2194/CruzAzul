import React, { useEffect } from 'react';
import { Clock, Info, X } from 'lucide-react';
import { type Especialidad, type Servicio } from '../data/sanatorio';
import { ContactChannelList } from './ContactChannelList';
import { StatusBadge } from './StatusBadge';

export type SelectedItem =
  | { kind: 'servicio'; data: Servicio }
  | { kind: 'especialidad'; data: Especialidad }
  | { kind: 'turnos' }
  | null;

interface DetailDrawerProps {
  selected: SelectedItem;
  onClose: () => void;
}

export const DetailDrawer: React.FC<DetailDrawerProps> = ({ selected, onClose }) => {
  useEffect(() => {
    if (!selected) return;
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
  }, [selected, onClose]);

  if (!selected) return null;

  let eyebrow = '';
  let title = '';
  let description = '';
  let schedule = '';
  let estado: 'confirmado' | 'a_verificar' | 'pendiente_admin' = 'a_verificar';
  let contactosIds: string[] = [];
  let mensajeWhatsApp = '';
  let notaValidacion: string | undefined;

  if (selected.kind === 'servicio') {
    eyebrow = 'Servicio';
    title = selected.data.nombre;
    description = selected.data.descripcion;
    schedule = selected.data.horario;
    estado = selected.data.estado;
    contactosIds = selected.data.contactosIds;
    mensajeWhatsApp = selected.data.mensajeWhatsApp;
    notaValidacion = selected.data.notaValidacion;
  } else if (selected.kind === 'especialidad') {
    eyebrow = selected.data.categoria;
    title = selected.data.nombre;
    description = selected.data.descripcion;
    schedule = selected.data.disponibilidad;
    estado = selected.data.estado;
    contactosIds = selected.data.contactosIds;
    mensajeWhatsApp = selected.data.mensajeWhatsApp;
    notaValidacion = selected.data.notaValidacion;
  } else {
    eyebrow = 'Canales de contacto';
    title = 'Pedir turno / Consultas';
    description =
      'Elegí el canal directo para solicitar un turno o realizar consultas generales. Los números marcados como "A confirmar" se validarán con la administración antes de publicar la versión definitiva.';
    schedule = 'Guardia 24 hs · Consultorios con turno previo';
    estado = 'a_verificar';
    contactosIds = [
      'whatsappTurnos',
      'centralTelefonica1',
      'centralTelefonica2',
      'consultoriosCelular',
      'guardiaPresencial',
    ];
    mensajeWhatsApp = 'Hola, quiero solicitar un turno en Sanatorio Cruz Azul (Villa María).';
    notaValidacion =
      'Al reemplazar el número en src/data/sanatorio.ts, todos los botones de WhatsApp del sitio se activan automáticamente.';
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-drawer-title"
    >
      <div
        className="fixed inset-0 bg-cruz-950/55 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      <div className="relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:max-w-lg sm:rounded-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-cruz-700">
                {eyebrow}
              </span>
              <StatusBadge estado={estado} />
            </div>
            <h3
              id="detail-drawer-title"
              className="mt-1 text-xl font-bold text-cruz-950"
            >
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
            aria-label="Cerrar detalle"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-5 py-5 sm:px-6 space-y-5">
          <p className="text-sm leading-relaxed text-slate-600">{description}</p>

          <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700 border border-slate-100">
            <Clock className="h-4 w-4 shrink-0 text-cruz-700" />
            <span>{schedule}</span>
          </div>

          <div>
            <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Canales de contacto directo
            </h4>
            <ContactChannelList
              contactosIds={contactosIds}
              mensajeWhatsApp={mensajeWhatsApp}
            />
          </div>

          {notaValidacion && (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/70 p-3.5 text-xs text-amber-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <p className="leading-relaxed">
                <span className="font-semibold">Nota del prototipo:</span> {notaValidacion}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
