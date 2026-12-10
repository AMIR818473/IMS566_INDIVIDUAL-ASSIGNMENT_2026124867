/* WearJe admin prototype — frontend-only data is kept in this browser. */
const STORAGE = {
  accounts: "wearje_accounts",
  session: "wearje_session",
  products: "wearje_products",
  orders: "wearje_orders"
};
const DEMO_ACCOUNT = { username: "admin", email: "admin@wearje.demo", password: "12345" };
const REPORT_YEAR = 2026;

function readStore(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.warn(`Could not read ${key} from browser storage.`, error);
    return fallback;
  }
}
function writeStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch (error) { alert("Your browser could not save this change. Please check available browser storage."); }
}
function money(value) {
  return "RM" + Number(value || 0).toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}
function csvCell(value) {
  const safe = String(value ?? "").replace(/\r?\n/g, " ");
  return `"${safe.replace(/"/g, '""')}"`;
}
function downloadCSV(filename, rows) {
  const csv = rows.map(row => row.map(csvCell).join(",")).join("\r\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function defaultProducts() {
  return [
    { id: "P001", name: "AeroLite Windbreaker", category: "Windbreaker", price: 129, stock: 32, colors: ["Black", "Stone", "Olive"], sizes: ["S", "M", "L", "XL"], description: "Lightweight outer layer made for movement." },
    { id: "P002", name: "Everyday Zip Hoodie", category: "Hoodie", price: 99, stock: 18, colors: ["Grey", "Black"], sizes: ["S", "M", "L", "XL", "XXL"], description: "A relaxed everyday hoodie with a clean finish." },
    { id: "P003", name: "Flex Training Shorts", category: "Shorts", price: 59, stock: 7, colors: ["Black", "Navy"], sizes: ["S", "M", "L", "XL"], description: "Comfortable shorts for training and downtime." },
    { id: "P004", name: "Core Performance Tee", category: "Shirt", price: 45, stock: 54, colors: ["White", "Charcoal", "Sage"], sizes: ["XS", "S", "M", "L", "XL"], description: "Breathable performance shirt for daily wear." },
    { id: "P005", name: "Trail Utility Jacket", category: "Jacket", price: 159, stock: 0, colors: ["Olive", "Black"], sizes: ["M", "L", "XL"], description: "A practical jacket with a versatile silhouette." },
    { id: "P006", name: "Cloud Knit Sweater", category: "Sweater", price: 89, stock: 14, colors: ["Oat", "Grey"], sizes: ["S", "M", "L", "XL"], description: "Soft knit layer for cooler days." },
    { id: "P007", name: "All-Weather Poncho", category: "Poncho", price: 79, stock: 23, colors: ["Slate", "Black"], sizes: ["Free Size"], description: "Easy coverage for unpredictable weather." },
    { id: "P008", name: "Pace Track Pants", category: "Pants", price: 89, stock: 26, colors: ["Black", "Grey"], sizes: ["S", "M", "L", "XL", "XXL"], description: "Tapered track pants with an easy fit." },
    { id: "P009", name: "Commuter Shell Jacket", category: "Jacket", price: 179, stock: 16, colors: ["Charcoal", "Sand"], sizes: ["S", "M", "L", "XL"], description: "A clean technical shell for city commutes." },
    { id: "P010", name: "Summit Packable Windbreaker", category: "Windbreaker", price: 149, stock: 9, colors: ["Sage", "Black", "Blue"], sizes: ["S", "M", "L", "XL", "XXL"], description: "Lightweight, packable protection for outdoor days." },
    { id: "P011", name: "Oversized Fleece Hoodie", category: "Hoodie", price: 119, stock: 21, colors: ["Ash Grey", "Cream", "Black"], sizes: ["S", "M", "L", "XL"], description: "A relaxed fit with a soft brushed interior." },
    { id: "P012", name: "Sprint Running Shorts", category: "Shorts", price: 49, stock: 42, colors: ["Black", "Navy", "Red"], sizes: ["XS", "S", "M", "L", "XL"], description: "Lightweight shorts designed for everyday runs." },
    { id: "P013", name: "Mesh Training Shirt", category: "Shirt", price: 55, stock: 31, colors: ["White", "Black", "Olive"], sizes: ["S", "M", "L", "XL", "XXL"], description: "A breathable training essential." },
    { id: "P014", name: "Water-Resistant Shell", category: "Jacket", price: 199, stock: 5, colors: ["Slate", "Black"], sizes: ["M", "L", "XL"], description: "Weather-ready coverage for outdoor adventures." },
    { id: "P015", name: "Studio Crewneck", category: "Sweater", price: 95, stock: 28, colors: ["Oat", "Moss", "Grey"], sizes: ["S", "M", "L", "XL"], description: "A versatile crewneck for warm-ups and rest days." },
    { id: "P016", name: "Tapered Jogger Pants", category: "Pants", price: 105, stock: 19, colors: ["Black", "Grey", "Navy"], sizes: ["S", "M", "L", "XL", "XXL"], description: "Everyday joggers with a tapered profile." },
    { id: "P017", name: "Court Polo Shirt", category: "Shirt", price: 69, stock: 34, colors: ["White", "Navy", "Sage"], sizes: ["S", "M", "L", "XL"], description: "A sporty polo for court and casual styling." },
    { id: "P018", name: "Active Compression Leggings", category: "Pants", price: 79, stock: 12, colors: ["Black", "Charcoal"], sizes: ["XS", "S", "M", "L", "XL"], description: "Stretch-fit leggings for low and high intensity sessions." },
    { id: "P019", name: "Drizzle Long Poncho", category: "Poncho", price: 99, stock: 8, colors: ["Stone", "Forest Green"], sizes: ["Free Size"], description: "A longer-cut poncho for rainy-day coverage." },
    { id: "P020", name: "Thermal Base Layer", category: "Other", price: 65, stock: 37, colors: ["Black", "White"], sizes: ["S", "M", "L", "XL"], description: "A close-fitting base layer for cooler conditions." }
  ];
}

function defaultOrders() {
  const products = defaultProducts();
  const customers = ["Aina Sofea", "Daniel Lee", "Nur Izzah", "Adam Hakim", "Sofia Tan", "Irfan Zaki", "Hannah Lim", "Amir Danish", "Alya Nordin", "Jason Wong", "Mira Syafiqah", "Faris Iskandar", "Nadia Yusuf", "Ryan Tan", "Qistina Omar", "Hakim Azlan"];
  const monthlyOrderCounts = [4, 5, 6, 5, 7, 4, 6, 7, 5, 8, 7, 8];
  const statusPatterns = [
    ["Completed", "Completed", "Pending", "Processing"],
    ["Completed", "Completed", "Completed", "Pending", "Processing"],
    ["Completed", "Completed", "Completed", "Completed", "Pending", "Processing"],
    ["Completed", "Completed", "Completed", "Pending", "Cancelled"],
    ["Completed", "Completed", "Completed", "Completed", "Pending", "Processing", "Cancelled"],
    ["Completed", "Completed", "Pending", "Processing"],
    ["Completed", "Completed", "Completed", "Completed", "Pending", "Processing"],
    ["Completed", "Completed", "Completed", "Completed", "Pending", "Processing", "Cancelled"],
    ["Completed", "Completed", "Pending", "Processing", "Cancelled"],
    ["Completed", "Completed", "Completed", "Completed", "Completed", "Pending", "Processing", "Cancelled"],
    ["Completed", "Completed", "Completed", "Completed", "Pending", "Processing", "Cancelled"],
    ["Completed", "Completed", "Completed", "Completed", "Completed", "Pending", "Processing", "Cancelled"]
  ];
  const days = [3, 7, 11, 15, 19, 22, 26, 28];
  const decemberDays = [1, 2, 3, 5, 7, 8, 9, 10];
  const orders = [];
  let sequence = 1;
  for (let month = 0; month < 12; month++) {
    for (let slot = 0; slot < monthlyOrderCounts[month]; slot++) {
      const product = products[(month * 3 + slot * 2) % products.length];
      const quantity = (slot === 2 || (month % 4 === 0 && slot === 3)) ? 2 : 1;
      const dateDay = month === 11 ? decemberDays[slot] : days[slot];
      const date = `${REPORT_YEAR}-${String(month + 1).padStart(2, "0")}-${String(dateDay).padStart(2, "0")}`;
      orders.push({
        id: `WJ26-${String(sequence).padStart(3, "0")}`,
        customer: customers[(sequence * 3 + month) % customers.length],
        item: `${product.name}${quantity > 1 ? ` × ${quantity}` : ""}`,
        date,
        total: Number((product.price * quantity).toFixed(2)),
        status: statusPatterns[month][slot]
      });
      sequence++;
    }
  }
  return orders;
}

function seedData() {
  if (!localStorage.getItem(STORAGE.accounts)) writeStore(STORAGE.accounts, [DEMO_ACCOUNT]);
  if (!localStorage.getItem(STORAGE.products)) writeStore(STORAGE.products, defaultProducts());
  if (!localStorage.getItem(STORAGE.orders)) writeStore(STORAGE.orders, defaultOrders());
}
seedData();

function showAuthMessage(message, type = "") {
  const el = document.getElementById("authMessage");
  if (el) { el.textContent = message; el.className = "auth-message " + type; }
}
function initAuth() {
  const form = document.getElementById("authForm");
  if (!form) return;
  let mode = "login";
  const title = document.getElementById("authTitle");
  const subtitle = document.getElementById("authSubtitle");
  const submit = document.getElementById("authSubmit");
  const emailGroup = document.getElementById("emailGroup");
  const confirmGroup = document.getElementById("confirmGroup");
  const demo = document.getElementById("demoNote");

  document.querySelectorAll("[data-auth-mode]").forEach(tab => tab.addEventListener("click", () => {
    mode = tab.dataset.authMode;
    document.querySelectorAll("[data-auth-mode]").forEach(item => item.classList.toggle("active", item === tab));
    const signup = mode === "signup";
    title.textContent = signup ? "Create your access." : "Welcome back.";
    subtitle.textContent = signup ? "Set up an administrator account for this browser." : "Sign in to continue to your WearJe dashboard.";
    emailGroup.hidden = !signup;
    confirmGroup.hidden = !signup;
    demo.hidden = signup;
    submit.innerHTML = signup ? 'Create admin account <span>↗</span>' : 'Log in to dashboard <span>↗</span>';
    document.getElementById("adminPassword").autocomplete = signup ? "new-password" : "current-password";
    showAuthMessage("");
  }));

  document.getElementById("togglePassword")?.addEventListener("click", event => {
    const input = document.getElementById("adminPassword");
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    event.currentTarget.textContent = show ? "Hide" : "Show";
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const username = document.getElementById("adminName").value.trim();
    const password = document.getElementById("adminPassword").value;
    const accounts = readStore(STORAGE.accounts, [DEMO_ACCOUNT]);
    if (!username || !password) return showAuthMessage("Please complete the required fields.");

    if (mode === "login") {
      const account = accounts.find(item => item.username.toLowerCase() === username.toLowerCase() && item.password === password);
      if (!account) return showAuthMessage("That username or password doesn't match. Please try again.");
      writeStore(STORAGE.session, { username: account.username, email: account.email || "" });
      window.location.href = "dashboard.html";
      return;
    }

    const email = document.getElementById("adminEmail").value.trim();
    const confirm = document.getElementById("confirmPassword").value;
    if (!email || !document.getElementById("adminEmail").checkValidity()) return showAuthMessage("Please enter a valid email address.");
    if (password.length < 5) return showAuthMessage("Use a password with at least 5 characters.");
    if (password !== confirm) return showAuthMessage("Your passwords do not match.");
    if (accounts.some(item => item.username.toLowerCase() === username.toLowerCase())) return showAuthMessage("That username is already registered.");
    accounts.push({ username, email, password });
    writeStore(STORAGE.accounts, accounts);
    writeStore(STORAGE.session, { username, email });
    showAuthMessage("Account created. Opening your dashboard…", "success");
    window.setTimeout(() => { window.location.href = "dashboard.html"; }, 500);
  });
}

function requireSession() {
  const session = readStore(STORAGE.session, null);
  if (!session) { window.location.href = "index.html"; return null; }
  return session;
}
function initShell() {
  if (!document.body.classList.contains("app-page")) return null;
  const session = requireSession();
  if (!session) return null;
  const display = document.getElementById("adminDisplay");
  if (display) display.textContent = session.username;
  const welcome = document.getElementById("welcomeName");
  if (welcome) welcome.textContent = session.username;
  const today = document.getElementById("todayLabel");
  if (today) today.textContent = new Date().toLocaleDateString("en-MY", { day: "numeric", month: "short", year: "numeric" });
  const page = location.pathname.split("/").pop().replace(".html", "");
  document.querySelectorAll(".side-link[data-page]").forEach(link => link.classList.toggle("active", link.dataset.page === page));
  const current = document.getElementById("currentPage");
  if (current) current.textContent = page === "dashboard" ? "Overview" : page.charAt(0).toUpperCase() + page.slice(1);
  document.querySelectorAll("[data-logout]").forEach(button => button.addEventListener("click", () => {
    localStorage.removeItem(STORAGE.session);
    window.location.href = "index.html";
  }));
  const sidebar = document.getElementById("sidebar");
  const scrim = document.getElementById("mobileScrim");
  document.getElementById("menuToggle")?.addEventListener("click", () => { sidebar?.classList.add("open"); scrim?.classList.add("show"); });
  scrim?.addEventListener("click", () => { sidebar?.classList.remove("open"); scrim.classList.remove("show"); });
  updateNavCounts();
  return session;
}
function updateNavCounts() {
  const products = readStore(STORAGE.products, []);
  const orders = readStore(STORAGE.orders, []);
  const p = document.getElementById("navProductCount");
  const o = document.getElementById("navOrderCount");
  if (p) p.textContent = products.length;
  if (o) o.textContent = orders.length;
}
function statusClass(status) {
  return status === "Completed" ? "status-in" : status === "Cancelled" ? "status-out" : "status-low";
}
function formatDate(date) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-MY", { day: "2-digit", month: "short", year: "numeric" });
}
function getYearReport(orders, year) {
  const months = Array.from({ length: 12 }, (_, index) => ({
    month: index,
    label: new Date(year, index, 1).toLocaleDateString("en-MY", { month: "long" }),
    orders: 0,
    completed: 0,
    sales: 0
  }));
  orders.forEach(order => {
    const date = new Date(order.date + "T00:00:00");
    if (date.getFullYear() !== year) return;
    const row = months[date.getMonth()];
    row.orders += 1;
    if (order.status === "Completed") {
      row.completed += 1;
      row.sales += Number(order.total) || 0;
    }
  });
  return months;
}

