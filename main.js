// i18n Dictionary
const translations = {
    kr: {
        hero_title: "오래된 건물이 주는 평온",
        hero_subtitle: "정성을 담은 아침. 햇살이 비치는 테라스에서의 한 자락 여유.",
        cat_all: "전체",
        cat_brunch: "브런치",
        cat_coffee: "커피 & 와인",
        cart_title: "주문 내역",
        table_label: "테이블 번호",
        total_label: "총 결제금액:",
        checkout_btn: "주문 전송",
        toast_added: "이(가) 장바구니에 담겼습니다.",
        alert_order_success: "주문이 전송되었습니다! 주문 내역은 /admin 에서 확인 가능합니다.",
        alert_table_req: "테이블 번호를 입력해주세요."
    },
    en: {
        hero_title: "Tranquility of an Old Building",
        hero_subtitle: "A morning made with care. A moment of leisure on a sunlit terrace.",
        cat_all: "All",
        cat_brunch: "Brunch",
        cat_coffee: "Coffee & Wine",
        cart_title: "Your Order",
        table_label: "Table No.",
        total_label: "Total:",
        checkout_btn: "Send Order",
        toast_added: " added to cart.",
        alert_order_success: "Order sent successfully! View it at /admin.",
        alert_table_req: "Please enter your table number."
    }
};

let currentLang = 'kr';

// Menu Data (Updated to Phase 2 Specs)
const MENU_DATA = [
    {
        id: "m1",
        name: { kr: "Savoury Stack", en: "Savoury Stack" },
        category: "brunch",
        price: 24000,
        image: "public/images/savoury_stack.png",
        desc: {
            kr: "팬케이크, 두툼한 베이컨, 프라이드 에그, 그리고 퓨어 메이플 시럽.",
            en: "Pancakes, thick-cut bacon, fried egg, and pure maple syrup."
        }
    },
    {
        id: "m2",
        name: { kr: "Sweet Stack", en: "Sweet Stack" },
        category: "brunch",
        price: 22000,
        image: "public/images/sweet_stack.png",
        desc: {
            kr: "부드러운 팬케이크 위 제철 과일과 달콤한 수제 휘핑크림.",
            en: "Fluffy pancakes topped with seasonal fruits and house-made whipped cream."
        }
    },
    {
        id: "m3",
        name: { kr: "Eggs & Sides", en: "Eggs & Sides" },
        category: "brunch",
        price: 21000,
        image: "public/images/breakfast.png", // Temp fallback
        desc: {
            kr: "취향대로 고르는 유기농 계란 요리와 2가지 사이드 (아보카도, 구운 토마토).",
            en: "Your choice of organic eggs with two sides (avocado, roasted tomatoes)."
        }
    },
    {
        id: "m4",
        name: { kr: "Flat White", en: "Flat White" },
        category: "coffee",
        price: 8000,
        image: "public/images/coffee.png", // Temp fallback
        desc: {
            kr: "실크처럼 부드러운 스팀 밀크와 에스프레소의 조화.",
            en: "Silky steamed milk harmonizing with rich espresso."
        }
    },
    {
        id: "m5",
        name: { kr: "Hand Drip Coffee", en: "Hand Drip Coffee" },
        category: "coffee",
        price: 10000,
        image: "public/images/coffee.png", // Temp fallback
        desc: {
            kr: "엄선된 에티오피아 원두로 정성껏 내린 핸드드립 커피.",
            en: "Carefully brewed using selected Ethiopian beans."
        }
    },
    {
        id: "m6",
        name: { kr: "Terrace Special Mimosa", en: "Terrace Special Mimosa" },
        category: "coffee",
        price: 18000,
        image: "public/images/exterior.png", // Temp fallback
        desc: {
            kr: "테라스의 햇빛과 가장 잘 어울리는 상큼한 미모사 칵테일.",
            en: "Refreshing Mimosa cocktail, perfect for the sunlit terrace."
        }
    }
];

let cart = [];

