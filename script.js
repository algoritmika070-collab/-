// Game Store JavaScript

// Sample products data
const products = [
    {
        id: 1,
        title: "80 Robux - Roblox",
        description: "Игровая валюта Roblox для покупки игровых предметов.",
        price: 270,
        category: "currency",
        icon: "fas fa-coins",
        game: "Roblox",
        stock: 200
    },
    {
        id: 2,
        title: "400 Robux - Roblox",
        description: "Больше игровой валюты для ваших покупок в Roblox.",
        price: 500,
        category: "currency",
        icon: "fas fa-coins",
        game: "Roblox",
        stock: 150
    },
    {
        id: 3,
        title: "500 Robux - Roblox",
        description: "Игровая валюта Roblox для покупки игровых предметов.",
        price: 550,
        category: "currency",
        icon: "fas fa-coins",
        game: "Roblox",
        stock: 120
    },
    {
        id: 4,
        title: "800 Robux - Roblox",
        description: "Больше игровой валюты для ваших покупок в Roblox.",
        price: 900,
        category: "currency",
        icon: "fas fa-coins",
        game: "Roblox",
        stock: 100
    },
    {
        id: 5,
        title: "1000 Robux - Roblox",
        description: "Больше игровой валюты для ваших покупок в Roblox.",
        price: 1000,
        category: "currency",
        icon: "fas fa-coins",
        game: "Roblox",
        stock: 80
    }
];

// Cart functionality
let cart = [];
let cartTotal = 0;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCartDisplay();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }

    // Smooth scrolling for navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Render products
function renderProducts(filterCategory = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    let filteredProducts = products;
    if (filterCategory !== 'all') {
        filteredProducts = products.filter(product => product.category === filterCategory);
    }

    productsGrid.innerHTML = '';

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; color: rgba(255, 255, 255, 0.7); padding: 50px;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 20px; opacity: 0.5;"></i>
                <p>Товары не найдены</p>
            </div>
        `;
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-category', product.category);
    
    card.innerHTML = `
        <div class="product-image">
            <i class="${product.icon}"></i>
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.title}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">${product.price} ₽</div>
            <div class="product-actions">
                <button class="btn-primary" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> В корзину
                </button>
                <button class="btn-secondary" onclick="viewProduct(${product.id})">
                    <i class="fas fa-eye"></i>
                </button>
            </div>
        </div>
    `;

    return card;
}

// Filter products by category
function filterProducts(category) {
    // Update active tab
    const tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.textContent.toLowerCase().includes(category) || 
            (category === 'all' && tab.textContent === 'Все')) {
            tab.classList.add('active');
        }
    });

    renderProducts(category);
    
    // Scroll to products section
    const productsSection = document.querySelector('.products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Search functionality
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const productsGrid = document.getElementById('productsGrid');
    
    if (!productsGrid) return;

    const productCards = productsGrid.querySelectorAll('.product-card');
    let firstVisibleCard = null;
    let visibleCount = 0;
    
    productCards.forEach(card => {
        const title = card.querySelector('.product-title').textContent.toLowerCase();
        const description = card.querySelector('.product-description').textContent.toLowerCase();
        
        if (searchTerm === '' || title.includes(searchTerm) || description.includes(searchTerm)) {
            card.style.display = 'block';
            visibleCount++;
            
            // Находим первый видимый товар для прокрутки
            if (!firstVisibleCard && searchTerm.length > 0) {
                firstVisibleCard = card;
            }
        } else {
            card.style.display = 'none';
        }
    });
    
    // Показываем сообщение если товары не найдены
    if (searchTerm.length > 0 && visibleCount === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; color: rgba(255, 255, 255, 0.7); padding: 50px;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 20px; opacity: 0.5;"></i>
                <p>Товары не найдены</p>
                <p style="font-size: 0.9rem; margin-top: 10px; opacity: 0.6;">Попробуйте изменить поисковый запрос</p>
            </div>
        `;
    } else if (searchTerm === '') {
        // Восстанавливаем все товары при очистке поиска
        renderProducts();
    }
    
    // Автоматическая прокрутка к первому найденному товару
    if (firstVisibleCard && searchTerm.length > 0) {
        setTimeout(() => {
            firstVisibleCard.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center',
                inline: 'nearest'
            });
            
            // Добавляем подсветку найденному товару
            firstVisibleCard.style.border = '2px solid #00d4ff';
            firstVisibleCard.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.5)';
            firstVisibleCard.style.transform = 'scale(1.02)';
            
            // Убираем подсветку через 2 секунды
            setTimeout(() => {
                firstVisibleCard.style.border = '1px solid rgba(0, 212, 255, 0.2)';
                firstVisibleCard.style.boxShadow = '';
                firstVisibleCard.style.transform = 'scale(1)';
            }, 2000);
        }, 100);
    }
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartDisplay();
    showNotification(`Товар "${product.title}" добавлен в корзину!`);
}

// Remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
}

// Update cart display
function updateCartDisplay() {
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');
    
    // Update cart count
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }

    // Update cart items
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Корзина пуста</p>
                </div>
            `;
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <i class="${item.icon}"></i>
                    </div>
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.title}</div>
                        <div class="cart-item-price">${item.price} ₽ × ${item.quantity}</div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `).join('');
        }
    }

    // Update cart total
    if (cartTotalElement) {
        cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalElement.textContent = `${cartTotal} ₽`;
    }
}

// Toggle cart sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) {
        cartSidebar.classList.toggle('open');
    }
}

// View product details
function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    if (modal && modalBody) {
        modalBody.innerHTML = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start;">
                <div>
                    <div class="product-image" style="height: 300px; margin-bottom: 20px;">
                        <i class="${product.icon}" style="font-size: 6rem;"></i>
                    </div>
                </div>
                <div>
                    <h2 style="color: #fff; margin-bottom: 20px; font-size: 2rem;">${product.title}</h2>
                    <div style="color: #00d4ff; font-size: 2rem; font-weight: bold; margin-bottom: 20px;">${product.price} ₽</div>
                    <p style="color: rgba(255, 255, 255, 0.8); line-height: 1.6; margin-bottom: 20px;">${product.description}</p>
                    
                    <div style="margin-bottom: 20px;">
                        <strong style="color: #fff;">Игра:</strong>
                        <span style="color: #00d4ff; margin-left: 10px;">${product.game}</span>
                    </div>
                    
                    <div style="margin-bottom: 20px;">
                        <strong style="color: #fff;">В наличии:</strong>
                        <span style="color: #00d4ff; margin-left: 10px;">${product.stock} шт.</span>
                    </div>
                    
                    <div style="display: flex; gap: 15px; margin-bottom: 30px;">
                        <button class="btn-primary" style="flex: 1; padding: 15px;" onclick="addToCart(${product.id}); closeModal();">
                            <i class="fas fa-shopping-cart"></i> Добавить в корзину
                        </button>
                    </div>
                    
                    <!-- Promocode Section -->
                    <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; border-radius: 10px; border-left: 4px solid #00d4ff; margin-bottom: 20px;">
                        <h4 style="color: #00d4ff; margin-bottom: 15px;">
                            <i class="fas fa-ticket-alt"></i> Промокод
                        </h4>
                        <div style="display: flex; gap: 10px; margin-bottom: 10px;">
                            <input type="text" id="promocodeInput" placeholder="Введите промокод..." style="flex: 1; background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.2); color: #fff; padding: 12px 15px; border-radius: 8px; font-size: 1rem;">
                            <button class="btn-secondary" onclick="applyPromocode()" style="padding: 12px 20px; white-space: nowrap;">
                                <i class="fas fa-check"></i> Применить
                            </button>
                        </div>
                        <div style="color: rgba(255, 255, 255, 0.6); font-size: 0.9rem; margin-bottom: 15px;">
                            <i class="fab fa-discord"></i> Промокоды можно получить в Discord сервере
                        </div>
                        <button class="btn-primary" onclick="openDiscordServer()" style="width: 100%; padding: 12px; display: flex; align-items: center; justify-content: center; gap: 8px;">
                            <i class="fab fa-discord"></i> Перейти в Discord сервер
                        </button>
                    </div>
                    
                    <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; border-radius: 10px; border-left: 4px solid #00d4ff;">
                        <h4 style="color: #00d4ff; margin-bottom: 10px;">Информация о доставке:</h4>
                        <ul style="color: rgba(255, 255, 255, 0.8); line-height: 1.6;">
                            <li>Мгновенная доставка в течение 5-7 дней</li>
                            <li>Данные для входа отправляйте в Telegram, для контактов и других способов оплаты обращайтесь в поддержку "Чат, возле иконки профиля"</li>
                            <li>Гарантия возврата средств</li>
                            <li>Поддержка 24/7</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Add wheel event listener for scrolling
        modal.addEventListener('wheel', handleModalScroll, { passive: false });
    }
}

