// Tells Lovable preview hosts from the published site. Built previews are production builds too,
// so import.meta.env.PROD alone cannot tell them apart. This only selects behaviour; it never
// authorises anyone.
const SUFFIXES = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"];
const LIVE_SUFFIXES = [".lovableproject.com", ".lovableproject-dev.com"];
const STATIC_PREVIEW = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/;
const BRANDED_LIVE = /^live--[0-9a-f-]{36}(?:-thr[_-][a-z0-9]+)?$/;
const DEV_PROJECT = /^project--[0-9a-f-]{36}-dev$/;

export function isPreviewHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (LIVE_SUFFIXES.some((s) => host.endsWith(s))) return true;
  const suffix = SUFFIXES.find((s) => host.endsWith(s));
  if (!suffix) return false;
  const labels = host.slice(0, -suffix.length).split(".");
  const first = labels[0] ?? "";
  if (STATIC_PREVIEW.test(first)) return labels.length <= 2;
  if (BRANDED_LIVE.test(first)) return labels.length === 2;
  return DEV_PROJECT.test(first) && labels.length === 1;
}

/** Internal pages (the design reference) open in development and in previews, never on the published site. */
export function internalPagesOpen(production: boolean, hostname: string): boolean {
  return !production || isPreviewHost(hostname);
}
