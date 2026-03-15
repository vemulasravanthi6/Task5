 // cart.js
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let cartList = document.getElementById('cart-list');

cart.forEach(item => {
  let listItem = document.createElement('li');
  listItem.textContent = `${item.name}`;
  cartList.appendChild(listItem);
});