const MOCK_PRODUCTS_DATA = [
    {
        id: 1,
        name: "Dell XPS 13",
        price: 207989.00,
        category: "Electronics",
        imageUrl: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/9345/spi/platinum/touch-oled/notebook-xps-13-9345-oled-silver-campaign-hero-504x350-ng.psd?fmt=jpg&wid=570&hei=400&qlt=85,1&resMode=sharp2&op_usm=1.75,0.3,2,0"
    },
    {
        id: 2,
        name: "Amazon Echo Dot (5th Gen)",
        price: 5499.00,
        category: "Electronics",
        imageUrl: "https://m.media-amazon.com/images/I/71jNr0MoZEL._AC_UF894,1000_QL80_.jpg"
    },
    {
        id: 3,
        name: "Levi's 501 Original Jeans",
        price: 3499.00,
        category: "Apparel",
        imageUrl: "https://media.very.co.uk/i/very/4DEPV_SQ1_0000006471_MARLON_MDf?$pdp_300x400_x2$&fmt=jpg"
    },
    {
        id: 4,
        name: "Running Shoes - Nike Air Max",
        price: 9995.00,
        category: "Footwear",
        imageUrl: "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/0bd7e3c7-2680-444b-8ba3-3a6cff7b39ae/custom-nike-air-max-90-shoes-by-you.png"
    },
    {
        id: 5,
        name: "Cotton T-Shirt - Blue",
        price: 1599.00,
        category: "Apparel",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1V1i9IepE6PFwPPgQu_LqCPrVx4xVhnSmbw&s"
    },
    {
        id: 6,
        name: "Apple Watch Series 9",
        price: 89990.00,
        category: "Electronics",
        imageUrl: "https://rukminim2.flixcart.com/image/480/640/xif0q/smartwatch/h/c/3/-original-imagte4syszvbmt2.jpeg?q=90"
    },
    {
        id: 7,
        name: "Formal Leather Shoes",
        price: 5499.00,
        category: "Footwear",
        imageUrl: "https://images-static.nykaa.com/media/catalog/product/f/d/fde2e2c8243189_1.jpg?tr=w-500"
    }
];

let allProducts = []; 

function fetchAndSetupProducts() {
    allProducts = MOCK_PRODUCTS_DATA; 
    renderProducts(allProducts);
    setupSearchBar();
    setupCategoryTabs(allProducts); 
}

function renderProducts(products) {
    const productsContainer = document.getElementById('products-list');
    productsContainer.innerHTML = '';

    if (products.length === 0) {
        productsContainer.innerHTML = '<p style="text-align: center;">No products found matching your criteria.</p>';
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card'); 
        
        card.innerHTML = `
            <img src="${product.imageUrl || 'placeholder.jpg'}" alt="${product.name}" class="product-image">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-category">Category: ${product.category}</p>
            <p class="product-price">₹${product.price.toFixed(2)}</p>
            <button class="buy-button">Buy</button>
        `;
        productsContainer.appendChild(card);
    });
}

function setupSearchBar() {
    const searchInput = document.getElementById('search-input');
    
    searchInput.addEventListener('input', (event) => {
        const searchTerm = event.target.value.toLowerCase().trim();
        filterProducts(searchTerm, null); 
    });
}

function setupCategoryTabs(products) {
    const categoriesContainer = document.getElementById('category-tabs');
    categoriesContainer.innerHTML = ''; 

    const uniqueCategories = new Set(products.map(p => p.category));
    const categories = ['All', ...Array.from(uniqueCategories)];

    categories.forEach(category => {
        const tab = document.createElement('button');
        tab.classList.add('category-tab'); 
        tab.textContent = category;
        tab.dataset.category = category; 

        if (category === 'All') {
            tab.classList.add('active'); 
        }

        tab.addEventListener('click', () => {
            document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active'); 

            const currentSearchTerm = document.getElementById('search-input').value.toLowerCase().trim();
            
            filterProducts(currentSearchTerm, category === 'All' ? null : category);
        });

        categoriesContainer.appendChild(tab);
    });
}

function filterProducts(searchTerm, selectedCategory) {
    let filteredList = allProducts;

    if (searchTerm) {
        filteredList = filteredList.filter(product =>
            product.name.toLowerCase().includes(searchTerm) || 
            product.category.toLowerCase().includes(searchTerm)
        );
    }

    if (selectedCategory) {
        filteredList = filteredList.filter(product => 
            product.category === selectedCategory
        );
        document.querySelectorAll('.category-tab').forEach(t => {
            t.classList.remove('active');
            if (t.dataset.category === selectedCategory) {
                t.classList.add('active');
            }
        });
    } else {
        if (!searchTerm) {
            document.querySelectorAll('.category-tab').forEach(t => {
                t.classList.remove('active');
                if (t.dataset.category === 'All') {
                    t.classList.add('active');
                }
            });
        }
    }

    renderProducts(filteredList);
}

fetchAndSetupProducts();