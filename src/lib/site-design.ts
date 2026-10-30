export function sitePageFamily(pathname: string): string {
 const path=pathname.replace(/^\/en(?=\/|$)/,'') || '/';
 if(['/','/about','/founder','/thinking','/services','/how-we-work','/start','/learning','/resources'].includes(path))return 'company';
 if(path.startsWith('/case-studies'))return 'case';
 if(path.startsWith('/blog')||path==='/insights'||path==='/how-we-think')return 'reading';
 if(path.startsWith('/services/')||path.startsWith('/advisory/')||path==='/problem-first-review'||path==='/decision-roundtable'||/^\/technology-adoption\/(kit|lab)$/.test(path))return 'service';
 if(['/decision-risk-self-assessment','/problem-naming-tool','/one-problem-brief','/partners/referral-brief','/technology-adoption/workbook'].includes(path))return 'tool';
 if(path==='/commercial-terms'||path==='/faq')return 'terms';
 if(path.startsWith('/apply')||path.startsWith('/booking'))return 'form';
 return 'resource';
}
