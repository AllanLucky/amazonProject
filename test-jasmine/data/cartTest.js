import { addToCart, cart } from '../../data/cart.js';
import { products } from '../../data/products.js';

describe('Test Suite: addToCart', () => {
  beforeEach(() => {
    // Reset cart before each test
    cart.length = 0;
  });

  it('should add a new product to the cart when not already in cart', () => {
    const productId = products[0].id;
    addToCart(productId);
    // spyon(localStorage, 'getItem').and.callFake(() => {
    //   return JSON.stringify([]);
    // })

    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual(productId);
    expect(cart[0].quantity).toEqual(1);
  });

  it('should increase quantity if the product is already in the cart', () => {
    const productId = products[0].id;
    addToCart(productId);
    addToCart(productId); // add again

    expect(cart.length).toEqual(1); // still one item
    expect(cart[0].quantity).toEqual(2); // quantity incremented
  });

  it('should not add invalid product IDs', () => {
    addToCart('invalid-id');

    expect(cart.length).toEqual(1); // nothing added
  });
});
