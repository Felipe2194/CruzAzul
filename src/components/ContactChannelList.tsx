import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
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
      // Fallback silencioso si el navegador bloquea el portapapeles
    }
  };

  return (
    <div className="space-y-3">
      {canales.map((canal) => {
        if (canal.tipo === 'whatsapp') {
          const waUrl = buildWhatsAppUrl(canal.valor, mensajeWhatsApp ?? canal.mensajeBase);

          return (
            <div
              key={canal.id}
              className="rounded-2xl border border-wa-200 bg-wa-50/75 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="icon-box-sm bg-wa-600 text-white">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{canal.titulo}</p>
                    <p className="text-xs text-slate-600">
                      {canal.etiqueta ?? 'Línea oficial pendiente de confirmación'}
                    </p>
                  </div>
                </div>
                {canal.estado !== 'confirmado' && (
                  <StatusBadge
                    estado={canal.estado}
                    customLabel={canal.estado === 'pendiente_admin' ? 'Pendiente' : 'A confirmar'}
                  />
                )}
              </div>

              {waUrl ? (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base btn-md btn-whatsapp mt-3 w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Escribir por WhatsApp
                </a>
              ) : (
                <div className="mt-3 space-y-2.5">
                  <div className="flex items-start gap-2.5 rounded-xl border border-dashed border-wa-600/35 bg-white p-3 text-xs leading-relaxed text-slate-600">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-wa-700" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-slate-900">
                        Listo para WhatsApp o bot de turnos
                      </p>
                      <p className="mt-0.5">
                        Mensaje prearmado:{' '}
                        <span className="italic text-slate-700">
                          “{mensajeWhatsApp ?? canal.mensajeBase}”
                        </span>
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copiar(canal.id, mensajeWhatsApp ?? canal.mensajeBase ?? '')}
                    className="btn-base btn-sm btn-secondary"
                  >
                    {copiadoId === canal.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        Mensaje copiado
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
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
            <div key={canal.id} className="surface-static-white p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="icon-box-sm bg-cruz-50 text-cruz-700">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{canal.titulo}</p>
                    <p className="text-sm font-bold text-cruz-950 tabular-nums">
                      {canal.etiqueta}
                    </p>
                  </div>
                </div>
                {canal.estado !== 'confirmado' && <StatusBadge estado={canal.estado} />}
              </div>

              {canal.notaValidacion && (
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {canal.notaValidacion}
                </p>
              )}

              {telUrl && (
                <div className="mt-3 flex flex-wrap gap-2">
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
                        <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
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
            <div
              key={canal.id}
              className="rounded-2xl border border-cruz-100 bg-cruz-50/70 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="icon-box-sm bg-cruz-900 text-white">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{canal.titulo}</p>
                    <p className="text-xs text-slate-600">{canal.etiqueta}</p>
                  </div>
                </div>
              </div>
              {canal.horario && (
                <p className="mt-2.5 text-xs font-semibold text-cruz-900">{canal.horario}</p>
              )}
              <a
                href={sanatorioData.ubicacion.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-sm btn-secondary mt-3"
              >
                <MapPin className="h-3.5 w-3.5 text-cruz-700" aria-hidden="true" />
                Ver en Google Maps
              </a>
            </div>
          );
        }

        return (
          <div key={canal.id} className="surface-static-white p-4">
            <div className="flex items-center gap-3">
              <div className="icon-box-sm bg-slate-100 text-slate-600">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{canal.titulo}</p>
                <p className="text-xs text-slate-600">
                  {canal.etiqueta ?? 'Pendiente de confirmación con administración'}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
