import React, { useMemo, useState } from 'react';
import {
  Ambulance,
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
  Stethoscope,
  X,
} from 'lucide-react';
import {
  buildTelUrl,
  buildWhatsAppUrl,
  sanatorioData,
  type CategoriaEspecialidad,
  type Especialidad,
  type IconoServicio,
} from './data/sanatorio';
import { CruzAzulLogo } from './components/CruzAzulLogo';
import { SectionHeader } from './components/SectionHeader';
import { DetailDrawer, type SelectedDrawerItem } from './components/DetailDrawer';
import { SpecialtyModal } from './components/SpecialtyModal';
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
  { href: '#ubicacion', label: 'Cómo llegar' },
  { href: '#turnos', label: 'Turnos' },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | CategoriaEspecialidad>('Todas');
  const [searchEspecialidad, setSearchEspecialidad] = useState('');
  const [searchObraSocial, setSearchObraSocial] = useState('');
  const [drawerItem, setDrawerItem] = useState<SelectedDrawerItem>(null);
  const [selectedSpecialty, setSelectedSpecialty] = useState<Especialidad | null>(null);
  const [validationOpen, setValidationOpen] = useState(false);
  const [copiadoTelId, setCopiadoTelId] = useState<string | null>(null);

  const whatsappPrincipal = sanatorioData.contactos.whatsappTurnos;
  const waUrlPrincipal = buildWhatsAppUrl(whatsappPrincipal.valor, whatsappPrincipal.mensajeBase);

  const guardiaServicio = sanatorioData.servicios.find((s) => s.esUrgencia);
  const otrosServicios = sanatorioData.servicios.filter((s) => !s.esUrgencia);

  const especialidadesFiltradas = useMemo(() => {
    const query = searchEspecialidad.trim().toLowerCase();
    return sanatorioData.especialidades.filter((esp) => {
      const matchCategoria = selectedCategory === 'Todas' || esp.categoria === selectedCategory;
      const matchTexto =
        !query ||
        esp.nombre.toLowerCase().includes(query) ||
        esp.categoria.toLowerCase().includes(query);
      return matchCategoria && matchTexto;
    });
  }, [selectedCategory, searchEspecialidad]);

  const obrasSocialesFiltradas = useMemo(() => {
    const query = searchObraSocial.trim().toLowerCase();
    return sanatorioData.obrasSociales.filter(
      (os) =>
        !query ||
        os.nombre.toLowerCase().includes(query) ||
        os.tipo.toLowerCase().includes(query)
    );
  }, [searchObraSocial]);

  const handleTurnosAction = () => {
    if (waUrlPrincipal) {
      window.open(waUrlPrincipal, '_blank', 'noopener,noreferrer');
      return;
    }
    setDrawerItem({ kind: 'turnos' });
  };

  const handleGuardiaAction = () => {
    if (guardiaServicio) {
      setDrawerItem({ kind: 'servicio', data: guardiaServicio });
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

  return (
    <div className="min-h-screen bg-[var(--color-band-a)] pb-24 text-slate-900 md:pb-0">
      {/* Aviso sobrio de prototipo (sin ruido visual) */}
      {sanatorioData.metaDemo.esPrototipo && (
        <div className="border-b border-white/15 bg-cruz-950 text-cruz-100">
          <div className="section-container flex min-h-[38px] flex-wrap items-center justify-between gap-2 py-1.5 text-xs sm:text-sm">
            <span>Prototipo web · Teléfonos y horarios sujetos a confirmación.</span>
            <button
              type="button"
              onClick={() => setValidationOpen(true)}
              className="inline-flex shrink-0 items-center gap-1.5 font-bold text-white underline underline-offset-4 hover:text-cruz-100 cursor-pointer"
            >
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              Datos a confirmar
            </button>
          </div>
        </div>
      )}

      {/* Header institucional plano y firme */}
      <header className="sticky top-0 z-40 border-b-2 border-cruz-900/15 bg-[var(--color-band-header)]">
        <div className="section-container flex h-[74px] items-center justify-between gap-4">
          <a href="#inicio" className="rounded">
            <CruzAzulLogo size="sm" />
          </a>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="border-b-2 border-transparent py-1 text-base font-bold text-cruz-950 transition-colors hover:border-cruz-700 hover:text-cruz-700"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleTurnosAction}
              className="btn-base btn-md btn-whatsapp hidden sm:inline-flex"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Sacar turno
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded border-2 border-cruz-900/25 bg-[#f8fafd] text-cruz-950 hover:bg-white lg:hidden cursor-pointer"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Menú desplegable móvil y tablet */}
        {mobileMenuOpen && (
          <nav
            className="border-t border-cruz-200 bg-[#f8fafd] lg:hidden"
            aria-label="Navegación móvil"
          >
            <div className="section-container divide-y divide-cruz-200">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[52px] items-center justify-between text-base font-bold text-cruz-950 hover:text-cruz-700"
                >
                  {link.label}
                  <ChevronRight className="h-5 w-5 text-cruz-700" aria-hidden="true" />
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="inicio">
        {/* HERO sólido azul institucional + AMBAS FOTOS REALES de fachada (sin gradientes decorativos ni pills) */}
        <section className="bg-cruz-900 text-white">
          <div className="section-container grid grid-cols-1 items-center gap-8 py-10 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:py-14">
            <div className="lg:col-span-5">
              <p className="text-sm font-bold uppercase tracking-wider text-cruz-200">
                Villa María, Córdoba
              </p>

              <h1 className="mt-2 text-4xl font-bold leading-[1.08] text-white sm:text-5xl">
                Sanatorio Cruz Azul
              </h1>

              <p className="mt-4 text-lg leading-relaxed text-cruz-100">
                Guardia 24 hs, internación y consultorios externos en{' '}
                <strong className="font-bold text-white">
                  {sanatorioData.ubicacion.direccionPrincipal} / {sanatorioData.ubicacion.alturaAlternativa}
                </strong>
                .
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <button
                  type="button"
                  onClick={handleTurnosAction}
                  className="btn-base btn-lg btn-whatsapp"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Sacar turno
                </button>
                <a
                  href={sanatorioData.ubicacion.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base btn-lg btn-on-dark"
                >
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                  Cómo llegar
                </a>
              </div>
            </div>

            {/* Fachada real — ambas fotos amplias, marcos sobrios */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-12 items-end gap-3 sm:gap-4">
                <figure className="col-span-7 overflow-hidden rounded-lg border-2 border-white/25 bg-cruz-950">
                  <img
                    src="/fachada-2.jpg"
                    alt="Fachada principal del Sanatorio Cruz Azul en calle San Juan, Villa María"
                    className="aspect-[3/4] h-full w-full object-cover object-top"
                  />
                </figure>
                <figure className="col-span-5 overflow-hidden rounded-lg border-2 border-white/25 bg-cruz-950">
                  <img
                    src="/fachada-1.jpg"
                    alt="Ingreso y placa identificatoria del Sanatorio Cruz Azul"
                    className="aspect-[2/3] h-full w-full object-cover object-center"
                  />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Enrutador de tareas frecuentes (patrón NHS / Hospital Italiano) */}
        <section
          aria-label="Accesos rápidos"
          className="border-b border-cruz-200 bg-[var(--color-band-rail)]"
        >
          <div className="section-container py-5">
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-cruz-200 bg-cruz-200 sm:grid-cols-2 lg:grid-cols-4">
              <button
                type="button"
                onClick={handleGuardiaAction}
                className="flex min-h-[68px] items-center justify-between gap-3 border-l-4 border-urgencia-700 bg-[#f8fafd] px-4 py-3 text-left transition-colors hover:bg-urgencia-50 cursor-pointer"
              >
                <div>
                  <span className="block text-base font-bold text-urgencia-800">
                    Guardia 24 hs
                  </span>
                  <span className="block text-sm text-slate-700">Urgencias médicas</span>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-urgencia-700" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleTurnosAction}
                className="flex min-h-[68px] items-center justify-between gap-3 border-l-4 border-wa-600 bg-[#f8fafd] px-4 py-3 text-left transition-colors hover:bg-wa-50 cursor-pointer"
              >
                <div>
                  <span className="block text-base font-bold text-cruz-950">
                    Sacar turno
                  </span>
                  <span className="block text-sm text-slate-700">Teléfonos y consultas</span>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-wa-700" aria-hidden="true" />
              </button>

              <a
                href="#especialidades"
                className="flex min-h-[68px] items-center justify-between gap-3 border-l-4 border-cruz-700 bg-[#f8fafd] px-4 py-3 transition-colors hover:bg-white"
              >
                <div>
                  <span className="block text-base font-bold text-cruz-950">
                    Especialidades
                  </span>
                  <span className="block text-sm text-slate-700">Qué áreas atienden</span>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-cruz-700" aria-hidden="true" />
              </a>

              <a
                href="#ubicacion"
                className="flex min-h-[68px] items-center justify-between gap-3 border-l-4 border-cruz-900 bg-[#f8fafd] px-4 py-3 transition-colors hover:bg-white"
              >
                <div>
                  <span className="block text-base font-bold text-cruz-950">
                    Cómo llegar
                  </span>
                  <span className="block text-sm text-slate-700">Mapa y horarios</span>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-cruz-900" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* SERVICIOS — Directorio clínico estructurado en 2 columnas (sin triplet cards SaaS) */}
        <section id="servicios" className="bg-[var(--color-band-a)] section-y">
          <div className="section-container">
            <SectionHeader title="Servicios" />

            {/* Alerta de Guardia estilo NHS Care Card */}
            {guardiaServicio && (
              <div className="care-card-urgent mb-6 overflow-hidden">
                <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="flex items-start gap-4">
                    <Ambulance
                      className="mt-1 h-7 w-7 shrink-0 text-urgencia-700"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-urgencia-800 sm:text-2xl">
                        {guardiaServicio.nombre}
                      </h3>
                      <p className="mt-1 max-w-2xl text-base text-slate-800">
                        {guardiaServicio.resumen}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleGuardiaAction}
                    className="btn-base btn-md btn-urgency shrink-0 self-start sm:self-center"
                  >
                    Ver guardia
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* Directorio limpio en tabla/lista de 2 columnas con divisores */}
            <div className="overflow-hidden rounded-lg border border-cruz-200 bg-[#f8fafd]">
              <div className="grid grid-cols-1 md:grid-cols-2 md:divide-x md:divide-cruz-200">
                <div className="divide-y divide-cruz-200 border-b border-cruz-200 md:border-b-0">
                  {otrosServicios.slice(0, 3).map((servicio) => {
                    const Icon = SERVICE_ICONS[servicio.icono];
                    return (
                      <button
                        key={servicio.id}
                        type="button"
                        onClick={() => setDrawerItem({ kind: 'servicio', data: servicio })}
                        className="directory-row"
                      >
                        <div className="flex items-start gap-3.5">
                          <Icon
                            className="mt-1 h-6 w-6 shrink-0 text-cruz-800"
                            aria-hidden="true"
                          />
                          <div>
                            <h3 className="text-lg font-bold text-cruz-950">
                              {servicio.nombre}
                            </h3>
                            <p className="mt-1 text-base leading-relaxed text-slate-700">
                              {servicio.resumen}
                            </p>
                          </div>
                        </div>
                        <ChevronRight
                          className="mt-1.5 h-5 w-5 shrink-0 text-cruz-700"
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="divide-y divide-cruz-200">
                  {otrosServicios.slice(3).map((servicio) => {
                    const Icon = SERVICE_ICONS[servicio.icono];
                    return (
                      <button
                        key={servicio.id}
                        type="button"
                        onClick={() => setDrawerItem({ kind: 'servicio', data: servicio })}
                        className="directory-row"
                      >
                        <div className="flex items-start gap-3.5">
                          <Icon
                            className="mt-1 h-6 w-6 shrink-0 text-cruz-800"
                            aria-hidden="true"
                          />
                          <div>
                            <h3 className="text-lg font-bold text-cruz-950">
                              {servicio.nombre}
                            </h3>
                            <p className="mt-1 text-base leading-relaxed text-slate-700">
                              {servicio.resumen}
                            </p>
                          </div>
                        </div>
                        <ChevronRight
                          className="mt-1.5 h-5 w-5 shrink-0 text-cruz-700"
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ESPECIALIDADES — Índice clínico con pestañas planas y detalle breve al tocar */}
        <section
          id="especialidades"
          className="border-y border-cruz-200 bg-[var(--color-band-b)] section-y"
        >
          <div className="section-container">
            <SectionHeader
              title="Especialidades"
              description="Seleccioná un área para ver brevemente qué atiende."
              action={
                <div className="relative w-full">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-600"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchEspecialidad}
                    onChange={(e) => setSearchEspecialidad(e.target.value)}
                    placeholder="Buscar especialidad..."
                    aria-label="Buscar especialidad"
                    className="input-field"
                  />
                </div>
              }
            />

            {/* Pestañas planas con borde inferior (sin burbujas) */}
            <div
              className="no-scrollbar mb-5 flex gap-1 overflow-x-auto border-b border-cruz-200"
              role="group"
              aria-label="Categorías de especialidades"
            >
              {sanatorioData.categoriasEspecialidades.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={active}
                    className={`tab-flat ${
                      active
                        ? 'border-cruz-900 text-cruz-950'
                        : 'border-transparent text-cruz-800/80 hover:border-cruz-200 hover:text-cruz-950'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {especialidadesFiltradas.length === 0 ? (
              <div className="panel-flat p-8 text-center">
                <p className="text-lg font-bold text-cruz-950">
                  No encontramos “{searchEspecialidad}”.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchEspecialidad('');
                    setSelectedCategory('Todas');
                  }}
                  className="btn-base btn-md btn-secondary mt-4"
                >
                  Mostrar todas
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-cruz-200 bg-cruz-200 sm:grid-cols-2 lg:grid-cols-3">
                {especialidadesFiltradas.map((esp) => (
                  <button
                    key={esp.id}
                    type="button"
                    onClick={() => setSelectedSpecialty(esp)}
                    className="flex min-h-[68px] items-center justify-between gap-3 bg-[#f8fafd] px-4 py-3.5 text-left transition-colors hover:bg-white cursor-pointer"
                  >
                    <div className="min-w-0">
                      <span className="block text-base font-bold text-cruz-950">
                        {esp.nombre}
                      </span>
                      <span className="block text-xs font-medium text-cruz-700">
                        {esp.categoria}
                      </span>
                    </div>
                    <ChevronRight
                      className="h-5 w-5 shrink-0 text-cruz-700"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* OBRAS SOCIALES — Tabla tipográfica clara y sin ruido */}
        <section id="obras-sociales" className="bg-[var(--color-band-a)] section-y">
          <div className="section-container">
            <SectionHeader
              title="Obras sociales"
              action={
                <div className="relative w-full">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-600"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchObraSocial}
                    onChange={(e) => setSearchObraSocial(e.target.value)}
                    placeholder="Buscar obra social..."
                    aria-label="Buscar obra social"
                    className="input-field"
                  />
                </div>
              }
            />

            {obrasSocialesFiltradas.length === 0 ? (
              <div className="panel-flat p-8 text-center">
                <p className="text-lg font-bold text-cruz-950">
                  No encontramos “{searchObraSocial}” en esta lista.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSearchObraSocial('')}
                    className="btn-base btn-md btn-secondary"
                  >
                    Ver todas
                  </button>
                  <button
                    type="button"
                    onClick={handleTurnosAction}
                    className="btn-base btn-md btn-primary"
                  >
                    Consultar
                  </button>
                </div>
              </div>
            ) : (
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-cruz-200 bg-cruz-200 sm:grid-cols-4">
                {obrasSocialesFiltradas.map((os) => (
                  <div key={os.id} className="bg-[#f8fafd] px-5 py-4">
                    <dt className="text-lg font-bold text-cruz-950">{os.nombre}</dt>
                    <dd className="mt-0.5 text-sm text-slate-700">{os.tipo}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="notice-amber mt-5">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
              <p>
                Convenios y planes sujetos a confirmación con administración antes de concurrir.
              </p>
            </div>
          </div>
        </section>

        {/* CÓMO LLEGAR — Dirección, tabla real de horarios y mapa */}
        <section
          id="ubicacion"
          className="border-t border-cruz-200 bg-[var(--color-band-b)] section-y"
        >
          <div className="section-container">
            <SectionHeader title="Cómo llegar" />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-5">
                <div className="panel-flat border-l-4 border-l-cruz-900 p-5">
                  <p className="text-2xl font-bold leading-snug text-cruz-950">
                    {sanatorioData.ubicacion.direccionPrincipal} / {sanatorioData.ubicacion.alturaAlternativa}
                  </p>
                  <p className="mt-1 text-base text-slate-800">
                    {sanatorioData.ubicacion.entreCalles}
                  </p>
                  <p className="text-base text-slate-700">
                    {sanatorioData.ubicacion.localidad} · CP {sanatorioData.ubicacion.codigoPostal}
                  </p>

                  <a
                    href={sanatorioData.ubicacion.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-base btn-lg btn-primary mt-5 w-full"
                  >
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                    Abrir en Google Maps
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="panel-flat overflow-hidden">
                  <h3 className="flex items-center gap-2 border-b border-cruz-200 bg-cruz-100/70 px-5 py-3 text-base font-bold text-cruz-950">
                    <Clock className="h-5 w-5 text-cruz-800" aria-hidden="true" />
                    Horarios
                  </h3>
                  <dl className="divide-y divide-cruz-200">
                    {sanatorioData.horarios.map((h) => (
                      <div key={h.id} className="px-5 py-3.5">
                        <dt className="text-base font-bold text-cruz-950">{h.area}</dt>
                        <dd className="mt-0.5 text-sm text-slate-700">{h.detalle}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="h-[380px] overflow-hidden rounded-lg border-2 border-cruz-200 bg-[#f8fafd] lg:h-full lg:min-h-[460px]">
                  <iframe
                    title="Mapa — Sanatorio Cruz Azul, Villa María"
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

        {/* SACAR TURNO / TELÉFONOS — Bloque azul sólido + directorio blanco de altísimo contraste (cero glassmorphism) */}
        <section id="turnos" className="bg-cruz-900 section-y text-white">
          <div className="section-container">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <h2 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
                  Sacar turno
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-cruz-100">
                  Llamá por teléfono o iniciá una consulta para turnos.
                </p>

                <div className="mt-7 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={handleTurnosAction}
                    className="btn-base btn-lg btn-whatsapp w-full sm:w-auto"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    {waUrlPrincipal ? 'Escribir por WhatsApp' : 'Ver opciones de turno'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setValidationOpen(true)}
                    className="btn-base btn-md btn-on-dark w-full sm:w-auto"
                  >
                    <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                    Ver datos a confirmar
                  </button>
                </div>
              </div>

              {/* Directorio telefónico blanco sobre fondo oscuro = máxima legibilidad (7:1+) */}
              <div className="overflow-hidden rounded-lg border-2 border-white/20 bg-[#f8fafd] text-slate-900 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cruz-200 bg-cruz-100 px-5 py-3.5">
                  <h3 className="text-base font-bold text-cruz-950">
                    Teléfonos registrados
                  </h3>
                  <span className="rounded border border-amber-600/40 bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-950">
                    Todos a verificar
                  </span>
                </div>

                <ul className="divide-y divide-cruz-200">
                  {sanatorioData.telefonosDirectorio.map((tel) => {
                    const telHref = buildTelUrl(tel.valor);
                    const isCopied = copiadoTelId === tel.id;
                    return (
                      <li
                        key={tel.id}
                        className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-700">
                            {tel.titulo}
                          </p>
                          <p className="text-2xl font-bold tracking-tight text-cruz-950 tabular-nums">
                            {tel.etiqueta}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          {telHref && (
                            <a href={telHref} className="btn-base btn-md btn-primary flex-1 sm:flex-initial">
                              <Phone className="h-4 w-4" aria-hidden="true" />
                              Llamar
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => copiarTelefono(tel.id, tel.etiqueta ?? '')}
                            className="btn-base btn-md btn-secondary"
                            aria-label={`Copiar ${tel.etiqueta ?? 'teléfono'}`}
                          >
                            {isCopied ? (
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
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer sólido azul marino */}
      <footer className="border-t border-white/15 bg-cruz-950 text-cruz-100">
        <div className="section-container py-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <CruzAzulLogo inverted />

            <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-cruz-100">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="hover:text-white hover:underline">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-cruz-100/85 sm:flex-row sm:items-center sm:justify-between sm:text-sm">
            <p>
              Prototipo comercial basado en información pública · No reemplaza los canales oficiales del sanatorio.
            </p>
            <button
              type="button"
              onClick={() => setValidationOpen(true)}
              className="inline-flex shrink-0 items-center gap-1.5 font-bold text-white underline underline-offset-4 hover:text-cruz-100 cursor-pointer"
            >
              Datos a confirmar
            </button>
          </div>
        </div>
      </footer>

      {/* Barra inferior fija en móvil */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-cruz-200 bg-[var(--color-band-header)] px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={sanatorioData.ubicacion.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-base btn-md btn-primary"
          >
            <MapPin className="h-5 w-5" aria-hidden="true" />
            Cómo llegar
          </a>
          <button
            type="button"
            onClick={handleTurnosAction}
            className="btn-base btn-md btn-whatsapp"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Sacar turno
          </button>
        </div>
      </div>

      <DetailDrawer selected={drawerItem} onClose={() => setDrawerItem(null)} />
      <SpecialtyModal
        especialidad={selectedSpecialty}
        onClose={() => setSelectedSpecialty(null)}
        onOpenTurnos={handleTurnosAction}
      />
      <ValidationModal open={validationOpen} onClose={() => setValidationOpen(false)} />
    </div>
  );
}
