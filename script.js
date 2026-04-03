// ═══════════════════════════════════════════════════
//  LUXURY JEWELRY STORE — script.js
// ═══════════════════════════════════════════════════


// ── 1. NAVBAR SCROLL EFFECT ──────────────────────────
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});


// ── 2. MOBILE HAMBURGER MENU ─────────────────────────
function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  const isOpen   = navLinks.classList.contains('menu-open');

  if (isOpen) {
    navLinks.classList.remove('menu-open');
    navLinks.style.cssText = '';
  } else {
    navLinks.classList.add('menu-open');
    navLinks.style.cssText = `
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 65px;
      left: 0; 
      right: 0;
      background: rgba(3, 54, 25, 0.98);
      backdrop-filter: blur(12px);
      padding: 28px 32px;
      gap: 22px;
      z-index: 99;
      border-bottom: 1px solid rgba(201, 168, 76, 0.15);
      animation: menuSlideDown 0.3s ease forwards;
    `;
  }
}

// Close menu when a nav link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.remove('menu-open');
    navLinks.style.cssText = '';
  });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  const navLinks  = document.querySelector('.nav-links');
  const hamburger = document.querySelector('.hamburger');
  if (
    navLinks.classList.contains('menu-open') &&
    !navLinks.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    navLinks.classList.remove('menu-open');
    navLinks.style.cssText = '';
  }
});


// ── 3. TOAST NOTIFICATION ────────────────────────────
let toastTimer = null;

function showToast(message) {
  const existing = document.getElementById('toast-popup');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'toast-popup';
  toast.innerHTML = `<span style="color:#c9a84c;margin-right:8px;">✦</span>${message}`;
  toast.style.cssText = `
    position: fixed;
    bottom: 110px;
    left: 50%;
    transform: translateX(-50%) translateY(16px);
    background: #0d2211;
    border: 1px solid rgba(201, 168, 76, 0.3);
    color: #f5f0e8;
    font-size: 13px;
    font-family: inherit;
    letter-spacing: 0.5px;
    padding: 14px 24px;
    z-index: 9999;
    opacity: 0;
    transition: all 0.35s ease;
    white-space: nowrap;
    pointer-events: none;
    display: flex;
    align-items: center;
    border-radius: 0;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
  `;

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
  });

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(10px)';
    setTimeout(() => toast.remove(), 400);
  }, 2800);
}


// ── 4. PRODUCT DATA (matches your HTML exactly) ──────
const WHATSAPP_NUMBER = '2348027626795';

const products = [
  {
    id: 1,
    name:     'Celestial Solitaire',
    material: '18K Gold · Diamond',
    price:    420000,
    image:    'images/Solitaire ring.webp',
    badge:    'Best Seller',
    stock:    3,
  },
  {
    id: 2,
    name:     'Lunar Drop Pendant',
    material: '18K Silver · Pearl',
    price:    185000,
    image:    'images/Lunar drop pendant.webp',
    badge:    'New',
    stock:    null,
  },
  {
    id: 3,
    name:     'Eternity Bracelets',
    material: '24K Gold · Sapphire',
    price:    275000,
    image:    'images/Eternity bracelets.jpg',
    badge:    'Limited',
    stock:    2,
  },
  {
    id: 4,
    name:     'Royal Chandelier',
    material: '18K Silver · Ruby',
    price:    310000,
    image:    'images/royal-luxury-pendent-chandeliers.jpg',
    badge:    'Best Seller',
    stock:    null,
  },
];


// ── 5. CART STATE ────────────────────────────────────
let cart = [];
const FREE_SHIP_THRESHOLD = 50000;


// ── 6. BIND ADD TO CART BUTTONS ──────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const cartBtns = document.querySelectorAll('.trending-section .btn');
  cartBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      if (products[index]) addToCart(products[index].id);
    });
  });
});


// ── 7. ADD TO CART ───────────────────────────────────
function addToCart(productId) {
  const product  = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(i => i.id === productId);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`✦ ${product.name} added to cart`);
}


// ── 8. REMOVE FROM CART ──────────────────────────────
function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  updateCartUI();
}


// ── 9. CHANGE QUANTITY ───────────────────────────────
function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    updateCartUI();
  }
}


