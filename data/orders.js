// ✅ Load orders from localStorage or start with empty array
export const orders = JSON.parse(localStorage.getItem('orders')) || [];

// ✅ Add new order to the beginning of the array and save to localStorage
export function addOrder(order) {
  orders.unshift(order);
  saveToStorage();
}

// ✅ Save current orders to localStorage
function saveToStorage() {
  localStorage.setItem('orders', JSON.stringify(orders));
}


