// Get all "ADD CART" buttons
let addToCartButton = document.querySelectorAll('button');

// Initialize cart in localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Add event listener to each button
addToCartButton.forEach(button => {
   button.addEventListener('click', function() {
    // Get the item details
    let item = this.parentNode;
    let name = item.querySelector('br').nextSibling.textContent.trim();
    let price = item.querySelector('br').nextSibling.nextSibling.textContent.trim().replace('₹', '');

    // Add item to cart
    let existingItem = cart.find(item => item.name === name);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      const newLocal = cart.push({ name, price, quantity: 1 });
    }

    // Update localStorage
    localStorage.setItem('cart', JSON.stringify(cart));

     alert(`${name} added to cart!`);
  });
});