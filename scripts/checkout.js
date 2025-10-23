import { cart } from "../data/cart.js";
import { products } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";

let cartSummaryHTML = ''; // Container for all cart item HTML

cart.forEach((cartItem) => {
  const productId = cartItem.productId;

  // Find the product in the products array that matches the cart item
  const matchingProduct = products.find(product => product.id === productId);

  if (!matchingProduct) return; // Skip if no matching product found

  // Generate the HTML for the current cart item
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
              <input type="number" class="quantity-input" min="1" value="${cartItem.quantity}" />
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
            <input type="radio" checked class="delivery-option-input" name="delivery-option-${productId}" />
            <div>
              <p class="delivery-option-date">Tuesday, June 21</p>
              <p class="delivery-option-price">FREE Shipping</p>
            </div>
          </label>

          <label class="delivery-option">
            <input type="radio" class="delivery-option-input" name="delivery-option-${productId}" />
            <div>
              <p class="delivery-option-date">Wednesday, June 15</p>
              <p class="delivery-option-price">$4.99 - Shipping</p>
            </div>
          </label>

          <label class="delivery-option">
            <input type="radio" class="delivery-option-input" name="delivery-option-${productId}" />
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

// Render the cart summary HTML into the page
const orderSummaryContainer = document.querySelector('.js-order-summary');
if (orderSummaryContainer) {
  orderSummaryContainer.innerHTML = cartSummaryHTML;
}

// -----------------------
// Handle Delete Buttons
// -----------------------
document.querySelectorAll('.js-delete-link').forEach((link) => {
  link.addEventListener('click', (event) => {
    const productId = event.currentTarget.dataset.productId;

    // Remove from cart array
    const index = cart.findIndex(item => item.productId === productId);
    if (index !== -1) cart.splice(index, 1);

    // Remove from DOM
    const cartItemElement = document.querySelector(`.cart-item-container[data-product-id="${productId}"]`);
    if (cartItemElement) cartItemElement.remove();

    console.log(`Deleted product ${productId}`, cart);
  });
});

// -----------------------
// Handle Update Quantity
// -----------------------
document.querySelectorAll('.js-update-link').forEach((link) => {
  link.addEventListener('click', (event) => {
    const productId = event.currentTarget.dataset.productId;
    const cartItemElement = document.querySelector(`.cart-item-container[data-product-id="${productId}"]`);
    const quantityInput = cartItemElement.querySelector('.quantity-input');
    const newQuantity = Number(quantityInput.value);

    if (newQuantity < 1) return; // Prevent invalid quantity

    // Update cart array
    const cartItem = cart.find(item => item.productId === productId);
    if (cartItem) {
      cartItem.quantity = newQuantity;
    }

    // Update quantity label in DOM
    const quantityLabel = cartItemElement.querySelector('.quantity-label');
    if (quantityLabel) quantityLabel.textContent = newQuantity;

    console.log(`Updated product ${productId} to quantity ${newQuantity}`, cart);
  });
});
