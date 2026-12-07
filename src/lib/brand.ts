import css from "../styles/tokens.css?raw";

export function palette(name: string): string {
  const value = css.match(new RegExp(`--color-${name}:\\s*([^;]+);`))?.[1];
  if (!value) throw new Error(`Missing color token: ${name}`);
  return value.trim();
}

// Keep a solid heel and a two-pixel label cut at 16 px.
export const crimp = "M10 4h12v4H10z";
export const vial = "M12 10h8v2l4 4v9a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3v-9l4-4z M12 18v4h8v-4z";

// Pixel-aligned cap and one-pixel neck gap keep the A1 silhouette legible at tab size.
export const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
  <style>path { fill: #292a2b } @media (prefers-color-scheme: dark) { path { fill: #eceae7 } }</style>
  <path d="M4 1h8v3H4z M6 5h4v1l3 2v6q0 1-1 1H4q-1 0-1-1V8l3-2z"/>
</svg>`;

export const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="180" height="180">
  <rect width="32" height="32" rx="7" fill="#191713" />
  <path fill="#ecdcc3" d="M16 3C14 8 6 14 6 20a10 10 0 0 0 20 0c0-6-8-12-10-17Z" />
  <path fill="#a97b4d" d="M9 21c4 2 10-3 14-1a7 7 0 0 1-14 1Z" />
</svg>`;
