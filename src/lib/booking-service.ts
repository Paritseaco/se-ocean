// Shared constants for the booking system (API routes + components).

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
};

export const SERVICE_CONFIG: Record<string, ServiceConfig> = {
	"quick-read":             { name: "Quick Read",               nameTh: "Quick Read",               duration: 60, price: 200   },
	"life-decision-session":  { name: "Life Decision Session",    nameTh: "Life Decision Session",    duration: 60, price: 990   },
	"deep-session":           { name: "Deep Session",             nameTh: "Deep Session",             duration: 90, price: 1500  },
	"business-clarity":       { name: "Business Clarity Session", nameTh: "Business Clarity Session", duration: 90, price: 4900  },
	"hybrid-intake":          { name: "Hybrid Intake",            nameTh: "Hybrid Intake",            duration: 90, price: 4900  },
	"systems-diagnosis":      { name: "Diagnostic Session",       nameTh: "Diagnostic Session",       duration: 90, price: 5900  },
	"crisis-navigation":      { name: "Crisis Intake",            nameTh: "Crisis Intake",            duration: 90, price: 6900  },
	"problem-clarity-sprint": { name: "Problem Clarity Sprint",   nameTh: "Problem Clarity Sprint",   duration: 90, price: 25000 },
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

export function getD1(locals: unknown): D1DB | undefined {
	const env = (locals as Record<string, unknown> | undefined)?.runtime as
		Record<string, unknown> | undefined;
	return env?.DB as D1DB | undefined;
}

export function bookingRef(): string {
	const ts = Date.now().toString(36);
	const rand = Math.random().toString(36).slice(2, 8);
	return `bk_${ts}_${rand}`;
}
