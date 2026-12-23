/* 1. Setup and shared foundations */
const searchInput = document.querySelector("#search-input");
const productCards = [...document.querySelectorAll(".product-card")];
const categoryButtons = [...document.querySelectorAll(".category-link")];
const cartCount = document.querySelector(".cart-count");
const cartButton = document.querySelector(".cart-button");
const emptyState = document.querySelector("#empty-state");
const productSummary = document.querySelector("#product-summary");
const toast = document.querySelector("#toast");

let activeCategory = "all";
let itemCount = 0;
let toastTimer;

/* 2. Header and navigation */
function updateProducts() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  productCards.forEach((card) => {
    const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
    const matchesQuery = card.dataset.name.toLowerCase().includes(query);
    const isVisible = matchesCategory && matchesQuery;

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  emptyState.hidden = visibleCount !== 0;
  productSummary.textContent = query
    ? `${visibleCount} ${visibleCount === 1 ? "match" : "matches"} for “${searchInput.value.trim()}”`
    : `${visibleCount} good things for today`;
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    categoryButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    updateProducts();
  });
});

searchInput.addEventListener("input", updateProducts);

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

document.querySelector(".location-button").addEventListener("click", () => {
  showToast("Location selector coming soon");
});

/* 3. Main content and product sections */
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

productCards.forEach((card) => {
  const addButton = card.querySelector(".add-button");
  addButton.addEventListener("click", () => {
    itemCount += 1;
    cartCount.textContent = itemCount;
    cartButton.setAttribute("aria-label", `Shopping cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`);
    showToast(`${card.dataset.name} added to your cart`);
  });
});

cartButton.addEventListener("click", () => {
  showToast(itemCount ? `${itemCount} ${itemCount === 1 ? "item" : "items"} in your cart` : "Your cart is waiting for a good thing");
});

/* 4. Interactive behavior and responsive states */
categoryButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.classList.contains("is-active"))));
updateProducts();

/* 5. Footer and final details */