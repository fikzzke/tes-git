/* ==================== KREDENSIAL DEMO ADMIN ==================== */
const ADMIN_CREDENTIALS = {
  email: "admin@store.com",
  password: "admin123"
};

/* ==================== DEFAULT KATALOG PRODUK ==================== */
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
    blendBlack: false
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
    blendBlack: false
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
    blendBlack: false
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
    blendBlack: false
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
    blendBlack: true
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
    blendBlack: true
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
    blendBlack: true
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
    blendBlack: true
  }
];

/* ==================== SAMPLE STRUK BUKTI TRANSFER UNTUK DEMO ==================== */
const SAMPLE_RECEIPT_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="240" viewBox="0 0 420 240">
      <rect width="420" height="240" rx="14" fill="#1d1b24"/>
      <text x="24" y="42" fill="#69db7c" font-family="sans-serif" font-size="15" font-weight="bold">BUKTI TRANSFER BERHASIL</text>
      <text x="24" y="74" fill="#ffffff" font-family="sans-serif" font-size="13">Bank Tujuan: BCA — 8420918273</text>
      <text x="24" y="100" fill="#ffffff" font-family="sans-serif" font-size="13">Penerima: PT ARCHIVE STUDIO INDONESIA</text>
      <text x="24" y="132" fill="#f3b5de" font-family="sans-serif" font-size="16" font-weight="bold">Nominal: Rp 1.348.000</text>
      <text x="24" y="166" fill="#999999" font-family="sans-serif" font-size="11">Ref: TRF-20261124-882910</text>
    </svg>`
  );

const SAMPLE_ORDERS = [
  {
    id: "ORD-2026-1002",
    date: "24 Nov 2026, 18:05",
    customerName: "Nadia Putri",
    customerEmail: "nadia.putri@email.com",
    phone: "085711223344",
    address: "Jl. Diponegoro No. 45, Bandung Wetan, Kota Bandung 40115",
    payment: "Transfer Bank (BCA / Mandiri / BNI)",
    paymentStatus: "Menunggu Verifikasi",
    paymentProof: SAMPLE_RECEIPT_SVG,
    items: [
      { id: "PRD-04", name: "Washed Rose Seam", size: "M", qty: 1, numericPrice: 699000, imgSrc: "hoodie-new-4.png" },
      { id: "PRD-05", name: "Mauve Stone", size: "S", qty: 1, numericPrice: 649000, imgSrc: "hoodie.png" }
    ],
    total: 1348000,
    status: "Menunggu Konfirmasi"
  },
  {
    id: "ORD-2026-1001",
    date: "24 Nov 2026, 14:20",
    customerName: "Raka Pratama",
    customerEmail: "raka.pratama@email.com",
    phone: "081234567890",
    address: "Jl. Melati No. 18, Kebayoran Baru, Jakarta Selatan 12160",
    payment: "QRIS Instan",
    paymentStatus: "Terverifikasi",
    paymentProof: SAMPLE_RECEIPT_SVG,
    items: [
      { id: "PRD-01", name: "Acid-Wash Balaclava", size: "L", qty: 1, numericPrice: 749000, imgSrc: "hoodie-new-1.png" }
    ],
    total: 749000,
    status: "Diproses"
  }
];

/* ==================== HELPER STORAGE ==================== */
function formatRupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function getOrders() {
  const stored = localStorage.getItem("store_orders");
  if (!stored) {
    localStorage.setItem("store_orders", JSON.stringify(SAMPLE_ORDERS));
    return [...SAMPLE_ORDERS];
  }
  return JSON.parse(stored).map((o) => ({
    ...o,
    paymentStatus:
      o.paymentStatus ||
      (o.payment === "COD (Bayar di Tempat)"
        ? "COD"
        : o.status === "Menunggu Konfirmasi"
        ? "Menunggu Verifikasi"
        : "Terverifikasi"),
    items: (o.items || []).map((it) => ({ ...it, qty: it.qty || 1 }))
  }));
}

function saveOrders(orders) {
  localStorage.setItem("store_orders", JSON.stringify(orders));
}

function getProducts() {
  const stored = localStorage.getItem("store_products_db");
  if (!stored) {
    localStorage.setItem("store_products_db", JSON.stringify(DEFAULT_PRODUCTS));
    return [...DEFAULT_PRODUCTS];
  }
  return JSON.parse(stored);
}

function saveProducts(products) {
  localStorage.setItem("store_products_db", JSON.stringify(products));
}

function getUsers() {
  return JSON.parse(localStorage.getItem("store_users_db") || "[]");
}

/* ==================== AUTENTIKASI ADMIN ==================== */
const adminLoginScreen = document.getElementById("adminLoginScreen");
const adminDashboard = document.getElementById("adminDashboard");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminLoginError = document.getElementById("adminLoginError");

function clearCustomerSession() {
  localStorage.removeItem("store_current_user");
  sessionStorage.removeItem("store_current_user");
}

function checkAdminSession() {
  const isLoggedIn = localStorage.getItem("store_admin_logged_in") === "true";
  adminLoginScreen.hidden = isLoggedIn;
  adminDashboard.hidden = !isLoggedIn;
  if (isLoggedIn) {
    clearCustomerSession();
    renderAllAdminData();
  }
}

adminLoginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("adminEmail").value.trim().toLowerCase();
  const password = document.getElementById("adminPassword").value;

  if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
    localStorage.setItem("store_admin_logged_in", "true");
    clearCustomerSession();
    adminLoginError.textContent = "";
    adminLoginForm.reset();
    checkAdminSession();
  } else {
    adminLoginError.textContent = "Email atau kata sandi admin salah.";
  }
});

document.getElementById("adminLogoutBtn").addEventListener("click", () => {
  localStorage.removeItem("store_admin_logged_in");
  checkAdminSession();
});

const openStoreLink = document.getElementById("openStoreLink");
if (openStoreLink) {
  openStoreLink.addEventListener("click", () => {
    clearCustomerSession();
  });
}

/* ==================== NAVIGASI TAB SIDEBAR ==================== */
const navItems = document.querySelectorAll(".nav-item");
const tabPanels = document.querySelectorAll(".tab-panel");
const pageTitleEl = document.getElementById("pageTitle");
const pageSubtitleEl = document.getElementById("pageSubtitle");

const TAB_META = {
  overview: {
    title: "Ringkasan Toko",
    sub: "Pantau verifikasi pembayaran, penjualan, dan ketersediaan stok."
  },
  orders: {
    title: "Verifikasi & Pesanan",
    sub: "Cek bukti transfer pelanggan dan proses pesanan masuk."
  },
  products: {
    title: "Kelola Produk & Stok",
    sub: "Perubahan stok dan warna langsung tersinkronisasi dengan katalog pembeli."
  },
  customers: {
    title: "Data Pelanggan",
    sub: "Daftar akun pelanggan yang terdaftar di halaman toko."
  }
};

function switchTab(tabKey) {
  navItems.forEach((btn) => btn.classList.toggle("active", btn.dataset.tab === tabKey));
  tabPanels.forEach((panel) => panel.classList.toggle("active", panel.id === `tab-${tabKey}`));

  if (TAB_META[tabKey]) {
    pageTitleEl.textContent = TAB_META[tabKey].title;
    pageSubtitleEl.textContent = TAB_META[tabKey].sub;
  }

  closeMobileSidebar();
}

navItems.forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

document.querySelectorAll("[data-jump]").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.jump));
});

const adminSidebar = document.getElementById("adminSidebar");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");

function closeMobileSidebar() {
  adminSidebar.classList.remove("open");
  sidebarBackdrop.classList.remove("open");
}

document.getElementById("openSidebarBtn").addEventListener("click", () => {
  adminSidebar.classList.add("open");
  sidebarBackdrop.classList.add("open");
});
sidebarBackdrop.addEventListener("click", closeMobileSidebar);

/* ==================== BADGE HELPERS ==================== */
function getStatusBadgeClass(status) {
  switch (status) {
    case "Menunggu Konfirmasi":
      return "status-waiting";
    case "Diproses":
      return "status-process";
    case "Dikirim":
      return "status-shipped";
    case "Selesai":
      return "status-done";
    case "Dibatalkan":
      return "status-cancel";
    default:
      return "status-waiting";
  }
}

function getPaymentBadgeClass(payStatus) {
  switch (payStatus) {
    case "Menunggu Verifikasi":
      return "status-waiting";
    case "Terverifikasi":
    case "COD":
      return "status-done";
    case "Ditolak":
      return "status-cancel";
    default:
      return "status-waiting";
  }
}

/* ==================== RENDER OVERVIEW & KPI ==================== */
function renderOverview() {
  const orders = getOrders();
  const products = getProducts();
  const users = getUsers();

  const verifiedOrders = orders.filter(
    (o) => o.status !== "Dibatalkan" && (o.paymentStatus === "Terverifikasi" || o.paymentStatus === "COD")
  );
  const totalRevenue = verifiedOrders.reduce((sum, o) => sum + Number(o.total || 0), 0);
  const pendingVerifyCount = orders.filter(
    (o) => o.status === "Menunggu Konfirmasi"
  ).length;
  const totalStock = products.reduce((sum, p) => sum + Number(p.stock || 0), 0);

  document.getElementById("kpiRevenue").textContent = formatRupiah(totalRevenue);
  document.getElementById("kpiPendingVerify").textContent = pendingVerifyCount;
  document.getElementById("kpiOrdersText").textContent = `Total ${orders.length} pesanan masuk`;
  document.getElementById("kpiTotalStock").textContent = `${totalStock} pcs`;
  document.getElementById("kpiProductsText").textContent = `${products.length} artikel aktif`;
  document.getElementById("kpiCustomers").textContent = users.length;
  document.getElementById("pendingOrderBadge").textContent = pendingVerifyCount;

  const recentBody = document.getElementById("recentOrdersBody");
  if (orders.length === 0) {
    recentBody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:rgba(255,255,255,0.5);">Belum ada pesanan masuk.</td></tr>`;
    return;
  }

  recentBody.innerHTML = orders
    .slice(0, 5)
    .map(
      (o) => `
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>${o.customerName}</td>
        <td><strong>${formatRupiah(o.total)}</strong></td>
        <td><span class="status-badge ${getPaymentBadgeClass(o.paymentStatus)}">${o.paymentStatus}</span></td>
        <td><span class="status-badge ${getStatusBadgeClass(o.status)}">${o.status}</span></td>
        <td>
          <button type="button" class="btn-table ${o.status === "Menunggu Konfirmasi" ? "verify-btn" : ""}" onclick="openOrderDetail('${o.id}')">
            ${o.status === "Menunggu Konfirmasi" ? "Cek & Verifikasi" : "Detail"}
          </button>
        </td>
      </tr>
    `
    )
    .join("");
}

