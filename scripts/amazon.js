import { cart, addToCart } from "../data/cart.js";
import { products } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";

let productsHTML = '';
products.forEach((product) => {
  productsHTML += `
    <div class="product-container">
      <div class="product-image-container">
        <img class="product-image" src="${product.image}" alt="${product.name}">
      </div>

      <div class="product-name limit-text-to-2-lines">
        ${product.name}
      </div>

      <div class="product-rating-container">
        <img class="product-rating-stars" 
             src="images/ratings/rating-${product.rating.stars * 10}.png" 
             alt="${product.rating.stars} stars">
        <div class="product-rating-count link-primary">
          ${product.rating.count}
        </div>
      </div>

      <div class="product-price">
        $${formatCurrency(product.priceCents)}
      </div>

      <div class="product-quantity-container">
        <select class="js-quantity-select">
          ${Array.from({ length: 10 }, (_, i) => `
            <option value="${i + 1}" ${i === 0 ? 'selected' : ''}>
              ${i + 1}
            </option>`).join('')}
        </select>
      </div>

      <div class="added-to-cart js-added-message" style="display: none;">
        <img src="images/icons/checkmark.png" alt="Added">
        Product Added to Cart
      </div>

      <button 
        class="add-to-cart-button button-primary js-add-to-cart"
        data-product-id="${product.id}">
        Add to Cart
      </button>
    </div>
  `;
});

document.querySelector('.js-products-grid').innerHTML = productsHTML;

function updateCartQuantity() {
  // Update cart badge
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
  return cartQuantity; // <-- return the total quantity
}

document.querySelectorAll('.js-add-to-cart').forEach((button) => {
  button.addEventListener('click', () => {
    const productId = button.dataset.productId;
    addToCart(productId);
    const cartQuantity = updateCartQuantity(); // <-- get the returned value
    document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
    console.log(cart);
  });
});


// ✅ ======= HAMBURGER MENU SCRIPT (ADDED BELOW) =======
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const menu = document.querySelector('.amazon-header-right-section');

  if (hamburger && menu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      menu.classList.toggle('active');
    });
  }
});
