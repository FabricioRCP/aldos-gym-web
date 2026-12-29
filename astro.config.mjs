import { defineConfig, fontProviders } from 'astro/config';

// URL pública del sitio: alimenta la etiqueta canónica, Open Graph y los datos estructurados.
// Cambiarla cuando el gimnasio tenga su dominio.
export default defineConfig({
  site: 'https://aldos-gym-web.vercel.app',
  devToolbar: { enabled: false },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Sofia Sans Extra Condensed',
      cssVariable: '--letra-viga',
      weights: ['800 1000'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Impact', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Sofia Sans',
      cssVariable: '--letra-texto',
      weights: ['400 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Arial', 'sans-serif'],
    },
  ],
  // Ningún script queda escrito dentro del HTML: la política de vercel.json solo permite archivos propios.
  // cssMinify: el compactador mezcla `animation-timeline` con `animation` y deja quietas las animaciones del scroll.
  vite: { build: { assetsInlineLimit: 0, cssMinify: false } },
});
