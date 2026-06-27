import { getRuntimeEnv, type D1DB } from "./booking-service";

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
  notification_status TEXT NOT NULL DEFAULT 'pending',
  notified_at TEXT,
  notification_error TEXT,
  review_notes TEXT,
  created_at TEXT NOT NULL
)
`.trim();

export const INQUIRY_COLLECTION_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS ec_engagement_inquiries (
  id TEXT PRIMARY KEY,
  slug TEXT,
  status TEXT DEFAULT 'draft',
  author_id TEXT,
  primary_byline_id TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now')),
  published_at TEXT,
  scheduled_at TEXT,
  deleted_at TEXT,
  version INTEGER DEFAULT 1,
  live_revision_id TEXT,
  draft_revision_id TEXT,
  locale TEXT NOT NULL DEFAULT 'en',
  translation_group TEXT,
  ref TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  organization TEXT,
  role TEXT,
  website TEXT,
  country TEXT,
  timezone TEXT,
  team_size TEXT,
  interest TEXT NOT NULL DEFAULT '',
  situation TEXT NOT NULL DEFAULT '',
  tried TEXT,
  decision_owner TEXT,
  desired_outcome TEXT NOT NULL DEFAULT '',
  timeline TEXT,
  budget TEXT,
  language TEXT NOT NULL DEFAULT 'en',
  inquiry_status TEXT NOT NULL DEFAULT 'new',
  notification_status TEXT NOT NULL DEFAULT 'pending',
  notified_at TEXT,
  notification_error TEXT,
  review_notes TEXT,
  submitted_at TEXT NOT NULL DEFAULT '',
  UNIQUE(slug, locale)
)
`.trim();

const COLLECTION_ID = "se_ocean_engagement_inquiries";

const INQUIRY_FIELDS = [
	["ref", "Inquiry ref", "string", "TEXT", 1],
	["name", "Name", "string", "TEXT", 1],
	["email", "Email", "string", "TEXT", 1],
	["organization", "Organization", "string", "TEXT", 0],
	["role", "Role", "string", "TEXT", 0],
	["website", "Website", "string", "TEXT", 0],
	["country", "Country", "string", "TEXT", 0],
	["timezone", "Timezone", "string", "TEXT", 0],
	["team_size", "Team size", "string", "TEXT", 0],
	["interest", "Service interest", "string", "TEXT", 1],
	["situation", "Situation", "text", "TEXT", 1],
	["tried", "What has been tried", "text", "TEXT", 0],
	["decision_owner", "Decision owner / responsibility context", "text", "TEXT", 0],
	["desired_outcome", "Desired outcome", "text", "TEXT", 1],
	["timeline", "Timeline", "string", "TEXT", 0],
	["budget", "Budget", "string", "TEXT", 0],
	["language", "Language", "string", "TEXT", 1],
	["inquiry_status", "Inquiry status", "string", "TEXT", 1],
	["notification_status", "Notification status", "string", "TEXT", 1],
	["notified_at", "Notified at", "string", "TEXT", 0],
	["notification_error", "Notification error", "text", "TEXT", 0],
	["review_notes", "Internal review notes", "text", "TEXT", 0],
	["submitted_at", "Submitted at", "string", "TEXT", 1],
] as const;

const INQUIRY_TABLE_COLUMNS = [
	["notification_status", "TEXT NOT NULL DEFAULT 'pending'"],
	["notified_at", "TEXT"],
	["notification_error", "TEXT"],
	["review_notes", "TEXT"],
] as const;

const INQUIRY_COLLECTION_COLUMNS = [
	["ref", "TEXT NOT NULL DEFAULT ''"],
	["name", "TEXT NOT NULL DEFAULT ''"],
	["email", "TEXT NOT NULL DEFAULT ''"],
	["organization", "TEXT"],
	["role", "TEXT"],
	["website", "TEXT"],
	["country", "TEXT"],
	["timezone", "TEXT"],
	["team_size", "TEXT"],
	["interest", "TEXT NOT NULL DEFAULT ''"],
	["situation", "TEXT NOT NULL DEFAULT ''"],
	["tried", "TEXT"],
	["decision_owner", "TEXT"],
	["desired_outcome", "TEXT NOT NULL DEFAULT ''"],
	["timeline", "TEXT"],
	["budget", "TEXT"],
	["language", "TEXT NOT NULL DEFAULT 'en'"],
	["inquiry_status", "TEXT NOT NULL DEFAULT 'new'"],
	["notification_status", "TEXT NOT NULL DEFAULT 'pending'"],
	["notified_at", "TEXT"],
	["notification_error", "TEXT"],
	["review_notes", "TEXT"],
	["submitted_at", "TEXT NOT NULL DEFAULT ''"],
] as const;

export function getInquiryDb(locals: unknown): D1DB | undefined {
	const env = getRuntimeEnv(locals);
	return env?.DB as D1DB | undefined;
}

export function inquiryRef() {
	return `inq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

async function ignoreDuplicateColumn(action: Promise<unknown>) {
	try {
		await action;
	} catch {
		// The route self-heals older deployments. Duplicate column errors are fine.
	}
}

export async function ensureInquiryStorage(db: D1DB) {
	await db.prepare(INQUIRY_TABLE_SQL).run();
	await db.prepare(INQUIRY_COLLECTION_TABLE_SQL).run();

	for (const [column, definition] of INQUIRY_TABLE_COLUMNS) {
		await ignoreDuplicateColumn(
			db.prepare(`ALTER TABLE engagement_inquiries ADD COLUMN ${column} ${definition}`).run(),
		);
	}

	for (const [column, definition] of INQUIRY_COLLECTION_COLUMNS) {
		await ignoreDuplicateColumn(
			db.prepare(`ALTER TABLE ec_engagement_inquiries ADD COLUMN ${column} ${definition}`).run(),
		);
	}

	await db.prepare(`
		INSERT OR IGNORE INTO _emdash_collections
			(id, slug, label, label_singular, description, icon, supports, source)
		VALUES (?, 'engagement_inquiries', 'Context Submissions', 'Context Submission',
			'Context form submissions from /apply.', NULL, '[]', 'seed')
	`).bind(COLLECTION_ID).run();

	await db.prepare(`
		UPDATE _emdash_collections
		SET label = 'Context Submissions',
			label_singular = 'Context Submission',
			description = 'Context form submissions from /apply.'
		WHERE slug = 'engagement_inquiries'
	`).run();

	for (const [index, field] of INQUIRY_FIELDS.entries()) {
		const [slug, label, type, columnType, required] = field;
		await db.prepare(`
			INSERT OR IGNORE INTO _emdash_fields
				(id, collection_id, slug, label, type, column_type, required, sort_order)
			VALUES (?, ?, ?, ?, ?, ?, ?, ?)
		`).bind(
			`${COLLECTION_ID}_${slug}`,
			COLLECTION_ID,
			slug,
			label,
			type,
			columnType,
			required,
			index,
		).run();
	}
}
