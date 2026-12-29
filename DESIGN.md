# Criterios de Diseño — Sanatorio Cruz Azul (Villa María)

Reglas visuales y de UX adoptadas para evitar el aspecto genérico de "AI slop" y mantener la seriedad de un servicio de salud (referentes: **NHS**, **Mayo Clinic**, **Hospital Italiano** y **Clínica San Martín**).

## 1. Anti-AI Slop (qué NO usar)
- **Sin fuentes por defecto** (`Inter`, `Roboto`, `Arial`) → usamos `Source Serif 4` (títulos) + `Atkinson Hyperlegible Next` (cuerpo, UI y teléfonos).
- **Sin gradientes radiales, mesh ni glassmorphism** (`backdrop-blur`, `bg-white/10`) → fondos **sólidos planos** con alto contraste real (`>= 4.5:1`).
- **Sin "triplet card trap"** (filas repetidas de 3 tarjetas flotantes idénticas con ícono en caja + título + 2 líneas) → usamos **directorios con líneas divisorias**, barras de acento lateral (`border-l-4`) y tablas tipográficas.
- **Sin `rounded-2xl` / `rounded-full` en todo** → radios sobrios (`6px` controles, `8px` superficies) y pestañas planas con línea inferior activa.
- **Sin animaciones decorativas** (rebotes o traslaciones gratuitas) → solo cambios claros de color/borde y foco visible de alto contraste (`#f5b700`).
- **Sin relleno de texto ni subtítulos redundantes** → lenguaje llano, directo y sin repetir datos ya visibles.

## 2. Arquitectura de servicio público de salud
- **Enrutador de tareas inmediatas** arriba del contenido: *Guardia 24 hs*, *Sacar turno*, *Especialidades*, *Cómo llegar*.
- **Guardia separada visualmente** (patrón *care card* con borde izquierdo rojo `#991f1c`).
- **Teléfonos en tabla de alto contraste** (fondo claro `#f8fafd` sobre banda azul `#0b2a55`), dígitos `tabular-nums`, botones **Llamar** y **Copiar**.
- **Especialidades simples:** solo nombre y categoría; al tocar se abre una descripción breve sin repetir teléfonos.
- **Accesibilidad:** base `17px`, blancos táctiles `>= 44px` (`54px` en acciones principales), `text-wrap: balance/pretty` y estados vacíos claros en los buscadores.
