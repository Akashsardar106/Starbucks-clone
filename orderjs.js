// ===== Order page logic =====

// Product catalog
const products = {
  drinks: [
    {
      name: 'Frappuccino',
      price: 5.45,
      img: 'assets/images/Frappuccino.png',
    },
    { name: 'Masala Chai', price: 4.25, img: 'assets/images/masalachai.png' },
    {
      name: 'Signature Milkshake',
      price: 5.95,
      img: 'assets/images/signaturemilkshake.png',
    },
    { name: 'Iced Latte', price: 4.75, img: 'assets/images/imgi_32_DubaiMocha1.jpg' },
    { name: 'Love at First Bite', price: 5.25, img: 'assets/images/loveatfirstbite.png' },
  ],
  food: [
    {
      name: 'Butter Croissant',
      price: 3.75,
      img: 'Bakery_ Starbucks Coffee Company/imgi_7_SBX20210915_Croissant-onGreen.jpg',
    },
    {
      name: 'Bacon Gouda Egg Sandwich',
      price: 5.75,
      img: 'Breakfast_ Starbucks Coffee Company/imgi_3_SBX20210915_BaconGoudaEggSandwich.jpg',
    },
    {
      name: 'Chocolate Croissant',
      price: 4.25,
      img: 'Bakery_ Starbucks Coffee Company/imgi_8_SBX20220607_ChocolateCroissant-onGreen.jpg',
    },
    {
      name: 'Blueberry Streusel Muffin',
      price: 3.45,
      img: 'Bakery_ Starbucks Coffee Company/imgi_15_BlueberryStreuselMuffinUS.jpg',
    },
  ],
  merch: [
    {
      name: 'Starbucks Tumbler',
      price: 24.95,
      img: 'assets/images/Merchandise.jpg',
    },
    {
      name: 'Starbucks Mug',
      price: 19.95,
      img: 'assets/images/StarbucksIconicSirenCeramicCoffeeMug1.jpg',
    },
    {
      name: 'Whole Bean Coffee',
      price: 14.95,
      img: 'assets/images/CoffeeAtHome.jpg',
    },
  ],
};

// Size multipliers
const sizeMultiplier = { Tall: 1, Grande: 1.2, Venti: 1.4 };

// Cart state
let cart = [];
let selectedProduct = null;

// ===== DOM refs =====
const productGrid = document.getElementById('orderProducts');
const categoryTabs = document.querySelectorAll('.cat-tab');
const sizeSelect = document.getElementById('sizeSelect');
const qtyInput = document.getElementById('qtyInput');
const addToCart = document.getElementById('addToCart');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartTotals = document.getElementById('cartTotals');
const subtotalEl = document.getElementById('subtotal');
const taxEl = document.getElementById('tax');
const grandTotalEl = document.getElementById('grandTotal');
const placeOrder = document.getElementById('placeOrder');
const orderModal = document.getElementById('orderModal');
const modalMessage = document.getElementById('modalMessage');
const closeOrderModal = document.getElementById('closeModal');

// ===== Render products for a category =====
function renderProducts(cat) {
  const list = products[cat];
  productGrid.innerHTML = list
    .map(
      (p) => `
      <div class="order-product" data-name="${p.name}" data-price="${p.price}" data-img="${p.img}">
        <img src="${p.img}" alt="${p.name}" />
        <h3>${p.name}</h3>
        <span class="price">$${p.price.toFixed(2)}</span>
      </div>
    `,
    )
    .join('');

  // select product on click
  productGrid.querySelectorAll('.order-product').forEach((card) => {
    card.addEventListener('click', () => {
      selectedProduct = {
        name: card.dataset.name,
        price: parseFloat(card.dataset.price),
        img: card.dataset.img,
      };
      // highlight selected card
      productGrid
        .querySelectorAll('.order-product')
        .forEach((c) => c.classList.remove('selected'));
      card.classList.add('selected');
      // scroll to customize
      document
        .getElementById('customizeSection')
        .scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
}

// ===== Category tab switching =====
categoryTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    categoryTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    renderProducts(tab.dataset.cat);
  });
});

// ===== Toast notification =====
const toastContainer = document.getElementById('toastContainer');
const activeToasts = new Set();

