import { cart, removeFromCart, addToCart } from "../data/cart.js";
import { products } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";
import { hello } from "https://unpkg.com/supersimpledev@1.0.1/hello.esm.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";;
import { deliveryOptions } from "../data/deliveryOptions.js";

const orderSummaryContainer = document.querySelector('.js-order-summary');

function renderCart() {
  if (!orderSummaryContainer) return;

  let cartSummaryHTML = '';

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;
    const matchingProduct = products.find(product => product.id === productId);

    if (!matchingProduct) return;

    const deliveryHTML = renderDeliveryOptions(productId);

    cartSummaryHTML += `
      <div class="cart-item-container" data-product-id="${productId}">
        <p class="delivery-date">Delivery date: ${dayjs().add(7, 'days').format('dddd, MMMM D, YYYY')}</p>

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
            ${deliveryHTML}
          </div>
        </div>
      </div>
    `;
  });

  orderSummaryContainer.innerHTML = cartSummaryHTML;
  attachEventListeners();
}

/**
 * ✅ Generate delivery options for each product
 * Each product’s radio buttons now have their own unique `name`
 */
function renderDeliveryOptions(productId) {
  let html = '';
  const today = dayjs();

  deliveryOptions.forEach((option, index) => {
    const deliveryDate = today.add(option.deliverDays, 'days');
    const dateString = deliveryDate.format('dddd, MMMM D, YYYY');
    const priceString = option.priceCents === 0 ? 'FREE' : `$${formatCurrency(option.priceCents)} -`;

    html += `
      <label class="delivery-option">
        <input 
          type="radio" 
          name="delivery-option-${productId}" 
          class="delivery-option-input"
          ${index === 0 ? 'checked' : ''}
        />
        <div>
          <p class="delivery-option-date">${dateString}</p>
          <p class="delivery-option-price">${priceString} Shipping</p>
        </div>
      </label>
    `;
  });

  return html;
}

/**
 * 🧩 Delete and update buttons logic
 */
function attachEventListeners() {
  document.querySelectorAll('.js-delete-link').forEach((button) => {
    button.addEventListener('click', (event) => {
      const productId = event.currentTarget.dataset.productId;
      removeFromCart(productId);
      renderCart();
    });
  });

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
}

// ✅ Initial render
renderCart();