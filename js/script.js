const STORE = {
  businessName: "Kicks Hub",
  whatsappNumber: "2348034953157",
  phoneDisplay: "+234 803 495 3157",
  currency: "NGN",
  featuredLimit: 6
};

let revealObserver;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const REVEAL_SELECTOR = [
  ".section-heading",
  ".filters",
  ".product-card",
  ".about-grid > *",
  ".cta-banner",
  ".contact-layout > *",
  ".product-layout > *",
  ".footer-grid > *",
  ".empty-state"
].join(", ");

const PRODUCTS = [
  {
    id: "urban-flare",
    name: "Urban Flare Sneakers",
    category: "sneakers",
    price: 42000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    description: "A bold everyday sneaker with a lightweight sole, soft lining, and standout color blocking for easy street styling."
  },
  {
    id: "mono-drift",
    name: "Mono Drift Trainers",
    category: "sneakers",
    price: 38500,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80",
    description: "Clean monochrome trainers made for versatile outfits, all-day comfort, and effortless movement."
  },
  {
    id: "coastline-slide",
    name: "Coastline Comfort Slides",
    category: "slides",
    price: 18500,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80",
    description: "Minimal slides with a cushioned footbed and modern finish, perfect for relaxed days and quick outings."
  },
  {
    id: "amber-strap",
    name: "Amber Strap Sandals",
    category: "sandals",
    price: 23500,
    image: "https://images.unsplash.com/photo-1608256246200-53e8b47b2f80?auto=format&fit=crop&w=900&q=80",
    description: "Open sandals with secure straps and a sleek finish that pair well with warm-weather casual looks."
  },
  {
    id: "city-lounge",
    name: "City Lounge Casuals",
    category: "casual",
    price: 31000,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80",
    description: "A polished casual shoe built for comfort, weekend plans, and easy transitions from day to night."
  },
  {
    id: "rise-knit",
    name: "Rise Knit Runners",
    category: "sneakers",
    price: 44500,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80",
    description: "Breathable knit runners with a sporty silhouette and responsive sole for flexible everyday wear."
  },
  {
    id: "nova-cloud",
    name: "Nova Cloud Slides",
    category: "slides",
    price: 19500,
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=80",
    description: "Soft-touch slides designed for comfort at home, around town, and everywhere in between."
  },
  {
    id: "sahara-step",
    name: "Sahara Step Sandals",
    category: "sandals",
    price: 24800,
    image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&w=900&q=80",
    description: "Structured sandals with clean lines and a supportive base for easy, breathable daily wear."
  },
  {
    id: "metro-flex",
    name: "Metro Flex Casual Shoes",
    category: "casual",
    price: 33500,
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80",
    description: "Smart-casual shoes with a refined look, soft comfort, and versatile styling for work or play."
  },
  {
    id: "pulse-edge",
    name: "Pulse Edge Sneakers",
    category: "sneakers",
    price: 46800,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80",
    description: "Statement sneakers with layered textures and a sleek profile made for standout everyday looks."
  },
  {
    id: "harbor-walk",
    name: "Harbor Walk Sandals",
    category: "sandals",
    price: 22800,
    image: "https://images.unsplash.com/photo-1608666634759-4376010f863d?auto=format&fit=crop&w=900&q=80",
    description: "Relaxed sandals with sturdy straps and a clean silhouette for easy movement and effortless style."
  },
  {
    id: "frame-low",
    name: "Frame Low Casual Sneakers",
    category: "casual",
    price: 36000,
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=80",
    description: "A low-profile casual pair that blends fashion detail with everyday comfort and easy outfit pairing."
  }
];

const currencyFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: STORE.currency,
  maximumFractionDigits: 0
});

function formatPrice(price) {
  return currencyFormatter.format(price);
}

function getProductById(id) {
  return PRODUCTS.find((product) => product.id === id);
}

function getProductLink(id) {
  return `product.html?id=${encodeURIComponent(id)}`;
}

function createProductCard(product) {
  return `
    <article class="product-card">
      <a href="${getProductLink(product.id)}" aria-label="View details for ${product.name}">
        <div class="product-card-image">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-card-body">
          <span class="product-category">${product.category}</span>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-meta">
            <span class="price">${formatPrice(product.price)}</span>
            <span class="small-button">View Details <i class="fa-solid fa-arrow-right"></i></span>
          </div>
        </div>
      </a>
    </article>
  `;
}

function renderFeaturedProducts() {
  const container = document.querySelector("#featuredProducts");
  if (!container) return;

  container.innerHTML = PRODUCTS.slice(0, STORE.featuredLimit)
    .map(createProductCard)
    .join("");

  prepareRevealElements(container);
}

