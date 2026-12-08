(() => {
  const products = [
    {
      id: "nastar",
      name: "Golden Pineapple Nastar",
      photoAlt: "Kue nastar berbentuk nanas di piring keramik dengan satu nastar terbelah memperlihatkan selai nanas",
      description: "Nastar berbentuk nanas dengan selai nanas dan butter Wijsman. Manis untuk dinikmati sendiri atau diberikan sebagai hadiah.",
      price: "Rp150.000",
      unit: "per box",
      themeColor: "#233c29",
    },
    {
      id: "pukis",
      name: "Pukis Wijsman",
      photoAlt: "Pukis Wijsman lembut dengan potongan pukis terangkat, daun pandan, dan potongan cokelat",
      description: "Pukis lembut dengan butter Wijsman dan pilihan rasa, dari cokelat hingga pandan.",
      price: "Rp60.000",
      unit: "isi 6 pcs",
      themeColor: "#5d3530",
    },
    {
      id: "kastengel",
      name: "Kastengel Keju",
      photoAlt: "Kastengel keju gurih dengan taburan keju parut renyah",
      description: "Kue kering gurih berbalut keju parut panggang yang renyah. Pilihan favorit dari Noel Series untuk hampers maupun camilan.",
      price: "Tanya harga",
      unit: "Noel Series",
      themeColor: "#6d4c26",
    },
    {
      id: "kacang",
      name: "Kue Kacang",
      photoAlt: "Kue kacang panggang keemasan yang lumer di mulut",
      description: "Kue kacang klasik dengan aroma kacang sangrai yang harum, gurih, dan lumer di setiap gigitan.",
      price: "Rp135.000",
      unit: "per toples",
      themeColor: "#643e2d",
    },
    {
      id: "salju",
      name: "Putri Salju",
      photoAlt: "Kue putri salju bulan sabit berbalut gula halus lembut",
      description: "Kue bulan sabit lembut berbalut gula halus dingin yang manis dan meleleh di mulut. Favorit dari Merry Series.",
      price: "Tanya harga",
      unit: "Merry Series",
      themeColor: "#4d3c47",
    },
    {
      id: "asinan",
      name: "Asinan Buah Segar",
      photoAlt: "Stoples dan mangkuk asinan buah segar dengan potongan stroberi, mangga, dan delima",
      description: "Potongan buah segar dalam kuah manis, asam, dan segar. Nikmat disajikan dingin.",
      price: "Rp85.000",
      unit: "500 ml",
      themeColor: "#7c3240",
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
    const tier = hamperTiers[tierKey];
    const size = Number(boxSize);
    const box = tier?.boxes?.[size];
    if (!tier || !box || !Array.isArray(cookieIds) || cookieIds.length !== size) return null;

    const validIds = [];
    let noel = 0;
    let merry = 0;
    for (const id of cookieIds) {
      if (typeof id !== "string" || !hamperCookies[id]) return null;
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

  for (const link of document.querySelectorAll("a[data-order-product]")) {
    const product = products.find(({ id }) => id === link.dataset.orderProduct);
    if (product) link.href = orderHref(product);
  }

  function initCart() {
    const openButtons = [...document.querySelectorAll("[data-cart-open]")];
    const countBadges = [...document.querySelectorAll("[data-cart-count]")];
    const drawer = document.querySelector("#cart-drawer");
    const backdrop = document.querySelector("[data-cart-backdrop]");
    const closeBtn = drawer?.querySelector("[data-cart-close]");
    const listEl = drawer?.querySelector("[data-cart-list]");
    const emptyEl = drawer?.querySelector("[data-cart-empty]");
    const summaryCountEl = drawer?.querySelector("[data-cart-summary-count]");
    const fieldsEl = drawer?.querySelector("[data-cart-checkout-fields]");
    const footerEl = drawer?.querySelector("[data-cart-footer]");
    const subtotalEl = drawer?.querySelector("[data-cart-subtotal]");
    const checkoutLink = drawer?.querySelector("[data-cart-checkout]");
    const clearBtn = drawer?.querySelector("[data-cart-clear]");
    const liveEl = drawer?.querySelector("[data-cart-live]");
    const toastEl = document.querySelector("[data-cart-toast]");
    const nameInput = drawer?.querySelector("[data-cart-name]");
    const noteInput = drawer?.querySelector("[data-cart-note]");
    const fulfillmentRadios = drawer ? [...drawer.querySelectorAll('input[name="cart-fulfillment"]')] : [];

    let items = [];
    let lastTrigger = null;
    let toastTimer = 0;

    function clampQty(n) {
      const parsed = Number.parseInt(n, 10);
      if (!Number.isFinite(parsed) || parsed < 1) return 1;
      return Math.min(99, parsed);
    }

    function hydrateItem(raw) {
      if (!raw || typeof raw !== "object") return null;
      const qty = clampQty(raw.qty);
      if (raw.type === "product" && typeof raw.id === "string" && catalogProducts[raw.id]) {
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
        const evald = evaluateHamperConfig(raw.tier, raw.boxSize, raw.cookies);
        if (!evald) return null;
        return {
          key: evald.configKey,
          type: "hamper",
          tier: evald.tierKey,
          boxSize: evald.boxSize,
          cookies: evald.cookies,
          name: `Hampers ${evald.tierLabel} (${evald.boxDesc})`,
          meta: `${evald.mix} · ${evald.summary}`,
          waDetail: `${evald.tierLabel}, ${evald.boxDesc}, ${evald.mix}: ${evald.summary}`,
          unitPrice: evald.unitPrice,
          isCustomNoel: evald.isCustomNoel,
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

    function getFulfillment() {
      return fulfillmentRadios.find((r) => r.checked)?.value || "Ambil sendiri";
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
      lines.push(`Subtotal: ${formatRupiah(getSubtotal())}`);
      lines.push(`Penerimaan: ${getFulfillment()}`);

      const customerName = nameInput?.value.trim() || "";
      const customerNote = noteInput?.value.trim() || "";
      if (customerName) lines.push(`Nama: ${customerName}`);
      if (customerNote) lines.push(`Catatan: ${customerNote}`);

      lines.push("");
      lines.push("Mohon konfirmasi ketersediaan dan total akhirnya ya. Terima kasih!");

      return waHref(lines.join("\n"));
    }

    function announce(message) {
      if (liveEl) liveEl.textContent = message;
      if (!toastEl) return;
      toastEl.textContent = message;
      toastEl.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toastEl.hidden = true;
      }, 2400);
    }

    function syncCheckoutHref() {
      if (checkoutLink) checkoutLink.href = buildCartWhatsAppHref();
    }

    function renderCart() {
      const totalCount = getTotalCount();
      const subtotal = getSubtotal();

      for (const badge of countBadges) badge.textContent = String(totalCount);
      for (const btn of openButtons) {
        btn.setAttribute("aria-label", `Buka keranjang, ${totalCount} item`);
      }

      if (summaryCountEl) summaryCountEl.textContent = `${totalCount} item`;
      if (subtotalEl) subtotalEl.textContent = formatRupiah(subtotal);

      const isEmpty = items.length === 0;
      if (emptyEl) emptyEl.hidden = !isEmpty;
      if (listEl) listEl.hidden = isEmpty;
      if (fieldsEl) fieldsEl.hidden = isEmpty;
      if (footerEl) footerEl.hidden = isEmpty;

      if (listEl) {
        listEl.innerHTML = "";
        for (const item of items) {
          const li = document.createElement("li");
          li.className = "cart-item";
          li.dataset.cartKey = item.key;

          const top = document.createElement("div");
          top.className = "cart-item-top";

          const info = document.createElement("div");
          const titleEl = document.createElement("p");
          titleEl.className = "cart-item-title";
          titleEl.textContent = item.name;
          const metaEl = document.createElement("p");
          metaEl.className = "cart-item-meta";
          metaEl.textContent = `${item.meta} · ${formatRupiah(item.unitPrice)}`;
          info.append(titleEl, metaEl);

          const removeBtn = document.createElement("button");
          removeBtn.type = "button";
          removeBtn.className = "cart-item-remove";
          removeBtn.dataset.cartRemove = item.key;
          removeBtn.textContent = "Hapus";
          removeBtn.setAttribute("aria-label", `Hapus ${item.name} dari keranjang`);

          top.append(info, removeBtn);

          const bottom = document.createElement("div");
          bottom.className = "cart-item-bottom";

          const qtyWrap = document.createElement("div");
          qtyWrap.className = "qty-control";

          const decBtn = document.createElement("button");
          decBtn.type = "button";
          decBtn.dataset.cartDelta = "-1";
          decBtn.dataset.cartItem = item.key;
          decBtn.textContent = "−";
          decBtn.setAttribute("aria-label", `Kurangi jumlah ${item.name}`);

          const qtySpan = document.createElement("span");
          qtySpan.textContent = String(item.qty);
          qtySpan.setAttribute("aria-label", `Jumlah ${item.qty}`);

          const incBtn = document.createElement("button");
          incBtn.type = "button";
          incBtn.dataset.cartDelta = "1";
          incBtn.dataset.cartItem = item.key;
          incBtn.textContent = "+";
          incBtn.setAttribute("aria-label", `Tambah jumlah ${item.name}`);

          qtyWrap.append(decBtn, qtySpan, incBtn);

          const lineTotal = document.createElement("strong");
          lineTotal.className = "cart-line-total";
          lineTotal.textContent = formatRupiah(item.unitPrice * item.qty);

          bottom.append(qtyWrap, lineTotal);
          li.append(top, bottom);
          listEl.appendChild(li);
        }
      }

      syncCheckoutHref();
    }

    function openCart(trigger = null) {
      if (!drawer || !backdrop) return;
      lastTrigger = trigger || document.activeElement;
      drawer.hidden = false;
      backdrop.hidden = false;
      document.body.classList.add("cart-open");
      for (const btn of openButtons) btn.setAttribute("aria-expanded", "true");
      closeBtn?.focus();
    }

    function closeCart() {
      if (!drawer || !backdrop || drawer.hidden) return;
      drawer.hidden = true;
      backdrop.hidden = true;
      document.body.classList.remove("cart-open");
      for (const btn of openButtons) btn.setAttribute("aria-expanded", "false");
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
      lastTrigger = null;
    }

    function addProduct(productId) {
      const hydrated = hydrateItem({ type: "product", id: productId, qty: 1 });
      if (!hydrated) return false;
      const existing = items.find((item) => item.key === hydrated.key);
      if (existing) existing.qty = clampQty(existing.qty + 1);
      else items.push(hydrated);
      saveCart();
      renderCart();
      announce(`${hydrated.name} ditambahkan ke keranjang`);
      return true;
    }

    function addHamper({ tier, boxSize, cookies }) {
      const hydrated = hydrateItem({ type: "hamper", tier, boxSize, cookies, qty: 1 });
      if (!hydrated) return false;
      const existing = items.find((item) => item.key === hydrated.key);
      if (existing) existing.qty = clampQty(existing.qty + 1);
      else items.push(hydrated);
      saveCart();
      renderCart();
      announce(`${hydrated.name} ditambahkan ke keranjang`);
      return true;
    }

    function updateQty(key, delta) {
      const idx = items.findIndex((item) => item.key === key);
      if (idx < 0) return;
      const nextQty = items[idx].qty + delta;
      if (nextQty <= 0) {
        items.splice(idx, 1);
      } else {
        items[idx].qty = clampQty(nextQty);
      }
      saveCart();
      renderCart();
    }

    function removeItem(key) {
      const idx = items.findIndex((item) => item.key === key);
      if (idx < 0) return;
      items.splice(idx, 1);
      saveCart();
      renderCart();
    }

    for (const btn of openButtons) {
      btn.addEventListener("click", () => openCart(btn));
    }
    closeBtn?.addEventListener("click", closeCart);
    backdrop?.addEventListener("click", closeCart);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer && !drawer.hidden) {
        event.preventDefault();
        closeCart();
      }
    });

    listEl?.addEventListener("click", (event) => {
      const deltaBtn = event.target.closest("[data-cart-delta]");
      if (deltaBtn) {
        updateQty(deltaBtn.dataset.cartItem, Number(deltaBtn.dataset.cartDelta));
        return;
      }
      const removeBtn = event.target.closest("[data-cart-remove]");
      if (removeBtn) {
        removeItem(removeBtn.dataset.cartRemove);
      }
    });

    clearBtn?.addEventListener("click", () => {
      items = [];
      saveCart();
      renderCart();
      announce("Keranjang dikosongkan");
    });

    for (const radio of fulfillmentRadios) {
      radio.addEventListener("change", syncCheckoutHref);
    }
    nameInput?.addEventListener("input", syncCheckoutHref);
    noteInput?.addEventListener("input", syncCheckoutHref);

    for (const btn of document.querySelectorAll("[data-add-product]")) {
      btn.addEventListener("click", () => {
        addProduct(btn.dataset.addProduct);
      });
    }

    window.addEventListener("storage", (event) => {
      if (event.key === CART_STORAGE_KEY) {
        loadCart();
        renderCart();
      }
    });

    loadCart();
    renderCart();

    return { addProduct, addHamper, openCart, closeCart };
  }

  const cartApi = initCart();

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
      cartApi.addHamper({ tier: tierKey, boxSize, cookies: [...slots] });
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

  const status = document.querySelector("[data-slide-status]");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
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
      cartApi.addProduct(active.id);
    }
  });

  function syncProductUI(index, { announce = false } = {}) {
    const product = products[index];
    if (!product) return;
    const changed = currentIndex !== index || showcase.dataset.product !== product.id;
    currentIndex = index;

    const hasPublishedPrice = Boolean(catalogProducts[product.id]);

    if (changed || showcaseAddBtn) {
      showcase.dataset.product = product.id;
      title.textContent = product.name;
      description.textContent = product.description;
      price.textContent = product.price;
      unit.textContent = product.unit;
      order.href = orderHref(product);
      if (themeMeta) themeMeta.setAttribute("content", product.themeColor);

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
    const width = window.innerWidth;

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
    if (width <= 700) {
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

  // Keep fixed navbar readable once scrolled past the dark hero showcase
  const siteHeader = document.querySelector(".site-header");
  function syncHeaderBackdrop() {
    if (!siteHeader || !showcase) return;
    const rect = showcase.getBoundingClientRect();
    siteHeader.classList.toggle("is-scrolled", rect.bottom <= 72);
  }
  window.addEventListener("scroll", syncHeaderBackdrop, { passive: true });
  window.addEventListener("resize", syncHeaderBackdrop, { passive: true });
  syncHeaderBackdrop();

  // Initial state & measurement
  syncProductUI(currentIndex, { announce: false });
  renderTimeline(currentIndex);
  measureStory();
})();
