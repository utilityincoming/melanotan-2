// Show sticky bar after 85% of hero scroll
const bar = document.querySelector(".sticky-bar");
if (bar) {
  const hero = document.querySelector("[data-hero]");
  const footer = document.querySelector("footer");
  let heroOut = !hero;
  let footerIn = false;
  const covered = new Set<Element>();
  const paint = () => bar.classList.toggle("visible", heroOut && !footerIn && !covered.size);
  const disclosures = [...document.querySelectorAll("[data-affiliate-disclosure]")].filter(el => !bar.contains(el));
  let observer: IntersectionObserver | undefined;
  const observeBarArea = () => {
    observer?.disconnect();
    covered.clear();
    const top = Math.max(0, document.documentElement.clientHeight - bar.getBoundingClientRect().height);
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) covered.add(entry.target);
        else covered.delete(entry.target);
      }
      paint();
    }, { rootMargin: `-${top}px 0px 0px 0px` });
    for (const disclosure of disclosures) observer.observe(disclosure);
  };
  new ResizeObserver(observeBarArea).observe(bar);
  window.addEventListener("resize", observeBarArea);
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
