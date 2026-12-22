/* ==========================================================================
   DOKAGE — core: formatting, storage, cart, orders
   ========================================================================== */

(function () {
  "use strict";

  var D = window.DOKAGE.data;
  var CART_KEY = "dokage.cart.v1";
  var ORDER_KEY = "dokage.orders.v1";
  var DRAFT_KEY = "dokage.checkout.v1";
  var SUB_KEY = "dokage.subscribed.v1";
  var SUBSCRIBERS_KEY = "dokage.subscribers.v1";
  var ORDER_COUNTER = "dokage.orderCounter.v1";

  function getSubscribers() {
    var subscribers = read(SUBSCRIBERS_KEY, []);
    return Array.isArray(subscribers) ? subscribers : [];
  }

  function addSubscriber(email) {
    var normalized = String(email || "").trim().toLowerCase();
    if (!normalized) return false;
    var subscribers = getSubscribers();
    if (!subscribers.some(function (item) { return item.email === normalized; })) {
      subscribers.unshift({ email: normalized, createdAt: new Date().toISOString(), status: "active" });
      write(SUBSCRIBERS_KEY, subscribers);
    }
    return true;
  }

  function safeParse(raw, fallback) {
    try {
      var value = JSON.parse(raw);
      return value == null ? fallback : value;
    } catch (e) {
      return fallback;
    }
  }

  function read(key, fallback) {
    try {
      return safeParse(window.localStorage.getItem(key), fallback);
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function money(value) {
    var n = Number(value) || 0;
    return new Intl.NumberFormat("ru-RU").format(n).replace(/\s/g, "\u00A0") + "\u00A0₽";
  }

  function plural(n, one, few, many) {
    var abs = Math.abs(n) % 100;
    var last = abs % 10;
    if (abs > 10 && abs < 20) return many;
    if (last > 1 && last < 5) return few;
    if (last === 1) return one;
    return many;
  }

  function itemsWord(n) {
    return plural(n, "товар", "товара", "товаров");
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function product(id) {
    return D.products.filter(function (p) { return p.id === id; })[0] || null;
  }

  function totalStock(p) {
    return D.sizes.reduce(function (sum, size) { return sum + (Number(p.stock[size]) || 0); }, 0);
  }

  function sizeAvailable(p, size) {
    return !!p && (Number(p.stock[size]) || 0) > 0;
  }

  /* ------------------------------ cart ------------------------------ */

  function normalizeCart(cart) {
    if (!cart || !Array.isArray(cart.items)) return { items: [] };
    cart.items = cart.items.filter(function (line) {
      var p = product(line.productId);
      if (!p || D.sizes.indexOf(line.size) === -1) return false;
      line.qty = Math.max(1, Math.min(Number(line.qty) || 1, D.config.maxQtyPerLine));
      return sizeAvailable(p, line.size);
    });
    return cart;
  }

  function getCart() {
    return normalizeCart(read(CART_KEY, { items: [] }));
  }

  function saveCart(cart) {
    write(CART_KEY, cart);
    emit("dokage:cart", detail(cart));
  }

  function detail(cart) {
    cart = normalizeCart(cart || getCart());
    var lines = cart.items.map(function (line) {
      var p = product(line.productId);
      return {
        productId: p.id,
        size: line.size,
        qty: line.qty,
        product: p,
        lineTotal: p.price * line.qty,
        maxQty: Math.min(Number(p.stock[line.size]) || 0, D.config.maxQtyPerLine)
      };
    });
    var count = lines.reduce(function (sum, l) { return sum + l.qty; }, 0);
    var subtotal = lines.reduce(function (sum, l) { return sum + l.lineTotal; }, 0);
    return { items: lines, count: count, subtotal: subtotal };
  }

  function cartCount() {
    return getCart().items.reduce(function (sum, l) { return sum + l.qty; }, 0);
  }

  function cartSubtotal() {
    return detail().subtotal;
  }

  function add(productId, size, qty) {
    var p = product(productId);
    if (!p) return { ok: false, error: "Товар не найден" };
    size = size || "";
    if (D.sizes.indexOf(size) === -1) return { ok: false, error: "Выберите размер" };
    if (!sizeAvailable(p, size)) return { ok: false, error: "Этот размер распродан" };

    qty = Math.max(1, Number(qty) || 1);
    var cart = getCart();
    var existing = cart.items.filter(function (l) { return l.productId === productId && l.size === size; })[0];
    var stock = Number(p.stock[size]) || 0;

    if (existing) {
      existing.qty = Math.min(existing.qty + qty, stock, D.config.maxQtyPerLine);
    } else {
      cart.items.push({ productId: productId, size: size, qty: Math.min(qty, stock, D.config.maxQtyPerLine) });
    }
    saveCart(cart);
    return { ok: true, cart: detail(cart) };
  }

  function remove(productId, size) {
    var cart = getCart();
    cart.items = cart.items.filter(function (l) { return !(l.productId === productId && l.size === size); });
    saveCart(cart);
    return detail(cart);
  }

  function setQty(productId, size, qty) {
    var cart = getCart();
    var line = cart.items.filter(function (l) { return l.productId === productId && l.size === size; })[0];
    if (!line) return detail(cart);
    var stock = Number(product(productId).stock[size]) || 0;
    line.qty = Math.max(0, Math.min(Number(qty) || 0, stock, D.config.maxQtyPerLine));
    if (line.qty === 0) {
      cart.items = cart.items.filter(function (l) { return l !== line; });
    }
    saveCart(cart);
    return detail(cart);
  }

  function changeSize(productId, fromSize, toSize) {
    var p = product(productId);
    if (!p || !sizeAvailable(p, toSize)) return { ok: false, error: "Этот размер распродан" };
    var cart = getCart();
    var line = cart.items.filter(function (l) { return l.productId === productId && l.size === fromSize; })[0];
    if (!line) return { ok: false, error: "Позиция не найдена" };
    var target = cart.items.filter(function (l) { return l.productId === productId && l.size === toSize; })[0];
    if (target) {
      target.qty = Math.min(target.qty + line.qty, Number(p.stock[toSize]) || 0, D.config.maxQtyPerLine);
      cart.items = cart.items.filter(function (l) { return l !== line; });
    } else {
      line.size = toSize;
    }
    saveCart(cart);
    return { ok: true, cart: detail(cart) };
  }

  function clear() {
    saveCart({ items: [] });
  }

  function shipping(methodId, subtotal) {
    var method = D.deliveryMethods.filter(function (m) { return m.id === methodId; })[0];
    if (!method) return null;
    var sub = typeof subtotal === "number" ? subtotal : cartSubtotal();
    var free = sub >= D.config.freeShippingFrom;
    return {
      id: method.id,
      name: method.name,
      eta: method.eta,
      price: free ? 0 : method.price,
      basePrice: method.price,
      free: free
    };
  }

  /* ----------------------------- orders ----------------------------- */

  function getOrders() {
    var orders = read(ORDER_KEY, []);
    return Array.isArray(orders) ? orders : [];
  }

  function saveOrders(orders) {
    write(ORDER_KEY, orders);
  }

  function nextNumber() {
    var stored = read(ORDER_COUNTER, null);
    var now = new Date();
    var day = now.getFullYear().toString().slice(2) +
      String(now.getMonth() + 1).padStart(2, "0") +
      String(now.getDate()).padStart(2, "0");
    var seq = stored && stored.day === day ? (stored.seq || 0) + 1 : 1;
    write(ORDER_COUNTER, { day: day, seq: seq });
    return "DK-" + day + "-" + String(seq + 1000).slice(-4);
  }

  function createOrder(payload) {
    var cart = detail();
    if (!cart.items.length) return null;
    var delivery = shipping(payload.deliveryMethod, cart.subtotal);
    var order = {
      id: nextNumber(),
      createdAt: new Date().toISOString(),
      status: "pending",
      customer: payload.customer,
      deliveryMethod: payload.deliveryMethod,
      delivery: {
        method: delivery && delivery.name,
        price: delivery ? delivery.price : 0,
        eta: delivery ? delivery.eta : "",
        country: payload.country,
        city: payload.city,
        address: payload.address,
        comment: payload.comment || ""
      },
      paymentMethod: payload.paymentMethod,
      items: cart.items.map(function (l) {
        return {
          productId: l.productId,
          name: l.product.name,
          color: l.product.color,
          size: l.size,
          qty: l.qty,
          price: l.product.price,
          drawing: l.product.drawing
        };
      }),
      subtotal: cart.subtotal,
      shipping: delivery ? delivery.price : 0,
      total: cart.subtotal + (delivery ? delivery.price : 0)
    };
    var orders = getOrders();
    orders.unshift(order);
    saveOrders(orders);
    write("dokage.lastOrder.v1", order.id);
    return order;
  }

  function getOrder(id) {
    return getOrders().filter(function (o) { return o.id === id; })[0] || null;
  }

  function updateOrder(id, patch) {
    var orders = getOrders();
    var order = orders.filter(function (o) { return o.id === id; })[0];
    if (!order) return null;
    Object.keys(patch).forEach(function (key) { order[key] = patch[key]; });
    saveOrders(orders);
    return order;
  }

  function statusLabel(status) {
    if (status === "paid") return "Оплачен";
    if (status === "failed") return "Оплата не прошла";
    return "Ожидает оплаты";
  }

  function saveDraft(data) {
    write(DRAFT_KEY, data);
  }

  function getDraft() {
    return read(DRAFT_KEY, null);
  }

  function emit(name, payload) {
    try {
      window.dispatchEvent(new CustomEvent(name, { detail: payload }));
    } catch (e) { /* noop */ }
  }

  function param(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function isSubscribed() {
    return read(SUB_KEY, false) === true;
  }

  function subscribe(email) {
    write(SUB_KEY, true);
    if (email) addSubscriber(email);
  }

  window.DOKAGE.store = {
    money: money,
    plural: plural,
    itemsWord: itemsWord,
    escapeHtml: escapeHtml,
    product: product,
    totalStock: totalStock,
    sizeAvailable: sizeAvailable,
    getCart: getCart,
    cartDetail: detail,
    cartCount: cartCount,
    cartSubtotal: cartSubtotal,
    add: add,
    remove: remove,
    setQty: setQty,
    changeSize: changeSize,
    clear: clear,
    shipping: shipping,
    getOrders: getOrders,
    createOrder: createOrder,
    getOrder: getOrder,
    updateOrder: updateOrder,
    statusLabel: statusLabel,
    saveDraft: saveDraft,
    getDraft: getDraft,
    param: param,
    isSubscribed: isSubscribed,
    subscribe: subscribe,
    getSubscribers: getSubscribers,
    addSubscriber: addSubscriber
  };
})();
