import { getRuntimeEnv, type D1DB } from "./booking-service";

const GITHUB_API = "https://api.github.com";
const GITHUB_AUTHORIZE_URL = "https://github.com/login/oauth/authorize";
const GITHUB_TOKEN_URL = "https://github.com/login/oauth/access_token";
const DEFAULT_REPO = "Paritseaco/se-ocean";
const ADMIN_ROLE = 50;
const STATE_TYPE = "se_ocean_github_admin_oauth";
const STATE_TTL_MS = 10 * 60 * 1000;

type Redirect = (path: string) => Response;
type Session = {
	set: (key: "user", value: { id: string }) => void | Promise<void>;
} | undefined;

type GitHubUser = {
	id: number;
	login: string;
	name: string | null;
	email: string | null;
	avatar_url: string | null;
};

type GitHubEmail = {
	email: string;
	primary: boolean;
	verified: boolean;
};

function envString(env: Record<string, unknown> | undefined, ...keys: string[]) {
	for (const key of keys) {
		const value = env?.[key];
		if (typeof value === "string" && value.trim()) return value.trim();
	}
	return undefined;
}

function base64Url(bytes: Uint8Array) {
	let binary = "";
	for (const byte of bytes) binary += String.fromCharCode(byte);
	return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function randomToken(bytes = 32) {
	const buffer = new Uint8Array(bytes);
	crypto.getRandomValues(buffer);
	return base64Url(buffer);
}

async function codeChallenge(verifier: string) {
	const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
	return base64Url(new Uint8Array(digest));
}

function getOAuthConfig(locals: App.Locals) {
	const env = getRuntimeEnv(locals);
	const viteEnv = import.meta.env as Record<string, unknown>;
	const clientId =
		envString(env, "EMDASH_OAUTH_GITHUB_CLIENT_ID", "GITHUB_CLIENT_ID") ??
		envString(viteEnv, "EMDASH_OAUTH_GITHUB_CLIENT_ID", "GITHUB_CLIENT_ID");
	const clientSecret = envString(
		env,
		"EMDASH_OAUTH_GITHUB_CLIENT_SECRET",
		"GITHUB_CLIENT_SECRET",
	) ?? envString(viteEnv, "EMDASH_OAUTH_GITHUB_CLIENT_SECRET", "GITHUB_CLIENT_SECRET");
	const repo =
		envString(env, "SE_OCEAN_GITHUB_REPOSITORY", "GITHUB_REPOSITORY") ??
		envString(viteEnv, "SE_OCEAN_GITHUB_REPOSITORY", "GITHUB_REPOSITORY") ??
		DEFAULT_REPO;
	return { clientId, clientSecret, repo };
}

function loginError(redirect: Redirect, code: string, message: string) {
	return redirect(
		`/_emdash/admin/login?error=${encodeURIComponent(code)}&message=${encodeURIComponent(message)}`,
	);
}

async function insertOAuthState(db: D1DB, state: string, data: unknown) {
	const expiresAt = new Date(Date.now() + STATE_TTL_MS).toISOString();
	await db
		.prepare(`
			INSERT INTO auth_challenges (challenge, type, user_id, data, expires_at)
			VALUES (?, ?, NULL, ?, ?)
			ON CONFLICT(challenge) DO UPDATE SET
				type = excluded.type,
				data = excluded.data,
				expires_at = excluded.expires_at
		`)
		.bind(state, STATE_TYPE, JSON.stringify(data), expiresAt)
		.run();
}

async function consumeOAuthState(db: D1DB, state: string) {
	const row = await db
		.prepare("SELECT data, expires_at FROM auth_challenges WHERE challenge = ? AND type = ?")
		.bind(state, STATE_TYPE)
		.first<{ data: string | null; expires_at: string }>();

	await db
		.prepare("DELETE FROM auth_challenges WHERE challenge = ? AND type = ?")
		.bind(state, STATE_TYPE)
		.run();

	if (!row?.data || new Date(row.expires_at).getTime() < Date.now()) return null;
	try {
		const parsed = JSON.parse(row.data) as { codeVerifier?: unknown; redirectUri?: unknown; repo?: unknown };
		if (
			typeof parsed.codeVerifier !== "string" ||
			typeof parsed.redirectUri !== "string" ||
			typeof parsed.repo !== "string"
		) {
			return null;
		}
		return parsed as { codeVerifier: string; redirectUri: string; repo: string };
	} catch {
		return null;
	}
}

function githubHeaders(accessToken: string) {
	return {
		Authorization: `Bearer ${accessToken}`,
		Accept: "application/vnd.github+json",
		"X-GitHub-Api-Version": "2022-11-28",
		"User-Agent": "se-ocean-admin-auth",
	};
}

async function exchangeCode(
	clientId: string,
	clientSecret: string,
	code: string,
	redirectUri: string,
	codeVerifier: string,
) {
	const body = new URLSearchParams({
		grant_type: "authorization_code",
		client_id: clientId,
		client_secret: clientSecret,
		code,
		redirect_uri: redirectUri,
		code_verifier: codeVerifier,
	});
	const response = await fetch(GITHUB_TOKEN_URL, {
		method: "POST",
		headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded" },
		body,
	});
	if (!response.ok) throw new Error(`github_token_${response.status}`);
	const json = await response.json() as { access_token?: unknown; error?: unknown };
	if (typeof json.access_token !== "string") {
		throw new Error(typeof json.error === "string" ? json.error : "github_token_missing");
	}
	return json.access_token;
}

async function fetchGitHubUser(accessToken: string) {
	const response = await fetch(`${GITHUB_API}/user`, { headers: githubHeaders(accessToken) });
	if (!response.ok) throw new Error(`github_user_${response.status}`);
	return await response.json() as GitHubUser;
}

async function fetchPrimaryGitHubEmail(accessToken: string, fallback: string | null) {
	if (fallback) return fallback;
	const response = await fetch(`${GITHUB_API}/user/emails`, { headers: githubHeaders(accessToken) });
	if (!response.ok) throw new Error(`github_email_${response.status}`);
	const emails = await response.json() as GitHubEmail[];
	const primary = emails.find((email) => email.primary && email.verified);
	if (!primary) throw new Error("github_verified_email_missing");
	return primary.email;
}

async function hasRepoAccess(accessToken: string, repo: string) {
	const expected = repo.toLowerCase();
	for (let page = 1; page <= 10; page += 1) {
		const url = new URL(`${GITHUB_API}/user/repos`);
		url.searchParams.set("affiliation", "owner,collaborator,organization_member");
		url.searchParams.set("per_page", "100");
		url.searchParams.set("page", String(page));
		const response = await fetch(url, { headers: githubHeaders(accessToken) });
		if (!response.ok) throw new Error(`github_repos_${response.status}`);
		const repos = await response.json() as Array<{ full_name?: string }>;
		if (repos.some((item) => item.full_name?.toLowerCase() === expected)) return true;
		if (repos.length < 100) return false;
	}
	return false;
}

async function upsertAdminUser(db: D1DB, profile: GitHubUser, email: string) {
	const now = new Date().toISOString();
	const fallbackId = `se_ocean_github_${profile.id}`;
	await db
		.prepare(`
			INSERT INTO users
				(id, email, name, avatar_url, role, email_verified, disabled, data, created_at, updated_at)
			VALUES
				(?, ?, ?, ?, ?, 1, 0, ?, ?, ?)
			ON CONFLICT(email) DO UPDATE SET
				name = excluded.name,
				avatar_url = excluded.avatar_url,
				role = ?,
				email_verified = 1,
				disabled = 0,
				data = excluded.data,
				updated_at = excluded.updated_at
		`)
		.bind(
			fallbackId,
			email.toLowerCase(),
			profile.name || profile.login,
			profile.avatar_url,
			ADMIN_ROLE,
			JSON.stringify({ githubLogin: profile.login, githubId: profile.id }),
			now,
			now,
			ADMIN_ROLE,
		)
		.run();

	const user = await db
		.prepare("SELECT id FROM users WHERE email = ? LIMIT 1")
		.bind(email.toLowerCase())
		.first<{ id: string }>();
	if (!user?.id) throw new Error("admin_user_upsert_failed");

	await db
		.prepare(`
			INSERT INTO oauth_accounts (provider, provider_account_id, user_id)
			VALUES ('github', ?, ?)
			ON CONFLICT(provider, provider_account_id) DO UPDATE SET user_id = excluded.user_id
		`)
		.bind(String(profile.id), user.id)
		.run();

	return user.id;
}

export function shouldAutoStartGitHubAdmin(path: string, url: URL, locals: App.Locals) {
	if (locals.user) return false;
	if (path !== "/_emdash/admin" && path !== "/_emdash/admin/login") return false;
	return !url.searchParams.has("error");
}

export async function startGitHubAdminAuth(
	request: Request,
	locals: App.Locals,
	redirect: Redirect,
	db: D1DB | undefined,
) {
	const { clientId, repo } = getOAuthConfig(locals);
	if (!db) return loginError(redirect, "database_unavailable", "Database is not available.");
	if (!clientId) {
		return loginError(
			redirect,
			"provider_not_configured",
			"GitHub OAuth client ID is not configured.",
		);
	}

	const url = new URL(request.url);
	const redirectUri = `${url.origin}/_emdash/api/auth/oauth/github/callback`;
	const state = randomToken();
	const verifier = randomToken();
	await insertOAuthState(db, state, { codeVerifier: verifier, redirectUri, repo });

	const authUrl = new URL(GITHUB_AUTHORIZE_URL);
	authUrl.searchParams.set("client_id", clientId);
	authUrl.searchParams.set("redirect_uri", redirectUri);
	authUrl.searchParams.set("response_type", "code");
	authUrl.searchParams.set("scope", "read:user user:email repo");
	authUrl.searchParams.set("state", state);
	authUrl.searchParams.set("code_challenge", await codeChallenge(verifier));
	authUrl.searchParams.set("code_challenge_method", "S256");

	return redirect(authUrl.toString());
}

export async function handleGitHubAdminCallback(
	request: Request,
	locals: App.Locals,
	redirect: Redirect,
	session: Session,
	db: D1DB | undefined,
) {
	if (!db) return loginError(redirect, "database_unavailable", "Database is not available.");
	const { clientId, clientSecret } = getOAuthConfig(locals);
	if (!clientId || !clientSecret) {
		return loginError(redirect, "provider_not_configured", "GitHub OAuth is not configured.");
	}

	const url = new URL(request.url);
	const code = url.searchParams.get("code");
	const state = url.searchParams.get("state");
	const error = url.searchParams.get("error");
	if (error) {
		return loginError(redirect, "oauth_denied", url.searchParams.get("error_description") || error);
	}
	if (!code || !state) {
		return loginError(redirect, "invalid_callback", "Missing GitHub OAuth callback parameters.");
	}

	try {
		const storedState = await consumeOAuthState(db, state);
		if (!storedState) {
			return loginError(redirect, "invalid_state", "GitHub login session expired. Please try again.");
		}

		const accessToken = await exchangeCode(
			clientId,
			clientSecret,
			code,
			storedState.redirectUri,
			storedState.codeVerifier,
		);
		const profile = await fetchGitHubUser(accessToken);
		const hasAccess = await hasRepoAccess(accessToken, storedState.repo);
		if (!hasAccess) {
			return loginError(
				redirect,
				"repo_access_required",
				`This GitHub account does not have access to ${storedState.repo}.`,
			);
		}

		const email = await fetchPrimaryGitHubEmail(accessToken, profile.email);
		const userId = await upsertAdminUser(db, profile, email);
		await session?.set("user", { id: userId });
		return redirect("/_emdash/admin");
	} catch (error) {
		console.error("SE Ocean GitHub admin auth error", error);
		return loginError(redirect, "oauth_error", "GitHub authentication failed. Please try again.");
	}
}
