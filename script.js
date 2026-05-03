// Wine catalog data
const wines = [
    // Spanish Wines
    {
        id: 1,
        name: "Rioja Reserva",
        country: "espana",
        region: "Rioja",
        type: "Tinto",
        price: 28.50,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Vino tinto con notas de vainilla y frutas rojas"
    },
    {
        id: 2,
        name: "Albariño",
        country: "espana",
        region: "Rías Baixas",
        type: "Blanco",
        price: 22.00,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1554115801-7b3fd2e46a5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Vino blanco fresco con notas cítricas"
    },
    {
        id: 3,
        name: "Ribera del Duero",
        country: "espana",
        region: "Castilla y León",
        type: "Tinto",
        price: 35.00,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Vino tinto robusto con complejidad excepcional"
    },
    
    // Argentine Wines
    {
        id: 4,
        name: "Malbec Mendoza",
        country: "argentina",
        region: "Mendoza",
        type: "Tinto",
        price: 25.00,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Malbec clásico con notas de ciruela y chocolate"
    },
    {
        id: 5,
        name: "Torrontés Salta",
        country: "argentina",
        region: "Salta",
        type: "Blanco",
        price: 18.00,
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Vino blanco aromático con flores tropicales"
    },
    {
        id: 6,
        name: "Cabernet Sauvignon",
        country: "argentina",
        region: "Mendoza",
        type: "Tinto",
        price: 30.00,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1414235070258-6b9b2d1e8b9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Cabernet estructurado con taninos suaves"
    },
    
    // Italian Wines
    {
        id: 7,
        name: "Chianti Classico",
        country: "italia",
        region: "Toscana",
        type: "Tinto",
        price: 32.00,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Clásico italiano con notas de cereza y hierbas"
    },
    {
        id: 8,
        name: "Pinot Grigio",
        country: "italia",
        region: "Veneto",
        type: "Blanco",
        price: 20.00,
        rating: 4.1,
        image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Vino blanco ligero y refrescante"
    },
    {
        id: 9,
        name: "Barolo",
        country: "italia",
        region: "Piamonte",
        type: "Tinto",
        price: 45.00,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Vino tinto noble con gran estructura"
    }
];

// Shopping cart
let cart = [];
let currentFilter = 'all';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderWines();
    setupEventListeners();
    updateCartUI();
});

// Render wine catalog
function renderWines() {
    const wineGrid = document.getElementById('wine-grid');
    const filteredWines = currentFilter === 'all' 
        ? wines 
        : wines.filter(wine => wine.country === currentFilter);
    
    wineGrid.innerHTML = filteredWines.map(wine => `
        <div class="wine-card bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
            <img src="${wine.image}" alt="${wine.name}" class="w-full h-48 object-cover">
            <div class="p-6">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-xl font-bold text-gray-900">${wine.name}</h3>
                    <span class="text-lg font-bold text-red-800">$${wine.price.toFixed(2)}</span>
                </div>
                <div class="mb-3">
                    <span class="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full mr-2">
                        ${wine.region}
                    </span>
                    <span class="inline-block bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full">
                        ${wine.type}
                    </span>
                </div>
                <div class="wine-rating mb-3">
                    ${generateStars(wine.rating)}
                    <span class="text-sm text-gray-600 ml-2">${wine.rating}</span>
                </div>
                <p class="text-gray-600 text-sm mb-4">${wine.description}</p>
                <button onclick="addToCart(${wine.id})" class="w-full bg-red-800 text-white py-2 rounded-lg hover:bg-red-700 transition btn-primary">
                    <i class="fas fa-shopping-cart mr-2"></i>Agregar al Carrito
                </button>
            </div>
        </div>
    `).join('');
}

// Generate star rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;
    
    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuButton.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });
    
    // Country filters
    const countryFilters = document.querySelectorAll('.country-filter');
    countryFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            // Remove active class from all filters
            countryFilters.forEach(f => f.classList.remove('active'));
            // Add active class to clicked filter
            this.classList.add('active');
            // Update filter and re-render wines
            currentFilter = this.dataset.country;
            renderWines();
        });
    });
    
    // Shopping cart toggle
    const cartButtons = document.querySelectorAll('button:has(.fa-shopping-cart)');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.getElementById('close-cart');
    
    cartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (!this.onclick) { // Only for the main cart button in nav
                e.preventDefault();
                cartModal.classList.toggle('hidden');
            }
        });
    });
    
    closeCart.addEventListener('click', function() {
        cartModal.classList.add('hidden');
    });
    
    // Close cart when clicking outside
    cartModal.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            cartModal.classList.add('hidden');
        }
    });
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
                // Close mobile menu if open
                mobileMenu.classList.add('hidden');
            }
        });
    });
    
    // Form submission
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast('Mensaje enviado correctamente. Te contactaremos pronto.');
            this.reset();
        });
    }
    
    // Experience booking buttons
    const experienceButtons = document.querySelectorAll('button');
    experienceButtons.forEach(button => {
        if (button.textContent.includes('Reservar')) {
            button.addEventListener('click', function() {
                const experienceName = this.closest('div').querySelector('h3').textContent;
                showToast(`Reserva confirmada para ${experienceName}. Te enviaremos los detalles por email.`);
            });
        }
    });
    
    // Loyalty program join button
    const loyaltyButton = document.querySelector('button:has(.fa-user-plus)');
    if (loyaltyButton) {
        loyaltyButton.addEventListener('click', function() {
            showToast('¡Bienvenido al Club Vinoteca! Revisa tu email para confirmar tu membresía.');
        });
    }
}

