(function () {
  "use strict";
  var D = window.DOKAGE.data, S = window.DOKAGE.store;
  var esc = S.escapeHtml;
  var statusNames = { pending: "Ожидает оплаты", paid: "Оплачен", failed: "Ошибка оплаты" };
  var statusClass = { pending: "pending", paid: "paid", failed: "failed" };
  var dialog = document.getElementById("productDialog");
  var form = document.getElementById("productForm");
  var selectedProduct = null;

  function saveCatalog() {
    localStorage.setItem("dokage.catalog.v1", JSON.stringify({ products: D.products, categories: D.categories, collections: D.collections }));
  }
  function date(value) { return new Date(value).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" }); }
  function status(status) { return '<span class="admin-status admin-status--' + (statusClass[status] || "pending") + '">' + esc(statusNames[status] || status) + "</span>"; }
  function totalStock(p) { return D.sizes.reduce(function (sum, size) { return sum + (Number(p.stock[size]) || 0); }, 0); }
  function fillProductChoices(product) {
    var category = document.getElementById("productCategory");
    var collection = document.getElementById("productCollection");
    var categories = D.categories.filter(function (item) { return item.slug !== "all"; }).slice();
    var collections = D.collections.filter(function (item) { return item.slug !== "all"; }).slice();
    if (product.categorySlug && !categories.some(function (item) { return item.slug === product.categorySlug; })) categories.push({ slug: product.categorySlug, name: product.category || "Другая категория" });
    if (product.collectionSlug && !collections.some(function (item) { return item.slug === product.collectionSlug; })) collections.push({ slug: product.collectionSlug, name: product.collection || "Другая коллекция" });
    category.innerHTML = categories.map(function (item) { return '<option value="' + esc(item.slug) + '">' + esc(item.name) + '</option>'; }).join("");
    collection.innerHTML = collections.map(function (item) { return '<option value="' + esc(item.slug) + '">' + esc(item.name) + '</option>'; }).join("");
  }
  function createProductId(name) {
    var transliteration = { а:"a", б:"b", в:"v", г:"g", д:"d", е:"e", ё:"e", ж:"zh", з:"z", и:"i", й:"y", к:"k", л:"l", м:"m", н:"n", о:"o", п:"p", р:"r", с:"s", т:"t", у:"u", ф:"f", х:"h", ц:"ts", ч:"ch", ш:"sh", щ:"sch", ъ:"", ы:"y", ь:"", э:"e", ю:"yu", я:"ya" };
    var slug = String(name || "").toLowerCase().split("").map(function (char) { return transliteration[char] !== undefined ? transliteration[char] : char; }).join("").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    var base = slug || "product";
    var candidate = base, suffix = 2;
    while (D.products.some(function (item) { return item.id === candidate; })) candidate = base + "-" + suffix++;
    return candidate;
  }
  function productPreview(p) {
    var image = p.images && p.images.length ? p.images[0].src : p.drawing;
    return '<img class="admin-product-thumb" src="' + esc(image || "") + '" alt="">';
  }

  function renderOverview() {
    var orders = S.getOrders(), subscribers = S.getSubscribers(), revenue = orders.filter(function (o) { return o.status === "paid"; }).reduce(function (sum, o) { return sum + Number(o.total || 0); }, 0);
    document.getElementById("overviewPanel").innerHTML = '<div class="admin-kpis"><div class="admin-kpi"><span>Товары</span><strong>' + D.products.length + '</strong><small>моделей в каталоге</small></div><div class="admin-kpi"><span>Остаток</span><strong>' + D.products.reduce(function (sum, p) { return sum + totalStock(p); }, 0) + '</strong><small>единиц по размерам</small></div><div class="admin-kpi"><span>Заказы</span><strong>' + orders.length + '</strong><small>в этом браузере</small></div><div class="admin-kpi"><span>Выручка</span><strong>' + S.money(revenue) + '</strong><small>оплаченные заказы</small></div></div><div class="admin-overview-grid"><div class="admin-card"><div class="mono muted">СОСТОЯНИЕ МАГАЗИНА</div><h3>Каталог синхронизирован</h3><p class="admin-note">Изменения товаров сразу используются витриной на этом устройстве. Статистика и заказы пока локальные.</p></div><div class="admin-card"><div class="mono muted">БАЗА РАССЫЛКИ</div><div class="admin-big">' + subscribers.length + '</div><p class="admin-note">активных подписчиков</p></div></div>';
  }
  function renderProducts() {
    document.getElementById("productsTable").innerHTML = D.products.map(function (p) { return '<tr><td><div class="admin-product"><a href="product.html?id=' + encodeURIComponent(p.id) + '" target="_blank" rel="noopener" aria-label="Открыть товар">' + productPreview(p) + '</a><div><strong>' + esc(p.name) + '</strong><small>' + esc(p.color || "") + '</small></div></div></td><td>' + esc(p.category) + '</td><td>' + S.money(p.price) + '</td><td class="stock-inline">' + D.sizes.map(function (size) { return '<span title="' + size + '">' + (Number(p.stock[size]) || 0) + '</span>'; }).join("") + '</td><td class="admin-actions"><button class="text-button" data-edit="' + esc(p.id) + '">Изменить</button><button class="text-button text-button--danger" data-delete="' + esc(p.id) + '">Удалить</button></td></tr>'; }).join("") || '<tr><td colspan="5">Каталог пуст</td></tr>';
    document.querySelectorAll("[data-edit]").forEach(function (button) { button.addEventListener("click", function () { openProduct(button.getAttribute("data-edit")); }); });
    document.querySelectorAll("[data-delete]").forEach(function (button) { button.addEventListener("click", function () { var id = button.getAttribute("data-delete"); D.products = D.products.filter(function (p) { return p.id !== id; }); saveCatalog(); renderAll(); }); });
  }
  function renderOrders() {
    var orders = S.getOrders();
    document.getElementById("ordersTable").innerHTML = orders.length ? orders.map(function (o) { return '<tr><td><strong>' + esc(o.id) + '</strong></td><td>' + date(o.createdAt) + '</td><td>' + esc((o.customer && ((o.customer.firstName || "") + " " + (o.customer.lastName || ""))) || "—") + '<small>' + esc((o.customer && o.customer.email) || "") + '</small></td><td>' + S.money(o.total) + '</td><td><select class="admin-status-select" data-order-status="' + esc(o.id) + '"><option value="pending"' + (o.status === "pending" ? " selected" : "") + '>Ожидает оплаты</option><option value="paid"' + (o.status === "paid" ? " selected" : "") + '>Оплачен</option><option value="failed"' + (o.status === "failed" ? " selected" : "") + '>Ошибка оплаты</option></select></td><td><a class="text-button" href="order.html?id=' + encodeURIComponent(o.id) + '">Открыть</a></td></tr>'; }).join("") : '<tr><td colspan="6">Заказов пока нет</td></tr>';
    document.querySelectorAll("[data-order-status]").forEach(function (select) { select.addEventListener("change", function () { S.updateOrder(select.getAttribute("data-order-status"), { status: select.value }); renderOverview(); }); });
  }
  function renderMailing() {
    var list = S.getSubscribers(); document.getElementById("subscriberCount").textContent = list.length; document.getElementById("subscriberList").innerHTML = list.slice(0, 8).map(function (item) { return '<div class="subscriber-row"><span>' + esc(item.email) + '</span><small>' + date(item.createdAt) + '</small></div>'; }).join("") || '<p class="admin-note">Пока нет подписчиков.</p>';
  }
  function renderAll() { renderOverview(); renderProducts(); renderOrders(); renderMailing(); }
  function openProduct(id) {
    selectedProduct = id ? D.products.filter(function (p) { return p.id === id; })[0] : null;
    var p = selectedProduct || { id: "", name: "", category: "", categorySlug: "", collection: "CORE", collectionSlug: "core", price: 0, oldPrice: null, drawing: "assets/img/products/tee-black.svg", short: "", stock: {} };
    document.getElementById("productDialogTitle").textContent = selectedProduct ? "Редактировать товар" : "Новый товар";
    fillProductChoices(p);
    ["Name", "Price", "OldPrice", "Drawing", "Short"].forEach(function (key) { var el = document.getElementById("product" + key); if (el) el.value = p[key.charAt(0).toLowerCase() + key.slice(1)] == null ? "" : p[key.charAt(0).toLowerCase() + key.slice(1)]; });
    document.getElementById("productCategory").value = p.categorySlug || "tees";
    document.getElementById("productCollection").value = p.collectionSlug || "core";
    document.getElementById("productId").value = selectedProduct ? selectedProduct.id : "";
    document.getElementById("productCategorySlug").value = p.categorySlug || "tees";
    document.getElementById("productCollectionSlug").value = p.collectionSlug || "core";
    document.getElementById("productOriginalId").value = selectedProduct ? selectedProduct.id : "";
    document.getElementById("stockFields").innerHTML = D.sizes.map(function (size) { return '<label>' + size + '<input class="input" data-stock="' + size + '" type="number" min="0" value="' + (Number(p.stock[size]) || 0) + '"></label>'; }).join("");
    dialog.showModal();
  }
  form.addEventListener("submit", function (event) { event.preventDefault(); var originalId = document.getElementById("productOriginalId").value, p = selectedProduct || { images: [], badge: null, color: "Black", description: "", composition: "", fit: "", care: "", made: "Россия" }; p.name = document.getElementById("productName").value.trim(); p.id = originalId || createProductId(p.name); var categoryChoice = D.categories.filter(function (item) { return item.slug === document.getElementById("productCategory").value; })[0]; var collectionChoice = D.collections.filter(function (item) { return item.slug === document.getElementById("productCollection").value; })[0]; p.category = categoryChoice ? categoryChoice.name : ""; p.categorySlug = categoryChoice ? categoryChoice.slug : ""; p.collection = collectionChoice ? collectionChoice.name : ""; p.collectionSlug = collectionChoice ? collectionChoice.slug : ""; p.price = Number(document.getElementById("productPrice").value) || 0; p.oldPrice = Number(document.getElementById("productOldPrice").value) || null; p.drawing = document.getElementById("productDrawing").value.trim(); p.short = document.getElementById("productShort").value.trim(); p.stock = {}; D.sizes.forEach(function (size) { p.stock[size] = Number(form.querySelector('[data-stock="' + size + '"]').value) || 0; }); p.images = p.images && p.images.length ? p.images : [{ src: p.drawing, alt: p.name, type: "art" }]; if (!originalId) D.products.push(p); saveCatalog(); dialog.close(); renderAll(); });
  document.getElementById("productCategory").addEventListener("change", function () { document.getElementById("productCategorySlug").value = this.value; });
  document.getElementById("productCollection").addEventListener("change", function () { document.getElementById("productCollectionSlug").value = this.value; });
  document.getElementById("newProduct").addEventListener("click", function () { openProduct(); });
  document.querySelectorAll("[data-tab]").forEach(function (tab) { tab.addEventListener("click", function () { document.querySelectorAll("[data-tab]").forEach(function (item) { item.classList.toggle("is-active", item === tab); }); document.querySelectorAll("[data-panel]").forEach(function (panel) { panel.classList.toggle("is-active", panel.getAttribute("data-panel") === tab.getAttribute("data-tab")); }); }); });
  document.getElementById("exportCatalog").addEventListener("click", function () { download("dokage-catalog.json", JSON.stringify({ products: D.products, categories: D.categories, collections: D.collections }, null, 2), "application/json"); });
  document.getElementById("exportSubscribers").addEventListener("click", function () { download("dokage-subscribers.csv", "email;date\n" + S.getSubscribers().map(function (item) { return item.email + ";" + item.createdAt; }).join("\n"), "text/csv;charset=utf-8"); });
  document.getElementById("mailingForm").addEventListener("submit", function (event) { event.preventDefault(); var subject = document.getElementById("mailSubject").value, text = document.getElementById("mailText").value; window.location.href = "mailto:?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text + "\n\nПолучатели: " + S.getSubscribers().length + " подписчиков"); });
  function download(name, content, type) { var link = document.createElement("a"); link.href = URL.createObjectURL(new Blob([content], { type: type })); link.download = name; link.click(); URL.revokeObjectURL(link.href); }
  renderAll();
})();