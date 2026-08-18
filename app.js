const products = [
  {
    id: 1,
    name: "Kit Social Media Elegance",
    category: "Social Media",
    price: 29.90,
    description: "Pacote de posts elegantes para lançamentos, promoções e posicionamento de marca.",
    formats: ["12 posts", "1080×1350", "Canva Free"],
    artTitle: "Nova\ncoleção",
    artCaption: "Conteúdo elegante para sua marca",
    artLabel: "SOCIAL MEDIA",
    bg: "#efdde8",
    artBg: "#f7eef3",
    artText: "#40323a",
    canvaUrl: "https://www.canva.com/"
  },
  {
    id: 2,
    name: "Convite Casamento Minimal",
    category: "Convites",
    price: 24.90,
    description: "Convite digital minimalista com espaço para nomes, data, local e confirmação de presença.",
    formats: ["Convite digital", "1080×1920", "Editável"],
    artTitle: "Marina\n& Gabriel",
    artCaption: "18 · 10 · 2026",
    artLabel: "SAVE THE DATE",
    bg: "#dfe7db",
    artBg: "#f6f4ee",
    artText: "#344036",
    canvaUrl: "https://www.canva.com/"
  },
  {
    id: 3,
    name: "Pack Nail Designer Premium",
    category: "Beleza",
    price: 32.90,
    description: "Artes para divulgar agenda, procedimentos, resultados e chamadas para atendimento.",
    formats: ["15 artes", "Feed + Story", "Editável"],
    artTitle: "Agenda\naberta",
    artCaption: "Reserve seu horário",
    artLabel: "BEAUTY STUDIO",
    bg: "#f2e8bc",
    artBg: "#fff8da",
    artText: "#443d25",
    canvaUrl: "https://www.canva.com/"
  },
  {
    id: 4,
    name: "Cardápio Café Contemporâneo",
    category: "Gastronomia",
    price: 27.90,
    description: "Cardápio moderno para cafés, docerias, lanchonetes e pequenos restaurantes.",
    formats: ["2 páginas", "A4", "Canva Free"],
    artTitle: "Menu\nda casa",
    artCaption: "Café · Brunch · Doces",
    artLabel: "CAFÉ & BISTRÔ",
    bg: "#e9d5c7",
    artBg: "#f8eee8",
    artText: "#4b382e",
    canvaUrl: "https://www.canva.com/"
  },
  {
    id: 5,
    name: "Kit Imobiliária Essencial",
    category: "Negócios",
    price: 39.90,
    description: "Templates para imóveis à venda, lançamentos, visitas e apresentação de oportunidades.",
    formats: ["18 artes", "Feed + Story", "Editável"],
    artTitle: "Seu novo\nendereço",
    artCaption: "Imóveis selecionados",
    artLabel: "IMOBILIÁRIA",
    bg: "#d9e5e9",
    artBg: "#edf5f6",
    artText: "#263d43",
    canvaUrl: "https://www.canva.com/"
  },
  {
    id: 6,
    name: "Convite Infantil Safari",
    category: "Convites",
    price: 19.90,
    description: "Convite infantil delicado, ideal para aniversários com tema safari e natureza.",
    formats: ["Convite digital", "Story", "Editável"],
    artTitle: "Theo\nfaz 2",
    artCaption: "Você é nosso convidado",
    artLabel: "SAFARI PARTY",
    bg: "#dce6c9",
    artBg: "#f2f6e8",
    artText: "#435039",
    canvaUrl: "https://www.canva.com/"
  },
  {
    id: 7,
    name: "Posts Psicologia Acolhedora",
    category: "Profissionais",
    price: 34.90,
    description: "Conteúdos visuais para psicólogos e terapeutas com estética acolhedora e profissional.",
    formats: ["20 posts", "1080×1350", "Editável"],
    artTitle: "Cuidar de si\ntambém é prioridade",
    artCaption: "Conteúdo profissional",
    artLabel: "PSICOLOGIA",
    bg: "#e4ddea",
    artBg: "#f5f0f8",
    artText: "#453b4e",
    canvaUrl: "https://www.canva.com/"
  },
  {
    id: 8,
    name: "Promoções Loja Feminina",
    category: "Social Media",
    price: 22.90,
    description: "Pack para divulgar coleção, descontos, novidades e chamadas de venda para lojas de moda.",
    formats: ["10 posts", "Feed", "Canva Free"],
    artTitle: "Sale\nweek",
    artCaption: "Até 40% OFF",
    artLabel: "FASHION STORE",
    bg: "#ead9d3",
    artBg: "#f8eeeb",
    artText: "#4b3530",
    canvaUrl: "https://www.canva.com/"
  }
];

