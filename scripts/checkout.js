import { renderOrderSummary } from "./checkout1/orderSummary.js";
import { renderPaymentSummary } from "./checkout1/paymentSummary.js";
import { loadProducts } from "../data/products.js";
// import '../data/cart-class.js';
// import '../data/backend-practice.js'

;
loadProducts(() => {
  renderOrderSummary();
  renderPaymentSummary()
});