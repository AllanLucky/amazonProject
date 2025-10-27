// cart.js
export class Cart {
  cartItems;
  #localStorageKey;
  onChangeCallback = null; // callback when cart changes

  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.#loadFromStorage();
  }

  #loadFromStorage() {
    this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey)) || [];
  }

  saveToStorage() {
    localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
    this.#triggerChange(); // ✅ call whenever cart changes
  }

  // Register a callback function to be called whenever cart updates
  onChange(callback) {
    this.onChangeCallback = callback;
  }

  #triggerChange() {
    if (typeof this.onChangeCallback === 'function') {
      this.onChangeCallback(this.cartItems);
    }
  }

  // -------------------------
  // Add product to cart
  // -------------------------
  addToCart(productId) {
    const item = this.cartItems.find(i => i.productId === productId);
    if (item) item.quantity += 1;
    else this.cartItems.push({ productId, quantity: 1, deliveryOptionId: '1' });
    this.saveToStorage();

    // ✅ Show message when product is added
    const messageEl = document.createElement("div");
    messageEl.textContent = "Product added to cart!";
    messageEl.style.position = "fixed";
    messageEl.style.top = "20px";
    messageEl.style.right = "20px";
    messageEl.style.backgroundColor = "#16a34a"; // green
    messageEl.style.color = "white";
    messageEl.style.padding = "10px 15px";
    messageEl.style.borderRadius = "5px";
    messageEl.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
    messageEl.style.zIndex = "9999";
    document.body.appendChild(messageEl);

    setTimeout(() => messageEl.remove(), 2000);
  }

  removeFromCart(productId) {
    this.cartItems = this.cartItems.filter(i => i.productId !== productId);
    this.saveToStorage();
  }

  updateDeliveryOption(productId, deliveryOptionId) {
    const item = this.cartItems.find(i => i.productId === productId);
    if (item) {
      item.deliveryOptionId = deliveryOptionId;
      this.saveToStorage();
    }
  }

  clearCart() {
    this.cartItems = [];
    this.saveToStorage();
  }
}

// Export a single instance
export const cart = new Cart('cart-opp');
