// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://vadimfrolov.github.io',
	base: '/Astro-Blog',
	integrations: [mdx(), sitemap()],
	// All CSS is ~3.5 kB gzipped: inlining it saves a render-blocking round trip on every first visit.
	build: {
		inlineStylesheets: 'always',
	},
	// Prefetch on hover/focus: navigation still feels instant on desktop,
	// while phones no longer download every page that scrolls past.
	prefetch: {
		prefetchAll: true,
		defaultStrategy: 'hover',
	},
	// Keep HTML-aware whitespace handling (Astro 7 defaults to 'jsx')
	compressHTML: true,
	markdown: {
		shikiConfig: {
			themes: {
				light: 'github-light',
				dark: 'github-dark',
			},
		},
	},
	experimental: {
		// Better developer experience with content collections
		contentIntellisense: true,
		// Chrome DevTools workspace integration for live editing
		chromeDevtoolsWorkspace: true,
	},
});
