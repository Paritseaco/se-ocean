type DisplayLanguage = "en" | "th";

// Published international price points are intentionally stable rather than
// live FX conversions. They keep the English commercial surface legible.
const internationalRateCard = new Map<number, number>([
	[25_000, 750],
	[40_000, 1_200],
	[100_000, 3_000],
	[120_000, 3_600],
	[175_000, 5_000],
	[200_000, 6_000],
	[250_000, 7_500],
	[350_000, 10_000],
	[700_000, 20_000],
	[875_000, 25_000],
]);

function usdFor(thb: number) {
	return internationalRateCard.get(thb) ?? Math.round(thb / 33.333 / 50) * 50;
}

function formatUsd(thb: string) {
	const amount = Number(thb.replaceAll(",", ""));
	return `USD ${usdFor(amount).toLocaleString("en-US")}`;
}

/**
 * Keeps legacy CMS price notes usable while the public language decides the
 * displayed commercial currency. Thai is the source-of-truth local rate;
 * English uses SE Ocean's stable international rate card.
 */
export function localizeDisplayPrice(value: string, lang: DisplayLanguage) {
	if (lang === "th") return value;

	return value.replace(
		/THB\s+(\d[\d,]*)(?:\s*-\s*(\d[\d,]*))?/g,
		(_match, start: string, end?: string) => end
			? `${formatUsd(start)}-${usdFor(Number(end.replaceAll(",", ""))).toLocaleString("en-US")}`
			: formatUsd(start),
	);
}
