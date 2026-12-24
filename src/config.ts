// ── Pricing (all computed values derived from these) ──
export const PRICE_LIST = 29.95;
export const DISCOUNT_PCT = 20;
export const DOSES_PER_VIAL = 40;
export const DOSE_MCG = 250;

export const NET_PRICE = Math.round(PRICE_LIST * (100 - DISCOUNT_PCT)) / 100;
export const COST_PER_DOSE = Math.round((NET_PRICE * 100) / DOSES_PER_VIAL) / 100;

// ── Domain & analytics ──
export const SITE_URL = "https://melanotan-2.com";
export const SITE_NAME = new URL(SITE_URL).hostname;
export const GOOGLE_ANALYTICS_ID = ""; // populate after setup

export const WATER_10ML_PRICE = 14.99;