function initDashboard() {
  const canvas = document.getElementById("salesChart");
  if (!canvas) return;
  const products = readStore(STORAGE.products, []);
  const orders = readStore(STORAGE.orders, []);
  const completedOrders = orders.filter(order => order.status === "Completed");
  const revenue = completedOrders.reduce((sum, order) => sum + (Number(order.total) || 0), 0);
  document.getElementById("statProducts").textContent = products.length;
  document.getElementById("statOrders").textContent = orders.length;
  document.getElementById("statRevenue").textContent = money(revenue);
  document.getElementById("statPending").textContent = orders.filter(order => order.status === "Pending").length;

  const available = products.reduce((sum, product) => sum + Math.max(0, Number(product.stock) || 0), 0);
  const low = products.filter(product => Number(product.stock) > 0 && Number(product.stock) <= 10).length;
  const out = products.filter(product => Number(product.stock) === 0).length;
  document.getElementById("stockAvailable").textContent = available;
  document.getElementById("lowStock").textContent = low;
  document.getElementById("outStock").textContent = out;
  const stockedProducts = products.filter(product => Number(product.stock) > 0).length;
  const stockCoverage = products.length ? (stockedProducts / products.length) * 100 : 0;
  document.getElementById("stockBar").style.width = `${stockCoverage}%`;

  const report = getYearReport(orders, REPORT_YEAR);
  const annualOrders = report.reduce((sum, month) => sum + month.orders, 0);
  const annualCompleted = report.reduce((sum, month) => sum + month.completed, 0);
  const annualSales = report.reduce((sum, month) => sum + month.sales, 0);
  document.getElementById("chartTotal").textContent = money(annualSales) + " total";
  document.getElementById("monthlyReportBody").innerHTML = report.map(month =>
    `<tr><td class="month-cell">${month.label}</td><td>${month.orders}</td><td>${month.completed}</td><td class="price-cell">${money(month.sales)}</td></tr>`
  ).join("");
  document.getElementById("annualOrderTotal").textContent = annualOrders;
  document.getElementById("annualCompletedTotal").textContent = annualCompleted;
  document.getElementById("annualSalesTotal").textContent = money(annualSales);

  if (window.Chart) {
    new Chart(canvas, {
      type: "bar",
      data: {
        labels: report.map(month => month.label.slice(0, 3)),
        datasets: [
          {
            type: "bar", label: "Completed sales", data: report.map(month => month.sales),
            yAxisID: "ySales", backgroundColor: "#91a18b", hoverBackgroundColor: "#596b57",
            borderRadius: 5, maxBarThickness: 25
          },
          {
            type: "line", label: "Orders received", data: report.map(month => month.orders),
            yAxisID: "yOrders", borderColor: "#444e45", backgroundColor: "#444e45",
            pointBackgroundColor: "#444e45", pointRadius: 3, pointHoverRadius: 5,
            borderWidth: 2, tension: 0.32
          }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: context => context.dataset.yAxisID === "ySales" ? ` Sales: ${money(context.raw)}` : ` Orders: ${context.raw}` } }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: "#9ba197", font: { size: 9 } } },
          ySales: { type: "linear", position: "left", beginAtZero: true, grid: { color: "#f0f2ee" }, ticks: { color: "#9ba197", font: { size: 9 }, callback: value => "RM" + value } },
          yOrders: { type: "linear", position: "right", beginAtZero: true, grid: { drawOnChartArea: false }, ticks: { precision: 0, color: "#9ba197", font: { size: 9 } } }
        }
      }
    });
  }

  document.getElementById("exportSalesBtn")?.addEventListener("click", () => {
    const rows = [["Month", "Orders received", "Completed orders", "Sales revenue (RM)"]];
    report.forEach(month => rows.push([month.label, month.orders, month.completed, month.sales.toFixed(2)]));
    rows.push(["YEAR TOTAL", annualOrders, annualCompleted, annualSales.toFixed(2)]);
    downloadCSV(`WearJe-${REPORT_YEAR}-annual-sales-report.csv`, rows);
  });

  const recentBody = document.getElementById("recentOrdersBody");
  recentBody.innerHTML = orders.slice().sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)).slice(0, 5).map(order =>
    `<tr><td class="order-id">${escapeHTML(order.id)}</td><td class="customer-cell">${escapeHTML(order.customer)}</td><td>${formatDate(order.date)}</td><td class="price-cell">${money(order.total)}</td><td><span class="status-pill ${statusClass(order.status)}">${escapeHTML(order.status)}</span></td></tr>`
  ).join("") || `<tr><td colspan="5" class="empty-state">No orders yet.</td></tr>`;
}

