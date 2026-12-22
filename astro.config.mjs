// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import cloudflare from '@astrojs/cloudflare';

import sitemap from '@astrojs/sitemap';

import indexnow from 'astro-indexnow';

// https://astro.build/config
export default defineConfig({
  site: 'https://rossy.bycalvo.live',
  vite: {
    plugins: [tailwindcss()]
  },

  adapter: cloudflare(),
  integrations: [
    sitemap(),
    indexnow({
      key: '228db6c9c802423380c218ad0dfeb2f8'
    })
  ]
});