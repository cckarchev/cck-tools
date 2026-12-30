# cck-tools

Herramientas interactivas del Centro Cultural Karchev, publicadas como sitio
estático en GitHub Pages y embebidas por iframe desde el sitio principal.

- **Greathelm Cards** — generador de cartas de unidad para Greathelm.
- **Warmaster Map Generator** — generador de campos de batalla para Warmaster Revolution.

Cada herramienta es una página independiente; no hay router. El build de Vite
produce tres archivos HTML (`index.html`, `greathelm.html`, `warmaster.html`).

## Desarrollo

Requiere Node 26 y npm.

```
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo (puerto 8000)
npm run check      # lint y formato con Biome
npm run check:fix  # aplicar los arreglos de Biome
npm run typecheck  # tsc -b
npm run test       # tests con Vitest
npm run build      # build de producción a dist/
npm run preview    # previsualizar el build
```

## Deploy

Push a `main` dispara el workflow de GitHub Actions, que corre check,
test y build, y publica `dist/` en GitHub Pages.

La URL de Pages es `https://cckarchev.github.io/cck-tools/`. El `base` de Vite
está fijado en `/cck-tools/` para que los assets resuelvan en esa URL; si se
renombra el repo, hay que actualizar `base` en `vite.config.ts`.

## Embeber

```html
<iframe
  src="https://cckarchev.github.io/cck-tools/greathelm.html"
  sandbox="allow-scripts allow-same-origin allow-downloads allow-popups"
  style="width:100%;height:90vh;border:0"
></iframe>
```

`allow-downloads` es necesario o los botones de exportar PNG/PDF fallan en
silencio.
