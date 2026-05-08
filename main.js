/* ============================================================
   ELEKIT — MAIN.JS
   ============================================================ */

// ── PRODUCT DATA ──────────────────────────────────────────────
const products = [
  {
    id: 1,
    name: "SynthWave MK-1",
    desc: "8-bit synthesizer with 4-voice polyphony.",
    price: 49,
    level: "beginner",
    parts: 47,
    hours: "3–5 hrs",
    emoji: "🎛️",
    color: "#f5c800",
    bgColor: "#0a0a0a",
    isNew: true,
    isFeatured: true,
  },
  {
    id: 2,
    name: "FM Radio Kit",
    desc: "Build a working FM radio that actually picks up stations.",
    price: 34,
    level: "beginner",
    parts: 32,
    hours: "2–3 hrs",
    emoji: "📻",
    color: "#1a5ef5",
    bgColor: "#e8f0ff",
  },
  {
    id: 3,
    name: "Nixie Clock",
    desc: "Vintage Nixie tube clock. Seriously stunning.",
    price: 89,
    level: "intermediate",
    parts: 124,
    hours: "6–8 hrs",
    emoji: "🕐",
    color: "#f56a00",
    bgColor: "#fff3ea",
    isNew: true,
  },
  {
    id: 4,
    name: "LED Cube 4×4",
    desc: "64 LEDs in a 3D matrix. Program your own animations.",
    price: 42,
    level: "intermediate",
    parts: 78,
    hours: "5–7 hrs",
    emoji: "🟦",
    color: "#00c46a",
    bgColor: "#e6fff4",
  },
  {
    id: 5,
    name: "Retro Pong",
    desc: "Playable Pong game on an OLED, from scratch.",
    price: 55,
    level: "intermediate",
    parts: 61,
    hours: "4–6 hrs",
    emoji: "🕹️",
    color: "#e63b2e",
    bgColor: "#fff0ef",
  },
  {
    id: 6,
    name: "Theremin Kit",
    desc: "Capacitive proximity sensor turns thin air into music.",
    price: 38,
    level: "beginner",
    parts: 29,
    hours: "2–4 hrs",
    emoji: "🎵",
    color: "#9b59b6",
    bgColor: "#f5e6ff",
  },
  {
    id: 7,
    name: "VU Meter",
    desc: "Analog audio visualizer. 20 LEDs dancing to sound.",
    price: 26,
    level: "beginner",
    parts: 22,
    hours: "1–2 hrs",
    emoji: "📊",
    color: "#f5c800",
    bgColor: "#fffbe6",
  },
  {
    id: 8,
    name: "Laser Harp",
    desc: "Break laser beams to play notes. Yes, really.",
    price: 110,
    level: "advanced",
    parts: 190,
    hours: "10–14 hrs",
    emoji: "🌟",
    color: "#e63b2e",
    bgColor: "#fff0ef",
    isNew: true,
  },
];

// ── CART STATE ─────────────────────────────────────────────────
let cart = [];

// ── DOM REFS ──────────────────────────────────────────────────
const productGrid = document.getElementById('productGrid');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartBody = document.getElementById('cartBody');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.querySelector('.cart-count');
const toast = document.getElementById('toast');
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

// ── RENDER PRODUCTS ───────────────────────────────────────────
function renderProducts(filter = 'all') {
  productGrid.innerHTML = '';

  const filtered = filter === 'all' ? products : products.filter(p => p.level === filter);

  filtered.forEach((product, i) => {
    const card = document.createElement('div');
    const isFeaturedLarge = product.isFeatured && filter === 'all' && i === 0;

    card.className = `product-card reveal reveal-delay-${(i % 4) + 1}${isFeaturedLarge ? ' product-card--featured-large' : ''}`;
    card.dataset.level = product.level;

    const tags = `
      <span class="tag tag--${product.level}">${product.level}</span>
      ${product.isNew ? '<span class="tag tag--new">New</span>' : ''}
    `;

    if (isFeaturedLarge) {
      card.innerHTML = `
        <div class="product-card__image" style="background: ${product.bgColor}">
          <canvas class="product-card__canvas" data-emoji="${product.emoji}" data-color="${product.color}" width="400" height="400"></canvas>
        </div>
        <div class="product-card__right">
          <div class="product-card__body">
            <div class="product-card__tags">${tags}</div>
            <div class="product-card__name">${product.name}</div>
            <div class="product-card__meta">${product.parts} parts · ${product.hours}</div>
            <p style="font-size:14px;line-height:1.6;color:var(--gray-600);margin-top:4px;">${product.desc}</p>
          </div>
          <div class="product-card__footer">
            <span class="product-card__price">$${product.price}</span>
            <button class="product-card__add btn--primary btn" data-id="${product.id}" style="border-radius:4px;padding:10px 20px;font-size:11px;">
              Add to Cart
            </button>
          </div>
        </div>
      `;
    } else {
      card.innerHTML = `
        <div class="product-card__image" style="background: ${product.bgColor}">
          <canvas class="product-card__canvas" data-emoji="${product.emoji}" data-color="${product.color}" width="300" height="300"></canvas>
        </div>
        <div class="product-card__body">
          <div class="product-card__tags">${tags}</div>
          <div class="product-card__name">${product.name}</div>
          <div class="product-card__meta">${product.parts} parts · ${product.hours}</div>
        </div>
        <div class="product-card__footer">
          <span class="product-card__price">$${product.price}</span>
          <button class="product-card__add" data-id="${product.id}" aria-label="Add to cart">+</button>
        </div>
      `;
    }

    card.querySelector('.product-card__add').addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(product.id);
    });

    productGrid.appendChild(card);
    drawProductCanvas(card.querySelector('canvas'), product);
  });

  // trigger reveal
  setTimeout(() => {
    productGrid.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  }, 50);
}

