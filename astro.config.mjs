import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig, memoryCache } from "astro/config";
import emdash from "emdash/astro";

// Captured at build time on the machine running `astro build`. Injected
// as a string literal into the bundle by Vite's `define`. Used by
// src/pages/sitemap.xml.ts as a stable `lastmod` value.
// (Cloudflare Workers module-init has Date.now() === 0, so we cannot
// compute this at runtime module-init.)
const BUILD_TIME_ISO = new Date().toISOString().split("T")[0];

export default defineConfig({
	site: "https://seocean.co.th",
	output: "server",
	adapter: cloudflare({ inspectorPort: false }),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		react(),
		emdash({
			database: d1({ binding: "DB", session: "auto" }),
			storage: r2({ binding: "MEDIA" }),
		}),
	],
	devToolbar: { enabled: false },
	experimental: {
		cache: { provider: memoryCache({ max: 200 }) },
	},
	vite: {
		define: {
			__BUILD_TIME_ISO__: JSON.stringify(BUILD_TIME_ISO),
		},
	},
});
