/* ==========================================================================
   DOKAGE — commerce pages: cart, checkout, payment (demo), order
   ========================================================================== */

(function () {
  "use strict";

  var D = window.DOKAGE.data;
  var S = window.DOKAGE.store;
  var UI = window.DOKAGE.ui;
  var esc = S.escapeHtml;
  var icon = UI.icon;
  var page = document.body.getAttribute("data-page") || "";

  function freeShipBlock(subtotal, compact) {
    var threshold = D.config.freeShippingFrom;
    var left = Math.max(0, threshold - subtotal);
    var pct = Math.min(100, Math.round((subtotal / threshold) * 100));
    return (
      '<div class="free-ship">' +
        '<div class="free-ship__text"><span>' +
          (left > 0 ? "До бесплатной доставки " + S.money(left) : "Доставка бесплатно") +
        "</span><span>" + (compact ? "" : S.money(threshold)) + "</span></div>" +
        '<div class="free-ship__bar"><i style="width:' + pct + '%"></i></div>' +
      "</div>"
    );
  }

  /* -------------------------------- CART -------------------------------- */

  function renderCartPage() {
    var mount = document.getElementById("cartMount");
    if (!mount) return;
    var detail = S.cartDetail();

    if (!detail.items.length) {
      mount.innerHTML =
        '<div class="cart-empty">' +
          '<img src="assets/brand/sign-black.svg" alt="">' +
          '<h2 class="h2">Корзина пуста</h2>' +
          "<p>Загляните в каталог — там базовые вещи для зала и города. Размеры S–XXL, доставка по всей России.</p>" +
          '<a class="btn" href="catalog.html">Смотреть коллекцию ' + icon("arrowRight") + "</a>" +
        "</div>";
      var titleCount = document.getElementById("cartTitleCount");
      if (titleCount) titleCount.textContent = "";
      return;
    }

    var titleCount = document.getElementById("cartTitleCount");
    if (titleCount) titleCount.textContent = detail.count + " " + S.itemsWord(detail.count);

    var lines = detail.items.map(function (line) {
      var p = line.product;
      var options = D.sizes.map(function (s) {
        var avail = S.sizeAvailable(p, s) || s === line.size;
        return '<option value="' + s + '"' + (s === line.size ? " selected" : "") + (avail ? "" : " disabled") + ">" + s + (avail ? "" : " — нет") + "</option>";
      }).join("");

      return (
        '<div class="cart-line" data-line="' + p.id + "|" + line.size + '">' +
          '<a class="cart-line__media" href="product.html?id=' + p.id + '"><img src="' + p.drawing + '" alt="' + esc(p.name) + '"></a>' +
          '<div class="cart-line__body">' +
            '<div class="cart-line__top">' +
              "<div>" +
                '<a class="cart-line__name" href="product.html?id=' + p.id + '">' + esc(p.name) + "</a>" +
                '<div class="cart-line__cat">' + esc(p.color) + " · " + esc(p.category) + "</div>" +
              "</div>" +
              '<div class="cart-line__price">' + S.money(p.price) + (p.oldPrice ? "<s>" + S.money(p.oldPrice) + "</s>" : "") + "</div>" +
            "</div>" +
            '<div class="cart-line__controls">' +
              '<div class="cart-line__size"><label for="size-' + p.id + '">Размер</label>' +
                '<select class="size-select" id="size-' + p.id + '" data-size-select data-id="' + p.id + '" data-size="' + line.size + '" aria-label="Размер ' + esc(p.name) + '">' + options + "</select>" +
              "</div>" +
              '<div class="qty" role="group" aria-label="Количество">' +
                '<button type="button" data-qty-dec data-id="' + p.id + '" data-size="' + line.size + '" aria-label="Уменьшить количество">' + icon("minus") + "</button>" +
                "<span>" + line.qty + "</span>" +
                '<button type="button" data-qty-inc data-id="' + p.id + '" data-size="' + line.size + '" aria-label="Увеличить количество"' + (line.qty >= line.maxQty ? " disabled" : "") + ">" + icon("plus") + "</button>" +
              "</div>" +
              '<button class="cart-line__remove" type="button" data-remove data-id="' + p.id + '" data-size="' + line.size + '">Удалить</button>' +
            "</div>" +
          "</div>" +
          '<div class="cart-line__sum">' + S.money(line.lineTotal) + "</div>" +
        "</div>"
      );
    }).join("");

    mount.innerHTML =
      '<div class="cart-layout">' +
        '<div class="cart-lines">' + lines + "</div>" +
        '<aside class="summary" aria-label="Итог заказа">' +
          '<div class="summary__title"><span>Ваш заказ</span><span>' + detail.count + " " + S.itemsWord(detail.count) + "</span></div>" +
          '<div class="summary__rows">' +
            '<div class="summary__row"><span>Товары</span><strong>' + S.money(detail.subtotal) + "</strong></div>" +
            '<div class="summary__row"><span>Доставка</span><strong>При оформлении</strong></div>' +
          "</div>" +
          freeShipBlock(detail.subtotal) +
          '<div class="summary__total"><span>Итого</span><strong>' + S.money(detail.subtotal) + "</strong></div>" +
          '<div class="summary__actions">' +
            '<a class="btn btn--full" href="checkout.html">Перейти к оформлению ' + icon("arrowRight") + "</a>" +
            '<a class="btn btn--ghost btn--full" href="catalog.html">Продолжить покупки</a>' +
          "</div>" +
          '<div class="summary__pay"><span>Карта</span><span>МИР</span><span>СБП</span><span>Безопасная оплата</span></div>' +
          '<p class="summary__note">Цена и наличие подтверждаются на этапе оформления. Возврат и обмен — 14 дней.</p>' +
        "</aside>" +
      "</div>";

    mount.querySelectorAll("[data-qty-inc]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-id"), size = btn.getAttribute("data-size");
        var line = detail.items.filter(function (l) { return l.productId === id && l.size === size; })[0];
        if (!line) return;
        if (line.qty >= line.maxQty) {
          UI.toast("Больше нет в наличии на складе", "error");
          return;
        }
        S.setQty(id, size, line.qty + 1);
        renderCartPage();
      });
    });
    mount.querySelectorAll("[data-qty-dec]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-id"), size = btn.getAttribute("data-size");
        var line = detail.items.filter(function (l) { return l.productId === id && l.size === size; })[0];
        if (!line) return;
        if (line.qty <= 1) {
          S.remove(id, size);
          UI.toast("Товар удалён из корзины");
        } else {
          S.setQty(id, size, line.qty - 1);
        }
        renderCartPage();
      });
    });
    mount.querySelectorAll("[data-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        S.remove(btn.getAttribute("data-id"), btn.getAttribute("data-size"));
        UI.toast("Товар удалён из корзины");
        renderCartPage();
      });
    });
    mount.querySelectorAll("[data-size-select]").forEach(function (select) {
      select.addEventListener("change", function () {
        var res = S.changeSize(select.getAttribute("data-id"), select.getAttribute("data-size"), select.value);
        if (!res.ok) {
          UI.toast(res.error, "error");
          renderCartPage();
          return;
        }
        UI.toast("Размер изменён: " + select.value);
        renderCartPage();
      });
    });
  }

  /* ------------------------------ CHECKOUT ------------------------------ */

  function phoneMask(value) {
    var digits = String(value || "").replace(/\D/g, "");
    if (!digits) return "";
    if (digits[0] === "8") digits = "7" + digits.slice(1);
    if (digits[0] !== "7") digits = "7" + digits;
    digits = digits.slice(0, 11);
    var out = "+7";
    if (digits.length > 1) out += " (" + digits.slice(1, 4);
    if (digits.length >= 4) out += ") " + digits.slice(4, 7);
    if (digits.length >= 7) out += "-" + digits.slice(7, 9);
    if (digits.length >= 9) out += "-" + digits.slice(9, 11);
    return out;
  }

  function initCheckout() {
    var mount = document.getElementById("checkoutMount");
    if (!mount) return;
    var detail = S.cartDetail();
    if (!detail.items.length) {
      mount.innerHTML =
        '<div class="cart-empty">' +
          '<img src="assets/brand/sign-black.svg" alt="">' +
          '<h2 class="h2">Нечего оформлять</h2>' +
          "<p>Корзина пуста. Добавьте товары из каталога — и вернитесь к оформлению.</p>" +
          '<a class="btn" href="catalog.html">В каталог ' + icon("arrowRight") + "</a>" +
        "</div>";
      return;
    }

    var draft = S.getDraft() || {};
    var lastOrder = S.getOrders()[0];
    var defaults = {
      firstName: draft.firstName || "",
      lastName: draft.lastName || "",
      phone: draft.phone || "",
      email: draft.email || "",
      country: draft.country || "Россия",
      city: draft.city || "",
      deliveryMethod: draft.deliveryMethod || "cdek-pickup",
      pickupPoint: draft.pickupPoint || D.pickupPoints[0],
      address: draft.address || "",
      comment: draft.comment || "",
      paymentMethod: draft.paymentMethod || "card"
    };
    if (!draft.firstName && lastOrder && lastOrder.customer) {
      Object.keys(defaults).forEach(function (k) {
        if (lastOrder.customer[k]) defaults[k] = lastOrder.customer[k];
      });
      if (lastOrder.city) { defaults.city = lastOrder.city; }
    }

    var methods = D.deliveryMethods.map(function (m) {
      return (
        '<label class="choice" data-delivery-label="' + m.id + '">' +
          '<input type="radio" name="deliveryMethod" value="' + m.id + '"' + (defaults.deliveryMethod === m.id ? " checked" : "") + ">" +
          '<span class="choice__row">' +
            '<span class="choice__dot"></span>' +
            '<span><span class="choice__name">' + esc(m.name) + '</span><span class="choice__desc">' + esc(m.desc) + "</span></span>" +
            '<span class="choice__price" data-delivery-price="' + m.id + '"></span>' +
          "</span>" +
        "</label>"
      );
    }).join("");

    var payMethods = D.paymentMethods.map(function (m) {
      return (
        '<label class="choice choice--pay" data-pay-label="' + m.id + '">' +
          '<input type="radio" name="paymentMethod" value="' + m.id + '"' + (defaults.paymentMethod === m.id ? " checked" : "") + ">" +
          '<span class="choice__row">' +
            '<span class="choice__dot"></span>' +
            '<span><span class="choice__name">' + esc(m.name) + '</span><span class="choice__desc">' + esc(m.desc) + "</span></span>" +
          "</span>" +
        "</label>"
      );
    }).join("");

    var pickupOptions = D.pickupPoints.map(function (pt) {
      return '<option value="' + esc(pt) + '"' + (defaults.pickupPoint === pt ? " selected" : "") + ">" + esc(pt) + "</option>";
    }).join("");

    mount.innerHTML =
      '<div class="checkout-layout">' +
        '<form class="checkout-form" id="checkoutForm" novalidate autocomplete="on">' +
          '<section class="form-section">' +
            '<div class="form-section__head"><span class="form-section__num">01</span><h2>Контактные данные</h2></div>' +
            '<div class="form-grid">' +
              '<div class="field"><label class="field__label" for="firstName">Имя <span class="req">*</span></label>' +
                '<input class="input" id="firstName" name="firstName" type="text" autocomplete="given-name" placeholder="Семён" value="' + esc(defaults.firstName) + '" required>' +
                '<span class="field__error">Укажите имя</span></div>' +
              '<div class="field"><label class="field__label" for="lastName">Фамилия <span class="req">*</span></label>' +
                '<input class="input" id="lastName" name="lastName" type="text" autocomplete="family-name" placeholder="Семёнов" value="' + esc(defaults.lastName) + '" required>' +
                '<span class="field__error">Укажите фамилию</span></div>' +
              '<div class="field"><label class="field__label" for="phone">Телефон <span class="req">*</span></label>' +
                '<input class="input" id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" value="' + esc(defaults.phone) + '" required>' +
                '<span class="field__error">Введите телефон в формате +7 (999) 123-45-67</span></div>' +
              '<div class="field"><label class="field__label" for="email">E-mail <span class="req">*</span></label>' +
                '<input class="input" id="email" name="email" type="email" autocomplete="email" placeholder="name@mail.ru" value="' + esc(defaults.email) + '" required>' +
                '<span class="field__error">Проверьте адрес электронной почты</span></div>' +
            "</div>" +
          "</section>" +

          '<section class="form-section">' +
            '<div class="form-section__head"><span class="form-section__num">02</span><h2>Доставка</h2></div>' +
            '<div class="form-grid">' +
              '<div class="field"><label class="field__label" for="country">Страна <span class="req">*</span></label>' +
                '<select class="select" id="country" name="country"><option value="Россия" selected>Россия</option></select>' +
                '<span class="field__error">Выберите страну</span></div>' +
              '<div class="field"><label class="field__label" for="city">Город <span class="req">*</span></label>' +
                '<input class="input" id="city" name="city" type="text" autocomplete="address-level2" placeholder="Москва" value="' + esc(defaults.city) + '" required>' +
                '<span class="field__error">Укажите город</span></div>' +
            "</div>" +
            '<div class="field" style="margin-top:26px"><span class="field__label">Способ доставки <span class="req">*</span></span>' +
              '<div class="choice-list" id="deliveryList">' + methods + "</div>" +
              '<span class="field__error" data-error="deliveryMethod">Выберите способ доставки</span>' +
            "</div>" +
            '<div class="field" style="margin-top:26px" id="addressField">' +
              '<label class="field__label" for="address" id="addressLabel">Адрес доставки <span class="req">*</span></label>' +
              '<input class="input" id="address" name="address" type="text" autocomplete="street-address" placeholder="Улица, дом, квартира" value="' + esc(defaults.address) + '">' +
              '<span class="field__error">Укажите адрес доставки</span>' +
            "</div>" +
            '<div class="field" style="margin-top:26px" id="pickupField" hidden>' +
              '<label class="field__label" for="pickupPoint">Пункт выдачи <span class="req">*</span></label>' +
              '<select class="select" id="pickupPoint" name="pickupPoint">' + pickupOptions + "</select>" +
              '<span class="field__error">Выберите пункт выдачи</span>' +
            "</div>" +
            '<div class="field" style="margin-top:26px"><label class="field__label" for="comment">Комментарий к заказу</label>' +
              '<textarea class="textarea" id="comment" name="comment" rows="3" placeholder="Необязательно: удобное время, подъезд, комментарий по размеру">' + esc(defaults.comment) + "</textarea></div>" +
          "</section>" +

          '<section class="form-section">' +
            '<div class="form-section__head"><span class="form-section__num">03</span><h2>Оплата</h2></div>' +
            '<div class="choice-list" id="payList">' + payMethods + "</div>" +
            '<div class="checkout-pay-note">' + icon("lock") + "<span>Оплата проходит на защищённой странице платёжного провайдера. Данные банковской карты не передаются и не хранятся на сайте DOKAGE.</span></div>" +
          "</section>" +

          '<section class="form-section">' +
            '<label class="check check--consent"><input type="checkbox" id="consent" name="consent">' +
              "<span>Согласен с <a href='terms.html' target='_blank' rel='noopener'>пользовательскими условиями</a> и даю согласие на обработку персональных данных в соответствии с <a href='privacy.html' target='_blank' rel='noopener'>политикой конфиденциальности</a>.</span></label>" +
            '<span class="field__error" data-error="consent" style="display:none;margin-top:8px">Нужно согласие на обработку данных</span>' +
          "</section>" +
        "</form>" +

        '<aside class="checkout-summary" aria-label="Ваш заказ">' +
          '<div class="summary">' +
            '<div class="summary__title"><span>Ваш заказ</span><span>' + detail.count + " " + S.itemsWord(detail.count) + "</span></div>" +
            '<div class="checkout-summary__items">' +
              detail.items.map(function (line) {
                return (
                  '<div class="checkout-item">' +
                    '<div class="checkout-item__img"><img src="' + line.product.drawing + '" alt=""></div>' +
                    '<div><div class="checkout-item__name">' + esc(line.product.name) + '</div><div class="checkout-item__meta">' + line.size + " · " + line.qty + " шт.</div></div>" +
                    '<div class="checkout-item__price">' + S.money(line.lineTotal) + "</div>" +
                  "</div>"
                );
              }).join("") +
            "</div>" +
            '<div class="summary__rows">' +
              '<div class="summary__row"><span>Товары (' + detail.count + ")</span><strong>" + S.money(detail.subtotal) + "</strong></div>" +
              '<div class="summary__row"><span>Доставка</span><strong id="summaryShipping">—</strong></div>' +
            "</div>" +
            freeShipBlock(detail.subtotal) +
            '<div class="summary__total"><span>К оплате</span><strong id="summaryTotal">' + S.money(detail.subtotal) + "</strong></div>" +
            '<div class="summary__actions">' +
              '<button class="btn btn--full" type="submit" form="checkoutForm" id="checkoutSubmit">Перейти к оплате ' + icon("arrowRight") + "</button>" +
            "</div>" +
            '<div class="summary__pay"><span>' + icon("lock") + " Защищённое соединение</span><span>МИР</span><span>СБП</span></div>" +
            '<a class="checkout-back" href="cart.html">' + icon("arrowLeft") + " Вернуться в корзину</a>" +
          "</div>" +
        "</aside>" +
      "</div>";

    var form = document.getElementById("checkoutForm");
    var deliveryList = document.getElementById("deliveryList");
    var payList = document.getElementById("payList");
    var phoneInput = document.getElementById("phone");

    function currentDelivery() {
      var checked = form.querySelector('input[name="deliveryMethod"]:checked');
      return checked ? checked.value : "cdek-pickup";
    }

    function updateSummary() {
      var sub = S.cartDetail().subtotal;
      var ship = S.shipping(currentDelivery(), sub);

      D.deliveryMethods.forEach(function (m) {
        var el = form.querySelector('[data-delivery-price="' + m.id + '"]');
        var price = S.shipping(m.id, sub).price;
        if (el) {
          el.textContent = price === 0 ? "Бесплатно" : S.money(price);
          el.className = "choice__price" + (price === 0 ? " is-free" : "");
        }
      });

      deliveryList.querySelectorAll(".choice").forEach(function (label) {
        var input = label.querySelector("input");
        label.classList.toggle("is-selected", input.checked);
      });
      payList.querySelectorAll(".choice").forEach(function (label) {
        var input = label.querySelector("input");
        label.classList.toggle("is-selected", input.checked);
      });

      document.getElementById("summaryShipping").textContent = ship.price === 0 ? "Бесплатно" : S.money(ship.price);
      document.getElementById("summaryTotal").textContent = S.money(sub + ship.price);

      var isPickup = currentDelivery() === "cdek-pickup";
      document.getElementById("pickupField").hidden = !isPickup;
      document.getElementById("addressField").hidden = isPickup;
      document.getElementById("addressLabel").innerHTML = isPickup ? "Адрес доставки" : "Адрес доставки <span class=\"req\">*</span>";
      var addressInput = document.getElementById("address");
      if (!isPickup) {
        addressInput.setAttribute("placeholder", "Улица, дом, квартира, индекс");
        addressInput.setAttribute("required", "required");
      } else {
        addressInput.removeAttribute("required");
      }
    }

    deliveryList.addEventListener("change", function () { updateSummary(); saveDraft(); });
    payList.addEventListener("change", function () { updateSummary(); saveDraft(); });

    function collect() {
      return {
        firstName: form.firstName.value.trim(),
        lastName: form.lastName.value.trim(),
        phone: form.phone.value.trim(),
        email: form.email.value.trim(),
        country: form.country.value,
        city: form.city.value.trim(),
        deliveryMethod: currentDelivery(),
        pickupPoint: form.pickupPoint.value,
        address: form.address.value.trim(),
        comment: form.comment.value.trim(),
        paymentMethod: (form.querySelector('input[name="paymentMethod"]:checked') || {}).value || "card"
      };
    }

    function saveDraft() {
      S.saveDraft(collect());
    }

    form.addEventListener("input", function (event) {
      var field = event.target.closest(".field");
      if (field && field.classList.contains("is-invalid")) validateField(event.target);
      saveDraft();
    });

    phoneInput.addEventListener("input", function () {
      phoneInput.value = phoneMask(phoneInput.value);
    });
    phoneInput.addEventListener("focus", function () {
      if (!phoneInput.value) phoneInput.value = "+7";
    });

    function setError(input, show, message) {
      var field = input.closest(".field") || input.closest(".form-section");
      if (!field) return;
      if (input.type === "checkbox") {
        var err = form.querySelector('[data-error="consent"]');
        if (err) err.style.display = show ? "block" : "none";
        return;
      }
      field.classList.toggle("is-invalid", show);
      var msg = field.querySelector(".field__error");
      if (msg && message) msg.textContent = message;
    }

    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function validateField(input) {
      var val = (input.value || "").trim();
      var ok = true;
      if (input.id === "firstName") ok = val.length >= 2;
      else if (input.id === "lastName") ok = val.length >= 2;
      else if (input.id === "phone") ok = val.replace(/\D/g, "").length === 11;
      else if (input.id === "email") ok = emailRe.test(val);
      else if (input.id === "city") ok = val.length >= 2;
      else if (input.id === "address") {
        ok = currentDelivery() === "cdek-pickup" ? true : val.length >= 5;
      }
      if (input.id === "address" && !ok) setError(input, true, "Укажите улицу, дом и квартиру");
      else setError(input, !ok);
      return ok;
    }

    ["firstName", "lastName", "phone", "email", "city", "address"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("blur", function () { validateField(el); });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = collect();
      var checks = [
        [form.firstName, data.firstName.length >= 2, "Укажите имя"],
        [form.lastName, data.lastName.length >= 2, "Укажите фамилию"],
        [form.phone, data.phone.replace(/\D/g, "").length === 11, "Введите телефон в формате +7 (999) 123-45-67"],
        [form.email, emailRe.test(data.email), "Проверьте адрес электронной почты"],
        [form.city, data.city.length >= 2, "Укажите город"]
      ];
      var firstInvalid = null;
      checks.forEach(function (item) {
        var input = item[0];
        setError(input, !item[1], item[2]);
        if (!item[1] && !firstInvalid) firstInvalid = input;
      });
      if (data.deliveryMethod !== "cdek-pickup" && data.address.length < 5) {
        setError(form.address, true, "Укажите улицу, дом и квартиру");
        if (!firstInvalid) firstInvalid = form.address;
      }
      var consent = document.getElementById("consent");
      if (!consent.checked) {
        setError(consent, true);
        if (!firstInvalid) firstInvalid = consent;
      }
      if (firstInvalid) {
        firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
        if (firstInvalid.focus) firstInvalid.focus({ preventScroll: true });
        UI.toast("Проверьте отмеченные поля", "error");
        return;
      }
      saveDraft();
      var order = S.createOrder({
        customer: {
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone,
          email: data.email
        },
        deliveryMethod: data.deliveryMethod,
        country: data.country,
        city: data.city,
        address: data.deliveryMethod === "cdek-pickup" ? data.pickupPoint : data.address,
        comment: data.comment,
        paymentMethod: data.paymentMethod
      });
      if (!order) {
        UI.toast("Корзина пуста. Обновите страницу.", "error");
        return;
      }
      window.location.href = "payment.html?order=" + encodeURIComponent(order.id);
    });

    updateSummary();
  }

  /* ------------------------------- PAYMENT ------------------------------ */

  function initPayment() {
    var mount = document.getElementById("payMount");
    if (!mount) return;
    var orderId = S.param("order");
    var order = orderId ? S.getOrder(orderId) : null;

    if (!order) {
      mount.innerHTML =
        '<div class="pay-card">' +
          '<div class="pay-card__head">' +
            '<span class="pay-card__brand"><img src="assets/brand/sign-black.svg" alt="" width="14"> DOKAGE / Оплата</span>' +
            '<div class="pay-card__amount" style="font-size:26px">Заказ не найден</div>' +
            '<p class="pay-card__order">Проверьте ссылку или оформите заказ заново</p>' +
          "</div>" +
          '<div class="pay-card__form"><a class="btn btn--full" href="cart.html">Перейти в корзину ' + icon("arrowRight") + "</a></div>" +
        "</div>";
      return;
    }

    if (order.status === "paid") {
      mount.innerHTML =
        '<div class="pay-card">' +
          '<div class="pay-card__head">' +
            '<span class="pay-card__brand"><img src="assets/brand/sign-black.svg" alt="" width="14"> DOKAGE / Оплата</span>' +
            '<div class="pay-card__amount" style="font-size:28px">Заказ уже оплачен</div>' +
            '<p class="pay-card__order">' + esc(order.id) + " · " + S.money(order.total) + "</p>" +
          "</div>" +
          '<div class="pay-card__form"><a class="btn btn--full" href="order.html?id=' + encodeURIComponent(order.id) + '">Открыть заказ ' + icon("arrowRight") + "</a></div>" +
        "</div>";
      return;
    }

    var method = order.paymentMethod === "sbp" ? "sbp" : "card";
    var methodName = method === "sbp" ? "СБП" : "Банковская карта";

    var formHtml = method === "sbp"
      ? '<div style="text-align:center;padding:8px 0 4px">' +
          '<div style="width:188px;height:188px;margin:0 auto;background:repeating-conic-gradient(#141417 0% 25%, #ffffff 0% 50%) 50% / 18px 18px;border:10px solid #fff;outline:1px solid var(--line)"></div>' +
          '<p class="pay-card__order" style="margin-top:14px">Демо-QR. В продакшене — динамический QR банка</p>' +
        "</div>"
      : '<div class="field"><label class="field__label" for="cardNumber">Номер карты</label>' +
          '<input class="input" id="cardNumber" inputmode="numeric" autocomplete="cc-number" placeholder="0000 0000 0000 0000" maxlength="19">' +
          '<span class="field__error">Введите 16 цифр карты</span></div>' +
        '<div class="pay-card__row">' +
          '<div class="field"><label class="field__label" for="cardExp">Срок действия</label>' +
            '<input class="input" id="cardExp" inputmode="numeric" autocomplete="cc-exp" placeholder="ММ/ГГ" maxlength="5">' +
            '<span class="field__error">ММ/ГГ</span></div>' +
          '<div class="field"><label class="field__label" for="cardCvc">CVC</label>' +
            '<input class="input" id="cardCvc" inputmode="numeric" autocomplete="cc-csc" placeholder="•••" maxlength="3" type="password">' +
            '<span class="field__error">3 цифры</span></div>' +
        "</div>" +
        '<div class="field"><label class="field__label" for="cardName">Имя держателя</label>' +
          '<input class="input" id="cardName" autocomplete="cc-name" placeholder="IVAN IVANOV" maxlength="40">' +
          '<span class="field__error">Укажите имя как на карте</span></div>';

    mount.innerHTML =
      '<div class="pay-card">' +
        '<div class="pay-card__head">' +
          '<span class="pay-card__brand"><img src="assets/brand/sign-black.svg" alt="" width="14"> DOKAGE / Оплата заказа</span>' +
          '<div class="pay-card__amount">' + S.money(order.total) + "</div>" +
          '<div class="pay-card__order">Заказ ' + esc(order.id) + " · " + esc(methodName) + "</div>" +
        "</div>" +
        '<form class="pay-card__form" id="payForm" novalidate>' + formHtml +
          '<button class="btn btn--light btn--full" type="submit" id="payBtn" style="--btn-bg:#141417;--btn-fg:#fff;border-color:#141417">Оплатить ' + S.money(order.total) + "</button>" +
        "</form>" +
        '<div class="pay-card__timer"><span>На оплату осталось</span><strong id="payTimer">15:00</strong></div>' +
        '<div class="pay-card__demo"><b>Демо-режим.</b> Это прототип платёжной страницы. Реальные списания не производятся. В продакшене здесь будет размещён виджет платёжного провайдера (например, ЮKassa или CloudPayments) или редирект на его защищённую страницу.</div>' +
        '<button class="pay-card__fail" type="button" id="payFailBtn">Смоделировать неуспешную оплату</button>' +
        '<div class="pay-secure">' + icon("lock") + "Защищённое соединение · PCI DSS у провайдера</div>" +
      "</div>";

    var form = document.getElementById("payForm");
    var payBtn = document.getElementById("payBtn");
    var processing = false;

    var number = document.getElementById("cardNumber");
    var exp = document.getElementById("cardExp");
    var cvc = document.getElementById("cardCvc");
    var name = document.getElementById("cardName");

    if (number) number.addEventListener("input", function () {
      var digits = number.value.replace(/\D/g, "").slice(0, 16);
      number.value = digits.replace(/(.{4})/g, "$1 ").trim();
    });
    if (exp) exp.addEventListener("input", function () {
      var digits = exp.value.replace(/\D/g, "").slice(0, 4);
      exp.value = digits.length > 2 ? digits.slice(0, 2) + "/" + digits.slice(2) : digits;
    });
    if (cvc) cvc.addEventListener("input", function () {
      cvc.value = cvc.value.replace(/\D/g, "").slice(0, 3);
    });
    if (name) name.addEventListener("input", function () {
      name.value = name.value.replace(/[^a-zA-Z\s]/g, "").toUpperCase();
    });

    // timer
    var seconds = 15 * 60;
    var timerEl = document.getElementById("payTimer");
    var tick = window.setInterval(function () {
      seconds -= 1;
      if (seconds <= 0) {
        window.clearInterval(tick);
        if (timerEl) timerEl.textContent = "00:00";
        if (processing) return;
        finish("failed");
        return;
      }
      var m = String(Math.floor(seconds / 60)).padStart(2, "0");
      var s = String(seconds % 60).padStart(2, "0");
      if (timerEl) timerEl.textContent = m + ":" + s;
    }, 1000);

    function finish(result) {
      if (processing) return;
      processing = true;
      window.clearInterval(tick);
      payBtn.disabled = true;
      payBtn.textContent = result === "paid" ? "Платёж подтверждён…" : "Платёж отклонён…";
      window.setTimeout(function () {
        if (result === "paid") {
          S.updateOrder(order.id, { status: "paid", paidAt: new Date().toISOString() });
          S.clear();
          window.location.href = "order.html?id=" + encodeURIComponent(order.id) + "&result=success";
        } else {
          S.updateOrder(order.id, { status: "failed", failedAt: new Date().toISOString() });
          window.location.href = "order.html?id=" + encodeURIComponent(order.id) + "&result=failed";
        }
      }, 900);
    }

    function markError(input, show) {
      var field = input.closest(".field");
      if (field) field.classList.toggle("is-invalid", show);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (processing) return;
      if (method === "sbp") {
        finish("paid");
        return;
      }
      var digits = number.value.replace(/\D/g, "");
      var okNumber = digits.length === 16;
      var okExp = /^(0[1-9]|1[0-2])\/\d{2}$/.test(exp.value);
      if (okExp) {
        var mm = Number(exp.value.slice(0, 2));
        var yy = 2000 + Number(exp.value.slice(3, 5));
        var now = new Date();
        var expiry = new Date(yy, mm, 1);
        if (expiry <= now) okExp = false;
      }
      var okCvc = cvc.value.length === 3;
      var okName = name.value.trim().length >= 3;
      markError(number, !okNumber);
      markError(exp, !okExp);
      markError(cvc, !okCvc);
      markError(name, !okName);
      if (!okNumber || !okExp || !okCvc || !okName) {
        UI.toast("Проверьте данные карты", "error");
        return;
      }
      finish("paid");
    });

    var failBtn = document.getElementById("payFailBtn");
    if (failBtn) failBtn.addEventListener("click", function () { finish("failed"); });
  }

  /* -------------------------------- ORDER ------------------------------- */

  function initOrder() {
    var mount = document.getElementById("orderMount");
    if (!mount) return;
    var id = S.param("id");
    var order = id ? S.getOrder(id) : null;

    if (!order) {
      mount.innerHTML =
        '<div class="cart-empty">' +
          '<img src="assets/brand/sign-black.svg" alt="">' +
          '<h2 class="h2">Заказ не найден</h2>' +
          "<p>Ссылка устарела или заказ был оформлен в другом браузере. Демо-заказы хранятся локально в вашем браузере.</p>" +
          '<a class="btn" href="catalog.html">В каталог ' + icon("arrowRight") + "</a>" +
        "</div>";
      return;
    }

    var status = order.status;
    var heroClass = status === "paid" ? "" : (status === "failed" ? " is-fail" : " is-wait");
    var title = status === "paid" ? "Заказ оформлен" : (status === "failed" ? "Оплата не прошла" : "Заказ ожидает оплаты");
    var lead = status === "paid"
      ? "Спасибо. Оплата получена, заказ передан в сборку. Мы сообщим о передаче в службу доставки по e-mail и телефону."
      : (status === "failed"
        ? "Платёж не прошёл, деньги не списаны. Заказ сохранён — попробуйте оплатить его ещё раз или выберите другой способ."
        : "Заказ создан. Чтобы мы начали сборку, завершите оплату — это займёт меньше минуты.");

    var date = new Date(order.createdAt);
    var dateStr = date.toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" }) + ", " +
      date.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });

    var payLabel = order.paymentMethod === "sbp" ? "СБП" : "Банковская карта";
    var actions = status === "paid"
      ? '<a class="btn" href="catalog.html">Вернуться в каталог ' + icon("arrowRight") + "</a>" +
        '<a class="btn btn--ghost" href="index.html">На главную</a>'
      : '<a class="btn" href="payment.html?order=' + encodeURIComponent(order.id) + '">Оплатить снова ' + icon("arrowRight") + "</a>" +
        '<a class="btn btn--ghost" href="cart.html">В корзину</a>';

    var blocked = status === "paid" ? 3 : 1;

    mount.innerHTML =
      '<div class="order-hero">' +
        '<div class="order-hero__status' + heroClass + '">' + S.statusLabel(status) + " · " + esc(order.id) + "</div>" +
        '<h1 class="h1">' + title + "</h1>" +
        "<p>" + lead + "</p>" +
        '<div class="order-actions">' + actions + "</div>" +
      "</div>" +
      '<div class="order-layout">' +
        "<div>" +
          '<section class="order-block">' +
            '<div class="order-block__head"><h2>Состав заказа</h2><span>' + order.items.reduce(function (s, i) { return s + i.qty; }, 0) + " " + S.itemsWord(order.items.reduce(function (s, i) { return s + i.qty; }, 0)) + "</span></div>" +
            '<div class="order-lines">' +
              order.items.map(function (item) {
                return (
                  '<div class="order-line">' +
                    '<div class="order-line__img"><img src="' + item.drawing + '" alt=""></div>' +
                    '<div><div class="order-line__name">' + esc(item.name) + '</div><div class="order-line__meta">' + esc(item.color) + " · размер " + esc(item.size) + " · " + item.qty + " шт.</div></div>" +
                    '<div class="order-line__price">' + S.money(item.price * item.qty) + "</div>" +
                  "</div>"
                );
              }).join("") +
            "</div>" +
          "</section>" +
          '<section class="order-block">' +
            '<div class="order-block__head"><h2>Доставка и получатель</h2><span>' + esc(order.delivery.eta) + "</span></div>" +
            '<dl class="order-info">' +
              "<div><dt>Получатель</dt><dd>" + esc(order.customer.lastName + " " + order.customer.firstName) + "</dd></div>" +
              "<div><dt>Телефон</dt><dd>" + esc(order.customer.phone) + "</dd></div>" +
              "<div><dt>E-mail</dt><dd>" + esc(order.customer.email) + "</dd></div>" +
              "<div><dt>Способ доставки</dt><dd>" + esc(order.delivery.method) + "</dd></div>" +
              "<div><dt>Адрес / пункт выдачи</dt><dd>" + esc(order.delivery.city + ", " + order.delivery.address) + "</dd></div>" +
              "<div><dt>Оплата</dt><dd>" + esc(payLabel) + " · " + S.statusLabel(order.status) + "</dd></div>" +
              (order.delivery.comment ? "<div style='grid-column:1/-1'><dt>Комментарий</dt><dd>" + esc(order.delivery.comment) + "</dd></div>" : "") +
            "</dl>" +
          "</section>" +
          '<section class="order-block">' +
            '<div class="order-block__head"><h2>Что дальше</h2><span>Заказ от ' + esc(dateStr) + "</span></div>" +
            '<div class="order-timeline">' +
              '<div class="order-step ' + (status === "paid" ? "is-done" : "") + '"><span class="order-step__dot"></span><div><h4>Оплата</h4><p>' + (status === "paid" ? "Оплата подтверждена платёжным провайдером." : "Ожидаем подтверждение оплаты.") + "</p></div></div>" +
              '<div class="order-step ' + (blocked >= 2 ? "is-done" : "") + '"><span class="order-step__dot"></span><div><h4>Сборка и упаковка</h4><p>Проверим размеры и упакуем заказ в фирменный пакет. Обычно 1–2 рабочих дня.</p></div></div>' +
              '<div class="order-step ' + (blocked >= 3 ? "is-done" : "") + '"><span class="order-step__dot"></span><div><h4>Передача в доставку</h4><p>Отправим трек-номер на e-mail и в Telegram. Срок — ' + esc(order.delivery.eta) + ".</p></div></div>" +
              '<div class="order-step"><span class="order-step__dot"></span><div><h4>Получение</h4><p>Проверьте вещь при получении. Обмен и возврат — 14 дней.</p></div></div>' +
            "</div>" +
          "</section>" +
        "</div>" +
        '<aside class="order-summary">' +
          '<div class="summary">' +
            '<div class="summary__title"><span>Оплата</span><span>' + esc(order.id) + "</span></div>" +
            '<div class="summary__rows">' +
              '<div class="summary__row"><span>Товары</span><strong>' + S.money(order.subtotal) + "</strong></div>" +
              '<div class="summary__row"><span>Доставка</span><strong>' + (order.shipping === 0 ? "Бесплатно" : S.money(order.shipping)) + "</strong></div>" +
            "</div>" +
            '<div class="summary__total"><span>Итого</span><strong>' + S.money(order.total) + "</strong></div>" +
            (status === "paid" ? "" : '<div class="summary__actions"><a class="btn btn--full" href="payment.html?order=' + encodeURIComponent(order.id) + '">Оплатить ' + S.money(order.total) + "</a></div>") +
            '<p class="summary__note">' + (status === "paid" ? "Чек и состав заказа отправлены на " + esc(order.customer.email) + "." : "Заказ зарезервирован. После успешной оплаты он автоматически перейдёт в сборку.") + "</p>" +
          "</div>" +
        "</aside>" +
      "</div>";
  }

  function init() {
    UI.initChrome();
    if (page === "cart") renderCartPage();
    if (page === "checkout") initCheckout();
    if (page === "payment") initPayment();
    if (page === "order") initOrder();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