// ── CANVAS PRODUCT ART ────────────────────────────────────────
function drawProductCanvas(canvas, product) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  // PCB-style grid background
  ctx.fillStyle = product.bgColor;
  ctx.fillRect(0, 0, w, h);

  // Draw subtle circuit grid
  ctx.strokeStyle = product.color + '22';
  ctx.lineWidth = 1;
  const spacing = 28;
  for (let x = 0; x < w; x += spacing) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = 0; y < h; y += spacing) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  // Draw circuit traces
  ctx.strokeStyle = product.color + '55';
  ctx.lineWidth = 2;
  const traces = generateTraces(w, h, spacing);
  traces.forEach(trace => {
    ctx.beginPath();
    ctx.moveTo(trace[0].x, trace[0].y);
    trace.forEach(pt => ctx.lineTo(pt.x, pt.y));
    ctx.stroke();
  });

  // Draw component pads
  ctx.fillStyle = product.color + 'aa';
  traces.forEach(trace => {
    trace.forEach(pt => {
      if (Math.random() > 0.7) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  });

  // Center emoji
  const fontSize = w * 0.22;
  ctx.font = `${fontSize}px serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(product.emoji, w / 2, h / 2);

  // Subtle vignette overlay
  const gradient = ctx.createRadialGradient(w/2, h/2, w*0.2, w/2, h/2, w*0.7);
  gradient.addColorStop(0, 'transparent');
  gradient.addColorStop(1, 'rgba(0,0,0,0.06)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
}

function generateTraces(w, h, spacing) {
  const traces = [];
  const numTraces = 6;
  for (let i = 0; i < numTraces; i++) {
    const trace = [];
    let x = Math.round((Math.random() * w) / spacing) * spacing;
    let y = Math.round((Math.random() * h) / spacing) * spacing;
    const steps = 4 + Math.floor(Math.random() * 5);
    for (let j = 0; j < steps; j++) {
      trace.push({ x, y });
      const dir = Math.floor(Math.random() * 4);
      if (dir === 0) x = Math.min(w, x + spacing * (1 + Math.floor(Math.random() * 3)));
      else if (dir === 1) x = Math.max(0, x - spacing * (1 + Math.floor(Math.random() * 3)));
      else if (dir === 2) y = Math.min(h, y + spacing * (1 + Math.floor(Math.random() * 3)));
      else y = Math.max(0, y - spacing * (1 + Math.floor(Math.random() * 3)));
    }
    traces.push(trace);
  }
  return traces;
}

// ── HERO CIRCUIT ART ──────────────────────────────────────────
function drawHeroCircuit() {
  const container = document.getElementById('circuitArt');
  if (!container) return;

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 260 260');
  svg.setAttribute('width', '260');
  svg.setAttribute('height', '260');
  svg.style.opacity = '0.6';

  const spacing = 26;
  const cols = Math.floor(260 / spacing);
  const rows = Math.floor(260 / spacing);

  // Grid lines
  for (let c = 0; c <= cols; c++) {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', c * spacing); line.setAttribute('y1', 0);
    line.setAttribute('x2', c * spacing); line.setAttribute('y2', 260);
    line.setAttribute('stroke', '#ffffff20'); line.setAttribute('stroke-width', '0.5');
    svg.appendChild(line);
  }
  for (let r = 0; r <= rows; r++) {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', 0); line.setAttribute('y1', r * spacing);
    line.setAttribute('x2', 260); line.setAttribute('y2', r * spacing);
    line.setAttribute('stroke', '#ffffff20'); line.setAttribute('stroke-width', '0.5');
    svg.appendChild(line);
  }

  // Circuit traces
  const traceColors = ['#f5c800', '#1a5ef5', '#00c46a', '#e63b2e', '#ffffff'];
  for (let i = 0; i < 8; i++) {
    const color = traceColors[i % traceColors.length];
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    const points = [];
    let x = Math.round(Math.random() * cols) * spacing;
    let y = Math.round(Math.random() * rows) * spacing;
    for (let j = 0; j < 6; j++) {
      points.push(`${x},${y}`);
      if (Math.random() > 0.5) x = Math.min(260, Math.max(0, x + spacing * (Math.random() > 0.5 ? 2 : -2)));
      else y = Math.min(260, Math.max(0, y + spacing * (Math.random() > 0.5 ? 2 : -2)));
    }
    path.setAttribute('points', points.join(' '));
    path.setAttribute('stroke', color);
    path.setAttribute('stroke-width', '1.5');
    path.setAttribute('fill', 'none');
    path.setAttribute('opacity', '0.7');
    svg.appendChild(path);

    // Pads
    points.forEach((pt, pi) => {
      if (pi === 0 || pi === points.length - 1 || Math.random() > 0.6) {
        const [px, py] = pt.split(',').map(Number);
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', px); circle.setAttribute('cy', py);
        circle.setAttribute('r', '3.5');
        circle.setAttribute('fill', color);
        circle.setAttribute('opacity', '0.8');
        svg.appendChild(circle);
      }
    });
  }

  // Center component (IC chip shape)
  const chip = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  chip.setAttribute('x', '100'); chip.setAttribute('y', '100');
  chip.setAttribute('width', '60'); chip.setAttribute('height', '60');
  chip.setAttribute('rx', '4');
  chip.setAttribute('fill', 'none');
  chip.setAttribute('stroke', '#f5c800');
  chip.setAttribute('stroke-width', '2');
  svg.appendChild(chip);

  const chipInner = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  chipInner.setAttribute('x', '112'); chipInner.setAttribute('y', '112');
  chipInner.setAttribute('width', '36'); chipInner.setAttribute('height', '36');
  chipInner.setAttribute('rx', '2');
  chipInner.setAttribute('fill', '#f5c80030');
  chipInner.setAttribute('stroke', '#f5c800');
  chipInner.setAttribute('stroke-width', '1');
  svg.appendChild(chipInner);

  container.appendChild(svg);
}

// ── FILTER TABS ───────────────────────────────────────────────
document.getElementById('filterTabs').addEventListener('click', (e) => {
  if (!e.target.classList.contains('filter-tab')) return;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  e.target.classList.add('active');
  renderProducts(e.target.dataset.filter);
});

// ── CART ───────────────────────────────────────────────────────
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`${product.emoji} ${product.name} added to cart`);
  openCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    cartEmpty.style.display = 'flex';
    cartItems.style.display = 'none';
    cartFooter.style.display = 'none';
  } else {
    cartEmpty.style.display = 'none';
    cartItems.style.display = 'block';
    cartFooter.style.display = 'flex';

    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item__img">${item.emoji}</div>
        <div class="cart-item__info">
          <div class="cart-item__name">${item.name}</div>
          <div class="cart-item__price">$${item.price} × ${item.qty}</div>
        </div>
        <button class="cart-item__remove" onclick="removeFromCart(${item.id})">×</button>
      </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    cartTotal.textContent = `$${total}`;
  }
}

function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('visible');
  document.body.style.overflow = '';
}

cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
document.querySelector('.nav__cta').addEventListener('click', (e) => {
  e.preventDefault();
  openCart();
});

// ── TOAST ─────────────────────────────────────────────────────
let toastTimeout;
function showToast(message) {
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add('visible');
  toastTimeout = setTimeout(() => toast.classList.remove('visible'), 3000);
}

// ── NAV SCROLL ────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ── HAMBURGER ─────────────────────────────────────────────────
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

window.closeMobileMenu = function () {
  mobileMenu.classList.remove('open');
};

// ── SCROLL REVEAL ────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

function observeRevealElements() {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

// ── NEWSLETTER FORM ───────────────────────────────────────────
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = e.target.querySelector('input');
  showToast('✓ You\'re on the list. Watch your inbox.');
  input.value = '';
});

// ── ADD REVEAL CLASSES TO SECTIONS ───────────────────────────
function addRevealClasses() {
  const revealSelectors = [
    '.step', '.feature-card', '.about__grid-item',
    '.section-header', '.about__text', '.footer__col'
  ];
  revealSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal', `reveal-delay-${(i % 4) + 1}`);
    });
  });
}

// ── INIT ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  drawHeroCircuit();
  addRevealClasses();

  // Small delay to let DOM settle then observe
  setTimeout(observeRevealElements, 100);

  // Hero elements animate in
  const heroElements = document.querySelectorAll(
    '.hero__eyebrow, .hero__title, .hero__sub, .hero__actions, .hero__stats, .hero__right'
  );
  heroElements.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.1 + 0.1}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 0.1 + 0.1}s`;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      });
    });
  });
});
