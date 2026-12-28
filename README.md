# EDELPRO React - corregido

Migración del `index(4).html` original a componentes React independientes con Vite.

## Corrección de pantalla en blanco

La versión anterior usaba JSX sin importar React en los componentes y sin configurar la transformación JSX automática. En Vite eso puede provocar `React is not defined` en el navegador y dejar la pantalla en blanco. Esta versión importa React explícitamente y configura `jsx: automatic` como respaldo.

## Cómo iniciar (Windows)

1. Descomprime el ZIP.
2. Conserva o copia tus imágenes, video y logo a `public/img/`.
3. Ejecuta `INICIAR_EDELPRO.bat` (requiere Node.js instalado).
4. Abre la dirección local que indique Vite, habitualmente http://localhost:5173/.

También puedes usar una terminal en esta carpeta:

```bash
npm install
npm run dev
```

**Importante:** No abras `index.html` mediante doble clic, ni uses Live Server. Este es un proyecto React y debe ejecutarse con Vite.

## Estructura

- `src/components/`: Header, Hero, Servicios, Experiencias, Portafolio, Cotizacion, Ubicacion y Footer.
- `src/data/`: orden de las 27 imágenes y textos de los servicios.
- `src/styles/styles.css`: estilos migrados desde el HTML original.
- `public/img/`: logo, video y fotografías con sus nombres originales.

Si vuelve a quedar en blanco usando `npm run dev`, abre la consola del navegador con F12 > Console y copia el primer error rojo.
