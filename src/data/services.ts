export interface ServiceDetail {
	slug: string;
	title: string;
	navLabel: string;
	kicker: string;
	summary: string;
	intro: string;
	problemTitle: string;
	problem: string;
	outcomesTitle: string;
	outcomes: string[];
	scopeTitle: string;
	scope: string[];
	signalsTitle: string;
	signals: string[];
	ctaLabel: string;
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
			"Diagnosis is the starting point when an organisation can no longer tell whether its operating problems come from people, process, or structure. SE Ocean examines the architecture itself before recommending redesign, automation, or intervention.",
		problemTitle: "When diagnosis is needed",
		problem:
			"Leadership absorbs decisions that should be distributed, teams depend on repeated coordination meetings, and operational work becomes stable only when someone keeps manually correcting it.",
		outcomesTitle: "What diagnosis clarifies",
		outcomes: [
			"Where decision authority is structurally misplaced",
			"Which responsibilities are overlapping, missing, or misaligned",
			"How workflow design produces friction, delay, or escalation",
			"What must be stabilised before further transformation work begins",
		],
		scopeTitle: "Typical diagnostic work",
		scope: [
			"Authority and accountability mapping",
			"Decision-path and workflow review",
			"Structural inconsistency analysis",
			"Initial risk and redesign priorities",
		],
		signalsTitle: "Common signals",
		signals: [
			"Too many issues escalate to founders or executives",
			"Coordination depends on constant meetings and follow-up",
			"Teams cannot explain who owns a decision end to end",
			"Transformation initiatives keep stalling for unclear reasons",
		],
		ctaLabel: "Request Diagnostic Review",
		metaDescription:
			"Structural diagnosis for organisations needing clarity on authority, responsibility, workflow, and decision architecture.",
	},
	{
		slug: "transformation",
		title: "Transformation",
		navLabel: "Transformation",
		kicker: "Service 02",
		summary:
			"Redesigning organisational structure so authority, execution, and accountability align.",
		intro:
			"Transformation follows diagnosis. It is not an innovation theatre exercise or a rebranding of process improvement. It is structural redesign intended to produce a stable operating form.",
		problemTitle: "When transformation is needed",
		problem:
			"The organisation understands its current defects, but the operating structure still distributes authority poorly, creates decision bottlenecks, or leaves execution dependent on informal workarounds.",
		outcomesTitle: "What transformation delivers",
		outcomes: [
			"A clearer structure of authority and decision ownership",
			"Better alignment between operational roles and actual responsibility",
			"Reduced dependence on escalation and managerial repair work",
			"A foundation for future performance and automation systems",
		],
		scopeTitle: "Typical transformation work",
		scope: [
			"Redesign of responsibility boundaries",
			"Authority realignment across teams or layers",
			"Operating-model restructuring",
			"Execution and governance architecture refinement",
		],
		signalsTitle: "Common signals",
		signals: [
			"The organisation knows what is wrong but cannot implement a better structure",
			"New initiatives fail because the operating design stays the same",
			"Formal charts and real authority do not match",
			"Leaders still act as the hidden decision layer",
		],
		ctaLabel: "Discuss Transformation Scope",
		metaDescription:
			"Structural transformation service for redesigning authority, execution, and accountability into a coherent operating model.",
	},
	{
		slug: "automation",
		title: "Automation",
		navLabel: "Automation",
		kicker: "Service 03",
		summary:
			"Automation architecture built on validated structural logic, not on unresolved organisational confusion.",
		intro:
			"Automation should follow structural clarity. Otherwise it accelerates the wrong logic, hardens defects into systems, and increases operational complexity instead of reducing it.",
		problemTitle: "When automation architecture is needed",
		problem:
			"The organisation wants to implement automation or AI, but its current workflow, authority model, or decision logic is too unstable to automate safely.",
		outcomesTitle: "What automation work focuses on",
		outcomes: [
			"Identifying which logic is structurally ready for automation",
			"Separating automatable work from unresolved structural defects",
			"Designing automation around validated authority and workflow rules",
			"Reducing the risk of scaling bad organisational assumptions",
		],
		scopeTitle: "Typical automation work",
		scope: [
			"Automation-readiness review",
			"Operating logic validation",
			"AI and workflow architecture design",
			"Governance rules for automated decision paths",
		],
		signalsTitle: "Common signals",
		signals: [
			"Automation pilots create more confusion than efficiency",
			"Teams try to automate work no one has clearly defined",
			"Data, authority, and workflow responsibilities are split across too many owners",
			"Leadership expects tools to solve structural defects",
		],
		ctaLabel: "Assess Automation Readiness",
		metaDescription:
			"Automation architecture for organisations that need structural clarity before implementing AI or workflow automation.",
	},
	{
		slug: "performance",
		title: "Performance",
		navLabel: "Performance",
		kicker: "Service 04",
		summary:
			"Governance and performance systems that preserve structural alignment over time.",
		intro:
			"Performance work begins after the operating structure is coherent enough to measure meaningfully. It establishes governance, review, and accountability systems that reinforce the structure rather than distort it.",
		problemTitle: "When performance work is needed",
		problem:
			"The organisation has begun stabilising its structure, but it lacks reliable ways to maintain alignment, monitor execution quality, or keep governance from drifting back into informal control.",
		outcomesTitle: "What performance work delivers",
		outcomes: [
			"Performance systems linked to real accountability",
			"Governance mechanisms that support structural consistency",
			"Clearer review cadences and escalation thresholds",
			"Better long-term organisational stability after redesign",
		],
		scopeTitle: "Typical performance work",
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
			"Reporting increases, but clarity does not",
		],
		ctaLabel: "Design Performance Architecture",
		metaDescription:
			"Performance and governance system design for maintaining structural alignment after organisational redesign.",
	},
	{
		slug: "intervention",
		title: "Intervention",
		navLabel: "Intervention",
		kicker: "Service 05",
		summary:
			"Rapid structural entry for organisations in instability, exception state, or active breakdown.",
		intro:
			"Intervention is used when the organisation is no longer operating in a normal corrective mode. The priority is stabilisation, structural triage, and immediate clarification of critical authority conditions.",
		problemTitle: "When intervention is needed",
		problem:
			"The organisation is already unstable. Decisions are blocked, authority is contested, operations are breaking down, or transformation pressure has outrun the structure’s capacity to hold together.",
		outcomesTitle: "What intervention prioritises",
		outcomes: [
			"Immediate structural stabilisation priorities",
			"Clarification of critical decision authority",
			"Reduced escalation chaos and operating uncertainty",
			"A viable pathway back to diagnosis and redesign",
		],
		scopeTitle: "Typical intervention work",
		scope: [
			"Exception-state assessment",
			"Critical authority triage",
			"Stabilisation sequencing",
			"Immediate structural containment measures",
		],
		signalsTitle: "Common signals",
		signals: [
			"Operational breakdown is already visible",
			"Leadership cannot tell which layer holds authority",
			"Teams are working around the structure to keep the organisation alive",
			"Urgent transformation pressure exists without a stable operating base",
		],
		ctaLabel: "Request Immediate Review",
		metaDescription:
			"Structural intervention for unstable organisations requiring urgent authority clarification and stabilisation.",
	},
];

export const servicesBySlug = Object.fromEntries(
	services.map((service) => [service.slug, service]),
) as Record<string, ServiceDetail>;
