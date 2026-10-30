import { cmsData, type WebsiteLibrary } from '../lib/website-content';
export interface ServiceSubItem {
	title: string;
	description: string;
	useCase: string;
	deliverable: string;
}

export interface ServiceDiagramNode {
	label: string;
	thLabel?: string;
	tone?: "primary" | "accent" | "neutral";
}

/**
 * 3-row "spec sheet" displayed at the top of the service hero, matching
 * Brand CI slide 19. Optional — services without this just don't render
 * the meta block. Keep each value ≤ ~30 chars so the row stays single-line.
 */
export interface ServiceHeroMeta {
	scope: string;
	unit: string;
	next: string;
	thScope?: string;
	thUnit?: string;
	thNext?: string;
}

export interface ServiceDetail {
	slug: string;
	title: string;
	navLabel: string;
	kicker: string;
	summary: string;
	intro: string;
	/** Optional meta rows shown in hero (CI slide 19 pattern). */
	heroMeta?: ServiceHeroMeta;
	problemTitle: string;
	problem: string;
	entryPointsTitle: string;
	entryPoints: string[];
	outcomesTitle: string;
	outcomes: string[];
	scopeTitle: string;
	scope: string[];
	signalsTitle: string;
	signals: string[];
	subservicesTitle: string;
	subservicesIntro: string;
	subservices: ServiceSubItem[];
	diagramTitle: string;
	diagramIntro: string;
	diagramNodes: ServiceDiagramNode[];
	relatedServiceSlugs: string[];
	ctaLabel: string;
	metaTitle: string;
	metaDescription: string;
	/**
	 * Hex color used as the accent for this service page. It is exposed as a CSS variable
	 * `--service-accent` inside ServicePage. Allows each page to keep a distinct visual identity
	 * while sharing the same layout.
	 */
	accentColor: string;
	/**
	 * Identifier for the hero stripe/motif (e.g., the name of an SVG file or a CSS class).
	 * ServicePage will render a subtle animated background using this value.
	 */
	heroStripe: string;

	th?: Partial<{
		title: string;
		summary: string;
		intro: string;
		metaTitle: string;
		metaDescription: string;
		problemTitle: string;
		problem: string;
		entryPointsTitle: string;
		entryPoints: string[];
		outcomesTitle: string;
		outcomes: string[];
		scopeTitle: string;
		scope: string[];
		signalsTitle: string;
		signals: string[];
		subservicesTitle: string;
		subservicesIntro: string;
		subservices: ServiceSubItem[];
		diagramTitle: string;
		diagramIntro: string;
		ctaLabel: string;
	}>
}

export const services: ServiceDetail[] = cmsData<ServiceDetail[]>("services", "services", true);

export const servicesBySlug = new Proxy({} as Record<string, ServiceDetail>, {
 get: (_target, slug) => services.find(service => service.slug === slug),
});
