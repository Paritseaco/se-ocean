import { cmsData, type WebsiteLibrary } from '../lib/website-content';
export interface Testimonial {
	before: string;
	after: string;
	advice?: string;
	context?: string;
}

export const testimonials: Testimonial[] = cmsData<Testimonial[]>("testimonials", "testimonials", true);
