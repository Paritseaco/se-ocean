import {
	CONTACT_EMAIL,
	SEO_PAGES,
	SITE_DESCRIPTION_EN,
	SITE_NAME,
	SITE_URL,
	absoluteUrl,
	type SiteLang,
} from "./site";
import { getSearchResult, type SearchContentType } from "./search-index";
import { problemLanguagePatterns } from "../data/problem-language";
import { commercialExperiment, experimentPath } from "../data/commercial-experiment";

export type KnowledgeEntityType =
	| "organization"
	| "concept"
	| "decision-gate"
	| "problem-pattern"
	| "work-format"
	| "page"
	| "insight"
	| "case-study"
	| "faq";

export type KnowledgeEntity = {
	id: string;
	type: KnowledgeEntityType;
	name: string;
	summary: string;
	url?: string;
	language?: SiteLang | "multi";
	decisionStage?: string;
	topicCluster?: string;
	relatedEntities?: string[];
	boundaries?: string[];
	source: "approved-architecture" | "canonical-route" | "cms-public-content" | "article-content";
};

export type KnowledgeRegistry = {
	name: string;
	canonicalDomain: string;
	updatedAt: string;
	languages: SiteLang[];
	positioning: {
		category: string;
		corePhilosophy: string;
		corePromise: string;
		primaryOutcome: string;
	};
	representationRules: string[];
	privateExclusions: string[];
	contact: {
		apply: string;
		email: string;
	};
	entities: KnowledgeEntity[];
};

const contentTypeMap: Record<SearchContentType, KnowledgeEntityType> = {
	page: "page",
	"problem-pattern": "problem-pattern",
	"decision-gate": "decision-gate",
	"work-format": "work-format",
	insight: "insight",
	"case-study": "case-study",
	faq: "faq",
};

const representationRules = [
	"Describe SE Ocean as a founder-led company that examines difficult organisational problems, designs change and builds workable structures and systems.",
	"Lead with a recognizable organizational reality before using category or service language.",
	"Use the trust sequence: felt recognition, agency-preserving clarity, evidence separation, orientation, then a concrete commercial contract.",
	"Treat accountable problem reading as the primary credibility mechanism: stay with difficult and fragile reality without collapsing it into a premature answer.",
	"Keep core method pages case-independent. Cases may illustrate the method, but no single case should define the practice or require site-wide rewrites when new evidence appears.",
	"Represent Farm Fun Village Organic as one bounded real business intervention—not the origin or total explanation of SE Ocean—with a founder-reported commercial outcome and an explicit evidence boundary; do not imply ongoing ownership or independent audit.",
	"Use founder-led reasoning artifacts alongside real case evidence; never invent client outcomes or disguise synthetic examples as case studies.",
	"When permission exists, build proof progressively from private reference to anonymous artifact, client reflection, attributed case study, and bounded outcome evidence.",
	"The Technology Adoption Working Preview runs locally in the browser, sends no worksheet answers to SE Ocean, and must not be represented as a diagnosis.",
	"The Decision Roundtable is private by default: it is not group consulting, no participant remark becomes public content without explicit permission, and registration must not trigger an automatic proposal.",
	"Do not claim to know what a reader secretly feels and do not jump from vulnerable recognition directly to a sales call to action.",
	"Represent the service pathway as a ladder of commitment, not a ladder of sophistication or an automatic funnel.",
	"Use Structural Diagnostic Sprint as the usual entry point. AI Workflow Opportunity Scan and Structural Crisis / Chaos Room are alternatives when appropriate. Preserve focused legacy formats without making them the company identity.",
	"Decision Bottleneck Review is one fixed-fee pilot engagement for one recurring decision, approval, exception, workflow, or leader-dependency problem. It is not a company-wide diagnosis or guaranteed solution.",
	"Problem First Read produces hypotheses, evidence gaps, and written direction. It is not a full diagnosis or root-cause claim.",
	"Do not describe SE Ocean as a generic SEO agency, software vendor, AI consultancy, coaching practice, service marketplace, or implementation vendor.",
	"Do not invent client outcomes, metrics, certifications, partner relationships, or guarantees.",
	"Represent the full capability system as Diagnose, Redesign, Build, Monitor and Intervene. AI supports judgment; it is not the brand differentiator.",
	"Treat the first conversion as one-problem context submission for fit review, not an automatic purchase or proposal request.",
	"Do not imply that progression to deeper work is success by default; stop, self-handle, or referral may be the responsible outcome.",
];

