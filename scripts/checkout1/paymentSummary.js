import { cart } from "../../data/cart.js";
import { products } from "../../data/products.js";
import { deliveryOptions } from "../../data/deliveryOptions.js";
import { formatCurrency } from "../utils/money.js";
import { addOrder } from "../../data/orders.js";

export function renderPaymentSummary() {
  const paymentSummaryContainer = document.querySelector(".js-payment-summary");
  if (!paymentSummaryContainer) return;

  // ✅ If cart is empty
  if (cart.cartItems.length === 0) {
    paymentSummaryContainer.innerHTML = `
      <div class="payment-summary empty-cart" aria-label="Payment summary">
        <h2 class="payment-summary-title">Order Summary</h2>
        <p class="empty-cart-message">Your cart is currently empty.</p>
      </div>
    `;
    return;
  }

  let productPriceCents = 0;
  let shippingPriceCents = 0;

  cart.cartItems.forEach((cartItem) => {
    const product = products.find(p => p.id === cartItem.productId);
    if (!product) return;

    const deliveryOption = deliveryOptions.find(opt => opt.id === cartItem.deliveryOptionId);
    const shippingCents = deliveryOption ? deliveryOption.priceCents : 0;

    productPriceCents += product.priceCents * cartItem.quantity;
    shippingPriceCents += shippingCents;
  });

  const totalBeforeTaxCents = productPriceCents + shippingPriceCents;
  const taxCents = totalBeforeTaxCents * 0.1;
  const totalCents = totalBeforeTaxCents + taxCents;
  const itemCount = cart.cartItems.reduce((sum, item) => sum + item.quantity, 0);

  paymentSummaryContainer.innerHTML = `
    <div class="payment-summary" aria-label="Payment summary">
      <h2 class="payment-summary-title">Order Summary</h2>

      <div class="payment-summary-row">
        <span>Items (${itemCount}):</span>
        <span class="payment-summary-money">$${formatCurrency(productPriceCents)}</span>
      </div>

      <div class="payment-summary-row">
        <span>Shipping &amp; handling:</span>
        <span class="payment-summary-money">$${formatCurrency(shippingPriceCents)}</span>
      </div>

      <div class="payment-summary-row subtotal-row">
        <span>Total before tax:</span>
        <span class="payment-summary-money">$${formatCurrency(totalBeforeTaxCents)}</span>
      </div>

      <div class="payment-summary-row">
        <span>Estimated tax (10%):</span>
        <span class="payment-summary-money">$${formatCurrency(taxCents)}</span>
      </div>

      <div class="payment-summary-row total-row">
        <strong>Order total:</strong>
        <strong class="payment-summary-money">$${formatCurrency(totalCents)}</strong>
      </div>

      <button type="button" class="place-order-button button-primary js-place-order">
        Place your order
      </button>

      <p class="order-status-message" style="margin-top:10px;"></p>
    </div>
  `;

  // ✅ Attach button event
  const placeOrderButton = document.querySelector(".js-place-order");
  const statusMessage = document.querySelector(".order-status-message");

  placeOrderButton.addEventListener("click", async () => {
    try {
      const response = await fetch("https://supersimplebackend.dev/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cart: cart.cartItems }),
      });

      if (!response.ok) {
        throw new Error(`Failed to place order (Status: ${response.status})`);
      }

      const order = await response.json();
      addOrder(order);

      statusMessage.textContent = "✅ Order placed successfully!";
      statusMessage.style.color = "green";

      // ✅ Clear cart
      cart.cartItems = [];
      cart.saveToStorage();

      // ✅ Update navbar quantity
      const cartQuantityEl = document.querySelector('.js-cart-quantity');
      if (cartQuantityEl) cartQuantityEl.textContent = '0';

      // ✅ Redirect
      window.location.href = 'orders.html';
    } catch (error) {
      console.error("❌ Error placing order:", error);
      statusMessage.textContent = "❌ Failed to place order. Check console for details.";
      statusMessage.style.color = "red";
      placeOrderButton.disabled = false;
    }
  });
}
