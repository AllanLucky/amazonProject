import { renderOrderSummary } from '../script/checkout1/orderSummary.js';
import { cart } from '../../data/cart.js';
import { loadProducts } from "../../data/products.js";

describe('test suite: renderOrderSummary', () => {

  beforeAll((done) => {
    loadProducts(() => {
      done();
    });
  });

  beforeEach(() => {
    // Clear any existing DOM content before each test
    document.body.innerHTML = `
      <div class="js-order-summary"></div>
    `;

    // Mock cart data
    cart.splice(0, cart.length, {
      productId: 'abc123',
      quantity: 2
    });

    // Mock localStorage if needed
    spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify(cart));
  });

  it('should display the cart items in the summary', () => {
    renderOrderSummary();

    const summary = document.querySelector('.js-order-summary').innerHTML;
    expect(summary).toContain('abc123');
  });

  it('should show correct quantity for cart item', () => {
    renderOrderSummary();

    const summaryText = document.querySelector('.js-order-summary').textContent;
    expect(summaryText).toContain('2'); // or check for formatted quantity text
  });

});
