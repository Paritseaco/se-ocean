import type { D1DB } from "./booking-service";

const ADMIN_EMAIL = "hello@paritsea.co";
const ADMIN_USER_ID = "se_ocean_admin_hello";

type TableInfoRow = {
	name?: string;
};

async function hasTable(db: D1DB, table: string) {
	const row = await db
		.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ? LIMIT 1")
		.bind(table)
		.first<{ name: string }>();
	return Boolean(row?.name);
}

async function hasColumn(db: D1DB, table: string, column: string) {
	const result = await db.prepare(`PRAGMA table_info(${table})`).bind().all<TableInfoRow>();
	return result.results.some((row: TableInfoRow) => row.name === column);
}

async function tableReady(db: D1DB, table: string, columns: string[]) {
	if (!(await hasTable(db, table))) return false;
	for (const column of columns) {
		if (!(await hasColumn(db, table, column))) return false;
	}
	return true;
}

export async function ensureAdminAuthFoundation(db: D1DB) {
	const hasOptions = await tableReady(db, "options", ["name", "value"]);
	const hasUsers = await tableReady(db, "users", [
		"id",
		"email",
		"name",
		"avatar_url",
		"role",
		"email_verified",
		"disabled",
		"data",
		"created_at",
		"updated_at",
	]);

	if (!hasOptions || !hasUsers) return;

	const now = new Date().toISOString();

	await db
		.prepare(`
			INSERT INTO options (name, value)
			VALUES ('emdash:setup_complete', 'true')
			ON CONFLICT(name) DO UPDATE SET value = excluded.value
		`)
		.run();

	await db
		.prepare(`
			INSERT INTO users
				(id, email, name, avatar_url, role, email_verified, disabled, data, created_at, updated_at)
			VALUES
				(?, ?, 'SE Ocean Admin', NULL, 50, 1, 0, NULL, ?, ?)
			ON CONFLICT(email) DO UPDATE SET
				role = 50,
				email_verified = 1,
				disabled = 0,
				updated_at = excluded.updated_at
		`)
		.bind(ADMIN_USER_ID, ADMIN_EMAIL, now, now)
		.run();
}
