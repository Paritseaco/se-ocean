import { cmsData, type WebsiteLibrary } from '../lib/website-content';
export type CompanyFAQContext = 'home' | 'services' | 'about' | 'thinking' | 'learning' | 'resources';

interface FAQSection {
  title: string;
  introduction: string;
  items: { question: string; answer: string }[];
}

// Anticipated reader questions, selected for each page's purpose. These are
// editorial hypotheses, not a claim about the frequency of customer enquiries.
export const companyFAQs: Record<'th' | 'en', Record<CompanyFAQContext, FAQSection>> = cmsData<Record<'th' | 'en', Record<CompanyFAQContext, FAQSection>>>("company-faq", "companyFAQs", false);
