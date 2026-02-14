// Load and display cart items
function displayCartItems() {
    const cartContainer = document.getElementById('cart-container');
    if (!cartContainer) return;
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-state">
                <i>🛒</i>
                <h3>Your cart is empty</h3>
                <p>Looks like you haven't added anything yet.</p>
                <a href="products.html" class="btn-primary" style="display: inline-block; padding: 1rem 2rem;">Browse Products</a>
            </div>
        `;
        return;
    }

    fetch('data/products.json')
        .then(response => response.json())
        .then(data => {
            let cartHTML = '<div class="cart-items">';
            let subtotal = 0;

            cart.forEach(item => {
                const product = data.products.find(p => p.id === item.id);
                if (product) {
                    const itemTotal = product.price * item.quantity;
                    subtotal += itemTotal;
                    
                    cartHTML += `
                        <div class="cart-item" data-id="${product.id}">
                            <img src="${product.images[0]}" alt="${product.name}">
                            <div class="cart-item-info">
                                <h4>${product.name}</h4>
                                <p class="cart-item-price">$${product.price}</p>
                            </div>
                            <div class="cart-item-quantity">
                                <button class="cart-qty-btn" onclick="updateQuantity('${product.id}', -1)">-</button>
                                <span>${item.quantity}</span>
                                <button class="cart-qty-btn" onclick="updateQuantity('${product.id}', 1)">+</button>
                            </div>
                            <div class="cart-item-total">$${itemTotal.toFixed(2)}</div>
                            <button class="remove-btn" onclick="removeFromCart('${product.id}')">🗑️</button>
                        </div>
                    `;
                }
            });

            cartHTML += '</div>';
            
            const tax = subtotal * 0.1;
            const total = subtotal + tax;
            
            cartHTML += `
                <div class="cart-summary">
                    <div class="summary-row">
                        <span>Subtotal:</span>
                        <span>$${subtotal.toFixed(2)}</span>
                    </div>
                    <div class="summary-row">
                        <span>Tax (10%):</span>
                        <span>$${tax.toFixed(2)}</span>
                    </div>
                    <div class="summary-row total">
                        <span>Total:</span>
                        <span>$${total.toFixed(2)}</span>
                    </div>
                    <a href="checkout.html" class="checkout-btn">Proceed to Checkout</a>
                </div>
            `;
            
            cartContainer.innerHTML = cartHTML;
        });
}

function updateQuantity(productId, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex !== -1) {
        cart[itemIndex].quantity += change;
        
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCartItems();
        updateCartCount();
        showNotification('Cart updated!');
    }
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCartItems();
    updateCartCount();
    showNotification('Item removed from cart');
}

// Initialize
document.addEventListener('DOMContentLoaded', displayCartItems);