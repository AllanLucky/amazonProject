import { renderOrderSummary } from "./checkout1/orderSummary.js";
import { renderPaymentSummary } from "./checkout1/paymentSummary.js";
import { loadProductsFetch } from "../data/products.js";
import { cart } from "../data/cart.js";

async function loadPage() {
  try {
    // ✅ Load products first
    await loadProductsFetch();

    // ✅ Render UI
    renderOrderSummary();
    renderPaymentSummary();
  } catch (err) {
    console.error("Unexpected error. Please try again later:", err);
  }
}

loadPage();
