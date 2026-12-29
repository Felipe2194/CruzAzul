import React, { useState } from 'react';
import { Check, Copy, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  buildTelUrl,
  buildWhatsAppUrl,
  getContacto,
  sanatorioData,
  type ContactoCanal,
} from '../data/sanatorio';
import { StatusBadge } from './StatusBadge';

interface ContactChannelListProps {
  contactosIds: string[];
  mensajeWhatsApp?: string;
}

export const ContactChannelList: React.FC<ContactChannelListProps> = ({
  contactosIds,
  mensajeWhatsApp,
}) => {
  const [copiadoId, setCopiadoId] = useState<string | null>(null);

  const canales: ContactoCanal[] = contactosIds
    .map((id) => getContacto(id))
    .filter((c): c is ContactoCanal => Boolean(c));

  const copiar = async (id: string, texto: string) => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiadoId(id);
      window.setTimeout(() => setCopiadoId(null), 1800);
    } catch {
      // Fallback silencioso
    }
  };

  return (
    <div className="divide-y divide-cruz-200 border border-cruz-200 bg-[#f8fafd] rounded-lg overflow-hidden">
      {canales.map((canal) => {
        if (canal.tipo === 'whatsapp') {
          const waUrl = buildWhatsAppUrl(canal.valor, mensajeWhatsApp ?? canal.mensajeBase);

          return (
            <div key={canal.id} className="border-l-4 border-wa-600 bg-wa-50 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <MessageCircle className="h-5 w-5 shrink-0 text-wa-700" aria-hidden="true" />
                  <p className="text-base font-bold text-slate-900">{canal.titulo}</p>
                </div>
                {canal.estado !== 'confirmado' && (
                  <StatusBadge estado={canal.estado} customLabel="Pendiente" />
                )}
              </div>

              {waUrl ? (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base btn-md btn-whatsapp mt-3 w-full"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Abrir WhatsApp
                </a>
              ) : (
                <div className="mt-2.5 space-y-2.5">
                  <p className="text-sm leading-relaxed text-slate-700">
                    Número pendiente de confirmación por administración.
                  </p>
                  <button
                    type="button"
                    onClick={() => copiar(canal.id, mensajeWhatsApp ?? canal.mensajeBase ?? '')}
                    className="btn-base btn-sm btn-secondary"
                  >
                    {copiadoId === canal.id ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                        Mensaje copiado
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copiar mensaje
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          );
        }

        if (canal.tipo === 'telefono') {
          const telUrl = buildTelUrl(canal.valor);
          return (
            <div key={canal.id} className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-slate-700">{canal.titulo}</p>
                  <p className="text-xl font-bold text-cruz-950 tabular-nums">
                    {canal.etiqueta}
                  </p>
                </div>
                {canal.estado !== 'confirmado' && <StatusBadge estado={canal.estado} />}
              </div>

              {telUrl && (
                <div className="mt-3 flex gap-2">
                  <a href={telUrl} className="btn-base btn-md btn-primary flex-1">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Llamar
                  </a>
                  <button
                    type="button"
                    onClick={() => copiar(canal.id, canal.etiqueta ?? '')}
                    className="btn-base btn-md btn-secondary"
                    aria-label={`Copiar ${canal.etiqueta ?? 'teléfono'}`}
                  >
                    {copiadoId === canal.id ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copiar
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          );
        }

        if (canal.tipo === 'presencial') {
          return (
            <div key={canal.id} className="bg-cruz-50 p-4">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cruz-800" aria-hidden="true" />
                <div>
                  <p className="text-base font-bold text-cruz-950">{canal.etiqueta}</p>
                  {canal.horario && (
                    <p className="text-sm font-medium text-cruz-800">{canal.horario}</p>
                  )}
                </div>
              </div>
              <a
                href={sanatorioData.ubicacion.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-sm btn-secondary mt-3"
              >
                Cómo llegar
              </a>
            </div>
          );
        }

        return (
          <div key={canal.id} className="p-4">
            <div className="flex items-center gap-2.5">
              <Mail className="h-5 w-5 shrink-0 text-slate-600" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-800">
                {canal.etiqueta ?? 'Correo pendiente de confirmación'}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
