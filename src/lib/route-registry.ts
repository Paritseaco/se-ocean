export type SiteLang = "en" | "th";

export type CanonicalRoute = {
	id: string;
	path: string;
	thPath: string;
	title: string;
	description: string;
	priority: number;
	changefreq: "weekly" | "monthly";
	sitemap: boolean;
	robots: "index" | "noindex";
};

export type RedirectRule = {
	from: string;
	to: string;
	status: 301;
	reason: "legacy" | "locale" | "domain" | "quarantine";
};

const monthly = "monthly" as const;

export const CANONICAL_ROUTES = [
	{
		id: "home",
		path: "/",
		thPath: "/th",
		title: "SE Ocean — Shared Reality Before Organizational Change",
		description: "SE Ocean helps organizations create shared reality before change begins, reducing the risk of solving the wrong problem.",
		priority: 1,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "problems",
		path: "/problems",
		thPath: "/th/problems",
		title: "Problems — SE Ocean",
		description: "Decision gates for recurring organizational problems, AI adoption, workflow friction, and leadership bottlenecks.",
		priority: .96,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "problem-same-problems-return",
		path: "/problems/same-problems-return",
		thPath: "/th/problems/same-problems-return",
		title: "The Same Problems Keep Returning",
		description: "A decision gate for organizations facing recurring problems after hiring, restructuring, tools, or new initiatives.",
		priority: .9,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "problem-ai-adoption-unclear",
		path: "/problems/ai-adoption-unclear",
		thPath: "/th/problems/ai-adoption-unclear",
		title: "AI Adoption Is Moving Faster Than Accountability",
		description: "A decision gate for organizations adopting AI before work, oversight, permissions, and review are clear.",
		priority: .88,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "problem-workflow-creates-activity",
		path: "/problems/workflow-creates-activity",
		thPath: "/th/problems/workflow-creates-activity",
		title: "Workflows Create Activity But Not Progress",
		description: "A decision gate for workflow, dashboard, and operating model redesign before the real decision path is understood.",
		priority: .88,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "problem-leaders-become-bottlenecks",
		path: "/problems/leaders-become-bottlenecks",
		thPath: "/th/problems/leaders-become-bottlenecks",
		title: "Leaders Become Decision Bottlenecks",
		description: "A decision gate for founder, executive, and leadership bottlenecks that may reflect unclear authority rather than weak teams.",
		priority: .88,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "how-we-think",
		path: "/how-we-think",
		thPath: "/th/how-we-think",
		title: "How We Think — SE Ocean",
		description: "The SE Ocean philosophy: create shared organizational reality before change begins.",
		priority: .94,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "how-we-work",
		path: "/how-we-work",
		thPath: "/th/how-we-work",
		title: "How We Work — SE Ocean",
		description: "How SE Ocean moves from uncertainty to shared reality, intervention design, internal capability, and strategic guidance.",
		priority: .94,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "decision-risk-self-assessment",
		path: "/decision-risk-self-assessment",
		thPath: "/th/decision-risk-self-assessment",
		title: "Decision Risk Self-Assessment — SE Ocean",
		description: "A 10-question self-assessment to identify whether the next organizational decision is at risk of solving the wrong problem.",
		priority: .92,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "work-reality-mapping",
		path: "/work-with-us/reality-mapping",
		thPath: "/th/work-with-us/reality-mapping",
		title: "Reality Mapping — SE Ocean",
		description: "Understand what is actually happening before changing people, workflows, structures, technology, or strategy.",
		priority: .9,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "work-systems-architecture",
		path: "/work-with-us/systems-architecture",
		thPath: "/th/work-with-us/systems-architecture",
		title: "Systems Architecture — SE Ocean",
		description: "Design the right changes once reality becomes clear.",
		priority: .88,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "work-implementation-stewardship",
		path: "/work-with-us/implementation-stewardship",
		thPath: "/th/work-with-us/implementation-stewardship",
		title: "Implementation Stewardship — SE Ocean",
		description: "Protect the integrity of change while it is being built.",
		priority: .86,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "work-strategic-advisory",
		path: "/work-with-us/strategic-advisory",
		thPath: "/th/work-with-us/strategic-advisory",
		title: "Strategic Advisory — SE Ocean",
		description: "Navigate future complexity without creating new organizational dependency.",
		priority: .86,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "learning",
		path: "/learning",
		thPath: "/th/learning",
		title: "Learning & Capability Building — SE Ocean",
		description: "Executive briefings, applied workshops, and capability programmes for decision systems, operating models, AI workflows, and structural coherence.",
		priority: .86,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "case-studies",
		path: "/case-studies",
		thPath: "/th/case-studies",
		title: "Case Studies — SE Ocean",
		description: "Evidence of decision patterns, prototypes, and selected work without overstating outcomes.",
		priority: .82,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "insights",
		path: "/insights",
		thPath: "/th/insights",
		title: "Insights — SE Ocean",
		description: "Analysis on decision systems, operating models, AI workflows, search, growth, and structural coherence.",
		priority: .78,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "search",
		path: "/search",
		thPath: "/th/search",
		title: "Search Decision Context — SE Ocean",
		description: "Search public decision-first SE Ocean content across problem patterns, Decision Gates, work formats, insights, case studies, and FAQ.",
		priority: .72,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "about",
		path: "/about",
		thPath: "/th/about",
		title: "About Parit Ritchai and SE Ocean",
		description: "Parit Ritchai works where systems, decisions, technology, and human experience stop aligning.",
		priority: .9,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "faq",
		path: "/faq",
		thPath: "/th/faq",
		title: "FAQ — SE Ocean",
		description: "Fit, process, boundaries, commercial terms, and what to expect before starting a conversation with SE Ocean.",
		priority: .76,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
	{
		id: "apply",
		path: "/apply",
		thPath: "/th/apply",
		title: "Share your context with SE Ocean",
		description: "Share essential context for fit, scope, and the right starting point. Every submission is reviewed within three business days.",
		priority: .85,
		changefreq: monthly,
		sitemap: true,
		robots: "index",
	},
] as const satisfies CanonicalRoute[];

export const QUARANTINED_ROUTES = [
	"/booking",
	"/th/booking",
	"/booking/confirm",
	"/th/booking/confirm",
] as const;

export const LEGACY_REDIRECTS: RedirectRule[] = [
	{ from: "/services", to: "/how-we-work", status: 301, reason: "legacy" },
	{ from: "/advisory", to: "/how-we-work", status: 301, reason: "legacy" },
	{ from: "/method", to: "/how-we-work", status: 301, reason: "legacy" },
	{ from: "/work", to: "/case-studies", status: 301, reason: "legacy" },
	{ from: "/services/life-decision", to: "/work-with-us/strategic-advisory", status: 301, reason: "legacy" },
	{ from: "/services/business-clarity", to: "/work-with-us/reality-mapping", status: 301, reason: "legacy" },
	{ from: "/services/complex-navigation", to: "/work-with-us/strategic-advisory", status: 301, reason: "legacy" },
	{ from: "/services/systems-diagnosis", to: "/work-with-us/reality-mapping", status: 301, reason: "legacy" },
	{ from: "/services/crisis-navigation", to: "/work-with-us/strategic-advisory", status: 301, reason: "legacy" },
	{ from: "/services/system-clarity-review", to: "/work-with-us/reality-mapping", status: 301, reason: "legacy" },
	{ from: "/services/decision-operating-system-diagnostic", to: "/work-with-us/reality-mapping", status: 301, reason: "legacy" },
	{ from: "/services/operating-model-workflow-architecture", to: "/work-with-us/systems-architecture", status: 301, reason: "legacy" },
	{ from: "/services/ai-workflow-architecture", to: "/work-with-us/systems-architecture", status: 301, reason: "legacy" },
	{ from: "/services/search-discovery-systems", to: "/work-with-us/systems-architecture", status: 301, reason: "legacy" },
	{ from: "/services/implementation-stewardship", to: "/work-with-us/implementation-stewardship", status: 301, reason: "legacy" },
	{ from: "/advisory/strategic-systems", to: "/work-with-us/strategic-advisory", status: 301, reason: "legacy" },
	{ from: "/advisory/founder-pattern", to: "/work-with-us/strategic-advisory", status: 301, reason: "legacy" },
	{ from: "/advisory/founder-advisory", to: "/work-with-us/strategic-advisory", status: 301, reason: "legacy" },
	{ from: "/reading", to: "/work-with-us/strategic-advisory", status: 301, reason: "legacy" },
	{ from: "/hybrid-coaching", to: "/work-with-us/strategic-advisory", status: 301, reason: "legacy" },
	{ from: "/problem-clarity-sprint", to: "/work-with-us/reality-mapping", status: 301, reason: "legacy" },
	{ from: "/diagnosis", to: "/work-with-us/reality-mapping", status: 301, reason: "legacy" },
	{ from: "/transformation", to: "/work-with-us/systems-architecture", status: 301, reason: "legacy" },
	{ from: "/performance", to: "/work-with-us/systems-architecture", status: 301, reason: "legacy" },
	{ from: "/automation", to: "/work-with-us/systems-architecture", status: 301, reason: "legacy" },
	{ from: "/intervention", to: "/work-with-us/strategic-advisory", status: 301, reason: "legacy" },
	{ from: "/contact", to: "/apply", status: 301, reason: "legacy" },
	{ from: "/start", to: "/problems", status: 301, reason: "legacy" },
	{ from: "/single-decision-authority", to: "/th/about", status: 301, reason: "legacy" },
	{ from: "/approach", to: "/how-we-work", status: 301, reason: "legacy" },
	{ from: "/th/services", to: "/th/how-we-work", status: 301, reason: "legacy" },
	{ from: "/th/advisory", to: "/th/how-we-work", status: 301, reason: "legacy" },
	{ from: "/th/method", to: "/th/how-we-work", status: 301, reason: "legacy" },
	{ from: "/th/work", to: "/th/case-studies", status: 301, reason: "legacy" },
	{ from: "/th/services/system-clarity-review", to: "/th/work-with-us/reality-mapping", status: 301, reason: "legacy" },
	{ from: "/th/services/decision-operating-system-diagnostic", to: "/th/work-with-us/reality-mapping", status: 301, reason: "legacy" },
	{ from: "/th/services/operating-model-workflow-architecture", to: "/th/work-with-us/systems-architecture", status: 301, reason: "legacy" },
	{ from: "/th/services/ai-workflow-architecture", to: "/th/work-with-us/systems-architecture", status: 301, reason: "legacy" },
	{ from: "/th/services/search-discovery-systems", to: "/th/work-with-us/systems-architecture", status: 301, reason: "legacy" },
	{ from: "/th/services/implementation-stewardship", to: "/th/work-with-us/implementation-stewardship", status: 301, reason: "legacy" },
	{ from: "/th/advisory/strategic-systems", to: "/th/work-with-us/strategic-advisory", status: 301, reason: "legacy" },
	{ from: "/th/advisory/founder-pattern", to: "/th/work-with-us/strategic-advisory", status: 301, reason: "legacy" },
	{ from: "/th/advisory/founder-advisory", to: "/th/work-with-us/strategic-advisory", status: 301, reason: "legacy" },
] as const;

export const ENGLISH_PREFIX_REDIRECTS: RedirectRule[] = [
	{ from: "/en", to: "/", status: 301, reason: "locale" },
	...LEGACY_REDIRECTS
		.filter((rule) => !rule.from.startsWith("/th/"))
		.map((rule) => ({ ...rule, from: `/en${rule.from}` })),
] as const;

export const REDIRECTS_BY_PATH = new Map<string, RedirectRule>(
	[...ENGLISH_PREFIX_REDIRECTS, ...LEGACY_REDIRECTS].map((rule) => [rule.from, rule]),
);

export function normalizeRoutePath(pathname: string) {
	return pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

export function getRedirectTarget(pathname: string) {
	const path = normalizeRoutePath(pathname);
	const direct = REDIRECTS_BY_PATH.get(path);
	if (direct) return direct.to;
	if (path.startsWith("/en/")) return path.replace(/^\/en/, "") || "/";
	return undefined;
}

export function isQuarantinedRoute(pathname: string) {
	const path = normalizeRoutePath(pathname);
	return QUARANTINED_ROUTES.some((route) => path === route || path.startsWith(`${route}/`));
}
