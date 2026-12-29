# Relevamiento de Información Pública — Sanatorio Cruz Azul (Villa María)

> **Fecha de relevamiento:** Diciembre 2026  
> **Propósito:** Base documental para el prototipo/MVP comercial de renovación web.  
> **Criterio de rigor:** Ningún teléfono, WhatsApp, horario o convenio se presenta como 100 % vigente sin validación directa de la administración del sanatorio.

---

## 1. Identificación Institucional

| Campo | Dato encontrado | Estado | Fuente / Observación |
| --- | --- | --- | --- |
| Nombre comercial | **Sanatorio Cruz Azul** | Confirmado | Directorios médicos y cartillas oficiales |
| Razón social | Sanatorio Cruz Azul S.R.L. *(algunas bases lo mencionan como S.A.)* | A confirmar | Nosis / Emis / Prepagaya |
| CUIT | `30-66941965-8` | A confirmar | Nosis (registro público comercial) |
| Tipo de establecimiento | Establecimiento privado de salud de alto riesgo con terapia intensiva (REFES) | Confirmado | Registros públicos REFES / Ministerio de Salud |
| Contexto local | Inmueble parcialmente vinculado a ampliación de 17 consultorios de Grupo Paviotti | Nota contextual | La Voz del Interior — validar alcance actual y qué servicios opera cada entidad |

---

## 2. Ubicación y Puntos de Referencia

| Campo | Dato encontrado | Estado | Observación |
| --- | --- | --- | --- |
| Dirección | **San Juan 1255 / 1259**, Villa María, Córdoba (CP X5900EBG) | Confirmado *(unificar altura exacta)* | Cartillas como OSDE, Federada, APROSS y Unimed publican **1255**; directorios como Páginas Amarillas y Fiwo publican **1259** |
| Entre calles | José Ingenieros y Lisandro de la Torre | Confirmado | Referencia de ubicación céntrica en Villa María |
| Ciudad / Provincia | Villa María, Córdoba, Argentina | Confirmado | — |

---

## 3. Teléfonos, Correos y Canales Digitales

> **Advertencia crítica:** Existen múltiples números históricos publicados en directorios y cartillas. Dado que el problema detectado en el relevamiento inicial incluye líneas deshabilitadas o que no responden, **todos los teléfonos se marcan como "A confirmar con administración"** hasta prueba directa.

### Teléfonos encontrados (todos a verificar)
- **`(0353) 452-7174`** — Registrado en OSDE, Unimed, Sanitas Salud y Grupo Azul Salud. **Estado: A verificar.**
- **`(0353) 452-1349`** — Registrado en OSDE, Unimed, Nosis y Grupo Azul Salud. **Estado: A verificar.**
- **`(0353) 454-8444`** — Registrado en Nosis. **Estado: A verificar.**
- **`(0353) 454-8500`** — Registrado en Nosis. **Estado: A verificar.**
- **`(0353) 408-6870`** — Línea móvil mencionada en fichas de profesionales/consultorios (Fiwo/OSDE). **Estado: A verificar.** *(No publicar como WhatsApp oficial hasta confirmar si sigue operativa y si atiende turnos generales.)*

### WhatsApp institucional
- **No se encontró** un número de WhatsApp corporativo oficial unificado para Villa María.
- El prototipo incluye el slot preparado en `src/data/sanatorio.ts` (`whatsappTurnos`) con mensaje prearmado por especialidad para conectar fácilmente una línea real o un bot de turnos cuando la institución lo confirme.

### Correos y dominios (¡Atención a confusiones homónimas!)
- **`cruzazulsalud.com.ar` / `autorizaciones@cruzazulsalud.com.ar`**: Este dominio pertenece oficialmente a **Cruz Azul Salud (Rosario, Santa Fe)**, aunque aparece cruzado en fichas de terceros (Fiwo) para médicos de Villa María. **No se utiliza como correo confirmado** hasta que el sanatorio aclare si existe vínculo o fue un error de directorio.
- **`miportal.clinicacruzazul.com`**: Portal de resultados hallado en búsquedas genéricas — **requiere validación** para evitar enlazar a una institución homónima de otra ciudad/país.
- **`grupoazulsalud.com.ar`**: Lista al Sanatorio Cruz Azul dentro de su cartilla de prestadores en Villa María (la oficina comercial de Grupo Azul Salud está en General Paz 493, Local 2 — no es la sede del sanatorio).

### Redes sociales
- No se identificaron perfiles institucionales oficiales y activos verificados en Instagram o Facebook unificados bajo "Sanatorio Cruz Azul Villa María".

---

## 4. Servicios Principales

