if (matchMedia("(prefers-reduced-motion: no-preference)").matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("draw");
        observer.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll(".timeline-rail, svg.strip").forEach(diagram => observer.observe(diagram));
}
