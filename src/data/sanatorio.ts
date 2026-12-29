/**
 * ============================================================================
 * ARCHIVO ÚNICO DE CONFIGURACIÓN — SANATORIO CRUZ AZUL (VILLA MARÍA)
 * ============================================================================
 *
 * Todos los datos del sitio (teléfonos, WhatsApp, horarios, servicios,
 * especialidades, obras sociales y dirección) se administran desde este archivo.
 *
 * Cómo actualizar un dato en segundos:
 * 1. Para activar el WhatsApp real de turnos, reemplazá `valor` en `contactos.whatsappTurnos`
 *    por el número con código de país (ej. "549353XXXXXXX") y cambiá `estado` a "confirmado".
 * 2. Para confirmar o corregir un teléfono fijo, editá su `etiqueta`, `valor` y `estado`.
 * 3. Para agregar o quitar una especialidad, modificá la lista `especialidades`.
 * 4. Cualquier elemento marcado como "a_verificar" o "pendiente_admin" muestra
 *    automáticamente un aviso discreto en el prototipo para validarlo en la reunión.
 */

export type EstadoDato = 'confirmado' | 'a_verificar' | 'pendiente_admin';

export type TipoContacto = 'telefono' | 'whatsapp' | 'email' | 'presencial';

export type CategoriaEspecialidad =
  | 'Atención General'
  | 'Clínicas'
  | 'Quirúrgicas'
  | 'Materno-Infantil'
  | 'Diagnóstico y Apoyo';

export type IconoServicio =
  | 'ambulance'
  | 'bed'
  | 'heart-pulse'
  | 'scissors'
  | 'scan'
  | 'flask'
  | 'stethoscope';

export interface ContactoCanal {
  id: string;
  titulo: string;
  tipo: TipoContacto;
  /** Texto visible al usuario (ej. "(0353) 452-7174"). Null si aún no fue provisto. */
  etiqueta: string | null;
  /** Valor accionable para tel: / wa.me / mailto:. Null si aún no está habilitado. */
  valor: string | null;
  estado: EstadoDato;
  fuente?: string;
  notaValidacion?: string;
  horario?: string;
  mensajeBase?: string;
}

export interface Servicio {
  id: string;
  nombre: string;
  resumen: string;
  descripcion: string;
  icono: IconoServicio;
  destacado?: boolean;
  esUrgencia?: boolean;
  horario: string;
  horarioEstado: EstadoDato;
  estado: EstadoDato;
  /** IDs de `sanatorioData.contactos` que atienden este servicio */
  contactosIds: string[];
  mensajeWhatsApp: string;
  notaValidacion?: string;
}

export interface Especialidad {
  id: string;
  nombre: string;
  categoria: CategoriaEspecialidad;
  descripcion: string;
  disponibilidad: string;
  estado: EstadoDato;
  /** IDs de `sanatorioData.contactos` correspondientes a la derivación */
  contactosIds: string[];
  /** Mensaje listo para conectar a WhatsApp Business o bot de respuesta */
  mensajeWhatsApp: string;
  notaValidacion?: string;
}

export interface ObraSocial {
  id: string;
  nombre: string;
  tipo: 'Prepaga' | 'Obra Social' | 'Provincial' | 'Red de Salud';
  alcance: string;
  estado: EstadoDato;
  fuente?: string;
}

export interface HorarioItem {
  id: string;
  area: string;
  detalle: string;
  estado: EstadoDato;
  nota?: string;
}

export interface SanatorioConfig {
  metaDemo: {
    esPrototipo: boolean;
    etiquetaCorta: string;
    avisoSuperior: string;
    avisoFooter: string;
    fechaRelevamiento: string;
    archivoConfig: string;
  };
  institucion: {
    nombre: string;
    subtitulo: string;
    razonSocial: string;
    razonSocialEstado: EstadoDato;
    cuit: string;
    cuitEstado: EstadoDato;
    clasificacion: string;
    ciudad: string;
    provincia: string;
    pais: string;
    heroTitulo: string;
    heroSubtitulo: string;
    notaRedes: string;
  };
  ubicacion: {
    direccionPrincipal: string;
    alturaAlternativa: string;
    direccionEstado: EstadoDato;
    entreCalles: string;
    codigoPostal: string;
    localidad: string;
    referenciaCercania: string;
    notaAltura: string;
    googleMapsUrl: string;
    googleMapsEmbedUrl: string;
  };
  contactos: Record<string, ContactoCanal>;
  /** Lista ordenada de teléfonos históricos hallados en registros públicos */
  telefonosDirectorio: ContactoCanal[];
  servicios: Servicio[];
  categoriasEspecialidades: Array<'Todas' | CategoriaEspecialidad>;
  especialidades: Especialidad[];
  obrasSociales: ObraSocial[];
  horarios: HorarioItem[];
  checklistValidacion: Array<{
    item: string;
    prioridad: 'Alta' | 'Media';
    detalle: string;
  }>;
}

