const btn = document.getElementById("menu-toggle");
const menu = document.getElementById("mobile-menu");
if (btn && menu instanceof HTMLDialogElement) {
  btn.addEventListener("click", () => {
    menu.showModal();
    btn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  });
  menu.querySelector("button")?.addEventListener("click", () => menu.close());
  menu.addEventListener("close", () => {
    btn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  });
  matchMedia("(min-width: 768px)").addEventListener("change", event => {
    if (event.matches && menu.open) menu.close();
  });
  window.addEventListener("pageshow", () => { if (menu.open) menu.close(); });
}

const more = document.querySelector<HTMLDetailsElement>(".nav-more");
if (more) {
  const summary = more.querySelector("summary");
  const close = (refocus: boolean) => {
    if (!more.open) return;
    more.open = false;
    if (refocus) summary?.focus();
  };
  more.addEventListener("keydown", event => {
    if (event.key === "Escape") close(true);
  });
  more.addEventListener("focusout", event => {
    if (!more.contains(event.relatedTarget as Node | null)) close(false);
  });
  document.addEventListener("click", event => {
    if (!more.contains(event.target as Node)) close(false);
  });
  window.addEventListener("pageshow", () => close(false));
}
