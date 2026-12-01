import { affiliateUrl } from "../src/config.ts";

const start = new URL(affiliateUrl("protocol-loading"));
const response = await fetch(start, { signal: AbortSignal.timeout(30000) });
const end = new URL(response.url);
const product = /\/(?:products?|shop)\/[^/]*melanotan[^/]*(?:2|ii)[^/]*\/?$/i;
if (response.status !== 200 || end.protocol !== "https:" ||
    end.hostname.replace(/^www\./, "") !== start.hostname || !product.test(end.pathname)) {
  throw new Error(`Expected MT-2 product page; received ${response.status} at ${end.origin}${end.pathname}`);
}
