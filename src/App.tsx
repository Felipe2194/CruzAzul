import React, { useMemo, useState } from 'react';
import {
  Ambulance,
  ArrowRight,
  BedDouble,
  Check,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Copy,
  ExternalLink,
  FlaskConical,
  HeartPulse,
  Info,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ScanLine,
  Scissors,
  Search,
  ShieldCheck,
  Stethoscope,
  X,
} from 'lucide-react';
import {
  buildTelUrl,
  buildWhatsAppUrl,
  sanatorioData,
  type CategoriaEspecialidad,
  type IconoServicio,
} from './data/sanatorio';
import { CruzAzulLogo } from './components/CruzAzulLogo';
import { SectionHeader } from './components/SectionHeader';
import { StatusBadge } from './components/StatusBadge';
import { DetailDrawer, type SelectedItem } from './components/DetailDrawer';
import { ValidationModal } from './components/ValidationModal';

const SERVICE_ICONS: Record<IconoServicio, React.FC<{ className?: string }>> = {
  ambulance: Ambulance,
  bed: BedDouble,
  'heart-pulse': HeartPulse,
  scissors: Scissors,
  scan: ScanLine,
  flask: FlaskConical,
  stethoscope: Stethoscope,
};

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#especialidades', label: 'Especialidades' },
  { href: '#obras-sociales', label: 'Obras sociales' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#contacto', label: 'Contacto' },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | CategoriaEspecialidad>('Todas');
  const [searchEspecialidad, setSearchEspecialidad] = useState('');
  const [searchObraSocial, setSearchObraSocial] = useState('');
  const [selectedItem, setSelectedItem] = useState<SelectedItem>(null);
  const [validationOpen, setValidationOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [copiadoTelId, setCopiadoTelId] = useState<string | null>(null);

  const whatsappPrincipal = sanatorioData.contactos.whatsappTurnos;
  const central1 = sanatorioData.contactos.centralTelefonica1;
  const waUrlPrincipal = buildWhatsAppUrl(whatsappPrincipal.valor, whatsappPrincipal.mensajeBase);
  const telUrlPrincipal = buildTelUrl(central1.valor);

  const guardiaServicio = sanatorioData.servicios.find((s) => s.esUrgencia);
  const otrosServicios = sanatorioData.servicios.filter((s) => !s.esUrgencia);

  const especialidadesFiltradas = useMemo(() => {
    const query = searchEspecialidad.trim().toLowerCase();
    return sanatorioData.especialidades.filter((esp) => {
      const matchCategoria = selectedCategory === 'Todas' || esp.categoria === selectedCategory;
      const matchTexto =
        !query ||
        esp.nombre.toLowerCase().includes(query) ||
        esp.categoria.toLowerCase().includes(query) ||
        esp.descripcion.toLowerCase().includes(query);
      return matchCategoria && matchTexto;
    });
  }, [selectedCategory, searchEspecialidad]);

  const obrasSocialesFiltradas = useMemo(() => {
    const query = searchObraSocial.trim().toLowerCase();
    return sanatorioData.obrasSociales.filter(
      (os) =>
        !query ||
        os.nombre.toLowerCase().includes(query) ||
        os.tipo.toLowerCase().includes(query) ||
        os.alcance.toLowerCase().includes(query)
    );
  }, [searchObraSocial]);

  const handleTurnosAction = () => {
    if (waUrlPrincipal) {
      window.open(waUrlPrincipal, '_blank', 'noopener,noreferrer');
      return;
    }
    setSelectedItem({ kind: 'turnos' });
  };

  const handleGuardiaAction = () => {
    if (guardiaServicio) {
      setSelectedItem({ kind: 'servicio', data: guardiaServicio });
    }
  };

  const copiarTelefono = async (id: string, texto: string) => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiadoTelId(id);
      window.setTimeout(() => setCopiadoTelId(null), 1800);
    } catch {
      // Fallback silencioso
    }
  };

  // Etiqueta honesta del CTA principal (Norman: el significante coincide con el resultado)
  const turnosCtaLabel = waUrlPrincipal ? 'Pedir turno por WhatsApp' : 'Turnos y contacto';

  return (
    <div className="min-h-screen bg-slate-50 pb-24 text-slate-900 md:pb-0">
      {/* Banda sutil de prototipo comercial */}
      {sanatorioData.metaDemo.esPrototipo && (
        <div className="bg-cruz-950 text-cruz-100">
          <div className="section-container flex min-h-[38px] flex-wrap items-center justify-between gap-2 py-1.5 text-xs">
            <div className="flex items-center gap-2">
              <span className="inline-flex shrink-0 items-center rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                {sanatorioData.metaDemo.etiquetaCorta}
              </span>
              <span className="hidden text-cruz-100/90 sm:inline">
                {sanatorioData.metaDemo.avisoSuperior}
              </span>
              <span className="text-cruz-100/90 sm:hidden">
                Contactos pendientes de validación.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setValidationOpen(true)}
              className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-white underline decoration-white/40 underline-offset-4 transition hover:decoration-white cursor-pointer"
            >
              <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Ver datos a confirmar
            </button>
          </div>
        </div>
      )}

      {/* Header / Barra superior */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="section-container flex h-[72px] items-center justify-between gap-4">
          <a href="#inicio" className="rounded-xl">
            <CruzAzulLogo compact />
          </a>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-1 py-1 text-sm font-medium text-slate-600 transition hover:text-cruz-900"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2.5 md:flex">
              <button
                type="button"
                onClick={handleGuardiaAction}
                className="btn-base btn-sm btn-urgency-outline"
              >
                <Ambulance className="h-4 w-4" aria-hidden="true" />
                Urgencias 24 hs
              </button>
              <button
                type="button"
                onClick={handleTurnosAction}
                className="btn-base btn-sm btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {turnosCtaLabel}
              </button>
            </div>

            {/* Botón hamburguesa visible en móvil Y tablet (< lg) para no dejar huérfana la navegación */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="icon-box border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 lg:hidden cursor-pointer"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Menú desplegable móvil y tablet */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white py-4 shadow-lg lg:hidden">
            <div className="section-container">
              <nav className="flex flex-col space-y-1" aria-label="Navegación móvil">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center justify-between rounded-xl px-3 text-sm font-medium text-slate-700 transition hover:bg-cruz-50 hover:text-cruz-900"
                  >
                    {link.label}
                    <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </a>
                ))}
              </nav>
              <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-200 pt-4 sm:grid-cols-2 md:hidden">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleGuardiaAction();
                  }}
                  className="btn-base btn-md btn-urgency"
                >
                  <Ambulance className="h-4 w-4" aria-hidden="true" />
                  Urgencias · Guardia 24 hs
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleTurnosAction();
                  }}
                  className="btn-base btn-md btn-primary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {turnosCtaLabel}
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main id="inicio">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-white">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(19,81,163,0.08),transparent_48%),radial-gradient(circle_at_10%_90%,rgba(220,233,250,0.45),transparent_42%)]"
            aria-hidden="true"
          />

          <div className="section-container section-y relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cruz-100 bg-cruz-50 px-3 py-1.5 text-xs font-semibold text-cruz-900">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-cruz-700" aria-hidden="true" />
                {sanatorioData.ubicacion.direccionPrincipal} / {sanatorioData.ubicacion.alturaAlternativa} ·{' '}
                {sanatorioData.institucion.ciudad}, {sanatorioData.institucion.provincia}
              </div>

              <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] text-cruz-950 sm:text-4xl lg:text-[44px]">
                {sanatorioData.institucion.heroTitulo}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                {sanatorioData.institucion.heroSubtitulo}
              </p>

              {/* CTAs principales (altura única btn-lg = 48px) */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleTurnosAction}
                  className="btn-base btn-lg btn-whatsapp shadow-sm"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  {turnosCtaLabel}
                </button>
                <a href="#especialidades" className="btn-base btn-lg btn-secondary">
                  Ver especialidades
                  <ArrowRight className="h-4 w-4 text-cruz-700" aria-hidden="true" />
                </a>
              </div>

              {/* Trust Strip con icon-box estandarizado */}
              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3">
                <div className="flex items-center gap-3">
                  <div className="icon-box-sm bg-urgencia-50 text-urgencia-600">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Guardia 24 hs</p>
                    <p className="text-xs text-slate-500">Todos los días</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="icon-box-sm bg-cruz-50 text-cruz-700">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Alta complejidad</p>
                    <p className="text-xs text-slate-500">Internación y UTI</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="icon-box-sm bg-cruz-50 text-cruz-700">
                    <Stethoscope className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      +{sanatorioData.especialidades.length} áreas
                    </p>
                    <p className="text-xs text-slate-500">Consultorios</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel visual derecho */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-cruz-950 shadow-[var(--shadow-float)]">
                  {!heroImgFailed ? (
                    <img
                      src="/hero-sanatorio.jpg"
                      alt="Interior luminoso de referencia para la propuesta web del Sanatorio Cruz Azul"
                      className="h-full w-full object-cover"
                      onError={() => setHeroImgFailed(true)}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-cruz-900 via-cruz-800 to-cruz-950 p-8 text-center text-white">
                      <CruzAzulLogo inverted />
                      <p className="mt-4 max-w-xs text-sm text-cruz-100">
                        Espacio preparado para la foto real de fachada o recepción del Sanatorio Cruz Azul.
                      </p>
                    </div>
                  )}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cruz-950/60 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Tarjeta flotante de acceso rápido */}
                <div className="surface-static-white mt-4 p-4 shadow-[var(--shadow-float)] sm:absolute sm:inset-x-4 sm:bottom-4 sm:mt-0 sm:bg-white/95 sm:backdrop-blur-md">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <div className="icon-box bg-cruz-900 text-white">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-medium text-slate-500">
                            Línea de referencia
                          </span>
                          <StatusBadge estado={central1.estado} />
                        </div>
                        <p className="text-base font-bold text-cruz-950 tabular-nums">
                          {central1.etiqueta}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {telUrlPrincipal && (
                        <a
                          href={telUrlPrincipal}
                          className="btn-base btn-sm btn-primary flex-1 sm:flex-initial"
                        >
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                          Llamar
                        </a>
                      )}
                      <a
                        href="#ubicacion"
                        className="btn-base btn-sm btn-secondary flex-1 sm:flex-initial"
                      >
                        <MapPin className="h-3.5 w-3.5 text-cruz-700" aria-hidden="true" />
                        Mapa
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              {!heroImgFailed && (
                <p className="mt-2.5 text-right text-xs text-slate-500">
                  Imagen ilustrativa de prototipo · Se reemplazará por fotos reales del sanatorio.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Servicios Principales */}
        <section id="servicios" className="section-container section-y">
          <SectionHeader
            eyebrow="Servicios sanatoriales"
            title="Cobertura integral en el centro de Villa María"
            description="Tocá cualquier servicio para consultar horarios y el canal de contacto directo."
          />

          {/* Guardia 24 hs destacada en fila completa → evita tarjeta huérfana y resalta urgencias */}
          {guardiaServicio && (
            <button
              type="button"
              onClick={handleGuardiaAction}
              className="group mb-4 flex w-full flex-col gap-4 rounded-2xl border border-urgencia-200 bg-gradient-to-r from-urgencia-50 via-white to-white p-5 text-left shadow-[var(--shadow-card)] transition hover:border-urgencia-600/50 hover:shadow-[var(--shadow-card-hover)] sm:flex-row sm:items-center sm:justify-between cursor-pointer"
            >
              <div className="flex items-start gap-4 sm:items-center">
                <div className="icon-box-lg bg-urgencia-600 text-white">
                  <Ambulance className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-cruz-950">
                      {guardiaServicio.nombre}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-urgencia-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-urgencia-700">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {guardiaServicio.horario}
                    </span>
                  </div>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">
                    {guardiaServicio.resumen}
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-urgencia-700 transition group-hover:translate-x-0.5 sm:self-center">
                Ver contacto de guardia
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          )}

          {/* Grilla simétrica 3 × 2 (6 servicios restantes → cero huérfanos en todos los breakpoints) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otrosServicios.map((servicio) => {
              const Icon = SERVICE_ICONS[servicio.icono];
              return (
                <button
                  key={servicio.id}
                  type="button"
                  onClick={() => setSelectedItem({ kind: 'servicio', data: servicio })}
                  className="surface-interactive group flex flex-col justify-between p-5 text-left cursor-pointer"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="icon-box bg-cruz-50 text-cruz-700 transition group-hover:bg-cruz-900 group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      {servicio.estado !== 'confirmado' && (
                        <StatusBadge estado={servicio.estado} />
                      )}
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-cruz-950">
                      {servicio.nombre}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {servicio.resumen}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5 text-xs">
                    <span className="inline-flex min-w-0 items-center gap-1.5 text-slate-500">
                      <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{servicio.horario}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-cruz-700 transition group-hover:translate-x-0.5">
                      Contacto
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Especialidades Médicas */}
        <section
          id="especialidades"
          className="section-y border-y border-slate-200 bg-white"
        >
          <div className="section-container">
            <SectionHeader
              eyebrow="Especialidades"
              title="Encontrá la especialidad y su canal directo"
              description="Al tocar una tarjeta se muestran los teléfonos y un mensaje listo para turnos por WhatsApp."
              action={
                <div className="relative w-full lg:w-[300px]">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchEspecialidad}
                    onChange={(e) => setSearchEspecialidad(e.target.value)}
                    placeholder="Buscar especialidad..."
                    aria-label="Buscar especialidad médica"
                    className="input-field bg-slate-50 focus:bg-white"
                  />
                </div>
              }
            />

            {/* Filtros por categoría */}
            <div
              className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1"
              role="group"
              aria-label="Filtrar especialidades por categoría"
            >
              {sanatorioData.categoriasEspecialidades.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={active}
                    className={`min-h-[40px] shrink-0 rounded-full px-4 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-cruz-900 text-white shadow-sm'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-cruz-700/35 hover:bg-cruz-50 hover:text-cruz-900'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Grilla de especialidades */}
            {especialidadesFiltradas.length === 0 ? (
              <div className="surface-static border-dashed p-10 text-center">
                <p className="text-sm font-semibold text-slate-800">
                  No encontramos especialidades para “{searchEspecialidad}”.
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Probá con otro término o revisá los canales generales de consulta.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchEspecialidad('');
                    setSelectedCategory('Todas');
                  }}
                  className="btn-base btn-sm btn-secondary mt-4"
                >
                  Mostrar todas
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {especialidadesFiltradas.map((esp) => (
                  <button
                    key={esp.id}
                    type="button"
                    onClick={() => setSelectedItem({ kind: 'especialidad', data: esp })}
                    className="surface-interactive group flex flex-col justify-between p-4 text-left cursor-pointer"
                  >
                    <div>
                      <span className="text-xs font-semibold text-cruz-700">
                        {esp.categoria}
                      </span>
                      <h3 className="mt-1 text-base font-bold leading-snug text-cruz-950 group-hover:text-cruz-700">
                        {esp.nombre}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {esp.descripcion}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold">
                      <span className="inline-flex items-center gap-1.5 text-wa-700">
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Ver contacto
                      </span>
                      {esp.estado !== 'confirmado' ? (
                        <span className="text-[11px] font-medium text-amber-700">
                          A confirmar
                        </span>
                      ) : (
                        <ArrowRight
                          className="h-3.5 w-3.5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-cruz-700"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Obras Sociales (superficies planas estáticas = no parecen botones cliqueables) */}
        <section id="obras-sociales" className="section-container section-y">
          <SectionHeader
            eyebrow="Obras sociales"
            title="Coberturas y prepagas de referencia"
            description="Mencionadas en cartillas públicas de Villa María. Validá tu plan vigente y requisitos de autorización antes de concurrir."
            action={
              <div className="relative w-full lg:w-[300px]">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchObraSocial}
                  onChange={(e) => setSearchObraSocial(e.target.value)}
                  placeholder="Buscá tu obra social..."
                  aria-label="Buscar obra social o prepaga"
                  className="input-field"
                />
              </div>
            }
          />

          {obrasSocialesFiltradas.length === 0 ? (
            <div className="surface-static border-dashed p-10 text-center">
              <p className="text-sm font-semibold text-slate-800">
                No encontramos “{searchObraSocial}” en el listado inicial.
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Consultá directamente con administración para verificar si cuentan con convenio vigente.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setSearchObraSocial('')}
                  className="btn-base btn-sm btn-secondary"
                >
                  Ver todas
                </button>
                <button
                  type="button"
                  onClick={handleTurnosAction}
                  className="btn-base btn-sm btn-primary"
                >
                  Consultar canales
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {obrasSocialesFiltradas.map((os) => (
                <div key={os.id} className="surface-static p-4">
                  <span className="inline-block rounded-full border border-cruz-100 bg-cruz-50 px-2.5 py-0.5 text-xs font-semibold text-cruz-800">
                    {os.tipo}
                  </span>
                  <h3 className="mt-2.5 text-base font-bold text-cruz-950">{os.nombre}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{os.alcance}</p>
                </div>
              ))}
            </div>
          )}

          <div className="callout-warning mt-6">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            <p>
              <span className="font-semibold">Importante:</span> todos los convenios mostrados están pendientes de confirmación final con el sanatorio y pueden variar según el plan. Si tu cobertura no figura, consultá antes de solicitar el turno.
            </p>
          </div>
        </section>

        {/* Ubicación y Horarios */}
        <section
          id="ubicacion"
          className="section-y border-t border-slate-200 bg-white"
        >
          <div className="section-container">
            <SectionHeader
              eyebrow="Ubicación"
              title="Cómo llegar y horarios de atención"
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <div className="surface-static p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="icon-box bg-cruz-900 text-white">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-cruz-950">
                          {sanatorioData.ubicacion.direccionPrincipal} / {sanatorioData.ubicacion.alturaAlternativa}
                        </h3>
                        <p className="text-xs text-slate-600">
                          {sanatorioData.ubicacion.localidad} · CP {sanatorioData.ubicacion.codigoPostal}
                        </p>
                      </div>
                    </div>
                    <StatusBadge
                      estado={sanatorioData.ubicacion.direccionEstado}
                      customLabel="Unificar altura"
                    />
                  </div>

                  <p className="mt-3 text-sm text-slate-700">
                    {sanatorioData.ubicacion.entreCalles}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {sanatorioData.ubicacion.notaAltura}
                  </p>

                  <a
                    href={sanatorioData.ubicacion.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-base btn-md btn-primary mt-4 w-full"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    Abrir en Google Maps
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                  </a>
                </div>

                <div className="surface-static-white p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <Clock className="h-4 w-4 text-cruz-700" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-cruz-950">
                      Horarios de atención
                    </h3>
                  </div>
                  <ul className="divide-y divide-slate-100">
                    {sanatorioData.horarios.map((h) => (
                      <li
                        key={h.id}
                        className="flex items-start justify-between gap-3 py-3 first:pt-1 last:pb-0"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{h.area}</p>
                          <p className="text-xs text-slate-600">{h.detalle}</p>
                        </div>
                        <StatusBadge
                          estado={h.estado}
                          customLabel={h.estado === 'confirmado' ? '24 hs' : 'A confirmar'}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="h-[360px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-[var(--shadow-card)] lg:h-full lg:min-h-[440px]">
                  <iframe
                    title="Mapa de ubicación — Sanatorio Cruz Azul, Villa María"
                    src={sanatorioData.ubicacion.googleMapsEmbedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contacto directo */}
        <section id="contacto" className="section-container section-y">
          <div className="rounded-[var(--radius-panel)] bg-gradient-to-br from-cruz-950 via-cruz-900 to-cruz-800 p-6 text-white shadow-[var(--shadow-float)] sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cruz-100">
                  Contacto
                </span>
                <h2 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Comunicación clara, sin teléfonos rotos
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-cruz-100/90">
                  Los canales viven en un único archivo de configuración para actualizar cualquier número o WhatsApp en minutos y no derivar pacientes a líneas fuera de servicio.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <button
                    type="button"
                    onClick={handleTurnosAction}
                    className="btn-base btn-lg btn-whatsapp"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    {turnosCtaLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setValidationOpen(true)}
                    className="btn-base btn-lg btn-ghost-dark"
                  >
                    <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                    Ver checklist de validación
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-white/15 bg-white/8 p-4 backdrop-blur-sm sm:p-5">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white">
                      Teléfonos publicados en registros públicos
                    </h3>
                    <span className="rounded-full border border-amber-300/30 bg-amber-400/15 px-2.5 py-0.5 text-xs font-semibold text-amber-200">
                      Todos a verificar
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {sanatorioData.telefonosDirectorio.map((tel) => {
                      const telHref = buildTelUrl(tel.valor);
                      const isCopied = copiadoTelId === tel.id;
                      return (
                        <div
                          key={tel.id}
                          className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/10 p-4"
                        >
                          <div>
                            <p className="text-xs font-medium text-cruz-100/90">
                              {tel.titulo}
                            </p>
                            <p className="mt-1 text-lg font-bold tracking-tight text-white tabular-nums">
                              {tel.etiqueta}
                            </p>
                            <p className="mt-1 text-xs text-cruz-100/80">
                              {tel.fuente}
                            </p>
                          </div>
                          <div className="mt-3 flex gap-2">
                            {telHref && (
                              <a
                                href={telHref}
                                className="btn-base btn-sm flex-1 bg-white text-cruz-950 hover:bg-cruz-50"
                              >
                                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                                Llamar
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => copiarTelefono(tel.id, tel.etiqueta ?? '')}
                              className="btn-base btn-sm btn-ghost-dark"
                              aria-label={`Copiar ${tel.etiqueta ?? 'teléfono'}`}
                            >
                              {isCopied ? (
                                <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                              {isCopied ? 'Copiado' : 'Copiar'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-cruz-100/85">
                    * El correo <span className="font-mono text-white">autorizaciones@cruzazulsalud.com.ar</span> encontrado en directorios de terceros no se incluye porque ese dominio pertenece a Cruz Azul Salud (Rosario, Santa Fe).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="section-container py-12 sm:py-14">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <CruzAzulLogo />
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-600">
                {sanatorioData.institucion.clasificacion} en {sanatorioData.institucion.ciudad}, {sanatorioData.institucion.provincia}.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                {sanatorioData.institucion.notaRedes}
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Secciones
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="transition hover:text-cruz-900">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Ubicación y referencia
              </h4>
              <div className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
                <p className="font-semibold text-slate-900">
                  {sanatorioData.ubicacion.direccionPrincipal} / {sanatorioData.ubicacion.alturaAlternativa} ({sanatorioData.ubicacion.codigoPostal})
                </p>
                <p>{sanatorioData.ubicacion.entreCalles}</p>
                <p>{sanatorioData.ubicacion.localidad}</p>
                <p className="pt-1 tabular-nums">
                  Líneas a verificar: {central1.etiqueta} · {sanatorioData.contactos.centralTelefonica2.etiqueta}
                </p>
                <p className="text-slate-500">
                  Razón social (a confirmar): {sanatorioData.institucion.razonSocial} · CUIT {sanatorioData.institucion.cuit}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl leading-relaxed">
              {sanatorioData.metaDemo.avisoFooter}
            </p>
            <button
              type="button"
              onClick={() => setValidationOpen(true)}
              className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-cruz-800 transition hover:text-cruz-950 cursor-pointer"
            >
              <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Ficha de validación
            </button>
          </div>
        </div>
      </footer>

      {/* Barra inferior fija en móvil con safe-area para iOS */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          {telUrlPrincipal && (
            <a href={telUrlPrincipal} className="btn-base btn-md btn-primary">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Llamar
            </a>
          )}
          <button
            type="button"
            onClick={handleTurnosAction}
            className="btn-base btn-md btn-whatsapp"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {waUrlPrincipal ? 'WhatsApp' : 'Turnos'}
          </button>
        </div>
      </div>

      {/* Drawers y Modals */}
      <DetailDrawer selected={selectedItem} onClose={() => setSelectedItem(null)} />
      <ValidationModal open={validationOpen} onClose={() => setValidationOpen(false)} />
    </div>
  );
}
