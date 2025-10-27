import { products } from "../data/products.js";
import { deliveryOptions } from "../data/deliveryOptions.js";
import { formatCurrency } from "./utils/money.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";

const urlParams = new URLSearchParams(window.location.search);
const orderId = urlParams.get("id");
const lastOrder = JSON.parse(localStorage.getItem("lastOrder")) || [];
const lastOrderId = localStorage.getItem("lastOrderId");

const orderDetailsContainer = document.getElementById("order-details-container");

if (!orderId || orderId !== lastOrderId || lastOrder.length === 0) {
  orderDetailsContainer.innerHTML = "<p>Order not found.</p>";
} else {
  const total = lastOrder.reduce((sum, item) => {
    const product = products.find(p => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const orderItemsHTML = lastOrder.map(item => {
    const product = products.find(p => p.id === item.productId);
    const deliveryOption = deliveryOptions.find(opt => opt.id === item.deliveryOptionId);
    if (!product) return "";

    const deliveryDate = dayjs().add(deliveryOption?.deliverDays || 0, "days").format("dddd, MMMM D, YYYY");

    return `
      <div class="order-product">
        <img src="${product.image}" alt="${product.name}" />
        <div>
          <p><strong>${product.name}</strong></p>
          <p>Quantity: ${item.quantity}</p>
          <p>Price: ${product.getPrice(item.quantity)}</p>
          <p>Delivery: ${deliveryDate}</p>
        </div>
      </div>
    `;
  }).join("");

  orderDetailsContainer.innerHTML = `
    <div class="order-confirmation">
      <p><strong>Order ID:</strong> ${orderId}</p>
      <p><strong>Date:</strong> ${dayjs().format("MMMM D, YYYY")}</p>
      <p><strong>Total:</strong> $${total.toFixed(2)}</p>
    </div>
    <h3 class="font-semibold">Ordered Items:</h3>
    <div class="order-items">${orderItemsHTML}</div>
  `;
}
