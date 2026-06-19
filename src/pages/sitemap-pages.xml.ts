import type { APIRoute } from "astro";
import { buildSitemapResponse } from "../lib/sitemap-response";

/**
 * Backward-compatibility alias for the canonical /sitemap.xml.
 *
 * History: an earlier deploy exposed /sitemap-pages.xml as the URL list
 * file and /sitemap.xml as a sitemap-index pointing to it. Search
 * engines that already indexed /sitemap-pages.xml continue to fetch it,
 * so we keep it serving the same merged content as /sitemap.xml.
 *
 * Submit /sitemap.xml going forward — this file exists only to avoid
 * 404s on previously-known sitemap references.
 */
export const GET: APIRoute = () => buildSitemapResponse();
