// Sample Product Data (Updated with 'images' array for carousel)
const products = [
    { id: 1, name: "Aurora Desk Lamp", category: "Lighting", price: 79.99, description: "Minimalist LED lamp with adjustable brightness and warm/cool temperature settings. Perfect for late-night study sessions or creative work. The flexible neck allows you to direct light exactly where you need it.", image: "https://placehold.co/400x300/4f46e5/ffffff?text=LAMP",
      images: [
        "https://placehold.co/600x450/4f46e5/ffffff?text=LAMP+VIEW+1",
        "https://placehold.co/600x450/3b82f6/ffffff?text=LAMP+VIEW+2",
        "https://placehold.co/600x450/10b981/ffffff?text=LAMP+DETAIL"
      ]
    },
    { id: 2, name: "Ergo Comfort Chair", category: "Furniture", price: 349.00, description: "High-back ergonomic chair with lumbar support and breathable mesh material. Designed for all-day comfort, reducing fatigue and improving posture.", image: "https://placehold.co/400x300/10b981/ffffff?text=CHAIR",
      images: [
        "https://placehold.co/600x450/10b981/ffffff?text=CHAIR+FRONT",
        "https://placehold.co/600x450/059669/ffffff?text=CHAIR+SIDE",
        "https://placehold.co/600x450/34d399/ffffff?text=ERGONOMIC+DETAIL"
      ]
    },
    { id: 3, name: "Bamboo Wireless Charger", category: "Accessories", price: 29.50, description: "Eco-friendly wireless charging pad made from sustainable bamboo. Features fast charging technology and a subtle LED indicator.", image: "https://placehold.co/400x300/f59e0b/ffffff?text=CHARGER",
      images: [
        "https://placehold.co/600x450/f59e0b/ffffff?text=CHARGER+TOP",
        "https://placehold.co/600x450/fbbf24/000000?text=BAMBOO+TEXTURE"
      ]
    },
    { id: 4, name: "Noise Cancelling Headphones", category: "Electronics", price: 199.99, description: "Premium over-ear headphones delivering superior sound quality and industry-leading noise cancellation. 30 hours of playback on a single charge.", image: "https://placehold.co/400x300/ef4444/ffffff?text=HEADPHONES",
      images: [
        "https://placehold.co/600x450/ef4444/ffffff?text=HEADPHONES+1",
        "https://placehold.co/600x450/f87171/ffffff?text=HEADPHONES+CASE"
      ]
    },
    { id: 5, name: "Smart Coffee Maker", category: "Appliances", price: 120.00, description: "Programmable coffee maker with WiFi connectivity. Brew your perfect cup from bed using the mobile app.", image: "https://placehold.co/400x300/8b5cf6/ffffff?text=COFFEE",
      images: [
        "https://placehold.co/600x450/8b5cf6/ffffff?text=MAKER+FRONT",
        "https://placehold.co/600x450/a78bfa/ffffff?text=WIFI+FEATURE"
      ]
    },
    { id: 6, name: "Geometric Plant Pot", category: "Decor", price: 18.00, description: "Modern ceramic pot with a unique geometric texture. Ideal for small succulents or cacti, adding a touch of green to your desk.", image: "https://placehold.co/400x300/06b6d4/ffffff?text=POT",
      images: [
        "https://placehold.co/600x450/06b6d4/ffffff?text=POT+TEXTURE",
        "https://placehold.co/600x450/22d3ee/ffffff?text=WITH+PLANT"
      ]
    },
    { id: 7, name: "Portable Bluetooth Speaker", category: "Electronics", price: 85.00, description: "Waterproof, rugged speaker with deep bass and clear highs. 12-hour battery life, perfect for outdoor adventures.", image: "https://placehold.co/400x300/fbbf24/ffffff?text=SPEAKER",
      images: [
        "https://placehold.co/600x450/fbbf24/ffffff?text=SPEAKER+VIEW",
        "https://placehold.co/600x450/fcd34d/ffffff?text=WATERPROOF+TEST"
      ]
    },
    { id: 8, name: "Minimalist Leather Wallet", category: "Accessories", price: 45.00, description: "Slim profile wallet crafted from genuine full-grain leather. Holds up to 8 cards and folded cash without the bulk.", image: "https://placehold.co/400x300/7c3aed/ffffff?text=WALLET",
      images: [
        "https://placehold.co/600x450/7c3aed/ffffff?text=WALLET+CLOSED",
        "https://placehold.co/600x450/9333ea/ffffff?text=WALLET+OPEN"
      ]
    },
];

let currentFilter = 'All';

// --- UTILITY FUNCTIONS ---

// Function to initialize Swiper instance
const initializeSwiper = () => {
     // Check if Swiper is defined by the loaded library (from index.html)
    if (typeof Swiper !== 'undefined') {
        new Swiper(".mySwiper", {
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            loop: true,
            spaceBetween: 10,
            effect: 'slide',
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            }
        });
    } else {
        console.error("Swiper library not loaded. Check script link in index.html.");
    }
};

// --- FILTERING AND RENDERING ---

// Get all unique categories from the product data
const getCategories = () => {
    const categories = new Set(products.map(p => p.category));
    return ['All', ...Array.from(categories)];
};