/* ==================== RENDER & KELOLA VERIFIKASI PESANAN ==================== */
const orderSearchInput = document.getElementById("orderSearchInput");
const orderStatusFilter = document.getElementById("orderStatusFilter");

function renderOrdersTable() {
  const orders = getOrders();
  const keyword = orderSearchInput.value.trim().toLowerCase();
  const statusFilter = orderStatusFilter.value;

  const filtered = orders.filter((o) => {
    const matchText =
      o.id.toLowerCase().includes(keyword) ||
      o.customerName.toLowerCase().includes(keyword) ||
      o.customerEmail.toLowerCase().includes(keyword);
    const matchStatus = statusFilter === "ALL" || o.status === statusFilter;
    return matchText && matchStatus;
  });

  const tbody = document.getElementById("allOrdersBody");
  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:rgba(255,255,255,0.5);">Tidak ada pesanan yang sesuai filter.</td></tr>`;
    return;
  }

  const statusOptions = [
    "Menunggu Konfirmasi",
    "Diproses",
    "Dikirim",
    "Selesai",
    "Dibatalkan"
  ];

  tbody.innerHTML = filtered
    .map((o) => {
      const totalQty = o.items.reduce((sum, it) => sum + (it.qty || 1), 0);
      const needsVerify = o.status === "Menunggu Konfirmasi";
      return `
        <tr>
          <td>
            <strong>${o.id}</strong><br>
            <small style="color:rgba(255,255,255,0.5);">${o.date}</small>
          </td>
          <td>
            <strong>${o.customerName}</strong><br>
            <small style="color:rgba(255,255,255,0.55);">${o.phone || o.customerEmail}</small>
          </td>
          <td>${totalQty} pcs</td>
          <td><strong>${formatRupiah(o.total)}</strong></td>
          <td>
            <span class="status-badge ${getPaymentBadgeClass(o.paymentStatus)}">${o.paymentStatus}</span>
          </td>
          <td>
            <select class="status-select-inline" onchange="changeOrderStatus('${o.id}', this.value)">
              ${statusOptions
                .map(
                  (st) =>
                    `<option value="${st}" ${o.status === st ? "selected" : ""}>${st}</option>`
                )
                .join("")}
            </select>
          </td>
          <td>
            <div class="action-btns">
              <button type="button" class="btn-table ${needsVerify ? "verify-btn" : ""}" onclick="openOrderDetail('${o.id}')">
                ${needsVerify ? "Cek Bukti" : "Detail"}
              </button>
              <button type="button" class="btn-table danger" onclick="deleteOrder('${o.id}')">Hapus</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");
}

function restoreOrderStock(order) {
  const products = getProducts();
  order.items.forEach((it) => {
    const prod = products.find((p) => p.id === it.id || p.name === it.name);
    if (prod) {
      prod.stock += it.qty || 1;
    }
  });
  saveProducts(products);
}

window.changeOrderStatus = function (orderId, newStatus) {
  const orders = getOrders();
  const target = orders.find((o) => o.id === orderId);
  if (!target) return;

  const prevStatus = target.status;
  target.status = newStatus;

  if (newStatus === "Diproses" && target.paymentStatus === "Menunggu Verifikasi") {
    target.paymentStatus = "Terverifikasi";
  }

  if (newStatus === "Dibatalkan" && prevStatus !== "Dibatalkan") {
    restoreOrderStock(target);
  }

  saveOrders(orders);
  renderAllAdminData();
};

window.deleteOrder = function (orderId) {
  if (!confirm(`Hapus data pesanan ${orderId}?`)) return;
  const updated = getOrders().filter((o) => o.id !== orderId);
  saveOrders(updated);
  renderAllAdminData();
};

orderSearchInput.addEventListener("input", renderOrdersTable);
orderStatusFilter.addEventListener("change", renderOrdersTable);

/* ==================== MODAL DETAIL & VERIFIKASI BUKTI PEMBAYARAN ==================== */
let activeVerifyOrderId = null;

const orderDetailModal = document.getElementById("orderDetailModal");
const orderDetailBackdrop = document.getElementById("orderDetailBackdrop");
const detailProofSection = document.getElementById("detailProofSection");
const detailProofImg = document.getElementById("detailProofImg");
const detailProofDownload = document.getElementById("detailProofDownload");
const verifyActionBar = document.getElementById("verifyActionBar");

window.openOrderDetail = function (orderId) {
  const order = getOrders().find((o) => o.id === orderId);
  if (!order) return;

  activeVerifyOrderId = orderId;

  document.getElementById("detailOrderId").textContent = order.id;
  document.getElementById("detailOrderDate").textContent = `Waktu pemesanan: ${order.date}`;
  document.getElementById("detailCustomerName").textContent = order.customerName;
  document.getElementById("detailCustomerContact").textContent = `${order.phone || "-"} • ${order.customerEmail}`;
  document.getElementById("detailShippingAddress").textContent = order.address || "-";
  document.getElementById("detailPaymentMethod").textContent = order.payment;
  document.getElementById("detailPaymentStatus").textContent = order.paymentStatus;
  document.getElementById("detailOrderTotal").textContent = formatRupiah(order.total);

  if (order.paymentProof) {
    detailProofSection.hidden = false;
    detailProofImg.src = order.paymentProof;
    detailProofDownload.href = order.paymentProof;
  } else {
    detailProofSection.hidden = true;
    detailProofImg.src = "";
  }

  verifyActionBar.hidden = order.status !== "Menunggu Konfirmasi";

  document.getElementById("detailItemsList").innerHTML = order.items
    .map((item) => {
      const qty = item.qty || 1;
      const lineTotal = item.numericPrice * qty;
      return `
        <div class="detail-item-row">
          <span><strong>${item.name}</strong> (Size ${item.size} &times; ${qty} pcs)</span>
          <strong>${formatRupiah(lineTotal)}</strong>
        </div>
      `;
    })
    .join("");

  orderDetailModal.classList.add("open");
  orderDetailBackdrop.classList.add("open");
};

function closeOrderDetail() {
  orderDetailModal.classList.remove("open");
  orderDetailBackdrop.classList.remove("open");
  activeVerifyOrderId = null;
}

document.getElementById("approvePaymentBtn").addEventListener("click", () => {
  if (!activeVerifyOrderId) return;
  const orders = getOrders();
  const order = orders.find((o) => o.id === activeVerifyOrderId);
  if (order) {
    order.paymentStatus = order.payment === "COD (Bayar di Tempat)" ? "COD" : "Terverifikasi";
    order.status = "Diproses";
    saveOrders(orders);
  }
  closeOrderDetail();
  renderAllAdminData();
});

document.getElementById("rejectPaymentBtn").addEventListener("click", () => {
  if (!activeVerifyOrderId) return;
  if (!confirm("Tolak bukti pembayaran dan batalkan pesanan ini? Stok produk akan dikembalikan.")) return;

  const orders = getOrders();
  const order = orders.find((o) => o.id === activeVerifyOrderId);
  if (order && order.status !== "Dibatalkan") {
    order.paymentStatus = "Ditolak";
    order.status = "Dibatalkan";
    restoreOrderStock(order);
    saveOrders(orders);
  }
  closeOrderDetail();
  renderAllAdminData();
});

document.getElementById("closeOrderDetailBtn").addEventListener("click", closeOrderDetail);
orderDetailBackdrop.addEventListener("click", closeOrderDetail);

/* ==================== RENDER & KELOLA PRODUK + LIVE PREVIEW ==================== */
function renderProductsTable() {
  const products = getProducts();
  const tbody = document.getElementById("productsTableBody");

  tbody.innerHTML = products
    .map(
      (p) => `
      <tr>
        <td>
          <div class="prod-cell">
            <img src="${p.imgSrc}" alt="${p.name}" style="filter: hue-rotate(${p.hue || "0deg"}); mix-blend-mode: ${p.blendBlack ? "lighten" : "normal"};" />
            <div>
              <strong>${p.name}</strong>
              <small>${p.sub}</small>
            </div>
          </div>
        </td>
        <td>${p.drop}</td>
        <td>${p.badge ? `<span class="admin-pill">${p.badge}</span>` : "-"}</td>
        <td><strong>${formatRupiah(p.price)}</strong></td>
        <td>
          <span class="${p.stock <= 10 ? "stock-low" : ""}">${p.stock} pcs</span>
        </td>
        <td>
          <div class="action-btns">
            <button type="button" class="btn-table" onclick="openEditProduct('${p.id}')">Edit</button>
            <button type="button" class="btn-table danger" onclick="deleteProduct('${p.id}')">Hapus</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

const productModal = document.getElementById("productModal");
const productModalBackdrop = document.getElementById("productModalBackdrop");
const productForm = document.getElementById("productForm");

function updateProductPreview() {
  const imgSrc = document.getElementById("prodImage").value;
  const hue = document.getElementById("prodHue").value;
  const name = document.getElementById("prodName").value.trim() || "Nama Produk";
  const sub = document.getElementById("prodSub").value.trim() || "Deskripsi singkat produk";
  const drop = document.getElementById("prodDrop").value;
  const badge = document.getElementById("prodBadge").value.trim();
  const price = parseInt(document.getElementById("prodPrice").value, 10) || 0;

  const previewImg = document.getElementById("prodPreviewImg");
  previewImg.src = imgSrc;
  previewImg.style.filter = `hue-rotate(${hue})`;
  previewImg.style.mixBlendMode = imgSrc === "hoodie.png" ? "lighten" : "normal";

  const badgeEl = document.getElementById("prodPreviewBadge");
  badgeEl.textContent = badge || "Tanpa Label";
  badgeEl.style.opacity = badge ? "1" : "0.45";

  document.getElementById("prodPreviewDrop").textContent = drop;
  document.getElementById("prodPreviewName").textContent = name;
  document.getElementById("prodPreviewSub").textContent = sub;
  document.getElementById("prodPreviewPrice").textContent = formatRupiah(price);
}

["prodName", "prodSub", "prodDrop", "prodBadge", "prodPrice", "prodImage", "prodHue"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("input", updateProductPreview);
    el.addEventListener("change", updateProductPreview);
  }
});