const state = {
  category: "Todos",
  search: "",
  cart: JSON.parse(localStorage.getItem("studioEditaCart") || "[]"),
  activeProduct: null
};

const el = {
  productGrid: document.getElementById("productGrid"),
  filters: document.getElementById("filters"),
  searchInput: document.getElementById("searchInput"),
  emptyState: document.getElementById("emptyState"),
  cartCount: document.getElementById("cartCount"),
  cartDrawer: document.getElementById("cartDrawer"),
  overlay: document.getElementById("overlay"),
  cartItems: document.getElementById("cartItems"),
  cartEmpty: document.getElementById("cartEmpty"),
  cartFooter: document.getElementById("cartFooter"),
  cartTotal: document.getElementById("cartTotal"),
  productModal: document.getElementById("productModal"),
  checkoutModal: document.getElementById("checkoutModal"),
  successModal: document.getElementById("successModal")
};

function brl(value) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

function artMarkup(product) {
  return `
    <div class="product-art" style="background:${product.artBg}; --artText:${product.artText}; color:${product.artText}">
      <small>${product.artLabel}</small>
      <strong>${product.artTitle.replaceAll("\n", "<br>")}</strong>
      <span>${product.artCaption}</span>
    </div>`;
}

function renderFilters() {
  const categories = ["Todos", ...new Set(products.map(p => p.category))];
  el.filters.innerHTML = categories.map(category => `
    <button class="filter-btn ${state.category === category ? "active" : ""}" data-category="${category}" type="button">${category}</button>
  `).join("");
}

