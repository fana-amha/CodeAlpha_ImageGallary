const GALLERY_ITEMS = [
  {
    id: "alpine-dawn",
    title: "Alpine Dawn Mist",
    category: "nature",
    description: "Misty pine ridges bathed in golden sunrise light above low valley clouds.",
    src: "images/alpine-dawn.jpg",
    alt: "Misty pine mountains at golden sunrise with light breaking through valley clouds",
    featured: true,
  },
  {
    id: "timber-pavilion",
    title: "Timber & Still Water",
    category: "architecture",
    description: "Minimalist concrete and warm timber pavilion mirrored in a calm dusk pool.",
    src: "images/timber-pavilion.jpg",
    alt: "Modern concrete and timber pavilion beside a calm reflecting pool at dusk",
    featured: false,
  },
  {
    id: "terrace-reflection",
    title: "Blue Terrace Reflection",
    category: "urban",
    description: "Sunlit rooftop mirror framing sky, potted greenery, and the distant city hillside.",
    src: "images/terrace-reflection.jpg",
    alt: "Sunlit rooftop terrace reflection with green foliage and bright blue sky",
    featured: false,
    objectPosition: "50% 22%",
  },
  {
    id: "ceramic-shadows",
    title: "Travertine & Clay",
    category: "minimal",
    description: "Handcrafted ceramic vessels casting crisp afternoon geometry across stone.",
    src: "images/ceramic-shadows.jpg",
    alt: "Minimalist ceramic vases on a sunlit travertine table with geometric shadows",
    featured: false,
  },
  {
    id: "lantern-alley",
    title: "Lanterns After Rain",
    category: "urban",
    description: "Warm paper lantern reflections shimmering across wet nighttime cobblestones.",
    src: "images/lantern-alley.jpg",
    alt: "Quiet rainy cobblestone alley at night lit by warm glowing lanterns",
    featured: false,
  },
  {
    id: "museum-atrium",
    title: "Limestone Spiral",
    category: "architecture",
    description: "Sweeping curved atrium bathed in natural overhead skylight and quiet shadows.",
    src: "images/museum-atrium.jpg",
    alt: "Spiral limestone museum atrium illuminated by natural skylight",
    featured: false,
  },
  {
    id: "basalt-coast",
    title: "Basalt Tide",
    category: "nature",
    description: "Turquoise ocean swells meeting dark volcanic sea cliffs under morning clouds.",
    src: "images/basalt-coast.jpg",
    alt: "Turquoise ocean waves crashing gently against dark basalt sea cliffs",
    featured: false,
  },
];

const state = {
  category: "all",
  tone: "original",
  search: "",
  filteredItems: [...GALLERY_ITEMS],
  activeIndex: -1,
  isZoomed: false,
  autoplayTimer: null,
  lastTrigger: null,
  touchStartX: 0,
};

const dom = {
  galleryGrid: document.getElementById("galleryGrid"),
  galleryCount: document.getElementById("galleryCount"),
  emptyState: document.getElementById("emptyState"),
  searchInput: document.getElementById("searchInput"),
  categoryButtons: Array.from(document.querySelectorAll("#categoryFilters .filter-pill")),
  toneButtons: Array.from(document.querySelectorAll("#toneFilters .tone-pill")),
  lightboxToneButtons: Array.from(document.querySelectorAll("#lightboxTones .lb-tone-btn")),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  lightbox: document.getElementById("lightbox"),
  lightboxImage: document.getElementById("lightboxImage"),
  lightboxTitle: document.getElementById("lightboxTitle"),
  lightboxCategory: document.getElementById("lightboxCategory"),
  lightboxDesc: document.getElementById("lightboxDesc"),
  lightboxCounter: document.getElementById("lightboxCounter"),
  lightboxThumbs: document.getElementById("lightboxThumbs"),
  prevBtn: document.getElementById("prevBtn"),
  nextBtn: document.getElementById("nextBtn"),
  closeLightboxBtn: document.getElementById("closeLightboxBtn"),
  zoomToggleBtn: document.getElementById("zoomToggleBtn"),
  autoplayBtn: document.getElementById("autoplayBtn"),
  autoplayIcon: document.getElementById("autoplayIcon"),
};

function formatCategory(category) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

function getFilteredItems() {
  const query = state.search.trim().toLowerCase();
  return GALLERY_ITEMS.filter((item) => {
    const matchesCategory = state.category === "all" || item.category === state.category;
    const matchesQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });
}

