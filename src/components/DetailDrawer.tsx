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
    eyebrow = 'Turnos y contacto';
    title = 'Pedir turno o hacer una consulta';
    description =
      'Elegí el canal directo disponible. Las líneas señaladas como "A confirmar" se validarán con la administración antes de publicar la versión definitiva.';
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
      'Al cargar el número oficial en src/data/sanatorio.ts, todos los botones de WhatsApp del sitio se activan automáticamente.';
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-drawer-title"
    >
      <div
        className="fixed inset-0 bg-cruz-950/55 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:max-w-lg sm:rounded-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-cruz-700">
                {eyebrow}
              </span>
              {estado !== 'confirmado' && <StatusBadge estado={estado} />}
            </div>
            <h3
              id="detail-drawer-title"
              className="mt-1 text-xl font-bold leading-snug text-cruz-950"
            >
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="icon-box-sm text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            aria-label="Cerrar detalle"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
          <p className="text-sm leading-relaxed text-slate-600">{description}</p>

          <div className="surface-static flex items-center gap-2.5 px-4 py-3 text-sm text-slate-700">
            <Clock className="h-4 w-4 shrink-0 text-cruz-700" aria-hidden="true" />
            <span>{schedule}</span>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              Canales de contacto directo
            </h4>
            <ContactChannelList
              contactosIds={contactosIds}
              mensajeWhatsApp={mensajeWhatsApp}
            />
          </div>

          {notaValidacion && (
            <div className="callout-warning">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <p>
                <span className="font-semibold">Nota del prototipo:</span> {notaValidacion}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