// Close modal
function closeModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Remove wheel event listener
        modal.removeEventListener('wheel', handleModalScroll);
    }
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        showNotification('Корзина пуста!', 'error');
        return;
    }

    // Simulate checkout process
    showNotification('Обработка заказа...', 'info');
    
    setTimeout(() => {
        showNotification('Заказ успешно оформлен! С вами свяжется наш менеджер.', 'success');
        cart = [];
        updateCartDisplay();
        toggleCart();
    }, 2000);
}

// Show notification
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(45deg, #00d4ff, #0099cc)' : 
                     type === 'error' ? 'linear-gradient(45deg, #ff4757, #ff3838)' :
                     'linear-gradient(45deg, #ffa726, #ff9800)'};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 4000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-weight: 500;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 
                              type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Scroll to games section
function scrollToGames() {
    const gamesSection = document.getElementById('games');
    if (gamesSection) {
        gamesSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Close cart when clicking outside
document.addEventListener('click', function(e) {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartBtn = document.querySelector('.cart-btn');
    
    if (cartSidebar && cartSidebar.classList.contains('open')) {
        if (!cartSidebar.contains(e.target) && !cartBtn.contains(e.target)) {
            toggleCart();
        }
    }
});

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const modal = document.getElementById('productModal');
    const chatModal = document.getElementById('chatModal');
    const modalContent = document.querySelector('.modal-content');
    const chatModalContent = document.querySelector('.chat-modal');
    
    if (modal && modal.style.display === 'block') {
        if (e.target === modal && !modalContent.contains(e.target)) {
            closeModal();
        }
    }
    
    if (chatModal && chatModal.style.display === 'block') {
        if (e.target === chatModal && !chatModalContent.contains(e.target)) {
            closeChat();
        }
    }
});

