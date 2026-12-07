import { faviconSvg } from "../lib/brand";
export const GET = () => new Response(faviconSvg, { headers: { "Content-Type": "image/svg+xml" } });