// DOM Elements
const menuGrid = document.getElementById('menu-grid');
const categoryBtns = document.querySelectorAll('.nav-btn');
const cartTrigger = document.getElementById('cart-trigger');
const cartModal = document.getElementById('cart-modal');
const closeModal = document.querySelector('.close-btn');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const toast = document.getElementById('toast');
const checkoutBtn = document.getElementById('checkout-btn');
const tableInput = document.getElementById('table-no');

// Language Toggle Nodes
const btnKr = document.getElementById('lang-kr');
const btnEn = document.getElementById('lang-en');

// Initialize
window.addEventListener('load', () => {
    updateLanguage('kr');
    renderMenu('all');
});

// Translation Logic
function updateLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    // Toggle active classes
    if (lang === 'kr') {
        btnKr.classList.add('active');
        btnEn.classList.remove('active');
    } else {
        btnEn.classList.add('active');
        btnKr.classList.remove('active');
    }

    // Update static texts
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });

    // Re-render dynamic content
    const activeCat = document.querySelector('.nav-btn.active').dataset.category;
    renderMenu(activeCat);
    updateCartUI();
}

btnKr.addEventListener('click', () => updateLanguage('kr'));
btnEn.addEventListener('click', () => updateLanguage('en'));

// Render Menu
function renderMenu(category) {
    menuGrid.innerHTML = '';
    const filtered = category === 'all' ? MENU_DATA : MENU_DATA.filter(item => item.category === category);

    filtered.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'menu-item';
        itemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name[currentLang]}" class="menu-image">
            <div>
                <div class="menu-info">
                    <h4 class="menu-name">${item.name[currentLang]}</h4>
                    <span class="menu-price">${item.price.toLocaleString()}</span>
                </div>
                <p class="menu-desc">${item.desc[currentLang]}</p>
                <button class="add-btn" onclick="addToCart('${item.id}')">
                    ${currentLang === 'kr' ? '담기' : 'Add'}
                </button>
            </div>
        `;
        menuGrid.appendChild(itemEl);
    });
}

// Category Filter
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderMenu(btn.dataset.category);
    });
});

// Cart Logic
window.addToCart = (id) => {
    const item = MENU_DATA.find(i => i.id === id);
    const existing = cart.find(i => i.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCartUI();
    const msg = currentLang === 'kr'
        ? `${item.name.kr}${translations.kr.toast_added}`
        : `${item.name.en}${translations.en.toast_added}`;
    showToast(msg);
};

function updateCartUI() {
    cartCount.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name[currentLang]}</div>
                <div class="cart-item-price">${item.price.toLocaleString()}</div>
            </div>
            <div class="cart-controls">
                <button onclick="changeQuantity('${item.id}', -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity('${item.id}', 1)">+</button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.innerText = total.toLocaleString();
}

window.changeQuantity = (id, delta) => {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    updateCartUI();
};

// Modals & Navigation
cartTrigger.addEventListener('click', () => {
    cartModal.classList.add('active');
});

closeModal.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

// Close modal when clicking outside
cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) cartModal.classList.remove('active');
});

function showToast(msg) {
    toast.innerText = msg;
    toast.classList.add('active');
    setTimeout(() => {
        toast.classList.remove('active');
    }, 2500);
}

// Order Submission (Save to LocalStorage)
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;

    const tableNum = tableInput.value;
    if (!tableNum) {
        alert(translations[currentLang].alert_table_req);
        tableInput.focus();
        return;
    }

    // Create Order Object
    const order = {
        id: Date.now().toString(),
        table: tableNum,
        items: cart.map(item => ({
            name: item.name.kr, // Save base name for admin
            quantity: item.quantity,
            price: item.price
        })),
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        status: 'pending',
        timestamp: new Date().toISOString()
    };

    // Save to LocalStorage
    const existingOrders = JSON.parse(localStorage.getItem('atelier_orders') || '[]');
    existingOrders.push(order);
    localStorage.setItem('atelier_orders', JSON.stringify(existingOrders));

    // Reset UI
    alert(translations[currentLang].alert_order_success);
    cart = [];
    tableInput.value = '';
    updateCartUI();
    cartModal.classList.remove('active');
});
