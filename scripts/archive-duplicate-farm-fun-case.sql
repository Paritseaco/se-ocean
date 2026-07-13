UPDATE ec_case_studies
SET status = 'draft', lifecycle_status = 'archived', visibility = 'private', archive_redirect_to = '/case-studies/trust-under-constraints', updated_at = datetime('now')
WHERE slug = 'farm-fun-village-organic' AND locale = 'en';

UPDATE ec_case_studies
SET status = 'draft', lifecycle_status = 'archived', visibility = 'private', archive_redirect_to = '/th/case-studies/trust-under-constraints', updated_at = datetime('now')
WHERE slug = 'farm-fun-village-organic' AND locale = 'th';
