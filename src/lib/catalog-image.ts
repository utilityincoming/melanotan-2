export const catalogImage = "/photos/mt2-aliquot";
export const catalogSizes = "(min-width: 768px) min(calc((min(100vw, 56rem) - 2rem) / 3), 320px), 184px";
export const catalogCandidates = (format: "avif" | "webp" | "jpg") =>
  `${catalogImage}-480.${format} 480w, ${catalogImage}-960.${format} 960w`;
