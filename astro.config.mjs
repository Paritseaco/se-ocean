import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig, memoryCache } from "astro/config";
import emdash from "emdash/astro";
import contentEditor from './src/plugins/content-editor/descriptor.mjs';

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
			plugins: [contentEditor()],
		}),
	],
	devToolbar: { enabled: false },
	experimental: {
		// Leave memory for the CMS runtime while a crawler visits many routes.
		cache: { provider: memoryCache({ max: 8 }) },
	},
});
