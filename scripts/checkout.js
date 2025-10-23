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
    <div class="cart-item-container">
      <p class="delivery-date">Delivery date: Tuesday, June 21</p>

      <div class="cart-item-details-grid">
        <img class="product-image" src="${matchingProduct.image}" alt="${matchingProduct.name}" />

        <div class="cart-item-details">
          <h2 class="product-name">${matchingProduct.name}</h2>
          <p class="product-price">$${formatCurrency(matchingProduct.priceCents)}</p>

          <div class="product-quantity">
            <span>Quantity: <span class="quantity-label">${cartItem.quantity}</span></span>
            <button class="update-quantity-link link-primary">Update</button>
            <button class="delete-quantity-link link-primary">Delete</button>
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