function openProductModal() {
  updateProductPreview();
  productModal.classList.add("open");
  productModalBackdrop.classList.add("open");
}

function closeProductModal() {
  productModal.classList.remove("open");
  productModalBackdrop.classList.remove("open");
  productForm.reset();
  document.getElementById("editProductId").value = "";
}

document.getElementById("openAddProductBtn").addEventListener("click", () => {
  productForm.reset();
  document.getElementById("productModalTitle").textContent = "Tambah Produk Baru";
  document.getElementById("editProductId").value = "";
  document.getElementById("prodHue").value = "0deg";
  openProductModal();
});

window.openEditProduct = function (prodId) {
  const prod = getProducts().find((p) => p.id === prodId);
  if (!prod) return;

  document.getElementById("productModalTitle").textContent = "Edit Produk";
  document.getElementById("editProductId").value = prod.id;
  document.getElementById("prodName").value = prod.name;
  document.getElementById("prodSub").value = prod.sub;
  document.getElementById("prodDrop").value = prod.drop;
  document.getElementById("prodBadge").value = prod.badge || "";
  document.getElementById("prodPrice").value = prod.price;
  document.getElementById("prodStock").value = prod.stock;
  document.getElementById("prodImage").value = prod.imgSrc;
  document.getElementById("prodHue").value = prod.hue || "0deg";

  openProductModal();
};

