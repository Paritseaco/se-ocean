import { getEmDashCollection } from "emdash";
import type { CacheHint } from "emdash";

export type ManagedPageBlock = {
	key?: string;
	eyebrow?: string;
	principle?: string;
	title?: string;
	body?: string;
	note?: string;
	cta_label?: string;
	cta_url?: string;
	items?: Array<{
		eyebrow?: string;
		title?: string;
		body?: string;
		note?: string;
		principle?: string;
		role?: string;
	}>;
};

export type ManagedPageCopy = {
	data?: {
		route_path?: string;
		language?: string;
		visibility?: string;
		title?: string;
		seo_description?: string;
		hero?: { eyebrow?: string; headline?: string; principle?: string; lede?: string };
		content_blocks?: ManagedPageBlock[];
		final_cta?: { headline?: string; body?: string; cta_label?: string; cta_url?: string };
	};
};

export async function getManagedPageCopy(routePath: string, language: "en" | "th") {
	try {
		const { entries, cacheHint } = await getEmDashCollection("pages", { status: "published", limit: 200 });
		return {
			entry: (entries as ManagedPageCopy[]).find((entry) => {
				const data = entry.data;
				return data?.route_path === routePath && data?.language === language && data?.visibility !== "private";
			}),
			cacheHint: cacheHint as CacheHint,
		};
	} catch {
		return { entry: undefined, cacheHint: {} as CacheHint };
	}
}

export function blockByKey(entry: ManagedPageCopy | undefined, key: string) {
	return entry?.data?.content_blocks?.find((block) => block.key === key);
}
