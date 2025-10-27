import { renderOrderSummary } from "./checkout1/orderSummary.js";
import { renderPaymentSummary } from "./checkout1/paymentSummary.js";
import { loadProducts, loadProductsFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";

// import '../data/cart-class.js';
// import '../data/backend-practice.js'

async function loadPage() {
  try {
    await loadProductsFetch();

    await new Promise((resolve) => {

      loadCart(() => {
        resolve();
      });
    });
  } catch (err) {
    console.log('unexpected error. please try again later')
  }

  renderOrderSummary();
  renderPaymentSummary()

}
loadPage();
/*
Promise.all([
  loadProductsFetch(),
  new Promise((resolve) => {

    loadCart(() => {
      resolve();
    });
  })
]).then(() => {
  renderOrderSummary();
  renderPaymentSummary()
});

*/




//   loadProducts(() => {
//     resolve('Value1');
//   });

// }).then((value) => {
//   console.log(value)
//   return new Promise((resolve) => {

//     loadCart(() => {
//       resolve();
//     })
//   });

// }).then(() => {
//   renderOrderSummary();
//   renderPaymentSummary()

// })
//   ;
// loadProducts(() => {
//   loadCart(() => {
//     renderOrderSummary();
//     renderPaymentSummary()
//   })
// });