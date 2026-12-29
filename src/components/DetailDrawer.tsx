import React, { useEffect } from 'react';
import { Clock, X } from 'lucide-react';
import { type Servicio } from '../data/sanatorio';
import { ContactChannelList } from './ContactChannelList';

export type SelectedDrawerItem =
  | { kind: 'servicio'; data: Servicio }
  | { kind: 'turnos' }
  | null;

interface DetailDrawerProps {
  selected: SelectedDrawerItem;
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

  const isTurnos = selected.kind === 'turnos';
  const title = isTurnos ? 'Sacar turno' : selected.data.nombre;
  const description = isTurnos
    ? 'Elegí cómo comunicarte. Las líneas marcadas "A confirmar" se validarán con administración.'
    : selected.data.descripcion;
  const schedule = isTurnos
    ? 'Guardia 24 hs · Consultorios con turno previo'
    : selected.data.horario;
  const contactosIds = isTurnos
    ? ['whatsappTurnos', 'centralTelefonica1', 'centralTelefonica2', 'guardiaPresencial']
    : selected.data.contactosIds;
  const mensajeWhatsApp = isTurnos
    ? 'Hola, quiero sacar un turno en Sanatorio Cruz Azul (Villa María).'
    : selected.data.mensajeWhatsApp;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-drawer-title"
    >
      <div className="fixed inset-0 bg-cruz-950/70" onClick={onClose} />

      <div className="relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-lg border border-cruz-200 bg-[#edf3fa] shadow-2xl sm:max-w-lg sm:rounded-lg">
        <div className="flex items-center justify-between gap-4 bg-cruz-900 px-5 py-4 text-white sm:px-6">
          <h3 id="detail-drawer-title" className="font-display text-2xl font-bold text-white">
            {title}
          </h3>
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
          <p className="text-base leading-relaxed text-slate-800">{description}</p>

          <div className="flex items-center gap-2.5 border-l-4 border-cruz-800 bg-[#f8fafd] px-4 py-3 text-sm font-semibold text-cruz-950">
            <Clock className="h-4 w-4 shrink-0 text-cruz-800" aria-hidden="true" />
            <span>{schedule}</span>
          </div>

          <ContactChannelList
            contactosIds={contactosIds}
            mensajeWhatsApp={mensajeWhatsApp}
          />
        </div>
      </div>
    </div>
  );
};
