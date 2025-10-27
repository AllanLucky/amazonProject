import { orders } from "../../data/orders.js";
import { products } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";

const ordersGrid = document.querySelector(".js-orders-grid");

// Clear placeholder HTML
ordersGrid.innerHTML = "";

if (!orders.length) {
  ordersGrid.innerHTML = `
    <div class="empty-orders">
      <p>You have no orders yet.</p>
      <a href="../amazon.html" class="button-primary">Start Shopping</a>
    </div>
  `;
} else {
  orders.forEach(order => {
    const orderDate = new Date(order.orderTime).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });

    const total = `$${formatCurrency(order.totalCostCents)}`;

    const itemsHTML = order.products.map(productItem => {
      const product = products.find(p => p.id === productItem.productId);
      if (!product) return "";

      return `
        <div class="product-item">
          <div class="product-image-container">
            <img src="${product.image}" alt="${product.name}">
          </div>
          <div class="product-details">
            <div class="product-name">${product.name}</div>
            <div class="product-quantity">Quantity: ${productItem.quantity}</div>
            <button type="button" class="buy-again-button button-primary" data-id="${product.id}">
              <img class="buy-again-icon" src="../images/icons/buy-again.png" alt="Buy Again" />
              <span class="buy-again-message">Buy it again</span>
            </button>
          </div>
          <div class="product-actions">
            <a href="../tracking.html?orderId=${order.id}&productId=${product.id}">
              <button class="track-package-button button-secondary">Track package</button>
            </a>
          </div>
        </div>
      `;
    }).join("");

    const orderHTML = `
      <div class="order-container">
        <div class="order-header">
          <div class="order-header-left-section">
            <div class="order-date">
              <div class="order-header-label">Order Placed:</div>
              <div>${orderDate}</div>
            </div>
            <div class="order-total">
              <div class="order-header-label">Total:</div>
              <div>${total}</div>
            </div>
          </div>
          <div class="order-header-right-section">
            <div class="order-header-label">Order ID:</div>
            <div>${order.id}</div>
          </div>
        </div>
        <div class="order-details-grid">${itemsHTML}</div>
      </div>
    `;

    ordersGrid.insertAdjacentHTML("beforeend", orderHTML);
  });
}

// ✅ "Buy Again" functionality
document.body.addEventListener("click", e => {
  const button = e.target.closest(".buy-again-button");
  if (button) {
    const id = button.dataset.id;
    alert(`🛒 Product ${id} added to cart again!`);
  }
});