function renderGallery() {
  state.filteredItems = getFilteredItems();
  const total = GALLERY_ITEMS.length;
  const visible = state.filteredItems.length;

  dom.galleryCount.textContent = `Showing ${visible} of ${total} frames`;
  dom.galleryGrid.innerHTML = "";
  dom.emptyState.hidden = visible > 0;

  if (visible === 0) {
    return;
  }

  const fragment = document.createDocumentFragment();

  state.filteredItems.forEach((item, index) => {
    const card = document.createElement("article");
    const shouldFeature = item.featured && state.category === "all" && !state.search.trim();
    card.className = shouldFeature ? "gallery-card is-featured" : "gallery-card";
    card.style.animationDelay = `${index * 45}ms`;

    const imgStyle = item.objectPosition ? `style="object-position: ${item.objectPosition};"` : "";

    card.innerHTML = `
      <button type="button" class="card-trigger" data-index="${index}" aria-label="View ${item.title} in lightbox">
        <img class="card-image" src="${item.src}" alt="${item.alt}" loading="lazy" ${imgStyle} />
        <div class="card-overlay">
          <div class="card-top-row">
            <span class="card-badge">${formatCategory(item.category)}</span>
            <span class="card-expand-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <polyline points="15 3 21 3 21 9"></polyline>
                <polyline points="9 21 3 21 3 15"></polyline>
                <line x1="21" y1="3" x2="14" y2="10"></line>
                <line x1="3" y1="21" x2="10" y2="14"></line>
              </svg>
            </span>
          </div>
          <div class="card-bottom-row">
            <h2 class="card-title">${item.title}</h2>
            <p class="card-subtitle">${item.description}</p>
          </div>
        </div>
      </button>
    `;

    fragment.appendChild(card);
  });

  dom.galleryGrid.appendChild(fragment);
}

function setTone(tone) {
  state.tone = tone;
  dom.galleryGrid.setAttribute("data-tone", tone);
  dom.lightboxImage.setAttribute("data-tone", tone);

  [...dom.toneButtons, ...dom.lightboxToneButtons].forEach((btn) => {
    const active = btn.dataset.tone === tone;
    btn.classList.toggle("is-active", active);
    if (btn.hasAttribute("aria-pressed")) {
      btn.setAttribute("aria-pressed", String(active));
    }
  });
}

function setCategory(category) {
  state.category = category;
  dom.categoryButtons.forEach((btn) => {
    const active = btn.dataset.category === category;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  renderGallery();
}

function renderLightboxThumbs() {
  dom.lightboxThumbs.innerHTML = "";
  const fragment = document.createDocumentFragment();

  state.filteredItems.forEach((item, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = index === state.activeIndex ? "thumb-btn is-active" : "thumb-btn";
    btn.setAttribute("aria-label", `Jump to ${item.title}`);
    btn.dataset.index = String(index);
    btn.innerHTML = `<img src="${item.src}" alt="" />`;
    fragment.appendChild(btn);
  });

  dom.lightboxThumbs.appendChild(fragment);
}

function updateLightboxImage(withTransition = true) {
  const item = state.filteredItems[state.activeIndex];
  if (!item) return;

  const applyContent = () => {
    dom.lightboxImage.src = item.src;
    dom.lightboxImage.alt = item.alt;
    dom.lightboxTitle.textContent = item.title;
    dom.lightboxCategory.textContent = formatCategory(item.category);
    dom.lightboxDesc.textContent = item.description;
    dom.lightboxCounter.textContent = `${state.activeIndex + 1} / ${state.filteredItems.length}`;
    dom.lightboxImage.classList.remove("is-switching");
  };

  setZoom(false);

  if (withTransition) {
    dom.lightboxImage.classList.add("is-switching");
    window.setTimeout(applyContent, 130);
  } else {
    applyContent();
  }

  const thumbButtons = dom.lightboxThumbs.querySelectorAll(".thumb-btn");
  thumbButtons.forEach((btn, idx) => {
    const isActive = idx === state.activeIndex;
    btn.classList.toggle("is-active", isActive);
    if (isActive) {
      btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  });
}

function openLightbox(index, triggerEl = null) {
  if (!state.filteredItems.length) return;
  state.lastTrigger = triggerEl;
  state.activeIndex = index;

  renderLightboxThumbs();
  updateLightboxImage(false);

  dom.lightbox.classList.add("is-open");
  dom.lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  dom.closeLightboxBtn.focus();
}

function closeLightbox() {
  stopAutoplay();
  setZoom(false);
  dom.lightbox.classList.remove("is-open");
  dom.lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");

  if (state.lastTrigger && typeof state.lastTrigger.focus === "function") {
    state.lastTrigger.focus();
  }
}

function navigateLightbox(delta) {
  const total = state.filteredItems.length;
  if (total <= 1) return;
  state.activeIndex = (state.activeIndex + delta + total) % total;
  updateLightboxImage(true);
}

function setZoom(zoomed) {
  state.isZoomed = zoomed;
  dom.lightboxImage.classList.toggle("is-zoomed", zoomed);
  dom.zoomToggleBtn.setAttribute("aria-pressed", String(zoomed));
}

function stopAutoplay() {
  if (state.autoplayTimer) {
    window.clearInterval(state.autoplayTimer);
    state.autoplayTimer = null;
  }
  dom.autoplayBtn.setAttribute("aria-pressed", "false");
  dom.autoplayIcon.innerHTML = `<polygon points="7 5 19 12 7 19 7 5" />`;
}

function toggleAutoplay() {
  if (state.autoplayTimer) {
    stopAutoplay();
    return;
  }
  dom.autoplayBtn.setAttribute("aria-pressed", "true");
  dom.autoplayIcon.innerHTML = `<rect x="6" y="5" width="4" height="14"></rect><rect x="14" y="5" width="4" height="14"></rect>`;
  state.autoplayTimer = window.setInterval(() => {
    navigateLightbox(1);
  }, 3500);
}

// Event Listeners
dom.galleryGrid.addEventListener("click", (event) => {
  const trigger = event.target.closest(".card-trigger");
  if (!trigger) return;
  const index = Number(trigger.dataset.index);
  openLightbox(index, trigger);
});

dom.categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => setCategory(btn.dataset.category));
});

