/* ==========================================================================
   DOKAGE — ui chrome: header, footer, cart drawer, toasts, modals, reveal
   ========================================================================== */

(function () {
  "use strict";

  var S = window.DOKAGE.store;
  var D = window.DOKAGE.data;
  var esc = S.escapeHtml;
  var page = document.body.getAttribute("data-page") || "";

  var ICONS = {
    arrowRight: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5"/></svg>',
    arrowLeft: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M14 8H3M7 3.5 2.5 8 7 12.5"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5"/></svg>',
    arrowDown: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M8 2v11M3.5 9 8 13.5 12.5 9"/></svg>',
    close: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13"/></svg>',
    plus: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M8 2.5v11M2.5 8h11"/></svg>',
    minus: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2.5 8h11"/></svg>',
    bag: '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M3.2 6.2h11.6l.9 9.3H2.3l.9-9.3Z"/><path d="M6 6.2V5a3 3 0 0 1 6 0v1.2"/></svg>',
    zoom: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3M7 5v4M5 7h4"/></svg>',
    check: '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m3.5 9.5 3.6 3.6L14.5 5.5"/></svg>',
    truck: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M1.5 3.5h8v7h-8zM9.5 6h3l2 2.2v2.3h-5z"/><circle cx="4.5" cy="11.6" r="1.2"/><circle cx="11.5" cy="11.6" r="1.2"/></svg>',
    refresh: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5v2.8h-2.8"/></svg>',
    lock: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><rect x="3" y="7" width="10" height="7"/><path d="M5.3 7V5a2.7 2.7 0 0 1 5.4 0v2"/></svg>',
    info: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M8 7.2v3.6M8 5.2v.2"/></svg>'
  };

  function icon(name) {
    return ICONS[name] || "";
  }

  /* --------------------------- header / footer --------------------------- */

  var navItems = [
    { key: "catalog", label: "Каталог", href: "catalog.html" },
    { key: "drop", label: "Drop 01", href: "catalog.html?collection=drop-01" },
    { key: "about", label: "О бренде", href: "about.html" },
    { key: "delivery", label: "Доставка", href: "delivery.html" },
    { key: "contacts", label: "Контакты", href: "contacts.html" }
  ];

  function headerHtml() {
    var links = navItems.map(function (item) {
      var active = item.key === page ? ' aria-current="page"' : "";
      return '<a class="nav__link" href="' + item.href + '"' + active + ">" + item.label + "</a>";
    }).join("");

    var mobileLinks = navItems.map(function (item, i) {
      return '<a href="' + item.href + '">' + item.label + "<span>0" + (i + 1) + "</span></a>";
    }).join("");

    return (
      '<a class="skip-link" href="#main">Перейти к содержимому</a>' +
      '<div class="announce" aria-label="Преимущества">' +
        "<span>Бесплатная доставка от 8 000 ₽</span><i>·</i>" +
        "<span>Возврат и обмен — 14 дней</span><i>·</i>" +
        "<span>Оплата картой или СБП</span>" +
      "</div>" +
      '<nav class="nav" aria-label="Основная навигация">' +
        '<a class="nav__logo" href="index.html" aria-label="DOKAGE — на главную">' +
          '<img src="assets/brand/logotype-white.svg" alt="DOKAGE" width="140" height="13">' +
        "</a>" +
        '<div class="nav__links">' + links + "</div>" +
        '<div class="nav__actions">' +
          '<a class="nav__support" href="contacts.html">Поддержка</a>' +
          '<button class="cart-btn" type="button" data-drawer-open aria-controls="cartDrawer" aria-expanded="false">' +
            icon("bag") +
            '<span class="cart-btn__label">Корзина</span>' +
            '<span class="cart-btn__count" data-cart-count>(0)</span>' +
          "</button>" +
          '<button class="burger" type="button" data-menu-toggle aria-label="Открыть меню" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span></button>' +
        "</div>" +
      "</nav>" +
      '<div class="mobile-menu" id="mobileMenu" aria-hidden="true">' +
        '<div class="mobile-menu__links">' + mobileLinks + "</div>" +
        '<div class="mobile-menu__foot">' +
          '<a href="' + D.config.telegram + '" target="_blank" rel="noopener">Telegram</a>' +
          '<a href="' + D.config.vk + '" target="_blank" rel="noopener">VK</a>' +
          '<a href="mailto:' + D.config.email + '">' + D.config.email + "</a>" +
        "</div>" +
      "</div>"
    );
  }

  function footerHtml() {
    return (
      '<div class="container">' +
        '<div class="footer__top">' +
          '<div class="footer__brand">' +
            '<img src="assets/brand/logo-white.svg" alt="DOKAGE" width="152" height="55" loading="lazy">' +
            "<p>Спортивная одежда нового поколения. База для тех, кто строит себя тренировками и дисциплиной — от зала к повседневности.</p>" +
          "</div>" +
          '<div class="footer__col"><h4>Каталог</h4><ul>' +
            '<li><a href="catalog.html">Все товары</a></li>' +
            '<li><a href="catalog.html?category=hoodies">Худи</a></li>' +
            '<li><a href="catalog.html?category=tees">Футболки</a></li>' +
            '<li><a href="catalog.html?category=pants">Брюки</a></li>' +
            '<li><a href="catalog.html?collection=drop-01">Drop 01</a></li>' +
          "</ul></div>" +
          '<div class="footer__col"><h4>Бренд</h4><ul>' +
            '<li><a href="about.html">О бренде</a></li>' +
            '<li><a href="about.html#values">Ценности</a></li>' +
            '<li><a href="about.html#production">Производство</a></li>' +
            '<li><a href="contacts.html">Контакты</a></li>' +
          "</ul></div>" +
          '<div class="footer__col"><h4>Покупателям</h4><ul>' +
            '<li><a href="delivery.html">Доставка и оплата</a></li>' +
            '<li><a href="delivery.html#returns">Возврат и обмен</a></li>' +
            '<li><a href="delivery.html#sizes">Размерная сетка</a></li>' +
            '<li><a href="contacts.html#feedback">Обратная связь</a></li>' +
          "</ul></div>" +
          '<div class="footer__col"><h4>Связь</h4><ul>' +
            '<li><a href="' + D.config.telegram + '" target="_blank" rel="noopener">Telegram</a></li>' +
            '<li><a href="' + D.config.vk + '" target="_blank" rel="noopener">VK</a></li>' +
            '<li><a href="mailto:' + D.config.email + '">' + D.config.email + "</a></li>" +
            '<li><a href="mailto:' + D.config.support + '">' + D.config.support + "</a></li>" +
          "</ul></div>" +
        "</div>" +
        '<div class="footer__wordmark"><img src="assets/brand/logotype-white.svg" alt="DOKAGE" loading="lazy"></div>' +
        '<div class="footer__bottom">' +
          "<span>© 2026 DOKAGE. " + esc(D.config.legalName) + "</span>" +
          '<nav aria-label="Правовая информация">' +
            '<a href="privacy.html">Политика конфиденциальности</a>' +
            '<a href="terms.html">Пользовательские условия</a>' +
          "</nav>" +
          "<span>Сделано в России</span>" +
        "</div>" +
      "</div>"
    );
  }

  function drawerHtml() {
    return (
      '<div class="drawer-overlay" data-drawer-close></div>' +
      '<aside class="cart-drawer" id="cartDrawer" role="dialog" aria-modal="true" aria-labelledby="cartDrawerTitle" aria-hidden="true">' +
        '<div class="cart-drawer__head">' +
          '<span class="cart-drawer__title" id="cartDrawerTitle">Корзина <span class="meta" data-cart-count-label></span></span>' +
          '<button class="icon-btn" type="button" data-drawer-close aria-label="Закрыть корзину">' + icon("close") + "</button>" +
        "</div>" +
        '<div class="cart-drawer__body" id="cartDrawerBody"></div>' +
        '<div class="cart-drawer__foot" id="cartDrawerFoot"></div>' +
      "</aside>" +
      '<div class="modal" id="modalRoot" role="dialog" aria-modal="true" aria-hidden="true"><div class="modal__panel" id="modalPanel"></div></div>' +
      '<div class="toast-stack" id="toastStack" aria-live="polite" aria-atomic="false"></div>'
    );
  }

  /* ------------------------------- drawer ------------------------------- */

  function renderDrawer() {
    var detail = S.cartDetail();
    var body = document.getElementById("cartDrawerBody");
    var foot = document.getElementById("cartDrawerFoot");
    if (!body || !foot) return;

    document.querySelectorAll("[data-cart-count]").forEach(function (el) {
      el.textContent = "(" + detail.count + ")";
    });
    document.querySelectorAll("[data-cart-count-label]").forEach(function (el) {
      el.textContent = detail.count ? "— " + detail.count + " " + S.itemsWord(detail.count) : "пусто";
    });

    if (!detail.items.length) {
      body.innerHTML =
        '<div class="cart-drawer__empty">' +
          '<img src="assets/brand/sign-black.svg" alt="" width="46" height="56">' +
          "<p>Корзина пока пуста</p>" +
          '<a class="btn btn--sm" href="catalog.html" data-drawer-close>В каталог ' + icon("arrowRight") + "</a>" +
        "</div>";
      foot.innerHTML = "";
      foot.hidden = true;
      return;
    }
    foot.hidden = false;

    body.innerHTML = detail.items.map(function (line) {
      var p = line.product;
      return (
        '<div class="mini-line">' +
          '<a class="mini-line__img" href="product.html?id=' + p.id + '"><img src="' + p.drawing + '" alt="' + esc(p.name) + '" loading="lazy"></a>' +
          "<div>" +
            '<a class="mini-line__name" href="product.html?id=' + p.id + '">' + esc(p.name) + "</a>" +
            '<div class="mini-line__meta">' + esc(p.color) + " · " + line.size + " · " + line.qty + " шт.</div>" +
            '<button class="mini-line__remove" type="button" data-mini-remove data-id="' + p.id + '" data-size="' + line.size + '">Удалить</button>' +
          "</div>" +
          '<div class="mini-line__price">' + S.money(line.lineTotal) + "</div>" +
        "</div>"
      );
    }).join("");

    var left = D.config.freeShippingFrom - detail.subtotal;
    var note = left > 0
      ? "До бесплатной доставки — " + S.money(left) + ". Способ доставки выбирается при оформлении."
      : "Доставка по России бесплатна для этого заказа.";

    foot.innerHTML =
      '<div class="cart-drawer__total"><span>Итого</span><strong>' + S.money(detail.subtotal) + "</strong></div>" +
      '<div class="cart-drawer__actions">' +
        '<a class="btn btn--full" href="checkout.html" data-drawer-close>Оформить заказ ' + icon("arrowRight") + "</a>" +
        '<a class="btn btn--ghost btn--full" href="cart.html" data-drawer-close>Перейти в корзину</a>' +
      "</div>" +
      '<p class="cart-drawer__note">' + note + "</p>";
  }

  function openDrawer() {
    var drawer = document.getElementById("cartDrawer");
    var overlay = document.querySelector(".drawer-overlay");
    if (!drawer) return;
    closeMenu();
    renderDrawer();
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    overlay.classList.add("is-open");
    document.body.classList.add("is-locked");
    document.querySelectorAll("[data-drawer-open]").forEach(function (b) { b.setAttribute("aria-expanded", "true"); });
    var closeBtn = drawer.querySelector("[data-drawer-close]");
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    var drawer = document.getElementById("cartDrawer");
    var overlay = document.querySelector(".drawer-overlay");
    if (!drawer || !drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    overlay.classList.remove("is-open");
    if (!document.getElementById("modalRoot").classList.contains("is-open")) {
      document.body.classList.remove("is-locked");
    }
    document.querySelectorAll("[data-drawer-open]").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
  }

  /* -------------------------------- menu -------------------------------- */

  function openMenu() {
    var header = document.getElementById("siteHeader");
    var menu = document.getElementById("mobileMenu");
    header.classList.add("is-open");
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    var toggle = document.querySelector("[data-menu-toggle]");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Закрыть меню");
    }
  }

  function closeMenu() {
    var header = document.getElementById("siteHeader");
    var menu = document.getElementById("mobileMenu");
    if (!header || !menu || !menu.classList.contains("is-open")) return;
    header.classList.remove("is-open");
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    if (!document.getElementById("cartDrawer").classList.contains("is-open")) {
      document.body.classList.remove("is-locked");
    }
    var toggle = document.querySelector("[data-menu-toggle]");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Открыть меню");
    }
  }

  /* ------------------------------- toasts ------------------------------- */

  function toast(message, type) {
    var stack = document.getElementById("toastStack");
    if (!stack) return;
    var el = document.createElement("div");
    el.className = "toast" + (type === "error" ? " toast--error" : "");
    el.setAttribute("role", "status");
    el.textContent = message;
    stack.appendChild(el);
    window.setTimeout(function () {
      el.classList.add("is-out");
      window.setTimeout(function () { el.remove(); }, 320);
    }, 3400);
  }

  /* ------------------------------- modals ------------------------------- */

  function openModal(html, opts) {
    opts = opts || {};
    var modal = document.getElementById("modalRoot");
    var panel = document.getElementById("modalPanel");
    panel.innerHTML = html;
    modal.className = "modal is-open" + (opts.className ? " " + opts.className : "");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    var focusable = panel.querySelector("[data-modal-close], button, a, input, select, textarea");
    if (focusable) focusable.focus();
    if (opts.onOpen) opts.onOpen(panel);
  }

  function closeModal() {
    var modal = document.getElementById("modalRoot");
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (!document.getElementById("cartDrawer").classList.contains("is-open")) {
      document.body.classList.remove("is-locked");
    }
    window.setTimeout(function () {
      if (!modal.classList.contains("is-open")) document.getElementById("modalPanel").innerHTML = "";
    }, 320);
  }

  /* ------------------------------- reveal ------------------------------- */

  var observer = null;
  function observeReveal(root) {
    if (!("IntersectionObserver" in window)) {
      (root || document).querySelectorAll("[data-reveal]").forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    }
    (root || document).querySelectorAll("[data-reveal]:not(.is-in)").forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ----------------------------- newsletter ----------------------------- */

  function bindNewsletter() {
    document.querySelectorAll("form[data-newsletter]").forEach(function (form) {
      if (form.getAttribute("data-bound")) return;
      form.setAttribute("data-bound", "1");
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var email = form.querySelector('input[type="email"]');
        var consent = form.querySelector('input[type="checkbox"]');
        var value = email ? email.value.trim() : "";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
          toast("Укажите корректный e-mail", "error");
          if (email) email.focus();
          return;
        }
        if (consent && !consent.checked) {
          toast("Нужно согласие на обработку персональных данных", "error");
          consent.focus();
          return;
        }
        S.subscribe(value);
        var wrap = form.closest("[data-newsletter-wrap]") || form.parentElement;
        var success = wrap.querySelector("[data-newsletter-success]");
        if (success) {
          form.hidden = true;
          success.hidden = false;
        } else {
          form.innerHTML = '<div class="newsletter__success">' + icon("check") + "<span>Готово. Вы подписаны на обновления.</span></div>";
        }
        toast("Подписка оформлена");
      });
    });
  }

  function reflectSubscription() {
    if (!S.isSubscribed()) return;
    document.querySelectorAll("[data-newsletter-wrap]").forEach(function (wrap) {
      var form = wrap.querySelector("form[data-newsletter]");
      var success = wrap.querySelector("[data-newsletter-success]");
      if (form && success) {
        form.hidden = true;
        success.hidden = false;
      }
    });
  }

  /* -------------------------------- init -------------------------------- */

  function initChrome() {
    var header = document.createElement("header");
    header.className = "site-header";
    header.id = "siteHeader";
    header.innerHTML = headerHtml();
    document.body.insertBefore(header, document.body.firstChild);

    var footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = footerHtml();
    document.body.appendChild(footer);

    var extras = document.createElement("div");
    extras.innerHTML = drawerHtml();
    while (extras.firstChild) document.body.appendChild(extras.firstChild);

    // solid header on inner pages; transparent over the home hero
    if (page !== "home") header.classList.add("is-solid");
    var onScroll = function () {
      if (window.scrollY > 30) header.classList.add("is-solid");
      else if (page === "home") header.classList.remove("is-solid");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // global delegated clicks
    document.addEventListener("click", function (event) {
      var t = event.target;
      if (!(t instanceof Element)) return;

      if (t.closest("[data-drawer-open]")) {
        event.preventDefault();
        openDrawer();
        return;
      }
      var drawerClose = t.closest("[data-drawer-close]");
      if (drawerClose) {
        if (drawerClose.tagName === "A") {
          // allow navigation, just close visuals
          closeDrawer();
        } else {
          event.preventDefault();
          closeDrawer();
        }
        return;
      }
      var miniRemove = t.closest("[data-mini-remove]");
      if (miniRemove) {
        S.remove(miniRemove.getAttribute("data-id"), miniRemove.getAttribute("data-size"));
        renderDrawer();
        toast("Товар удалён из корзины");
        return;
      }
      var menuToggle = t.closest("[data-menu-toggle]");
      if (menuToggle) {
        var menu = document.getElementById("mobileMenu");
        if (menu.classList.contains("is-open")) closeMenu(); else openMenu();
        return;
      }
      if (t.closest("#mobileMenu a")) {
        closeMenu();
        return;
      }
      var modalClose = t.closest("[data-modal-close]");
      if (modalClose) {
        event.preventDefault();
        closeModal();
        return;
      }
      var overlay = t.closest(".modal");
      if (overlay && overlay.id === "modalRoot" && t === overlay) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeModal();
        closeDrawer();
        closeMenu();
      }
    });

    window.addEventListener("dokage:cart", function () {
      renderDrawer();
    });
    window.addEventListener("storage", function (event) {
      if (event.key === "dokage.cart.v1") renderDrawer();
    });

    renderDrawer();
    observeReveal(document);
    bindNewsletter();
    reflectSubscription();
  }

  window.DOKAGE.ui = {
    icon: icon,
    initChrome: initChrome,
    renderDrawer: renderDrawer,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    observeReveal: observeReveal,
    bindNewsletter: bindNewsletter,
    reflectSubscription: reflectSubscription
  };
})();