window.deleteProduct = function (prodId) {
  if (!confirm("Hapus produk ini dari katalog?")) return;
  const updated = getProducts().filter((p) => p.id !== prodId);
  saveProducts(updated);
  renderAllAdminData();
};

productForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const products = getProducts();
  const editId = document.getElementById("editProductId").value;
  const selectedImg = document.getElementById("prodImage").value;
  const selectedHue = document.getElementById("prodHue").value;

  const payload = {
    name: document.getElementById("prodName").value.trim(),
    sub: document.getElementById("prodSub").value.trim(),
    drop: document.getElementById("prodDrop").value,
    badge: document.getElementById("prodBadge").value.trim(),
    price: parseInt(document.getElementById("prodPrice").value, 10),
    stock: parseInt(document.getElementById("prodStock").value, 10),
    imgSrc: selectedImg,
    hue: selectedHue,
    blendBlack: selectedImg === "hoodie.png"
  };

  if (editId) {
    const idx = products.findIndex((p) => p.id === editId);
    if (idx !== -1) {
      products[idx] = { ...products[idx], ...payload };
    }
  } else {
    products.unshift({
      id: "PRD-" + Date.now().toString().slice(-4),
      ...payload
    });
  }

  saveProducts(products);
  closeProductModal();
  renderAllAdminData();
});

