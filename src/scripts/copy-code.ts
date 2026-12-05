document.querySelectorAll<HTMLElement>("[data-copy-card]").forEach((card) => {
  const button = card.querySelector<HTMLButtonElement>("button");
  const value = card.querySelector<HTMLElement>("[data-copy-value]");
  const status = card.querySelector<HTMLElement>("[data-copy-status]");
  if (!button || !value || !status) return;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(value.textContent.trim());
      status.textContent = "Code copied.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(value);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      status.textContent = "Copy the code manually.";
    }
  });
});
