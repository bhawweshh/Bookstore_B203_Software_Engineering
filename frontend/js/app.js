// API Base URL
const API_URL = '/api';

// DOM Elements
const navbar = document.getElementById('navbar');
const featuredGrid = document.getElementById('featured-grid');
const staffPicksGrid = document.getElementById('staff-picks-grid');
const cartCount = document.getElementById('cart-count');
const userIconLink = document.getElementById('user-icon-link');

// Scroll behavior (navbar glass effect)
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Initialize Cart Count
const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((acc, item) => acc + item.quantity, 0);
    if(cartCount) cartCount.innerText = count;
};

// Check Login Status
const checkLoginStatus = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && userIconLink) {
        userIconLink.href = 'profile.html';
        const userIcon = document.getElementById('user-icon');
        if(userIcon) userIcon.className = 'fas fa-user-circle';
    }
};

// Fetch and Display Featured Books
const fetchFeaturedBooks = async () => {
    try {
        const response = await fetch(`${API_URL}/books?featured=true`);
        const books = await response.json();
        
        if(featuredGrid) {
            featuredGrid.innerHTML = books.map(book => createBookCard(book)).join('');
        }
    } catch (err) {
        console.error('Error fetching featured books:', err);
    }
};

// Fetch and Display Staff Picks
const fetchStaffPicks = async () => {
    try {
        const response = await fetch(`${API_URL}/books?staff_pick=true`);
        const books = await response.json();
        
        if(staffPicksGrid) {
            staffPicksGrid.innerHTML = books.map(book => createStaffPickCard(book)).join('');
        }
    } catch (err) {
        console.error('Error fetching staff picks:', err);
    }
};

// Create Book Card HTML
const createBookCard = (book) => {
    return `
        <div class="book-card" onclick="window.location.href='book-details.html?id=${book._id}'">
            <img src="${book.imageUrl}" alt="${book.title}" class="book-image">
            <div class="book-info">
                <p style="color: var(--text-muted); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 0.5rem;">${book.category}</p>
                <h3 style="margin-bottom: 0.8rem; font-weight: 600;">${book.title}</h3>
                <p style="color: var(--text-light); font-size: 0.9rem; margin-bottom: 1rem;">${book.author}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-color); padding-top: 1rem;">
                    <span class="book-price">$${book.price.toFixed(2)}</span>
                    <button class="btn btn-primary" onclick="event.stopPropagation(); addToCart('${book._id}', '${book.title}', ${book.price}, '${book.imageUrl}')" style="padding: 0.5rem 1rem; border-radius: 4px; font-size: 0.8rem;">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
};

// Create Staff Pick Card HTML (Horizontal Layout)
const createStaffPickCard = (book) => {
    return `
        <div class="staff-pick-card" onclick="window.location.href='book-details.html?id=${book._id}'" 
             style="display: flex; background: var(--bg-white); border: 1px solid var(--border-color); cursor: pointer; transition: 0.3s; height: 320px;">
            <div style="flex: 1; overflow: hidden;">
                <img src="${book.imageUrl}" alt="${book.title}" style="width: 100%; height: 100%; object-fit: cover; transition: 0.5s;">
            </div>
            <div style="flex: 1.2; padding: 2.5rem; display: flex; flex-direction: column; justify-content: space-between;">
                <div>
                    <p style="color: var(--accent); font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 1rem;">Recommended</p>
                    <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem; line-height: 1.2;">${book.title}</h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.5rem;">${book.author}</p>
                    <p style="color: var(--text-light); font-size: 0.85rem; line-height: 1.6; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">
                        ${book.description}
                    </p>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-color); padding-top: 1.5rem;">
                    <span class="book-price">$${book.price.toFixed(2)}</span>
                    <button class="btn btn-outline" onclick="event.stopPropagation(); addToCart('${book._id}', '${book.title}', ${book.price}, '${book.imageUrl}')" 
                            style="padding: 0.5rem 1rem; border-radius: 4px; font-size: 0.8rem; border-color: var(--primary);">
                        Reserve Copy
                    </button>
                </div>
            </div>
        </div>
    `;
};

// Add to Cart
const addToCart = (id, title, price, imageUrl) => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const itemIndex = cart.findIndex(item => item.id === id);
    
    if (itemIndex > -1) {
        cart[itemIndex].quantity += 1;
    } else {
        cart.push({ id, title, price, imageUrl, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Add visual feedback
    alert(`${title} added to cart!`);
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    checkLoginStatus();
    
    // Check if we are on index.html
    if(window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        fetchFeaturedBooks();
        fetchStaffPicks();
    }
});