document.getElementById("resetCatalogBtn").addEventListener("click", () => {
  if (!confirm("Kembalikan katalog produk & stok ke pengaturan awal?")) return;
  saveProducts(DEFAULT_PRODUCTS);
  renderAllAdminData();
});

document.getElementById("closeProductModalBtn").addEventListener("click", closeProductModal);
document.getElementById("cancelProductModalBtn").addEventListener("click", closeProductModal);
productModalBackdrop.addEventListener("click", closeProductModal);

/* ==================== RENDER PELANGGAN ==================== */
function renderCustomersTable() {
  const users = getUsers();
  const orders = getOrders();
  const tbody = document.getElementById("customersTableBody");

  if (users.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:rgba(255,255,255,0.5);">Belum ada pelanggan yang mendaftar akun.</td></tr>`;
    return;
  }

  tbody.innerHTML = users
    .map((u, idx) => {
      const userOrdersCount = orders.filter((o) => o.customerEmail === u.email).length;
      return `
        <tr>
          <td>${idx + 1}</td>
          <td><strong>${u.name}</strong></td>
          <td>${u.email}</td>
          <td>${userOrdersCount} pesanan</td>
        </tr>
      `;
    })
    .join("");
}

window.addEventListener("storage", (e) => {
  if (e.key === "store_orders" || e.key === "store_products_db" || e.key === "store_users_db") {
    if (localStorage.getItem("store_admin_logged_in") === "true") {
      renderAllAdminData();
    }
  }
});

/* ==================== INIT ==================== */
function renderAllAdminData() {
  renderOverview();
  renderOrdersTable();
  renderProductsTable();
  renderCustomersTable();
}

checkAdminSession();