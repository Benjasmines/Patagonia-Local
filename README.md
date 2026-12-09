# Patagonia Local - Portal Regional

Portal regional, directorio comercial y guía turística de la Patagonia chilena. Optimizado para despliegue en **Cloudflare Pages**.

## 🚀 Stack Tecnológico

- **Framework**: Astro 5 + React 18 + TypeScript
- **Estilos**: Tailwind CSS (Mobile-first, diseño responsivo)
- **Iconos**: Lucide React
- **Datos**: Archivos TypeScript estructurados (`src/data/`)
- **Despliegue**: Cloudflare Pages (build estático + Functions)
- **SEO**: Meta tags completos, Open Graph, JSON-LD, Sitemap, Robots.txt

## 📁 Estructura del Proyecto

```
patagonia-local/
├── public/
│   ├── _headers          # Reglas de caché y seguridad para Cloudflare
│   ├── _redirects        # Redirecciones SPA
│   ├── robots.txt        # Robots.txt
│   ├── favicon.svg       # Favicon
│   └── site.webmanifest  # PWA Manifest
├── src/
│   ├── components/
│   │   ├── sections/     # Secciones de la landing page
│   │   └── ui/           # Componentes UI reutilizables
│   ├── data/             # Datos tipados (comercios, turismo, servicios)
│   ├── layouts/          # Layout principal
│   ├── pages/            # Páginas (index.astro)
│   ├── styles/           # Estilos globales
│   └── utils/            # Utilidades y helpers
├── functions/
│   └── api/
│       └── contacto.ts   # Cloudflare Pages Function (formulario B2B)
├── scripts/
│   └── generate-sitemap.mjs  # Generador de sitemap.xml
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── wrangler.toml         # Configuración Cloudflare Pages
└── package.json
```

## 🛠️ Desarrollo Local

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

## 🌐 Despliegue en Cloudflare Pages

### Opción 1: Conectar repositorio (Recomendado)

1. Push a GitHub/GitLab
2. En Cloudflare Dashboard > Pages > "Create a project"
3. Conecta tu repositorio
4. Configuración de build:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/` (o subdirectorio si está en monorepo)
5. Variables de entorno (opcional):
   - `CONTACT_EMAIL`: Email para notificaciones de formulario
   - `CONTACT_WEBHOOK_URL`: Webhook Slack/Discord
   - `TURNSITE_SECRET`: API Key de Resend (para emails)
6. Deploy!

### Opción 2: Wrangler CLI

```bash
# Login
npx wrangler login

# Deploy directo
npm run build && npx wrangler pages deploy dist --project-name=patagonia-local
```

### Configuración `wrangler.toml`

El archivo incluye:
- `pages_build_output_dir = "dist"`
- Headers de caché óptimos (`/assets/*`, `/_astro/*` → 1 año)
- Headers de seguridad (CSP, X-Frame-Options, etc.)
- Redirecciones SPA en `_redirects`

## 📊 Datos y Contenido

Los datos se gestionan en `src/data/` como archivos TypeScript tipados:

- `comercios.ts`: 12 comercios de ejemplo (restaurantes, hoteles, tours, etc.)
- `turismo.ts`: 8 atractivos turísticos (Costanera, Fuerte Bulnes, Pingüinos, etc.)
- `servicios.ts`: Emergencias, pasos fronterizos, transbordadores, clima
- `categories.ts`: 8 categorías con iconos, colores y contadores

Para migrar a CMS/API/Cloudflare D1: reemplazar imports por fetches.

## 🎨 Personalización

### Colores (tailwind.config.mjs)
```js
colors: {
  primary: { DEFAULT: '#0F2942', light: '#1e3a5f', dark: '#0a1d33' },
  accent: { turquoise: '#0284C7', amber: '#F59E0B' },
  // ...
}
```

### Tipografía
- **Display/Headers**: Plus Jakarta Sans
- **Body**: Inter
- Cargadas desde Google Fonts con `preconnect` y `preload`

## ♿ Accesibilidad

- Semántica HTML5 correcta
- Contraste WCAG AA
- Navegación por teclado
- ARIA labels en elementos interactivos
- Focus visible en todos los elementos
- `prefers-reduced-motion` respetado

## 🔍 SEO Técnico

- Meta tags completos + Open Graph + Twitter Cards
- JSON-LD: `WebSite` (SearchAction), `Organization`, `LocalBusiness`, `ItemList`
- `robots.txt` y `sitemap.xml` (generado en build)
- URLs canónicas
- Imágenes con `alt` descriptivos
- Datos estructurados en cada ficha de comercio/atractivo

## 📱 PWA Ready

- `site.webmanifest` con shortcuts
- Iconos múltiples tamaños
- `theme-color` meta tag
- Service Worker se puede agregar fácilmente

## 🧪 Scripts Disponibles

```bash
npm run dev          # Dev server (puerto 4321)
npm run build        # Build producción en /dist
npm run preview      # Preview build local
npm run astro        # CLI de Astro
node scripts/generate-sitemap.mjs  # Genera sitemap.xml manualmente
```

## 📝 Licencia

MIT - Libre para uso comercial y personal.

## 🤝 Contribuir

1. Fork del repo
2. Crea branch (`git checkout -b feature/nueva-funcionalidad`)
3. Commit (`git commit -m 'feat: nueva funcionalidad'`)
4. Push (`git push origin feature/nueva-funcionalidad`)
5. Pull Request

---

**Desarrollado con ❤️ para la comunidad de Magallanes**