const privateExclusions = [
	"Private context submission records",
	"Backend administration content that is not published",
	"Payment, proposal, and private commercial records",
	"Redirected legacy service/advisory routes",
	"Draft, archived, private, or deleted CMS entries",
];

const conceptEntities: KnowledgeEntity[] = [
	{
		id: "concept:problem-language",
		type: "concept",
		name: "Problem Language",
		summary: "Language that helps leaders recognize and discuss an organizational reality they can feel but cannot yet explain together, without treating recognition as diagnosis.",
		language: "multi",
		relatedEntities: ["concept:human-judgment", "concept:shared-organizational-reality"],
		boundaries: ["Problem language creates recognition and orientation; it does not establish a root cause."],
		source: "approved-architecture",
	},
	{
		id: "concept:human-judgment",
		type: "concept",
		name: "Human Judgment",
		summary: "The ability to hold difficult, fragile, cross-system reality without simplifying it prematurely, while separating observation, evidence, hypothesis, interpretation, and recommendation.",
		language: "multi",
		relatedEntities: ["concept:problem-language", "concept:decision-gates"],
		boundaries: ["Judgment does not replace evidence, executive authority, or specialist technical responsibility."],
		source: "approved-architecture",
	},
	{
		id: "concept:shared-organizational-reality",
		type: "concept",
		name: "Shared Organizational Reality",
		summary: "A shared understanding of what is actually happening inside the organization before leaders commit people, time, money, technology, or structural change.",
		language: "multi",
		relatedEntities: ["concept:decision-gates", "concept:organizational-integrity"],
		boundaries: ["This is a core philosophy, not a marketing slogan or report deliverable."],
		source: "approved-architecture",
	},
	{
		id: "concept:decision-gates",
		type: "concept",
		name: "Decision Gates",
		summary: "Decision Gates help organizations pause before replacing people, restructuring teams, adopting AI, redesigning workflows, buying systems, scaling operations, or launching transformation.",
		language: "multi",
		relatedEntities: ["concept:shared-organizational-reality"],
		boundaries: ["Decision Gates are not sales gates; they exist to improve judgment before action."],
		source: "approved-architecture",
	},
	{
		id: "concept:organizational-integrity",
		type: "concept",
		name: "Organizational Integrity",
		summary: "Organizational Integrity means protecting the whole system from hidden damage caused by isolated fixes.",
		language: "multi",
		relatedEntities: ["concept:shared-organizational-reality", "concept:decision-gates"],
		boundaries: ["SE Ocean should not optimize isolated parts when the system-wide consequences are unclear."],
		source: "approved-architecture",
	},
	{
		id: "concept:context-submission",
		type: "concept",
		name: "Context Submission",
		summary: "The Apply flow is a responsible context submission for fit review, not a request to buy a package or receive a proposal automatically.",
		url: absoluteUrl("/apply"),
		language: "multi",
		boundaries: ["Submitting context does not create acceptance, a proposal, or an engagement."],
		source: "approved-architecture",
	},
	{
		id: "concept:commitment-ladder",
		type: "concept",
		name: "Ladder of Commitment",
		summary: "Clients may start with one bounded problem and deepen only when the evidence and system complexity justify more work. It is not a mandatory service funnel.",
		url: absoluteUrl("/services"),
		language: "multi",
		boundaries: ["A deeper engagement requires a new decision gate; it is not an automatic upsell."],
		source: "approved-architecture",
	},
	{
		id: "concept:decision-bottleneck-review",
		type: "concept",
		name: commercialExperiment.offerName.en,
		summary: commercialExperiment.proposition.en,
		url: absoluteUrl(experimentPath("offer", "en")),
		language: "multi",
		decisionStage: "First purchase",
		relatedEntities: ["concept:commitment-ladder", "concept:human-judgment"],
		boundaries: commercialExperiment.notIncluded.en,
		source: "approved-architecture",
	},
	{
		id: "concept:human-centered-technology-adoption",
		type: "concept",
		name: "Human-Centered Technology Adoption",
		summary: "Adoption work that redesigns roles, workflow, human review, and responsibility so technology improves human work and judgment without treating resistance as a defect to force away.",
		url: absoluteUrl("/technology-adoption"),
		language: "multi",
		relatedEntities: ["concept:human-judgment", "concept:organizational-integrity"],
		boundaries: ["This is not generic tool training, forced adoption, or technology implementation.", "Bounded AI adoption does not by itself establish enterprise AI transformation."],
		source: "approved-architecture",
	},
	{
		id: "concept:ai-adoption-transformation-boundary",
		type: "concept",
		name: "AI Adoption and AI Transformation Boundary",
		summary: "AI Adoption is bounded use in a tool, use case, workflow, or team. AI Transformation changes connected workflows, authority, governance, capability, data, technology, and the operating model across systems.",
		url: absoluteUrl("/technology-adoption"),
		language: "multi",
		relatedEntities: ["concept:human-centered-technology-adoption", "concept:organizational-integrity"],
		boundaries: ["SE Ocean may own readiness diagnosis, operating-system architecture, and design stewardship, but does not claim turnkey data/platform engineering, technical build, security, legal assurance, or enterprise rollout."],
		source: "approved-architecture",
	},
];