// ── 10. UPDATE CART UI ───────────────────────────────
function updateCartUI() {
  const cartItemsEl  = document.getElementById('cartItems');
  const cartFooterEl = document.getElementById('cartFooter');
  const cartCountEl  = document.getElementById('cartCount');
  const cartTotalEl  = document.getElementById('cartTotal');
  const shipFillEl   = document.getElementById('shipFill');
  const shipMsgEl    = document.getElementById('shipMsg');

  const totalQty   = cart.reduce((s, i) => s + i.qty,          0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  // Cart badge
  cartCountEl.textContent    = totalQty;
  cartCountEl.style.display  = totalQty > 0 ? 'flex' : 'none';

  // Empty state
  if (cart.length === 0) {
    cartFooterEl.style.display = 'none';
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛍️</div>
        <p>Your cart is empty</p>
        <p style="font-size:12px;margin-top:8px;color:rgba(200,230,210,0.4);">
          Add some beautiful pieces
        </p>
      </div>`;
    return;
  }

  // Show footer
  cartFooterEl.style.display = 'block';

  // Render each cart item with its actual product image
  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        <img
          src="${item.image}"
          alt="${item.name}"
          style="width:100%;height:100%;object-fit:cover;display:block;"
          onerror="this.style.display='none';this.parentElement.innerHTML='💍';"
        />
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-mat">${item.material}</div>
        <div class="cart-item-bottom">
          <div class="cart-qty">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, +1)">+</button>
          </div>
          <div class="cart-item-price">₦${(item.price * item.qty).toLocaleString()}</div>
        </div>
      </div>
      <button class="cart-rm" onclick="removeFromCart(${item.id})" title="Remove">✕</button>
    </div>
  `).join('');

  // Subtotal
  cartTotalEl.textContent = '₦' + totalPrice.toLocaleString();

  // Free shipping bar
  const remaining  = Math.max(0, FREE_SHIP_THRESHOLD - totalPrice);
  const percentage = Math.min(100, (totalPrice / FREE_SHIP_THRESHOLD) * 100);
  shipFillEl.style.width  = percentage + '%';
  shipMsgEl.textContent   = remaining > 0
    ? `Add ₦${remaining.toLocaleString()} more`
    : '🎉 You qualify for free shipping!';
}


// ── 11. OPEN / CLOSE CART ────────────────────────────
function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeCart();
});


// ── 12. WHATSAPP CHECKOUT ────────────────────────────
// Replaces the checkout button with a WhatsApp redirect
// that sends the full cart summary to the store owner

document.addEventListener('DOMContentLoaded', () => {
  const checkoutBtn = document.querySelector('.checkout-btn');
  if (!checkoutBtn) return;

  checkoutBtn.onclick = () => {
    if (cart.length === 0) {
      showToast('⚠ Your cart is empty');
      return;
    }

    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

    // Build the order message
    let message = '🛍️ *New Order — Luxury Jewelry Store*\n\n';
    message += '━━━━━━━━━━━━━━━━━━━━\n';

    cart.forEach((item, index) => {
      message += `\n*${index + 1}. ${item.name}*\n`;
      message += `   Material: ${item.material}\n`;
      message += `   Qty: ${item.qty}\n`;
      message += `   Price: ₦${(item.price * item.qty).toLocaleString()}\n`;
    });

    message += '\n━━━━━━━━━━━━━━━━━━━━\n';
    message += `\n*TOTAL: ₦${total.toLocaleString()}*\n\n`;
    message += 'Please confirm availability and payment details. Thank you! 🙏';

    // Encode and build WhatsApp URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL    = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // Works on both desktop (web.whatsapp.com fallback) and mobile (app)
    window.open(whatsappURL, '_blank');
  };
});


// ── 13. EMAIL OFFER FORM ─────────────────────────────
function handleEmail() {
  const input      = document.getElementById('emailInput');
  const value      = input.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!value) {
    showToast('⚠ Please enter your email address');
    input.focus();
    return;
  }

  if (!emailRegex.test(value)) {
    showToast('⚠ Please enter a valid email address');
    input.focus();
    return;
  }

  showToast('🎉 Your 10% discount code is on its way!');
  input.value = '';
}

// Enter key on email input
document.addEventListener('DOMContentLoaded', () => {
  const emailInput = document.getElementById('emailInput');
  if (emailInput) {
    emailInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') handleEmail();
    });
  }
});


// ── 14. HERO SECTION BUTTONS ─────────────────────────
// "Shop Now" → smooth scroll to trending/bestsellers
// "View Collection" → smooth scroll to collections

document.addEventListener('DOMContentLoaded', () => {
  const shopNowBtn       = document.querySelector('.btn-primary');
  const viewCollectionBtn = document.querySelector('.btn-outline');

  if (shopNowBtn) {
    shopNowBtn.addEventListener('click', e => {
      e.preventDefault();
      smoothScrollTo('.trending-section');
    });
  }

  if (viewCollectionBtn) {
    viewCollectionBtn.addEventListener('click', e => {
      e.preventDefault();
      smoothScrollTo('.explore-section');
    });
  }
});


// ── 15. SMOOTH SCROLL HELPER ─────────────────────────
function smoothScrollTo(selector) {
  const target    = document.querySelector(selector);
  const navHeight = document.querySelector('nav').offsetHeight;
  if (!target) return;

  const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
  window.scrollTo({ top, behavior: 'smooth' });
}

// All anchor links with href="#something"
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href   = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    smoothScrollTo(href);
  });
});


// ── 16. SCROLL REVEAL ANIMATION ──────────────────────
function initReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const siblings = [...entry.target.parentElement.children];
        const delay    = siblings.indexOf(entry.target) * 80;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
}


// ── 17. FOOTER YEAR ──────────────────────────────────
// Starts from NEXT year (2027) and auto-increments every year

document.getElementById("year")
.textContent = new Date().getFullYear();


// ── 18. INIT ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  updateCartUI();

  // Hide badge on load
  const cartCountEl = document.getElementById('cartCount');
  if (cartCountEl) cartCountEl.style.display = 'none';
});