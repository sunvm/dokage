/* ==========================================================================
   DOKAGE — demo catalog data
   Prices, stock and copy are prototype values. Replace via CMS/API later.
   ========================================================================== */

(function () {
  "use strict";

  // Reveal styles only hide content when JS is active.
  document.documentElement.classList.add("js");

  var sizes = ["S", "M", "L", "XL", "XXL"];

  var products = [
    {
      id: "heavyweight-tee-black",
      name: "Heavyweight Tee",
      color: "Black",
      category: "Футболки",
      categorySlug: "tees",
      collection: "DROP 01",
      collectionSlug: "drop-01",
      price: 3490,
      oldPrice: null,
      badge: "NEW",
      drawing: "assets/img/products/tee-black.svg",
      images: [
        { src: "assets/img/products/tee-black.svg", alt: "Футболка Heavyweight Tee, графический эскиз", type: "art" },
        { src: "assets/img/photos/model-tee.jpg", alt: "Модель в чёрной футболке Oversize", type: "photo" },
        { src: "assets/img/photos/flat-tee.jpg", alt: "Чёрная футболка на вешалке", type: "photo" },
        { src: "assets/img/photos/detail.jpg", alt: "Деталь: фактура ткани и швы", type: "photo" }
      ],
      stock: { S: 6, M: 10, L: 8, XL: 3, XXL: 0 },
      short: "Плотная база на каждый день. Держит форму после тренировки и не просвечивает.",
      description:
        "Футболка прямого кроя с опущенной линией плеча. Плотный хлопок 240 г/м², двойная строчка по низу и плоские швы — рассчитана на регулярную носку и частые стирки. Знак DOKAGE на груди.",
      composition: "100% хлопок, 240 г/м²",
      fit: "Oversize. Опущенное плечо. Модель на фото — 186 см, размер L.",
      care: "Стирка при 30°C. Не отбеливать. Сушить в расправленном виде. Гладить с изнанки.",
      made: "Россия"
    },
    {
      id: "oversize-hoodie-charcoal",
      name: "Oversize Hoodie",
      color: "Charcoal",
      category: "Худи",
      categorySlug: "hoodies",
      collection: "DROP 01",
      collectionSlug: "drop-01",
      price: 6990,
      oldPrice: null,
      badge: "NEW",
      drawing: "assets/img/products/hoodie-charcoal.svg",
      images: [
        { src: "assets/img/products/hoodie-charcoal.svg", alt: "Худи Oversize Hoodie, графический эскиз", type: "art" },
        { src: "assets/img/photos/model-hoodie.jpg", alt: "Модель в чёрном худи", type: "photo" },
        { src: "assets/img/photos/look-back.jpg", alt: "Вид со спины: посадка худи", type: "photo" },
        { src: "assets/img/photos/detail.jpg", alt: "Деталь: фактура футера", type: "photo" }
      ],
      stock: { S: 2, M: 4, L: 5, XL: 0, XXL: 0 },
      short: "Тяжёлый футер, объёмный капюшон, карман-кенгуру. Верхний слой на холодную тренировку и город.",
      description:
        "Худи свободного объёма из трёхнитного футера 380 г/м². Двойной капюшон, широкие резинки, усиленные плечевые швы. Посадка с запасом — поверх футболки или лонгслива.",
      composition: "80% хлопок, 20% полиэстер, 380 г/м²",
      fit: "Oversize. Опущенное плечо. Модель на фото — 186 см, размер L.",
      care: "Стирка при 30°C, без отжима. Сушить горизонтально. Не гладить принт.",
      made: "Россия"
    },
    {
      id: "zip-hoodie-ash",
      name: "Zip Hoodie",
      color: "Ash",
      category: "Худи",
      categorySlug: "hoodies",
      collection: "CORE",
      collectionSlug: "core",
      price: 7490,
      oldPrice: 8490,
      badge: null,
      drawing: "assets/img/products/zip-hoodie-ash.svg",
      images: [
        { src: "assets/img/products/zip-hoodie-ash.svg", alt: "Зип-худи Zip Hoodie, графический эскиз", type: "art" },
        { src: "assets/img/photos/model-hoodie.jpg", alt: "Модель в тёмном худи", type: "photo" },
        { src: "assets/img/photos/detail.jpg", alt: "Деталь: молния и ткань", type: "photo" }
      ],
      stock: { S: 5, M: 3, L: 0, XL: 2, XXL: 1 },
      short: "Худи на молнии для разминки и повседневности. Регулируемый капюшон, боковые карманы.",
      description:
        "Прямое худи на цельном замке YKK. Плотный футер с начёсом, высокий ворот, карманы в боковых швах. Универсальный слой, который работает и в зале, и вне его.",
      composition: "80% хлопок, 20% полиэстер, 340 г/м²",
      fit: "Regular. Модель на фото — 186 см, размер L.",
      care: "Стирка при 30°C. Застёгивать молнию перед стиркой. Не сушить в машине.",
      made: "Россия"
    },
    {
      id: "longsleeve-graphite",
      name: "Longsleeve",
      color: "Graphite",
      category: "Лонгсливы",
      categorySlug: "longsleeves",
      collection: "CORE",
      collectionSlug: "core",
      price: 3990,
      oldPrice: null,
      badge: null,
      drawing: "assets/img/products/longsleeve-graphite.svg",
      images: [
        { src: "assets/img/products/longsleeve-graphite.svg", alt: "Лонгслив Longsleeve, графический эскиз", type: "art" },
        { src: "assets/img/photos/flat-longsleeve.jpg", alt: "Чёрный лонгслив на вешалке", type: "photo" },
        { src: "assets/img/photos/detail.jpg", alt: "Деталь: фактура ткани и швы", type: "photo" }
      ],
      stock: { S: 4, M: 6, L: 4, XL: 4, XXL: 2 },
      short: "Базовый слой с длинным рукавом. Эластан в составе держит форму и не сковывает движение.",
      description:
        "Лонгслив облегающего кроя из хлопкового джерси с эластаном. Плоские швы, удлинённая спинка, узкие манжеты. Работает как первый слой под худи или самостоятельно.",
      composition: "92% хлопок, 8% эластан, 200 г/м²",
      fit: "Slim. Модель на фото — 186 см, размер L.",
      care: "Стирка при 30°C. Не использовать кондиционер. Сушить вдали от нагрева.",
      made: "Россия"
    },
    {
      id: "training-shorts-black",
      name: "Training Shorts 7\"",
      color: "Black",
      category: "Шорты",
      categorySlug: "shorts",
      collection: "DROP 01",
      collectionSlug: "drop-01",
      price: 2990,
      oldPrice: null,
      badge: null,
      drawing: "assets/img/products/shorts-black.svg",
      images: [
        { src: "assets/img/products/shorts-black.svg", alt: "Шорты Training Shorts, графический эскиз", type: "art" },
        { src: "assets/img/photos/look-gym.jpg", alt: "Тренировка в тёмных шортах", type: "photo" },
        { src: "assets/img/photos/detail.jpg", alt: "Деталь: ткань и пояс", type: "photo" }
      ],
      stock: { S: 9, M: 7, L: 5, XL: 4, XXL: 3 },
      short: "Шорты на 7 дюймов с внутренним слоем. Свобода в приседе и выпаде, без лишнего объёма.",
      description:
        "Тренировочные шорты из лёгкой ткани с влагоотводящей отделкой. Эластичный пояс с регулировкой, боковые разрезы, внутренний компрессионный слой. Карман для ключа.",
      composition: "88% полиэстер, 12% эластан",
      fit: "Regular, 7\" inseam. Модель на фото — 186 см, размер L.",
      care: "Стирка при 30°C. Не гладить. Не использовать отбеливатель.",
      made: "Россия"
    },
    {
      id: "straight-pants-grey",
      name: "Straight Pants",
      color: "Grey",
      category: "Брюки",
      categorySlug: "pants",
      collection: "CORE",
      collectionSlug: "core",
      price: 5990,
      oldPrice: null,
      badge: null,
      drawing: "assets/img/products/pants-grey.svg",
      images: [
        { src: "assets/img/products/pants-grey.svg", alt: "Брюки Straight Pants, графический эскиз", type: "art" },
        { src: "assets/img/photos/look-street.jpg", alt: "Городской образ с прямыми брюками", type: "photo" },
        { src: "assets/img/photos/detail.jpg", alt: "Деталь: ткань и пояс", type: "photo" }
      ],
      stock: { S: 3, M: 5, L: 4, XL: 2, XXL: 0 },
      short: "Прямые брюки на каждый день. Плотный хлопок, свободная посадка, аккуратный силуэт.",
      description:
        "Брюки прямого кроя с эластичным поясом и внутренним шнуром. Плотный хлопок держит форму, боковые карманы и задний накладной карман. От зала до города без переодевания.",
      composition: "98% хлопок, 2% эластан, 320 г/м²",
      fit: "Relaxed straight. Модель на фото — 186 см, размер L.",
      care: "Стирка при 30°C. Гладить при средней температуре. Сушить в расправленном виде.",
      made: "Россия"
    },
    {
      id: "joggers-black",
      name: "Joggers",
      color: "Black",
      category: "Брюки",
      categorySlug: "pants",
      collection: "DROP 01",
      collectionSlug: "drop-01",
      price: 5490,
      oldPrice: null,
      badge: null,
      drawing: "assets/img/products/joggers-black.svg",
      images: [
        { src: "assets/img/products/joggers-black.svg", alt: "Джоггеры Joggers, графический эскиз", type: "art" },
        { src: "assets/img/photos/look-gym.jpg", alt: "Тренировка в джоггерах", type: "photo" },
        { src: "assets/img/photos/detail.jpg", alt: "Деталь: манжеты и ткань", type: "photo" }
      ],
      stock: { S: 4, M: 6, L: 3, XL: 0, XXL: 2 },
      short: "Зауженные джоггеры с манжетами. Мягкий футер, который не мешает движению.",
      description:
        "Джоггеры свободного кроя с сужением к низу. Мягкий футер с начёсом, эластичный пояс, боковые карманы, широкие манжеты. Для разминки, дороги и восстановления.",
      composition: "80% хлопок, 20% полиэстер, 340 г/м²",
      fit: "Relaxed tapered. Модель на фото — 186 см, размер L.",
      care: "Стирка при 30°C. Не сушить в машине. Гладить с изнанки.",
      made: "Россия"
    },
    {
      id: "tank-top-black",
      name: "Tank Top",
      color: "Black",
      category: "Майки",
      categorySlug: "tanks",
      collection: "CORE",
      collectionSlug: "core",
      price: 2490,
      oldPrice: null,
      badge: null,
      drawing: "assets/img/products/tank-black.svg",
      images: [
        { src: "assets/img/products/tank-black.svg", alt: "Майка Tank Top, графический эскиз", type: "art" },
        { src: "assets/img/photos/model-tee.jpg", alt: "Модель в чёрной майке", type: "photo" },
        { src: "assets/img/photos/detail.jpg", alt: "Деталь: ткань и обработанные края", type: "photo" }
      ],
      stock: { S: 7, M: 8, L: 6, XL: 5, XXL: 4 },
      short: "Майка с глубокими проймами. Плотный хлопок, свободные края, ничего лишнего.",
      description:
        "Майка свободного кроя из хлопкового джерси. Глубокие проймы, обработанные края, удлинённая спинка. Рабочий слой для интенсивных тренировок.",
      composition: "100% хлопок, 200 г/м²",
      fit: "Relaxed. Модель на фото — 186 см, размер L.",
      care: "Стирка при 30°C. Не отбеливать. Сушить в расправленном виде.",
      made: "Россия"
    }
  ];

  var sampleProducts = [
    {
      id: "sample-hoodie-01", name: "Sample Hoodie 01", color: "Black", category: "Худи", categorySlug: "hoodies", collection: "SAMPLE", collectionSlug: "sample", price: 7990, oldPrice: null, badge: "SAMPLE", drawing: "assets/img/products/samples/hoodie-sample-01.png",
      images: [{ src: "assets/img/products/samples/hoodie-sample-01.png", alt: "Чёрное худи Sample Hoodie 01, вид спереди и сзади", type: "photo" }], stock: { S: 3, M: 5, L: 5, XL: 3, XXL: 1 }, short: "Демонстрационная модель худи из новой съёмки.", description: "Демонстрационная карточка для предварительного просмотра новой модели.", composition: "Уточняется", fit: "Oversize", care: "Уточняется", made: "Россия"
    },
    {
      id: "sample-hoodie-02", name: "Sample Hoodie 02", color: "Black", category: "Худи", categorySlug: "hoodies", collection: "SAMPLE", collectionSlug: "sample", price: 7990, oldPrice: null, badge: "SAMPLE", drawing: "assets/img/products/samples/hoodie-sample-02.png",
      images: [{ src: "assets/img/products/samples/hoodie-sample-02.png", alt: "Чёрное худи Sample Hoodie 02, вид спереди и сзади", type: "photo" }], stock: { S: 3, M: 5, L: 5, XL: 3, XXL: 1 }, short: "Демонстрационная модель худи из новой съёмки.", description: "Демонстрационная карточка для предварительного просмотра новой модели.", composition: "Уточняется", fit: "Oversize", care: "Уточняется", made: "Россия"
    },
    {
      id: "sample-hoodie-03", name: "Sample Hoodie 03", color: "Black", category: "Худи", categorySlug: "hoodies", collection: "SAMPLE", collectionSlug: "sample", price: 7990, oldPrice: null, badge: "SAMPLE", drawing: "assets/img/products/samples/hoodie-sample-03.png",
      images: [{ src: "assets/img/products/samples/hoodie-sample-03.png", alt: "Чёрное худи Sample Hoodie 03, вид спереди и сзади", type: "photo" }], stock: { S: 3, M: 5, L: 5, XL: 3, XXL: 1 }, short: "Демонстрационная модель худи из новой съёмки.", description: "Демонстрационная карточка для предварительного просмотра новой модели.", composition: "Уточняется", fit: "Oversize", care: "Уточняется", made: "Россия"
    },
    {
      id: "sample-tee-01", name: "Sample Tee 01", color: "Black", category: "Футболки", categorySlug: "tees", collection: "SAMPLE", collectionSlug: "sample", price: 3990, oldPrice: null, badge: "SAMPLE", drawing: "assets/img/products/samples/tee-sample-01.png",
      images: [{ src: "assets/img/products/samples/tee-sample-01.png", alt: "Чёрная футболка Sample Tee 01, вид спереди и сзади", type: "photo" }], stock: { S: 4, M: 6, L: 6, XL: 4, XXL: 2 }, short: "Демонстрационная модель футболки из новой съёмки.", description: "Демонстрационная карточка для предварительного просмотра новой модели.", composition: "Уточняется", fit: "Oversize", care: "Уточняется", made: "Россия"
    },
    {
      id: "sample-tee-02", name: "Sample Tee 02", color: "Black", category: "Футболки", categorySlug: "tees", collection: "SAMPLE", collectionSlug: "sample", price: 3990, oldPrice: null, badge: "SAMPLE", drawing: "assets/img/products/samples/tee-sample-02.png",
      images: [{ src: "assets/img/products/samples/tee-sample-02.png", alt: "Чёрная футболка Sample Tee 02, вид спереди и сзади", type: "photo" }], stock: { S: 4, M: 6, L: 6, XL: 4, XXL: 2 }, short: "Демонстрационная модель футболки из новой съёмки.", description: "Демонстрационная карточка для предварительного просмотра новой модели.", composition: "Уточняется", fit: "Oversize", care: "Уточняется", made: "Россия"
    },
    {
      id: "sample-tee-03", name: "Sample Tee 03", color: "Black", category: "Футболки", categorySlug: "tees", collection: "SAMPLE", collectionSlug: "sample", price: 3990, oldPrice: null, badge: "SAMPLE", drawing: "assets/img/products/samples/tee-sample-03.png",
      images: [{ src: "assets/img/products/samples/tee-sample-03.png", alt: "Чёрная футболка Sample Tee 03, вид спереди и сзади", type: "photo" }], stock: { S: 4, M: 6, L: 6, XL: 4, XXL: 2 }, short: "Демонстрационная модель футболки из новой съёмки.", description: "Демонстрационная карточка для предварительного просмотра новой модели.", composition: "Уточняется", fit: "Oversize", care: "Уточняется", made: "Россия"
    },
    {
      id: "sample-tee-04", name: "Sample Tee 04", color: "Black", category: "Футболки", categorySlug: "tees", collection: "SAMPLE", collectionSlug: "sample", price: 3990, oldPrice: null, badge: "SAMPLE", drawing: "assets/img/products/samples/tee-sample-04.png",
      images: [{ src: "assets/img/products/samples/tee-sample-04.png", alt: "Чёрная футболка Sample Tee 04, вид спереди и сзади", type: "photo" }], stock: { S: 4, M: 6, L: 6, XL: 4, XXL: 2 }, short: "Демонстрационная модель футболки из новой съёмки.", description: "Демонстрационная карточка для предварительного просмотра новой модели.", composition: "Уточняется", fit: "Oversize", care: "Уточняется", made: "Россия"
    },
    {
      id: "sample-tee-05", name: "Sample Tee 05", color: "Black", category: "Футболки", categorySlug: "tees", collection: "SAMPLE", collectionSlug: "sample", price: 3990, oldPrice: null, badge: "SAMPLE", drawing: "assets/img/products/samples/tee-sample-05.png",
      images: [{ src: "assets/img/products/samples/tee-sample-05.png", alt: "Чёрная футболка Sample Tee 05, вид спереди и сзади", type: "photo" }], stock: { S: 4, M: 6, L: 6, XL: 4, XXL: 2 }, short: "Демонстрационная модель футболки из новой съёмки.", description: "Демонстрационная карточка для предварительного просмотра новой модели.", composition: "Уточняется", fit: "Oversize", care: "Уточняется", made: "Россия"
    }
  ];
  products = products.concat(sampleProducts);

  var categories = [
    { slug: "all", name: "Все" },
    { slug: "tees", name: "Футболки" },
    { slug: "hoodies", name: "Худи" },
    { slug: "longsleeves", name: "Лонгсливы" },
    { slug: "shorts", name: "Шорты" },
    { slug: "pants", name: "Брюки" },
    { slug: "tanks", name: "Майки" }
  ];

  var collections = [
    { slug: "all", name: "Все коллекции" },
    { slug: "drop-01", name: "Drop 01" },
    { slug: "core", name: "Core" },
    { slug: "sample", name: "Sample" }
  ];

  var deliveryMethods = [
    {
      id: "cdek-pickup",
      name: "СДЭК — пункт выдачи",
      desc: "Ближайший ПВЗ, 2–5 дней",
      price: 290,
      eta: "2–5 дней"
    },
    {
      id: "cdek-courier",
      name: "СДЭК — курьер",
      desc: "До двери, 2–4 дня",
      price: 590,
      eta: "2–4 дня"
    },
    {
      id: "post",
      name: "Почта России",
      desc: "Отделение или доставка, 4–8 дней",
      price: 390,
      eta: "4–8 дней"
    },
    {
      id: "yandex",
      name: "Яндекс Доставка",
      desc: "Курьер, 1–2 дня по крупным городам",
      price: 690,
      eta: "1–2 дня"
    }
  ];

  var pickupPoints = [
    "Москва, ул. Тверская, 18 — СДЭК",
    "Москва, Покровка, 27 — СДЭК",
    "Москва, Цветной бульвар, 15 — СДЭК"
  ];

  var paymentMethods = [
    { id: "card", name: "Банковская карта", desc: "МИР, Visa, Mastercard" },
    { id: "sbp", name: "СБП", desc: "Оплата по QR-коду из приложения банка" }
  ];

  var config = {
    freeShippingFrom: 8000,
    maxQtyPerLine: 10,
    telegram: "https://t.me/dokage",
    vk: "https://vk.com/dokage",
    email: "hello@dokage.ru",
    support: "support@dokage.ru",
    phone: "+7 (495) 000-00-00",
    city: "Москва",
    legalName: "ИП [ФИО]",
    inn: "[ИНН]",
    ogrnip: "[ОГРНИП]"
  };

  window.DOKAGE = window.DOKAGE || {};
  var catalogOverride = null;
  try { catalogOverride = JSON.parse(window.localStorage.getItem("dokage.catalog.v1")); } catch (e) { catalogOverride = null; }
  if (catalogOverride && Array.isArray(catalogOverride.products)) {
    var currentSamples = sampleProducts.filter(function (sample) {
      return !catalogOverride.products.some(function (stored) { return stored.id === sample.id; });
    });
    products = catalogOverride.products.concat(currentSamples);
    if (Array.isArray(catalogOverride.categories)) categories = catalogOverride.categories;
    if (Array.isArray(catalogOverride.collections)) collections = catalogOverride.collections;
  }

  window.DOKAGE.data = {
    sizes: sizes,
    products: products,
    categories: categories,
    collections: collections,
    deliveryMethods: deliveryMethods,
    pickupPoints: pickupPoints,
    paymentMethods: paymentMethods,
    config: config
  };
})();