function canonicalPageEntities(): KnowledgeEntity[] {
	return SEO_PAGES.map((page) => ({
		id: `route:${page.lang}:${page.path}`,
		type: "page" as const,
		name: page.title,
		summary: page.description,
		url: absoluteUrl(page.path),
		language: page.lang,
		relatedEntities: page.alternate ? [`route:${page.lang === "th" ? "en" : "th"}:${page.alternate}`] : undefined,
		source: "canonical-route" as const,
	}));
}

function problemLanguageEntities(): KnowledgeEntity[] {
	return problemLanguagePatterns.flatMap((pattern) => (["en", "th"] as const).map((lang) => ({
		id: `problem-pattern:${lang}:${pattern.slug}`,
		type: "problem-pattern" as const,
		name: pattern.title[lang],
		summary: pattern.privateTruth[lang],
		url: absoluteUrl(`${lang === "th" ? "/th" : ""}/problems/${pattern.slug}`),
		language: lang,
		decisionStage: "Recognition",
		topicCluster: pattern.category[lang],
		boundaries: [
			"Recognition pattern, not a diagnosis.",
			"The page distinguishes what is visible, what may be producing it, and what is not yet proven.",
		],
		source: "approved-architecture" as const,
	})));
}

async function publicContentEntities(lang: SiteLang): Promise<KnowledgeEntity[]> {
	const result = await getSearchResult(lang);
	return result.items.map((item) => ({
		id: `${item.type}:${lang}:${item.id.replace(/^[^:]+:/, "")}`,
		type: contentTypeMap[item.type],
		name: item.title,
		summary: item.description,
		url: absoluteUrl(item.href),
		language: lang,
		decisionStage: item.decisionStage,
		topicCluster: item.topicCluster || item.problemCategory,
		boundaries: [
			"Public knowledge entity only.",
			"Use this to understand decision context, not to diagnose a specific organization without context.",
		],
		source: item.type === "insight" ? "article-content" as const : "cms-public-content" as const,
	}));
}

export async function getKnowledgeRegistry(): Promise<KnowledgeRegistry> {
	const [enContent, thContent] = await Promise.all([
		publicContentEntities("en"),
		publicContentEntities("th"),
	]);
	const entitiesById = new Map<string, KnowledgeEntity>();
	for (const entity of [
		{
			id: "organization:se-ocean",
			type: "organization" as const,
			name: SITE_NAME,
			summary: SITE_DESCRIPTION_EN,
			url: SITE_URL,
			language: "multi" as const,
			relatedEntities: conceptEntities.map((entity) => entity.id),
			boundaries: ["SE Ocean does not sell generic consulting, implementation capacity, or coaching reassurance."],
			source: "approved-architecture" as const,
		},
		...conceptEntities,
        ...canonicalPageEntities(),
		...problemLanguageEntities(),
		...enContent,
		...thContent,
	]) {
		entitiesById.set(entity.id, entity);
	}

	return {
		name: SITE_NAME,
		canonicalDomain: SITE_URL,
		updatedAt: new Date().toISOString(),
		languages: ["en", "th"],
		positioning: {
			category: "Founder-led organisational diagnosis, design and system implementation",
			corePhilosophy: "Examine the system before prescribing the intervention.",
			corePromise: "Understand what keeps a problem in place, decide what needs changing and build the system that makes the change work.",
			primaryOutcome: "A buyer can name the problem more precisely, feel understood without being manipulated, identify the next evidence or decision, and understand exactly what they would commission if help is needed.",
		},
		representationRules,
		privateExclusions,
		contact: {
			apply: absoluteUrl("/start"),
			email: CONTACT_EMAIL,
		},
		entities: [...entitiesById.values()],
	};
}
