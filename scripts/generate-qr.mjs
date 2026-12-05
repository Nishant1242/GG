// Owner-run: generates a print-ready QR PNG for the private invitation link.
// Usage:  npm run qr  or  npm run qr -- "<full private link>"         (reads SITE_URL and INVITE_TOKEN from .env.local or the environment)
// Output: private/invite-qr.png  (git-ignored; never put it in /public)
import { existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import QRCode from "qrcode";

for (const f of [".env.local", ".env"]) if (existsSync(f)) process.loadEnvFile(f);

const site = (process.env.SITE_URL ?? "").trim().replace(/\/+$/, "");
const token = (process.env.INVITE_TOKEN ?? "").trim();

if (!process.argv[2] && (!site || !token)) {
  console.error("SITE_URL and INVITE_TOKEN must both be set (in .env.local or your environment).");
  process.exit(1);
}
if (/localhost|127\.0\.0\.1/.test(site)) {
  console.warn("Warning: SITE_URL points at localhost. A printed QR will only work on your own machine.");
}
if (token.length < 16) console.warn("Warning: INVITE_TOKEN is short. Use at least 24 random characters.");

// Optional: pass a full private link yourself:  npm run qr -- "https://your-site.vercel.app/open/<token>"
const given = process.argv[2];
const url = given ?? `${site}/open/${encodeURIComponent(token)}`;
const outDir = resolve("private");
mkdirSync(outDir, { recursive: true });
const out = resolve(outDir, "invite-qr.png");

await QRCode.toFile(out, url, {
  type: "png",
  width: 1600, // ~5.3 cm at 300 dpi with the margin below; scales cleanly
  margin: 4,
  errorCorrectionLevel: "H",
  color: { dark: "#302232", light: "#FFFFFF" },
});
console.log(`Saved ${out}\n(The link itself is not printed here, to keep it out of terminal history.)`);
