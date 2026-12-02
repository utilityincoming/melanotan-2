// Standalone TypeScript sees the OG renderer's Astro import before Vite compiles it.
declare module "*VialIllustration.astro" {
  const component: import("astro/runtime/server/index.js").AstroComponentFactory;
  export default component;
}
