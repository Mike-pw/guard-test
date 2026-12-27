// @ts-check
import markdoc from '@astrojs/markdoc';
import carapace from '@carapace-cms/astro';
import { defineConfig } from 'astro/config';
import { writeFileSync } from 'node:fs';

// L0 measurement: stands in for the package writing the host's headers file into the built site.
const headers = {
  name: 'l0-headers',
  hooks: {
    'astro:build:done': ({ dir }) => {
      writeFileSync(new URL('_headers', dir), '/*\n  X-L0-From-Build: yes\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: DENY\n');
    },
  },
};

export default defineConfig({
  integrations: [markdoc(), carapace({ layout: './src/layouts/Site.astro' }), headers],
});
