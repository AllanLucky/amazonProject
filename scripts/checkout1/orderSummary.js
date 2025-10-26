import { cart, removeFromCart, updateDeliveryOption } from "../../data/cart.js";
import { hello } from "https://unpkg.com/supersimpledev@1.0.1/hello.esm.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { deliveryOptions } from "../../data/deliveryOptions.js";
import { products } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";
import { renderPaymentSummary } from "./paymentSummary.js";


export function renderOrderSummary() {
  const orderSummaryContainer = document.querySelector(".js-order-summary");
  if (!orderSummaryContainer) return;

  // -------------------------
  // Update Header Cart Quantity
  // -------------------------
  function updateHeaderCartQuantity() {
    const quantityEl = document.querySelector(".js-cart-quantity");
    if (!quantityEl) return;
    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    quantityEl.textContent = totalQuantity;
  }

  // -------------------------
  // Render Cart
  // -------------------------
  function renderCart() {
    let cartSummaryHTML = "";

    cart.forEach((cartItem) => {
      const productId = cartItem.productId;
      const matchingProduct = products.find((product) => product.id === productId);
      if (!matchingProduct) return;

      const selectedOption = deliveryOptions.find(
        (opt) => opt.id === cartItem.deliveryOptionId
      );

      const selectedDate = dayjs()
        .add(selectedOption?.deliverDays || 0, "days")
        .format("dddd, MMMM D, YYYY");

      const deliveryHTML = renderDeliveryOptions(productId, cartItem.deliveryOptionId);

      cartSummaryHTML += `
        <div class="cart-item-container" data-product-id="${productId}">
          <p class="delivery-date js-delivery-date">
            Delivery date: ${selectedDate}
          </p>

          <div class="cart-item-details-grid">
            <img class="product-image" src="${matchingProduct.image}" alt="${matchingProduct.name}" />

            <div class="cart-item-details">
              <h2 class="product-name">${matchingProduct.name}</h2>
              <p class="product-price">${matchingProduct.getPrice(cartItem.quantity)}</p>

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
    renderPaymentSummary(); // Ensure payment summary updates after cart render
    updateHeaderCartQuantity(); // Update header quantity
  }

  // -------------------------
  // Render Delivery Options
  // -------------------------
  function renderDeliveryOptions(productId, selectedOptionId) {
    const today = dayjs();

    return deliveryOptions
      .map((option) => {
        const deliveryDate = today.add(option.deliverDays, "days");
        const dateString = deliveryDate.format("dddd, MMMM D, YYYY");
        const priceString =
          option.priceCents === 0
            ? "FREE Shipping"
            : `$${formatCurrency(option.priceCents)} - Shipping`;

        return `
          <label 
            class="delivery-option js-delivery-option" 
            data-product-id="${productId}" 
            data-delivery-option-id="${option.id}"
            data-delivery-date="${dateString}">
            <input 
              type="radio" 
              name="delivery-option-${productId}" 
              class="delivery-option-input"
              ${option.id === selectedOptionId ? "checked" : ""}
            />
            <div>
              <p class="delivery-option-date">${dateString}</p>
              <p class="delivery-option-price">${priceString}</p>
            </div>
          </label>
        `;
      })
      .join("");
  }

  // -------------------------
  // Event Listeners
  // -------------------------
  function attachEventListeners() {
    // 🗑 Delete
    document.querySelectorAll(".js-delete-link").forEach((button) => {
      button.addEventListener("click", (event) => {
        const productId = event.currentTarget.dataset.productId;
        removeFromCart(productId);
        renderCart();
      });
    });

    // ✏️ Update Quantity
    document.querySelectorAll(".js-update-link").forEach((button) => {
      button.addEventListener("click", () => {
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
          localStorage.setItem("cart", JSON.stringify(cart));
        }

        renderCart(); // Re-render cart and payment summary
      });
    });

    // 🚚 Delivery Option (live update)
    document.querySelectorAll(".js-delivery-option").forEach((element) => {
      element.addEventListener("click", () => {
        const productId = element.dataset.productId;
        const deliveryOptionId = element.dataset.deliveryOptionId;
        const deliveryDate = element.dataset.deliveryDate;

        updateDeliveryOption(productId, deliveryOptionId);

        // Update UI date instantly
        const container = document.querySelector(
          `.cart-item-container[data-product-id="${productId}"]`
        );
        const dateEl = container.querySelector(".js-delivery-date");
        dateEl.textContent = `Delivery date: ${deliveryDate}`;

        renderPaymentSummary(); // Update totals dynamically
      });
    });
  }

  renderCart();
}
