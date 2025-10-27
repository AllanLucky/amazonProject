import { cart } from "../../data/cart.js";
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
    const totalQuantity = cart.cartItems.reduce((sum, item) => sum + item.quantity, 0);
    quantityEl.textContent = totalQuantity;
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
  // Generate Order ID
  // -------------------------
  function generateOrderId() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  // -------------------------
  // Render Cart
  // -------------------------
  function renderCart() {
    if (!cart.cartItems.length) {
      orderSummaryContainer.innerHTML = `<p>Your cart is empty.</p>`;
      updateHeaderCartQuantity();
      renderPaymentSummary();
      return;
    }

    let cartHTML = "";

    cart.cartItems.forEach((cartItem) => {
      const product = products.find((p) => p.id === cartItem.productId);
      if (!product) return;

      const selectedOption = deliveryOptions.find(
        (opt) => opt.id === cartItem.deliveryOptionId
      );

      const deliveryDate = dayjs()
        .add(selectedOption?.deliverDays || 0, "days")
        .format("dddd, MMMM D, YYYY");

      const deliveryHTML = renderDeliveryOptions(cartItem.productId, cartItem.deliveryOptionId);

      cartHTML += `
        <div class="cart-item-container" data-product-id="${cartItem.productId}">
          <p class="delivery-date js-delivery-date">Delivery date: ${deliveryDate}</p>

          <div class="cart-item-details-grid">
            <img class="product-image" src="${product.image}" alt="${product.name}" />

            <div class="cart-item-details">
              <h2 class="product-name">${product.name}</h2>
              <p class="product-price">${product.getPrice(cartItem.quantity)}</p>

              <div class="product-quantity">
                <span>
                  Quantity:
                  <input type="number" class="quantity-input" min="1" value="${cartItem.quantity}" />
                </span>
                <button class="update-quantity-link link-primary js-update-link" data-product-id="${cartItem.productId}">Update</button>
                <button class="delete-quantity-link link-primary js-delete-link" data-product-id="${cartItem.productId}">Delete</button>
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

    // Add Place Order button
    cartHTML += `
      <button class="js-place-order-btn link-primary">Place Order</button>
    `;

    orderSummaryContainer.innerHTML = cartHTML;
    attachEventListeners();
    renderPaymentSummary();
    updateHeaderCartQuantity();
  }

  // -------------------------
  // Event Listeners
  // -------------------------
  function attachEventListeners() {
    // Delete product
    document.querySelectorAll(".js-delete-link").forEach((button) => {
      button.addEventListener("click", (e) => {
        const productId = e.currentTarget.dataset.productId;
        cart.removeFromCart(productId);
        renderCart();
      });
    });

    // Update quantity
    document.querySelectorAll(".js-update-link").forEach((button) => {
      button.addEventListener("click", () => {
        const productId = button.dataset.productId;
        const input = document.querySelector(
          `.cart-item-container[data-product-id="${productId}"] .quantity-input`
        );
        const quantity = parseInt(input.value, 10);
        if (isNaN(quantity) || quantity < 1) {
          alert("Please enter a valid quantity (1 or more).");
          return;
        }

        const cartItem = cart.cartItems.find((item) => item.productId === productId);
        if (cartItem) {
          cartItem.quantity = quantity;
          cart.saveToStorage();
        }

        renderCart();
      });
    });

    // Update delivery option
    document.querySelectorAll(".js-delivery-option").forEach((element) => {
      element.addEventListener("click", () => {
        const productId = element.dataset.productId;
        const optionId = element.dataset.deliveryOptionId;
        const date = element.dataset.deliveryDate;

        cart.updateDeliveryOption(productId, optionId);

        const container = document.querySelector(`.cart-item-container[data-product-id="${productId}"]`);
        container.querySelector(".js-delivery-date").textContent = `Delivery date: ${date}`;

        renderPaymentSummary();
      });
    });

    // Place Order
    const placeOrderButton = document.querySelector(".js-place-order-btn");
    if (placeOrderButton) {
      placeOrderButton.addEventListener("click", async () => {
        if (!cart.cartItems.length) {
          alert("Your cart is empty!");
          return;
        }

        try {
          // Send cart to server
          const response = await fetch("/api/place-order", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(cart.cartItems),
          });

          const data = await response.json();

          if (data.success) {
            // Clone current cart items to display
            const orderedItems = [...cart.cartItems];

            // Calculate total
            const total = orderedItems.reduce((sum, item) => {
              const product = products.find(p => p.id === item.productId);
              return sum + (product ? product.price * item.quantity : 0);
            }, 0);

            // Clear cart
            cart.clearCart();

            // Generate order items HTML
            const orderItemsHTML = orderedItems.map(item => {
              const product = products.find(p => p.id === item.productId);
              const deliveryOption = deliveryOptions.find(opt => opt.id === item.deliveryOptionId);
              if (!product) return '';

              const deliveryDate = dayjs().add(deliveryOption?.deliverDays || 0, 'days').format("dddd, MMMM D, YYYY");

              return `
                <div class="order-product flex items-center gap-4 mb-4">
                  <img src="${product.image}" alt="${product.name}" class="w-20 h-20 object-cover rounded" />
                  <div>
                    <p><strong>${product.name}</strong></p>
                    <p>Quantity: ${item.quantity}</p>
                    <p>Price: ${product.getPrice(item.quantity)}</p>
                    <p>Delivery: ${deliveryDate}</p>
                  </div>
                </div>
              `;
            }).join('');

            // Display order confirmation with clickable Order ID
            const orderId = generateOrderId();
            const orderDate = dayjs().format("MMMM D, YYYY");
            orderSummaryContainer.innerHTML = `
              <div class="order-confirmation">
                <h2 class="text-xl font-bold mb-2">Order Placed</h2>
                <p><strong>Date:</strong> ${orderDate}</p>
                <p><strong>Total:</strong> $${total.toFixed(2)}</p>
                <p><strong>Order ID:</strong> 
                  <a href="/order-details/${orderId}" target="_blank" class="text-blue-600 underline">
                    ${orderId}
                  </a>
                </p>
                <h3 class="mt-4 font-semibold">Order Details:</h3>
                <div class="order-items mt-2">
                  ${orderItemsHTML}
                </div>
              </div>
            `;

            updateHeaderCartQuantity();
            renderPaymentSummary();
          } else {
            alert("Order failed. Please try again.");
          }
        } catch (err) {
          console.error(err);
          alert("Unexpected error. Please try again later.");
        }
      });
    }
  }

  renderCart();
}

