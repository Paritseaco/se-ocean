import type { D1DB } from "./booking-service";

export const INQUIRY_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS engagement_inquiries (
  ref TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  organization TEXT,
  role TEXT,
  website TEXT,
  country TEXT,
  timezone TEXT,
  team_size TEXT,
  interest TEXT NOT NULL,
  situation TEXT NOT NULL,
  tried TEXT,
  decision_owner TEXT,
  desired_outcome TEXT NOT NULL,
  timeline TEXT,
  budget TEXT,
  language TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL
)
`.trim();

export function getInquiryDb(locals: unknown): D1DB | undefined {
	const env = (locals as Record<string, unknown> | undefined)?.runtime as Record<string, unknown> | undefined;
	return env?.DB as D1DB | undefined;
}

export function inquiryRef() {
	return `inq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
