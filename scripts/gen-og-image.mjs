/**
 * Generates /public/og-image.svg — a 1200×630 branded OG image.
 * Then attempts to convert to PNG via sips (macOS) if available.
 *
 * Run: node scripts/gen-og-image.mjs
 */

import { execFileSync } from "child_process";
import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dir = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dir, "..", "public");

// ── Brand tokens (Quiet-Depth v2) ──────────────────────────────────────────
const INDIGO      = "#2E3A6B";
const AMBER       = "#C99845";
const PAPER       = "#FAF8F3";
const PAPER_2     = "#F2EDE4";
const INK_1       = "#1A1410";
const INK_3       = "#6B7891";

// ── SVG source ──────────────────────────────────────────────────────────────
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <!-- background gradient: warm cream → light paper -->
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${PAPER_2}" />
      <stop offset="100%" stop-color="${PAPER}" />
    </linearGradient>
    <!-- brand accent: indigo → amber -->
    <linearGradient id="brand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${INDIGO}" />
      <stop offset="100%" stop-color="${AMBER}" />
    </linearGradient>
    <!-- subtle radial glow behind the wave mark -->
    <radialGradient id="glow" cx="80%" cy="55%" r="42%">
      <stop offset="0%" stop-color="${INDIGO}" stop-opacity="0.08" />
      <stop offset="100%" stop-color="${INDIGO}" stop-opacity="0" />
    </radialGradient>
  </defs>

  <!-- Base background -->
  <rect width="1200" height="630" fill="url(#bg)" />

  <!-- Glow circle -->
  <rect width="1200" height="630" fill="url(#glow)" />

  <!-- Left accent bar -->
  <rect x="64" y="72" width="4" height="486" rx="2" fill="url(#brand)" />

  <!-- Decorative wave-like arcs (right side) -->
  <g opacity="0.12" transform="translate(780, 80)">
    <path d="M 200 0 C 320 60 380 180 340 300 C 300 420 160 460 80 380 C 0 300 20 160 100 100 C 160 55 240 20 200 0 Z"
      fill="${INDIGO}" />
  </g>
  <g opacity="0.07" transform="translate(820, 140)">
    <path d="M 180 0 C 280 50 320 160 290 270 C 260 370 140 400 70 330 C 0 260 20 140 90 90 C 145 50 210 20 180 0 Z"
      fill="${AMBER}" />
  </g>

  <!-- SE Ocean wordmark -->
  <text
    x="88" y="192"
    font-family="'IBM Plex Sans', 'Noto Sans Thai', system-ui, sans-serif"
    font-size="68"
    font-weight="500"
    letter-spacing="-1.2"
    fill="${INK_1}"
  >SE Ocean</text>

  <!-- Thai tagline -->
  <text
    x="88" y="264"
    font-family="'Noto Sans Thai', system-ui, sans-serif"
    font-size="26"
    font-weight="400"
    fill="${INK_3}"
  >ที่ปรึกษาเชิงโครงสร้าง · กลยุทธ์ · จิตวิทยา</text>

  <!-- EN tagline -->
  <text
    x="88" y="308"
    font-family="'IBM Plex Sans', system-ui, sans-serif"
    font-size="22"
    font-weight="300"
    letter-spacing="0.02em"
    fill="${INK_3}"
  >Structural Advisory · Strategy · Psychology</text>

  <!-- Divider line -->
  <line x1="88" y1="360" x2="480" y2="360" stroke="url(#brand)" stroke-width="1.5" opacity="0.5" />

  <!-- Service families -->
  <text x="88" y="412"
    font-family="'IBM Plex Sans', system-ui, sans-serif"
    font-size="16" font-weight="500" letter-spacing="0.06em"
    fill="${INDIGO}"
  >SOUL PATTERN READING</text>

  <text x="88" y="446"
    font-family="'IBM Plex Sans', system-ui, sans-serif"
    font-size="16" font-weight="500" letter-spacing="0.06em"
    fill="${INDIGO}"
  >LIFE-BUSINESS HYBRID COACHING</text>

  <text x="88" y="480"
    font-family="'IBM Plex Sans', system-ui, sans-serif"
    font-size="16" font-weight="500" letter-spacing="0.06em"
    fill="${INDIGO}"
  >PROBLEM MAPPING  ·  STRUCTURAL ENGAGEMENT</text>

  <!-- Domain -->
  <text
    x="88" y="560"
    font-family="'IBM Plex Sans', system-ui, sans-serif"
    font-size="18"
    font-weight="400"
    letter-spacing="0.04em"
    fill="${AMBER}"
  >seocean.co.th</text>
</svg>`;

// Write SVG
const svgPath = join(publicDir, "og-image.svg");
writeFileSync(svgPath, svg, "utf8");
console.log("✓ Written: public/og-image.svg");

// Try to convert to PNG via sips (macOS built-in)
const pngPath = join(publicDir, "og-image.png");
try {
  execFileSync("sips", ["-s", "format", "png", svgPath, "--out", pngPath], { stdio: "pipe" });
  console.log("✓ Converted: public/og-image.png (via sips)");
} catch (err) {
  console.warn("⚠ sips conversion failed — keeping SVG:", err.message);
  process.exit(1);
}
