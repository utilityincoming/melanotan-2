import css from "../styles/tokens.css?raw";

export function palette(name: string): string {
  const value = css.match(new RegExp(`--color-${name}:\\s*([^;]+);`))?.[1];
  if (!value) throw new Error(`Missing color token: ${name}`);
  return value.trim();
}

export const monogram = "M3 26V8l8 11 8-11v18M23 11q1-5 5-3t0 7l-5 6h7";
export const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="180" height="180"><rect width="40" height="40" rx="5" fill="${palette("ink")}"/><path transform="translate(3 3)" fill="none" stroke="${palette("bronze")}" stroke-width="2" d="${monogram}"/></svg>`;
