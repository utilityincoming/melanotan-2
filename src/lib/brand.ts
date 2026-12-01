import css from "../styles/tokens.css?raw";

export function palette(name: string): string {
  const value = css.match(new RegExp(`--color-${name}:\\s*([^;]+);`))?.[1];
  if (!value) throw new Error(`Missing color token: ${name}`);
  return value.trim();
}

// A detached crimp above two mirrored shoulders. The open heel keeps
// the two strokes distinct when the full mark is only sixteen pixels wide.
export const crimp = "M10 5h12";
export const shoulders = "M13 10v3l-5 5v8h5m6-16v3l5 5v8h-5";

export const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="180" height="180">
  <rect width="32" height="32" rx="5" fill="${palette("ink")}"/>
  <g fill="none" stroke-width="2.5" stroke-linejoin="round">
    <path d="${crimp}" stroke="${palette("bronze")}"/>
    <path d="${shoulders}" stroke="${palette("sand")}"/>
  </g>
</svg>`;
