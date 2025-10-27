// -------------------------
// Cart Class
// -------------------------
export class Cart {
  cartItems;
  #localStorageKey;

  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.#loadFromStorage();
  }

  // -------------------------
  // Load from localStorage
  // -------------------------
  #loadFromStorage() {
    const storedCart = JSON.parse(localStorage.getItem(this.#localStorageKey));
    if (Array.isArray(storedCart)) {
      this.cartItems = storedCart;
    } else {
      this.cartItems = [
        {
          productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          quantity: 2,
          deliveryOptionId: '1'
        },
        {
          productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
          quantity: 1,
          deliveryOptionId: '2'
        }
      ];
      this.saveToStorage();
    }
  }

  // -------------------------
  // Save to localStorage
  // -------------------------
  saveToStorage() {
    localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
  }

  // -------------------------
  // Add product to cart
  // -------------------------
  addToCart(productId) {
    const item = this.cartItems.find(ci => ci.productId === productId);
    if (item) {
      item.quantity += 1;
    } else {
      this.cartItems.push({
        productId,
        quantity: 1,
        deliveryOptionId: '1'
      });
    }
    this.saveToStorage();
  }

  // -------------------------
  // Remove product from cart
  // -------------------------
  removeFromCart(productId) {
    this.cartItems = this.cartItems.filter(ci => ci.productId !== productId);
    this.saveToStorage();
  }

  // -------------------------
  // Update delivery option
  // -------------------------
  updateDeliveryOption(productId, deliveryOptionId) {
    const item = this.cartItems.find(ci => ci.productId === productId);
    if (item) {
      item.deliveryOptionId = deliveryOptionId;
      this.saveToStorage();
    }
  }

  // -------------------------
  // Clear the entire cart
  // -------------------------
  clearCart() {
    this.cartItems = [];
    this.saveToStorage();
  }

  // -------------------------
  // Get total quantity of items
  // -------------------------
  getTotalQuantity() {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }
}

// -------------------------
// Export instances
// -------------------------
export const cart = new Cart('cart-opp');
export const businessCart = new Cart('cart-business');

// -------------------------
// Debug
// -------------------------
console.log(cart);
console.log(businessCart);
console.log(businessCart instanceof Cart); // true