function showToast(message) {
  const toastEl = document.getElementById("appToast");
  const msg = document.getElementById("toastMessage");
  if (!toastEl || !window.bootstrap) return;
  msg.textContent = message;
  bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2400 }).show();
}
function colourHex(name) {
  const map = { black: "#252725", grey: "#9da19b", gray: "#9da19b", stone: "#c5c2b8", olive: "#778267", white: "#f5f5f1", navy: "#303e56", charcoal: "#4d514f", sage: "#aab8a4", oat: "#d7cbb7", slate: "#727e88", blue: "#607f9f", red: "#b96e68", cream: "#e9e1d3", moss: "#78866a", sand: "#c7b69b", "ash grey": "#a9aaa5", "forest green": "#425a48" };
  return map[name.toLowerCase()] || "#b4bbb0";
}
function productStatus(stock) {
  return Number(stock) === 0 ? ["Out of stock", "status-out"] : Number(stock) <= 10 ? ["Low stock", "status-low"] : ["In stock", "status-in"];
}

function initProducts() {
  const tbody = document.getElementById("productsBody");
  if (!tbody) return;
  const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("productModal"));
  let products = readStore(STORAGE.products, []);
  const search = document.getElementById("productSearch");
  const filter = document.getElementById("categoryFilter");

  function refreshCategories() {
    const selected = filter.value;
    const categories = [...new Set(products.map(product => product.category))].sort();
    filter.innerHTML = '<option value="all">All categories</option>' + categories.map(category => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join("");
    filter.value = categories.includes(selected) ? selected : "all";
  }
  function render() {
    products = readStore(STORAGE.products, []);
    const term = search.value.toLowerCase();
    const category = filter.value;
    const shown = products.filter(product => (category === "all" || product.category === category) && [product.name, product.category, product.id, ...(product.colors || []), ...(product.sizes || [])].join(" ").toLowerCase().includes(term));
    tbody.innerHTML = shown.map(product => {
      const [label, cls] = productStatus(product.stock);
      const dots = (product.colors || []).slice(0, 4).map(color => `<i class="colour-dot" title="${escapeHTML(color)}" style="background:${colourHex(color)}"></i>`).join("");
      return `<tr><td><div class="product-name-cell"><span class="product-thumb">${escapeHTML(product.category.slice(0, 1).toUpperCase())}</span><div><strong>${escapeHTML(product.name)}</strong><small>${escapeHTML(product.id)}</small></div></div></td><td>${escapeHTML(product.category)}</td><td class="price-cell">${money(product.price)}</td><td><div class="colour-dots">${dots}</div></td><td class="size-list">${escapeHTML((product.sizes || []).join(", "))}</td><td class="stock-cell">${Number(product.stock)}</td><td><span class="status-pill ${cls}">${label}</span></td><td><div class="row-actions"><button class="icon-action" type="button" data-edit="${escapeHTML(product.id)}" aria-label="Edit ${escapeHTML(product.name)}">✎</button><button class="icon-action" type="button" data-delete="${escapeHTML(product.id)}" aria-label="Delete ${escapeHTML(product.name)}">×</button></div></td></tr>`;
    }).join("") || `<tr><td colspan="8" class="empty-state">No products match your search.</td></tr>`;
    document.getElementById("productTotal").textContent = products.length;
    document.getElementById("categoryTotal").textContent = new Set(products.map(product => product.category)).size;
    document.getElementById("lowStockTotal").textContent = products.filter(product => Number(product.stock) <= 10).length;
    document.getElementById("productShowing").textContent = `Showing ${shown.length} of ${products.length} products`;
    updateNavCounts();
  }
  function resetForm() {
    document.getElementById("productForm").reset();
    document.getElementById("editProductId").value = "";
    document.getElementById("productModalTitle").textContent = "Add a product";
    document.getElementById("productFeedback").textContent = "";
  }

  document.getElementById("addProductBtn").addEventListener("click", () => { resetForm(); modal.show(); });
  document.getElementById("exportProductsBtn")?.addEventListener("click", () => {
    const rows = [["Product ID", "Product", "Category", "Price (RM)", "Stock", "Colours", "Sizes", "Description"]];
    products.forEach(product => rows.push([product.id, product.name, product.category, Number(product.price).toFixed(2), product.stock, (product.colors || []).join(" / "), (product.sizes || []).join(" / "), product.description || ""]));
    downloadCSV("WearJe-product-inventory.csv", rows);
  });

  document.getElementById("productForm").addEventListener("submit", event => {
    event.preventDefault();
    const id = document.getElementById("editProductId").value;
    const name = document.getElementById("productName").value.trim();
    const price = Number(document.getElementById("productPrice").value);
    const stock = Number(document.getElementById("productStock").value);
    const colors = document.getElementById("productColors").value.split(",").map(value => value.trim()).filter(Boolean);
    const sizes = document.getElementById("productSizes").value.split(",").map(value => value.trim()).filter(Boolean);
    if (!name || !Number.isFinite(price) || price < 0 || !Number.isInteger(stock) || stock < 0 || !colors.length || !sizes.length) {
      document.getElementById("productFeedback").textContent = "Enter a product name, valid price and stock, plus at least one colour and size.";
      return;
    }
    const product = {
      id: id || "P" + Date.now().toString().slice(-6), name,
      category: document.getElementById("productCategory").value, price, stock, colors, sizes,
      description: document.getElementById("productDescription").value.trim()
    };
    const next = id ? products.map(item => item.id === id ? product : item) : [product, ...products];
    writeStore(STORAGE.products, next);
    modal.hide();
    refreshCategories();
    render();
    showToast(id ? "Product updated successfully." : "New product added successfully.");
  });

  tbody.addEventListener("click", event => {
    const edit = event.target.closest("[data-edit]");
    const del = event.target.closest("[data-delete]");
    if (edit) {
      const product = products.find(item => item.id === edit.dataset.edit);
      if (!product) return;
      document.getElementById("editProductId").value = product.id;
      document.getElementById("productName").value = product.name;
      document.getElementById("productCategory").value = product.category;
      document.getElementById("productPrice").value = product.price;
      document.getElementById("productStock").value = product.stock;
      document.getElementById("productColors").value = product.colors.join(", ");
      document.getElementById("productSizes").value = product.sizes.join(", ");
      document.getElementById("productDescription").value = product.description || "";
      document.getElementById("productModalTitle").textContent = "Edit product";
      document.getElementById("productFeedback").textContent = "";
      modal.show();
    }
    if (del) {
      const product = products.find(item => item.id === del.dataset.delete);
      if (product && confirm(`Delete "${product.name}" from the inventory?`)) {
        writeStore(STORAGE.products, products.filter(item => item.id !== product.id));
        refreshCategories();
        render();
        showToast("Product deleted.");
      }
    }
  });
  search.addEventListener("input", render);
  filter.addEventListener("change", render);
  refreshCategories();
  render();
}

