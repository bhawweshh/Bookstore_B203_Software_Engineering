const SHOP_API = '/api/books';

const shopGrid = document.getElementById('shop-grid');
const searchInput = document.getElementById('shop-search');
const categoryFilter = document.getElementById('category-filter');
const sortFilter = document.getElementById('sort-filter');

let filters = {
    search: '',
    category: '',
    sort: 'newest'
};

// Update Filters and Fetch
const updateFilters = (newFilters) => {
    filters = { ...filters, ...newFilters };
    fetchShopBooks();
};

// Fetch and Display Shop Books
const fetchShopBooks = async () => {
    try {
        const queryParams = new URLSearchParams(filters).toString();
        const response = await fetch(`${SHOP_API}?${queryParams}`);
        const books = await response.json();
        
        if (shopGrid) {
            if (books.length === 0) {
                shopGrid.innerHTML = `
                    <div style="grid-column: 1/-1; text-align: center; padding: 5rem 0;">
                        <i class="fas fa-search-minus" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 1.5rem;"></i>
                        <h2>No results found</h2>
                        <p style="color: var(--text-muted);">Try adjusting your filters or search terms.</p>
                    </div>
                `;
            } else {
                shopGrid.innerHTML = books.map(book => createBookCard(book)).join('');
            }
        }
    } catch (err) {
        console.error('Error fetching shop books:', err);
    }
};

// Search Logic (Debounced)
let searchTimeout;
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            updateFilters({ search: e.target.value });
        }, 500);
    });
}

// Category Filter
if (categoryFilter) {
    categoryFilter.addEventListener('change', (e) => {
        updateFilters({ category: e.target.value });
    });
}

// Sort Filter
if (sortFilter) {
    sortFilter.addEventListener('change', (e) => {
        updateFilters({ sort: e.target.value });
    });
}

// Initialize with URL parameters
document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const categoryFromURL = params.get('category');
    
    if (categoryFromURL) {
        filters.category = categoryFromURL;
        if (categoryFilter) categoryFilter.value = categoryFromURL;
    }
    
    fetchShopBooks();
});
