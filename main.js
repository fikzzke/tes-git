/* ==================== DEFAULT KATALOG PRODUK (TERHUBUNG DENGAN ADMIN) ==================== */
const DEFAULT_PRODUCTS = [
  {
    id: "PRD-01",
    drop: "Drop 02",
    badge: "New",
    name: "Acid-Wash Balaclava",
    sub: "Half-Zip Pullover Hoodie",
    price: 749000,
    stock: 24,
    imgSrc: "hoodie-new-1.png",
    hue: "0deg",
    blendBlack: false,
    bgStyle: "radial-gradient(circle, #383b40 0%, #16171a 100%)",
    defaultSize: "M"
  },
  {
    id: "PRD-02",
    drop: "Drop 02",
    badge: "New",
    name: "Sculpted Elbow-Pad",
    sub: "Balloon Sleeve Hoodie",
    price: 729000,
    stock: 18,
    imgSrc: "hoodie-new-2.png",
    hue: "0deg",
    blendBlack: false,
    bgStyle: "radial-gradient(circle, #43464d 0%, #18191d 100%)",
    defaultSize: "L"
  },
  {
    id: "PRD-03",
    drop: "Drop 02",
    badge: "Limited",
    name: "Sherpa Patchwork",
    sub: "Full-Zip Contrast Hoodie",
    price: 779000,
    stock: 9,
    imgSrc: "hoodie-new-3.png",
    hue: "0deg",
    blendBlack: false,
    bgStyle: "radial-gradient(circle, #343539 0%, #141416 100%)",
    defaultSize: "M"
  },
  {
    id: "PRD-04",
    drop: "Drop 02",
    badge: "New",
    name: "Washed Rose Seam",
    sub: "Cropped Curved-Seam Hoodie",
    price: 699000,
    stock: 21,
    imgSrc: "hoodie-new-4.png",
    hue: "0deg",
    blendBlack: false,
    bgStyle: "radial-gradient(circle, #4d3138 0%, #191214 100%)",
    defaultSize: "S"
  },
  {
    id: "PRD-05",
    drop: "Drop 01",
    badge: "Best Seller",
    name: "Mauve Stone",
    sub: "Sculpted Color-Block Puff Hoodie",
    price: 649000,
    stock: 32,
    imgSrc: "hoodie.png",
    hue: "0deg",
    blendBlack: true,
    bgStyle: "radial-gradient(circle, #3f323d 0%, #18161b 100%)",
    defaultSize: "S"
  },
  {
    id: "PRD-06",
    drop: "Drop 01",
    badge: "",
    name: "Cyber Teal",
    sub: "Cyber Teal Edition Puff Hoodie",
    price: 679000,
    stock: 15,
    imgSrc: "hoodie.png",
    hue: "155deg",
    blendBlack: true,
    bgStyle: "radial-gradient(circle, #273d42 0%, #141a1c 100%)",
    defaultSize: "M"
  },
  {
    id: "PRD-07",
    drop: "Drop 01",
    badge: "",
    name: "Amber Ochre",
    sub: "Amber Ochre Edition Puff Hoodie",
    price: 649000,
    stock: 12,
    imgSrc: "hoodie.png",
    hue: "55deg",
    blendBlack: true,
    bgStyle: "radial-gradient(circle, #423928 0%, #191611 100%)",
    defaultSize: "L"
  },
  {
    id: "PRD-08",
    drop: "Drop 01",
    badge: "Limited",
    name: "Cobalt Violet",
    sub: "Cobalt Violet Edition Puff Hoodie",
    price: 699000,
    stock: 6,
    imgSrc: "hoodie.png",
    hue: "255deg",
    blendBlack: true,
    bgStyle: "radial-gradient(circle, #2e3047 0%, #14151e 100%)",
    defaultSize: "L"
  }
];

function getStoreProducts() {
  const stored = localStorage.getItem("store_products_db");
  if (!stored) {
    localStorage.setItem("store_products_db", JSON.stringify(DEFAULT_PRODUCTS));
    return [...DEFAULT_PRODUCTS];
  }
  const parsed = JSON.parse(stored);
  return parsed.map((p) => ({
    ...p,
    stock: typeof p.stock === "number" ? p.stock : 20,
    bgStyle: p.bgStyle || "radial-gradient(circle, #383b40 0%, #16171a 100%)",
    defaultSize: p.defaultSize || "L"
  }));
}

function saveStoreProducts(products) {
  localStorage.setItem("store_products_db", JSON.stringify(products));
}

function formatRupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

