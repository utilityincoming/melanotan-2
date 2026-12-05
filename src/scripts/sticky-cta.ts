// Show sticky bar after 85% of hero scroll
const bar = document.querySelector(".sticky-bar");
if (bar) {
  const hero = document.querySelector("[data-hero]");
  const footer = document.querySelector("footer");
  let heroOut = !hero;
  let footerIn = false;
  const paint = () => bar.classList.toggle("visible", heroOut && !footerIn);
  if (hero) {
    new IntersectionObserver(([entry]) => {
      if (!entry) return;
      heroOut = !entry.isIntersecting;
      paint();
    }, { threshold: 0 }).observe(hero);
  }
  if (footer) {
    new IntersectionObserver(([entry]) => {
      if (!entry) return;
      footerIn = entry.isIntersecting;
      paint();
    }, { rootMargin: "0px 0px 80px 0px" }).observe(footer);
  }
}
