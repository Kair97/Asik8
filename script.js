// Simple shopping cart
let cart = [];

// Get cart from browser storage
function loadCart() {
    let saved = localStorage.getItem('cart');
    if (saved) {
        cart = JSON.parse(saved);
    }
}

// Save cart to browser storage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Add item to cart
function addItem(name, price) {
    // Load existing cart
    loadCart();
    
    // Check if item is already in cart
    let found = false;
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].quantity++;
            found = true;
            break;
        }
    }
    
    // Add new item if not found
    if (!found) {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    // Save and show message
    saveCart();
    alert(name + " added to cart!");
}

// Show cart items
function displayCart() {
    loadCart();
    
    let orderDiv = $("#order-items");
    let totalDiv = $("#total-display");
    
    // Check if we're on checkout page
    if (orderDiv.length === 0) {
        return;
    }
    
    // Show empty message if no items
    if (cart.length === 0) {
        orderDiv.html('<p>No items in cart. <a href="menu.html">Go to menu</a></p>');
        totalDiv.text('Total: $2.99');
        return;
    }
    
    // Build cart display
    let html = '';
    let total = 0;
    
    for (let i = 0; i < cart.length; i++) {
        let item = cart[i];
        let itemTotal = item.price * item.quantity;
        total = total + itemTotal;
        
        html = html + '<p>' + item.name + ' x' + item.quantity + ' - $' + itemTotal.toFixed(2) + 
               ' <button class="btn btn-danger btn-sm" onclick="removeItem(' + i + ')">Remove</button></p>';
    }
    
    orderDiv.html(html);
    totalDiv.text('Total: $' + (total + 2.99).toFixed(2));
}

// Remove item from cart
function removeItem(index) {
    loadCart();
    cart.splice(index, 1);
    saveCart();
    displayCart();
}

// Submit order
function submitOrder(event) {
    event.preventDefault();
    
    loadCart();
    
    // Check if cart is empty
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Get customer name
    let name = $("#customer-name").val();
    
    // Calculate total
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total = total + (cart[i].price * cart[i].quantity);
    }
    
    // Show success message
    alert('Thank you ' + name + '! Your order of $' + (total + 2.99).toFixed(2) + 
          ' has been placed. It will be delivered soon!');
    
    // Clear cart
    cart = [];
    saveCart();
    
    // Go back to home page
    window.location.href = 'index.html';
}

// When page loads
$(document).ready(function() {
    displayCart();
    
    // Handle form submit
    $('#checkout-form').on('submit', submitOrder);
});