/* ==================== DATA HERO SLIDER ==================== */
const heroProducts = [
  {
    productId: "PRD-01",
    badge: "DROP 02 • ARTIKEL 01",
    name: "Acid-Wash Balaclava",
    title: "Acid-Wash Balaclava<br>Half-Zip Hoodie.",
    desc: "Hoodie pullover berpotongan boxy dengan penutup kepala balaclava terintegrasi, resleting setengah dada, jahitan piping kontur, dan saku samping ber-rivet logam.",
    price: "Rp 749.000",
    numericPrice: 749000,
    imgSrc: "hoodie-new-1.png",
    hue: "0deg",
    blendBlack: false
  },
  {
    productId: "PRD-02",
    badge: "DROP 02 • ARTIKEL 02",
    name: "Sculpted Elbow-Pad",
    title: "Sculpted Elbow-Pad<br>Balloon Hoodie.",
    desc: "Siluet lengan balon bervolume dengan panel kontras two-tone di sisi badan, bantalan siku oval bertekstur, dan bordir minimalis di bagian dada.",
    price: "Rp 729.000",
    numericPrice: 729000,
    imgSrc: "hoodie-new-2.png",
    hue: "0deg",
    blendBlack: false
  },
  {
    productId: "PRD-03",
    badge: "DROP 02 • ARTIKEL 03",
    name: "Sherpa Patchwork",
    title: "Sherpa Patchwork<br>Full-Zip Hoodie.",
    desc: "Jaket hoodie resleting penuh dengan kombinasi bahan fleece halus dan panel sherpa bertekstur kontras, dilengkapi grafis emblem di bagian tengah dada.",
    price: "Rp 779.000",
    numericPrice: 779000,
    imgSrc: "hoodie-new-3.png",
    hue: "0deg",
    blendBlack: false
  },
  {
    productId: "PRD-04",
    badge: "DROP 02 • ARTIKEL 04",
    name: "Washed Rose Seam",
    title: "Washed Rose Seam<br>Cropped Hoodie.",
    desc: "Efek pewarnaan vintage washed rose dengan garis jahitan lengkung arsitektural di dada dan lengan, serta potongan pinggang cropped elastis.",
    price: "Rp 699.000",
    numericPrice: 699000,
    imgSrc: "hoodie-new-4.png",
    hue: "0deg",
    blendBlack: false
  },
  {
    productId: "PRD-05",
    badge: "DROP 01 • SIGNATURE",
    name: "Mauve Stone",
    title: "Sculpted Color-Block<br>Puff Hoodie.",
    desc: "Potongan oversized cropped dengan panel lengkung two-tone, tipografi 3D embossed di bagian dada, tudung struktural, dan aksen micro-studs di lengan kiri.",
    price: "Rp 649.000",
    numericPrice: 649000,
    imgSrc: "hoodie.png",
    hue: "0deg",
    blendBlack: true
  }
];

/* ==================== HERO SLIDER LOGIC ==================== */
const images = document.querySelectorAll("#slider-images img");
const bgOverlays = document.querySelectorAll(".bg-overlay");
const contentWrapper = document.getElementById("product-info");
const badgeEl = document.getElementById("product-badge");
const counterEl = document.getElementById("slideCounter");
const titleEl = document.getElementById("product-title");
const descEl = document.getElementById("product-desc");
const priceEl = document.getElementById("product-price");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;

function formatSlideNumber(num) {
  return String(num).padStart(2, "0");
}

function updateSlider(newIndex) {
  const total = images.length;
  const prevIndex = currentIndex;
  currentIndex = (newIndex + total) % total;
  const nextIndex = (currentIndex + 1) % total;

  images.forEach((img) => {
    img.classList.remove("active", "next", "previous");
  });

  images[prevIndex].classList.add("previous");
  images[currentIndex].classList.add("active");
  images[nextIndex].classList.add("next");

  bgOverlays.forEach((bg, idx) => {
    if (bgOverlays[idx]) {
      bg.classList.toggle("active", idx === currentIndex);
    }
  });

  counterEl.textContent = `${formatSlideNumber(currentIndex + 1)} / ${formatSlideNumber(total)}`;

  contentWrapper.classList.add("fade");
  setTimeout(() => {
    const currentItem = heroProducts[currentIndex];
    badgeEl.textContent = currentItem.badge;
    titleEl.innerHTML = currentItem.title;
    descEl.textContent = currentItem.desc;
    priceEl.textContent = currentItem.price;
    contentWrapper.classList.remove("fade");
  }, 220);
}

images.forEach((img) => {
  img.addEventListener("click", () => {
    if (img.classList.contains("next")) {
      updateSlider(currentIndex + 1);
    }
  });
});

nextBtn.addEventListener("click", () => updateSlider(currentIndex + 1));
prevBtn.addEventListener("click", () => updateSlider(currentIndex - 1));

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") updateSlider(currentIndex + 1);
  if (e.key === "ArrowLeft") updateSlider(currentIndex - 1);
});

