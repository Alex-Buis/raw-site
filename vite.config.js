import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react(), {
    name: 'site-url',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', process.env.VITE_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : ''))
  }, {
    name: 'robots-sitemap',
    generateBundle() {
      const site = process.env.VITE_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '');
      const pub = ['/', '/actus', '/galerie', '/membres', '/recrutement'];
      const priv = ['/ma-semaine', '/planning', '/pvp', '/compos', '/calendrier', '/sondages', '/liens', '/officiers', '/connexion'];
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: '# Site de la guilde RAW : seule la vitrine est référencée\nUser-agent: *\nAllow: /\n' + priv.map((p) => 'Disallow: ' + p).join('\n') + (site ? '\nSitemap: ' + site + '/sitemap.xml' : '') + '\n' });
      if (site) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + pub.map((p) => '  <url><loc>' + site + p + '</loc></url>').join('\n') + '\n</urlset>\n' });
    }
  }],
  base: process.env.VITE_BASE || '/',
  build: { chunkSizeWarningLimit: 900 }
});