// Close profile modal when clicking outside
document.addEventListener('click', function(e) {
    const profileModal = document.getElementById('profileModal');
    const profileModalContent = document.querySelector('.profile-modal');
    
    if (profileModal && profileModal.style.display === 'block') {
        if (e.target === profileModal && !profileModalContent.contains(e.target)) {
            closeProfile();
        }
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // ESC key to close modal and cart
    if (e.key === 'Escape') {
        const modal = document.getElementById('productModal');
        const chatModal = document.getElementById('chatModal');
        const profileModal = document.getElementById('profileModal');
        const cartSidebar = document.getElementById('cartSidebar');
        
        if (modal && modal.style.display === 'block') {
            closeModal();
        } else if (chatModal && chatModal.style.display === 'block') {
            closeChat();
        } else if (profileModal && profileModal.style.display === 'block') {
            closeProfile();
        } else if (cartSidebar && cartSidebar.classList.contains('open')) {
            toggleCart();
        }
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation for better UX
function showLoading(element) {
    element.innerHTML = '<div class="loading"></div>';
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.category-card, .product-card, .feature-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Profile functionality
function toggleProfile() {
    const profileModal = document.getElementById('profileModal');
    if (profileModal) {
        profileModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Add wheel event listener for scrolling
        profileModal.addEventListener('wheel', handleProfileScroll, { passive: false });
    }
}

function closeProfile() {
    const profileModal = document.getElementById('profileModal');
    if (profileModal) {
        profileModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Remove wheel event listener
        profileModal.removeEventListener('wheel', handleProfileScroll);
    }
}

function showProfileTab(tabName) {
    // Remove active class from all tabs and content
    document.querySelectorAll('.profile-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.profile-tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Add active class to clicked tab
    event.target.classList.add('active');
    
    // Show corresponding content
    const content = document.getElementById(`profile-${tabName}`);
    if (content) {
        content.classList.add('active');
    }
}

function saveProfile() {
    const userName = document.getElementById('userName').value;
    const userEmail = document.getElementById('userEmail').value;
    const userPhone = document.getElementById('userPhone').value;

    // Validate inputs
    if (!userName || !userEmail || !userPhone) {
        showNotification('Пожалуйста, заполните все поля', 'error');
        return;
    }

    // Simulate saving
    showNotification('Профиль сохранен!', 'success');
    
    // Here you would typically send data to server
    console.log('Profile saved:', { userName, userEmail, userPhone });
}

function changePassword() {
    const newPassword = prompt('Введите новый пароль:');
    if (newPassword && newPassword.length >= 6) {
        showNotification('Пароль успешно изменен!', 'success');
    } else if (newPassword) {
        showNotification('Пароль должен содержать минимум 6 символов', 'error');
    }
}

function logout() {
    if (confirm('Вы уверены, что хотите выйти из аккаунта?')) {
        showNotification('Вы успешно вышли из аккаунта', 'success');
        closeProfile();
        
        // Here you would typically clear user session
        console.log('User logged out');
    }
}

// Apply promocode function
function applyPromocode() {
    const promocodeInput = document.getElementById('promocodeInput');
    const promocode = promocodeInput.value.trim();
    
    if (!promocode) {
        showNotification('Введите промокод', 'error');
        return;
    }
    
    // Simulate promocode validation
    const validPromocodes = ['WELCOME10', 'NEWUSER15', 'DISCORD20', 'SPECIAL25'];
    
    if (validPromocodes.includes(promocode.toUpperCase())) {
        showNotification(`Промокод "${promocode}" применен! Скидка активирована.`, 'success');
        promocodeInput.style.borderColor = '#00ff88';
        promocodeInput.style.backgroundColor = 'rgba(0, 255, 136, 0.1)';
        
        // Here you would typically apply the discount to the price
        console.log('Promocode applied:', promocode);
    } else {
        showNotification('Неверный промокод. Проверьте правильность ввода.', 'error');
        promocodeInput.style.borderColor = '#ff4757';
        promocodeInput.style.backgroundColor = 'rgba(255, 71, 87, 0.1)';
        
        // Reset border color after 2 seconds
        setTimeout(() => {
            promocodeInput.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            promocodeInput.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        }, 2000);
    }
}

// Open Discord server function
function openDiscordServer() {
    // Replace with your actual Discord server invite link
    const discordInviteLink = 'https://discord.gg/your-server-invite';
    
    // Open Discord server in new tab
    window.open(discordInviteLink, '_blank');
    
    showNotification('Открываем Discord сервер...', 'info');
}

// Handle Enter key in promocode input
document.addEventListener('DOMContentLoaded', function() {
    // This will be called when the modal is opened, so we need to add the listener dynamically
    document.addEventListener('keypress', function(e) {
        const promocodeInput = document.getElementById('promocodeInput');
        if (promocodeInput && e.target === promocodeInput && e.key === 'Enter') {
            applyPromocode();
        }
    });
});

// Handle mouse wheel scrolling in product modal
function handleModalScroll(e) {
    const modal = document.getElementById('productModal');
    const modalBody = modal.querySelector('.modal-body');
    
    if (modal && modalBody) {
        // Check if we're at the top or bottom of the scrollable area
        const isAtTop = modalBody.scrollTop === 0;
        const isAtBottom = modalBody.scrollTop + modalBody.clientHeight >= modalBody.scrollHeight;
        
        // Allow scrolling if not at boundaries, or if scrolling in the right direction
        if ((e.deltaY < 0 && !isAtTop) || (e.deltaY > 0 && !isAtBottom)) {
            // Allow default scroll behavior
            return;
        }
        
        // Prevent default scroll behavior when at boundaries
        e.preventDefault();
    }
}

// Handle mouse wheel scrolling in profile modal
function handleProfileScroll(e) {
    const profileModal = document.getElementById('profileModal');
    const modalBody = profileModal.querySelector('.modal-body');
    
    if (profileModal && modalBody) {
        // Check if we're at the top or bottom of the scrollable area
        const isAtTop = modalBody.scrollTop === 0;
        const isAtBottom = modalBody.scrollTop + modalBody.clientHeight >= modalBody.scrollHeight;
        
        // Allow scrolling if not at boundaries, or if scrolling in the right direction
        if ((e.deltaY < 0 && !isAtTop) || (e.deltaY > 0 && !isAtBottom)) {
            // Allow default scroll behavior
            return;
        }
        
        // Prevent default scroll behavior when at boundaries
        e.preventDefault();
    }
}

// Chat functionality
let chatMessages = [];
let isTyping = false;

// Toggle chat modal
function toggleChat() {
    const chatModal = document.getElementById('chatModal');
    if (chatModal) {
        chatModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Focus on input
        setTimeout(() => {
            const chatInput = document.getElementById('chatInput');
            if (chatInput) {
                chatInput.focus();
            }
        }, 100);
    }
}

// Close chat modal
function closeChat() {
    const chatModal = document.getElementById('chatModal');
    if (chatModal) {
        chatModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Send message
function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();
    
    if (message === '') return;
    
    // Add user message
    addMessage(message, 'user');
    chatInput.value = '';
    
    // Simulate seller response
    setTimeout(() => {
        simulateSellerResponse(message);
    }, 1000 + Math.random() * 2000);
}

// Send quick message
function sendQuickMessage(message) {
    addMessage(message, 'user');
    
    // Simulate seller response
    setTimeout(() => {
        simulateSellerResponse(message);
    }, 1000 + Math.random() * 2000);
}

// Add message to chat
function addMessage(text, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const currentTime = new Date().toLocaleTimeString('ru-RU', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    messageDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-${sender === 'user' ? 'user' : 'user-tie'}"></i>
        </div>
        <div class="message-content">
            <div class="message-text">${text}</div>
            <div class="message-time">${currentTime}</div>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Simulate seller responses with polar answers
function simulateSellerResponse(userMessage) {
    const responses = {
        'вопросы по товарам': [
            'Конечно! У нас есть различные пакеты Robux: 80, 400, 500, 800 и 1000. Какой вас интересует?',
            'Отличный вопрос! У нас большой выбор: от 80 до 1000 Robux. Что именно вас интересует?',
            'С удовольствием помогу! У нас есть все популярные пакеты Robux. Расскажите, сколько вам нужно?'
        ],
        'нужна помощь с заказом': [
            'Помогу с оформлением заказа! Что именно вы хотите купить?',
            'Конечно, помогу! Оформление заказа - это быстро и просто. Что вас интересует?',
            'С радостью помогу с заказом! У нас все очень просто. Какой пакет Robux вам нужен?'
        ],
        'проблема с доставкой': [
            'Расскажите подробнее о проблеме с доставкой. Обычно товары доставляются в течение 5-15 минут.',
            'Ой, извините за неудобства! Расскажите, что именно произошло с доставкой?',
            'Понимаю ваше беспокойство! Давайте разберемся с проблемой доставки. Что случилось?'
        ],
        'цена': [
            'У нас конкурентные цены! 80 Robux - 270₽, 400 Robux - 500₽, 500 Robux - 550₽, 800 Robux - 900₽, 1000 Robux - 1000₽',
            'Цены у нас очень выгодные! 80 Robux всего 270₽, а 1000 Robux - 1000₽. Выгодно же!',
            'Наши цены одни из лучших на рынке! 80 Robux - 270₽, 400 Robux - 500₽, 500 Robux - 550₽, 800 Robux - 900₽, 1000 Robux - 1000₽'
        ],
        'скидка': [
            'У нас регулярно проходят акции! Следите за обновлениями на сайте.',
            'Акции у нас бывают часто! Подписывайтесь на уведомления, чтобы не пропустить!',
            'Скидки - это наша фишка! Следите за новостями, акции проходят регулярно!'
        ],
        'гарантия': [
            'Мы предоставляем 100% гарантию возврата средств. Если что-то пойдет не так, вернем деньги.',
            'Гарантия у нас железная! Если что-то не так - сразу возвращаем деньги, без вопросов!',
            '100% гарантия! Мы дорожим репутацией, поэтому всегда возвращаем деньги при проблемах.'
        ],
        'время доставки': [
            'Доставка происходит мгновенно в течение 5-15 минут после оплаты.',
            'Очень быстро! Обычно за 5-15 минут все готово. Иногда даже быстрее!',
            'Мгновенная доставка! 5-15 минут и Robux уже у вас. Мы работаем быстро!'
        ],
        'способы оплаты': [
            'Принимаем различные способы оплаты. Какой вам удобен?',
            'У нас много способов оплаты! Что вам больше подходит?',
            'Оплата любым удобным способом! Выбирайте, что вам нравится.'
        ],
        'могу купить': [
            'Отлично! Для оформления покупки свяжитесь со мной в Telegram: @dotyqwww\n\nДоступные способы оплаты:\n💳 Банковская карта (Альфа банк)\n\nНапишите мне в Telegram с указанием:\n• Количество Robux\n• Ваш никнейм в Roblox\n• Предпочитаемый способ оплаты',
            'Супер! Готов помочь с покупкой! Пишите в Telegram: @dotyqwww\n\nСпособы оплаты:\n💳 Альфа банк\n\nУкажите в сообщении:\n• Сколько Robux\n• Ваш ник в Roblox\n• Как платить',
            'Замечательно! Давайте оформим покупку! Telegram: @dotyqwww\n\nОплата:\n💳 Банковская карта (Альфа банк)\n\nНапишите:\n• Количество Robux\n• Никнейм Roblox\n• Способ оплаты'
        ],
        'хочу купить': [
            'Отлично! Для оформления покупки свяжитесь со мной в Telegram: @dotyqwww\n\nДоступные способы оплаты:\n💳 Банковская карта (Альфа банк)\n\nНапишите мне в Telegram с указанием:\n• Количество Robux\n• Ваш никнейм в Roblox\n• Предпочитаемый способ оплаты',
            'Супер! Готов помочь с покупкой! Пишите в Telegram: @dotyqwww\n\nСпособы оплаты:\n💳 Альфа банк\n\nУкажите в сообщении:\n• Сколько Robux\n• Ваш ник в Roblox\n• Как платить',
            'Замечательно! Давайте оформим покупку! Telegram: @dotyqwww\n\nОплата:\n💳 Банковская карта (Альфа банк)\n\nНапишите:\n• Количество Robux\n• Никнейм Roblox\n• Способ оплаты'
        ],
        'купить': [
            'Отлично! Для оформления покупки свяжитесь со мной в Telegram: @dotyqwww\n\nДоступные способы оплаты:\n💳 Банковская карта (Альфа банк)\n\nНапишите мне в Telegram с указанием:\n• Количество Robux\n• Ваш никнейм в Roblox\n• Предпочитаемый способ оплаты',
            'Супер! Готов помочь с покупкой! Пишите в Telegram: @dotyqwww\n\nСпособы оплаты:\n💳 Альфа банк\n\nУкажите в сообщении:\n• Сколько Robux\n• Ваш ник в Roblox\n• Как платить',
            'Замечательно! Давайте оформим покупку! Telegram: @dotyqwww\n\nОплата:\n💳 Банковская карта (Альфа банк)\n\nНапишите:\n• Количество Robux\n• Никнейм Roblox\n• Способ оплаты'
        ],
        'покупка': [
            'Отлично! Для оформления покупки свяжитесь со мной в Telegram: @dotyqwww\n\nДоступные способы оплаты:\n💳 Банковская карта (Альфа банк)\n\nНапишите мне в Telegram с указанием:\n• Количество Robux\n• Ваш никнейм в Roblox\n• Предпочитаемый способ оплаты',
            'Супер! Готов помочь с покупкой! Пишите в Telegram: @dotyqwww\n\nСпособы оплаты:\n💳 Альфа банк\n\nУкажите в сообщении:\n• Сколько Robux\n• Ваш ник в Roblox\n• Как платить',
            'Замечательно! Давайте оформим покупку! Telegram: @dotyqwww\n\nОплата:\n💳 Банковская карта (Альфа банк)\n\nНапишите:\n• Количество Robux\n• Никнейм Roblox\n• Способ оплаты'
        ],
        'заказ': [
            'Отлично! Для оформления заказа свяжитесь со мной в Telegram: @dotyqwww\n\nДоступные способы оплаты:\n💳 Банковская карта (Альфа банк)\n\nНапишите мне в Telegram с указанием:\n• Количество Robux\n• Ваш никнейм в Roblox\n• Предпочитаемый способ оплаты',
            'Супер! Готов помочь с заказом! Пишите в Telegram: @dotyqwww\n\nСпособы оплаты:\n💳 Альфа банк\n\nУкажите в сообщении:\n• Сколько Robux\n• Ваш ник в Roblox\n• Как платить',
            'Замечательно! Давайте оформим заказ! Telegram: @dotyqwww\n\nОплата:\n💳 Банковская карта (Альфа банк)\n\nНапишите:\n• Количество Robux\n• Никнейм Roblox\n• Способ оплаты'
        ],
        'телеграм': [
            'Мой Telegram: @dotyqwww\n\nСвяжитесь со мной для:\n• Оформления заказа\n• Консультации по товарам\n• Решения вопросов\n• Получения поддержки\n\nРаботаю ежедневно с 9:00 до 23:00 МСК',
            'Telegram: @dotyqwww\n\nПишите для:\n• Заказов\n• Вопросов\n• Поддержки\n\nРаботаю с 9:00 до 23:00',
            'Связь через Telegram: @dotyqwww\n\nОбращайтесь за:\n• Покупкой Robux\n• Консультацией\n• Помощью\n\nВремя работы: 9:00-23:00 МСК'
        ],
        'контакт': [
            'Мой Telegram: @dotyqwww\n\nСвяжитесь со мной для:\n• Оформления заказа\n• Консультации по товарам\n• Решения вопросов\n• Получения поддержки\n\nРаботаю ежедневно с 9:00 до 23:00 МСК',
            'Telegram: @dotyqwww\n\nПишите для:\n• Заказов\n• Вопросов\n• Поддержки\n\nРаботаю с 9:00 до 23:00',
            'Связь через Telegram: @dotyqwww\n\nОбращайтесь за:\n• Покупкой Robux\n• Консультацией\n• Помощью\n\nВремя работы: 9:00-23:00 МСК'
        ],
        'связаться': [
            'Мой Telegram: @dotyqwww\n\nСвяжитесь со мной для:\n• Оформления заказа\n• Консультации по товарам\n• Решения вопросов\n• Получения поддержки\n\nРаботаю ежедневно с 9:00 до 23:00 МСК',
            'Telegram: @dotyqwww\n\nПишите для:\n• Заказов\n• Вопросов\n• Поддержки\n\nРаботаю с 9:00 до 23:00',
            'Связь через Telegram: @dotyqwww\n\nОбращайтесь за:\n• Покупкой Robux\n• Консультацией\n• Помощью\n\nВремя работы: 9:00-23:00 МСК'
        ],
        'способы оплаты': [
            'Доступные способы оплаты:\n\n💳 Банковская карта (Альфа банк)\n\nДля оформления заказа пишите в Telegram: @dotyqwww',
            'Способы оплаты:\n\n💳 Альфа банк\n\nЗаказ через Telegram: @dotyqwww',
            'Оплата:\n\n💳 Банковская карта (Альфа банк)\n\nПишите в Telegram: @dotyqwww'
        ],
        'оплата': [
            'Доступные способы оплаты:\n\n💳 Банковская карта (Альфа банк)\n\nДля оформления заказа пишите в Telegram: @dotyqwww',
            'Способы оплаты:\n\n💳 Альфа банк\n\nЗаказ через Telegram: @dotyqwww',
            'Оплата:\n\n💳 Банковская карта (Альфа банк)\n\nПишите в Telegram: @dotyqwww'
        ],
        'как оплатить': [
            'Доступные способы оплаты:\n\n💳 Банковская карта (Альфа банк)\n\nДля оформления заказа пишите в Telegram: @dotyqwww',
            'Способы оплаты:\n\n💳 Альфа банк\n\nЗаказ через Telegram: @dotyqwww',
            'Оплата:\n\n💳 Банковская карта (Альфа банк)\n\nПишите в Telegram: @dotyqwww'
        ],
        'robux': [
            'У нас есть различные пакеты Robux:\n\n• 80 Robux - 270₽\n• 400 Robux - 500₽\n• 500 Robux - 550₽\n• 800 Robux - 900₽\n• 1000 Robux - 1000₽\n\nДля покупки пишите в Telegram: @dotyqwww',
            'Пакеты Robux:\n\n• 80 Robux - 270₽\n• 400 Robux - 500₽\n• 500 Robux - 550₽\n• 800 Robux - 900₽\n• 1000 Robux - 1000₽\n\nПокупка через Telegram: @dotyqwww',
            'Robux в наличии:\n\n• 80 Robux - 270₽\n• 400 Robux - 500₽\n• 500 Robux - 550₽\n• 800 Robux - 900₽\n• 1000 Robux - 1000₽\n\nЗаказ в Telegram: @dotyqwww'
        ],
        'сколько стоит': [
            'Цены на Robux:\n\n• 80 Robux - 270₽\n• 400 Robux - 500₽\n• 500 Robux - 550₽\n• 800 Robux - 900₽\n• 1000 Robux - 1000₽\n\nДля покупки пишите в Telegram: @dotyqwww',
            'Стоимость Robux:\n\n• 80 Robux - 270₽\n• 400 Robux - 500₽\n• 500 Robux - 550₽\n• 800 Robux - 900₽\n• 1000 Robux - 1000₽\n\nПокупка через Telegram: @dotyqwww',
            'Прайс на Robux:\n\n• 80 Robux - 270₽\n• 400 Robux - 500₽\n• 500 Robux - 550₽\n• 800 Robux - 900₽\n• 1000 Robux - 1000₽\n\nЗаказ в Telegram: @dotyqwww'
        ]
    };
    
    let response = 'Спасибо за сообщение! Чем еще могу помочь?';
    
    // Check for keywords in user message
    const lowerMessage = userMessage.toLowerCase();
    for (const [keyword, replyArray] of Object.entries(responses)) {
        if (lowerMessage.includes(keyword)) {
            // Randomly select one of the polar responses
            response = replyArray[Math.floor(Math.random() * replyArray.length)];
            break;
        }
    }
    
    // Show typing indicator
    showTypingIndicator();
    
    setTimeout(() => {
        hideTypingIndicator();
        addMessage(response, 'seller');
    }, 1500 + Math.random() * 1000);
}

// Show typing indicator
function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.id = 'typingIndicator';
    
    typingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-user-tie"></i>
        </div>
        <div class="typing-dots">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;
    
    chatMessages.appendChild(typingDiv);
    scrollToBottom();
}

// Hide typing indicator
function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Scroll to bottom of chat
function scrollToBottom() {
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// Handle Enter key in chat input
document.addEventListener('DOMContentLoaded', function() {
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});
