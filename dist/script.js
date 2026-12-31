(() => {
  const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"/></svg>`;
  const products = [
    {
      id: "nastar",
      name: "Golden Pineapple Nastar",
      photoAlt: "Kue nastar berbentuk nanas di piring keramik dengan satu nastar terbelah memperlihatkan selai nanas",
      description: "Nastar berbentuk nanas dengan selai nanas dan butter Wijsman. Manis untuk dinikmati sendiri atau diberikan sebagai hadiah.",
      price: "Rp150.000",
      unit: "per box",
    },
    {
      id: "pukis",
      name: "Pukis Wijsman",
      photoAlt: "Pukis Wijsman lembut dengan potongan pukis terangkat, daun pandan, dan potongan cokelat",
      description: "Pukis lembut dengan butter Wijsman dan pilihan rasa, dari cokelat hingga pandan.",
      price: "Rp60.000",
      unit: "isi 6 pcs",
    },
    {
      id: "kastengel",
      name: "Kastengel Keju",
      photoAlt: "Kastengel keju gurih dengan taburan keju parut renyah",
      description: "Kue kering gurih berbalut keju parut panggang yang renyah. Pilihan favorit dari Noel Series untuk hampers maupun camilan.",
      price: "Tanya harga",
      unit: "Noel Series",
    },
    {
      id: "kacang",
      name: "Kue Kacang",
      photoAlt: "Kue kacang panggang keemasan yang lumer di mulut",
      description: "Kue kacang klasik dengan aroma kacang sangrai yang harum, gurih, dan lumer di setiap gigitan.",
      price: "Rp135.000",
      unit: "per toples",
    },
    {
      id: "salju",
      name: "Putri Salju",
      photoAlt: "Kue putri salju bulan sabit berbalut gula halus lembut",
      description: "Kue bulan sabit lembut berbalut gula halus dingin yang manis dan meleleh di mulut. Favorit dari Merry Series.",
      price: "Tanya harga",
      unit: "Merry Series",
    },
    {
      id: "asinan",
      name: "Asinan Buah Segar",
      photoAlt: "Stoples dan mangkuk asinan buah segar dengan potongan stroberi, mangga, dan delima",
      description: "Potongan buah segar dalam kuah manis, asam, dan segar. Nikmat disajikan dingin.",
      price: "Rp85.000",
      unit: "500 ml",
    },
  ];

  const WA_RECIPIENT = "6285293468000";
  const CART_STORAGE_KEY = "freesia_delight_cart_v1";

  function waHref(message) {
    return `https://wa.me/${WA_RECIPIENT}?text=${encodeURIComponent(message)}`;
  }

  function formatRupiah(amount) {
    return `Rp${Math.round(amount).toLocaleString("id-ID")}`;
  }

  const catalogProducts = {
    "nastar": { id: "nastar", name: "Golden Pineapple Nastar", unit: "per box", priceInt: 150000 },
    "pukis": { id: "pukis", name: "Pukis Wijsman", unit: "isi 6 pcs", priceInt: 60000 },
    "asinan": { id: "asinan", name: "Asinan Buah Segar", unit: "500 ml", priceInt: 85000 },
    "nastar-box": { id: "nastar-box", name: "Nastar Box", unit: "per box", priceInt: 150000 },
    "kacang": { id: "kacang", name: "Kue Kacang", unit: "per toples", priceInt: 135000 },
  };

  const hamperCookies = {
    "kastengel": { name: "Kastengel", short: "Kastengel", series: "noel", img: "assets/kastengel-photo.webp" },
    "nastar-box": { name: "Nastar", short: "Nastar", series: "noel", img: "assets/nastar-box-photo.webp" },
    "chocolate-rum": { name: "Chocolate Rum", short: "Choco Rum", series: "noel", img: "assets/chocolate-rum-photo.webp" },
    "palm-cheese": { name: "Palm Cheese", short: "Palm Cheese", series: "merry", img: "assets/palm-cheese-photo.webp" },
    "putri-salju": { name: "Putri Salju", short: "Putri Salju", series: "merry", img: "assets/putri-salju-photo.webp" },
    "kue-kismis": { name: "Kue Kismis", short: "Kue Kismis", series: "merry", img: "assets/kue-kacang-photo.webp" },
    "choco-butter": { name: "Chocolate Butter Cookies", short: "Choco Butter", series: "merry", img: "assets/chocolate-rum-photo.webp" },
    "kue-kenari": { name: "Kue Kenari", short: "Kue Kenari", series: "merry", img: "assets/kue-kacang-photo.webp" },
  };

  const hamperTiers = {
    classic: {
      label: "Classic",
      boxes: {
        2: { name: "Petit", desc: "Box of 2", base: 180000, step: 20000, maxListedNoel: 2 },
        3: { name: "Medium", desc: "Box of 3", base: 320000, step: 25000, maxListedNoel: 2 },
        4: { name: "Large", desc: "Box of 4", base: 340000, step: 20000, maxListedNoel: 2 },
      },
    },
    premium: {
      label: "Premium Wijsman",
      boxes: {
        2: { name: "Petit", desc: "Box of 2", base: 220000, step: 20000, maxListedNoel: 2 },
        3: { name: "Medium", desc: "Box of 3", base: 380000, step: 25000, maxListedNoel: 2 },
        4: { name: "Large", desc: "Box of 4", base: 420000, step: 20000, maxListedNoel: 2 },
      },
    },
  };

  function evaluateHamperConfig(tierKey, boxSize, cookieIds) {
    if (typeof tierKey !== "string" || !Object.hasOwn(hamperTiers, tierKey)) return null;
    const tier = hamperTiers[tierKey];
    const size = Number(boxSize);
    const box = tier?.boxes?.[size];
    if (!tier || !box || !Array.isArray(cookieIds) || cookieIds.length !== size) return null;

    const validIds = [];
    let noel = 0;
    let merry = 0;
    for (const id of cookieIds) {
      if (typeof id !== "string" || !Object.hasOwn(hamperCookies, id)) return null;
      validIds.push(id);
      if (hamperCookies[id].series === "noel") noel++;
      else merry++;
    }

    const sortedIds = [...validIds].sort();
    const counts = new Map();
    for (const id of sortedIds) counts.set(id, (counts.get(id) || 0) + 1);
    const summary = [...counts.entries()].map(([id, n]) => `${n}x ${hamperCookies[id].name}`).join(", ");
    const unitPrice = box.base + box.step * noel;
    const isCustomNoel = noel > box.maxListedNoel;
    const configKey = `hamper:${tierKey}:${size}:${sortedIds.join(",")}`;

    return {
      tierKey,
      tierLabel: tier.label,
      boxSize: size,
      boxDesc: box.desc,
      cookies: sortedIds,
      noel,
      merry,
      mix: `${noel} Noel, ${merry} Merry`,
      summary,
      unitPrice,
      isCustomNoel,
      configKey,
    };
  }

  function orderHref(product) {
    if (!catalogProducts[product.id]) {
      return waHref(`Halo Freesia Delight! Boleh minta info harga dan ketersediaan ${product.name} untuk Sabtu mendatang? Terima kasih.`);
    }
    return waHref(`Halo Freesia Delight! Apakah ${product.name} tersedia untuk Sabtu mendatang? Saya ingin memesan. Terima kasih.`);
  }

  const mobileLayout = matchMedia("(max-width: 800px), (max-width: 1050px) and (max-height: 500px) and (pointer: coarse)");

  function initNavigation() {
    const header = document.querySelector(".site-header");
    const dock = document.querySelector(".nav-dock");
    const nav = document.querySelector("#site-nav");
    const toggle = document.querySelector("[data-nav-toggle]");
    const links = dock ? [...dock.querySelectorAll("a")] : [];
    const active = dock?.querySelector('[aria-current="page"]');
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    if (header && toggle && nav) {
      const setOpen = (open) => {
        header.classList.toggle("nav-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
        document.body.style.overflow = open ? "hidden" : "";
      };

      toggle.addEventListener("click", () => {
        setOpen(!header.classList.contains("nav-open"));
      });

      nav.addEventListener("click", (event) => {
        if (event.target.closest("a")) setOpen(false);
      });

      document.addEventListener("click", (event) => {
        if (header.classList.contains("nav-open") && !header.contains(event.target)) {
          setOpen(false);
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && header.classList.contains("nav-open")) {
          setOpen(false);
          toggle.focus();
        }
      });
    }

    // Swipe left/right on mobile to switch between navbar tabs without interfering with hero or gallery swipes
    const tabLinks = [...document.querySelectorAll(".site-nav a, .header-tools .cart-trigger")];
    const currentTabIndex = tabLinks.findIndex((el) => el.getAttribute("aria-current") === "page");
    let navSwipe = null;

    document.addEventListener("pointerdown", (event) => {
      if (!mobileLayout.matches || !event.isPrimary || currentTabIndex < 0) return;
      if (event.target.closest("#showcase-image, [data-carousel-viewport], input, textarea, select")) return;
      navSwipe = { id: event.pointerId, x: event.clientX, y: event.clientY, t: performance.now() };
    });

    document.addEventListener("pointerup", (event) => {
      if (!navSwipe || navSwipe.id !== event.pointerId) return;
      const dx = event.clientX - navSwipe.x;
      const dy = event.clientY - navSwipe.y;
      const dt = performance.now() - navSwipe.t;
      navSwipe = null;

      if (dt > 650 || Math.abs(dx) < 68 || Math.abs(dx) < Math.abs(dy) * 1.65) return;
      const step = dx < 0 ? 1 : -1;
      const nextIndex = currentTabIndex + step;
      if (nextIndex < 0 || nextIndex >= tabLinks.length) return;
      const targetHref = tabLinks[nextIndex].getAttribute("href");
      if (targetHref) window.location.href = targetHref;
    });

    document.addEventListener("pointercancel", (event) => {
      if (navSwipe?.id === event.pointerId) navSwipe = null;
    });

    // A second tap on the current tab returns to the top without resetting a form.
    active?.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: reduced.matches ? "instant" : "smooth" });
    });
  }

  function initFilters() {
    const filters = document.querySelectorAll("[data-filter]");
    if (!filters.length) return;
    const groups = document.querySelectorAll("[data-category]");
    const status = document.querySelector("[data-filter-result]");
    function filterBy(category) {
      let shown = 0;
      for (const group of groups) {
        group.hidden = category !== "all" && category !== group.dataset.category;
        if (!group.hidden) shown += group.querySelectorAll(".product").length;
      }
      for (const filter of filters) {
        filter.setAttribute("aria-pressed", String(filter.dataset.filter === category));
      }
      status.textContent = `${shown} produk ditampilkan.`;
    }
    for (const button of filters) {
      button.addEventListener("click", () => filterBy(button.dataset.filter));
    }
    window.addEventListener("hashchange", () => {
      const target = document.getElementById(location.hash.slice(1));
      if (target?.closest("[data-category][hidden]")) {
        filterBy("all");
        target.scrollIntoView();
      }
    });
  }

  function initCart() {
    const cartPage = document.querySelector("#cart");
    const list = cartPage?.querySelector("[data-cart-list]");
    const empty = cartPage?.querySelector("[data-cart-empty]");
    const checkout = cartPage?.querySelector("[data-cart-checkout]");
    const clearButton = cartPage?.querySelector("[data-cart-clear]");
    const confirm = cartPage?.querySelector("[data-confirm]");
    const cancelButton = cartPage?.querySelector("[data-cancel]");
    const nameInput = cartPage?.querySelector("[data-cart-name]");
    const noteInput = cartPage?.querySelector("[data-cart-note]");
    const toast = document.querySelector("[data-cart-toast]");
    const cartTrigger = document.querySelector(".cart-trigger");
    const live = cartPage?.querySelector("[data-cart-live]");
    const hasEstimate = () => items.some((item) => item.isCustomNoel);
    let items = [];
    let toastTimer;

    function clampQty(n) {
      const parsed = Number.parseInt(n, 10);
      if (!Number.isFinite(parsed) || parsed < 1) return 1;
      return Math.min(99, parsed);
    }

    function hydrateItem(raw) {
      if (!raw || typeof raw !== "object") return null;
      const qty = clampQty(raw.qty);
      if (raw.type === "product" && typeof raw.id === "string" && Object.hasOwn(catalogProducts, raw.id)) {
        const prod = catalogProducts[raw.id];
        return {
          key: `product:${prod.id}`,
          type: "product",
          id: prod.id,
          name: prod.name,
          meta: prod.unit,
          unitPrice: prod.priceInt,
          qty,
        };
      }
      if (raw.type === "hamper") {
        const config = evaluateHamperConfig(raw.tier, raw.boxSize, raw.cookies);
        if (!config) return null;
        return {
          key: config.configKey,
          type: "hamper",
          tier: config.tierKey,
          boxSize: config.boxSize,
          cookies: config.cookies,
          name: `Hampers ${config.tierLabel} (${config.boxDesc})`,
          meta: `${config.mix} · ${config.summary}`,
          waDetail: `${config.tierLabel}, ${config.boxDesc}, ${config.mix}: ${config.summary}`,
          unitPrice: config.unitPrice,
          isCustomNoel: config.isCustomNoel,
          qty,
        };
      }
      return null;
    }

    function loadCart() {
      const merged = new Map();
      try {
        const raw = window.localStorage.getItem(CART_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          const list = Array.isArray(parsed?.items) ? parsed.items : Array.isArray(parsed) ? parsed : [];
          for (const entry of list) {
            const hydrated = hydrateItem(entry);
            if (!hydrated) continue;
            const existing = merged.get(hydrated.key);
            if (existing) existing.qty = clampQty(existing.qty + hydrated.qty);
            else merged.set(hydrated.key, hydrated);
          }
        }
      } catch {
        // Ignore corrupt or inaccessible localStorage cleanly
      }
      items = [...merged.values()];
    }

    function saveCart() {
      try {
        const serialized = items.map((item) => {
          if (item.type === "product") {
            return { type: "product", id: item.id, qty: item.qty };
          }
          return {
            type: "hamper",
            tier: item.tier,
            boxSize: item.boxSize,
            cookies: item.cookies,
            qty: item.qty,
          };
        });
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ v: 1, items: serialized }));
      } catch {
        // Keep in-memory cart usable if storage is unavailable
      }
    }

    function getSubtotal() {
      return items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    }

    function getTotalCount() {
      return items.reduce((sum, item) => sum + item.qty, 0);
    }

    function buildCartWhatsAppHref() {
      if (!items.length) {
        return waHref("Halo Freesia Delight! Boleh minta info menu yang tersedia untuk Sabtu mendatang? Terima kasih.");
      }

      const lines = [
        "Halo Freesia Delight! Apakah pesanan berikut tersedia untuk Sabtu mendatang?",
        "",
      ];

      for (const item of items) {
        const lineTotal = item.unitPrice * item.qty;
        if (item.type === "hamper") {
          lines.push(`- ${item.qty}x ${item.name} — ${formatRupiah(lineTotal)}${item.isCustomNoel ? " (estimasi)" : ""}`);
          lines.push(`  Isi (${item.waDetail})`);
        } else {
          lines.push(`- ${item.qty}x ${item.name} (${item.meta}) — ${formatRupiah(lineTotal)}`);
        }
      }

      lines.push("");
      lines.push(`Subtotal${hasEstimate() ? " (estimasi)" : ""}: ${formatRupiah(getSubtotal())}`);

      const customerName = nameInput?.value.trim() || "";
      const customerNote = noteInput?.value.trim() || "";
      if (customerName) lines.push(`Nama: ${customerName}`);
      if (customerNote) lines.push(`Catatan: ${customerNote}`);

      lines.push("");
      lines.push("Mohon konfirmasi ketersediaan dan total akhirnya ya. Terima kasih!");

      return waHref(lines.join("\n"));
    }

    function refreshOrder() {
      checkout.href = buildCartWhatsAppHref();
    }

    function showClearPrompt(show) {
      clearButton.hidden = show;
      confirm.hidden = !show;
    }

    function lineRow(item, index) {
      // Only validated product keys and catalog data are rendered as markup.
      const row = document.createElement("li");
      row.className = "cart-line";
      row.dataset.index = index;
      const thumbnail = item.type === "hamper" ? "hamper-large" : item.id;
      const total = formatRupiah(item.unitPrice * item.qty);
      row.innerHTML = `
        <img src="assets/collection/${thumbnail}-thumb.webp" width="84" height="84" alt="">
        <div>
          <div class="line-top">
            <h3>${item.name}</h3>
            <button type="button" data-action="remove" aria-label="Hapus ${item.name}">${icon("trash")}</button>
          </div>
          <p>${item.meta}${item.isCustomNoel ? " · Harga estimasi" : ""}</p>
          <div class="line-controls">
            <div class="qty">
              <button type="button" data-action="less" aria-label="Kurangi ${item.name}" ${item.qty === 1 ? "disabled" : ""}>${icon("minus")}</button>
              <span>${item.qty}</span>
              <button type="button" data-action="more" aria-label="Tambah ${item.name}" ${item.qty === 99 ? "disabled" : ""}>${icon("plus")}</button>
            </div>
            <strong>${total}</strong>
          </div>
        </div>`;
      return row;
    }

    function renderCart() {
      const count = getTotalCount();
      const estimate = hasEstimate();
      cartTrigger.querySelector("[data-cart-count]").textContent = count;
      cartTrigger.setAttribute("aria-label", `Keranjang, ${count} item`);
      if (!cartPage) return;
      cartPage.querySelector("[data-cart-summary-count]").textContent = `${count} item`;
      cartPage.querySelector("[data-cart-subtotal]").textContent = formatRupiah(getSubtotal());
      cartPage.querySelector(".subtotal span").textContent = estimate ? "Estimasi subtotal" : "Subtotal";
      cartPage.querySelector("[data-cart-disclaimer]").textContent = estimate
        ? "Harga hampers dengan lebih dari dua kue Noel perlu dikonfirmasi lewat WhatsApp."
        : "Ketersediaan dan total akhir dikonfirmasi lewat WhatsApp.";
      cartPage.querySelector("[data-cart-checkout-fields]").hidden = count === 0;
      cartPage.querySelector("[data-cart-items]").hidden = count === 0;
      empty.hidden = count > 0;
      showClearPrompt(false);
      list.replaceChildren(...items.map(lineRow));
      refreshOrder();
    }

    function saveChanges() {
      saveCart();
      renderCart();
      if (live) live.textContent = items.length
        ? `${getTotalCount()} item. Subtotal ${formatRupiah(getSubtotal())}.`
        : "Keranjang kosong.";
    }

    function dismissToast() {
      clearTimeout(toastTimer);
      toast.hidden = true;
    }

    function notify(message) {
      clearTimeout(toastTimer);
      toast.hidden = false;
      toast.querySelector("[data-toast-message]").textContent = message;
      toastTimer = setTimeout(() => {
        if (!toast.matches(":hover, :focus-within")) dismissToast();
      }, 4200);
    }

    function add(raw) {
      const item = hydrateItem({ ...raw, qty: 1 });
      if (!item) return;
      const existing = items.find(({ key }) => key === item.key);
      if (existing?.qty === 99) {
        notify("Maksimal 99 per item.");
        return;
      }
      if (existing) existing.qty++;
      else items.push(item);
      saveChanges();
      const label = item.type === "hamper" ? "Hampers" : item.name;
      notify(`${label} ditambahkan.`);
    }

    for (const button of document.querySelectorAll("[data-add-product]")) {
      button.addEventListener("click", () => add({ type: "product", id: button.dataset.addProduct }));
    }

    if (cartPage) {
      clearButton.addEventListener("click", () => {
        showClearPrompt(true);
        cancelButton.focus();
      });
      cancelButton.addEventListener("click", () => {
        showClearPrompt(false);
        clearButton.focus();
      });
      cartPage.querySelector("[data-delete]").addEventListener("click", () => {
        items = [];
        saveChanges();
        cartPage.querySelector("[data-cart-browse]").focus();
      });
      list.addEventListener("click", (event) => {
        const button = event.target.closest("[data-action]");
        if (!button) return;
        const index = Number(button.closest("li").dataset.index);
        const item = items[index];
        const action = button.dataset.action;
        if (action === "remove") items.splice(index, 1);
        else item.qty = clampQty(item.qty + (action === "more" ? 1 : -1));
        saveChanges();
        const row = list.children[Math.min(index, items.length - 1)];
        const focus = row?.querySelector(`[data-action="${action}"]:enabled`)
          || row?.querySelector(".qty button:enabled") || cartPage.querySelector("[data-cart-browse]");
        focus.focus({ preventScroll: true });
      });
      nameInput.addEventListener("input", refreshOrder);
      noteInput.addEventListener("input", refreshOrder);
      checkout.addEventListener("click", refreshOrder);
    }
    toast?.addEventListener("pointerleave", () => {
      if (!toast.matches(":focus-within")) toastTimer = setTimeout(dismissToast, 2400);
    });
    toast?.addEventListener("focusout", (event) => {
      if (!toast.contains(event.relatedTarget)) dismissToast();
    });

    function restore() {
      loadCart();
      renderCart();
    }

    window.addEventListener("storage", (event) => {
      if (event.key === CART_STORAGE_KEY || event.key === null) restore();
    });
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) restore();
    });
    restore();
    return add;
  }

  document.documentElement.classList.add("ready");
  // Preserve bookmarked links from the former single-page layout.
  const oldRoutes = { "#hampers": "hampers.html", "#pesan": "cara-pesan.html", "#cart-drawer": "cart.html" };
  if (oldRoutes[location.hash] && !document.getElementById(location.hash.slice(1))) {
    location.replace(oldRoutes[location.hash]);
    return;
  }
  initNavigation();
  initFilters();
  const addToCart = initCart();

  function initHamperBuilder() {
    const section = document.querySelector("#hampers");
    const builder = section?.querySelector("[data-hamper-builder]");
    const tray = builder?.querySelector("[data-gift-tray]");
    const statusEl = builder?.querySelector("[data-hamper-status]");
    const clearBtn = builder?.querySelector("[data-hamper-clear]");
    const orderLink = section?.querySelector("[data-hamper-order]");
    const addCartBtn = section?.querySelector("[data-hamper-add-cart]");
    const priceLabelEl = section?.querySelector("[data-hamper-price-label]");
    const priceValueEl = section?.querySelector("[data-hamper-price]");
    const priceNoteEl = section?.querySelector("[data-hamper-price-note]");
    if (!section || !builder || !tray || !statusEl || !orderLink) return;

    const cookies = hamperCookies;
    const tiers = hamperTiers;

    const tierButtons = [...builder.querySelectorAll("[data-hamper-tier]")];
    const sizeButtons = [...builder.querySelectorAll("[data-hamper-size]")];
    const pickerButtons = [...section.querySelectorAll("[data-hamper-cookie]")];

    let tierKey = tiers[builder.dataset.boxTier] ? builder.dataset.boxTier : "classic";
    let boxSize = Number(builder.dataset.boxSize) || 4;
    let slots = Array(boxSize).fill(null);
    let targetSlot = 0;

    function getPricing() {
      const tier = tiers[tierKey];
      const box = tier.boxes[boxSize];
      let noel = 0;
      let merry = 0;
      for (const id of slots) {
        if (!id || !cookies[id]) continue;
        if (cookies[id].series === "noel") noel++;
        else merry++;
      }
      const filled = noel + merry;
      const minListed = box.base;
      const maxListed = box.base + box.step * box.maxListedNoel;
      const exactPrice = box.base + box.step * noel;
      const isCustomNoel = noel > box.maxListedNoel;
      return { tier, box, noel, merry, filled, minListed, maxListed, exactPrice, isCustomNoel };
    }

    function hamperOrderHref(pricing) {
      const { tier, box, noel, merry, filled, exactPrice, isCustomNoel } = pricing;
      const counts = new Map();
      for (const id of slots) {
        if (!id || !cookies[id]) continue;
        counts.set(id, (counts.get(id) || 0) + 1);
      }
      const summary = [...counts.entries()].map(([id, n]) => `${n}x ${cookies[id].name}`).join(", ");
      const mix = `${noel} Noel, ${merry} Merry`;
      const priceText = `${formatRupiah(exactPrice)}${isCustomNoel ? " (estimasi)" : ""}`;

      let message;
      if (filled === 0) {
        message = `Halo Freesia Delight! Boleh minta info Hampers ${tier.label} ${box.desc} (mulai ${formatRupiah(box.base)}) yang tersedia untuk Sabtu mendatang? Terima kasih.`;
      } else if (filled < boxSize) {
        const remaining = boxSize - filled;
        message = `Halo Freesia Delight! Saya ingin memesan Hampers ${tier.label} ${box.desc} untuk Sabtu mendatang. Pilihan sementara: ${summary} (${remaining} slot lagi belum dipilih, estimasi mulai ${formatRupiah(exactPrice)}). Apakah tersedia? Terima kasih.`;
      } else {
        message = `Halo Freesia Delight! Saya ingin memesan Hampers ${tier.label} ${box.desc} (${mix}) untuk Sabtu mendatang dengan isi: ${summary}. Total: ${priceText}. Apakah tersedia? Terima kasih.`;
      }
      return waHref(message);
    }

    function nextEmptyIndex() {
      if (targetSlot >= 0 && targetSlot < boxSize && !slots[targetSlot]) return targetSlot;
      return slots.findIndex((item) => !item);
    }

    function renderHamper() {
      const pricing = getPricing();
      const { tier, box, noel, merry, filled, minListed, maxListed, exactPrice, isCustomNoel } = pricing;

      builder.dataset.boxTier = tierKey;
      builder.dataset.boxSize = String(boxSize);

      for (const btn of tierButtons) {
        btn.setAttribute("aria-pressed", String(btn.dataset.hamperTier === tierKey));
      }
      for (const btn of sizeButtons) {
        btn.setAttribute("aria-pressed", String(Number(btn.dataset.hamperSize) === boxSize));
      }

      const nextIdx = nextEmptyIndex();
      tray.innerHTML = "";
      for (let i = 0; i < boxSize; i++) {
        const cookieId = slots[i];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.dataset.slot = String(i);

        if (cookieId && cookies[cookieId]) {
          const item = cookies[cookieId];
          btn.className = "hamper-slot is-filled";
          btn.setAttribute("aria-label", `Slot ${i + 1}: ${item.name} (${item.series === "noel" ? "Noel Series" : "Merry Series"}). Klik untuk menghapus.`);
          btn.innerHTML = `<img src="${item.img}" alt="" width="160" height="120" draggable="false"><span class="slot-label">${item.short}</span><span class="slot-remove" aria-hidden="true"></span>`;
        } else {
          btn.className = `hamper-slot is-empty${i === nextIdx ? " is-next" : ""}`;
          btn.setAttribute("aria-label", `Slot ${i + 1} kosong. Pilih kue untuk mengisi.`);
          btn.innerHTML = `<span>Slot ${i + 1}</span><small>Pilih kue</small>`;
        }
        tray.appendChild(btn);
      }

      const isFull = filled >= boxSize;
      const counts = new Map();
      for (const id of slots) {
        if (id) counts.set(id, (counts.get(id) || 0) + 1);
      }

      for (const btn of pickerButtons) {
        const id = btn.dataset.hamperCookie;
        const count = counts.get(id) || 0;
        if (count > 0) btn.dataset.count = String(count);
        else btn.removeAttribute("data-count");
        btn.disabled = isFull;
      }

      if (filled === 0) {
        statusEl.textContent = `0 / ${boxSize} terisi · Pilih kue dari Noel atau Merry Series`;
      } else if (!isFull) {
        statusEl.textContent = `${filled} / ${boxSize} terisi (${noel} Noel, ${merry} Merry) · Pilih ${boxSize - filled} kue lagi`;
      } else {
        statusEl.textContent = `${boxSize} / ${boxSize} terisi (${noel} Noel, ${merry} Merry) · Siap ditambahkan ke keranjang`;
      }

      if (priceLabelEl) priceLabelEl.textContent = `${tier.label} · ${box.desc}`;
      if (priceValueEl && priceNoteEl) {
        if (filled === 0) {
          priceValueEl.textContent = `${formatRupiah(minListed)} – ${formatRupiah(maxListed)}`;
          priceNoteEl.textContent = "Pilih isi untuk melihat harga pasti";
        } else if (!isFull) {
          priceValueEl.textContent = `Mulai ${formatRupiah(exactPrice)}`;
          priceNoteEl.textContent = `${noel} Noel, ${merry} Merry · Tambah ${boxSize - filled} kue lagi`;
        } else {
          priceValueEl.textContent = formatRupiah(exactPrice);
          priceNoteEl.textContent = isCustomNoel
            ? `${noel} Noel, ${merry} Merry · Estimasi kombinasi khusus`
            : `${noel} Noel, ${merry} Merry · Harga sesuai paket`;
        }
      }

      if (clearBtn) clearBtn.hidden = filled === 0;
      if (addCartBtn) addCartBtn.disabled = !isFull;
      orderLink.href = hamperOrderHref(pricing);
    }

    addCartBtn?.addEventListener("click", () => {
      if (slots.some((id) => !id)) return;
      addToCart({ type: "hamper", tier: tierKey, boxSize, cookies: [...slots] });
    });

    for (const btn of tierButtons) {
      btn.addEventListener("click", () => {
        const nextTier = btn.dataset.hamperTier;
        if (!tiers[nextTier] || nextTier === tierKey) return;
        tierKey = nextTier;
        renderHamper();
      });
    }

    for (const btn of sizeButtons) {
      btn.addEventListener("click", () => {
        const nextSize = Number(btn.dataset.hamperSize);
        if (!tiers[tierKey].boxes[nextSize] || nextSize === boxSize) return;
        const preserved = slots.filter(Boolean).slice(0, nextSize);
        boxSize = nextSize;
        slots = Array.from({ length: boxSize }, (_, i) => preserved[i] || null);
        targetSlot = slots.findIndex((item) => !item);
        if (targetSlot < 0) targetSlot = boxSize - 1;
        renderHamper();
      });
    }

    for (const btn of pickerButtons) {
      btn.addEventListener("click", () => {
        const id = btn.dataset.hamperCookie;
        if (!cookies[id]) return;
        const idx = nextEmptyIndex();
        if (idx < 0) return;
        slots[idx] = id;
        targetSlot = slots.findIndex((item) => !item);
        renderHamper();
      });
    }

    tray.addEventListener("click", (event) => {
      const slotBtn = event.target.closest("[data-slot]");
      if (!slotBtn) return;
      const idx = Number(slotBtn.dataset.slot);
      if (Number.isNaN(idx) || idx < 0 || idx >= boxSize) return;
      if (slots[idx]) {
        slots[idx] = null;
        targetSlot = idx;
        renderHamper();
      } else {
        targetSlot = idx;
        renderHamper();
      }
    });

    clearBtn?.addEventListener("click", () => {
      slots = Array(boxSize).fill(null);
      targetSlot = 0;
      renderHamper();
    });

    renderHamper();
  }

  initHamperBuilder();

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function initProductCarousel() {
    const section = document.querySelector("[data-product-carousel]");
    const viewport = section?.querySelector("[data-carousel-viewport]");
    const prevBtn = section?.querySelector("[data-carousel-prev]");
    const nextBtn = section?.querySelector("[data-carousel-next]");
    if (!section || !viewport || !prevBtn || !nextBtn) return;

    const getStep = () => {
      const card = viewport.querySelector(".carousel-card");
      const cardWidth = card ? card.getBoundingClientRect().width + 18 : 260;
      return Math.max(cardWidth * 2, viewport.clientWidth * 0.65);
    };

    const syncButtons = () => {
      const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      prevBtn.disabled = viewport.scrollLeft <= 2;
      nextBtn.disabled = viewport.scrollLeft >= maxScroll - 2;
    };

    const scrollByStep = (delta) => {
      viewport.scrollBy({
        left: delta,
        behavior: reducedMotion.matches ? "auto" : "smooth",
      });
    };

    prevBtn.addEventListener("click", () => scrollByStep(-getStep()));
    nextBtn.addEventListener("click", () => scrollByStep(getStep()));

    viewport.addEventListener("scroll", syncButtons, { passive: true });
    window.addEventListener("resize", syncButtons, { passive: true });
    syncButtons();
  }

  initProductCarousel();

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const revealElements = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reducedMotion.matches && revealElements.length) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });

    for (const element of revealElements) observer.observe(element);
  }

  const showcase = document.querySelector("#pilihan");
  const film = showcase?.querySelector(".showcase-film");
  const stage = document.querySelector("#showcase-image");
  const title = document.querySelector("#showcase-title");
  const description = document.querySelector("#showcase-description");
  const price = document.querySelector("#showcase-price");
  const unit = document.querySelector("#showcase-unit");
  const order = document.querySelector("#showcase-order");

  if (!showcase || !film || !stage || !title || !description || !price || !unit || !order) return;

  // Let the actual crossfading backdrop show through until content scrolls behind the bar.
  const header = document.querySelector(".site-header");
  let menuOffset;
  function measureHeader() {
    // Include the small gap reserved above anchored sections.
    menuOffset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || header.offsetHeight;
    syncHeader();
  }
  function syncHeader() {
    const bounds = film.getBoundingClientRect();
    const mobile = mobileLayout.matches;
    header.classList.toggle("over-showcase", mobile ? bounds.bottom >= window.innerHeight - 1 : bounds.bottom > menuOffset + 1);
    header.classList.toggle("at-stage-top", bounds.top >= -1);
  }
  window.addEventListener("scroll", syncHeader, { passive: true });
  window.addEventListener("pageshow", measureHeader);
  const headerObserver = new ResizeObserver(measureHeader);
  headerObserver.observe(header);
  headerObserver.observe(film);
  measureHeader();

  const status = document.querySelector("[data-slide-status]");
  const selectors = [...showcase.querySelectorAll("[data-slide]")];
  const steps = showcase.querySelectorAll("[data-slide-step]");
  const scenes = products.map((product) => {
    const root = stage.querySelector(`.stage-scene[data-scene="${product.id}"]`);
    const poster = root?.querySelector(".scene-poster") || null;
    const watermark = root?.querySelector(".stage-watermark") || null;
    const layers = {
      bgA: root?.querySelector('[data-layer="bg-a"]') || null,
      bgB: root?.querySelector('[data-layer="bg-b"]') || null,
      shadow: root?.querySelector('[data-layer="shadow"]') || null,
      base: root?.querySelector('[data-layer="base"]') || null,
      hero: root?.querySelector('[data-layer="hero"]') || null,
      accentA: root?.querySelector('[data-layer="accent-a"]') || null,
      accentB: root?.querySelector('[data-layer="accent-b"]') || null,
    };
    return { product, root, poster, watermark, layers };
  });

  // Track layer & poster image loading for graceful fallback
  for (const scene of scenes) {
    if (!scene.root) continue;
    const layerImgs = [...scene.root.querySelectorAll(".stage-layers img")];
    let failedLayer = false;

    const evaluateLayers = () => {
      if (failedLayer || !layerImgs.length) {
        scene.root.removeAttribute("data-layers-ready");
        return;
      }
      const allLoaded = layerImgs.every((img) => img.complete && img.naturalWidth > 0);
      if (allLoaded) {
        scene.root.dataset.layersReady = "true";
        scene.root.removeAttribute("data-image-error");
      }
    };

    for (const img of layerImgs) {
      img.addEventListener("load", evaluateLayers);
      img.addEventListener("error", () => {
        failedLayer = true;
        scene.root.removeAttribute("data-layers-ready");
      });
    }
    evaluateLayers();

    if (scene.poster) {
      const checkPosterError = () => {
        if (scene.root.dataset.layersReady === "true") return;
        scene.root.dataset.imageError = "true";
      };
      scene.poster.addEventListener("load", () => {
        if (scene.poster.naturalWidth > 0) scene.root.removeAttribute("data-image-error");
      });
      scene.poster.addEventListener("error", checkPosterError);
    }
  }

  const maxIndex = products.length - 1;
  const firstIndex = products.findIndex(({ id }) => id === showcase.dataset.product);
  let currentIndex = firstIndex < 0 ? 0 : firstIndex;
  let timelinePos = currentIndex;
  let manualTweenFrame = 0;
  let scrollFrame = 0;
  let measureFrame = 0;
  let pointerFrame = 0;
  let swipeStart = null;

  // Pointer parallax state (subtle 3D tilt on desktop)
  let pointerTargetX = 0;
  let pointerTargetY = 0;
  let pointerX = 0;
  let pointerY = 0;

  // Programmatic scroll sync state so manual controls and scroll never fight
  let scrollTargetY = null;
  let scrollTargetIndex = null;
  let scrollLockTimer = 0;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function clearManualTween() {
    if (manualTweenFrame) {
      cancelAnimationFrame(manualTweenFrame);
      manualTweenFrame = 0;
    }
  }

  function clearScrollLock() {
    scrollTargetY = null;
    scrollTargetIndex = null;
    clearTimeout(scrollLockTimer);
    scrollLockTimer = 0;
  }

  const showcaseAddBtn = document.querySelector("#showcase-add-cart");

  showcaseAddBtn?.addEventListener("click", () => {
    const active = products[currentIndex];
    if (active && catalogProducts[active.id]) {
      addToCart({ type: "product", id: active.id });
    }
  });

  function syncProductUI(index, { announce = false } = {}) {
    const product = products[index];
    if (!product) return;
    const changed = currentIndex !== index || showcase.dataset.product !== product.id;
    currentIndex = index;
    if (changed || !header.style.getPropertyValue("--scene-color")) {
      header.style.setProperty("--scene-color", `var(--${product.id}-stage)`);
    }

    const hasPublishedPrice = Boolean(catalogProducts[product.id]);

    if (changed || showcaseAddBtn) {
      showcase.dataset.product = product.id;
      title.textContent = product.name;
      description.textContent = product.description;
      price.textContent = product.price;
      unit.textContent = product.unit;
      order.href = orderHref(product);

      if (showcaseAddBtn) {
        showcaseAddBtn.hidden = !hasPublishedPrice;
        order.classList.toggle("button", !hasPublishedPrice);
        order.classList.toggle("button-cream", !hasPublishedPrice);
        order.textContent = hasPublishedPrice ? "Pesan langsung via WhatsApp" : "Tanya harga via WhatsApp";
      }
    }

    for (const selector of selectors) {
      selector.setAttribute("aria-pressed", String(selector.dataset.slide === product.id));
    }
    for (let i = 0; i < scenes.length; i++) {
      const root = scenes[i].root;
      if (!root) continue;
      root.classList.toggle("is-active", i === index);
      root.setAttribute("aria-hidden", String(i !== index));
    }

    if (announce && status) {
      status.textContent = `${product.name}, ${product.price} ${product.unit}`;
    }
  }

  function renderTimeline(t) {
    timelinePos = clamp(t, 0, maxIndex);
    const progress = maxIndex > 0 ? timelinePos / maxIndex : 0;
    showcase.style.setProperty("--story-progress", progress.toFixed(4));

    const motionAllowed = !reducedMotion.matches;
    const px = motionAllowed ? pointerX : 0;
    const py = motionAllowed ? pointerY : 0;

    for (let i = 0; i < scenes.length; i++) {
      const { product, root, poster, watermark, layers } = scenes[i];
      const d = timelinePos - i; // 0 when centered, negative entering, positive exiting
      const absD = Math.abs(d);

      // Continuous backdrop crossfade
      const bgWeight = clamp(1 - absD, 0, 1);
      showcase.style.setProperty(`--bg-${product.id}`, bgWeight.toFixed(4));

      if (!root) continue;

      if (!motionAllowed) {
        root.style.opacity = i === currentIndex ? "1" : "0";
        if (poster) poster.style.transform = "";
        if (watermark) watermark.style.transform = "";
        for (const el of Object.values(layers)) {
          if (el) {
            el.style.transform = "";
            el.style.opacity = "";
          }
        }
        continue;
      }

      // Smooth scene opacity curve
      const rawVis = clamp(1 - absD * 1.38, 0, 1);
      const vis = rawVis * rawVis * (3 - 2 * rawVis);
      root.style.opacity = vis.toFixed(4);

      if (vis <= 0.001) continue;

      // Distinct 3D depth multipliers: background ingredients behind plate, plate midground, lifted hero & foreground ingredients in front
      if (watermark) {
        const wx = -d * 40 - px * 10;
        const wy = -d * 10 - py * 6;
        watermark.style.transform = `translate3d(${wx.toFixed(1)}px, ${wy.toFixed(1)}px, 0)`;
      }

      if (poster) {
        const sx = -d * 72 + px * 10;
        const sy = -d * 20 + py * 6;
        const sc = 1 - absD * 0.12;
        poster.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
      }

      if (layers.bgA) {
        const tx = -d * 52 - px * 18;
        const ty = d * 32 - py * 14;
        const sc = 1.04 - absD * 0.12;
        const rot = -14 - d * 20 + px * 4.5;
        layers.bgA.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      }

      if (layers.bgB) {
        const tx = -d * 40 - px * 15;
        const ty = -d * 38 - py * 12;
        const sc = 1.0 - absD * 0.10;
        const rot = 16 + d * 22 - px * 4.5;
        layers.bgB.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      }

      if (layers.shadow) {
        const tx = -d * 36 + px * 6;
        const ty = -d * 8 + py * 3;
        const sx = 1 - absD * 0.28;
        const sy = 1 - absD * 0.20;
        layers.shadow.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
        layers.shadow.style.opacity = clamp(1 - absD * 1.45, 0, 1).toFixed(3);
      }

      if (layers.base) {
        const tx = -d * 78 + px * 11;
        const ty = -d * 24 + py * 8;
        const sc = 1 - absD * 0.14;
        const rot = -d * 5 + px * 1.5;
        layers.base.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      }

      if (layers.hero) {
        const tx = -d * 126 + px * 22;
        const ty = -d * 68 + py * 15;
        const sc = 1.02 - absD * 0.10;
        const rot = d * 14 + px * 3.5;
        layers.hero.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      }

      if (layers.accentA) {
        const tx = -d * 172 + px * 30;
        const ty = -d * 98 + py * 21;
        const sc = 1.02 - absD * 0.16;
        const rot = -d * 28 - px * 6;
        layers.accentA.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      }

      if (layers.accentB) {
        const tx = -d * 152 + px * 26;
        const ty = d * 76 + py * 18;
        const sc = 1.02 - absD * 0.15;
        const rot = d * 24 + px * 5;
        layers.accentB.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      }
    }
  }

  function getScrollMetrics() {
    const rect = showcase.getBoundingClientRect();
    const filmHeight = film.getBoundingClientRect().height;
    const travel = rect.height - filmHeight;
    const topDocY = window.scrollY + rect.top;
    return { rect, filmHeight, travel, topDocY };
  }

  function readTimeline() {
    if (!showcase.hasAttribute("data-scroll-story")) return;
    const { rect, travel } = getScrollMetrics();
    if (travel <= 0) return;

    const progress = clamp(-rect.top / travel, 0, 1);
    const t = progress * maxIndex;
    renderTimeline(t);

    if (scrollTargetY !== null) {
      if (Math.abs(window.scrollY - scrollTargetY) <= 3) {
        clearScrollLock();
        syncProductUI(Math.round(t));
      } else if (scrollTargetIndex !== null) {
        syncProductUI(scrollTargetIndex);
      }
      return;
    }

    syncProductUI(Math.round(t));
  }

  function tweenToProduct(index, animate) {
    clearManualTween();
    if (!animate || reducedMotion.matches) {
      renderTimeline(index);
      return;
    }

    const start = timelinePos;
    const delta = index - start;
    if (Math.abs(delta) < 0.001) {
      renderTimeline(index);
      return;
    }

    const duration = 480;
    const startTime = performance.now();
    const step = (now) => {
      const elapsed = clamp((now - startTime) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      renderTimeline(start + delta * eased);
      if (elapsed < 1) {
        manualTweenFrame = requestAnimationFrame(step);
      } else {
        manualTweenFrame = 0;
        renderTimeline(index);
      }
    };
    manualTweenFrame = requestAnimationFrame(step);
  }

  function selectProduct(index, { announce = true, animate = true } = {}) {
    const clampedIndex = ((index % products.length) + products.length) % products.length;
    syncProductUI(clampedIndex, { announce });

    if (showcase.hasAttribute("data-scroll-story")) {
      const { travel, topDocY } = getScrollMetrics();
      if (travel > 0) {
        const targetY = Math.round(topDocY + (clampedIndex / maxIndex) * travel);
        // If already at top above showcase and selecting index 0, stay cleanly at top
        if (clampedIndex === 0 && window.scrollY <= topDocY) {
          clearScrollLock();
          renderTimeline(0);
          return;
        }
        clearManualTween();
        scrollTargetY = targetY;
        scrollTargetIndex = clampedIndex;
        clearTimeout(scrollLockTimer);
        scrollLockTimer = setTimeout(() => {
          clearScrollLock();
          readTimeline();
        }, 720);

        window.scrollTo({
          top: targetY,
          behavior: animate && !reducedMotion.matches ? "smooth" : "auto",
        });
        if (!animate || reducedMotion.matches) {
          clearScrollLock();
          renderTimeline(clampedIndex);
        }
        return;
      }
    }

    tweenToProduct(clampedIndex, animate);
  }

  // Controls: prev/next arrows, thumbnails, keyboard, horizontal swipe
  for (const step of steps) {
    step.addEventListener("click", (event) => {
      const amount = Number(step.dataset.slideStep);
      if (amount === -1 || amount === 1) {
        selectProduct(currentIndex + amount, { announce: true, animate: event.detail > 0 || true });
      }
    });
  }

  for (const selector of selectors) {
    selector.addEventListener("click", () => {
      const index = products.findIndex(({ id }) => id === selector.dataset.slide);
      if (index < 0) return;
      selectProduct(index, { announce: true, animate: true });
    });
  }

  showcase.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const focusedSelector = event.target.closest("[data-slide]");
    if (!focusedSelector && !event.target.closest("[data-slide-step]")) return;

    event.preventDefault();
    const focusedIndex = products.findIndex(({ id }) => id === focusedSelector?.dataset.slide);
    const baseIndex = focusedIndex < 0 ? currentIndex : focusedIndex;
    const nextIndex = (baseIndex + (event.key === "ArrowLeft" ? -1 : 1) + products.length) % products.length;
    selectProduct(nextIndex, { announce: true, animate: !reducedMotion.matches });
    if (focusedSelector) {
      selectors.find(({ dataset }) => dataset.slide === products[nextIndex].id)?.focus();
    }
  });

  stage.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary) return;
    if (event.target.closest("a, button")) return;
    swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  stage.addEventListener("pointerup", (event) => {
    if (!swipeStart || swipeStart.id !== event.pointerId) return;
    const deltaX = event.clientX - swipeStart.x;
    const deltaY = event.clientY - swipeStart.y;
    swipeStart = null;

    if (Math.abs(deltaX) >= 42 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      selectProduct(currentIndex + (deltaX < 0 ? 1 : -1), { announce: true, animate: true });
    }
  });
  stage.addEventListener("pointercancel", (event) => {
    if (swipeStart?.id === event.pointerId) swipeStart = null;
  });

  // Subtle 3D pointer parallax on desktop fine pointers
  function stepPointer() {
    pointerX += (pointerTargetX - pointerX) * 0.12;
    pointerY += (pointerTargetY - pointerY) * 0.12;
    renderTimeline(timelinePos);
    if (Math.abs(pointerTargetX - pointerX) > 0.004 || Math.abs(pointerTargetY - pointerY) > 0.004) {
      pointerFrame = requestAnimationFrame(stepPointer);
    } else {
      pointerX = pointerTargetX;
      pointerY = pointerTargetY;
      pointerFrame = 0;
      renderTimeline(timelinePos);
    }
  }

  film.addEventListener("pointermove", (event) => {
    if (reducedMotion.matches || !finePointer.matches || event.pointerType !== "mouse") return;
    const rect = film.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerTargetX = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
    pointerTargetY = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
    if (!pointerFrame) pointerFrame = requestAnimationFrame(stepPointer);
  });

  film.addEventListener("pointerleave", () => {
    pointerTargetX = 0;
    pointerTargetY = 0;
    if (!pointerFrame && !reducedMotion.matches) pointerFrame = requestAnimationFrame(stepPointer);
  });

  // Cancel programmatic scroll lock immediately if user manually scrolls
  window.addEventListener("wheel", clearScrollLock, { passive: true });
  window.addEventListener("touchstart", clearScrollLock, { passive: true });

  window.addEventListener("scroll", () => {
    if (scrollFrame || !showcase.hasAttribute("data-scroll-story")) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      readTimeline();
    });
  }, { passive: true });

  // Smooth scroll animation for "Lewati ke menu" and anchor links
  let skipScrollFrame = 0;
  function cancelSkipScroll() {
    if (skipScrollFrame) {
      cancelAnimationFrame(skipScrollFrame);
      skipScrollFrame = 0;
    }
  }

  window.addEventListener("wheel", cancelSkipScroll, { passive: true });
  window.addEventListener("touchstart", cancelSkipScroll, { passive: true });

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const anchor = event.target.closest("a[href^='#']");
    if (!anchor) return;
    clearScrollLock();
    clearManualTween();
    cancelSkipScroll();

    if (anchor.hasAttribute("data-story-skip")) {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      const headerH = document.querySelector(".site-header")?.getBoundingClientRect().height || 0;
      const endY = Math.max(0, Math.round(window.scrollY + target.getBoundingClientRect().top - headerH - 8));

      if (reducedMotion.matches) {
        window.scrollTo({ top: endY, behavior: "instant" });
        history.pushState(null, "", anchor.getAttribute("href"));
        target.focus({ preventScroll: true });
        return;
      }

      const startY = window.scrollY;
      const dist = endY - startY;
      const duration = Math.min(900, Math.max(480, Math.abs(dist) * 0.28));
      const startTime = performance.now();

      const animateScroll = (now) => {
        const p = clamp((now - startTime) / duration, 0, 1);
        const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        window.scrollTo({ top: Math.round(startY + dist * eased), behavior: "instant" });
        if (p < 1) {
          skipScrollFrame = requestAnimationFrame(animateScroll);
        } else {
          skipScrollFrame = 0;
          history.pushState(null, "", anchor.getAttribute("href"));
          target.focus({ preventScroll: true });
        }
      };
      skipScrollFrame = requestAnimationFrame(animateScroll);
    }
  });

  function measureStory() {
    measureFrame = 0;
    const viewport = document.documentElement.clientHeight;
    if (reducedMotion.matches) {
      clearScrollLock();
      clearManualTween();
      showcase.removeAttribute("data-scroll-story");
      showcase.removeAttribute("data-compact");
      showcase.style.removeProperty("--film-height");
      renderTimeline(currentIndex);
      return;
    }

    // Keep native vertical scrolling on phones
    if (mobileLayout.matches) {
      clearScrollLock();
      showcase.removeAttribute("data-scroll-story");
      showcase.removeAttribute("data-compact");
      showcase.style.removeProperty("--film-height");
      renderTimeline(currentIndex);
      return;
    }

    // Measure natural film height without compact or pinned modes
    showcase.removeAttribute("data-compact");
    showcase.removeAttribute("data-scroll-story");
    const height = Math.ceil(film.getBoundingClientRect().height);

    // If stage cannot fit the viewport, switch to compact mode with manual controls
    if (height > viewport || height <= 0 || viewport < 540) {
      clearScrollLock();
      showcase.removeAttribute("data-scroll-story");
      showcase.setAttribute("data-compact", "");
      showcase.style.removeProperty("--film-height");
      renderTimeline(currentIndex);
      return;
    }

    showcase.style.setProperty("--film-height", `${height}px`);
    showcase.setAttribute("data-scroll-story", "");
    readTimeline();
  }

  function scheduleMeasurement() {
    if (!measureFrame) measureFrame = requestAnimationFrame(measureStory);
  }

  window.addEventListener("hashchange", () => { clearScrollLock(); readTimeline(); });
  window.addEventListener("popstate", () => { clearScrollLock(); readTimeline(); });
  window.addEventListener("pageshow", () => {
    clearScrollLock();
    scheduleMeasurement();
  });
  window.addEventListener("resize", scheduleMeasurement, { passive: true });
  reducedMotion.addEventListener("change", () => {
    clearScrollLock();
    clearManualTween();
    pointerTargetX = 0;
    pointerTargetY = 0;
    pointerX = 0;
    pointerY = 0;
    scheduleMeasurement();
  });

  // Initial state & measurement
  syncProductUI(currentIndex, { announce: false });
  renderTimeline(currentIndex);
  measureStory();
})();