[...dom.toneButtons, ...dom.lightboxToneButtons].forEach((btn) => {
  btn.addEventListener("click", () => setTone(btn.dataset.tone));
});

dom.searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderGallery();
});

dom.resetFiltersBtn.addEventListener("click", () => {
  state.search = "";
  dom.searchInput.value = "";
  setTone("original");
  setCategory("all");
});

dom.prevBtn.addEventListener("click", () => {
  stopAutoplay();
  navigateLightbox(-1);
});

dom.nextBtn.addEventListener("click", () => {
  stopAutoplay();
  navigateLightbox(1);
});

dom.closeLightboxBtn.addEventListener("click", closeLightbox);

dom.lightbox.addEventListener("click", (event) => {
  if (event.target.dataset.close === "true") {
    closeLightbox();
  }
});

dom.lightboxThumbs.addEventListener("click", (event) => {
  const btn = event.target.closest(".thumb-btn");
  if (!btn) return;
  stopAutoplay();
  state.activeIndex = Number(btn.dataset.index);
  updateLightboxImage(true);
});

dom.zoomToggleBtn.addEventListener("click", () => setZoom(!state.isZoomed));
dom.lightboxImage.addEventListener("click", () => setZoom(!state.isZoomed));
dom.autoplayBtn.addEventListener("click", toggleAutoplay);

// Touch swipe support inside lightbox
dom.lightbox.addEventListener(
  "touchstart",
  (event) => {
    state.touchStartX = event.changedTouches[0].clientX;
  },
  { passive: true }
);

dom.lightbox.addEventListener(
  "touchend",
  (event) => {
    if (!dom.lightbox.classList.contains("is-open")) return;
    const deltaX = event.changedTouches[0].clientX - state.touchStartX;
    if (Math.abs(deltaX) > 45) {
      stopAutoplay();
      navigateLightbox(deltaX > 0 ? -1 : 1);
    }
  },
  { passive: true }
);

// Keyboard navigation
document.addEventListener("keydown", (event) => {
  if (!dom.lightbox.classList.contains("is-open")) return;

  switch (event.key) {
    case "Escape":
      closeLightbox();
      break;
    case "ArrowLeft":
      event.preventDefault();
      stopAutoplay();
      navigateLightbox(-1);
      break;
    case "ArrowRight":
      event.preventDefault();
      stopAutoplay();
      navigateLightbox(1);
      break;
    case "z":
    case "Z":
      setZoom(!state.isZoomed);
      break;
    case " ":
      event.preventDefault();
      toggleAutoplay();
      break;
    default:
      break;
  }
});

// Initialize
renderGallery();
