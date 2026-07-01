import type { APIRoute } from "astro";
import { getKnowledgeRegistry } from "../lib/knowledge-registry";

export const GET: APIRoute = async () => {
	const registry = await getKnowledgeRegistry();
	return new Response(JSON.stringify(registry, null, 2), {
		headers: {
			"Content-Type": "application/json; charset=utf-8",
			"Cache-Control": "public, max-age=0, s-maxage=300, must-revalidate",
		},
	});
};
