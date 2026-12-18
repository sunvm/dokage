/* ==========================================================================
   DOKAGE — page renders: home, catalog, product
   ========================================================================== */

(function () {
  "use strict";

  var D = window.DOKAGE.data;
  var S = window.DOKAGE.store;
  var UI = window.DOKAGE.ui;
  var esc = S.escapeHtml;
  var icon = UI.icon;
  var page = document.body.getAttribute("data-page") || "";

  function productCard(p, index) {
    var out = D.sizes.filter(function (s) { return !S.sizeAvailable(p, s); });
    var photo = p.images.filter(function (img) { return img.type === "photo"; })[0];
    var soldOut = S.totalStock(p) === 0;
    var sizes = D.sizes.map(function (s) {
      return '<span class="' + (S.sizeAvailable(p, s) ? "" : "is-out") + '">' + s + "</span>";
    }).join("");

    return (
      '<article class="p-card' + (soldOut ? " is-sold-out" : "") + '" data-reveal style="--delay:' + ((index % 4) * 0.06) + 's">' +
        '<a class="p-card__media" href="product.html?id=' + p.id + '" aria-label="' + esc(p.name) + ' — ' + esc(p.category) + '">' +
          (p.badge ? '<span class="p-card__badge' + (p.badge === "SALE" ? " p-card__badge--accent" : "") + '">' + esc(p.badge) + "</span>" : "") +
          '<span class="p-card__index">' + String(index + 1).padStart(2, "0") + " / " + String(D.products.length).padStart(2, "0") + "</span>" +
          '<img class="p-card__art" src="' + p.drawing + '" alt="' + esc(p.name) + '" loading="lazy" width="600" height="750">' +
          (photo ? '<img class="p-card__alt" src="' + photo.src + '" alt="' + esc(photo.alt) + '" loading="lazy">' : "") +
          '<span class="p-card__quick">Смотреть модель ' + icon("arrowRight") + "</span>" +
        "</a>" +
        '<div class="p-card__body">' +
          '<div class="p-card__cat">' + esc(p.category) + " · " + esc(p.color) + "</div>" +
          '<div class="p-card__row">' +
            '<a class="p-card__name" href="product.html?id=' + p.id + '">' + esc(p.name) + "</a>" +
            '<span class="p-card__price">' + (p.oldPrice ? "<s>" + S.money(p.oldPrice) + "</s>" : "") + S.money(p.price) + "</span>" +
          "</div>" +
          '<div class="p-card__sizes" aria-label="Доступные размеры">' + sizes + "</div>" +
        "</div>" +
      "</article>"
    );
  }

  /* -------------------------------- HOME -------------------------------- */

  function renderHome() {
    var grid = document.getElementById("featuredGrid");
    if (grid) {
      var featured = ["heavyweight-tee-black", "oversize-hoodie-charcoal", "training-shorts-black", "zip-hoodie-ash"];
      grid.innerHTML = featured.map(function (id, i) {
        var p = S.product(id);
        return p ? productCard(p, i) : "";
      }).join("");
    }
    UI.observeReveal(document);
  }

  /* ------------------------------- CATALOG ------------------------------- */

  function catalogStateFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var category = params.get("category") || "all";
    var collection = params.get("collection") || "all";
    var size = params.get("size") || "";
    var sort = params.get("sort") || "new";
    if (!D.categories.some(function (c) { return c.slug === category; })) category = "all";
    if (!D.collections.some(function (c) { return c.slug === collection; })) collection = "all";
    if (size && D.sizes.indexOf(size) === -1) size = "";
    if (["new", "price-asc", "price-desc", "name"].indexOf(sort) === -1) sort = "new";
    return { category: category, collection: collection, size: size, sort: sort };
  }

  function filteredProducts(state) {
    var list = D.products.filter(function (p) {
      if (state.category !== "all" && p.categorySlug !== state.category) return false;
      if (state.collection !== "all" && p.collectionSlug !== state.collection) return false;
      if (state.size && !S.sizeAvailable(p, state.size)) return false;
      return true;
    });
    if (state.sort === "price-asc") list.sort(function (a, b) { return a.price - b.price; });
    else if (state.sort === "price-desc") list.sort(function (a, b) { return b.price - a.price; });
    else if (state.sort === "name") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    return list;
  }

  function renderCatalog() {
    var state = catalogStateFromUrl();
    var toolbar = document.getElementById("catalogToolbar");
    var grid = document.getElementById("catalogGrid");
    var countEl = document.getElementById("catalogCount");
    var heroCount = document.getElementById("heroCount");
    if (!toolbar || !grid) return;

    if (heroCount) heroCount.textContent = String(D.products.length).padStart(2, "0") + " позиций";

    function syncUrl() {
      var params = new URLSearchParams();
      if (state.category !== "all") params.set("category", state.category);
      if (state.collection !== "all") params.set("collection", state.collection);
      if (state.size) params.set("size", state.size);
      if (state.sort !== "new") params.set("sort", state.sort);
      var qs = params.toString();
      try {
        history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : ""));
      } catch (e) {
        /* file:// or restricted context — filters still work without URL sync */
      }
    }

    function renderToolbar() {
      var cats = D.categories.map(function (c) {
        return '<button class="chip" type="button" data-cat="' + c.slug + '" aria-pressed="' + (state.category === c.slug) + '">' + esc(c.name) + "</button>";
      }).join("");

      var cols = D.collections.map(function (c) {
        return '<button class="chip" type="button" data-col="' + c.slug + '" aria-pressed="' + (state.collection === c.slug) + '">' + esc(c.name) + "</button>";
      }).join("");

      var sizes = D.sizes.map(function (s) {
        return '<button class="size-chip" type="button" data-size="' + s + '" aria-pressed="' + (state.size === s) + '">' + s + "</button>";
      }).join("");

      toolbar.innerHTML =
        '<div class="filter-row"><span class="filter-row__label">Категория</span><div class="chips">' + cats + "</div></div>" +
        '<div class="filter-row"><span class="filter-row__label">Коллекция</span><div class="chips">' + cols + "</div>" +
          '<div class="filter-row__end">' +
            '<span class="size-filter" aria-label="Фильтр по размеру">' + sizes + "</span>" +
            '<select class="sort-select" id="sortSelect" aria-label="Сортировка">' +
              '<option value="new"' + (state.sort === "new" ? " selected" : "") + ">Сначала новые</option>" +
              '<option value="price-asc"' + (state.sort === "price-asc" ? " selected" : "") + ">Цена: по возрастанию</option>" +
              '<option value="price-desc"' + (state.sort === "price-desc" ? " selected" : "") + ">Цена: по убыванию</option>" +
              '<option value="name"' + (state.sort === "name" ? " selected" : "") + ">По названию</option>" +
            "</select>" +
            '<button class="filter-reset" type="button" data-reset' + (state.category === "all" && state.collection === "all" && !state.size ? " hidden" : "") + ">Сбросить</button>" +
          "</div>" +
        "</div>";

      toolbar.querySelectorAll("[data-cat]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.category = btn.getAttribute("data-cat");
          renderAll();
        });
      });
      toolbar.querySelectorAll("[data-col]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.collection = btn.getAttribute("data-col");
          renderAll();
        });
      });
      toolbar.querySelectorAll("[data-size]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var value = btn.getAttribute("data-size");
          state.size = state.size === value ? "" : value;
          renderAll();
        });
      });
      var sort = toolbar.querySelector("#sortSelect");
      if (sort) sort.addEventListener("change", function () {
        state.sort = sort.value;
        renderAll();
      });
      var reset = toolbar.querySelector("[data-reset]");
      if (reset) reset.addEventListener("click", function () {
        state.category = "all";
        state.collection = "all";
        state.size = "";
        state.sort = "new";
        renderAll();
      });
    }

    function renderGrid() {
      var list = filteredProducts(state);
      if (countEl) countEl.textContent = list.length + " " + S.itemsWord(list.length) + " · Drop 01 / Core";
      if (!list.length) {
        grid.innerHTML =
          '<div class="empty-state" style="grid-column:1/-1">' +
            '<img src="assets/brand/sign-black.svg" alt="">' +
            "<h3 class='h3'>Ничего не найдено</h3>" +
            "<p>В этой комбинации фильтров товаров нет. Сбросьте фильтры или посмотрите всю коллекцию.</p>" +
            '<button class="btn" type="button" data-empty-reset>Сбросить фильтры ' + icon("arrowRight") + "</button>" +
          "</div>";
        var resetBtn = grid.querySelector("[data-empty-reset]");
        if (resetBtn) resetBtn.addEventListener("click", function () {
          state.category = "all";
          state.collection = "all";
          state.size = "";
          state.sort = "new";
          renderAll();
        });
      } else {
        grid.innerHTML = list.map(function (p, i) { return productCard(p, i); }).join("");
      }
      UI.observeReveal(grid);
    }

    function renderAll() {
      renderToolbar();
      renderGrid();
      syncUrl();
    }

    renderAll();
  }

  /* ------------------------------- PRODUCT ------------------------------- */

  function renderProduct() {
    var mount = document.getElementById("pdpMount");
    if (!mount) return;
    var id = S.param("id") || "heavyweight-tee-black";
    var p = S.product(id);

    if (!p) {
      mount.innerHTML =
        '<div class="empty-state" style="border:0">' +
          '<img src="assets/brand/sign-black.svg" alt="">' +
          "<h1 class='h2'>Товар не найден</h1>" +
          "<p>Возможно, модель убрали из продажи или изменилась ссылка.</p>" +
          '<a class="btn" href="catalog.html">В каталог ' + icon("arrowRight") + "</a>" +
        "</div>";
      return;
    }

    document.title = p.name + " — " + p.color + " · DOKAGE";
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", p.short + " " + p.composition + ". DOKAGE.");

    var index = D.products.indexOf(p);
    var gallery = p.images;
    var isOut = S.totalStock(p) === 0;
    var badge = p.badge || (p.oldPrice ? "SALE" : "");

    var thumbs = gallery.map(function (img, i) {
      return '<button class="pdp-thumb" type="button" data-thumb="' + i + '" aria-current="' + (i === 0) + '" aria-label="Фото ' + (i + 1) + '">' +
        '<img class="' + (img.type === "art" ? "is-art" : "") + '" src="' + img.src + '" alt="' + esc(img.alt) + '" loading="' + (i > 1 ? "lazy" : "eager") + '">' +
      "</button>";
    }).join("");

    var sizes = D.sizes.map(function (s) {
      var avail = S.sizeAvailable(p, s);
      return '<button class="size-option' + (avail ? "" : " is-out") + '" type="button" data-size="' + s + '"' +
        (avail ? "" : ' disabled aria-disabled="true"') + ' aria-pressed="false" title="' + (avail ? "В наличии" : "Нет в наличии") + '">' + s + "</button>";
    }).join("");

    var related = D.products.filter(function (x) { return x.id !== p.id && x.categorySlug === p.categorySlug; });
    D.products.forEach(function (x) {
      if (x.id !== p.id && related.indexOf(x) === -1 && related.length < 4) related.push(x);
    });
    related = related.slice(0, 4);

    mount.innerHTML =
      '<nav class="breadcrumbs" aria-label="Хлебные крошки">' +
        '<a href="index.html">Главная</a><span>/</span>' +
        '<a href="catalog.html">Каталог</a><span>/</span>' +
        '<a href="catalog.html?category=' + p.categorySlug + '">' + esc(p.category) + "</a><span>/</span>" +
        "<span>" + esc(p.name) + "</span>" +
      "</nav>" +
      '<div class="pdp__grid">' +
        '<div class="pdp-gallery">' +
          '<div class="pdp-gallery__thumbs" role="tablist" aria-label="Галерея товара">' + thumbs + "</div>" +
          '<div class="pdp-main" id="pdpMain" data-lightbox="0" tabindex="0" role="button" aria-label="Увеличить фото">' +
            (badge ? '<span class="pdp-main__badge">' + esc(badge) + "</span>" : "") +
            '<img id="pdpMainImg" class="' + (gallery[0].type === "art" ? "is-art" : "") + '" src="' + gallery[0].src + '" alt="' + esc(gallery[0].alt) + '">' +
            '<span class="pdp-main__counter"><span id="pdpCounter">01</span> / ' + String(gallery.length).padStart(2, "0") + "</span>" +
            '<span class="pdp-main__zoom" aria-hidden="true">' + icon("zoom") + "</span>" +
          "</div>" +
        "</div>" +
        '<div class="pdp-info">' +
          '<div class="pdp-info__collection mono">' + esc(p.collection) + '<span class="dot"></span>' + esc(p.made) + "</div>" +
          '<h1 class="pdp-info__title">' + esc(p.name) + "</h1>" +
          '<div class="pdp-info__color">' + esc(p.color) + " · " + esc(p.category) + "</div>" +
          '<div class="pdp-info__price">' + (p.oldPrice ? "<s>" + S.money(p.oldPrice) + "</s>" : "") + S.money(p.price) + "</div>" +
          '<p class="pdp-info__desc">' + esc(p.short) + "</p>" +
          '<div class="pdp-sizes">' +
            '<div class="pdp-sizes__head"><span class="mono">Размер</span><button class="size-guide" type="button" data-size-guide>Размерная сетка</button></div>' +
            '<div class="size-options" role="group" aria-label="Выберите размер">' + sizes + "</div>" +
            '<p class="size-status" id="sizeStatus">' + (isOut ? "Нет в наличии" : "Выберите размер") + "</p>" +
          "</div>" +
          '<div class="pdp-actions">' +
            '<button class="btn btn--full" type="button" id="addToCartBtn"' + (isOut ? " disabled" : "") + ">" +
              (isOut ? "Нет в наличии" : "Добавить в корзину " + icon("arrowRight")) +
            "</button>" +
          "</div>" +
          '<div class="pdp-meta">' +
            "<span>" + icon("truck") + "Доставка 2–5 дней</span>" +
            "<span>" + icon("refresh") + "Возврат 14 дней</span>" +
            "<span>" + icon("lock") + "Оплата картой / СБП</span>" +
          "</div>" +
          '<dl class="pdp-specs">' +
            "<div class='spec-row'><dt>Состав</dt><dd>" + esc(p.composition) + "</dd></div>" +
            "<div class='spec-row'><dt>Посадка</dt><dd>" + esc(p.fit) + "</dd></div>" +
            "<div class='spec-row'><dt>Уход</dt><dd>" + esc(p.care) + "</dd></div>" +
          "</dl>" +
          '<div class="pdp-accordions">' +
            "<details class='acc'><summary>Доставка<svg viewBox='0 0 16 16' fill='none' stroke='currentColor' stroke-width='1.4'><path d='M8 2.5v11M2.5 8h11'/></svg></summary>" +
              "<div class='acc__body'><p>СДЭК, Почта России и Яндекс Доставка. 1–8 дней в зависимости от города. Бесплатно при заказе от 8 000 ₽. Точный срок и стоимость — на этапе оформления.</p><p><a href='delivery.html'>Все условия доставки</a></p></div>" +
            "</details>" +
            "<details class='acc'><summary>Возврат и обмен<svg viewBox='0 0 16 16' fill='none' stroke='currentColor' stroke-width='1.4'><path d='M8 2.5v11M2.5 8h11'/></svg></summary>" +
              "<div class='acc__body'><p>14 дней с момента получения. Товар без следов носки, с бирками. Обратная доставка — за счёт покупателя, если вещь не бракованная.</p><p><a href='delivery.html#returns'>Условия возврата</a></p></div>" +
            "</details>" +
            "<details class='acc'><summary>Оплата<svg viewBox='0 0 16 16' fill='none' stroke='currentColor' stroke-width='1.4'><path d='M8 2.5v11M2.5 8h11'/></svg></summary>" +
              "<div class='acc__body'><p>Банковская карта или СБП. Платёж проходит на стороне провайдера, данные карты не сохраняются на сайте.</p><p><a href='delivery.html#payment'>Способы оплаты</a></p></div>" +
            "</details>" +
          "</div>" +
        "</div>" +
      "</div>" +
      '<section class="pdp-related" aria-labelledby="relatedTitle">' +
        '<div class="section-head"><div class="section-head__title"><span class="mono">/ 04</span><h2 class="h3" id="relatedTitle">С этим носят</h2></div>' +
          '<a class="link" href="catalog.html">Весь каталог ' + icon("arrowRight") + "</a></div>" +
        '<div class="product-grid">' + related.map(function (r, i) { return productCard(r, i); }).join("") + "</div>" +
      "</section>" +
      '<div class="mobile-buy" id="mobileBuy">' +
        '<div class="mobile-buy__info"><div class="mobile-buy__name">' + esc(p.name) + "</div><div class=\"mobile-buy__price\">" + S.money(p.price) + "</div></div>" +
        '<button class="btn" type="button" id="mobileAddBtn"' + (isOut ? " disabled" : "") + ">" + (isOut ? "Нет в наличии" : "В корзину") + "</button>" +
      "</div>";

    var selectedSize = "";
    var mainImg = document.getElementById("pdpMainImg");
    var counter = document.getElementById("pdpCounter");
    var status = document.getElementById("sizeStatus");
    var thumbsEls = Array.prototype.slice.call(mount.querySelectorAll("[data-thumb]"));

    function setImage(i) {
      var img = gallery[i];
      mainImg.src = img.src;
      mainImg.alt = img.alt;
      mainImg.className = img.type === "art" ? "is-art" : "";
      if (counter) counter.textContent = String(i + 1).padStart(2, "0");
      thumbsEls.forEach(function (el, idx) { el.setAttribute("aria-current", String(idx === i)); });
      document.getElementById("pdpMain").setAttribute("data-lightbox", String(i));
    }

    thumbsEls.forEach(function (el, i) {
      el.addEventListener("click", function () { setImage(i); });
    });

    function updateSizeUi() {
      mount.querySelectorAll("[data-size]").forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-size") === selectedSize));
      });
      var stock = selectedSize ? Number(p.stock[selectedSize]) || 0 : 0;
      status.className = "size-status" + (stock > 0 && stock <= 2 ? " is-low" : "");
      if (!selectedSize) status.textContent = "Выберите размер";
      else if (stock === 0) status.textContent = "Этот размер распродан";
      else if (stock <= 2) status.textContent = "Последние " + stock + " шт.";
      else status.textContent = "В наличии";
    }

    mount.querySelectorAll("[data-size]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.disabled) return;
        selectedSize = btn.getAttribute("data-size");
        updateSizeUi();
      });
    });

    function doAdd() {
      if (!selectedSize) {
        status.textContent = "Сначала выберите размер";
        status.classList.add("is-low");
        var sizesEl = mount.querySelector(".size-options");
        if (sizesEl) sizesEl.scrollIntoView({ behavior: "smooth", block: "center" });
        UI.toast("Выберите размер", "error");
        return;
      }
      var result = S.add(p.id, selectedSize, 1);
      if (!result.ok) {
        UI.toast(result.error, "error");
        return;
      }
      UI.renderDrawer();
      UI.openDrawer();
    }

    var addBtn = document.getElementById("addToCartBtn");
    if (addBtn) addBtn.addEventListener("click", doAdd);
    var mobileBtn = document.getElementById("mobileAddBtn");
    if (mobileBtn) mobileBtn.addEventListener("click", doAdd);

    // size guide
    var guide = mount.querySelector("[data-size-guide]");
    if (guide) guide.addEventListener("click", function () {
      UI.openModal(
        "<button class='icon-btn modal__close' type='button' data-modal-close aria-label='Закрыть'>" + icon("close") + "</button>" +
        "<h2 class='h3 modal__title'>Размерная сетка</h2>" +
        "<p class='modal__sub'>Замеры изделия, см. Допуск ± 1,5 см.</p>" +
        "<div class='table-wrap'><table class='size-table'><thead><tr><th>Размер</th><th>Грудь</th><th>Длина</th><th>Плечо</th><th>Рукав</th></tr></thead><tbody>" +
          "<tr><td>S</td><td>108</td><td>68</td><td>50</td><td>21</td></tr>" +
          "<tr><td>M</td><td>112</td><td>70</td><td>52</td><td>22</td></tr>" +
          "<tr><td>L</td><td>116</td><td>72</td><td>54</td><td>23</td></tr>" +
          "<tr><td>XL</td><td>120</td><td>74</td><td>56</td><td>24</td></tr>" +
          "<tr><td>XXL</td><td>124</td><td>76</td><td>58</td><td>25</td></tr>" +
        "</tbody></table></div>" +
        "<p class='size-table__note'>Если вы между размерами — берите меньший для облегающей посадки и больший для свободной. Для моделей Oversize свободный крой уже заложен в конструкцию.</p>"
      );
    });

    // lightbox
    var main = document.getElementById("pdpMain");
    var current = 0;
    function openLightbox(i) {
      var img = gallery[i];
      current = i;
      UI.openModal(
        '<button class="icon-btn modal__close lightbox__close" type="button" data-modal-close aria-label="Закрыть">' + icon("close") + "</button>" +
        '<button class="icon-btn lightbox__nav lightbox__nav--prev" type="button" data-lb-prev aria-label="Предыдущее фото">' + icon("arrowLeft") + "</button>" +
        '<img src="' + img.src + '" alt="' + esc(img.alt) + '">' +
        '<button class="icon-btn lightbox__nav lightbox__nav--next" type="button" data-lb-next aria-label="Следующее фото">' + icon("arrowRight") + "</button>" +
        '<span class="lightbox__caption">' + String(i + 1).padStart(2, "0") + " / " + String(gallery.length).padStart(2, "0") + " — " + esc(img.alt) + "</span>",
        {
          className: "lightbox",
          onOpen: function (panel) {
            panel.querySelector("[data-lb-prev]").addEventListener("click", function () {
              var next = (current - 1 + gallery.length) % gallery.length;
              setImage(next);
              UI.closeModal();
              window.setTimeout(function () { openLightbox(next); }, 120);
            });
            panel.querySelector("[data-lb-next]").addEventListener("click", function () {
              var next = (current + 1) % gallery.length;
              setImage(next);
              UI.closeModal();
              window.setTimeout(function () { openLightbox(next); }, 120);
            });
          }
        }
      );
    }
    if (main) {
      main.addEventListener("click", function () { openLightbox(Number(main.getAttribute("data-lightbox")) || 0); });
      main.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(Number(main.getAttribute("data-lightbox")) || 0);
        }
      });
    }

    // sticky mobile buy
    var mobileBar = document.getElementById("mobileBuy");
    var actions = mount.querySelector(".pdp-actions");
    if (mobileBar && actions) {
      var syncMobileBar = function () {
        var rect = actions.getBoundingClientRect();
        mobileBar.classList.toggle("is-visible", rect.bottom < 0);
      };
      window.addEventListener("scroll", syncMobileBar, { passive: true });
      window.addEventListener("resize", syncMobileBar);
      syncMobileBar();
    }

    UI.observeReveal(mount);
  }

  function init() {
    UI.initChrome();
    if (page === "home") renderHome();
    if (page === "catalog") renderCatalog();
    if (page === "product") renderProduct();
  }

  window.DOKAGE.pages = { productCard: productCard, renderCatalog: renderCatalog, renderProduct: renderProduct };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
