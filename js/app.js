(function () {
  "use strict";

  const CART_KEY = "hearth_cart";
  const LANG_KEY = "hearth_lang";

  // =========================================================================
  // 1. BILINGUAL DICTIONARY (UZ / EN)
  // =========================================================================
  const I18N = {
    uz: {
      "nav.home": "Bosh sahifa",
      "nav.menu": "Menyu",
      "nav.about": "Biz haqimizda",
      "nav.gallery": "Galereya",
      "nav.booking": "Stol bron qilish",
      "nav.bookCta": "Stol band qilish",
      "nav.cartLabel": "Savat",
      "footer.desc": "Toshkent markazidagi mualliflik qahvaxonasi va hunarmandchilik novvoyxonasi. Tosh pechda pishirilgan yangi nordon non va saralangan qahva donlari.",
      "footer.hoursTitle": "Ish tartibi",
      "footer.everyDay": "Har kuni",
      "footer.breakfast": "All-Day Nonushta: 08:00 — 22:00",
      "footer.roastNote": "Oshxona 22:00 gacha • Qovurilgan don savdosi doimiy ochiq",
      "footer.contactTitle": "Manzil va aloqa",
      "footer.address": "Toshkent shahri, Mirobod tumani, Taras Shevchenko ko‘chasi, 28-uy (Grand Mir mehmonxonasi yaqinida)",
      "footer.newsTitle": "Yangiliklar byulleteni",
      "footer.newsDesc": "Mavsumiy yangi don hosili va yangi pishiriqlar haqida xabardor bo‘ling.",
      "footer.newsPlaceholder": "Elektron pochtangiz...",
      "footer.newsBtn": "Obuna bo‘lish",
      "footer.newsOk": "Rahmat! Yangiliklar byulleteniga muvaffaqiyatli obuna bo‘ldingiz.",
      "footer.newsErr": "Iltimos, to‘g‘ri elektron pochta manzilini kiriting.",
      "footer.copy": "© 2026 Hearth Roast & Cafe. Barcha huquqlar himoyalangan. Toshkent, O‘zbekiston.",
      "footer.privacy": "Maxfiylik siyosati",
      "footer.offer": "Ommaviy oferta",
      "footer.school": "Barista maktabi",
      "cart.title": "Sizning savatingiz",
      "cart.empty": "Savatingiz hozircha bo‘sh.",
      "cart.emptyHint": "Menyudan sevimli qahva, pishiriq yoki donlarni tanlang.",
      "cart.browseMenu": "Menyuni ko‘rish",
      "cart.addonsTitle": "Qahva uchun qo‘shimchalar",
      "cart.modePickup": "Olib ketish (Takeaway)",
      "cart.modeDelivery": "Yetkazib berish",
      "cart.nameLabel": "Ismingiz",
      "cart.phoneLabel": "Telefon raqamingiz",
      "cart.addressLabel": "Yetkazib berish manzili",
      "cart.total": "Jami:",
      "cart.checkout": "Buyurtmani rasmiylashtirish",
      "cart.addedToast": "savatga qo‘shildi",
      "cart.currency": "so‘m",
      // Home hero & sections
      "home.badgeLoc": "Toshkent, Mirobod tumani",
      "home.badgeOpen": "Bugun 08:00 dan ochiqmiz",
      "home.heroTitle1": "Toshkent yuragida",
      "home.heroTitleHighlight": "yangi qovurilgan",
      "home.heroTitle2": "qahva va issiq muhit",
      "home.heroSub": "Efiopiya va Kolumbiyadan keltirilgan yagona kelib chiqishli (single-origin) saralangan qahva donlari, har tong soat 06:00 da tosh pechda pishiriladigan nordon non va ko‘ngilga iliqlik beruvchi mualliflik nonushtalari.",
      "home.ctaMenu": "Menyuni ko‘rish",
      "home.ctaBook": "Stol band qilish",
      "home.specialsTag": "Tavsiya etamiz",
      "home.specialsTitle": "Mashhur takliflar",
      "home.specialsLink": "To‘liq menyuni ochish",
      "home.whyTag": "Bizning falsafamiz",
      "home.whyTitle": "Nega aynan Hearth Roast & Cafe?",
      "home.galleryTag": "Atmosferamiz",
      "home.galleryTitle": "Hearth muhiti va interyeri",
      "home.galleryLink": "Galereyani to‘liq ko‘rish",
      "home.reviewsTag": "Taqrizlar",
      "home.reviewsTitle": "Mehmonlarimiz biz haqimizda",
      "home.visitTag": "Tashrif buyuring",
      "home.visitTitle": "Toshkent markazidagi shinam manzil",
      // Menu page
      "menu.eyebrow": "Toshkent Artizan Qovurishxonasi",
      "menu.season": "Mavsum 2026",
      "menu.title": "Bizning Nafis Menyu",
      "menu.sub": "Har bir qultum va taomda haqiqiy mahorat uyg‘unligi. Tosh pechimizdan chiqqan issiq nonlar, nordon xamirturush va yangi qovurilgan saralangan donlar.",
      "menu.searchPlaceholder": "Menyudan qidirish (masalan: V60, kruassan, shakshuka)...",
      "menu.catAll": "Barchasi",
      "menu.catSpecialty": "Specialty Qahvalar",
      "menu.catDrinks": "Ichimliklar",
      "menu.catBreakfast": "Nonushtalar",
      "menu.catPastry": "Shirinliklar va Pishiriqlar",
      "menu.catTea": "Choy va Limonadlar",
      "menu.catBeans": "Qovurilgan Donlar",
      // About page
      "about.badge": "Hunarmandchilik • 2021-yildan beri",
      "about.title": "Qahva madaniyatini Toshkentda yangi bosqichga olib chiqamiz",
      "about.roasteryTag": "Uskunalar va Texnologiya",
      "about.roasteryTitle": "Hearth Qovurish Laboratoriyasi",
      "about.teamTag": "Hunarmandlar",
      "about.teamTitle": "Pardaning ortidagi qahramonlar",
      // Gallery page
      "gallery.badge": "Foto Galereya • Taras Shevchenko 28",
      "gallery.title": "Hearth muhiti, qahva va tosh pech lahzalari",
      "gallery.sub": "Qovurish seximizdagi issiq jarayonlar, tonggi nonvoyxona va Miroboddagi sokin burchaklarimizdan lavhalar.",
      // Booking page
      "booking.badge": "Hearth Stol Band Qilish",
      "booking.title": "O‘zingiz uchun eng qulay burchakni band qiling",
      "booking.sub": "Do‘stlar bilan iliq suhbat, diqqatni jamlash uchun sokin ish uchrashuvi yoki shinam oqshom qahvasi uchun stolingizni oldindan tayyorlab qo‘yamiz.",
      "booking.submit": "Bronni tasdiqlash",
      "booking.faqTag": "Savol-Javoblar",
      "booking.faqTitle": "Ko‘p so‘raladigan savollar"
    },
    en: {
      "nav.home": "Home",
      "nav.menu": "Menu",
      "nav.about": "About Us",
      "nav.gallery": "Gallery",
      "nav.booking": "Reservations",
      "nav.bookCta": "Book a Table",
      "nav.cartLabel": "Cart",
      "footer.desc": "Specialty coffee roastery and artisan sourdough bakery in the heart of Tashkent. Fresh stone-oven loaves and single-origin beans.",
      "footer.hoursTitle": "Opening Hours",
      "footer.everyDay": "Every day",
      "footer.breakfast": "All-Day Breakfast: 08:00 — 22:00",
      "footer.roastNote": "Kitchen open until 22:00 • Roasted bean shop open daily",
      "footer.contactTitle": "Location & Contact",
      "footer.address": "28 Taras Shevchenko St, Mirabad District, Tashkent (near Grand Mir Hotel)",
      "footer.newsTitle": "Newsletter",
      "footer.newsDesc": "Stay updated on seasonal micro-lot harvests and fresh morning bakes.",
      "footer.newsPlaceholder": "Your email address...",
      "footer.newsBtn": "Subscribe",
      "footer.newsOk": "Thank you! You are now subscribed to our newsletter.",
      "footer.newsErr": "Please enter a valid email address.",
      "footer.copy": "© 2026 Hearth Roast & Cafe. All rights reserved. Tashkent, Uzbekistan.",
      "footer.privacy": "Privacy Policy",
      "footer.offer": "Public Offer",
      "footer.school": "Barista School",
      "cart.title": "Your Order",
      "cart.empty": "Your cart is currently empty.",
      "cart.emptyHint": "Add specialty coffees, pastries, or roasted beans from the menu.",
      "cart.browseMenu": "Browse Menu",
      "cart.addonsTitle": "Coffee Customizations",
      "cart.modePickup": "Pickup (Takeaway)",
      "cart.modeDelivery": "Delivery",
      "cart.nameLabel": "Your Name",
      "cart.phoneLabel": "Phone Number",
      "cart.addressLabel": "Delivery Address",
      "cart.total": "Total:",
      "cart.checkout": "Place Order",
      "cart.addedToast": "added to cart",
      "cart.currency": "UZS",
      "home.badgeLoc": "Tashkent, Mirabad District",
      "home.badgeOpen": "Open today from 08:00",
      "home.heroTitle1": "In the heart of Tashkent:",
      "home.heroTitleHighlight": "freshly roasted",
      "home.heroTitle2": "coffee & warm hospitality",
      "home.heroSub": "Single-origin specialty beans from Ethiopia and Colombia, natural sourdough baked at 06:00 AM in our stone oven, and comforting all-day breakfasts.",
      "home.ctaMenu": "Explore Menu",
      "home.ctaBook": "Book a Table",
      "home.specialsTag": "Chef's Picks",
      "home.specialsTitle": "Signature Favorites",
      "home.specialsLink": "View Full Menu",
      "home.whyTag": "Our Philosophy",
      "home.whyTitle": "Why Hearth Roast & Cafe?",
      "home.galleryTag": "Atmosphere",
      "home.galleryTitle": "Hearth Space & Interior",
      "home.galleryLink": "Open Full Gallery",
      "home.reviewsTag": "Reviews",
      "home.reviewsTitle": "What Our Guests Say",
      "home.visitTag": "Visit Us",
      "home.visitTitle": "A Warm Refuge in Central Tashkent",
      "menu.eyebrow": "Tashkent Artisan Roastery",
      "menu.season": "Season 2026",
      "menu.title": "Our Curated Menu",
      "menu.sub": "Craftsmanship in every sip and bite. Stone-oven sourdough breads, French butter pastries, and freshly roasted single-origin coffees.",
      "menu.searchPlaceholder": "Search menu (e.g. V60, croissant, shakshuka)...",
      "menu.catAll": "All",
      "menu.catSpecialty": "Specialty Coffee",
      "menu.catDrinks": "All Drinks",
      "menu.catBreakfast": "Breakfast",
      "menu.catPastry": "Bakery & Pastry",
      "menu.catTea": "Tea & Lemonades",
      "menu.catBeans": "Roasted Beans",
      "about.badge": "Craftsmanship • Since 2021",
      "about.title": "Elevating Specialty Coffee Culture in Tashkent",
      "about.roasteryTag": "Equipment & Precision",
      "about.roasteryTitle": "Hearth Roasting Laboratory",
      "about.teamTag": "Artisans",
      "about.teamTitle": "The Makers Behind the Bar",
      "gallery.badge": "Photo Gallery • 28 Taras Shevchenko",
      "gallery.title": "Atmosphere, Coffee & Stone-Oven Moments",
      "gallery.sub": "Scenes from our Giesen roastery, early morning bakery, and sunlit Mirabad corners.",
      "booking.badge": "Hearth Table Reservation",
      "booking.title": "Reserve Your Favorite Corner",
      "booking.sub": "Whether for a quiet coworking morning, warm conversation with friends, or an evening espresso, your table will be ready.",
      "booking.submit": "Confirm Reservation",
      "booking.faqTag": "FAQ",
      "booking.faqTitle": "Frequently Asked Questions"
    }
  };

  function getLang() {
    return localStorage.getItem(LANG_KEY) === "en" ? "en" : "uz";
  }

  function t(key) {
    const lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || (I18N.uz && I18N.uz[key]) || key;
  }

  function formatPrice(amount) {
    return Number(amount).toLocaleString("en-US") + " " + t("cart.currency");
  }

  function isValidUzPhone(raw) {
    const digits = String(raw || "").replace(/\D/g, "");
    if (digits.startsWith("998")) return digits.length === 12;
    return digits.length === 9;
  }

  // =========================================================================
  // 2. TOAST NOTIFICATION
  // =========================================================================
  function showToast(message, type = "info") {
    let container = document.getElementById("hearth-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "hearth-toast-container";
      container.className = "fixed bottom-20 md:bottom-6 right-4 md:right-6 z-[80] flex flex-col gap-2 max-w-sm pointer-events-none";
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    const isError = type === "error";
    toast.className = `toast-enter pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg text-body-sm font-label-md ${
      isError
        ? "bg-error text-on-error"
        : "bg-inverse-surface text-inverse-on-surface"
    }`;
    toast.innerHTML = `<span class="material-symbols-outlined text-[18px] ${
      isError ? "text-on-error" : "text-tertiary-fixed"
    }">${isError ? "error" : "check_circle"}</span><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // =========================================================================
  // 3. LANGUAGE SWITCHER
  // =========================================================================
  function applyLanguage(lang) {
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-btn") === lang;
      btn.setAttribute("aria-pressed", String(active));
      if (active) {
        btn.classList.add("bg-surface", "text-on-surface", "shadow-[0_1px_4px_rgba(28,25,23,0.06)]");
        btn.classList.remove("text-on-surface-variant");
      } else {
        btn.classList.remove("bg-surface", "text-on-surface", "shadow-[0_1px_4px_rgba(28,25,23,0.06)]");
        btn.classList.add("text-on-surface-variant");
      }
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = (I18N[lang] && I18N[lang][key]) || "";
      if (val) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = (I18N[lang] && I18N[lang][key]) || "";
      if (val) el.setAttribute("placeholder", val);
    });

    renderCartDrawer();
    if (typeof window.__hearthUpdateDates === "function") {
      window.__hearthUpdateDates();
    }
  }

  function initLanguageSwitcher() {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang-btn"));
      });
    });
    applyLanguage(getLang());
  }

  // =========================================================================
  // 4. MOBILE NAVIGATION DRAWER
  // =========================================================================
  function initMobileDrawer() {
    const openBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    const closeBtn = document.getElementById("mobile-drawer-close");
    const backdrop = document.getElementById("mobile-drawer-backdrop");
    if (!openBtn || !drawer) return;

    function openDrawer() {
      drawer.classList.remove("hidden");
      requestAnimationFrame(() => {
        const panel = drawer.querySelector("[data-drawer-panel]");
        if (panel) panel.classList.remove("translate-x-full");
      });
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }

    function closeDrawer() {
      const panel = drawer.querySelector("[data-drawer-panel]");
      if (panel) panel.classList.add("translate-x-full");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      setTimeout(() => drawer.classList.add("hidden"), 250);
    }

    openBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.classList.contains("hidden")) closeDrawer();
    });
  }

  // =========================================================================
  // 5. PERSISTENT CART & CHECKOUT DRAWER
  // =========================================================================
  const ADDONS = [
    { id: "addon-oat", nameUz: "O‘simlik suti (Oat/Almond)", nameEn: "Plant Milk (Oat/Almond)", price: 10000 },
    { id: "addon-decaf", nameUz: "Dekof (0% Kofein)", nameEn: "Decaf (Swiss Water)", price: 6000 },
    { id: "addon-syrup", nameUz: "Mualliflik siropi", nameEn: "House Botanical Syrup", price: 8000 }
  ];

  function loadCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    updateCartBadges(items);
  }

  function updateCartBadges(items = loadCart()) {
    const count = items.reduce((sum, item) => sum + (item.qty || 1), 0);
    document.querySelectorAll("[data-cart-badge]").forEach((badge) => {
      badge.textContent = String(count);
      if (count > 0) {
        badge.classList.remove("hidden");
      } else {
        badge.classList.add("hidden");
      }
    });
  }

  function addToCart(item) {
    const cart = loadCart();
    const existing = cart.find((c) => c.id === item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...item, qty: 1 });
    }
    saveCart(cart);
    renderCartDrawer();
    showToast(`${item.name} — ${t("cart.addedToast")}`);
  }

  function ensureCartDrawerDOM() {
    if (document.getElementById("hearth-cart-drawer")) return;
    const wrapper = document.createElement("div");
    wrapper.id = "hearth-cart-drawer";
    wrapper.className = "fixed inset-0 z-[70] hidden";
    wrapper.setAttribute("role", "dialog");
    wrapper.setAttribute("aria-modal", "true");
    wrapper.setAttribute("aria-labelledby", "cart-drawer-title");
    wrapper.innerHTML = `
      <div id="cart-backdrop" class="fixed inset-0 bg-on-background/45 backdrop-blur-xs"></div>
      <aside data-cart-panel class="drawer-panel translate-x-full fixed right-0 top-0 bottom-0 w-full max-w-md bg-surface shadow-2xl flex flex-col z-10">
        <div class="px-6 py-5 bg-surface-container-low flex items-center justify-between border-b border-outline-variant/40">
          <div class="flex items-center gap-2.5">
            <span class="material-symbols-outlined text-primary">shopping_bag</span>
            <h2 id="cart-drawer-title" class="font-headline-sm text-headline-sm text-on-surface">${t("cart.title")}</h2>
          </div>
          <button id="cart-close-btn" type="button" aria-label="Close" class="w-9 h-9 rounded-full bg-surface-container-high hover:bg-surface-variant flex items-center justify-center text-on-surface transition-colors">
            <span class="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        <div id="cart-drawer-body" class="flex-1 overflow-y-auto p-6 space-y-5"></div>
        <div id="cart-drawer-footer" class="p-6 bg-surface-container-low border-t border-outline-variant/40 space-y-4"></div>
      </aside>
    `;
    document.body.appendChild(wrapper);

    document.getElementById("cart-backdrop").addEventListener("click", closeCartDrawer);
    document.getElementById("cart-close-btn").addEventListener("click", closeCartDrawer);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !wrapper.classList.contains("hidden")) closeCartDrawer();
    });
  }

  function openCartDrawer() {
    ensureCartDrawerDOM();
    renderCartDrawer();
    const drawer = document.getElementById("hearth-cart-drawer");
    drawer.classList.remove("hidden");
    requestAnimationFrame(() => {
      const panel = drawer.querySelector("[data-cart-panel]");
      if (panel) panel.classList.remove("translate-x-full");
    });
    document.body.style.overflow = "hidden";
  }

  function closeCartDrawer() {
    const drawer = document.getElementById("hearth-cart-drawer");
    if (!drawer) return;
    const panel = drawer.querySelector("[data-cart-panel]");
    if (panel) panel.classList.add("translate-x-full");
    document.body.style.overflow = "";
    setTimeout(() => drawer.classList.add("hidden"), 250);
  }

  async function sendToTelegram(type, data) {
    const res = await fetch("/api/telegram-send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, data })
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) {
      throw new Error(json.error || "TELEGRAM_ERROR");
    }
    return json;
  }

  function renderCartDrawer() {
    const drawer = document.getElementById("hearth-cart-drawer");
    if (!drawer) return;
    const titleEl = document.getElementById("cart-drawer-title");
    if (titleEl) titleEl.textContent = t("cart.title");

    const body = document.getElementById("cart-drawer-body");
    const footer = document.getElementById("cart-drawer-footer");
    const cart = loadCart();
    const lang = getLang();

    if (cart.length === 0) {
      body.innerHTML = `
        <div class="py-12 text-center space-y-3">
          <div class="w-16 h-16 mx-auto rounded-full bg-surface-container-high flex items-center justify-center text-secondary">
            <span class="material-symbols-outlined text-[32px]">local_cafe</span>
          </div>
          <p class="font-title-lg text-title-lg text-on-surface">${t("cart.empty")}</p>
          <p class="font-body-sm text-body-sm text-on-surface-variant max-w-xs mx-auto">${t("cart.emptyHint")}</p>
          <a href="menyu.html" class="inline-flex items-center gap-1.5 mt-2 px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors">
            <span>${t("cart.browseMenu")}</span>
            <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
          </a>
        </div>
      `;
      footer.innerHTML = "";
      return;
    }

    const itemsHtml = cart
      .map(
        (item) => `
      <div class="flex items-center gap-3 p-3 rounded-xl bg-surface-container-lowest shadow-warm-rest">
        ${
          item.image
            ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" class="w-16 h-16 rounded-lg object-cover shrink-0"/>`
            : `<div class="w-16 h-16 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0"><span class="material-symbols-outlined">coffee</span></div>`
        }
        <div class="flex-1 min-w-0">
          <h4 class="font-title-md text-title-md text-on-surface truncate">${escapeHtml(item.name)}</h4>
          <p class="font-body-sm text-body-sm text-primary font-semibold">${formatPrice(item.price)}</p>
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" data-cart-dec="${escapeHtml(item.id)}" aria-label="Decrease" class="w-7 h-7 rounded-lg bg-surface-container-high hover:bg-surface-variant flex items-center justify-center text-on-surface">-</button>
          <span class="w-6 text-center font-label-md text-label-md">${item.qty}</span>
          <button type="button" data-cart-inc="${escapeHtml(item.id)}" aria-label="Increase" class="w-7 h-7 rounded-lg bg-surface-container-high hover:bg-surface-variant flex items-center justify-center text-on-surface">+</button>
          <button type="button" data-cart-del="${escapeHtml(item.id)}" aria-label="Remove" class="w-7 h-7 rounded-lg text-on-surface-variant hover:text-error flex items-center justify-center ml-1">
            <span class="material-symbols-outlined text-[18px]">delete</span>
          </button>
        </div>
      </div>
    `
      )
      .join("");

    const addonsHtml = ADDONS.map((addon) => {
      const inCart = cart.some((c) => c.id === addon.id);
      const label = lang === "en" ? addon.nameEn : addon.nameUz;
      return `
        <button type="button" data-addon-id="${addon.id}" class="flex items-center justify-between w-full px-3 py-2 rounded-lg text-left text-body-sm transition-colors ${
          inCart
            ? "bg-secondary-container text-on-secondary-container font-semibold"
            : "bg-surface-container text-on-surface hover:bg-surface-container-high"
        }">
          <span>${escapeHtml(label)}</span>
          <span class="text-primary font-label-sm">+${formatPrice(addon.price)}</span>
        </button>
      `;
    }).join("");

    body.innerHTML = `
      <div class="space-y-3">${itemsHtml}</div>
      <div class="pt-3 border-t border-outline-variant/40 space-y-2">
        <p class="font-label-md text-label-md uppercase tracking-wider text-secondary">${t("cart.addonsTitle")}</p>
        <div class="space-y-1.5">${addonsHtml}</div>
      </div>
      <form id="cart-checkout-form" class="pt-3 border-t border-outline-variant/40 space-y-3" novalidate>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" data-order-mode="pickup" class="order-mode-btn py-2 px-3 rounded-lg bg-primary text-on-primary font-label-md text-label-md text-center transition-colors">${t("cart.modePickup")}</button>
          <button type="button" data-order-mode="delivery" class="order-mode-btn py-2 px-3 rounded-lg bg-surface-container text-on-surface font-label-md text-label-md text-center transition-colors">${t("cart.modeDelivery")}</button>
        </div>
        <div>
          <label class="block font-label-sm text-label-sm text-secondary uppercase mb-1">${t("cart.nameLabel")}</label>
          <input id="cart-name" type="text" required placeholder="Aziz Rahimov" class="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/60 text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"/>
        </div>
        <div>
          <label class="block font-label-sm text-label-sm text-secondary uppercase mb-1">${t("cart.phoneLabel")}</label>
          <input id="cart-phone" type="tel" required value="+998 " placeholder="+998 90 123-45-67" class="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/60 text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"/>
        </div>
        <div id="cart-address-wrap" class="hidden">
          <label class="block font-label-sm text-label-sm text-secondary uppercase mb-1">${t("cart.addressLabel")}</label>
          <input id="cart-address" type="text" placeholder="Toshkent sh., ..." class="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/60 text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"/>
        </div>
        <p id="cart-form-error" class="hidden text-body-sm text-error font-medium"></p>
      </form>
    `;

    const total = cart.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
    footer.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="font-title-md text-title-md text-on-surface-variant">${t("cart.total")}</span>
        <span class="font-headline-sm text-headline-sm text-primary">${formatPrice(total)}</span>
      </div>
      <button id="cart-submit-btn" type="button" class="w-full py-3 px-4 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors shadow-md flex items-center justify-center gap-2">
        <span class="material-symbols-outlined text-[20px]">check_circle</span>
        <span>${t("cart.checkout")}</span>
      </button>
    `;

    // Wire item qty buttons
    body.querySelectorAll("[data-cart-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-cart-inc");
        const c = loadCart();
        const it = c.find((x) => x.id === id);
        if (it) it.qty += 1;
        saveCart(c);
        renderCartDrawer();
      });
    });

    body.querySelectorAll("[data-cart-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-cart-dec");
        let c = loadCart();
        const it = c.find((x) => x.id === id);
        if (it) {
          it.qty -= 1;
          if (it.qty <= 0) c = c.filter((x) => x.id !== id);
        }
        saveCart(c);
        renderCartDrawer();
      });
    });

    body.querySelectorAll("[data-cart-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-cart-del");
        const c = loadCart().filter((x) => x.id !== id);
        saveCart(c);
        renderCartDrawer();
      });
    });

    body.querySelectorAll("[data-addon-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const addon = ADDONS.find((a) => a.id === btn.getAttribute("data-addon-id"));
        if (!addon) return;
        addToCart({
          id: addon.id,
          name: getLang() === "en" ? addon.nameEn : addon.nameUz,
          price: addon.price,
          image: ""
        });
      });
    });

    let selectedMode = "pickup";
    body.querySelectorAll(".order-mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedMode = btn.getAttribute("data-order-mode");
        body.querySelectorAll(".order-mode-btn").forEach((b) => {
          b.classList.remove("bg-primary", "text-on-primary");
          b.classList.add("bg-surface-container", "text-on-surface");
        });
        btn.classList.remove("bg-surface-container", "text-on-surface");
        btn.classList.add("bg-primary", "text-on-primary");
        const addrWrap = document.getElementById("cart-address-wrap");
        if (addrWrap) {
          addrWrap.classList.toggle("hidden", selectedMode !== "delivery");
        }
      });
    });

    const submitBtn = document.getElementById("cart-submit-btn");
    submitBtn.addEventListener("click", async () => {
      const nameInput = document.getElementById("cart-name");
      const phoneInput = document.getElementById("cart-phone");
      const addrInput = document.getElementById("cart-address");
      const errEl = document.getElementById("cart-form-error");

      const name = (nameInput.value || "").trim();
      const phone = (phoneInput.value || "").trim();
      const addr = (addrInput.value || "").trim();

      if (name.length < 2) {
        errEl.textContent = getLang() === "en" ? "Please enter your name." : "Iltimos, ismingizni kiriting.";
        errEl.classList.remove("hidden");
        nameInput.focus();
        return;
      }
      if (!isValidUzPhone(phone)) {
        errEl.textContent = getLang() === "en" ? "Enter a valid Uzbekistan phone number (+998 XX XXX-XX-XX)." : "Iltimos, to‘g‘ri telefon raqamini kiriting (+998 XX XXX-XX-XX).";
        errEl.classList.remove("hidden");
        phoneInput.focus();
        return;
      }
      if (selectedMode === "delivery" && addr.length < 5) {
        errEl.textContent = getLang() === "en" ? "Please enter your delivery address." : "Iltimos, yetkazib berish manzilini kiriting.";
        errEl.classList.remove("hidden");
        addrInput.focus();
        return;
      }

      errEl.classList.add("hidden");
      const orderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
      const originalHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="material-symbols-outlined animate-spin text-[20px]">progress_activity</span><span>${
        getLang() === "en" ? "Sending..." : "Yuborilmoqda..."
      }</span>`;

      try {
        await sendToTelegram("order", {
          orderId,
          items: cart.map((i) => ({ name: i.name, qty: i.qty || 1, price: i.price })),
          total,
          mode: selectedMode,
          address: selectedMode === "delivery" ? addr : "",
          name,
          phone
        });
      } catch {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
        errEl.textContent =
          getLang() === "en"
            ? "Could not send order right now. Please call +998 71 200-88-99."
            : "Buyurtmani yuborishda xatolik yuz berdi. Iltimos, +998 71 200-88-99 raqamiga qo‘ng‘iroq qiling.";
        errEl.classList.remove("hidden");
        return;
      }

      saveCart([]);
      body.innerHTML = `
        <div class="p-6 rounded-2xl bg-secondary-container text-on-secondary-container text-center space-y-3 my-6">
          <span class="material-symbols-outlined text-[42px] text-primary">verified</span>
          <h3 class="font-headline-sm text-headline-sm text-on-surface">${
            getLang() === "en" ? "Order Received!" : "Buyurtmangiz qabul qilindi!"
          }</h3>
          <p class="font-label-md text-label-md text-primary">${orderId}</p>
          <p class="font-body-sm text-body-sm text-on-surface-variant">${
            getLang() === "en"
              ? `Thank you, ${escapeHtml(name)}! Our barista will contact you shortly at ${escapeHtml(phone)}.`
              : `Rahmat, ${escapeHtml(name)}! Baristamiz tez orada ${escapeHtml(phone)} raqami orqali bog‘lanib, buyurtmangizni tasdiqlaydi.`
          }</p>
        </div>
      `;
      footer.innerHTML = `
        <button type="button" id="cart-done-close" class="w-full py-3 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg">${
          getLang() === "en" ? "Continue Browsing" : "Sahifaga qaytish"
        }</button>
      `;
      document.getElementById("cart-done-close").addEventListener("click", closeCartDrawer);
    });
  }

  function initCart() {
    updateCartBadges();
    document.querySelectorAll("[data-cart-open]").forEach((btn) => {
      btn.addEventListener("click", openCartDrawer);
    });
    document.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-item-id") || btn.getAttribute("data-item-name");
        const name = btn.getAttribute("data-item-name") || "Hearth Item";
        const price = Number(btn.getAttribute("data-item-price") || 0);
        const image = btn.getAttribute("data-item-image") || "";
        addToCart({ id, name, price, image });
      });
    });
  }

  // =========================================================================
  // 6. FOOTER NEWSLETTER & LEGAL MODALS
  // =========================================================================
  function initFooter() {
    document.querySelectorAll("[data-newsletter-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = form.querySelector("input[type='email']");
        const msg = form.querySelector("[data-newsletter-msg]");
        const email = (input && input.value || "").trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (!msg) return;
        msg.classList.remove("hidden", "text-error", "text-primary");
        if (!valid) {
          msg.textContent = t("footer.newsErr");
          msg.classList.add("text-error");
          return;
        }
        msg.textContent = t("footer.newsOk");
        msg.classList.add("text-primary");
        input.value = "";
      });
    });

    const LEGAL_CONTENT = {
      privacy: {
        titleUz: "Maxfiylik siyosati",
        titleEn: "Privacy Policy",
        bodyUz: "Hearth Roast & Cafe mijozlarining shaxsiy ma’lumotlarini (ism, telefon raqami va elektron pochta) faqat stol band qilish, buyurtmalarni yetkazib berish va xabarnomalar yuborish maqsadida qayta ishlaydi. Ma’lumotlar uchinchi shaxslarga berilmaydi.",
        bodyEn: "Hearth Roast & Cafe processes guest contact information (name, phone number, email) strictly for table reservations, order fulfillment, and requested updates. We never sell or share personal data with third parties."
      },
      offer: {
        titleUz: "Ommaviy oferta",
        titleEn: "Public Offer",
        bodyUz: "Barcha taomlar va ichimliklar narxlari O‘zbekiston so‘mida (UZS) ko‘rsatilgan. Stol band qilish bepul bo‘lib, band qilingan vaqtdan 20 daqiqa kechikilganda zal ma’muriyati stolni bo‘shatish huquqiga ega.",
        bodyEn: "All menu prices are listed in Uzbekistani Som (UZS). Table reservations are complimentary and held for 20 minutes past the booked arrival time."
      }
    };

    document.querySelectorAll("[data-legal-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-legal-modal");
        const doc = LEGAL_CONTENT[key];
        if (!doc) return;
        const lang = getLang();
        let modal = document.getElementById("hearth-legal-modal");
        if (!modal) {
          modal = document.createElement("div");
          modal.id = "hearth-legal-modal";
          modal.className = "fixed inset-0 z-[75] flex items-center justify-center p-4 bg-on-background/50 backdrop-blur-xs";
          modal.setAttribute("role", "dialog");
          modal.setAttribute("aria-modal", "true");
          document.body.appendChild(modal);
        }
        modal.classList.remove("hidden");
        modal.innerHTML = `
          <div class="bg-surface rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 relative">
            <div class="flex items-center justify-between">
              <h3 class="font-headline-sm text-headline-sm text-on-surface">${lang === "en" ? doc.titleEn : doc.titleUz}</h3>
              <button type="button" id="legal-modal-close" class="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface">
                <span class="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">${lang === "en" ? doc.bodyEn : doc.bodyUz}</p>
            <p class="font-body-sm text-body-sm text-secondary">Hearth Roast & Cafe • Taras Shevchenko 28, Toshkent • salom@hearth.uz</p>
          </div>
        `;
        const close = () => modal.classList.add("hidden");
        document.getElementById("legal-modal-close").addEventListener("click", close);
        modal.addEventListener("click", (ev) => {
          if (ev.target === modal) close();
        });
      });
    });
  }

  // =========================================================================
  // 7. MENU PAGE (menyu.html): FILTER + SEARCH + HASH NAVIGATION
  // =========================================================================
  function initMenuPage() {
    const filterBar = document.getElementById("categoryFilterBar");
    if (!filterBar) return;

    const searchInput = document.getElementById("menu-search-input");
    const emptyState = document.getElementById("menu-empty-state");
    let activeCategory = "all";

    function applyMenuFilter() {
      const query = (searchInput && searchInput.value || "").trim().toLowerCase();
      const sections = document.querySelectorAll(".menu-section");
      let totalVisibleItems = 0;

      sections.forEach((sec) => {
        const secCats = (sec.getAttribute("data-section") || "").split(/\s+/);
        const catMatch = activeCategory === "all" || secCats.includes(activeCategory);

        if (!catMatch) {
          sec.style.display = "none";
          return;
        }

        const cards = sec.querySelectorAll(".menu-item-card");
        let sectionVisible = 0;
        cards.forEach((card) => {
          const text = card.textContent.toLowerCase();
          const match = !query || text.includes(query);
          card.style.display = match ? "" : "none";
          if (match) sectionVisible++;
        });

        sec.style.display = sectionVisible > 0 ? "block" : "none";
        totalVisibleItems += sectionVisible;
      });

      if (emptyState) {
        emptyState.classList.toggle("hidden", totalVisibleItems > 0);
      }
    }

    function setActiveCategory(cat, clickedBtn) {
      activeCategory = cat;
      filterBar.querySelectorAll(".category-pill").forEach((btn) => {
        btn.classList.remove("bg-primary", "text-on-primary", "shadow-[0_4px_12px_rgba(245,190,0,0.3)]");
        btn.classList.add("bg-surface-container-high", "text-on-surface-variant");
      });
      if (clickedBtn) {
        clickedBtn.classList.remove("bg-surface-container-high", "text-on-surface-variant");
        clickedBtn.classList.add("bg-primary", "text-on-primary", "shadow-[0_4px_12px_rgba(245,190,0,0.3)]");
      }
      applyMenuFilter();
    }

    filterBar.querySelectorAll(".category-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        setActiveCategory(btn.getAttribute("data-cat") || "all", btn);
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyMenuFilter);
    }

    // Handle hash jump like menyu.html#beans
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const targetPill = filterBar.querySelector(`.category-pill[data-cat="${hash}"]`);
      if (targetPill) {
        setActiveCategory(hash, targetPill);
      }
      const targetEl = document.getElementById(hash);
      if (targetEl) {
        setTimeout(() => targetEl.scrollIntoView({ behavior: "smooth" }), 120);
      }
    }
  }

  // =========================================================================
  // 8. BOOKING PAGE (stol-bron-qilish.html)
  // =========================================================================
  function initBookingPage() {
    const bookingForm = document.getElementById("booking-form");
    if (!bookingForm) return;

    const UZ_MONTHS = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"];
    const EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    const today = new Date();
    const tomorrow = new Date(today.getTime() + 86400000);
    const toIso = (d) => d.toISOString().split("T")[0];

    const todayBtn = document.getElementById("date-btn-today");
    const tomorrowBtn = document.getElementById("date-btn-tomorrow");
    const customBtn = document.getElementById("date-btn-custom");
    const customWrap = document.getElementById("custom-date-wrap");
    const customInput = document.getElementById("custom-date-input");
    const dateBadge = document.getElementById("selected-date-label");

    let selectedDateText = "";
    let selectedTime = "11:30";
    let selectedGuests = "2 kishi";

    function formatHumanDate(d) {
      const months = getLang() === "en" ? EN_MONTHS : UZ_MONTHS;
      return `${d.getDate()} ${months[d.getMonth()]}`;
    }

    window.__hearthUpdateDates = function () {
      const months = getLang() === "en" ? EN_MONTHS : UZ_MONTHS;
      if (todayBtn) {
        todayBtn.querySelector("[data-day]").textContent = String(today.getDate());
        todayBtn.querySelector("[data-month]").textContent = months[today.getMonth()];
        todayBtn.setAttribute("data-date", `${getLang() === "en" ? "Today" : "Bugun"}, ${formatHumanDate(today)}`);
      }
      if (tomorrowBtn) {
        tomorrowBtn.querySelector("[data-day]").textContent = String(tomorrow.getDate());
        tomorrowBtn.querySelector("[data-month]").textContent = months[tomorrow.getMonth()];
        tomorrowBtn.setAttribute("data-date", `${getLang() === "en" ? "Tomorrow" : "Ertaga"}, ${formatHumanDate(tomorrow)}`);
      }
      if (!selectedDateText && todayBtn) {
        selectedDateText = todayBtn.getAttribute("data-date");
      }
      if (dateBadge && selectedDateText) {
        dateBadge.textContent = (getLang() === "en" ? "Selected: " : "Tanlangan: ") + selectedDateText;
      }
    };

    if (customInput) {
      customInput.min = toIso(today);
      customInput.value = toIso(tomorrow);
    }

    window.__hearthUpdateDates();

    const dateBtns = document.querySelectorAll(".date-btn");
    dateBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        dateBtns.forEach((b) => {
          b.classList.remove("bg-primary", "text-on-primary", "shadow-sm");
          b.classList.add("bg-surface-container", "text-on-surface");
          const topText = b.querySelector("[data-date-title]");
          if (topText) {
            topText.classList.add("text-secondary");
          }
          const subText = b.querySelector("[data-date-sub]");
          if (subText) {
            subText.classList.add("text-on-surface-variant");
            subText.classList.remove("opacity-90");
          }
        });
        btn.classList.remove("bg-surface-container", "text-on-surface");
        btn.classList.add("bg-primary", "text-on-primary", "shadow-sm");
        const activeTop = btn.querySelector("[data-date-title]");
        if (activeTop) activeTop.classList.remove("text-secondary");
        const activeSub = btn.querySelector("[data-date-sub]");
        if (activeSub) {
          activeSub.classList.remove("text-on-surface-variant");
          activeSub.classList.add("opacity-90");
        }

        if (btn === customBtn && customWrap && customInput) {
          customWrap.classList.remove("hidden");
          const picked = customInput.value ? new Date(customInput.value + "T00:00:00") : tomorrow;
          selectedDateText = formatHumanDate(picked);
        } else {
          if (customWrap) customWrap.classList.add("hidden");
          selectedDateText = btn.getAttribute("data-date") || formatHumanDate(today);
        }
        if (dateBadge) {
          dateBadge.textContent = (getLang() === "en" ? "Selected: " : "Tanlangan: ") + selectedDateText;
        }
      });
    });

    if (customInput) {
      customInput.addEventListener("change", () => {
        if (!customInput.value) return;
        const picked = new Date(customInput.value + "T00:00:00");
        selectedDateText = formatHumanDate(picked);
        if (dateBadge) {
          dateBadge.textContent = (getLang() === "en" ? "Selected: " : "Tanlangan: ") + selectedDateText;
        }
      });
    }

    const timeBtns = document.querySelectorAll(".time-btn");
    timeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        timeBtns.forEach((b) => {
          b.classList.remove("bg-primary", "text-on-primary", "shadow-sm");
          b.classList.add("bg-surface-container", "text-on-surface");
        });
        btn.classList.remove("bg-surface-container", "text-on-surface");
        btn.classList.add("bg-primary", "text-on-primary", "shadow-sm");
        selectedTime = btn.textContent.trim();
      });
    });

    const guestBtns = document.querySelectorAll(".guest-btn");
    guestBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        guestBtns.forEach((b) => {
          b.classList.remove("bg-primary", "text-on-primary", "shadow-sm");
          b.classList.add("bg-surface-container", "text-on-surface");
        });
        btn.classList.remove("bg-surface-container", "text-on-surface");
        btn.classList.add("bg-primary", "text-on-primary", "shadow-sm");
        selectedGuests = btn.getAttribute("data-guests") || btn.textContent.trim();
      });
    });

    const zoneCards = document.querySelectorAll(".zone-card");
    zoneCards.forEach((card) => {
      card.addEventListener("click", () => {
        zoneCards.forEach((c) => {
          c.classList.remove("bg-surface-container", "shadow-sm", "ring-2", "ring-primary/40");
          c.classList.add("bg-surface-container-low");
        });
        card.classList.remove("bg-surface-container-low");
        card.classList.add("bg-surface-container", "shadow-sm", "ring-2", "ring-primary/40");
      });
    });

    // Submit with real validation
    const errorBox = document.getElementById("booking-error-message");
    const successBox = document.getElementById("booking-success-message");
    const formFieldsWrap = document.getElementById("booking-form-fields");

    bookingForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameEl = document.getElementById("booking-name");
      const phoneEl = document.getElementById("booking-phone");
      const notesEl = document.getElementById("booking-notes");
      const zoneInput = bookingForm.querySelector('input[name="seating_zone"]:checked');
      const submitBtn = document.getElementById("confirm-booking-btn");

      const guestName = (nameEl && nameEl.value || "").trim();
      const guestPhone = (phoneEl && phoneEl.value || "").trim();
      const notes = (notesEl && notesEl.value || "").trim();
      const zoneLabel = zoneInput ? zoneInput.closest(".zone-card").querySelector("[data-zone-name]").textContent.trim() : "Deraza yonidagi stol";

      if (guestName.length < 2) {
        errorBox.textContent = getLang() === "en" ? "Please enter your full name." : "Iltimos, ism va familiyangizni kiriting.";
        errorBox.classList.remove("hidden");
        nameEl.focus();
        return;
      }
      if (!isValidUzPhone(guestPhone)) {
        errorBox.textContent = getLang() === "en" ? "Please enter a valid Uzbekistan phone number (+998 XX XXX-XX-XX)." : "Iltimos, to‘g‘ri O‘zbekiston telefon raqamini kiriting (+998 XX XXX-XX-XX).";
        errorBox.classList.remove("hidden");
        phoneEl.focus();
        return;
      }

      errorBox.classList.add("hidden");
      const code = "HRC-" + Math.floor(1000 + Math.random() * 9000);
      const originalHtml = submitBtn ? submitBtn.innerHTML : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="material-symbols-outlined animate-spin text-[22px]">progress_activity</span><span>${
          getLang() === "en" ? "Sending..." : "Yuborilmoqda..."
        }</span>`;
      }

      try {
        await sendToTelegram("booking", {
          code,
          date: selectedDateText,
          time: selectedTime,
          guests: selectedGuests,
          zone: zoneLabel,
          name: guestName,
          phone: guestPhone,
          notes
        });
      } catch {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHtml;
        }
        errorBox.textContent =
          getLang() === "en"
            ? "Could not send reservation right now. Please call +998 71 200-88-99."
            : "Bronni yuborishda xatolik yuz berdi. Iltimos, +998 71 200-88-99 raqamiga qo‘ng‘iroq qiling.";
        errorBox.classList.remove("hidden");
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
      }
      if (formFieldsWrap) formFieldsWrap.classList.add("hidden");
      successBox.classList.remove("hidden");
      successBox.innerHTML = `
        <div class="space-y-3">
          <div class="flex items-center justify-center gap-2 text-primary">
            <span class="material-symbols-outlined text-[28px]">check_circle</span>
            <h3 class="font-headline-sm text-headline-sm text-on-surface">${
              getLang() === "en" ? "Reservation Confirmed!" : "Rahmat! Stolingiz muvaffaqiyatli band qilindi."
            }</h3>
          </div>
          <p class="font-label-md text-label-md text-primary">${getLang() === "en" ? "Booking Code:" : "Bron kodi:"} ${code}</p>
          <div class="grid grid-cols-2 gap-2 text-left bg-surface rounded-xl p-4 text-body-sm">
            <div><span class="text-secondary">${getLang() === "en" ? "Guest:" : "Mehmon:"}</span> <strong class="text-on-surface">${escapeHtml(guestName)}</strong></div>
            <div><span class="text-secondary">${getLang() === "en" ? "Phone:" : "Telefon:"}</span> <strong class="text-on-surface">${escapeHtml(guestPhone)}</strong></div>
            <div><span class="text-secondary">${getLang() === "en" ? "Date:" : "Sana:"}</span> <strong class="text-on-surface">${escapeHtml(selectedDateText)}</strong></div>
            <div><span class="text-secondary">${getLang() === "en" ? "Time:" : "Vaqt:"}</span> <strong class="text-on-surface">${escapeHtml(selectedTime)}</strong></div>
            <div><span class="text-secondary">${getLang() === "en" ? "Guests:" : "Soni:"}</span> <strong class="text-on-surface">${escapeHtml(selectedGuests)}</strong></div>
            <div><span class="text-secondary">${getLang() === "en" ? "Zone:" : "Hudud:"}</span> <strong class="text-on-surface">${escapeHtml(zoneLabel)}</strong></div>
            ${notes ? `<div class="col-span-2"><span class="text-secondary">${getLang() === "en" ? "Notes:" : "Istaklar:"}</span> <strong class="text-on-surface">${escapeHtml(notes)}</strong></div>` : ""}
          </div>
          <button type="button" id="reset-booking-btn" class="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors">
            <span class="material-symbols-outlined text-[18px]">refresh</span>
            <span>${getLang() === "en" ? "Make Another Reservation" : "Yangi bron qilish"}</span>
          </button>
        </div>
      `;
      document.getElementById("reset-booking-btn").addEventListener("click", () => {
        bookingForm.reset();
        successBox.classList.add("hidden");
        if (formFieldsWrap) formFieldsWrap.classList.remove("hidden");
      });
    });

    // FAQ Accordion
    const faqToggles = document.querySelectorAll(".faq-toggle");
    faqToggles.forEach((toggle) => {
      toggle.addEventListener("click", () => {
        const item = toggle.closest(".faq-item");
        const answer = item.querySelector(".faq-answer");
        const icon = toggle.querySelector(".faq-icon");
        const isHidden = answer.classList.contains("hidden");
        answer.classList.toggle("hidden", !isHidden);
        toggle.setAttribute("aria-expanded", String(isHidden));
        if (icon) {
          icon.style.transform = isHidden ? "rotate(180deg)" : "rotate(0deg)";
        }
      });
    });
  }

  // =========================================================================
  // 9. ABOUT PAGE CUPPING FORM (biz-haqimizda.html)
  // =========================================================================
  function initCuppingForm() {
    const form = document.getElementById("cupping-form");
    if (!form) return;

    const fields = document.getElementById("cupping-fields");
    const success = document.getElementById("cupping-success");
    const errEl = document.getElementById("cupping-error");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("cupping-name");
      const phoneInput = document.getElementById("cupping-phone");
      const countSelect = document.getElementById("cupping-count");
      const submitBtn = form.querySelector("button[type='submit']");

      const name = (nameInput && nameInput.value || "").trim();
      const phone = (phoneInput && phoneInput.value || "").trim();
      const count = countSelect ? countSelect.value : "1";

      if (name.length < 2) {
        errEl.textContent = getLang() === "en" ? "Please enter your full name." : "Iltimos, ism va familiyangizni kiriting.";
        errEl.classList.remove("hidden");
        nameInput.focus();
        return;
      }
      if (!isValidUzPhone(phone)) {
        errEl.textContent = getLang() === "en" ? "Please enter a valid Uzbekistan phone number." : "Iltimos, to‘g‘ri telefon raqamingizni kiriting (+998 XX XXX-XX-XX).";
        errEl.classList.remove("hidden");
        phoneInput.focus();
        return;
      }

      errEl.classList.add("hidden");
      const originalHtml = submitBtn ? submitBtn.innerHTML : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="material-symbols-outlined animate-spin text-[18px]">progress_activity</span><span>${
          getLang() === "en" ? "Sending..." : "Yuborilmoqda..."
        }</span>`;
      }

      try {
        await sendToTelegram("cupping", { name, phone, count });
      } catch {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHtml;
        }
        errEl.textContent =
          getLang() === "en"
            ? "Could not send registration right now. Please call +998 71 200-88-99."
            : "Arizani yuborishda xatolik yuz berdi. Iltimos, +998 71 200-88-99 raqamiga qo‘ng‘iroq qiling.";
        errEl.classList.remove("hidden");
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHtml;
      }
      fields.classList.add("hidden");
      success.classList.remove("hidden");
      const detail = document.getElementById("cupping-success-detail");
      if (detail) {
        detail.textContent = getLang() === "en"
          ? `${name} (${count} guest(s)) — our head barista will confirm via ${phone}.`
          : `${name} (${count} nafar ishtirokchi) — baristamiz tez orada ${phone} raqami orqali shanba kungi tafsilotlarni tasdiqlaydi.`;
      }
    });

    const resetBtn = document.getElementById("cupping-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        success.classList.add("hidden");
        fields.classList.remove("hidden");
      });
    }
  }

  // =========================================================================
  // 10. GALLERY PAGE (galereya.html): FILTER + LIGHTBOX
  // =========================================================================
  function initGalleryPage() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    const filterBtns = document.querySelectorAll(".gallery-filter-btn");
    const cards = Array.from(grid.querySelectorAll(".gallery-card"));
    const countLabel = document.getElementById("gallery-count");

    function updateGalleryFilter(cat, activeBtn) {
      filterBtns.forEach((b) => {
        b.classList.remove("bg-primary", "text-on-primary", "shadow-sm");
        b.classList.add("bg-surface-container-high", "text-on-surface-variant");
      });
      if (activeBtn) {
        activeBtn.classList.remove("bg-surface-container-high", "text-on-surface-variant");
        activeBtn.classList.add("bg-primary", "text-on-primary", "shadow-sm");
      }
      let shown = 0;
      cards.forEach((card) => {
        const match = cat === "all" || card.getAttribute("data-category") === cat;
        card.style.display = match ? "" : "none";
        if (match) shown++;
      });
      if (countLabel) countLabel.textContent = `${shown}`;
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        updateGalleryFilter(btn.getAttribute("data-cat") || "all", btn);
      });
    });

    // Lightbox modal
    const lightbox = document.getElementById("gallery-lightbox");
    const lbImg = document.getElementById("lightbox-img");
    const lbTitle = document.getElementById("lightbox-title");
    const lbCat = document.getElementById("lightbox-cat");
    const lbClose = document.getElementById("lightbox-close");
    const lbPrev = document.getElementById("lightbox-prev");
    const lbNext = document.getElementById("lightbox-next");
    let visibleList = cards;
    let currentIdx = 0;

    function openLightbox(card) {
      visibleList = cards.filter((c) => c.style.display !== "none");
      currentIdx = Math.max(0, visibleList.indexOf(card));
      showSlide(currentIdx);
      lightbox.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    }

    function showSlide(idx) {
      if (!visibleList.length) return;
      currentIdx = (idx + visibleList.length) % visibleList.length;
      const card = visibleList[currentIdx];
      const img = card.querySelector("img");
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbTitle.textContent = card.getAttribute("data-title") || img.alt;
      lbCat.textContent = card.getAttribute("data-category-label") || "";
    }

    function closeLightbox() {
      lightbox.classList.add("hidden");
      document.body.style.overflow = "";
    }

    cards.forEach((card) => {
      card.addEventListener("click", () => openLightbox(card));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(card);
        }
      });
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", () => showSlide(currentIdx - 1));
    if (lbNext) lbNext.addEventListener("click", () => showSlide(currentIdx + 1));
    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (!lightbox || lightbox.classList.contains("hidden")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showSlide(currentIdx - 1);
      if (e.key === "ArrowRight") showSlide(currentIdx + 1);
    });
  }

  // =========================================================================
  // INIT ALL
  // =========================================================================
  document.addEventListener("DOMContentLoaded", () => {
    initMobileDrawer();
    initCart();
    initFooter();
    initMenuPage();
    initBookingPage();
    initCuppingForm();
    initGalleryPage();
    initLanguageSwitcher();
  });
})();
