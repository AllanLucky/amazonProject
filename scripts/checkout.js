import { cart, removeFromCart, addToCart, updateDeliveryOption } from "../data/cart.js";
import { hello } from "https://unpkg.com/supersimpledev@1.0.1/hello.esm.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";;
import { deliveryOptions } from "../data/deliveryOptions.js";
import { products } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";

// =========================
// DOM Reference
// =========================
const orderSummaryContainer = document.querySelector('.js-order-summary');

// =========================
// Main Render Function
// =========================
function renderCart() {
  if (!orderSummaryContainer) return;

  let cartSummaryHTML = '';

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;
    const matchingProduct = products.find(product => product.id === productId);
    if (!matchingProduct) return;

    const deliveryHTML = renderDeliveryOptions(productId, cartItem.deliveryOptionId);

    cartSummaryHTML += `
      <div class="cart-item-container" data-product-id="${productId}">
        <p class="delivery-date">
          Delivery date: ${dayjs().add(7, 'days').format('dddd, MMMM D, YYYY')}
        </p>

        <div class="cart-item-details-grid">
          <img class="product-image" src="${matchingProduct.image}" alt="${matchingProduct.name}" />

          <div class="cart-item-details">
            <h2 class="product-name">${matchingProduct.name}</h2>
            <p class="product-price">$${formatCurrency(matchingProduct.priceCents)}</p>

            <div class="product-quantity">
              <span>
                Quantity:
                <input 
                  type="number" 
                  class="quantity-input" 
                  min="1" 
                  value="${cartItem.quantity}" 
                />
              </span>
              <button 
                class="update-quantity-link link-primary js-update-link" 
                data-product-id="${productId}">
                Update
              </button>
              <button 
                class="delete-quantity-link link-primary js-delete-link" 
                data-product-id="${productId}">
                Delete
              </button>
            </div>
          </div>

          <div class="delivery-options">
            <p class="delivery-options-title">Choose a delivery option:</p>
            ${deliveryHTML}
          </div>
        </div>
      </div>
    `;
  });

  orderSummaryContainer.innerHTML = cartSummaryHTML;
  attachEventListeners();
}

// =========================
// Delivery Options Renderer
// =========================
function renderDeliveryOptions(productId, selectedOptionId) {
  const today = dayjs();

  return deliveryOptions.map(option => {
    const deliveryDate = today.add(option.deliverDays, 'days');
    const dateString = deliveryDate.format('dddd, MMMM D, YYYY');
    const priceString = option.priceCents === 0
      ? 'FREE Shipping'
      : `$${formatCurrency(option.priceCents)} - Shipping`;

    return `
      <label 
        class="delivery-option js-delivery-option" 
        data-product-id="${productId}" 
        data-delivery-option-id="${option.id}">
        <input 
          type="radio" 
          name="delivery-option-${productId}" 
          class="delivery-option-input"
          ${option.id === selectedOptionId ? 'checked' : ''}
        />
        <div>
          <p class="delivery-option-date">${dateString}</p>
          <p class="delivery-option-price">${priceString}</p>
        </div>
      </label>
    `;
  }).join('');
}

// =========================
// Event Listeners
// =========================
function attachEventListeners() {
  // 🗑 Delete
  document.querySelectorAll('.js-delete-link').forEach((button) => {
    button.addEventListener('click', (event) => {
      const productId = event.currentTarget.dataset.productId;
      removeFromCart(productId);
      renderCart();
    });
  });

  // ✏️ Update Quantity
  document.querySelectorAll('.js-update-link').forEach((button) => {
    button.addEventListener('click', () => {
      const productId = button.dataset.productId;
      const input = document.querySelector(
        `.cart-item-container[data-product-id="${productId}"] .quantity-input`
      );
      const newQuantity = parseInt(input.value, 10);

      if (isNaN(newQuantity) || newQuantity < 1) {
        alert("Please enter a valid quantity (1 or more).");
        return;
      }

      const item = cart.find((item) => item.productId === productId);
      if (item) {
        item.quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cart));
      }

      renderCart();
    });
  });

  // 🚚 Delivery Options
  document.querySelectorAll('.js-delivery-option').forEach((element) => {
    element.addEventListener('click', () => {
      const productId = element.dataset.productId;
      const deliveryOptionId = element.dataset.deliveryOptionId;
      updateDeliveryOption(productId, deliveryOptionId);
    });
  });
}

// =========================
// Initial Render
// =========================
renderCart();