function showToast(message, type = 'info', duration = 3000) {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;

  const close = document.createElement('button');
  close.className = 'toast-close';
  close.setAttribute('aria-label', 'Dismiss notification');
  close.innerHTML = '&times;';
  close.addEventListener('click', () => removeToast(toast));
  toast.appendChild(close);

  toastContainer.appendChild(toast);
  activeToasts.add(toast);

  // Auto-dismiss after duration
  const timer = setTimeout(() => removeToast(toast), duration);
  toast.dataset.timer = timer;

  // Trigger slide-in animation after insertion
  requestAnimationFrame(() => toast.classList.add('show'));
}

function removeToast(toast) {
  if (!activeToasts.has(toast)) return;
  clearTimeout(toast.dataset.timer);
  activeToasts.delete(toast);
  toast.classList.remove('show');
  toast.classList.add('hide');
  setTimeout(() => toast.remove(), 300);
}

// ===== Add to cart =====
addToCart.addEventListener('click', () => {
  if (!selectedProduct) {
    showToast('Please pick a product first!', 'warning');
    return;
  }

  const size = sizeSelect.value;
  const qty = parseInt(qtyInput.value, 10) || 1;
  const unitPrice = selectedProduct.price * (sizeMultiplier[size] || 1);

  // Merge with existing same product+size
  const existing = cart.find(
    (item) => item.name === selectedProduct.name && item.size === size,
  );
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      name: selectedProduct.name,
      img: selectedProduct.img,
      size: size,
      unitPrice: unitPrice,
      qty: qty,
    });
  }

  renderCart();
});

// ===== Render cart =====
function renderCart() {
  if (cart.length === 0) {
    cartEmpty.style.display = 'block';
    cartItems.style.display = 'none';
    cartTotals.style.display = 'none';
    placeOrder.disabled = true;
    return;
  }

  cartEmpty.style.display = 'none';
  cartItems.style.display = 'block';
  cartTotals.style.display = 'block';
  placeOrder.disabled = false;

  cartItems.innerHTML = cart
    .map(
      (item, idx) => `
      <li class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>${item.size} · $${item.unitPrice.toFixed(2)}</p>
        </div>
        <div class="cart-item-actions">
          <button class="qty-btn" data-idx="${idx}" data-act="minus">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn" data-idx="${idx}" data-act="plus">+</button>
        </div>
        <span class="cart-item-price">$${(item.unitPrice * item.qty).toFixed(2)}</span>
      </li>
    `,
    )
    .join('');

  updateTotals();
}

// ===== Update totals =====
function updateTotals() {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.qty,
    0,
  );
  const tax = subtotal * 0.08;
  const total = subtotal + tax;
  subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  taxEl.textContent = `$${tax.toFixed(2)}`;
  grandTotalEl.textContent = `$${total.toFixed(2)}`;
}

// ===== Quantity buttons (event delegation) =====
cartItems.addEventListener('click', (e) => {
  const btn = e.target.closest('.qty-btn');
  if (!btn) return;
  const idx = parseInt(btn.dataset.idx, 10);
  const act = btn.dataset.act;

  if (act === 'plus') {
    cart[idx].qty += 1;
  } else if (act === 'minus') {
    cart[idx].qty -= 1;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
  }
  renderCart();
});

// ===== Place order =====
placeOrder.addEventListener('click', () => {
  const pickup = document.getElementById('pickupSelect').value;
  const total = grandTotalEl.textContent;
  modalMessage.textContent = `Your ${pickup} order of ${total} has been placed. See you at Starbucks ☕`;

  orderModal.classList.add('show');
});

closeOrderModal.addEventListener('click', () => {
  orderModal.classList.remove('show');
  // reset cart
  cart = [];
  selectedProduct = null;
  qtyInput.value = 1;
  productGrid.querySelectorAll('.order-product').forEach((c) => {
    c.classList.remove('selected');
  });
  renderCart();
});

// ===== Init =====
renderProducts('drinks');
renderCart();

// ===== Selected card style (add to CSS too) =====
const style = document.createElement('style');
style.textContent = `
  .order-product.selected {
    border-color: var(--green);
    box-shadow: 0 0 0 3px rgba(0, 98, 65, 0.2);
  }
`;
document.head.appendChild(style);