function initOrders() {
  const tbody = document.getElementById("ordersBody");
  if (!tbody) return;
  const search = document.getElementById("orderSearch");
  const filter = document.getElementById("statusFilter");
  const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("orderModal"));
  const orderProduct = document.getElementById("orderProduct");
  const quantityInput = document.getElementById("orderQuantity");

  function populateOrderProducts() {
    const products = readStore(STORAGE.products, []);
    orderProduct.innerHTML = '<option value="">Choose a product</option>' + products.map(product =>
      `<option value="${escapeHTML(product.id)}" ${Number(product.stock) === 0 ? "disabled" : ""}>${escapeHTML(product.name)} — ${money(product.price)}${Number(product.stock) === 0 ? " (out of stock)" : ""}</option>`
    ).join("");
    updateOrderPreview();
  }
  function updateOrderPreview() {
    const products = readStore(STORAGE.products, []);
    const product = products.find(item => item.id === orderProduct.value);
    const quantity = Math.max(1, Number(quantityInput.value) || 1);
    document.getElementById("orderTotalPreview").textContent = money(product ? product.price * quantity : 0);
  }
  function render() {
    const orders = readStore(STORAGE.orders, []);
    const term = search.value.toLowerCase();
    const status = filter.value;
    const shown = orders.filter(order => (status === "all" || order.status === status) && [order.id, order.customer, order.item, order.date].join(" ").toLowerCase().includes(term));
    tbody.innerHTML = shown.slice().sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)).map(order =>
      `<tr><td class="order-id">${escapeHTML(order.id)}</td><td class="customer-cell">${escapeHTML(order.customer)}</td><td>${escapeHTML(order.item)}</td><td>${formatDate(order.date)}</td><td class="price-cell">${money(order.total)}</td><td><span class="status-pill ${statusClass(order.status)}">${escapeHTML(order.status)}</span></td><td><select class="status-select" data-order-status="${escapeHTML(order.id)}" aria-label="Update status for ${escapeHTML(order.id)}">${["Pending", "Processing", "Completed", "Cancelled"].map(statusName => `<option ${order.status === statusName ? "selected" : ""}>${statusName}</option>`).join("")}</select></td></tr>`
    ).join("") || `<tr><td colspan="7" class="empty-state">No orders match your search.</td></tr>`;
    document.getElementById("orderTotal").textContent = orders.length;
    document.getElementById("pendingTotal").textContent = orders.filter(order => order.status === "Pending").length;
    document.getElementById("completedTotal").textContent = orders.filter(order => order.status === "Completed").length;
    document.getElementById("cancelledTotal").textContent = orders.filter(order => order.status === "Cancelled").length;
    document.getElementById("orderShowing").textContent = `Showing ${shown.length} of ${orders.length} orders`;
    updateNavCounts();
  }

  document.getElementById("addOrderBtn").addEventListener("click", () => {
    document.getElementById("orderForm").reset();
    document.getElementById("orderDate").value = new Date().toISOString().slice(0, 10);
    document.getElementById("orderFeedback").textContent = "";
    populateOrderProducts();
    modal.show();
  });
  orderProduct.addEventListener("change", updateOrderPreview);
  quantityInput.addEventListener("input", updateOrderPreview);

  document.getElementById("orderForm").addEventListener("submit", event => {
    event.preventDefault();
    const products = readStore(STORAGE.products, []);
    const product = products.find(item => item.id === orderProduct.value);
    const customer = document.getElementById("orderCustomer").value.trim();
    const quantity = Number(quantityInput.value);
    const date = document.getElementById("orderDate").value;
    const feedback = document.getElementById("orderFeedback");
    if (!customer || !product || !Number.isInteger(quantity) || quantity < 1 || !date) {
      feedback.textContent = "Please complete all fields with valid values.";
      return;
    }
    if (quantity > Number(product.stock)) {
      feedback.textContent = `Only ${product.stock} unit(s) are currently available for this product.`;
      return;
    }
    const orders = readStore(STORAGE.orders, []);
    const order = {
      id: `WJ-${Date.now().toString().slice(-8)}`,
      customer,
      item: `${product.name}${quantity > 1 ? ` × ${quantity}` : ""}`,
      productId: product.id,
      quantity,
      stockDeducted: true,
      date,
      total: Number((Number(product.price) * quantity).toFixed(2)),
      status: "Pending"
    };
    product.stock = Number(product.stock) - quantity;
    writeStore(STORAGE.products, products);
    orders.push(order);
    writeStore(STORAGE.orders, orders);
    modal.hide();
    render();
    showToast("New order created and marked as Pending.");
  });

  document.getElementById("exportOrdersBtn")?.addEventListener("click", () => {
    const orders = readStore(STORAGE.orders, []).slice().sort((a, b) => a.date.localeCompare(b.date));
    const rows = [["Order ID", "Customer", "Item", "Product ID", "Quantity", "Date", "Total (RM)", "Status"]];
    orders.forEach(order => rows.push([order.id, order.customer, order.item, order.productId || "", order.quantity || "", order.date, Number(order.total).toFixed(2), order.status]));
    downloadCSV("WearJe-orders.csv", rows);
  });

  tbody.addEventListener("change", event => {
    const select = event.target.closest("[data-order-status]");
    if (!select) return;
    const orders = readStore(STORAGE.orders, []);
    const order = orders.find(item => item.id === select.dataset.orderStatus);
    if (order) {
      const previousStatus = order.status;
      const nextStatus = select.value;
      const products = readStore(STORAGE.products, []);
      const linkedProduct = order.productId ? products.find(item => item.id === order.productId) : null;
      if (order.stockDeducted && linkedProduct && previousStatus !== "Cancelled" && nextStatus === "Cancelled") {
        linkedProduct.stock = Number(linkedProduct.stock) + Number(order.quantity || 0);
        order.stockDeducted = false;
        writeStore(STORAGE.products, products);
      } else if (!order.stockDeducted && linkedProduct && previousStatus === "Cancelled" && nextStatus !== "Cancelled") {
        if (Number(linkedProduct.stock) < Number(order.quantity || 0)) {
          alert("There is not enough stock available to reopen this cancelled order.");
          select.value = previousStatus;
          return;
        }
        linkedProduct.stock = Number(linkedProduct.stock) - Number(order.quantity || 0);
        order.stockDeducted = true;
        writeStore(STORAGE.products, products);
      }
      order.status = nextStatus;
      writeStore(STORAGE.orders, orders);
      render();
      showToast("Order status updated.");
    }
  });
  search.addEventListener("input", render);
  filter.addEventListener("change", render);
  render();
}

document.addEventListener("DOMContentLoaded", () => {
  initAuth();
  if (document.body.classList.contains("app-page")) {
    const session = initShell();
    if (session) {
      initDashboard();
      initProducts();
      initOrders();
    }
  }
});