/* ==================== NAVBAR SCROLL EFFECT ==================== */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

/* ==================== RENDER KATALOG DENGAN INFO STOK & QTY STEPPER ==================== */
function createProductCardHTML(prod) {
  const isOut = prod.stock <= 0;
  const isLow = prod.stock > 0 && prod.stock <= 10;
  const stockClass = isOut ? "empty" : isLow ? "low" : "";
  const stockLabel = isOut ? "Stok Habis" : `Stok: ${prod.stock}`;
  const sizes = ["S", "M", "L", "XL"];
  const blendClass = prod.blendBlack ? "blend-black" : "";

  return `
    <div class="product-card" data-product-id="${prod.id}">
      <div class="card-img-box" style="background: ${prod.bgStyle};">
        ${prod.badge ? `<span class="card-badge">${prod.badge}</span>` : ""}
        <span class="stock-pill ${stockClass}">${stockLabel}</span>
        <img class="${blendClass}" src="${prod.imgSrc}" alt="${prod.name}" style="--hue: ${prod.hue || "0deg"};" />
      </div>
      <div class="card-body">
        <h3>${prod.name}</h3>
        <p class="card-sub">${prod.sub}</p>

        <div class="card-options-row">
          <div class="size-selector">
            ${sizes
              .map(
                (sz) =>
                  `<button type="button" class="size-btn ${sz === prod.defaultSize ? "active" : ""}">${sz}</button>`
              )
              .join("")}
          </div>

          <div class="qty-stepper" data-max="${prod.stock}">
            <button type="button" class="qty-btn qty-minus" ${isOut ? "disabled" : ""} aria-label="Kurangi jumlah">-</button>
            <span class="qty-val">${isOut ? 0 : 1}</span>
            <button type="button" class="qty-btn qty-plus" ${isOut ? "disabled" : ""} aria-label="Tambah jumlah">+</button>
          </div>
        </div>

        <div class="card-footer">
          <span class="card-price">${formatRupiah(prod.price)}</span>
          <button type="button" class="add-card-btn" data-id="${prod.id}" ${isOut ? "disabled" : ""}>
            ${isOut ? "Habis" : "+ Keranjang"}
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderCatalog() {
  const products = getStoreProducts();
  const drop02Items = products.filter((p) => p.drop === "Drop 02");
  const drop01Items = products.filter((p) => p.drop === "Drop 01");

  const drop02Grid = document.getElementById("drop02Grid");
  const drop01Grid = document.getElementById("drop01Grid");

  drop02Grid.innerHTML = drop02Items.map(createProductCardHTML).join("");
  drop01Grid.innerHTML = drop01Items.map(createProductCardHTML).join("");

  document.getElementById("drop02Count").textContent = `${drop02Items.length} Artikel`;
  document.getElementById("drop01Count").textContent = `${drop01Items.length} Varian Warna`;

  bindCatalogEvents();
}

function bindCatalogEvents() {
  document.querySelectorAll(".size-selector").forEach((group) => {
    const buttons = group.querySelectorAll(".size-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  });

  document.querySelectorAll(".qty-stepper").forEach((stepper) => {
    const maxStock = parseInt(stepper.dataset.max, 10) || 0;
    const minusBtn = stepper.querySelector(".qty-minus");
    const plusBtn = stepper.querySelector(".qty-plus");
    const valEl = stepper.querySelector(".qty-val");

    minusBtn.addEventListener("click", () => {
      let current = parseInt(valEl.textContent, 10) || 1;
      if (current > 1) {
        valEl.textContent = current - 1;
      }
    });

    plusBtn.addEventListener("click", () => {
      let current = parseInt(valEl.textContent, 10) || 1;
      if (current < maxStock) {
        valEl.textContent = current + 1;
      } else {
        alert(`Maksimal stok tersedia hanya ${maxStock} pcs.`);
      }
    });
  });

  document.querySelectorAll(".add-card-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prodId = btn.dataset.id;
      const products = getStoreProducts();
      const prod = products.find((p) => p.id === prodId);
      if (!prod || prod.stock <= 0) return;

      const card = btn.closest(".product-card");
      const activeSize = card.querySelector(".size-btn.active")?.textContent || "L";
      const selectedQty = parseInt(card.querySelector(".qty-val")?.textContent, 10) || 1;

      addToCart(
        {
          id: prod.id,
          name: prod.name,
          price: formatRupiah(prod.price),
          numericPrice: prod.price,
          imgSrc: prod.imgSrc,
          hue: prod.hue || "0deg",
          blendBlack: prod.blendBlack
        },
        activeSize,
        selectedQty
      );

      card.querySelector(".qty-val").textContent = "1";
    });
  });
}

/* ==================== CART DRAWER LOGIC ==================== */
let cart = [];

const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
}

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

function getTotalCartPieces() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.numericPrice * item.qty, 0);
}

function renderCart() {
  cartCountEl.textContent = getTotalCartPieces();

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="empty-cart">Tas belanja masih kosong.</p>';
    cartTotalEl.textContent = "Rp 0";
    return;
  }

  cartItemsEl.innerHTML = cart
    .map((item, idx) => {
      const blendStyle = item.blendBlack ? "mix-blend-mode: lighten;" : "";
      const subtotal = item.numericPrice * item.qty;
      return `
        <div class="cart-item">
          <img src="${item.imgSrc}" alt="${item.name}" style="filter: hue-rotate(${item.hue}); ${blendStyle}" />
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <small>Ukuran: ${item.size} • Jumlah: ${item.qty} pcs</small>
            <span>${formatRupiah(subtotal)}</span>
          </div>
          <button class="remove-item-btn" onclick="removeCartItem(${idx})" aria-label="Hapus">&times;</button>
        </div>
      `;
    })
    .join("");

  cartTotalEl.textContent = formatRupiah(getCartTotal());
}

window.removeCartItem = function (index) {
  cart.splice(index, 1);
  renderCart();
};

function addToCart(itemObj, size = "L", qty = 1) {
  const products = getStoreProducts();
  const dbProd = products.find((p) => p.id === itemObj.id);
  const availableStock = dbProd ? dbProd.stock : 99;

  const inCartSameProd = cart
    .filter((c) => c.id === itemObj.id)
    .reduce((sum, c) => sum + c.qty, 0);

  if (inCartSameProd + qty > availableStock) {
    alert(`Stok tidak mencukupi. Sisa stok ${itemObj.name}: ${availableStock} pcs (di tas: ${inCartSameProd} pcs).`);
    return;
  }

  const existingIdx = cart.findIndex((c) => c.id === itemObj.id && c.size === size);
  if (existingIdx !== -1) {
    cart[existingIdx].qty += qty;
  } else {
    cart.push({ ...itemObj, size, qty });
  }

  renderCart();
  openCart();
}

document.getElementById("heroAddToCart").addEventListener("click", () => {
  const heroItem = heroProducts[currentIndex];
  const products = getStoreProducts();
  const dbProd = products.find((p) => p.id === heroItem.productId);

  if (dbProd && dbProd.stock <= 0) {
    alert("Maaf, stok artikel ini sedang habis.");
    return;
  }

  addToCart(
    {
      id: heroItem.productId,
      name: heroItem.name,
      price: heroItem.price,
      numericPrice: heroItem.numericPrice,
      imgSrc: heroItem.imgSrc,
      hue: heroItem.hue,
      blendBlack: heroItem.blendBlack
    },
    "L",
    1
  );
});

/* ==================== AUTH & CHECKOUT GATEKEEPER LOGIC ==================== */
localStorage.removeItem("store_current_user");
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get("guest") === "1") {
  sessionStorage.removeItem("store_current_user");
  window.history.replaceState({}, document.title, window.location.pathname);
}

let currentUser = JSON.parse(sessionStorage.getItem("store_current_user") || "null");
let authMode = "login";
let pendingCheckout = false;
let pendingViewOrders = false;

const authNavArea = document.getElementById("authNavArea");
const authModal = document.getElementById("authModal");
const authBackdrop = document.getElementById("authBackdrop");
const closeAuthBtn = document.getElementById("closeAuthBtn");
const authTabs = document.querySelectorAll(".auth-tab");
const authModalTitle = document.getElementById("authModalTitle");
const authModalSub = document.getElementById("authModalSub");
const authNotice = document.getElementById("authNotice");
const authForm = document.getElementById("authForm");
const nameFieldGroup = document.getElementById("nameFieldGroup");
const authNameInput = document.getElementById("authName");
const authEmailInput = document.getElementById("authEmail");
const authPasswordInput = document.getElementById("authPassword");
const authErrorEl = document.getElementById("authError");
const authSubmitBtn = document.getElementById("authSubmitBtn");

const checkoutModal = document.getElementById("checkoutModal");
const checkoutBackdrop = document.getElementById("checkoutBackdrop");
const closeCheckoutBtn = document.getElementById("closeCheckoutBtn");
const checkoutForm = document.getElementById("checkoutForm");

function getUserOrders() {
  if (!currentUser) return [];
  const allOrders = JSON.parse(localStorage.getItem("store_orders") || "[]");
  return allOrders.filter(
    (o) => (o.customerEmail || "").toLowerCase() === currentUser.email.toLowerCase()
  );
}

function updateOrdersBadge() {
  const badgeEl = document.getElementById("myOrdersBadge");
  if (!badgeEl) return;
  const orders = getUserOrders();
  badgeEl.textContent = orders.length;
}

function updateAuthUI() {
  if (currentUser) {
    const ordersCount = getUserOrders().length;
    authNavArea.innerHTML = `
      <div class="user-pill">
        <button type="button" class="my-orders-trigger" id="openMyOrdersBtn" title="Lihat status pesanan">
          Pesanan <span class="orders-pill-badge" id="myOrdersBadge">${ordersCount}</span>
        </button>
        <span class="user-pill-divider"></span>
        <span title="${currentUser.email}">${currentUser.name}</span>
        <button type="button" class="logout-btn" id="logoutBtn">Keluar</button>
      </div>
    `;

    document.getElementById("openMyOrdersBtn").addEventListener("click", () => {
      openOrdersModal();
    });

    document.getElementById("logoutBtn").addEventListener("click", () => {
      currentUser = null;
      sessionStorage.removeItem("store_current_user");
      localStorage.removeItem("store_current_user");
      updateAuthUI();
    });
  } else {
    authNavArea.innerHTML = `
      <button type="button" class="orders-nav-btn" id="guestOrdersBtn">Pesanan</button>
      <button class="auth-trigger" id="openAuthBtn">Masuk</button>
    `;

    document.getElementById("guestOrdersBtn").addEventListener("click", () => {
      pendingCheckout = false;
      pendingViewOrders = true;
      openAuthModal("login", true, "Silakan masuk ke akun kamu untuk melihat status & riwayat pesanan.");
    });

    document.getElementById("openAuthBtn").addEventListener("click", () => {
      pendingCheckout = false;
      pendingViewOrders = false;
      openAuthModal("login", false);
    });
  }
}

function setAuthMode(mode) {
  authMode = mode;
  authErrorEl.textContent = "";

  authTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.getAttribute("data-mode") === mode);
  });

  if (mode === "register") {
    nameFieldGroup.hidden = false;
    authNameInput.required = true;
    authModalTitle.textContent = "Buat Akun Baru";
    authModalSub.textContent = "Daftar dalam hitungan detik untuk melanjutkan pesanan.";
    authSubmitBtn.textContent = "Daftar & Lanjutkan";
  } else {
    nameFieldGroup.hidden = true;
    authNameInput.required = false;
    authModalTitle.textContent = "Masuk ke Akun";
    authModalSub.textContent = "Akses riwayat pesanan dan proses checkout lebih cepat.";
    authSubmitBtn.textContent = "Masuk Sekarang";
  }
}

function openAuthModal(mode = "login", showNotice = false, customNoticeText = "") {
  setAuthMode(mode);
  authNotice.hidden = !showNotice;
  if (customNoticeText) {
    authNotice.textContent = customNoticeText;
  } else {
    authNotice.textContent = "Silakan masuk atau daftar akun terlebih dahulu untuk melanjutkan checkout.";
  }
  authModal.classList.add("open");
  authBackdrop.classList.add("open");
}

function closeAuthModal() {
  authModal.classList.remove("open");
  authBackdrop.classList.remove("open");
  authErrorEl.textContent = "";
}

authTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    setAuthMode(tab.getAttribute("data-mode"));
  });
});

closeAuthBtn.addEventListener("click", () => {
  pendingCheckout = false;
  pendingViewOrders = false;
  closeAuthModal();
});
authBackdrop.addEventListener("click", () => {
  pendingCheckout = false;
  pendingViewOrders = false;
  closeAuthModal();
});

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  authErrorEl.textContent = "";

  const email = authEmailInput.value.trim().toLowerCase();
  const password = authPasswordInput.value;
  const usersDb = JSON.parse(localStorage.getItem("store_users_db") || "[]");

  if (authMode === "register") {
    const name = authNameInput.value.trim();
    if (!name) {
      authErrorEl.textContent = "Nama lengkap wajib diisi.";
      return;
    }

    const exists = usersDb.find((u) => u.email === email);
    if (exists) {
      authErrorEl.textContent = "Email sudah terdaftar. Silakan masuk.";
      return;
    }

    const newUser = { name, email, password };
    usersDb.push(newUser);
    localStorage.setItem("store_users_db", JSON.stringify(usersDb));

    currentUser = { name, email };
    sessionStorage.setItem("store_current_user", JSON.stringify(currentUser));
  } else {
    const foundUser = usersDb.find((u) => u.email === email);
    if (foundUser && foundUser.password !== password) {
      authErrorEl.textContent = "Kata sandi salah.";
      return;
    }

    const displayName = foundUser
      ? foundUser.name
      : email.split("@")[0].replace(/[^a-zA-Z0-9]/g, " ");

    currentUser = { name: displayName, email };
    sessionStorage.setItem("store_current_user", JSON.stringify(currentUser));
  }

  authForm.reset();
  updateAuthUI();
  closeAuthModal();

  if (pendingCheckout) {
    pendingCheckout = false;
    openCheckoutModal();
  } else if (pendingViewOrders) {
    pendingViewOrders = false;
    openOrdersModal();
  }
});

/* ==================== MODAL STATUS & RIWAYAT PESANAN USER ==================== */
const ordersModal = document.getElementById("ordersModal");
const ordersBackdrop = document.getElementById("ordersBackdrop");
const closeOrdersBtn = document.getElementById("closeOrdersBtn");
const userOrdersList = document.getElementById("userOrdersList");
const ordersAccountSubtitle = document.getElementById("ordersAccountSubtitle");
let activeUserOrderFilter = "ALL";

function getOrderStepIndex(status) {
  switch (status) {
    case "Menunggu Konfirmasi":
      return 0;
    case "Diproses":
      return 1;
    case "Dikirim":
      return 2;
    case "Selesai":
      return 3;
    default:
      return -1;
  }
}

function getOrderStatusMeta(order) {
  switch (order.status) {
    case "Menunggu Konfirmasi":
      return {
        badgeClass: "waiting",
        bannerClass: "",
        message:
          order.payment === "COD (Bayar di Tempat)"
            ? "Pesanan COD menunggu konfirmasi admin sebelum disiapkan."
            : "Bukti pembayaran sedang dicek admin. Pesanan akan otomatis diproses setelah diverifikasi."
      };
    case "Diproses":
      return {
        badgeClass: "process",
        bannerClass: "",
        message: "Pembayaran terverifikasi! Pesanan kamu sedang disiapkan dan dikemas oleh tim kami."
      };
    case "Dikirim":
      return {
        badgeClass: "shipped",
        bannerClass: "",
        message: "Pesanan sudah diserahkan ke kurir dan sedang dalam perjalanan ke alamat tujuan."
      };
    case "Selesai":
      return {
        badgeClass: "done",
        bannerClass: "",
        message: "Pesanan telah selesai diterima. Terima kasih telah berbelanja!"
      };
    case "Dibatalkan":
      return {
        badgeClass: "cancel",
        bannerClass: "cancel",
        message:
          order.paymentStatus === "Ditolak"
            ? "Pesanan dibatalkan karena bukti pembayaran ditolak oleh admin."
            : "Pesanan ini telah dibatalkan."
      };
    default:
      return {
        badgeClass: "waiting",
        bannerClass: "",
        message: "Status pesanan sedang diperbarui."
      };
  }
}

function renderUserOrders() {
  if (!userOrdersList || !currentUser) return;

  if (ordersAccountSubtitle) {
    ordersAccountSubtitle.textContent = `Akun: ${currentUser.name} (${currentUser.email})`;
  }

  const catalogProducts = getStoreProducts();
  let orders = getUserOrders();

  if (activeUserOrderFilter === "ACTIVE") {
    orders = orders.filter((o) =>
      ["Menunggu Konfirmasi", "Diproses", "Dikirim"].includes(o.status)
    );
  } else if (activeUserOrderFilter === "DONE") {
    orders = orders.filter((o) => ["Selesai", "Dibatalkan"].includes(o.status));
  }

  if (orders.length === 0) {
    userOrdersList.innerHTML = `
      <div class="empty-orders-box">
        Belum ada pesanan pada kategori ini.
      </div>
    `;
    return;
  }

  const steps = ["Menunggu Verifikasi", "Diproses", "Dikirim", "Selesai"];

  userOrdersList.innerHTML = orders
    .map((o) => {
      const meta = getOrderStatusMeta(o);
      const stepIdx = getOrderStepIndex(o.status);
      const isCancelled = o.status === "Dibatalkan";

      const stepperHTML = isCancelled
        ? ""
        : `
          <div class="uoc-stepper">
            ${steps
              .map((label, idx) => {
                const cls =
                  idx < stepIdx ? "completed" : idx === stepIdx ? "current" : "";
                return `
                  <div class="uoc-step ${cls}">
                    <div class="uoc-step-bar"></div>
                    <span>${label}</span>
                  </div>
                `;
              })
              .join("")}
          </div>
        `;

      const itemsHTML = (o.items || [])
        .map((it) => {
          const matchedProd = catalogProducts.find((p) => p.id === it.id);
          const hue = it.hue || matchedProd?.hue || "0deg";
          const blendBlack =
            typeof it.blendBlack === "boolean"
              ? it.blendBlack
              : !!matchedProd?.blendBlack;
          const qty = it.qty || 1;
          const subtotal = (it.numericPrice || 0) * qty;

          return `
            <div class="uoc-item-row">
              <img src="${it.imgSrc}" alt="${it.name}" style="filter: hue-rotate(${hue}); mix-blend-mode: ${blendBlack ? "lighten" : "normal"};" />
              <div class="uoc-item-detail">
                <strong>${it.name}</strong>
                <small>Ukuran ${it.size} &times; ${qty} pcs</small>
              </div>
              <span class="uoc-item-price">${formatRupiah(subtotal)}</span>
            </div>
          `;
        })
        .join("");

      return `
        <div class="user-order-card">
          <div class="uoc-header">
            <div>
              <span class="uoc-id">${o.id}</span>
              <span class="uoc-date">${o.date}</span>
            </div>
            <span class="uoc-status-badge ${meta.badgeClass}">${o.status}</span>
          </div>

          ${stepperHTML}

          <div class="uoc-info-banner ${meta.bannerClass}">
            ${meta.message}
          </div>

          <div class="uoc-items">
            ${itemsHTML}
          </div>

          <div class="uoc-footer">
            <span class="uoc-pay-meta">
              Pembayaran: <strong>${o.paymentStatus || "-"}</strong> (${o.payment})
            </span>
            <div class="uoc-total-wrap">
              <strong>${formatRupiah(o.total)}</strong>
              ${
                o.status === "Dikirim"
                  ? `<button type="button" class="btn-confirm-received" onclick="confirmOrderReceived('${o.id}')">Pesanan Diterima</button>`
                  : ""
              }
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

window.confirmOrderReceived = function (orderId) {
  if (!confirm("Konfirmasi bahwa pesanan ini sudah kamu terima?")) return;
  const allOrders = JSON.parse(localStorage.getItem("store_orders") || "[]");
  const target = allOrders.find((o) => o.id === orderId);
  if (target) {
    target.status = "Selesai";
    localStorage.setItem("store_orders", JSON.stringify(allOrders));
    renderUserOrders();
    updateOrdersBadge();
  }
};

function openOrdersModal() {
  if (!ordersModal || !currentUser) return;
  renderUserOrders();
  ordersModal.classList.add("open");
  ordersBackdrop.classList.add("open");
}

function closeOrdersModal() {
  if (!ordersModal) return;
  ordersModal.classList.remove("open");
  ordersBackdrop.classList.remove("open");
}

if (closeOrdersBtn) closeOrdersBtn.addEventListener("click", closeOrdersModal);
if (ordersBackdrop) ordersBackdrop.addEventListener("click", closeOrdersModal);

const refreshUserOrdersBtn = document.getElementById("refreshUserOrdersBtn");
if (refreshUserOrdersBtn) {
  refreshUserOrdersBtn.addEventListener("click", () => {
    renderUserOrders();
    updateOrdersBadge();
  });
}

document.querySelectorAll("#userOrderFilterPills .order-filter-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll("#userOrderFilterPills .order-filter-pill")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeUserOrderFilter = btn.dataset.filter;
    renderUserOrders();
  });
});

