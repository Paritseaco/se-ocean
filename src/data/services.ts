export interface ServiceSubItem {
	title: string;
	description: string;
	useCase: string;
	deliverable: string;
}

export interface ServiceDiagramNode {
	label: string;
	tone?: "primary" | "accent" | "neutral";
}

export interface ServiceDetail {
	slug: string;
	title: string;
	navLabel: string;
	kicker: string;
	summary: string;
	intro: string;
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
}

export const services: ServiceDetail[] = [
	{
		slug: "diagnosis",
		title: "Diagnosis",
		navLabel: "Diagnosis",
		kicker: "Service 01",
		summary:
			"Structural examination of authority, responsibility, workflow, and decision logic.",
		intro:
			"Diagnosis is the right starting point when an organisation can no longer tell whether its operating difficulty is behavioural, procedural, or structural. SE Ocean examines the operating structure itself before recommending redesign, automation, or intervention.",
		problemTitle: "When diagnosis becomes necessary",
		problem:
			"Leadership absorbs decisions that should be structurally distributed, teams rely on repeated coordination meetings to maintain flow, and execution becomes stable only when someone keeps correcting the system manually.",
		entryPointsTitle: "Often starts with",
		entryPoints: [
			"Founder or executive dependence remains too high",
			"Workflow relies on manual coordination to stay functional",
			"Teams cannot trace ownership from issue to decision",
		],
		outcomesTitle: "What diagnosis establishes",
		outcomes: [
			"Where decision authority is structurally misplaced",
			"Which responsibilities are overlapping, absent, or materially misaligned",
			"How workflow design produces friction, delay, and unnecessary escalation",
			"What must be stabilised before further transformation begins",
		],
		scopeTitle: "Typical diagnostic scope",
		scope: [
			"Authority and accountability mapping",
			"Decision-path and workflow review",
			"Structural inconsistency analysis",
			"Initial risk and redesign priorities",
		],
		signalsTitle: "Common signals",
		signals: [
			"Too many issues escalate to founders or executive leadership",
			"Coordination depends on constant meetings and follow-up",
			"Teams cannot explain who owns a decision from beginning to end",
			"Transformation initiatives repeatedly stall without a clear cause",
		],
		subservicesTitle: "Standalone sub-services",
		subservicesIntro:
			"Diagnosis does not have to begin as a full programme. These narrower services can be used on their own where a targeted review is enough.",
		subservices: [
			{
				title: "Authority Mapping Review",
				description:
					"A focused examination of where formal authority, practical authority, and decision burden diverge.",
				useCase: "Used when decisions keep flowing back to senior leaders despite a formal structure being in place.",
				deliverable: "Authority map with points of contradiction and escalation risk.",
			},
			{
				title: "Workflow Logic Audit",
				description:
					"A targeted review of the operational path through which work, approval, and exception handling currently move.",
				useCase: "Used when teams keep coordination alive through meetings, follow-ups, and manual intervention.",
				deliverable: "Workflow fault map with structural bottlenecks and instability points.",
			},
			{
				title: "Structural Readiness Assessment",
				description:
					"A short-form review used before transformation, automation, or restructuring begins.",
				useCase: "Used when the organisation needs a quick judgement on whether change should begin yet at all.",
				deliverable: "Readiness view with recommended entry path.",
			},
		],
		diagramTitle: "Diagnostic frame",
		diagramIntro:
			"The diagnostic process follows the organisation from authority through responsibility into workflow and visible failure signals.",
		diagramNodes: [
			{ label: "Authority", tone: "primary" },
			{ label: "Responsibility", tone: "neutral" },
			{ label: "Workflow", tone: "neutral" },
			{ label: "Escalation", tone: "accent" },
		],
		relatedServiceSlugs: ["transformation", "automation", "intervention"],
		ctaLabel: "Request Diagnostic Review",
		metaTitle: "Structural Diagnosis Services",
		metaDescription:
			"Structural diagnosis services for organisations needing clarity on authority, responsibility, workflow, and decision architecture before change begins.",
	},
	{
		slug: "transformation",
		title: "Transformation",
		navLabel: "Transformation",
		kicker: "Service 02",
		summary:
			"Redesigning organisational structure so authority, execution, and accountability align.",
		intro:
			"Transformation follows diagnosis. It is not a cosmetic rebranding of process improvement. It is structural redesign intended to produce a more coherent and stable operating model.",
		problemTitle: "When transformation is required",
		problem:
			"The organisation understands its current defects, yet the structure still distributes authority poorly, creates decision bottlenecks, or leaves execution dependent on informal workarounds.",
		entryPointsTitle: "Often starts with",
		entryPoints: [
			"A known problem remains unresolved after repeated initiatives",
			"Authority sits in the wrong layer despite formal structure",
			"Execution still depends on informal workarounds",
		],
		outcomesTitle: "What transformation delivers",
		outcomes: [
			"A clearer structure of authority and decision ownership",
			"Better alignment between operational roles and actual responsibility",
			"Reduced dependence on escalation and managerial repair work",
			"A foundation for future performance and automation systems",
		],
		scopeTitle: "Typical transformation scope",
		scope: [
			"Redesign of responsibility boundaries",
			"Authority realignment across teams or layers",
			"Operating-model restructuring",
			"Execution and governance architecture refinement",
		],
		signalsTitle: "Common signals",
		signals: [
			"The organisation knows what is wrong but cannot implement a better structure",
			"New initiatives fail because the operating design remains unchanged",
			"Formal charts and practical authority do not correspond",
			"Leaders continue to operate as the hidden decision layer",
		],
		subservicesTitle: "Standalone sub-services",
		subservicesIntro:
			"Transformation can also be used in narrower units where the organisation needs one part of the redesign rather than the whole programme.",
		subservices: [
			{
				title: "Responsibility Boundary Redesign",
				description:
					"A focused restructuring of role boundaries where accountability is duplicated or unclear.",
				useCase: "Used when the organisation can see the friction clearly but only one layer of responsibility design needs to move first.",
				deliverable: "Revised responsibility architecture for the affected area.",
			},
			{
				title: "Decision Layer Realignment",
				description:
					"A narrower intervention addressing the organisational layer at which approval and control have become distorted.",
				useCase: "Used when approvals are trapped too high, too low, or in the wrong function entirely.",
				deliverable: "Decision placement model with revised escalation thresholds.",
			},
			{
				title: "Operating Model Refinement",
				description:
					"A targeted redesign of one business unit, team structure, or operating stream.",
				useCase: "Used when one business area needs structural redesign without opening a whole-company programme.",
				deliverable: "Scoped operating model blueprint.",
			},
		],
		diagramTitle: "Transformation frame",
		diagramIntro:
			"Transformation moves from structural diagnosis into redesigned authority, execution, and governance layers.",
		diagramNodes: [
			{ label: "Current State", tone: "neutral" },
			{ label: "Authority Reset", tone: "primary" },
			{ label: "Execution Design", tone: "neutral" },
			{ label: "Governance", tone: "accent" },
		],
		relatedServiceSlugs: ["diagnosis", "performance", "automation"],
		ctaLabel: "Discuss Transformation Scope",
		metaTitle: "Organisational Transformation Services",
		metaDescription:
			"Organisational transformation services for redesigning authority, execution, and accountability into a more coherent operating model.",
	},
	{
		slug: "automation",
		title: "Automation",
		navLabel: "Automation",
		kicker: "Service 03",
		summary:
			"Automation architecture built on validated structural logic rather than unresolved organisational confusion.",
		intro:
			"Automation should follow structural clarity. Otherwise it accelerates the wrong logic, hardens defects into systems, and increases operational complexity instead of reducing it.",
		problemTitle: "When automation architecture is required",
		problem:
			"The organisation wants to implement automation or AI, yet its current workflow, authority model, or decision logic is too unstable to automate safely.",
		entryPointsTitle: "Often starts with",
		entryPoints: [
			"Automation is being discussed before ownership is clear",
			"AI or workflow tooling is compounding confusion",
			"Approval and override logic have not been defined properly",
		],
		outcomesTitle: "What automation work addresses",
		outcomes: [
			"Which logic is structurally ready for automation",
			"Which defects must remain outside automation until resolved",
			"How automated decision paths should be governed",
			"How to avoid scaling poor organisational assumptions through technology",
		],
		scopeTitle: "Typical automation scope",
		scope: [
			"Automation-readiness review",
			"Operating logic validation",
			"AI and workflow architecture design",
			"Governance rules for automated decision paths",
		],
		signalsTitle: "Common signals",
		signals: [
			"Automation pilots create more confusion than efficiency",
			"Teams attempt to automate work no one has clearly defined",
			"Data, authority, and workflow ownership are split across too many actors",
			"Leadership expects technology to solve structural defects",
		],
		subservicesTitle: "Standalone sub-services",
		subservicesIntro:
			"Automation can also be used as a focused advisory service without entering a full transformation programme.",
		subservices: [
			{
				title: "Automation Readiness Review",
				description:
					"A targeted assessment of whether one workflow or function is structurally fit for automation.",
				useCase: "Used when a team wants to automate a workflow but needs a clear readiness verdict before investing further.",
				deliverable: "Readiness verdict with blocking issues and next steps.",
			},
			{
				title: "Decision Logic Design",
				description:
					"A focused design exercise for rule paths, overrides, approvals, and escalation behaviour in automated systems.",
				useCase: "Used when automation is technically possible but the governing logic is still incomplete or contested.",
				deliverable: "Decision logic framework for implementation.",
			},
			{
				title: "AI Governance Blueprint",
				description:
					"A narrower engagement defining human control, auditability, and exception handling around AI usage.",
				useCase: "Used when AI is already under discussion and control boundaries need defining before rollout.",
				deliverable: "Governance blueprint for controlled deployment.",
			},
		],
		diagramTitle: "Automation frame",
		diagramIntro:
			"Automation is treated as a controlled layer sitting on top of validated structural logic and governed exception paths.",
		diagramNodes: [
			{ label: "Validated Logic", tone: "primary" },
			{ label: "Automation Layer", tone: "neutral" },
			{ label: "Human Override", tone: "accent" },
			{ label: "Audit Trail", tone: "neutral" },
		],
		relatedServiceSlugs: ["diagnosis", "transformation", "performance"],
		ctaLabel: "Assess Automation Readiness",
		metaTitle: "Automation Readiness and AI Governance Services",
		metaDescription:
			"Automation readiness and AI governance services for organisations that need structural clarity before implementing workflow automation.",
	},
	{
		slug: "performance",
		title: "Performance",
		navLabel: "Performance",
		kicker: "Service 04",
		summary:
			"Governance and performance systems that preserve structural alignment over time.",
		intro:
			"Performance work begins once the operating structure is coherent enough to measure properly. It establishes governance, review, and accountability systems that reinforce the structure rather than distort it.",
		problemTitle: "When performance work is required",
		problem:
			"The organisation has begun to stabilise its structure, but it lacks reliable ways to maintain alignment, monitor execution quality, or stop governance from drifting back into informal control.",
		entryPointsTitle: "Often starts with",
		entryPoints: [
			"Metrics exist but do not map to real accountability",
			"Governance routines are reactive instead of structural",
			"Initial improvements fade because the discipline does not hold",
		],
		outcomesTitle: "What performance work delivers",
		outcomes: [
			"Performance systems linked to real accountability",
			"Governance mechanisms that support structural consistency",
			"Clearer review cadences and escalation thresholds",
			"Better long-term organisational stability after redesign",
		],
		scopeTitle: "Typical performance scope",
		scope: [
			"Governance design",
			"Performance measurement architecture",
			"Review and escalation design",
			"Stability mechanisms for post-transformation operation",
		],
		signalsTitle: "Common signals",
		signals: [
			"KPIs exist but do not reflect real operational ownership",
			"Governance becomes reactive and personality-dependent",
			"Structural improvements fade after initial implementation",
			"Reporting increases, yet clarity does not",
		],
		subservicesTitle: "Standalone sub-services",
		subservicesIntro:
			"Performance work can also be used on its own where the main need is governance, measurement, or operating discipline.",
		subservices: [
			{
				title: "Governance Review Design",
				description:
					"A focused redesign of meeting, review, and escalation structures.",
				useCase: "Used when governance exists on paper but not as a stable operating rhythm.",
				deliverable: "Governance cadence and decision review model.",
			},
			{
				title: "Performance Metric Architecture",
				description:
					"A narrower engagement to rebuild performance measurement around actual responsibility.",
				useCase: "Used when KPIs are present but still detached from who truly owns the work.",
				deliverable: "Metric architecture tied to structural accountability.",
			},
			{
				title: "Stability Controls",
				description:
					"A targeted design of control mechanisms to preserve alignment after redesign or automation.",
				useCase: "Used when earlier improvements are fading because no control layer is holding them in place.",
				deliverable: "Control framework and monitoring structure.",
			},
		],
		diagramTitle: "Performance frame",
		diagramIntro:
			"Performance work links governance rhythm, accountability, and operating feedback into one stabilising system.",
		diagramNodes: [
			{ label: "Governance", tone: "primary" },
			{ label: "Measurement", tone: "neutral" },
			{ label: "Review Cadence", tone: "neutral" },
			{ label: "Correction", tone: "accent" },
		],
		relatedServiceSlugs: ["transformation", "automation", "diagnosis"],
		ctaLabel: "Design Performance Architecture",
		metaTitle: "Performance Governance Services",
		metaDescription:
			"Performance governance services for maintaining structural alignment after organisational redesign, automation, or growth.",
	},
	{
		slug: "intervention",
		title: "Intervention",
		navLabel: "Intervention",
		kicker: "Service 05",
		summary:
			"Rapid structural entry for organisations in instability, exception state, or active breakdown.",
		intro:
			"Intervention is used when the organisation is no longer operating in a normal corrective mode. The priority is stabilisation, structural triage, and immediate clarity on critical authority conditions.",
		problemTitle: "When intervention is required",
		problem:
			"The organisation is already unstable. Decisions are blocked, authority is contested, operations are breaking down, or transformation pressure has exceeded the structure's capacity to hold together.",
		entryPointsTitle: "Often starts with",
		entryPoints: [
			"Operational breakdown is already visible",
			"Authority is contested in a high-pressure situation",
			"The organisation needs rapid stabilisation before redesign",
		],
		outcomesTitle: "What intervention prioritises",
		outcomes: [
			"Immediate structural stabilisation priorities",
			"Clarification of critical decision authority",
			"Reduced escalation chaos and operating uncertainty",
			"A viable pathway back to diagnosis and redesign",
		],
		scopeTitle: "Typical intervention scope",
		scope: [
			"Exception-state assessment",
			"Critical authority triage",
			"Stabilisation sequencing",
			"Immediate structural containment measures",
		],
		signalsTitle: "Common signals",
		signals: [
			"Operational breakdown is already visible",
			"Leadership cannot identify which layer holds authority",
			"Teams are working around the structure to keep the organisation functioning",
			"Urgent transformation pressure exists without a stable operating base",
		],
		subservicesTitle: "Standalone sub-services",
		subservicesIntro:
			"Intervention can also be used in a narrower emergency format where the organisation needs immediate structural triage only.",
		subservices: [
			{
				title: "Exception-State Triage",
				description:
					"A rapid assessment of where structural failure is currently producing the highest operational risk.",
				useCase: "Used when the organisation is already in visible instability and cannot wait for a full diagnostic cycle.",
				deliverable: "Emergency triage view with first-order stabilisation sequence.",
			},
			{
				title: "Critical Authority Clarification",
				description:
					"A focused intervention to establish immediate decision authority in a contested environment.",
				useCase: "Used when urgent work is blocked because no one can state who is entitled to decide now.",
				deliverable: "Temporary authority structure for stabilisation.",
			},
			{
				title: "Stabilisation Pathway",
				description:
					"A narrower programme defining how the organisation moves from disruption into controlled diagnosis.",
				useCase: "Used when rapid containment is needed first, with a clear bridge back into structured review afterwards.",
				deliverable: "Short-term containment and recovery pathway.",
			},
		],
		diagramTitle: "Intervention frame",
		diagramIntro:
			"Intervention compresses structural triage, authority clarification, and stabilisation into a rapid operating sequence.",
		diagramNodes: [
			{ label: "Breakdown", tone: "accent" },
			{ label: "Triage", tone: "primary" },
			{ label: "Authority Reset", tone: "neutral" },
			{ label: "Stabilisation", tone: "neutral" },
		],
		relatedServiceSlugs: ["diagnosis", "transformation", "performance"],
		ctaLabel: "Request Immediate Review",
		metaTitle: "Structural Intervention Services",
		metaDescription:
			"Structural intervention services for unstable organisations that require urgent authority clarification, triage, and stabilisation.",
	},
];

export const servicesBySlug = Object.fromEntries(
	services.map((service) => [service.slug, service]),
) as Record<string, ServiceDetail>;
