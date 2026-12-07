const filterButtons = document.querySelectorAll(".filter-button");
const artCards = document.querySelectorAll(".art-card");

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    for (const card of artCards) {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    }

    for (const currentButton of filterButtons) {
      const isActive = currentButton === button;
      currentButton.classList.toggle("is-active", isActive);
      currentButton.setAttribute("aria-pressed", String(isActive));
    }
  });
}

document.querySelector("#year").textContent = String(new Date().getFullYear());
