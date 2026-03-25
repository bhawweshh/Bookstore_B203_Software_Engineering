const cartContainer = document.getElementById('cart-container');
const subtotalEl = document.getElementById('subtotal');
const taxEl = document.getElementById('tax');
const totalEl = document.getElementById('total');
const checkoutBtn = document.getElementById('checkout-btn');

// Fetch cart from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Render Cart
const renderCart = () => {
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div style="text-align: center; padding: 5rem 0; animation: fadeIn 0.8s ease-out;">
                <i class="fas fa-shopping-basket" style="font-size: 4rem; color: var(--text-muted); margin-bottom: 2rem;"></i>
                <h2>Your library is empty</h2>
                <p style="color: var(--text-muted); margin-bottom: 2rem;">Discover your next reading adventure in our shop.</p>
                <a href="shop.html" class="btn btn-primary">Discover Books</a>
            </div>
        `;
        if(checkoutBtn) checkoutBtn.style.display = 'none';
        updateSummary(0);
        return;
    }

    cartContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item" style="display: flex; gap: 2rem; padding: 2rem; background: var(--bg-white); border: 1px solid var(--border-color); margin-bottom: 2rem; align-items: center;">
            <img src="${item.imageUrl}" alt="${item.title}" class="cart-img" style="width: 100px; border-radius: 4px;">
            <div style="flex-grow: 1;">
                <h3 style="font-size: 1.25rem;">${item.title}</h3>
                <p style="color: var(--text-muted); font-size: 0.9rem;">Hardcover Edition</p>
                <div style="display: flex; gap: 1.5rem; align-items: center; margin-top: 1.5rem;">
                    <div style="display: flex; align-items: center; border: 1px solid var(--border-color); padding: 0.2rem;">
                        <button class="qty-btn" onclick="updateQty('${item.id}', -1)" style="background: transparent; border: none; padding: 0.5rem; cursor: pointer;">-</button>
                        <span style="font-weight: 700; width: 30px; text-align: center;">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQty('${item.id}', 1)" style="background: transparent; border: none; padding: 0.5rem; cursor: pointer;">+</button>
                    </div>
                    <button class="btn" onclick="removeItem('${item.id}')" style="background: transparent; color: var(--text-light); text-transform: uppercase; font-size: 0.7rem; font-weight: 700; border: none; letter-spacing: 1px;">Remove Item</button>
                </div>
            </div>
            <div style="text-align: right;">
                <p style="font-size: 1.3rem; font-weight: 800; color: var(--primary);">$${(item.price * item.quantity).toFixed(2)}</p>
            </div>
        </div>
    `).join('');
    
    if(checkoutBtn) checkoutBtn.style.display = 'block';
    calculateTotal();
};

// Update Quantity
window.updateQty = (id, change) => {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeItem(id);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
            updateCartCount();
        }
    }
};

// Remove Item
window.removeItem = (id) => {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
};

// Calculate Total
const calculateTotal = () => {
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + tax;
    
    updateSummary(subtotal, tax, total);
};

// Update Summary UI
const updateSummary = (subtotal = 0, tax = 0, total = 0) => {
    if(subtotalEl) subtotalEl.innerText = `$${subtotal.toFixed(2)}`;
    if(taxEl) taxEl.innerText = `$${tax.toFixed(2)}`;
    if(totalEl) totalEl.innerText = `$${total.toFixed(2)}`;
    
    // Save to localStorage for checkout
    localStorage.setItem('orderSummary', JSON.stringify({ subtotal, tax, total }));
};

// Initialize
document.addEventListener('DOMContentLoaded', renderCart);
