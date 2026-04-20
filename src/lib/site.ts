export const SITE_URL = "https://seocean.co.th";
export const SITE_NAME = "SE Ocean";
export const SITE_DESCRIPTION =
	"SE Ocean examines whether authority, responsibility, workflow, and system logic are structurally capable of holding before transformation, automation, or scale.";
export const SITE_LOCALE = "en";
export const SITE_LOGO_PATH = "/brand/se-ocean-logo.svg";
export const BOOKING_URL = "https://cal.com/parit/diagnostic";

export const ORGANIZATION_SCHEMA = {
	"@context": "https://schema.org",
	"@type": "Organization",
	name: SITE_NAME,
	url: SITE_URL,
	logo: new URL(SITE_LOGO_PATH, SITE_URL).toString(),
	description: SITE_DESCRIPTION,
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
};

export function absoluteUrl(pathname: string) {
	return new URL(pathname, SITE_URL).toString();
}