/* ==================== CHECKOUT, REKENING & UPLOAD BUKTI BAYAR ==================== */
let uploadedProofDataUrl = "";

const paymentMethodSelect = document.getElementById("paymentMethod");
const bankInfoBox = document.getElementById("bankInfoBox");
const bankTransferList = document.getElementById("bankTransferList");
const qrisBox = document.getElementById("qrisBox");
const proofUploadGroup = document.getElementById("proofUploadGroup");
const paymentProofInput = document.getElementById("paymentProofInput");
const proofFileName = document.getElementById("proofFileName");
const proofPreviewWrap = document.getElementById("proofPreviewWrap");
const proofPreviewImg = document.getElementById("proofPreviewImg");
const checkoutErrorEl = document.getElementById("checkoutError");

document.querySelectorAll(".copy-acc-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const accNum = btn.dataset.copy;
    navigator.clipboard?.writeText(accNum);
    const originalText = btn.textContent;
    btn.textContent = "Tersalin!";
    setTimeout(() => {
      btn.textContent = originalText;
    }, 1500);
  });
});

function updatePaymentUI() {
  const method = paymentMethodSelect.value;
  checkoutErrorEl.textContent = "";

  if (method === "COD (Bayar di Tempat)") {
    bankInfoBox.hidden = true;
    proofUploadGroup.hidden = true;
  } else if (method === "QRIS Instan") {
    bankInfoBox.hidden = false;
    bankTransferList.hidden = true;
    qrisBox.hidden = false;
    proofUploadGroup.hidden = false;
  } else {
    bankInfoBox.hidden = false;
    bankTransferList.hidden = false;
    qrisBox.hidden = true;
    proofUploadGroup.hidden = false;
  }
}

