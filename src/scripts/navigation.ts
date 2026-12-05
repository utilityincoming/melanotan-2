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
