// Shared constants for the booking system (API routes + components).

import { env as cloudflareEnv } from "cloudflare:workers";

export const BOOKING_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS bookings (
  ref TEXT PRIMARY KEY,
  service_slug TEXT NOT NULL,
  service_name TEXT NOT NULL,
  price_thb INTEGER NOT NULL,
  duration_min INTEGER NOT NULL,
  slot_start_utc TEXT NOT NULL,
  slot_end_utc TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  language TEXT NOT NULL DEFAULT 'th',
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'pending_payment',
  slip_ref TEXT,
  slip_url TEXT,
  meeting_link TEXT,
  created_at TEXT NOT NULL,
  confirmed_at TEXT
)
`.trim();

export type ServiceConfig = {
	name: string;
	nameTh: string;
	duration: number; // minutes
	price: number;    // THB
	priceUsd?: number;
};

export const SERVICE_CONFIG: Record<string, ServiceConfig> = {
	"system-clarity-review": {
		name: "System Clarity Review",
		nameTh: "System Clarity Review",
		duration: 90,
		price: 25000,
		priceUsd: 750,
	},
};

export type BookingRow = {
	ref: string;
	service_slug: string;
	service_name: string;
	price_thb: number;
	duration_min: number;
	slot_start_utc: string;
	slot_end_utc: string;
	customer_name: string;
	customer_email: string;
	customer_phone: string | null;
	language: string;
	notes: string | null;
	status: string;
	slip_ref: string | null;
	slip_url: string | null;
	meeting_link: string | null;
	created_at: string;
	confirmed_at: string | null;
};

// D1Database minimal interface (mirrors @cloudflare/workers-types without the dep).
export type D1DB = {
	prepare: (sql: string) => {
		bind: (...args: unknown[]) => {
			all: <T = Record<string, unknown>>() => Promise<{ results: T[] }>;
			first: <T = Record<string, unknown>>() => Promise<T | null>;
			run: () => Promise<{ success: boolean }>;
		};
		run: () => Promise<{ success: boolean }>;
	};
};

export function getRuntimeEnv(locals: unknown): Record<string, unknown> | undefined {
	const runtime = (locals as Record<string, unknown> | undefined)?.runtime as
		| Record<string, unknown>
		| undefined;
	return (cloudflareEnv as unknown as Record<string, unknown> | undefined) ?? runtime;
}

export function getD1(locals: unknown): D1DB | undefined {
	const env = getRuntimeEnv(locals);
	return env?.DB as D1DB | undefined;
}

export function bookingRef(): string {
	const ts = Date.now().toString(36);
	const rand = Math.random().toString(36).slice(2, 8);
	return `bk_${ts}_${rand}`;
}
