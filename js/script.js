document.addEventListener("DOMContentLoaded", () => {
  initCopyEmailAction();
  initProjectFilterAction();
});

/**
 * Kopplar [data-js-action="copy"] till en funktion som kopierar e-postadressen
 * från data-email och skriver status till [data-js-target="copy-message"].
 */
function initCopyEmailAction() {
  const copyButtons = document.querySelectorAll('[data-js-action="copy"]');
  const messageTarget = document.querySelector('[data-js-target="copy-message"]');

  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const email = button.dataset.email;
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        if (messageTarget) {
          messageTarget.textContent = `E-postadressen (${email}) har kopierats till urklipp.`;
        }
      } catch {
        if (messageTarget) {
          messageTarget.textContent = `Kunde inte kopiera automatiskt. E-post: ${email}`;
        }
      }
    });
  });
}

/**
 * Kopplar [data-js-action="filter"] till en funktion som filtrerar projektkorten
 * utifrån knappens data-category ("alla", "webb", "design").
 */
function initProjectFilterAction() {
  const filterButtons = document.querySelectorAll('[data-js-action="filter"]');
  const projectCards = document.querySelectorAll(".project-card");

  if (filterButtons.length === 0 || projectCards.length === 0) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.category;

      filterButtons.forEach((btn) => {
        btn.classList.remove("filter__button--active");
      });
      button.classList.add("filter__button--active");

      projectCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        const shouldShow = selectedCategory === "alla" || cardCategory === selectedCategory;
        card.hidden = !shouldShow;
      });
    });
  });
}