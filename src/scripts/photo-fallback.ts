for (const picture of document.querySelectorAll<HTMLElement>("[data-vial-photo]")) {
  const image = picture.querySelector("img");
  const fallback = picture.parentElement?.querySelector<HTMLElement>("[data-vial-illustration]");
  if (!image || !fallback) continue;
  const showIllustration = () => {
    picture.hidden = true;
    fallback.hidden = false;
  };
  image.addEventListener("error", showIllustration, { once: true });
  if (image.complete && !image.naturalWidth) showIllustration();
}
