import type {ContentLanguage} from './locale-paths';
export function homepageLanguage(preference: string | undefined, country: unknown, userAgent: string): ContentLanguage {
 if(preference==='th'||preference==='en')return preference;
 // Crawlers and unknown locations always receive the default Thai page.
 if(/bot|crawler|spider|slurp|facebookexternalhit|preview/i.test(userAgent))return 'th';
 return typeof country==='string'&&/^[A-Z]{2}$/.test(country)&&!['TH','XX'].includes(country)?'en':'th';
}
