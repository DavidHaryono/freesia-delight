(() => {
  const products = [
    {
      id: "nastar",
      name: "Golden Pineapple Nastar",
      photoAlt: "Kue nastar berbentuk nanas di piring keramik",
      description: "Nastar berbentuk nanas dengan selai nanas dan butter Wijsman. Manis untuk dinikmati sendiri atau diberikan sebagai hadiah.",
      price: "Rp150.000",
      unit: "per box",
    },
    {
      id: "pukis",
      name: "Pukis Wijsman",
      photoAlt: "Kue pukis dengan aneka taburan",
      description: "Pukis lembut dengan butter Wijsman dan pilihan rasa, dari cokelat hingga pandan.",
      price: "Rp60.000",
      unit: "isi 6 pcs",
    },
    {
      id: "asinan",
      name: "Asinan Buah Segar",
      photoAlt: "Potongan buah dalam kuah asinan",
      description: "Potongan buah segar dalam kuah manis, asam, dan segar. Nikmat disajikan dingin.",
      price: "Rp85.000",
      unit: "500 ml",
    },
  ];

  function orderHref(product) {
    const message = `Halo Freesia Delight! Apakah ${product.name} tersedia untuk Sabtu mendatang? Saya ingin memesan. Terima kasih.`;
    return `https://wa.me/6285293468000?text=${encodeURIComponent(message)}`;
  }

  for (const link of document.querySelectorAll("a[data-order-product]")) {
    const product = products.find(({ id }) => id === link.dataset.orderProduct);
    if (product) link.href = orderHref(product);
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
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
  const stage = document.querySelector("#showcase-image");
  const photo = document.querySelector("#showcase-photo");
  const title = document.querySelector("#showcase-title");
  const description = document.querySelector("#showcase-description");
  const price = document.querySelector("#showcase-price");
  const unit = document.querySelector("#showcase-unit");
  const order = document.querySelector("#showcase-order");

  if (!showcase || !stage || !photo || !title || !description || !price || !unit || !order) return;

  const status = document.querySelector("[data-slide-status]");
  const selectors = [...showcase.querySelectorAll("[data-slide]")];
  const steps = showcase.querySelectorAll("[data-slide-step]");
  const firstIndex = products.findIndex(({ id }) => id === showcase.dataset.product);
  let currentIndex = firstIndex < 0 ? 0 : firstIndex;
  let animations = [];
  let outgoingPhoto = null;
  let swipeStart = null;

  function clearTransition() {
    for (const animation of animations) animation.cancel();
    animations = [];
    outgoingPhoto?.remove();
    outgoingPhoto = null;
  }

  function setProduct(index, { announce = true, direction = 0 } = {}) {
    const product = products[index];
    currentIndex = index;
    clearTransition();

    const move = direction && !reducedMotion.matches && typeof photo.animate === "function";
    if (move && photo.naturalWidth > 0) {
      outgoingPhoto = photo.cloneNode(false);
      outgoingPhoto.removeAttribute("id");
      outgoingPhoto.removeAttribute("fetchpriority");
      outgoingPhoto.alt = "";
      outgoingPhoto.setAttribute("aria-hidden", "true");
      photo.before(outgoingPhoto);
    }

    showcase.dataset.product = product.id;
    title.textContent = product.name;
    description.textContent = product.description;
    price.textContent = product.price;
    unit.textContent = product.unit;
    order.href = orderHref(product);
    photo.alt = product.photoAlt;

    const src = `assets/hero-${product.id}.webp`;
    if (photo.getAttribute("src") !== src) photo.src = src;

    for (const selector of selectors) {
      selector.setAttribute("aria-pressed", String(selector.dataset.slide === product.id));
    }
    if (announce && status) status.textContent = `${product.name}, ${product.price} ${product.unit}`;

    if (!move) return;

    const timing = { duration: 560, easing: "cubic-bezier(.22,.72,.23,1)" };
    const crop = direction > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
    const previousPhoto = outgoingPhoto;
    const wipe = photo.animate([
      { clipPath: crop, scale: "1.085" },
      { clipPath: "inset(0 0 0 0)", scale: "1" },
    ], timing);
    wipe.addEventListener("finish", () => {
      previousPhoto?.remove();
      if (outgoingPhoto === previousPhoto) outgoingPhoto = null;
    }, { once: true });
    animations.push(wipe);

    for (const [i, element] of [title, description, price.parentElement, order].entries()) {
      animations.push(element.animate([
        { opacity: 0, translate: "0 16px" },
        { opacity: 1, translate: "0 0" },
      ], { ...timing, duration: 430, delay: i * 38, fill: "backwards" }));
    }
  }

  function stepProduct(step, motion = false, fromIndex = currentIndex) {
    const nextIndex = (fromIndex + step + products.length) % products.length;
    setProduct(nextIndex, { direction: motion ? step : 0 });
  }

  for (const step of steps) {
    step.addEventListener("click", (event) => {
      const amount = Number(step.dataset.slideStep);
      if (amount === -1 || amount === 1) stepProduct(amount, event.detail > 0);
    });
  }

  for (const selector of selectors) {
    selector.addEventListener("click", (event) => {
      const index = products.findIndex(({ id }) => id === selector.dataset.slide);
      if (index < 0 || index === currentIndex) return;
      const direction = event.detail > 0 ? Math.sign(index - currentIndex) : 0;
      setProduct(index, { direction });
    });
  }

  showcase.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const focusedSelector = event.target.closest("[data-slide]");
    if (!focusedSelector && !event.target.closest("[data-slide-step]")) return;

    event.preventDefault();
    const focusedIndex = products.findIndex(({ id }) => id === focusedSelector?.dataset.slide);
    stepProduct(event.key === "ArrowLeft" ? -1 : 1, false, focusedIndex < 0 ? currentIndex : focusedIndex);
    if (focusedSelector) {
      selectors.find(({ dataset }) => dataset.slide === products[currentIndex].id)?.focus();
    }
  });

  stage.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.pointerType === "mouse") return;
    if (event.target.closest("a, button")) return;
    swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  stage.addEventListener("pointerup", (event) => {
    if (!swipeStart || swipeStart.id !== event.pointerId) return;
    const deltaX = event.clientX - swipeStart.x;
    const deltaY = event.clientY - swipeStart.y;
    swipeStart = null;

    if (Math.abs(deltaX) >= 42 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      stepProduct(deltaX < 0 ? 1 : -1, true);
    }
  });
  stage.addEventListener("pointercancel", (event) => {
    if (swipeStart?.id === event.pointerId) swipeStart = null;
  });

  setProduct(currentIndex, { announce: false });

  for (const { id } of products) {
    if (id === products[currentIndex].id) continue;
    const preview = new Image();
    preview.fetchPriority = "low";
    preview.src = `assets/hero-${id}.webp`;
  }

  const film = showcase.querySelector(".showcase-film");
  if (!film) return;

  let boundary = 0;
  let scrollFrame = 0;
  let measureFrame = 0;
  let anchorTimer = 0;

  function readStory(resync = false) {
    if (!showcase.hasAttribute("data-scroll-story")) return;
    const rect = showcase.getBoundingClientRect();
    const travel = rect.height - film.getBoundingClientRect().height;
    if (travel <= 0) return;

    const progress = Math.min(1, Math.max(0, -rect.top / travel));
    const nextBoundary = Math.min(products.length - 1, Math.floor(progress * products.length));
    const crossed = nextBoundary - boundary;
    boundary = nextBoundary;
    showcase.style.setProperty("--story-progress", progress.toFixed(4));
    const shift = 10 * Math.sin(progress * products.length * 2 * Math.PI);
    showcase.style.setProperty("--story-shift", `${shift.toFixed(2)}px`);

    if (crossed && !resync && !anchorTimer) {
      const index = (currentIndex + crossed + products.length) % products.length;
      setProduct(index, { announce: false, direction: Math.sign(crossed) });
    }
  }

  function measureStory() {
    measureFrame = 0;
    const height = Math.ceil(film.getBoundingClientRect().height);
    const viewport = document.documentElement.clientHeight;
    if (reducedMotion.matches || height > viewport || height <= 0 || viewport <= 0) {
      showcase.removeAttribute("data-scroll-story");
      showcase.style.removeProperty("--film-height");
      showcase.style.removeProperty("--story-progress");
      showcase.style.removeProperty("--story-shift");
      return;
    }

    showcase.style.setProperty("--film-height", `${height}px`);
    showcase.setAttribute("data-scroll-story", "");
    readStory(true);
  }

  function scheduleMeasurement() {
    if (!measureFrame) measureFrame = requestAnimationFrame(measureStory);
  }

  function settleAnchor() {
    clearTimeout(anchorTimer);
    anchorTimer = setTimeout(() => {
      anchorTimer = 0;
      readStory(true);
    }, 180);
  }

  window.addEventListener("scroll", () => {
    if (anchorTimer) settleAnchor();
    if (scrollFrame || !showcase.hasAttribute("data-scroll-story")) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      readStory();
    });
  }, { passive: true });

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!event.target.closest("a[href^='#']")) return;
    clearTransition();
    settleAnchor();
  });

  window.addEventListener("hashchange", settleAnchor);
  window.addEventListener("popstate", settleAnchor);
  window.addEventListener("pageshow", () => {
    settleAnchor();
    scheduleMeasurement();
  });
  window.addEventListener("resize", scheduleMeasurement, { passive: true });
  reducedMotion.addEventListener("change", () => {
    clearTransition();
    scheduleMeasurement();
  });
  if ("ResizeObserver" in window) new ResizeObserver(scheduleMeasurement).observe(film);
  measureStory();
})();
