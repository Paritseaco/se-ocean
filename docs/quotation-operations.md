# SE Ocean Quotation early access

Public pages: `/products/quotation` and `/en/products/quotation`. No business dashboard or automatic applicant email is offered in this release.

## Operations

Use Node 24.22.1 (the installed Node 22 version is below Astro's required version).

- Review requests: `node scripts/quotation-admin.mjs list --remote` (shows private applicant emails; keep output private).
- Create a code: `node scripts/quotation-admin.mjs create --days 30 --remote`. Save the displayed code securely and send it to the selected applicant manually. Only the hash is stored. Each code is a bearer invitation; do not share publicly.
- Revoke: `node scripts/quotation-admin.mjs revoke --hash <stored SHA-256 hash> --remote`.
- Omit `--remote` for local testing; optionally add `--persist-to <isolated directory>`.

Codes remain reusable until expiry/revocation. They confirm invitation status and show contact options; they do not authenticate users or create accounts. Do not put codes in URLs. Email requests are unique per normalized address. Duplicate requests return the same confirmation without another outbox job. Applicant success means D1 accepted the request, not that email reached the owner's inbox.

Notifications reuse `owner_email_notifications`, OWNER_EMAIL, and scheduled retry. Quotation requests live only in `quotation_waitlist`, not in engagement inquiries. Notification failures do not discard the request. Use the list command to review requests even if delivery fails. The owner-only email binding cannot send invitations to applicants; the owner sends these manually.

## Migration and recovery

Back up remote D1 before applying `migrations/20261207-quotation.sql`. The migration only adds two tables and is idempotent. Do not run all historical migrations. Keep these tables if rolling the Worker back, so requests are preserved. No initial production invitation is created automatically.

To remove an applicant on request, delete their row and matching outbox reference in one D1 transaction/batch using their ref. There is no newsletter subscription. Never use applicant emails or invite codes in analytics/logging.