paymentMethodSelect.addEventListener("change", updatePaymentUI);

function compressImageToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 720;
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };
      img.onerror = reject;
      img.src = event.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

paymentProofInput.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  checkoutErrorEl.textContent = "";
  proofFileName.textContent = file.name;

  try {
    uploadedProofDataUrl = await compressImageToBase64(file);
    proofPreviewImg.src = uploadedProofDataUrl;
    proofPreviewWrap.hidden = false;
  } catch (err) {
    checkoutErrorEl.textContent = "Gagal memproses gambar bukti pembayaran.";
  }
});

document.getElementById("removeProofBtn").addEventListener("click", () => {
  uploadedProofDataUrl = "";
  paymentProofInput.value = "";
  proofFileName.textContent = "Pilih foto / screenshot bukti transfer...";
  proofPreviewWrap.hidden = true;
});

function openCheckoutModal() {
  if (cart.length === 0) return;
  closeCart();

  document.getElementById("checkoutAccountInfo").textContent =
    `Pemesan: ${currentUser.name} (${currentUser.email})`;
  document.getElementById("checkoutItemCount").textContent = `${getTotalCartPieces()} pcs`;
  document.getElementById("checkoutFinalTotal").textContent = formatRupiah(getCartTotal());
  checkoutErrorEl.textContent = "";
  updatePaymentUI();

  checkoutModal.classList.add("open");
  checkoutBackdrop.classList.add("open");
}

