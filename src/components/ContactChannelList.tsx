import React, { useState } from 'react';
import {
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  AlertCircle,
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
              className="rounded-xl border border-wa-600/25 bg-wa-50/70 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-wa-600 text-white">
                    <MessageCircle className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{canal.titulo}</p>
                    <p className="text-xs text-slate-600">
                      {canal.etiqueta ?? 'Número oficial a confirmar con administración'}
                    </p>
                  </div>
                </div>
                <StatusBadge
                  estado={canal.estado}
                  customLabel={
                    canal.estado === 'pendiente_admin' ? 'A confirmar' : undefined
                  }
                />
              </div>

              {waUrl ? (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-wa-600 px-4 text-sm font-semibold text-white transition hover:bg-wa-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Escribir por WhatsApp
                </a>
              ) : (
                <div className="mt-3 space-y-2">
                  <div className="flex items-start gap-2 rounded-lg border border-dashed border-wa-600/35 bg-white/80 p-3 text-xs text-slate-600">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-wa-700" />
                    <div>
                      <p className="font-medium text-slate-800">
                        Canal listo para WhatsApp o bot de turnos
                      </p>
                      <p className="mt-0.5">
                        Mensaje preconfigurado:{' '}
                        <span className="italic text-slate-700">
                          “{mensajeWhatsApp ?? canal.mensajeBase}”
                        </span>
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copiar(canal.id, mensajeWhatsApp ?? canal.mensajeBase ?? '')}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
                  >
                    {copiadoId === canal.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        Mensaje copiado
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copiar mensaje prearmado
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
            <div
              key={canal.id}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cruz-50 text-cruz-700">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{canal.titulo}</p>
                    <p className="text-sm font-medium text-cruz-900 tabular-nums">
                      {canal.etiqueta}
                    </p>
                  </div>
                </div>
                <StatusBadge estado={canal.estado} />
              </div>

              {canal.notaValidacion && (
                <p className="mt-2 text-xs text-slate-500">{canal.notaValidacion}</p>
              )}

              {telUrl && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={telUrl}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-cruz-900 px-4 text-sm font-semibold text-white transition hover:bg-cruz-800"
                  >
                    <Phone className="h-4 w-4" />
                    Llamar ahora
                  </a>
                  <button
                    type="button"
                    onClick={() => copiar(canal.id, canal.etiqueta ?? '')}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 cursor-pointer"
                    title="Copiar número"
                  >
                    {copiadoId === canal.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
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
              className="rounded-xl border border-cruz-100 bg-cruz-50/60 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cruz-900 text-white">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{canal.titulo}</p>
                    <p className="text-xs text-slate-600">{canal.etiqueta}</p>
                  </div>
                </div>
                <StatusBadge estado={canal.estado} />
              </div>
              {canal.horario && (
                <p className="mt-2 text-xs font-medium text-cruz-900">{canal.horario}</p>
              )}
              <a
                href={sanatorioData.ubicacion.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-cruz-700/25 bg-white px-3.5 text-xs font-semibold text-cruz-900 transition hover:bg-cruz-50"
              >
                <MapPin className="h-3.5 w-3.5 text-cruz-700" />
                Abrir ubicación en Google Maps
              </a>
            </div>
          );
        }

        return (
          <div key={canal.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{canal.titulo}</p>
                <p className="text-xs text-slate-500">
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