// Add item to cart
function addToCart(wineId) {
    const wine = wines.find(w => w.id === wineId);
    if (wine) {
        const existingItem = cart.find(item => item.id === wineId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...wine, quantity: 1 });
        }
        updateCartUI();
        showToast(`${wine.name} agregado al carrito`);
        
        // Animate cart badge
        const cartBadge = document.querySelector('button:has(.fa-shopping-cart)');
        if (cartBadge) {
            cartBadge.classList.add('cart-badge');
            setTimeout(() => cartBadge.classList.remove('cart-badge'), 300);
        }
    }
}

// Update cart UI
function updateCartUI() {
    const cartButtons = document.querySelectorAll('button:has(.fa-shopping-cart)');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    // Update cart badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartButtons.forEach(button => {
        const badgeText = button.innerHTML.includes('Carrito') 
            ? button.innerHTML.replace(/\(.*?\)/, `(${totalItems})`)
            : button.innerHTML;
        if (button.innerHTML.includes('Carrito')) {
            button.innerHTML = badgeText;
        }
    });
    
    // Update cart modal
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="text-gray-500 text-center">Tu carrito está vacío</p>';
            cartTotal.textContent = '$0';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                    <div class="flex items-center">
                        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg mr-3">
                        <div>
                            <h4 class="font-semibold">${item.name}</h4>
                            <p class="text-sm text-gray-600">$${item.price.toFixed(2)} x ${item.quantity}</p>
                        </div>
                    </div>
                    <div class="flex items-center">
                        <button onclick="updateQuantity(${item.id}, -1)" class="text-gray-500 hover:text-red-600 mr-2">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="font-semibold mx-2">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)" class="text-gray-500 hover:text-green-600 mr-2">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button onclick="removeFromCart(${item.id})" class="text-gray-500 hover:text-red-600">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');
            
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            cartTotal.textContent = `$${total.toFixed(2)}`;
        }
    }
}

// Update item quantity
function updateQuantity(wineId, change) {
    const item = cart.find(item => item.id === wineId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(wineId);
        } else {
            updateCartUI();
        }
    }
}

// Remove item from cart
function removeFromCart(wineId) {
    cart = cart.filter(item => item.id !== wineId);
    updateCartUI();
    showToast('Producto eliminado del carrito');
}

// Show toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
}

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('#inicio img');
    if (heroSection) {
        heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Event countdown timers
function startEventCountdowns() {
    const events = [
        { date: '2024-05-15T20:00:00', element: '.event-countdown-1' },
        { date: '2024-05-16T21:00:00', element: '.event-countdown-2' },
        { date: '2024-05-30T19:00:00', element: '.event-countdown-3' }
    ];
    
    events.forEach(event => {
        const element = document.querySelector(event.element);
        if (element) {
            updateCountdown(event.date, element);
            setInterval(() => updateCountdown(event.date, element), 1000);
        }
    });
}

function updateCountdown(eventDate, element) {
    const now = new Date().getTime();
    const eventTime = new Date(eventDate).getTime();
    const distance = eventTime - now;
    
    if (distance < 0) {
        element.innerHTML = 'Evento comenzado';
        return;
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    element.innerHTML = `
        <div class="countdown">
            <div class="countdown-item">
                <span class="countdown-number">${days}</span>
                <span class="countdown-label">Días</span>
            </div>
            <div class="countdown-item">
                <span class="countdown-number">${hours}</span>
                <span class="countdown-label">Horas</span>
            </div>
            <div class="countdown-item">
                <span class="countdown-number">${minutes}</span>
                <span class="countdown-label">Min</span>
            </div>
            <div class="countdown-item">
                <span class="countdown-number">${seconds}</span>
                <span class="countdown-label">Seg</span>
            </div>
        </div>
    `;
}

// Initialize countdowns when page loads
startEventCountdowns();

// Loyalty tier calculation
function calculateLoyaltyTier(purchases) {
    if (purchases >= 26) return 'connoisseur';
    if (purchases >= 11) return 'sommelier';
    if (purchases >= 5) return 'vino';
    return 'basic';
}

function getLoyaltyDiscount(tier) {
    const discounts = {
        'basic': 0,
        'vino': 0.10,
        'sommelier': 0.15,
        'connoisseur': 0.20
    };
    return discounts[tier] || 0;
}

// Apply loyalty discount to cart total
function applyLoyaltyDiscount() {
    const purchases = parseInt(localStorage.getItem('totalPurchases') || '0');
    const tier = calculateLoyaltyTier(purchases);
    const discount = getLoyaltyDiscount(tier);
    
    if (discount > 0) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const discountedTotal = total * (1 - discount);
        showToast(`Descuento del ${discount * 100}% aplicado: -$${(total * discount).toFixed(2)}`);
        return discountedTotal;
    }
    return null;
}

// Initialize user data from localStorage
function initializeUserData() {
    if (!localStorage.getItem('totalPurchases')) {
        localStorage.setItem('totalPurchases', '0');
    }
    if (!localStorage.getItem('userTier')) {
        localStorage.setItem('userTier', 'basic');
    }
}

// Call initialization functions
initializeUserData();
