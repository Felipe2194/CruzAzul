# Prototipo Web — Sanatorio Cruz Azul (Villa María)

Landing page **MVP / demo comercial** diseñada para presentar una propuesta de renovación web al **Sanatorio Cruz Azul de Villa María, Córdoba**.

- Relevamiento documental completo en [`RELEVAMIENTO.md`](./RELEVAMIENTO.md).
- **Todos los datos del sitio centralizados** en un único archivo de configuración: [`src/data/sanatorio.ts`](./src/data/sanatorio.ts).
- Mobile-first, liviana, lista para desplegar en Vercel.

## Desarrollo local

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build
npm run preview
```

## Cómo actualizar datos en segundos

Editá [`src/data/sanatorio.ts`](./src/data/sanatorio.ts):

1. **Activar WhatsApp oficial de turnos:** completá `valor` en `contactos.whatsappTurnos` (formato `549353XXXXXXX`), `etiqueta` visible y cambiá `estado` a `'confirmado'`.
2. **Validar teléfonos fijos:** editá `etiqueta`, `valor` y `estado` en `contactos` y `telefonosDirectorio`.
3. **Unificar dirección:** confirmá si la altura oficial es `San Juan 1255` o `1259` en `ubicacion`.
4. **Sumar o quitar especialidades / obras sociales:** editá los arreglos `especialidades` y `obrasSociales`.
5. **Reemplazar fotos de fachada:** sustituí `public/fachada-1.jpg` y `public/fachada-2.jpg` si el sanatorio provee versiones en mayor resolución.

Mientras `metaDemo.esPrototipo` sea `true`, la banda superior y la ficha de validación muestran qué datos requieren confirmación antes de publicar la versión definitiva.

## Despliegue en Vercel

1. Subir el repositorio a GitHub / GitLab.
2. Importar el proyecto en Vercel (detecta Vite automáticamente).
3. Comando de build: `npm run build` · Directorio de salida: `dist`.
