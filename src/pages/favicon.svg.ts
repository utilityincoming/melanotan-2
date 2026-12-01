import { iconSvg } from "../lib/brand";
export const GET = () => new Response(iconSvg, { headers: { "Content-Type": "image/svg+xml" } });
