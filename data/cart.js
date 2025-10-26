
export let cart = JSON.parse(localStorage.getItem('cart')) || [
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

// -------------------------
// 2️⃣ Validate Cart Data
// -------------------------
if (!Array.isArray(cart) || cart.some(item => !item.productId)) {
  cart = [];
  saveToStorage();
}

// -------------------------
// 3️⃣ Storage Management
// -------------------------
function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}


// ➕ Add product to cart
export function addToCart(productId) {
  const existingItem = cart.find(item => item.productId === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      productId,
      quantity: 1,
      deliveryOptionId: '1'
    });
  }

  saveToStorage();
}

// ➖ Remove product from cart
export function removeFromCart(productId) {
  cart = cart.filter(item => item.productId !== productId);
  saveToStorage();
}

// 🔄 Update delivery option
export function updateDeliveryOption(productId, deliveryOptionId) {
  const product = cart.find(item => item.productId === productId);
  if (product) {
    product.deliveryOptionId = deliveryOptionId;
    saveToStorage();
  }
}

// 🔢 Get total item count
export function getCartItemCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}




export function loadCart(productDate) {
  const xhr = new XMLHttpRequest();
  xhr.addEventListener('load', () => {
    console.log(xhr.response)
    productDate();
  });
  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
}
