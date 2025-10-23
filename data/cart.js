// Cart data
export let cart = [
  {
    productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
    quantity: 2
  },
  {
    productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
    quantity: 1
  }
];

/**
 * Adds a product to the cart.
 * If the product already exists, increments its quantity by 1.
 * @param {string} productId - The ID of the product to add
 */
export function addToCart(productId) {
  // Find the cart item that matches the product ID
  const matchingItem = cart.find(cartItem => cartItem.productId === productId);

  if (matchingItem) {
    matchingItem.quantity += 1; // Increment quantity if already in cart
  } else {
    cart.push({
      productId,
      quantity: 1
    }); // Add new product to cart
  }
}

export function removeFromCart(productId) {
  const newCart = [];

  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);

    }
  });

  cart = newCart;
}
