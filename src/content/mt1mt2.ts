/** Discovery-arc copy for /mt-1-vs-mt-2/. Citations stay on the page beside each claim. */

export const headline = "Melanotan 1 vs Melanotan 2";
export const title = "Melanotan 1 vs Melanotan 2: potency, receptors and which to buy";
export const description =
  "Melanotan 1 vs Melanotan 2: potency, receptors, and which research vial to buy. MT-1 proved the concept; MT-2 is the market pick.";

export const marketSharePct = 99;

export const marketReasons = [
  "MT-2 is a fraction of the price",
  "it needs no implant",
  "it does things MT-1 does not",
] as const;

export const decisionSlots = ["router-mt2", "router-mt1"] as const;

/** Catalog price for MT-1 is not configured; page renders “See current price”. */
export const mt1CatalogPrice: number | null = null;