function closeCheckoutModal() {
  checkoutModal.classList.remove("open");
  checkoutBackdrop.classList.remove("open");
}

closeCheckoutBtn.addEventListener("click", closeCheckoutModal);
checkoutBackdrop.addEventListener("click", closeCheckoutModal);

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return;

  if (!currentUser) {
    pendingCheckout = true;
    pendingViewOrders = false;
    closeCart();
    openAuthModal("login", true);
    return;
  }

  openCheckoutModal();
});

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  checkoutErrorEl.textContent = "";

  const phone = document.getElementById("shipPhone").value.trim();
  const address = document.getElementById("shipAddress").value.trim();
  const payment = paymentMethodSelect.value;
  const isCOD = payment === "COD (Bayar di Tempat)";

  if (!isCOD && !uploadedProofDataUrl) {
    checkoutErrorEl.textContent = "Harap unggah foto bukti pembayaran terlebih dahulu.";
    return;
  }

  const products = getStoreProducts();
  cart.forEach((cartItem) => {
    const prod = products.find((p) => p.id === cartItem.id);
    if (prod) {
      prod.stock = Math.max(0, prod.stock - cartItem.qty);
    }
  });
  saveStoreProducts(products);

  const existingOrders = JSON.parse(localStorage.getItem("store_orders") || "[]");
  const now = new Date();
  const formattedDate =
    now.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    }) +
    ", " +
    now.toTimeString().slice(0, 5);

  const newOrder = {
    id: "ORD-" + now.getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000),
    date: formattedDate,
    customerName: currentUser.name,
    customerEmail: currentUser.email,
    phone,
    address,
    payment,
    paymentStatus: isCOD ? "COD" : "Menunggu Verifikasi",
    paymentProof: isCOD ? null : uploadedProofDataUrl,
    items: cart.map((item) => ({
      id: item.id,
      name: item.name,
      size: item.size,
      qty: item.qty,
      numericPrice: item.numericPrice,
      imgSrc: item.imgSrc,
      hue: item.hue || "0deg",
      blendBlack: !!item.blendBlack
    })),
    total: getCartTotal(),
    status: "Menunggu Konfirmasi"
  };

  existingOrders.unshift(newOrder);
  localStorage.setItem("store_orders", JSON.stringify(existingOrders));

  cart = [];
  uploadedProofDataUrl = "";
  paymentProofInput.value = "";
  proofFileName.textContent = "Pilih foto / screenshot bukti transfer...";
  proofPreviewWrap.hidden = true;

  renderCart();
  renderCatalog();
  updateOrdersBadge();
  checkoutForm.reset();
  closeCheckoutModal();
  openOrdersModal();
});

// Sinkronisasi otomatis jika admin mengubah status pesanan atau stok di tab admin
window.addEventListener("storage", (e) => {
  if (e.key === "store_products_db") {
    renderCatalog();
  }
  if (e.key === "store_orders") {
    updateOrdersBadge();
    if (ordersModal && ordersModal.classList.contains("open")) {
      renderUserOrders();
    }
  }
});

// Inisialisasi
updateAuthUI();
renderCatalog();

document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("newsletterMsg").textContent = "Berhasil terdaftar untuk akses Early Drop!";
  e.target.reset();
});