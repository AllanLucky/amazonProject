import { cart } from "../data/cart.js";
import { products, loadProducts } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";

// Load products and render grid
loadProducts(renderProductsGrid);

function renderProductsGrid() {
  const productsGrid = document.querySelector('.js-products-grid');
  if (!productsGrid) return;

  const productsHTML = products.map(product => `
    <div class="product-container">
      <div class="product-image-container">
        <img class="product-image" src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-name limit-text-to-2-lines">${product.name}</div>
      <div class="product-rating-container">
        <img class="product-rating-stars" src="${product.getStarsUrl()}" alt="${product.rating.stars} stars">
        <div class="product-rating-count link-primary">${product.rating.count}</div>
      </div>
      <div class="product-price">${product.getPrice(1)}</div>
      <div class="product-quantity-container">
        <select class="js-quantity-select">
          ${Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}" ${i === 0 ? 'selected' : ''}>${i + 1}</option>`).join('')}
        </select>
      </div>
      <div class="added-to-cart js-added-message" style="display:none;">
        <img src="images/icons/checkmark.png" alt="Added"> Product Added to Cart
      </div>
      <button class="add-to-cart-button button-primary js-add-to-cart" data-product-id="${product.id}">
        Add to Cart
      </button>
    </div>
  `).join('');

  productsGrid.innerHTML = productsHTML;
  setupEventListeners();
}

// -------------------------
// Update Cart Quantity in Navbar
// -------------------------
export function updateCartQuantity() {
  const totalQuantity = cart.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartEl = document.querySelector('.js-cart-quantity');
  if (cartEl) cartEl.textContent = totalQuantity;
}

// -------------------------
// Setup all Event Listeners
// -------------------------
function setupEventListeners() {
  // Quantity select changes
  document.querySelectorAll('.product-container').forEach(container => {
    const select = container.querySelector('.js-quantity-select');
    const priceEl = container.querySelector('.product-price');
    const productId = container.querySelector('.js-add-to-cart').dataset.productId;
    const product = products.find(p => p.id === productId);

    select.addEventListener('change', () => {
      priceEl.textContent = product.getPrice(parseInt(select.value, 10));
    });
  });

  // Add to cart buttons
  document.querySelectorAll('.js-add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
      const productId = button.dataset.productId;
      cart.addToCart(productId); // ✅ Add item

      // Show added message
      const container = button.closest('.product-container');
      const message = container.querySelector('.js-added-message');
      message.style.display = 'block';
      setTimeout(() => message.style.display = 'none', 1500);
    });
  });

  // Clear cart button (optional)
  const clearCartBtn = document.querySelector('.js-clear-cart');
  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => cart.clearCart());
  }

  // Hamburger menu toggle
  const hamburger = document.querySelector('.hamburger');
  const menu = document.querySelector('.amazon-header-right-section');
  if (hamburger && menu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      menu.classList.toggle('active');
    });
  }
}

// -------------------------
// React to cart changes
// -------------------------
cart.onChange(() => {
  updateCartQuantity(); // header updates automatically
});
