import { cart, removeFromCart, addToCart } from "../data/cart.js";
import { products } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";

const orderSummaryContainer = document.querySelector('.js-order-summary');

/**
 * Render the cart items into the DOM
 */
function renderCart() {
  if (!orderSummaryContainer) return;

  let cartSummaryHTML = '';

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;
    const matchingProduct = products.find(product => product.id === productId);
    if (!matchingProduct) return;

    cartSummaryHTML += `
      <div class="cart-item-container" data-product-id="${productId}">
        <p class="delivery-date">Delivery date: Tuesday, June 21</p>

        <div class="cart-item-details-grid">
          <img class="product-image" src="${matchingProduct.image}" alt="${matchingProduct.name}" />

          <div class="cart-item-details">
            <h2 class="product-name">${matchingProduct.name}</h2>
            <p class="product-price">$${formatCurrency(matchingProduct.priceCents)}</p>

            <div class="product-quantity">
              <span>Quantity: 
                <input 
                  type="number" 
                  class="quantity-input" 
                  min="1" 
                  value="${cartItem.quantity}" 
                />
              </span>
              <button class="update-quantity-link link-primary js-update-link" data-product-id="${productId}">
                Update
              </button>
              <button class="delete-quantity-link link-primary js-delete-link" data-product-id="${productId}">
                Delete
              </button>
            </div>
          </div>

          <div class="delivery-options">
            <p class="delivery-options-title">Choose a delivery option:</p>

            <label class="delivery-option">
              <input 
                type="radio" 
                checked 
                class="delivery-option-input" 
                name="delivery-option-${productId}" 
              />
              <div>
                <p class="delivery-option-date">Tuesday, June 21</p>
                <p class="delivery-option-price">FREE Shipping</p>
              </div>
            </label>

            <label class="delivery-option">
              <input 
                type="radio" 
                class="delivery-option-input" 
                name="delivery-option-${productId}" 
              />
              <div>
                <p class="delivery-option-date">Wednesday, June 15</p>
                <p class="delivery-option-price">$4.99 - Shipping</p>
              </div>
            </label>

            <label class="delivery-option">
              <input 
                type="radio" 
                class="delivery-option-input" 
                name="delivery-option-${productId}" 
              />
              <div>
                <p class="delivery-option-date">Monday, June 13</p>
                <p class="delivery-option-price">$9.99 - Shipping</p>
              </div>
            </label>
          </div>
        </div>
      </div>
    `;
  });

  orderSummaryContainer.innerHTML = cartSummaryHTML;
  attachEventListeners(); // Reattach listeners
}

/**
 * Attach Delete and Update button listeners
 */
function attachEventListeners() {
  // Handle delete button clicks
  document.querySelectorAll('.js-delete-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      const productId = event.currentTarget.dataset.productId;
      removeFromCart(productId);
      renderCart(); // Refresh UI
      console.log(`Deleted product ${productId}`, cart);
    });
  });

  // Handle update quantity button clicks
  document.querySelectorAll('.js-update-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      const productId = link.dataset.productId;
      const input = document.querySelector(`.cart-item-container[data-product-id="${productId}"] .quantity-input`);
      const newQuantity = parseInt(input.value, 10);

      // Validate quantity
      if (isNaN(newQuantity) || newQuantity < 1) {
        alert("Please enter a valid quantity (1 or more).");
        return;
      }

      // Update cart
      const item = cart.find(item => item.productId === productId);
      if (item) {
        item.quantity = newQuantity;
        console.log(`Updated product ${productId} quantity to ${newQuantity}`, cart);
      }

      renderCart(); // Refresh UI
    });
  });
}

// Initial render
renderCart();
