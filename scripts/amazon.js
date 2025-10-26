import { cart, addToCart } from "../data/cart.js";
import { products, loadProducts } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";

loadProducts(renderProductsGrid);

function renderProductsGrid() {

  let productsHTML = '';
  products.forEach((product) => {
    productsHTML += `
    <div class="product-container">
      <div class="product-image-container">
        <img class="product-image" src="${product.image}" alt="${product.name}">
      </div>

      <div class="product-name limit-text-to-2-lines">
        ${product.name}
      </div>

      <div class="product-rating-container">
        <img class="product-rating-stars" 
             src="${product.getStarsUrl()}"
             alt="${product.rating.stars} stars">
        <div class="product-rating-count link-primary">
          ${product.rating.count}
        </div>
      </div>

      <div class="product-price">
        ${product.getPrice(1)} <!-- initial quantity 1 -->
      </div>

      <div class="product-quantity-container">
        <select class="js-quantity-select">
          ${Array.from({ length: 10 }, (_, i) => `
            <option value="${i + 1}" ${i === 0 ? 'selected' : ''}>
              ${i + 1}
            </option>`).join('')}
        </select>
      </div>

      ${/* product.extraInfoHTML() */ ''}

      <div class="added-to-cart js-added-message" style="display: none;">
        <img src="images/icons/checkmark.png" alt="Added">
        Product Added to Cart
      </div>

      <button 
        class="add-to-cart-button button-primary js-add-to-cart"
        data-product-id="${product.id}">
        Add to Cart
      </button>
    </div>
  `;
  });

  document.querySelector('.js-products-grid').innerHTML = productsHTML;

  // Update price dynamically when quantity changes
  document.querySelectorAll('.product-container').forEach((container) => {
    const select = container.querySelector('.js-quantity-select');
    const priceEl = container.querySelector('.product-price');
    const productId = container.querySelector('.js-add-to-cart').dataset.productId;
    const product = products.find(p => p.id === productId);

    select.addEventListener('change', () => {
      const quantity = parseInt(select.value, 10);
      priceEl.textContent = product.getPrice(quantity);
    });
  });

  // -------------------------
  // Update Cart Quantity in Navbar
  // -------------------------
  function updateCartQuantity() {
    let cartQuantity = 0;
    cart.forEach((cartItem) => {
      cartQuantity += cartItem.quantity;
    });
    const cartEl = document.querySelector('.js-cart-quantity');
    if (cartEl) cartEl.textContent = cartQuantity;
    return cartQuantity;
  }

  // Initialize cart quantity on page load
  updateCartQuantity();

  document.querySelectorAll('.js-add-to-cart').forEach((button) => {
    button.addEventListener('click', () => {
      const productId = button.dataset.productId;
      addToCart(productId);
      updateCartQuantity();
      console.log(cart);
    });
  });

  // ✅ Hamburger Menu
  document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const menu = document.querySelector('.amazon-header-right-section');

    if (hamburger && menu) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        menu.classList.toggle('active');
      });
    }
  });
}
