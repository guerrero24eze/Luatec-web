# LUATEC — Sitio institucional (impresión 3D)

Sitio estático de 5 páginas para LUATEC (impresión 3D), maquetado en HTML + SASS,
con identidad propia sobre Bootstrap 5.

## Estructura del proyecto

```
luatec/
├── index.html                 (única página en la raíz)
├── pages/
│   ├── nosotros.html
│   ├── productos.html
│   ├── servicios.html
│   └── contacto.html
└── assets/
    ├── scss/                  (código fuente SASS: variables, mixins, partials)
    │   └── main.scss          (archivo principal que importa todo)
    ├── css/
    │   └── main.css           (CSS ya compilado, lo que usan los .html)
    ├── js/
    │   └── main.js
    └── img/                   (logo real, favicon e íconos SVG propios)
```

El sitio funciona tal cual está: los 5 HTML ya están enlazados a `assets/css/main.css`
(el resultado compilado del SASS), así que **no hace falta compilar nada para entregarlo**.

## Si más adelante querés modificar los estilos (SASS)

El código fuente completo está en `assets/scss/`. Para recompilarlo a CSS:

```bash
npm install -g sass
sass assets/scss/main.scss assets/css/main.css --style=compressed
```

Cualquier cambio de color, tipografía o espaciado se hace en `_variables.scss`
y se propaga a todo el sitio (incluidos los partials de header, footer, botones,
tarjetas, formularios, etc.).

## Subir a GitHub (gratis)

1. Creá un repositorio nuevo en https://github.com/new (por ejemplo `luatec-web`).
2. En tu computadora, dentro de la carpeta del proyecto:
   ```bash
   git init
   git add .
   git commit -m "Primer commit: estructura base del sitio LUATEC"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/luatec-web.git
   git push -u origin main
   ```
3. Para los próximos cambios, repetí `git add .`, `git commit -m "mensaje claro"`,
   `git push`.

## Publicar gratis (Netlify)

1. Entrá a https://app.netlify.com con tu cuenta de GitHub.
2. "Add new site" → "Import an existing project" → elegí el repo `luatec-web`.
3. Dejá el "Build command" vacío y el "Publish directory" como `.` (raíz),
   porque el sitio ya es HTML/CSS/JS listo, sin build.
4. "Deploy" — Netlify te da una URL gratuita al instante (se puede
   personalizar el subdominio desde "Site settings").

(Vercel funciona igual de simple: "Import" el repo y "Deploy", sin comandos de build).

## Notas

- El logo real de LUATEC está en `assets/img/logo.jpg`; el favicon se generó
  a partir de esa misma imagen (`assets/img/favicon.png`).
- Los íconos de productos y proceso son SVG propios (sin licencias de terceros).
- Bootstrap 5 y la librería de animaciones AOS se cargan por CDN, así que
  necesitás conexión a internet para verlos con sus estilos/animaciones completos.
