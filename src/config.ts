// ── Single source of truth for affiliate links ──
// No other file may contain the literal "aminoclub.com".
// npm run check:links enforces this.

export const AFFILIATE_CODE = "MELANOTAN";
const BASE = "https://aminoclub.com";
const MT2_PRODUCT = "melanotan-ii";
const UTM_SOURCE = "affiliate_marketing";

export function affiliateUrl(source: string): string {
  const params = new URLSearchParams({
    utm_source: UTM_SOURCE,
    code: AFFILIATE_CODE,
    utm_content: source,
  });
  return `${BASE}/us/products/${MT2_PRODUCT}?${params.toString()}`;
}

// ── Pricing (all computed values derived from these) ──
export const PRICE_LIST = 29.95;
export const DISCOUNT_PCT = 20;
export const DISCOUNT_CODE = "MELANOTAN";
export const DOSES_PER_VIAL = 40;
export const DOSE_MCG = 250;

export const NET_PRICE = Math.round(PRICE_LIST * (100 - DISCOUNT_PCT)) / 100;
export const COST_PER_DOSE = Math.round((NET_PRICE * 100) / DOSES_PER_VIAL) / 100;

// ── Domain & analytics ──
export const SITE_URL = "https://melanotan-2.com";
export const SITE_NAME = new URL(SITE_URL).hostname;
export const GOOGLE_ANALYTICS_ID = ""; // populate after setup

const catalogLinks = {
  "kit-water": "amino-h2o",
  "router-mt1": "melanotan-i",
  "router-mt2": MT2_PRODUCT,
} as const;

export const WATER_10ML_PRICE = 14.99;

export function catalogUrl(slot: keyof typeof catalogLinks): string {
  const url = new URL(affiliateUrl(slot));
  url.pathname = `/us/products/${catalogLinks[slot]}`;
  return url.href;
}
