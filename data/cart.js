
function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from localStorage
export let cart = JSON.parse(localStorage.getItem('cart'));

if (!cart || !Array.isArray(cart) || cart.some(item => !item.productId)) {
  cart = [
    {
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptions: '1'
    },
    {
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryOptions: '2'
    },
  ];
  saveToStorage(); // ✅ Now works because the function is already defined
}

export function addToCart(productId) {
  const existingItem = cart.find(item => item.productId === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ productId, quantity: 1, deliveryOptions: '1', });
  }

  saveToStorage();
}

/**
 * Removes a product from the cart.
 */
export function removeFromCart(productId) {
  cart = cart.filter(item => item.productId !== productId);
  saveToStorage();
}

/**
 * Returns the total number of items in the cart.
 */
export function getCartItemCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}