function renderProducts() {
  const term = state.search.trim().toLowerCase();
  const filtered = products.filter(product => {
    const categoryMatch = state.category === "Todos" || product.category === state.category;
    const searchMatch = !term || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(term);
    return categoryMatch && searchMatch;
  });

  el.emptyState.hidden = filtered.length > 0;
  el.productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-thumb" data-view-product="${product.id}" style="background:${product.bg}" tabindex="0" role="button" aria-label="Ver ${product.name}">
        ${artMarkup(product)}
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <div class="product-topline">
          <h3 class="product-name">${product.name}</h3>
          <span class="product-price-small">${brl(product.price)}</span>
        </div>
        <div class="product-actions">
          <button class="btn btn-secondary" data-view-product="${product.id}" type="button">Ver detalhes</button>
          <button class="btn btn-primary" data-add-product="${product.id}" type="button">Adicionar</button>
        </div>
      </div>
    </article>
  `).join("");
}

function saveCart() {
  localStorage.setItem("studioEditaCart", JSON.stringify(state.cart));
}

function addToCart(id) {
  if (!state.cart.includes(id)) state.cart.push(id);
  saveCart();
  renderCart();
  openCart();
}

function removeFromCart(id) {
  state.cart = state.cart.filter(item => item !== id);
  saveCart();
  renderCart();
}

function cartProducts() {
  return state.cart.map(id => products.find(p => p.id === id)).filter(Boolean);
}

function renderCart() {
  const items = cartProducts();
  el.cartCount.textContent = items.length;
  el.cartEmpty.hidden = items.length > 0;
  el.cartFooter.hidden = items.length === 0;
  el.cartItems.innerHTML = items.map(product => `
    <div class="cart-row">
      <div class="cart-mini-art" style="background:${product.bg}; color:${product.artText}">${product.artTitle.replaceAll("\n", " ")}</div>
      <div><h4>${product.name}</h4><span>${brl(product.price)}</span></div>
      <button class="remove-item" data-remove-product="${product.id}" type="button">Remover</button>
    </div>
  `).join("");
  const total = items.reduce((sum, item) => sum + item.price, 0);
  el.cartTotal.textContent = brl(total);
}

function showOverlay() {
  el.overlay.hidden = false;
  document.body.classList.add("modal-open");
}

function hideOverlayIfClear() {
  const anyOpen = document.querySelector(".modal.open") || el.cartDrawer.classList.contains("open");
  if (!anyOpen) {
    el.overlay.hidden = true;
    document.body.classList.remove("modal-open");
  }
}

function openCart() {
  closeAllModals();
  showOverlay();
  el.cartDrawer.classList.add("open");
  el.cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  el.cartDrawer.classList.remove("open");
  el.cartDrawer.setAttribute("aria-hidden", "true");
  setTimeout(hideOverlayIfClear, 250);
}

function openProduct(id) {
  closeCart();
  const product = products.find(p => p.id === id);
  if (!product) return;
  state.activeProduct = product;
  document.getElementById("productModalImage").style.background = product.bg;
  document.getElementById("productModalImage").innerHTML = artMarkup(product);
  document.getElementById("productModalCategory").textContent = product.category;
  document.getElementById("productModalTitle").textContent = product.name;
  document.getElementById("productModalDescription").textContent = product.description;
  document.getElementById("productModalMeta").innerHTML = product.formats.map(item => `<span>${item}</span>`).join("");
  document.getElementById("productModalPrice").textContent = brl(product.price);
  document.getElementById("productModalAdd").dataset.id = product.id;
  openModal(el.productModal);
}

function openModal(modal) {
  closeAllModals();
  showOverlay();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeAllModals() {
  document.querySelectorAll(".modal.open").forEach(modal => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  });
  setTimeout(hideOverlayIfClear, 220);
}

function openCheckout() {
  const items = cartProducts();
  if (!items.length) return;
  closeCart();
  const total = items.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("checkoutSummary").innerHTML = [
    ...items.map(item => `<div><span>${item.name}</span><strong>${brl(item.price)}</strong></div>`),
    `<div class="summary-total"><span>Total</span><strong>${brl(total)}</strong></div>`
  ].join("");
  openModal(el.checkoutModal);
}

function completeCheckout(event) {
  event.preventDefault();
  const items = cartProducts();
  document.getElementById("downloadLinks").innerHTML = items.map(product => `
    <div class="download-link">
      <div><strong>${product.name}</strong><span>Template editável no Canva</span></div>
      <a href="${product.canvaUrl}" target="_blank" rel="noopener">Abrir no Canva →</a>
    </div>
  `).join("");
  state.cart = [];
  saveCart();
  renderCart();
  event.currentTarget.reset();
  openModal(el.successModal);
}

el.filters.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  renderFilters();
  renderProducts();
});

el.searchInput.addEventListener("input", event => {
  state.search = event.target.value;
  renderProducts();
});

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add-product]");
  if (addButton) addToCart(Number(addButton.dataset.addProduct));

  const viewButton = event.target.closest("[data-view-product]");
  if (viewButton) openProduct(Number(viewButton.dataset.viewProduct));

  const removeButton = event.target.closest("[data-remove-product]");
  if (removeButton) removeFromCart(Number(removeButton.dataset.removeProduct));

  if (event.target.closest("[data-close-modal]")) closeAllModals();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeAllModals();
    closeCart();
  }
  const target = event.target.closest("[data-view-product]");
  if (target && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openProduct(Number(target.dataset.viewProduct));
  }
});

document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("checkoutButton").addEventListener("click", openCheckout);
document.getElementById("checkoutForm").addEventListener("submit", completeCheckout);
document.getElementById("productModalAdd").addEventListener("click", event => {
  addToCart(Number(event.currentTarget.dataset.id));
});
el.overlay.addEventListener("click", () => {
  closeAllModals();
  closeCart();
});

renderFilters();
renderProducts();
renderCart();
