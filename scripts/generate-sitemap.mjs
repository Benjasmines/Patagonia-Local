import fs from 'fs';
import path from 'path';

const siteUrl = 'https://patagonalocal.cl';
const outputDir = 'dist';
const sitemapPath = path.join(outputDir, 'sitemap.xml');

const staticRoutes = [
  { url: '/', changefreq: 'daily', priority: 1.0 },
  { url: '#inicio', changefreq: 'weekly', priority: 0.9 },
  { url: '#directorio', changefreq: 'daily', priority: 0.9 },
  { url: '#turismo', changefreq: 'weekly', priority: 0.8 },
  { url: '#datos-utiles', changefreq: 'weekly', priority: 0.7 },
  { url: '#anunciate', changefreq: 'monthly', priority: 0.6 },
];

const categoryRoutes = [
  'gastronomia',
  'alojamiento',
  'turismo',
  'comercio',
  'salud',
  'automotriz',
  'construccion',
  'profesionales',
].map(cat => ({ url: `#directorio?cat=${cat}`, changefreq: 'weekly', priority: 0.7 }));

const businessRoutes = [
  'la-marmita',
  'hotel-cabo-de-hornos',
  'australis-expediciones',
  'kau-ku-artesanias',
  'farmacia-cruz-verde-punta-arenas',
  'taller-mecanico-patagonia',
  'ferreteria-el-magallanes',
  'estudio-juridico-austral',
  'cafe-con-leche',
  'hostal-patagonia-sur',
  'navegacion-austral',
  'zona-franca-modulo-central',
].map(slug => ({ url: `/directorio/${slug}`, changefreq: 'monthly', priority: 0.6 }));

const tourismRoutes = [
  'costanera-estrecho-magallanes',
  'fuerte-bulnes',
  'reserva-nacional-magallanes',
  'zona-franca-punta-arenas',
  'isla-magdalena-pinguinos',
  'cementerio-municipal-punta-arenas',
  'museo-nao-victoria',
  'plaza-de-armas-munoz-gamero',
].map(slug => ({ url: `/turismo/${slug}`, changefreq: 'monthly', priority: 0.6 }));

const allRoutes = [...staticRoutes, ...categoryRoutes, ...businessRoutes, ...tourismRoutes];

function generateSitemap() {
  const today = new Date().toISOString().split('T')[0];
  
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${allRoutes.map(route => `  <url>
    <loc>${siteUrl}${route.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  fs.writeFileSync(sitemapPath, xml);
  console.log(`✅ Sitemap generado en ${sitemapPath} con ${allRoutes.length} URLs`);
}

generateSitemap();