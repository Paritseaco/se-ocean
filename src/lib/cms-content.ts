export const asStringArray = (value: unknown) => {
	if (!Array.isArray(value)) return [];
	return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
};

export const textLines = (value: unknown) => {
	if (Array.isArray(value)) return asStringArray(value);
	return String(value ?? "")
		.split(/\r?\n/)
		.map((item) => item.replace(/^[-*•]\s*/, "").trim())
		.filter(Boolean);
};

export const caseStudyHref = (entry: { id?: string; data?: { canonical_path?: string } }, lang: "en" | "th") => {
	const canonicalPath = String(entry.data?.canonical_path || "").trim();
	if (canonicalPath && !/\/case-studies\/?$/.test(canonicalPath)) return canonicalPath;
	return `${lang === "th" ? '' : '/en'}/case-studies/${entry.id ?? ""}`;
};

export const isPublicContent = (entry: { data?: { status?: string; visibility?: string; language?: string } }, lang: "en" | "th") => {
	return entry.data?.status === "published" && entry.data?.language === lang && entry.data?.visibility !== "private";
};

export const byOrder = <T extends { data?: { order?: number }; id?: string }>(a: T, b: T) => {
	const orderA = a.data?.order ?? 999;
	const orderB = b.data?.order ?? 999;
	if (orderA !== orderB) return orderA - orderB;
	return String(a.id ?? "").localeCompare(String(b.id ?? ""));
};
