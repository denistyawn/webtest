const products = [
  {
    id: 1,
    name: "Oversized Hoodie Urban",
    category: "Unisex",
    price: 289000,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Basic Tee Premium Cotton",
    category: "Pria",
    price: 129000,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Celana Chino Slim Fit",
    category: "Pria",
    price: 219000,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Dress Floral Elegant",
    category: "Wanita",
    price: 329000,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Blazer Minimalist Cream",
    category: "Wanita",
    price: 399000,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "Kemeja Linen Smart Casual",
    category: "Pria",
    price: 259000,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80",
  },
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const resultInfo = document.getElementById("resultInfo");
const cartCount = document.getElementById("cartCount");
const openCart = document.getElementById("openCart");

let cartTotal = 0;

function formatRupiah(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

function sortProducts(items, sortBy) {
  if (sortBy === "price-asc") {
    return [...items].sort((a, b) => a.price - b.price);
  }

  if (sortBy === "price-desc") {
    return [...items].sort((a, b) => b.price - a.price);
  }

  return [...items].sort((a, b) => b.rating - a.rating);
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const sortBy = sortFilter.value;

  const filteredProducts = products.filter((product) => {
    const matchCategory = category === "all" || product.category === category;
    const matchText = product.name.toLowerCase().includes(query);

    return matchCategory && matchText;
  });

  const sortedProducts = sortProducts(filteredProducts, sortBy);

  productGrid.innerHTML = "";

  if (sortedProducts.length === 0) {
    productGrid.innerHTML = `
      <div class="empty-state">
        <p>Produk tidak ditemukan. Coba kata kunci atau kategori lain.</p>
      </div>
    `;
  } else {
    sortedProducts.forEach((product) => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <div class="product-info">
          <div class="product-meta">
            <span class="badge">${product.category}</span>
            <small class="rating">⭐ ${product.rating}</small>
          </div>
          <h3>${product.name}</h3>
          <p class="price">${formatRupiah(product.price)}</p>
          <button class="btn btn-secondary" data-id="${product.id}">Tambah ke Keranjang</button>
        </div>
      `;
      productGrid.appendChild(card);
    });
  }

  resultInfo.textContent = `Menampilkan ${sortedProducts.length} dari ${products.length} produk.`;
}

function addToCart() {
  cartTotal += 1;
  cartCount.textContent = String(cartTotal);
}

productGrid.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const productId = target.dataset.id;
  if (!productId) {
    return;
  }

  addToCart();
  target.textContent = "Ditambahkan ✓";
  setTimeout(() => {
    target.textContent = "Tambah ke Keranjang";
  }, 1200);
});

[searchInput, categoryFilter, sortFilter].forEach((inputElement) => {
  inputElement.addEventListener("input", renderProducts);
  inputElement.addEventListener("change", renderProducts);
});

openCart.addEventListener("click", () => {
  alert(`Total item di keranjang: ${cartTotal}`);
});

const copyPromoButton = document.getElementById("copyPromo");
const promoStatus = document.getElementById("promoStatus");

copyPromoButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("FASHIONNEW");
    promoStatus.textContent = "Kode promo berhasil disalin!";
  } catch {
    promoStatus.textContent = "Gagal menyalin otomatis, gunakan kode: FASHIONNEW";
  }
});

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get("nama");

  formStatus.textContent = `Terima kasih, ${name}! Pesanmu sudah kami terima.`;
  contactForm.reset();
});

const ctaShop = document.getElementById("ctaShop");
ctaShop.addEventListener("click", () => {
  document.getElementById("produk").scrollIntoView({ behavior: "smooth" });
});

renderProducts();
