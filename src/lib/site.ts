export const SITE_URL = "https://seocean.co.th";
export const SITE_NAME = "SE Ocean";

export const SITE_DESCRIPTION_TH =
	"SE Ocean ช่วยเจ้าของธุรกิจและทีมบริหารเห็นปัญหาจริงของคน งาน ระบบ และการตัดสินใจ ก่อนเสียเงินกับทางแก้ที่ผิดจุด";
export const SITE_DESCRIPTION_EN =
	"SE Ocean examines whether authority, responsibility, workflow, and system logic are structurally capable of holding before transformation, automation, or scale.";

export const SITE_DESCRIPTION = SITE_DESCRIPTION_TH;

export const SITE_LOGO_PATH = "/brand/se-ocean-logo.svg";
export const BOOKING_URL = "https://cal.com/parit/diagnostic";
export const CONTACT_EMAIL = "parit.ritchai@gmail.com";

export type SiteLang = "th" | "en";

export const DEFAULT_LANG: SiteLang = "th";

export function localePath(lang: SiteLang, path: string) {
	const normalised = path.startsWith("/") ? path : `/${path}`;
	if (lang === "en") {
		return normalised === "/" ? "/en/" : `/en${normalised}`;
	}
	return normalised;
}

export function altLangPath(lang: SiteLang, path: string) {
	if (lang === "th") {
		return localePath("en", path);
	}
	const stripped = path.replace(/^\/en\/?/, "/");
	return stripped.startsWith("/") ? stripped : `/${stripped}`;
}

export const ORGANIZATION_SCHEMA = {
	"@context": "https://schema.org",
	"@type": "Organization",
	name: SITE_NAME,
	url: SITE_URL,
	logo: new URL(SITE_LOGO_PATH, SITE_URL).toString(),
	description: SITE_DESCRIPTION_EN,
	areaServed: [
		{
			"@type": "Country",
			name: "Thailand",
		},
		{
			"@type": "Place",
			name: "Global",
		},
	],
	knowsAbout: [
		"Organisational structure",
		"Decision authority",
		"Responsibility mapping",
		"Workflow design",
		"Automation readiness",
		"Governance systems",
	],
	contactPoint: {
		"@type": "ContactPoint",
		contactType: "sales",
		email: CONTACT_EMAIL,
		availableLanguage: ["th", "en"],
	},
};

export function absoluteUrl(pathname: string) {
	return new URL(pathname, SITE_URL).toString();
}
