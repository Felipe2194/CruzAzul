import React, { useMemo, useState } from 'react';
import {
  Ambulance,
  ArrowRight,
  BedDouble,
  ChevronRight,
  ClipboardCheck,
  Clock,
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
  { href: '#coberturas', label: 'Obras sociales' },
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

  const whatsappPrincipal = sanatorioData.contactos.whatsappTurnos;
  const central1 = sanatorioData.contactos.centralTelefonica1;
  const waUrlPrincipal = buildWhatsAppUrl(whatsappPrincipal.valor, whatsappPrincipal.mensajeBase);
  const telUrlPrincipal = buildTelUrl(central1.valor);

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

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 md:pb-0">
      {/* Banda sutil de prototipo comercial */}
      {sanatorioData.metaDemo.esPrototipo && (
        <div className="bg-cruz-950 text-cruz-100">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <span className="inline-flex shrink-0 items-center rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                {sanatorioData.metaDemo.etiquetaCorta}
              </span>
              <span className="text-cruz-100/90 hidden sm:inline">
                {sanatorioData.metaDemo.avisoSuperior}
              </span>
              <span className="text-cruz-100/90 sm:hidden">
                Algunos contactos están pendientes de validación.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setValidationOpen(true)}
              className="inline-flex shrink-0 items-center gap-1 font-semibold text-white underline decoration-white/40 underline-offset-2 transition hover:decoration-white cursor-pointer"
            >
              <ClipboardCheck className="h-3.5 w-3.5" />
              Ver datos a confirmar
            </button>
          </div>
        </div>
      )}

      {/* Header / Barra superior */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a href="#inicio" className="focus:outline-none">
            <CruzAzulLogo compact />
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition hover:text-cruz-900"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={() => {
                const guardia = sanatorioData.servicios.find((s) => s.esUrgencia);
                if (guardia) setSelectedItem({ kind: 'servicio', data: guardia });
              }}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-urgencia-600/30 bg-urgencia-50 px-3.5 text-xs font-semibold text-urgencia-700 transition hover:bg-urgencia-600 hover:text-white cursor-pointer"
            >
              <Ambulance className="h-4 w-4" />
              Urgencias 24 hs
            </button>
            <button
              type="button"
              onClick={handleTurnosAction}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-cruz-900 px-4 text-xs font-semibold text-white shadow-sm transition hover:bg-cruz-800 cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" />
              Turnos / WhatsApp
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-50 md:hidden cursor-pointer"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Menú móvil */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg md:hidden">
            <nav className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-cruz-50 hover:text-cruz-900"
                >
                  {link.label}
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </a>
              ))}
            </nav>
            <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  const guardia = sanatorioData.servicios.find((s) => s.esUrgencia);
                  if (guardia) setSelectedItem({ kind: 'servicio', data: guardia });
                }}
                className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-urgencia-600 px-4 text-sm font-semibold text-white"
              >
                <Ambulance className="h-4 w-4" />
                Urgencias · Guardia 24 hs
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleTurnosAction();
                }}
                className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-cruz-900 px-4 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Pedir turno / WhatsApp
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="inicio">
        {/* Hero */}
        <section className="relative overflow-hidden bg-white border-b border-slate-200/70">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(19,81,163,0.08),transparent_48%),radial-gradient(circle_at_10%_90%,rgba(220,233,250,0.45),transparent_42%)]"
            aria-hidden="true"
          />

          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cruz-100 bg-cruz-50 px-3 py-1.5 text-xs font-semibold text-cruz-900">
                <MapPin className="h-3.5 w-3.5 text-cruz-700" />
                {sanatorioData.ubicacion.direccionPrincipal} / {sanatorioData.ubicacion.alturaAlternativa} ·{' '}
                {sanatorioData.institucion.ciudad}, {sanatorioData.institucion.provincia}
              </div>

              <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] text-cruz-950 sm:text-4xl lg:text-[46px]">
                {sanatorioData.institucion.heroTitulo}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
                {sanatorioData.institucion.heroSubtitulo}
              </p>

              {/* CTAs principales */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleTurnosAction}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-wa-600 px-6 text-sm font-semibold text-white shadow-sm shadow-wa-600/25 transition hover:bg-wa-700 cursor-pointer"
                >
                  <MessageCircle className="h-5 w-5" />
                  Pedir turno / WhatsApp
                </button>
                <a
                  href="#especialidades"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 text-sm font-semibold text-cruz-950 transition hover:border-cruz-700/40 hover:bg-cruz-50"
                >
                  Ver especialidades
                  <ArrowRight className="h-4 w-4 text-cruz-700" />
                </a>
              </div>

              {/* Trust Strip */}
              <div className="mt-9 grid grid-cols-1 gap-3 border-t border-slate-200/80 pt-6 sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-urgencia-50 text-urgencia-600">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Guardia 24 hs</p>
                    <p className="text-[11px] text-slate-500">Todos los días del año</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cruz-50 text-cruz-700">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Alta complejidad</p>
                    <p className="text-[11px] text-slate-500">Internación y UTI</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cruz-50 text-cruz-700">
                    <Stethoscope className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      +{sanatorioData.especialidades.length} áreas médicas
                    </p>
                    <p className="text-[11px] text-slate-500">Consultorios externos</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel visual derecho */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-cruz-950 shadow-xl shadow-cruz-900/10 aspect-[4/3]">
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
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-cruz-950/65 to-transparent" />
                </div>

                {/* Tarjeta flotante de acceso rápido */}
                <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg shadow-cruz-900/8 sm:absolute sm:bottom-5 sm:left-5 sm:right-5 sm:mt-0 sm:bg-white/95 sm:backdrop-blur-md">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cruz-900 text-white">
                        <Phone className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Línea de referencia
                          </p>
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
                          className="inline-flex min-h-[42px] flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-lg bg-cruz-900 px-3.5 text-xs font-semibold text-white transition hover:bg-cruz-800"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          Llamar
                        </a>
                      )}
                      <a
                        href="#ubicacion"
                        className="inline-flex min-h-[42px] flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                      >
                        <MapPin className="h-3.5 w-3.5 text-cruz-700" />
                        Cómo llegar
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              {!heroImgFailed && (
                <p className="mt-2 text-right text-[11px] text-slate-400">
                  Imagen ilustrativa de prototipo · En la versión final se reemplaza por fotos reales del sanatorio.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Servicios Principales */}
        <section id="servicios" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-cruz-700">
              Servicios sanatoriales
            </span>
            <h2 className="mt-2 text-2xl font-bold text-cruz-950 sm:text-3xl">
              Cobertura integral en el centro de Villa María
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Seleccioná cualquier servicio para ver el horario estimado y el canal de contacto directo correspondiente.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sanatorioData.servicios.map((servicio) => {
              const Icon = SERVICE_ICONS[servicio.icono];
              const isUrgencia = Boolean(servicio.esUrgencia);

              return (
                <button
                  key={servicio.id}
                  type="button"
                  onClick={() => setSelectedItem({ kind: 'servicio', data: servicio })}
                  className={`group flex flex-col justify-between rounded-2xl p-5 text-left transition-all cursor-pointer ${
                    isUrgencia
                      ? 'border border-urgencia-600/30 bg-gradient-to-br from-urgencia-50 via-white to-white shadow-sm hover:border-urgencia-600/55 hover:shadow-md sm:col-span-2 lg:col-span-1'
                      : 'card-institucional'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                          isUrgencia
                            ? 'bg-urgencia-600 text-white'
                            : 'bg-cruz-50 text-cruz-700 group-hover:bg-cruz-900 group-hover:text-white'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <StatusBadge
                        estado={servicio.estado}
                        customLabel={
                          isUrgencia ? '24 hs' : servicio.estado === 'confirmado' ? 'Base confirmada' : 'A confirmar'
                        }
                      />
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-cruz-950">{servicio.nombre}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {servicio.resumen}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-slate-500">
                      <Clock className="h-3.5 w-3.5 shrink-0" />
                      {servicio.horario}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold transition group-hover:translate-x-0.5 ${
                        isUrgencia ? 'text-urgencia-700' : 'text-cruz-700'
                      }`}
                    >
                      Contacto
                      <ChevronRight className="h-3.5 w-3.5" />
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
          className="border-y border-slate-200/80 bg-white py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-cruz-700">
                  Especialidades y consultorios
                </span>
                <h2 className="mt-2 text-2xl font-bold text-cruz-950 sm:text-3xl">
                  Encontrá la especialidad y su canal directo
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Al tocar cualquier especialidad se abre el contacto directo y un mensaje de WhatsApp listo para turnos o bot automático.
                </p>
              </div>

              {/* Buscador */}
              <div className="relative w-full lg:max-w-xs">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={searchEspecialidad}
                  onChange={(e) => setSearchEspecialidad(e.target.value)}
                  placeholder="Buscar especialidad (ej. Cardiología)..."
                  className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-cruz-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cruz-700/15"
                />
              </div>
            </div>

            {/* Filtros por categoría */}
            <div className="mt-7 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {sanatorioData.categoriasEspecialidades.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`min-h-[40px] shrink-0 rounded-full px-4 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-cruz-900 text-white shadow-sm'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-cruz-700/30 hover:bg-cruz-50 hover:text-cruz-900'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Grilla de especialidades */}
            {especialidadesFiltradas.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
                <p className="text-sm font-semibold text-slate-700">
                  No encontramos especialidades para “{searchEspecialidad}”.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchEspecialidad('');
                    setSelectedCategory('Todas');
                  }}
                  className="mt-3 text-xs font-semibold text-cruz-700 underline underline-offset-2 cursor-pointer"
                >
                  Mostrar todas las especialidades
                </button>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {especialidadesFiltradas.map((esp) => (
                  <button
                    key={esp.id}
                    type="button"
                    onClick={() => setSelectedItem({ kind: 'especialidad', data: esp })}
                    className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 text-left transition hover:border-cruz-700/35 hover:bg-white hover:shadow-md hover:shadow-cruz-900/6 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-cruz-700/90">
                          {esp.categoria}
                        </span>
                        <span
                          className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                            esp.estado === 'confirmado' ? 'bg-emerald-500' : 'bg-amber-400'
                          }`}
                          title={
                            esp.estado === 'confirmado'
                              ? 'Confirmado en registros públicos'
                              : 'A confirmar con administración'
                          }
                        />
                      </div>
                      <h3 className="mt-1.5 text-[15px] font-bold text-cruz-950 group-hover:text-cruz-700">
                        {esp.nombre}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {esp.descripcion}
                      </p>
                    </div>
                    <div className="mt-3.5 flex items-center justify-between text-[11px] font-semibold text-cruz-800">
                      <span className="inline-flex items-center gap-1 text-wa-700">
                        <MessageCircle className="h-3.5 w-3.5" />
                        Ver contacto
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-cruz-700" />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Leyenda discreta */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Mención sólida en cartillas públicas
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Staff, días y horarios a confirmar con administración
              </span>
            </div>
          </div>
        </section>

        {/* Obras Sociales y Prepagas */}
        <section id="coberturas" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-cruz-700">
                Coberturas médicas
              </span>
              <h2 className="mt-2 text-2xl font-bold text-cruz-950 sm:text-3xl">
                Obras sociales y prepagas de referencia
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Coberturas mencionadas públicamente en cartillas de Villa María. Recomendamos validar el plan vigente y si requiere autorización previa.
              </p>
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchObraSocial}
                onChange={(e) => setSearchObraSocial(e.target.value)}
                placeholder="Buscá tu obra social..."
                className="min-h-[46px] w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-cruz-700 focus:outline-none focus:ring-2 focus:ring-cruz-700/15"
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {obrasSocialesFiltradas.map((os) => (
              <div
                key={os.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-cruz-900/4"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-md bg-cruz-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-cruz-800">
                    {os.tipo}
                  </span>
                  <StatusBadge estado={os.estado} customLabel="Confirmar plan" />
                </div>
                <h3 className="mt-2.5 text-base font-bold text-cruz-950">{os.nombre}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{os.alcance}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/75 p-4 text-xs text-amber-900">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <p className="leading-relaxed">
              <span className="font-semibold">Importante:</span> los convenios con obras sociales y prepagas (como OSDE, APROSS, PAMI, Federada, Unimed, OSSEG u otras) pueden actualizarse. Si tu cobertura no figura en esta lista, consultá directamente con administración.
            </p>
          </div>
        </section>

        {/* Ubicación y Horarios */}
        <section
          id="ubicacion"
          className="border-t border-slate-200/80 bg-white py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-cruz-700">
                Ubicación y horarios
              </span>
              <h2 className="mt-2 text-2xl font-bold text-cruz-950 sm:text-3xl">
                Cómo llegar a nuestra sede
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Info de dirección y horarios */}
              <div className="space-y-5 lg:col-span-5">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cruz-900 text-white">
                        <MapPin className="h-5 w-5" />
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
                  <p className="mt-1 text-xs text-slate-500">
                    {sanatorioData.ubicacion.notaAltura}
                  </p>

                  <a
                    href={sanatorioData.ubicacion.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-cruz-900 px-4 text-sm font-semibold text-white transition hover:bg-cruz-800"
                  >
                    <MapPin className="h-4 w-4" />
                    Abrir en Google Maps
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                  </a>
                </div>

                {/* Horarios */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <Clock className="h-4 w-4 text-cruz-700" />
                    <h3 className="text-sm font-bold text-cruz-950">
                      Horarios de atención
                    </h3>
                  </div>
                  <ul className="divide-y divide-slate-100">
                    {sanatorioData.horarios.map((h) => (
                      <li key={h.id} className="flex items-start justify-between gap-3 py-3 first:pt-1 last:pb-0">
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

              {/* Mapa embebido */}
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm h-[360px] lg:h-full lg:min-h-[440px]">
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
        <section id="contacto" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-cruz-950 via-cruz-900 to-cruz-800 p-6 text-white shadow-xl shadow-cruz-950/15 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center rounded-full bg-white/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cruz-100">
                  Canales de contacto
                </span>
                <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                  Comunicación clara, sin teléfonos rotos
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-cruz-100/90">
                  Esta propuesta centraliza los canales en un único archivo de configuración para que el sanatorio actualice cualquier número o WhatsApp en minutos y evite derivar pacientes a líneas fuera de servicio.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <button
                    type="button"
                    onClick={handleTurnosAction}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-wa-600 px-5 text-sm font-semibold text-white transition hover:bg-wa-700 cursor-pointer"
                  >
                    <MessageCircle className="h-4.5 w-4.5" />
                    {waUrlPrincipal ? 'Escribir por WhatsApp' : 'Ver canal de WhatsApp (pendiente)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setValidationOpen(true)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/18 cursor-pointer"
                  >
                    <ClipboardCheck className="h-4 w-4" />
                    Ver checklist de validación
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-white/8 p-4 ring-1 ring-white/15 backdrop-blur-sm sm:p-5">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white">
                      Teléfonos publicados en registros públicos
                    </h3>
                    <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                      Todos a verificar antes de publicar
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {sanatorioData.telefonosDirectorio.map((tel) => {
                      const telHref = buildTelUrl(tel.valor);
                      return (
                        <a
                          key={tel.id}
                          href={telHref ?? undefined}
                          className="group flex flex-col justify-between rounded-xl border border-white/12 bg-white/10 p-3.5 transition hover:bg-white/16"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-medium text-cruz-100/85">
                              {tel.titulo}
                            </span>
                            <Phone className="h-3.5 w-3.5 shrink-0 text-cruz-100/70 transition group-hover:text-white" />
                          </div>
                          <p className="mt-1.5 text-lg font-bold tracking-tight text-white tabular-nums">
                            {tel.etiqueta}
                          </p>
                          <p className="mt-1 text-[11px] text-cruz-100/70">
                            Fuente: {tel.fuente}
                          </p>
                        </a>
                      );
                    })}
                  </div>

                  <p className="mt-4 text-[11px] leading-relaxed text-cruz-100/80">
                    * El correo <span className="font-mono text-white/95">autorizaciones@cruzazulsalud.com.ar</span> encontrado en directorios de terceros no se incluye como oficial porque ese dominio corresponde a Cruz Azul Salud (Rosario, Santa Fe).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <CruzAzulLogo />
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-600">
                {sanatorioData.institucion.clasificacion} en {sanatorioData.institucion.ciudad}, {sanatorioData.institucion.provincia}.
              </p>
              <p className="mt-3 text-xs text-slate-500">
                {sanatorioData.institucion.notaRedes}
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Secciones
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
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
              <div className="mt-3 space-y-2 text-xs text-slate-600">
                <p className="font-medium text-slate-800">
                  {sanatorioData.ubicacion.direccionPrincipal} / {sanatorioData.ubicacion.alturaAlternativa} ({sanatorioData.ubicacion.codigoPostal})
                </p>
                <p>{sanatorioData.ubicacion.entreCalles}</p>
                <p>{sanatorioData.ubicacion.localidad}</p>
                <p className="pt-1 tabular-nums">
                  Líneas a verificar: {central1.etiqueta} · {sanatorioData.contactos.centralTelefonica2.etiqueta}
                </p>
                <p className="text-[11px] text-slate-500">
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
              <ClipboardCheck className="h-3.5 w-3.5" />
              Ficha de validación
            </button>
          </div>
        </div>
      </footer>

      {/* Barra inferior fija en móvil para contacto en 1 toque */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-3 py-2.5 backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          {telUrlPrincipal && (
            <a
              href={telUrlPrincipal}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-cruz-900 px-3 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" />
              Llamar
            </a>
          )}
          <button
            type="button"
            onClick={handleTurnosAction}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-wa-600 px-3 text-sm font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </button>
        </div>
      </div>

      {/* Drawers y Modals */}
      <DetailDrawer selected={selectedItem} onClose={() => setSelectedItem(null)} />
      <ValidationModal open={validationOpen} onClose={() => setValidationOpen(false)} />
    </div>
  );
}
