import { Resvg } from "@resvg/resvg-js";
import { iconSvg } from "../lib/brand";
export const GET = () => new Response(new Uint8Array(new Resvg(iconSvg).render().asPng()), {
  headers: { "Content-Type": "image/png" },
});
