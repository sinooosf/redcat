import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import content from './src/content.js';

/** Writes the page title, description and link preview (Open Graph) from content.js into the HTML. */
function seoTags({ seo, lang, dir }) {
  const meta = (attrs) => ({ tag: 'meta', attrs, injectTo: 'head' });
  return {
    name: 'redcat-seo',
    transformIndexHtml: (html) => ({
      html: html.replace('<html lang="en">', `<html lang="${lang}" dir="${dir}">`),
      tags: [
        { tag: 'title', children: seo.title, injectTo: 'head' },
        meta({ name: 'description', content: seo.description }),
        meta({ property: 'og:type', content: 'website' }),
        meta({ property: 'og:site_name', content: 'Redcat' }),
        meta({ property: 'og:url', content: seo.url }),
        meta({ property: 'og:title', content: seo.title }),
        meta({ property: 'og:description', content: seo.description }),
        meta({ property: 'og:image', content: `${seo.url}/og.jpg` }),
        meta({ property: 'og:image:width', content: '1200' }),
        meta({ property: 'og:image:height', content: '630' }),
        meta({ name: 'twitter:card', content: 'summary_large_image' }),
      ],
    }),
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoTags(content)],
  server: { port: 5173, proxy: { '/api': 'http://localhost:4000' } },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/tests/setup.js',
    css: false,
    include: ['src/tests/**/*.test.{js,jsx}'],
  },
});
