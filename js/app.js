/**
 * Controlador principal del Generador de Nombres con Estilo.
 * Gestiona renderizado en tiempo real, filtros, decoradores, favoritos y tema.
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    FAVORITES: "gnes_favorites_v1",
    THEME: "gnes_theme_v1"
  };

  const CATEGORY_LABELS = {
    elegantes: "Elegante",
    gamer: "Gamer",
    aesthetic: "Aesthetic",
    especiales: "Especial"
  };

  // Estado de la aplicación
  const state = {
    text: "Sofía",
    category: "all",
    search: "",
    decoratorId: "none",
    favorites: loadFavorites(),
    favoritesOpen: false
  };

  // Referencias al DOM
  const els = {
    nameInput: document.getElementById("nameInput"),
    clearBtn: document.getElementById("clearBtn"),
    charCounter: document.getElementById("charCounter"),
    randomBtn: document.getElementById("randomBtn"),
    decoratorOptions: document.getElementById("decoratorOptions"),
    categoryTabs: document.getElementById("categoryTabs"),
    styleSearch: document.getElementById("styleSearch"),
    resultsGrid: document.getElementById("resultsGrid"),
    resultsCount: document.getElementById("resultsCount"),
    emptyState: document.getElementById("emptyState"),
    favoritesToggleBtn: document.getElementById("favoritesToggleBtn"),
    favoritesSection: document.getElementById("favoritesSection"),
    favoritesGrid: document.getElementById("favoritesGrid"),
    favoritesCount: document.getElementById("favoritesCount"),
    clearFavoritesBtn: document.getElementById("clearFavoritesBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeIcon: document.getElementById("themeIcon"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  function loadFavorites() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(state.favorites));
    } catch {
      // Ignorar si el almacenamiento está restringido
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    const theme = saved || (prefersLight ? "light" : "dark");
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    els.themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {
      // Ignorar
    }
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("show");
    }, 2000);
  }

  async function copyToClipboard(text, buttonEl) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.focus();
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }

      if (buttonEl) {
        const prev = buttonEl.textContent;
        buttonEl.textContent = "✓ ¡Copiado!";
        buttonEl.classList.add("copied");
        setTimeout(() => {
          buttonEl.textContent = prev;
          buttonEl.classList.remove("copied");
        }, 1200);
      }
      showToast("¡Nombre copiado al portapapeles!");
    } catch {
      showToast("No se pudo copiar automáticamente. Selecciónalo manualmente.");
    }
  }

  function getActiveDecorator() {
    return DECORATORS.find((d) => d.id === state.decoratorId) || DECORATORS[0];
  }

  function formatStyledName(style, rawText) {
    const cleanText = rawText.trim() || "Tu Nombre";
    const transformed = style.transform(cleanText);
    const dec = getActiveDecorator();
    if (dec.id === "none") return transformed;
    return `${dec.left}${transformed}${dec.right}`;
  }

  function toggleFavorite(styledText, styleName) {
    const idx = state.favorites.findIndex((item) => item.text === styledText);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      showToast("Eliminado de favoritos");
    } else {
      state.favorites.unshift({ text: styledText, styleName });
      if (state.favorites.length > 50) state.favorites.pop();
      showToast("Guardado en favoritos ★");
    }
    saveFavorites();
    renderFavorites();
    renderResults();
  }

  function createStyleCard({ title, categoryLabel, outputText }) {
    const isFav = state.favorites.some((item) => item.text === outputText);

    const card = document.createElement("article");
    card.className = "style-card";

    const top = document.createElement("div");
    top.className = "card-top";

    const nameEl = document.createElement("span");
    nameEl.className = "style-name";
    nameEl.textContent = title;

    const pill = document.createElement("span");
    pill.className = "style-category-pill";
    pill.textContent = categoryLabel;

    top.append(nameEl, pill);

    const preview = document.createElement("div");
    preview.className = "style-preview";
    preview.textContent = outputText;
    preview.title = "Haz clic para copiar";
    preview.addEventListener("click", () => copyToClipboard(outputText, copyBtn));

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "copy-btn";
    copyBtn.textContent = "Copiar";
    copyBtn.addEventListener("click", () => copyToClipboard(outputText, copyBtn));

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.className = `fav-btn ${isFav ? "is-fav" : ""}`;
    favBtn.setAttribute("aria-label", isFav ? "Quitar de favoritos" : "Guardar en favoritos");
    favBtn.title = isFav ? "Quitar de favoritos" : "Guardar en favoritos";
    favBtn.textContent = isFav ? "★" : "☆";
    favBtn.addEventListener("click", () => toggleFavorite(outputText, title));

    actions.append(copyBtn, favBtn);
    card.append(top, preview, actions);
    return card;
  }

  function renderDecorators() {
    els.decoratorOptions.innerHTML = "";
    DECORATORS.forEach((dec) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `dec-btn ${dec.id === state.decoratorId ? "active" : ""}`;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(dec.id === state.decoratorId));
      btn.textContent = dec.label;
      btn.addEventListener("click", () => {
        state.decoratorId = dec.id;
        renderDecorators();
        renderResults();
      });
      els.decoratorOptions.appendChild(btn);
    });
  }

  function renderResults() {
    const query = state.search.trim().toLowerCase();
    const filtered = FONT_STYLES.filter((style) => {
      const matchesCat = state.category === "all" || style.category === state.category;
      const matchesQuery = !query || style.name.toLowerCase().includes(query) || style.category.includes(query);
      return matchesCat && matchesQuery;
    });

    els.resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "estilo" : "estilos"}`;
    els.resultsGrid.innerHTML = "";

    if (filtered.length === 0) {
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");
    const frag = document.createDocumentFragment();
    filtered.forEach((style) => {
      const outputText = formatStyledName(style, state.text);
      frag.appendChild(
        createStyleCard({
          title: style.name,
          categoryLabel: CATEGORY_LABELS[style.category] || style.category,
          outputText
        })
      );
    });
    els.resultsGrid.appendChild(frag);
  }

  function renderFavorites() {
    els.favoritesCount.textContent = String(state.favorites.length);
    els.favoritesGrid.innerHTML = "";

    if (state.favorites.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "Aún no tienes favoritos. Pulsa ☆ en cualquier estilo para guardarlo aquí.";
      els.favoritesGrid.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    state.favorites.forEach((item) => {
      frag.appendChild(
        createStyleCard({
          title: item.styleName,
          categoryLabel: "Favorito",
          outputText: item.text
        })
      );
    });
    els.favoritesGrid.appendChild(frag);
  }

  function updateCounter() {
    els.charCounter.textContent = `${els.nameInput.value.length} / ${els.nameInput.maxLength}`;
  }

  function bindEvents() {
    els.nameInput.addEventListener("input", (e) => {
      state.text = e.target.value;
      updateCounter();
      renderResults();
    });

    els.clearBtn.addEventListener("click", () => {
      els.nameInput.value = "";
      state.text = "";
      updateCounter();
      renderResults();
      els.nameInput.focus();
    });

    document.querySelectorAll(".chip[data-sample]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const sample = chip.getAttribute("data-sample");
        els.nameInput.value = sample;
        state.text = sample;
        updateCounter();
        renderResults();
      });
    });

    els.randomBtn.addEventListener("click", () => {
      const randomName = RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)];
      const randomDec = DECORATORS[Math.floor(Math.random() * DECORATORS.length)];
      els.nameInput.value = randomName;
      state.text = randomName;
      state.decoratorId = randomDec.id;
      updateCounter();
      renderDecorators();
      renderResults();
      showToast(`Combinación aleatoria: ${randomName}`);
    });

    els.categoryTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".tab");
      if (!tab) return;
      state.category = tab.getAttribute("data-category");
      els.categoryTabs.querySelectorAll(".tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderResults();
    });

    els.styleSearch.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderResults();
    });

    els.favoritesToggleBtn.addEventListener("click", () => {
      state.favoritesOpen = !state.favoritesOpen;
      els.favoritesSection.classList.toggle("hidden", !state.favoritesOpen);
      els.favoritesToggleBtn.setAttribute("aria-expanded", String(state.favoritesOpen));
    });

    els.clearFavoritesBtn.addEventListener("click", () => {
      state.favorites = [];
      saveFavorites();
      renderFavorites();
      renderResults();
      showToast("Favoritos eliminados");
    });

    els.themeToggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  // Inicialización
  initTheme();
  updateCounter();
  renderDecorators();
  renderFavorites();
  renderResults();
  bindEvents();
})();
