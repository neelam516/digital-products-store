// Load products from JSON
async function loadProducts() {
    try {
        const response = await fetch('data/products.json');
        const data = await response.json();
        displayProducts(data.products);
        setupFilters(data.products);
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

// Display products in grid
function displayProducts(products) {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    
    grid.innerHTML = products.map(product => `
        <div class="product-card" data-category="${product.category}">
            <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
            <h3>${product.name}</h3>
            <p class="price">$${product.price}</p>
            <p class="description">${product.description.substring(0, 60)}...</p>
            <div class="product-meta">
                <span class="format">${product.format}</span>
            </div>
            <div class="actions">
                <a href="product-detail.html?id=${product.id}" class="btn">View Details</a>
                <button onclick="addToCart('${product.id}')" class="btn-primary">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Filter products by category
function setupFilters(products) {
    const filters = document.querySelectorAll('.filter-btn');
    if (!filters.length) return;
    
    filters.forEach(filter => {
        filter.addEventListener('click', () => {
            filters.forEach(f => f.classList.remove('active'));
            filter.classList.add('active');
            
            const category = filter.dataset.filter;
            const filtered = category === 'all' 
                ? products 
                : products.filter(p => p.category === category);
            displayProducts(filtered);
        });
    });
}

// Initialize when page loads
if (document.getElementById('products-grid')) {
    loadProducts();
}