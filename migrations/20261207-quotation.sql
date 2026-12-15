CREATE TABLE IF NOT EXISTS quotation_waitlist (
 ref TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, language TEXT NOT NULL CHECK(language IN ('th','en')),
 created_at TEXT NOT NULL, notification_status TEXT NOT NULL DEFAULT 'pending', notification_error TEXT
);
CREATE TABLE IF NOT EXISTS quotation_invites (
 code_hash TEXT PRIMARY KEY, expires_at TEXT NOT NULL, revoked_at TEXT, created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS owner_email_notifications (
 ref TEXT PRIMARY KEY, status TEXT NOT NULL DEFAULT 'pending', attempts INTEGER NOT NULL DEFAULT 0,
 next_attempt_at TEXT NOT NULL, locked_until TEXT, sent_at TEXT, last_error TEXT
);
