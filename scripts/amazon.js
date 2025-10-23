import { cart } from "../data/cart.js";
import { products } from "../data/products.js";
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
        $${(product.priceCents / 100).toFixed(2)}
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

// --------------------
// 🛒 Handle Add to Cart
// --------------------
document.querySelectorAll('.js-add-to-cart').forEach((button) => {
  button.addEventListener('click', () => {
    const productId = button.dataset.productId;

    // Show "Added to Cart" message
    const productContainer = button.closest('.product-container');
    const addedMessage = productContainer.querySelector('.js-added-message');
    addedMessage.style.display = 'flex';
    setTimeout(() => addedMessage.style.display = 'none', 2000);

    // Update cart logic
    let matchingItem = cart.find(item => item.productId === productId);

    if (matchingItem) {
      matchingItem.quantity += 1;
    } else {
      cart.push({
        productId: productId,
        quantity: 1
      });
    }

    // Update cart badge
    let cartQuantity = 0;
    cart.forEach((item) => {
      cartQuantity += item.quantity;
    });

    document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;

    console.log(cart);
  });
});