// Renders the filter buttons and attaches click handlers
const renderFilters = () => {
    const container = document.getElementById('filter-container');
    if (!container) return; // Safety check
    
    const categories = getCategories();
    container.innerHTML = categories.map(category => `
        <button onclick="setFilter('${category}')"
            class="filter-btn px-4 py-2 text-sm font-semibold rounded-full card-transition
                   ${category === currentFilter ? 'bg-primary text-white shadow-lg' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}">
            ${category}
        </button>
    `).join('');
};

// Sets the filter state and re-renders products
const setFilter = (category) => {
    currentFilter = category;
    renderFilters();
    renderProducts(category);
};

// Renders product cards based on the selected filter
const renderProducts = (filterCategory) => {
    const grid = document.getElementById('product-grid');
    if (!grid) return; // Safety check

    const filteredProducts = products.filter(p => filterCategory === 'All' || p.category === filterCategory);

    if (filteredProducts.length === 0) {
        grid.innerHTML = '<p class="col-span-full text-center text-gray-500 text-xl italic p-10">No products found in this category.</p>';
        return;
    }

    grid.innerHTML = filteredProducts.map(product => `
        <div onclick="showProductDetail(${product.id})" class="bg-white rounded-xl shadow-lg overflow-hidden card-transition cursor-pointer">
            <!-- Product Image -->
            <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover object-center" onerror="this.onerror=null;this.src='https://placehold.co/400x300/cccccc/333333?text=Image+Missing';">

            <!-- Product Info -->
            <div class="p-5">
                <span class="text-xs font-semibold uppercase tracking-wider ${product.category === 'Electronics' ? 'text-primary' : 'text-secondary'}">${product.category}</span>
                <h3 class="mt-1 text-xl font-bold text-gray-900 truncate">${product.name}</h3>
                <p class="mt-2 text-3xl font-extrabold text-primary">$${product.price.toFixed(2)}</p>
                <button class="mt-4 w-full py-2 bg-primary text-white rounded-lg font-semibold hover:bg-indigo-700 transition">View Details</button>
            </div>
        </div>
    `).join('');
};

// --- MODAL FUNCTIONS ---

// Displays the product detail modal
const showProductDetail = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modalOverlay = document.getElementById('product-modal-overlay');
    const modalContent = document.getElementById('modal-content');
    if (!modalOverlay || !modalContent) return; // Safety check

    // Generate Swiper slides HTML
    const swiperSlides = (product.images || []).map(imgSrc => `
        <div class="swiper-slide">
            <img src="${imgSrc}" alt="${product.name} image" class="w-full h-full object-cover rounded-lg">
        </div>
    `).join('');

    modalContent.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <!-- Image Column with Swiper Carousel -->
            <div class="md:p-4">
                <div class="swiper mySwiper rounded-xl shadow-xl">
                    <div class="swiper-wrapper">
                        ${swiperSlides || '<div class="swiper-slide"><img src="https://placehold.co/600x450/cccccc/333333?text=No+Extra+Images" class="w-full h-full object-cover rounded-lg"></div>'}
                    </div>
                    <!-- Add Pagination -->
                    <div class="swiper-pagination"></div>
                    <!-- Add Navigation -->
                    <div class="swiper-button-next"></div>
                    <div class="swiper-button-prev"></div>
                </div>
            </div>

            <!-- Details Column -->
            <div class="md:p-4 flex flex-col justify-between">
                <div>
                    <span class="text-sm font-semibold uppercase tracking-wider text-secondary">${product.category}</span>
                    <h2 class="text-4xl font-extrabold text-gray-900 mt-2">${product.name}</h2>
                    <p class="text-5xl font-extrabold text-primary my-4">$${product.price.toFixed(2)}</p>

                    <h3 class="text-lg font-bold text-gray-800 mt-6 mb-2">Description</h3>
                    <p class="text-gray-600 leading-relaxed">${product.description}</p>
                </div>

                <!-- Action Button -->
                <div class="mt-8">
                    <button class="w-full py-3 bg-secondary text-white text-xl font-bold rounded-lg hover:bg-emerald-600 transition shadow-lg shadow-secondary/50">
                        Add to Basket
                    </button>
                    <p class="text-xs text-gray-400 mt-2 text-center">Note: This is a frontend showcase and does not process orders.</p>
                </div>
            </div>
        </div>
    `;

    // Display modal with smooth transition
    modalOverlay.classList.remove('hidden');
    setTimeout(() => {
        modalOverlay.style.opacity = '1';
        document.getElementById('product-modal').style.transform = 'scale(1)';
        // Initialize Swiper after the modal is rendered and visible in the DOM
        initializeSwiper();
    }, 50); 
};

// Hides the product detail modal
const closeModal = () => {
    const modalOverlay = document.getElementById('product-modal-overlay');
    const productModal = document.getElementById('product-modal');
    if (!modalOverlay || !productModal) return; // Safety check

    modalOverlay.style.opacity = '0';
    productModal.style.transform = 'scale(0.95)';

    setTimeout(() => {
        modalOverlay.classList.add('hidden');
    }, 300);
};


// --- INITIALIZATION ---
window.onload = () => {
    renderFilters();
    renderProducts('All');
};