| Servicio | Estado | Notas |
| --- | --- | --- |
| Guardia Médica 24 hs | Confirmado *(validar modalidades)* | Mencionada como atención 24 hs en registros y directorios |
| Internación (piso / habitaciones comunes y privadas) | Confirmado | Alta complejidad / habitaciones generales y privadas |
| Terapia Intensiva (UTI) | Confirmado | Clasificación oficial REFES con servicio de terapia intensiva |
| Quirófano y Cirugía | Confirmado *(validar especialidades quirúrgicas)* | Prestación sanatorial e internación quirúrgica |
| Consultorios Externos | Confirmado | Atención ambulatoria multidisciplinaria |
| Diagnóstico por Imágenes (Rx, ecografía, etc.) | A confirmar alcance exacto | Mencionado en directorios; validar qué estudios se hacen in-house y horarios |
| Laboratorio de Análisis Bioquímicos | A confirmar alcance exacto | Mencionado en directorios; validar horarios de extracción y entrega de resultados |

---

## 5. Especialidades Médicas Encontradas

Mencionadas en directorios públicos (Doctoralia, Fiwo, cartillas médicas). **Confirmar nómina activa de profesionales, días y horarios de atención.**

- **Atención General y Crónica:** Clínica Médica, Medicina Interna, Cardiología *(con antecedentes de residencia médica)*, Endocrinología, Gastroenterología, Neurología, Nutrición.
- **Quirúrgicas y Traumatología:** Cirugía General, Traumatología y Ortopedia, Neurocirugía, Urología.
- **Materno-Infantil y Familia:** Pediatría, Ginecología y Obstetricia.
- **Otras Especialidades:** Otorrinolaringología, Oftalmología.

---

## 6. Obras Sociales y Prepagas Mencionadas Públicamente

> Los convenios cambian con frecuencia. Confirmar vigencia, planes cubiertos y eventuales copagos.

| Cobertura | Nivel de evidencia pública | Estado |
| --- | --- | --- |
| **OSDE** | Cartilla oficial Villa María (guardia/especialidades/internación según plan) | Confirmar vigencia y planes |
| **APROSS** | Red asistencial provincial de Córdoba | Confirmar vigencia y prácticas |
| **PAMI** | Registros públicos de prestadores | Confirmar vigencia y alcance |
| **Federada Salud** | Cartilla de prestadores clínicos/médicos | Confirmar vigencia |
| **UNIMED** | Cartilla sanatorial Villa María | Confirmar vigencia |
| **OSSEG** | Cartilla oficial de prestadores (internación, guardia, diagnóstico) | Confirmar vigencia |
| **Grupo Azul Salud** | Cartilla de prestadores en Villa María | Confirmar vigencia |

*(Otras prepagas nacionales como Swiss Medical, Galeno, Medifé, Sancor Salud, Jerárquicos o Nobis no pudieron confirmarse con certeza en esta pasada y se dejan como consulta directa con administración).*

---

## 7. Horarios

| Área | Dato encontrado | Estado |
| --- | --- | --- |
| Guardia médica | 24 hs, todos los días | Confirmar especialidades de guardia |
| Consultorios externos | Variable según profesional | A confirmar con administración |
| Laboratorio / Imágenes | Sin horario oficial unificado en web | A confirmar con administración |
| Visitas a internación y UTI | Sin protocolo público actualizado | A confirmar con administración |

---

## 8. Referente de Estilo y Alcance

- **Clínica San Martín (Villa María)** (`clinicasanmartin.com.ar` — Mendoza 1237): estética sobria, limpia, institucional, acceso rápido a especialidades, servicios principales, coberturas y ubicación sin sobrecargar el recorrido del paciente.
- **Diferencial de esta propuesta para Cruz Azul:** foco prioritario en **velocidad de contacto móvil**, transparencia de **líneas verificadas** y **archivo de configuración único** (`src/data/sanatorio.ts`) para mantener teléfonos, horarios y cartilla siempre actualizados.

---

## 9. Checklist para la reunión con el Sanatorio

1. Unificar la altura postal oficial: **¿San Juan 1255 o San Juan 1259?** (y aclarar ingresos si Guardia y Consultorios entran por puertas distintas).
2. Probar e identificar qué teléfonos fijos siguen activos hoy y a qué sector corresponde cada uno (Guardia, Turnos, Internación, Administración, Laboratorio).
3. Definir **número oficial de WhatsApp** (y evaluar derivación automática por especialidad con bot).
4. Confirmar si existe relación con `cruzazulsalud.com.ar` o definir un correo institucional propio.
5. Validar listado real de **servicios in-house** (Laboratorio, Rayos, Ecografía, Tomografía, etc.) y **especialidades activas** con días/horarios.
6. Confirmar **obras sociales y prepagas vigentes** (y si requieren bono/autorización previa).
7. Confirmar **horarios de visita** (piso y UTI) y **horarios de atención de mesa de entradas / consultorios**.
8. Proveer logo oficial en alta resolución (SVG/PNG) y 3–5 fotos reales de la fachada, recepción y consultorios.
9. Confirmar razón social exacta (`S.R.L.` vs `S.A.`) y redes sociales oficiales si las hubiera.