export const sanatorioData: SanatorioConfig = {
  metaDemo: {
    esPrototipo: true,
    etiquetaCorta: 'Prototipo comercial',
    avisoSuperior:
      'Propuesta web en revisión: los teléfonos, horarios y convenios sin confirmar están señalados para validarlos con administración.',
    avisoFooter:
      'Este sitio es un prototipo/demo comercial de renovación web elaborado a partir de información pública. No reemplaza los canales oficiales vigentes del Sanatorio Cruz Azul.',
    fechaRelevamiento: 'Diciembre 2026',
    archivoConfig: 'src/data/sanatorio.ts',
  },

  institucion: {
    nombre: 'Sanatorio Cruz Azul',
    subtitulo: 'Villa María · Córdoba',
    razonSocial: 'Sanatorio Cruz Azul S.R.L.',
    razonSocialEstado: 'a_verificar',
    cuit: '30-66941965-8',
    cuitEstado: 'a_verificar',
    clasificacion: 'Establecimiento privado de alta complejidad con Terapia Intensiva',
    ciudad: 'Villa María',
    provincia: 'Córdoba',
    pais: 'Argentina',
    heroTitulo: 'Atención médica cercana, clara y disponible cuando más la necesitás.',
    heroSubtitulo:
      'Consultá en segundos nuestras especialidades, servicios de guardia e internación, obras sociales y cómo comunicarte o llegar a nuestra sede en el centro de Villa María.',
    notaRedes:
      'No se verificaron perfiles oficiales activos en Instagram o Facebook. En la versión final se vinculan aquí las redes institucionales que confirme el sanatorio.',
  },

  ubicacion: {
    direccionPrincipal: 'San Juan 1255',
    alturaAlternativa: '1259',
    direccionEstado: 'a_verificar',
    entreCalles: 'Entre José Ingenieros y Lisandro de la Torre',
    codigoPostal: 'X5900EBG',
    localidad: 'Villa María, Córdoba',
    referenciaCercania: 'Zona céntrica de Villa María · Fácil acceso para guardia y consultorios',
    notaAltura:
      'Algunas cartillas (OSDE, APROSS, Unimed, Federada) registran San Juan 1255 y otros directorios indican 1259. Confirmar numeración oficial e ingreso de Guardia.',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=San+Juan+1255+Villa+Maria+Cordoba+Argentina',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=San+Juan+1255,+Villa+Maria,+Cordoba,+Argentina&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },

  contactos: {
    whatsappTurnos: {
      id: 'whatsappTurnos',
      titulo: 'WhatsApp de Turnos',
      tipo: 'whatsapp',
      etiqueta: null,
      valor: null, // Al confirmar el número real, cargar ej. "5493534000000" y pasar estado a "confirmado"
      estado: 'pendiente_admin',
      notaValidacion:
        'Canal principal preparado para recibir la línea oficial de WhatsApp o conectarse a un bot de turnos automáticos.',
      horario: 'Horario a confirmar con administración',
      mensajeBase: 'Hola, quiero consultar por un turno en Sanatorio Cruz Azul (Villa María).',
    },
    centralTelefonica1: {
      id: 'centralTelefonica1',
      titulo: 'Central Telefónica (Línea 1)',
      tipo: 'telefono',
      etiqueta: '(0353) 452-7174',
      valor: '+543534527174',
      estado: 'a_verificar',
      fuente: 'OSDE, Unimed, Sanitas Salud, Grupo Azul Salud',
      notaValidacion: 'Confirmar si continúa activa y qué sector atiende (Guardia / Turnos / Conmutador).',
      horario: 'A confirmar',
    },
    centralTelefonica2: {
      id: 'centralTelefonica2',
      titulo: 'Central Telefónica (Línea 2)',
      tipo: 'telefono',
      etiqueta: '(0353) 452-1349',
      valor: '+543534521349',
      estado: 'a_verificar',
      fuente: 'OSDE, Unimed, Nosis, Grupo Azul Salud',
      notaValidacion: 'Confirmar si continúa operativa y si corresponde a turnos o administración.',
      horario: 'A confirmar',
    },
    consultoriosCelular: {
      id: 'consultoriosCelular',
      titulo: 'Línea móvil de referencia',
      tipo: 'telefono',
      etiqueta: '(0353) 408-6870',
      valor: '+543534086870',
      estado: 'a_verificar',
      fuente: 'Directorios de profesionales (Fiwo / OSDE)',
      notaValidacion:
        'Aparece en fichas de consultorios. No se habilita como WhatsApp oficial hasta confirmar titularidad y vigencia.',
      horario: 'A confirmar',
    },
    guardiaPresencial: {
      id: 'guardiaPresencial',
      titulo: 'Guardia Médica Presencial',
      tipo: 'presencial',
      etiqueta: 'San Juan 1255 / 1259 · Villa María',
      valor: null,
      estado: 'confirmado',
      horario: 'Atención las 24 hs, todos los días',
      notaValidacion: 'Confirmar puerta de ingreso exclusiva de Guardia y emergencias.',
    },
    emailAdministracion: {
      id: 'emailAdministracion',
      titulo: 'Correo institucional',
      tipo: 'email',
      etiqueta: null,
      valor: null,
      estado: 'pendiente_admin',
      notaValidacion:
        'Pendiente de definición. Se omitió autorizaciones@cruzazulsalud.com.ar porque ese dominio corresponde a Cruz Azul Salud de Rosario (Santa Fe).',
    },
  },

  telefonosDirectorio: [
    {
      id: 'tel-4527174',
      titulo: 'Conmutador / Cartillas',
      tipo: 'telefono',
      etiqueta: '(0353) 452-7174',
      valor: '+543534527174',
      estado: 'a_verificar',
      fuente: 'OSDE · Unimed · Grupo Azul Salud',
    },
    {
      id: 'tel-4521349',
      titulo: 'Administración / Central',
      tipo: 'telefono',
      etiqueta: '(0353) 452-1349',
      valor: '+543534521349',
      estado: 'a_verificar',
      fuente: 'OSDE · Unimed · Nosis',
    },
    {
      id: 'tel-4548444',
      titulo: 'Línea histórica 3',
      tipo: 'telefono',
      etiqueta: '(0353) 454-8444',
      valor: '+543534548444',
      estado: 'a_verificar',
      fuente: 'Registro público Nosis',
    },
    {
      id: 'tel-4548500',
      titulo: 'Línea histórica 4',
      tipo: 'telefono',
      etiqueta: '(0353) 454-8500',
      valor: '+543534548500',
      estado: 'a_verificar',
      fuente: 'Registro público Nosis',
    },
  ],

  servicios: [
    {
      id: 'guardia-24',
      nombre: 'Guardia Médica 24 hs',
      resumen: 'Atención de urgencias y demanda espontánea todos los días del año.',
      descripcion:
        'Evaluación inicial de urgencias y emergencias en sede céntrica de Villa María. Ante una emergencia vital con riesgo inmediato, llamá al servicio de emergencias local o acercate directamente a la guardia.',
      icono: 'ambulance',
      destacado: true,
      esUrgencia: true,
      horario: 'Lunes a domingo · 24 horas',
      horarioEstado: 'confirmado',
      estado: 'confirmado',
      contactosIds: ['guardiaPresencial', 'centralTelefonica1', 'centralTelefonica2'],
      mensajeWhatsApp:
        'Hola, necesito consultar qué especialidades atienden hoy en la Guardia del Sanatorio Cruz Azul.',
      notaValidacion: 'Confirmar qué especialidades cubren guardia activa vs. pasiva.',
    },
    {
      id: 'internacion',
      nombre: 'Internación General',
      resumen: 'Habitaciones comunes y privadas con seguimiento médico y de enfermería.',
      descripcion:
        'Internación clínica y quirúrgica con acompañamiento multidisciplinario para el paciente y su familia. Consultá los requisitos de ingreso y horarios de visita vigentes.',
      icono: 'bed',
      horario: 'Atención continua · Visitas a confirmar',
      horarioEstado: 'a_verificar',
      estado: 'confirmado',
      contactosIds: ['centralTelefonica1', 'centralTelefonica2', 'whatsappTurnos'],
      mensajeWhatsApp:
        'Hola, quiero consultar por horarios de visita o trámites de internación en Sanatorio Cruz Azul.',
      notaValidacion: 'Confirmar horarios de visita y si cuentan con acompañante por habitación.',
    },
    {
      id: 'uti',
      nombre: 'Terapia Intensiva (UTI)',
      resumen: 'Unidad de cuidados críticos y monitoreo especializado de alta complejidad.',
      descripcion:
        'Establecimiento registrado como centro de alto riesgo con Terapia Intensiva (REFES), preparado para el soporte y seguimiento estrecho de pacientes críticos.',
      icono: 'heart-pulse',
      horario: 'Atención 24 hs · Informes médicos a confirmar',
      horarioEstado: 'a_verificar',
      estado: 'confirmado',
      contactosIds: ['centralTelefonica1', 'guardiaPresencial'],
      mensajeWhatsApp:
        'Hola, quisiera consultar por los horarios de informes médicos de Terapia Intensiva.',
      notaValidacion: 'Confirmar horarios de parte médico e ingreso de familiares.',
    },
    {
      id: 'quirofano',
      nombre: 'Quirófano y Cirugía',
      resumen: 'Cirugías programadas y de urgencia con equipamiento sanatorial.',
      descripcion:
        'Coordinación de intervenciones quirúrgicas generales y de distintas especialidades, junto con estudios prequirúrgicos y seguimiento postoperatorio.',
      icono: 'scissors',
      horario: 'Cirugías programadas con turno previo',
      horarioEstado: 'a_verificar',
      estado: 'confirmado',
      contactosIds: ['whatsappTurnos', 'centralTelefonica1', 'centralTelefonica2'],
      mensajeWhatsApp:
        'Hola, necesito información sobre autorizaciones o turnos para una cirugía en Sanatorio Cruz Azul.',
      notaValidacion: 'Confirmar especialidades quirúrgicas y circuito de autorizaciones.',
    },
    {
      id: 'consultorios-externos',
      nombre: 'Consultorios Externos',
      resumen: 'Turnos programados en especialidades médicas clínicas y quirúrgicas.',
      descripcion:
        'Atención ambulatoria en el centro de Villa María. Seleccioná la especialidad en la sección inferior para ver el canal de contacto directo preparado para turnos.',
      icono: 'stethoscope',
      horario: 'Lunes a viernes · Días y horarios por profesional',
      horarioEstado: 'a_verificar',
      estado: 'confirmado',
      contactosIds: ['whatsappTurnos', 'consultoriosCelular', 'centralTelefonica1'],
      mensajeWhatsApp:
        'Hola, quiero solicitar un turno en Consultorios Externos del Sanatorio Cruz Azul.',
      notaValidacion: 'Confirmar si los 17 consultorios vinculados a Grupo Paviotti tienen mesa de entradas separada.',
    },
    {
      id: 'diagnostico-imagenes',
      nombre: 'Diagnóstico por Imágenes',
      resumen: 'Estudios de apoyo diagnóstico complementarios a la consulta e internación.',
      descripcion:
        'Prestaciones de imágenes para pacientes ambulatorios e internados. Confirmar con administración la disponibilidad actual de radiología, ecografía y estudios de alta complejidad.',
      icono: 'scan',
      horario: 'A confirmar con administración',
      horarioEstado: 'a_verificar',
      estado: 'a_verificar',
      contactosIds: ['whatsappTurnos', 'centralTelefonica1'],
      mensajeWhatsApp:
        'Hola, quiero consultar qué estudios de Diagnóstico por Imágenes realizan y pedir un turno.',
      notaValidacion: 'Confirmar qué equipos están operativos in-house (Rx, ecografía, tomografía, etc.).',
    },
    {
      id: 'laboratorio',
      nombre: 'Laboratorio Bioquímico',
      resumen: 'Análisis clínicos de rutina, urgencia y controles prequirúrgicos.',
      descripcion:
        'Apoyo bioquímico para consultorios e internación. Consultá previamente los horarios de extracción, requisitos de ayuno y canal de retiro o envío de resultados.',
      icono: 'flask',
      horario: 'A confirmar con administración',
      horarioEstado: 'a_verificar',
      estado: 'a_verificar',
      contactosIds: ['whatsappTurnos', 'centralTelefonica2'],
      mensajeWhatsApp:
        'Hola, quiero consultar los horarios de extracción y entrega de resultados del Laboratorio.',
      notaValidacion: 'Confirmar horarios de extracción y si existe portal propio de resultados.',
    },
  ],

  categoriasEspecialidades: [
    'Todas',
    'Atención General',
    'Clínicas',
    'Quirúrgicas',
    'Materno-Infantil',
    'Diagnóstico y Apoyo',
  ],

  especialidades: [
    {
      id: 'clinica-medica',
      nombre: 'Clínica Médica',
      categoria: 'Atención General',
      descripcion: 'Atención integral del adulto, controles preventivos, aptos físicos y seguimiento de patologías frecuentes.',
      disponibilidad: 'Consultorios externos · Horarios a confirmar',
      estado: 'confirmado',
      contactosIds: ['whatsappTurnos', 'centralTelefonica1', 'consultoriosCelular'],
      mensajeWhatsApp: 'Hola, quiero pedir un turno para Clínica Médica en Sanatorio Cruz Azul.',
    },
    {
      id: 'medicina-interna',
      nombre: 'Medicina Interna',
      categoria: 'Atención General',
      descripcion: 'Abordaje diagnóstico y seguimiento de patologías complejas y enfermedades crónicas en adultos.',
      disponibilidad: 'Consultorios externos · Horarios a confirmar',
      estado: 'a_verificar',
      contactosIds: ['whatsappTurnos', 'centralTelefonica1'],
      mensajeWhatsApp: 'Hola, quiero pedir un turno para Medicina Interna en Sanatorio Cruz Azul.',
    },
    {
      id: 'cardiologia',
      nombre: 'Cardiología',
      categoria: 'Clínicas',
      descripcion: 'Evaluación cardiovascular, prevención, riesgo quirúrgico y control de hipertensión y arritmias.',
      disponibilidad: 'Consultorios externos · Referencia destacada del sanatorio',
      estado: 'confirmado',
      contactosIds: ['whatsappTurnos', 'consultoriosCelular', 'centralTelefonica1'],
      mensajeWhatsApp: 'Hola, quiero pedir un turno o estudio de Cardiología en Sanatorio Cruz Azul.',
    },
    {
      id: 'cirugia-general',
      nombre: 'Cirugía General',
      categoria: 'Quirúrgicas',
      descripcion: 'Consultas prequirúrgicas, cirugías programadas y seguimiento postoperatorio.',
      disponibilidad: 'Consultorios y quirófano · Horarios a confirmar',
      estado: 'confirmado',
      contactosIds: ['whatsappTurnos', 'centralTelefonica1', 'centralTelefonica2'],
      mensajeWhatsApp: 'Hola, quiero consultar por un turno con Cirugía General en Sanatorio Cruz Azul.',
    },
    {
      id: 'traumatologia',
      nombre: 'Traumatología y Ortopedia',
      categoria: 'Quirúrgicas',
      descripcion: 'Diagnóstico y tratamiento de lesiones óseas, articulares, deportivas y de columna.',
      disponibilidad: 'Consultorios externos · Horarios a confirmar',
      estado: 'confirmado',
      contactosIds: ['whatsappTurnos', 'centralTelefonica1'],
      mensajeWhatsApp: 'Hola, quiero pedir un turno de Traumatología en Sanatorio Cruz Azul.',
    },
    {
      id: 'pediatria',
      nombre: 'Pediatría',
      categoria: 'Materno-Infantil',
      descripcion: 'Controles de niño sano, crecimiento, vacunación y seguimiento clínico de niños y adolescentes.',
      disponibilidad: 'Consultorios externos · Horarios a confirmar',
      estado: 'a_verificar',
      contactosIds: ['whatsappTurnos', 'centralTelefonica1'],
      mensajeWhatsApp: 'Hola, quiero pedir un turno de Pediatría en Sanatorio Cruz Azul.',
      notaValidacion: 'Confirmar profesionales activos y días de atención pediátrica.',
    },
    {
      id: 'ginecologia-obstetricia',
      nombre: 'Ginecología y Obstetricia',
      categoria: 'Materno-Infantil',
      descripcion: 'Controles ginecológicos anuales, prevención, salud integral de la mujer y seguimiento obstétrico.',
      disponibilidad: 'Consultorios externos · Horarios a confirmar',
      estado: 'a_verificar',
      contactosIds: ['whatsappTurnos', 'centralTelefonica1'],
      mensajeWhatsApp: 'Hola, quiero pedir un turno de Ginecología y Obstetricia en Sanatorio Cruz Azul.',
      notaValidacion: 'Confirmar profesionales y si cuentan con obstetricia en internación.',
    },
    {
      id: 'neurologia',
      nombre: 'Neurología',
      categoria: 'Clínicas',
      descripcion: 'Evaluación y tratamiento de cefaleas, trastornos del sueño, memoria y afecciones neurológicas.',
      disponibilidad: 'Consultorios externos · Horarios a confirmar',
      estado: 'a_verificar',
      contactosIds: ['whatsappTurnos', 'centralTelefonica1'],
      mensajeWhatsApp: 'Hola, quiero pedir un turno de Neurología en Sanatorio Cruz Azul.',
    },
    {
      id: 'neurocirugia',
      nombre: 'Neurocirugía',
      categoria: 'Quirúrgicas',
      descripcion: 'Evaluación especializada en patología quirúrgica de sistema nervioso y columna.',
      disponibilidad: 'Consultorios externos · Horarios a confirmar',
      estado: 'a_verificar',
      contactosIds: ['whatsappTurnos', 'consultoriosCelular'],
      mensajeWhatsApp: 'Hola, quiero consultar por turno de Neurocirugía en Sanatorio Cruz Azul.',
    },
    {
      id: 'endocrinologia',
      nombre: 'Endocrinología',
      categoria: 'Clínicas',
      descripcion: 'Control de tiroides, diabetes, metabolismo y trastornos hormonales.',
      disponibilidad: 'Consultorios externos · Horarios a confirmar',
      estado: 'a_verificar',
      contactosIds: ['whatsappTurnos', 'consultoriosCelular'],
      mensajeWhatsApp: 'Hola, quiero pedir un turno de Endocrinología en Sanatorio Cruz Azul.',
    },
    {
      id: 'gastroenterologia',
      nombre: 'Gastroenterología',
      categoria: 'Clínicas',
      descripcion: 'Diagnóstico y seguimiento de patologías digestivas y hepáticas.',
      disponibilidad: 'Consultorios externos · Horarios a confirmar',
      estado: 'a_verificar',
      contactosIds: ['whatsappTurnos', 'centralTelefonica1'],
      mensajeWhatsApp: 'Hola, quiero pedir un turno de Gastroenterología en Sanatorio Cruz Azul.',
    },
    {
      id: 'urologia',
      nombre: 'Urología',
      categoria: 'Quirúrgicas',
      descripcion: 'Prevención, diagnóstico y tratamiento clínico-quirúrgico de vías urinarias y salud urológica.',
      disponibilidad: 'Consultorios externos · Horarios a confirmar',
      estado: 'a_verificar',
      contactosIds: ['whatsappTurnos', 'centralTelefonica1'],
      mensajeWhatsApp: 'Hola, quiero pedir un turno de Urología en Sanatorio Cruz Azul.',
    },
    {
      id: 'otorrinolaringologia',
      nombre: 'Otorrinolaringología',
      categoria: 'Clínicas',
      descripcion: 'Atención de oído, nariz, garganta, vértigo y trastornos respiratorios de vía aérea superior.',
      disponibilidad: 'Consultorios externos · Horarios a confirmar',
      estado: 'a_verificar',
      contactosIds: ['whatsappTurnos', 'centralTelefonica1'],
      mensajeWhatsApp: 'Hola, quiero pedir un turno de Otorrinolaringología en Sanatorio Cruz Azul.',
    },
    {
      id: 'oftalmologia',
      nombre: 'Oftalmología',
      categoria: 'Clínicas',
      descripcion: 'Controles visuales, fondo de ojo y detección temprana de patologías oculares.',
      disponibilidad: 'Consultorios externos · Horarios a confirmar',
      estado: 'a_verificar',
      contactosIds: ['whatsappTurnos', 'centralTelefonica1'],
      mensajeWhatsApp: 'Hola, quiero pedir un turno de Oftalmología en Sanatorio Cruz Azul.',
    },
    {
      id: 'nutricion',
      nombre: 'Nutrición',
      categoria: 'Diagnóstico y Apoyo',
      descripcion: 'Planes alimentarios personalizados para salud general, embarazo, deporte o patologías crónicas.',
      disponibilidad: 'Consultorios externos · Horarios a confirmar',
      estado: 'a_verificar',
      contactosIds: ['whatsappTurnos', 'centralTelefonica1'],
      mensajeWhatsApp: 'Hola, quiero pedir un turno de Nutrición en Sanatorio Cruz Azul.',
    },
    {
      id: 'laboratorio-esp',
      nombre: 'Laboratorio e Imágenes',
      categoria: 'Diagnóstico y Apoyo',
      descripcion: 'Estudios bioquímicos y diagnóstico por imágenes como apoyo a tu consulta médica.',
      disponibilidad: 'Horarios y preparación a confirmar',
      estado: 'a_verificar',
      contactosIds: ['whatsappTurnos', 'centralTelefonica2'],
      mensajeWhatsApp: 'Hola, quiero consultar por turnos y requisitos para estudios de Laboratorio o Imágenes.',
    },
  ],

  obrasSociales: [
    {
      id: 'osde',
      nombre: 'OSDE',
      tipo: 'Prepaga',
      alcance: 'Guardia, internación y especialidades según plan',
      estado: 'a_verificar',
      fuente: 'Cartilla oficial Villa María',
    },
    {
      id: 'apross',
      nombre: 'APROSS',
      tipo: 'Provincial',
      alcance: 'Red asistencial de la Provincia de Córdoba',
      estado: 'a_verificar',
      fuente: 'Cartilla provincial APROSS',
    },
    {
      id: 'pami',
      nombre: 'PAMI',
      tipo: 'Obra Social',
      alcance: 'Prestaciones según cápita y derivación vigente',
      estado: 'a_verificar',
      fuente: 'Registros públicos de prestadores',
    },
    {
      id: 'federada',
      nombre: 'Federada Salud',
      tipo: 'Prepaga',
      alcance: 'Red de prestadores clínicos y sanatoriales',
      estado: 'a_verificar',
      fuente: 'Cartilla Federada',
    },
    {
      id: 'unimed',
      nombre: 'UNIMED',
      tipo: 'Prepaga',
      alcance: 'Servicios sanatoriales en Villa María',
      estado: 'a_verificar',
      fuente: 'Cartilla Unimed Córdoba',
    },
    {
      id: 'osseg',
      nombre: 'OSSEG',
      tipo: 'Obra Social',
      alcance: 'Internación, guardia y diagnóstico según plan',
      estado: 'a_verificar',
      fuente: 'Cartilla OSSEG',
    },
    {
      id: 'grupo-azul',
      nombre: 'Grupo Azul Salud',
      tipo: 'Red de Salud',
      alcance: 'Incluido en cartilla sanatorial de Villa María',
      estado: 'a_verificar',
      fuente: 'Cartilla Grupo Azul Salud',
    },
    {
      id: 'particular',
      nombre: 'Atención Particular',
      tipo: 'Red de Salud',
      alcance: 'Consultas y prácticas abonando de forma particular',
      estado: 'a_verificar',
      fuente: 'Confirmar aranceles y medios de pago',
    },
  ],

  horarios: [
    {
      id: 'guardia',
      area: 'Guardia Médica',
      detalle: 'Todos los días · 24 horas',
      estado: 'confirmado',
      nota: 'Confirmar qué especialidades tienen cobertura activa las 24 hs.',
    },
    {
      id: 'consultorios',
      area: 'Consultorios Externos',
      detalle: 'Según días y horarios de cada profesional',
      estado: 'a_verificar',
      nota: 'Pendiente cargar franja horaria de mesa de entradas / turnos.',
    },
    {
      id: 'laboratorio',
      area: 'Laboratorio y Extracciones',
      detalle: 'A confirmar con administración',
      estado: 'pendiente_admin',
      nota: 'Definir horario de atención y entrega de resultados.',
    },
    {
      id: 'imagenes',
      area: 'Diagnóstico por Imágenes',
      detalle: 'A confirmar con administración',
      estado: 'pendiente_admin',
      nota: 'Definir qué estudios se realizan y horarios de turno.',
    },
    {
      id: 'visitas',
      area: 'Visitas (Internación y UTI)',
      detalle: 'A confirmar protocolo vigente',
      estado: 'pendiente_admin',
      nota: 'Indicar turnos de visita y horarios de parte médico.',
    },
  ],

  checklistValidacion: [
    {
      item: 'Definir línea oficial de WhatsApp para turnos',
      prioridad: 'Alta',
      detalle: 'Permitirá activar todos los botones de contacto y mensajes prearmados por especialidad (o conectar un bot).',
    },
    {
      item: 'Verificar teléfonos fijos vigentes',
      prioridad: 'Alta',
      detalle: 'Probar (0353) 452-7174, 452-1349, 454-8444, 454-8500 y 408-6870 para descartar líneas caídas y asignar cada una a su sector.',
    },
    {
      item: 'Unificar altura postal oficial (1255 vs. 1259)',
      prioridad: 'Alta',
      detalle: 'Confirmar número exacto y si Guardia y Consultorios Externos ingresan por puertas distintas.',
    },
    {
      item: 'Validar horarios de atención y visitas',
      prioridad: 'Alta',
      detalle: 'Mesa de entradas, extracciones de Laboratorio, Imágenes, visitas a piso y partes médicos de UTI.',
    },
    {
      item: 'Confirmar especialidades y staff activo',
      prioridad: 'Media',
      detalle: 'Depurar la grilla de 16 especialidades relevadas y sumar días de atención o profesionales si lo desean.',
    },
    {
      item: 'Revisar obras sociales y prepagas vigentes',
      prioridad: 'Media',
      detalle: 'Confirmar convenios actuales (OSDE, APROSS, PAMI, Federada, Unimed, OSSEG, etc.) y requisitos de autorización.',
    },
    {
      item: 'Aclarar correo institucional y dominio',
      prioridad: 'Media',
      detalle: 'Confirmar correo propio de Villa María y evitar confusión con cruzazulsalud.com.ar (Rosario, Santa Fe).',
    },
    {
      item: 'Proveer identidad visual oficial',
      prioridad: 'Media',
      detalle: 'Logo en alta resolución (SVG/PNG), fotos reales de fachada/recepción y redes sociales oficiales si existen.',
    },
  ],
};

/** Genera un enlace tel: limpio a partir de un teléfono */
export function buildTelUrl(valor: string | null): string | null {
  if (!valor) return null;
  return `tel:${valor.replace(/[^\d+]/g, '')}`;
}

/** Genera un enlace wa.me con mensaje prearmado (listo para bot o WhatsApp Business) */
export function buildWhatsAppUrl(numero: string | null, mensaje?: string): string | null {
  if (!numero) return null;
  const limpio = numero.replace(/\D/g, '');
  if (!limpio) return null;
  const query = mensaje ? `?text=${encodeURIComponent(mensaje)}` : '';
  return `https://wa.me/${limpio}${query}`;
}

export function getContacto(id: string): ContactoCanal | undefined {
  return sanatorioData.contactos[id];
}

export function getEstadoMeta(estado: EstadoDato): {
  label: string;
  badgeClass: string;
  dotClass: string;
} {
  switch (estado) {
    case 'confirmado':
      return {
        label: 'Confirmado',
        badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        dotClass: 'bg-emerald-500',
      };
    case 'a_verificar':
      return {
        label: 'A confirmar',
        badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
        dotClass: 'bg-amber-500',
      };
    case 'pendiente_admin':
      return {
        label: 'Pendiente de línea',
        badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
        dotClass: 'bg-slate-400',
      };
  }
}

export function getResumenValidacion() {
  const serviciosConfirmados = sanatorioData.servicios.filter((s) => s.estado === 'confirmado').length;
  const serviciosPorConfirmar = sanatorioData.servicios.length - serviciosConfirmados;
  const espConfirmadas = sanatorioData.especialidades.filter((e) => e.estado === 'confirmado').length;
  const espPorConfirmar = sanatorioData.especialidades.length - espConfirmadas;
  const contactosPendientes = Object.values(sanatorioData.contactos).filter(
    (c) => c.estado !== 'confirmado'
  ).length;

  return {
    serviciosConfirmados,
    serviciosPorConfirmar,
    espConfirmadas,
    espPorConfirmar,
    contactosPendientes,
    totalChecklist: sanatorioData.checklistValidacion.length,
  };
}
