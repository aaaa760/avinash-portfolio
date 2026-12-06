import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://aaaa760.github.io',
  base: '/avinash-portfolio',
  vite: { plugins: [tailwindcss()] },
});