function renderShopProducts(filter = "all") {
  const container = document.querySelector("#shopGrid");
  if (!container) return;

  const filteredProducts = filter === "all"
    ? PRODUCTS
    : PRODUCTS.filter((product) => product.category === filter);

  if (!filteredProducts.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>No products found</h3>
        <p>Try another category to explore more styles from Kicks Hub.</p>
      </div>
    `;
    prepareRevealElements(container);
    return;
  }

  container.innerHTML = filteredProducts.map(createProductCard).join("");
  prepareRevealElements(container);
}

function initShopFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  if (!buttons.length) return;

  renderShopProducts();

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      renderShopProducts(button.dataset.filter);
    });
  });
}

function createWhatsAppLink(product) {
  const link = window.location.href;
  const message = `Hello I want to order this product:\n\nName: ${product.name}\nPrice: ${formatPrice(product.price)}\nLink: ${link}`;
  return `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function renderProductDetails() {
  const container = document.querySelector("#productView");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");
  const product = getProductById(productId);

  if (!product) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>Product not found</h2>
        <p>The product you are looking for is unavailable or the link is incomplete.</p>
        <div class="order-actions">
          <a class="button button-primary" href="shop.html">Back to Shop</a>
        </div>
      </div>
    `;
    return;
  }

  document.title = `${product.name} | ${STORE.businessName}`;

  container.innerHTML = `
    <div class="product-layout">
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-details">
        <span class="product-category">${product.category}</span>
        <h2>${product.name}</h2>
        <p class="price">${formatPrice(product.price)}</p>
        <p class="product-description">${product.description}</p>
        <div class="product-highlights">
          <article><i class="fa-solid fa-circle-check"></i><span>Clean, fashion-forward finish</span></article>
          <article><i class="fa-solid fa-circle-check"></i><span>Comfort-focused for daily wear</span></article>
          <article><i class="fa-solid fa-circle-check"></i><span>Order directly on WhatsApp in one tap</span></article>
        </div>
        <div class="order-actions">
          <a class="button button-primary" href="${createWhatsAppLink(product)}" target="_blank" rel="noreferrer">
            <i class="fa-brands fa-whatsapp"></i>
            Order on WhatsApp
          </a>
          <a class="button button-secondary" href="shop.html">Continue Shopping</a>
        </div>
      </div>
    </div>
  `;

  prepareRevealElements(container);
}

function updateContactLinks() {
  document.querySelectorAll("[data-business-phone]").forEach((element) => {
    element.textContent = STORE.phoneDisplay;
  });

  document.querySelectorAll("[data-business-call]").forEach((element) => {
    element.href = `tel:+${STORE.whatsappNumber}`;
  });

  document.querySelectorAll("[data-whatsapp-link]").forEach((element) => {
    const message = encodeURIComponent(`Hello ${STORE.businessName}, I would like to place an order.`);
    element.href = `https://wa.me/${STORE.whatsappNumber}?text=${message}`;
  });
}

function initContactForm() {
  const form = document.querySelector("#contactForm");
  const status = document.querySelector("#formStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = new FormData(form).get("name");
    status.textContent = `Thanks ${name}. Your message has been noted. Please continue on WhatsApp or phone for a faster response.`;
    form.reset();
  });
}

function setYear() {
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
}

function setProductCount() {
  document.querySelectorAll("[data-product-count]").forEach((element) => {
    element.textContent = PRODUCTS.length;
  });
}

function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

function prepareRevealElements(root = document) {
  const elements = root.querySelectorAll(REVEAL_SELECTOR);
  if (!elements.length) return;

  elements.forEach((element, index) => {
    if (element.classList.contains("reveal")) return;

    element.classList.add("reveal");
    element.style.setProperty("--reveal-delay", `${Math.min(index * 80, 280)}ms`);

    if (prefersReducedMotion.matches) {
      element.classList.add("is-visible");
      return;
    }

    if (revealObserver) {
      revealObserver.observe(element);
    }
  });
}

function initScrollAnimations() {
  prepareRevealElements();

  if (prefersReducedMotion.matches) return;

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  }, {
    threshold: 0.14,
    rootMargin: "0px 0px -40px 0px"
  });

  document.querySelectorAll(".reveal").forEach((element) => {
    revealObserver.observe(element);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setYear();
  setProductCount();
  initMobileNav();
  updateContactLinks();
  renderFeaturedProducts();
  initShopFilters();
  renderProductDetails();
  initContactForm();
  initScrollAnimations();
});
