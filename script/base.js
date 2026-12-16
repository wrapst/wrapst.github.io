document.addEventListener("DOMContentLoaded", async function () {
  await Promise.all([
    load("/component/navbar.html", "navbar"),
    load("/component/footer.html", "footer"),
  ]);

  initMenu();
  initNavbarAnimation();
  initSearch();
});

function initMenu() {
  const menuOpen = document.getElementById("menu-open");
  const menuClose = document.getElementById("menu-close");
  const sideMenu = document.getElementById("side-menu");
  const overlay = document.getElementById("menu-overlay");

  if (!menuOpen || !menuClose || !sideMenu || !overlay) {
    return;
  }

  sideMenu.inert = true;

  function openMenu() {
    sideMenu.classList.add("open");
    overlay.classList.add("open");

    sideMenu.inert = false;
    sideMenu.setAttribute("aria-hidden", "false");
    menuOpen.setAttribute("aria-expanded", "true");

    document.body.classList.add("menu-open");
    menuClose.focus();
  }

  function closeMenu({ restoreFocus = false } = {}) {
    const wasOpen = sideMenu.classList.contains("open");

    sideMenu.classList.remove("open");
    overlay.classList.remove("open");

    sideMenu.inert = true;
    sideMenu.setAttribute("aria-hidden", "true");
    menuOpen.setAttribute("aria-expanded", "false");

    document.body.classList.remove("menu-open");

    if (wasOpen && restoreFocus) {
      menuOpen.focus();
    }
  }

  menuOpen.addEventListener("click", openMenu);
  menuClose.addEventListener("click", function () {
    closeMenu({ restoreFocus: true });
  });
  overlay.addEventListener("click", function () {
    closeMenu({ restoreFocus: true });
  });

  sideMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", function () {
      closeMenu();
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && sideMenu.classList.contains("open")) {
      closeMenu({ restoreFocus: true });
    }
  });
}

function initNavbarAnimation() {
  const brand = document.querySelector(".nav-brand");
  if (!brand) return;

  const textEl = brand.querySelector(".logo-text");
  let hasCollapsed = false;
  let timer = null;

  function syncBrandWidth() {
    if (!textEl) return;
    const width = Math.ceil(textEl.scrollWidth);
    if (width > 0) {
      brand.style.setProperty("--brand-text-width", `${width}px`);
    }
  }

  syncBrandWidth();
  document.fonts?.ready?.then(syncBrandWidth);
  window.addEventListener("resize", syncBrandWidth, { passive: true });

  const scheduleReady =
    typeof window.requestAnimationFrame === "function"
      ? window.requestAnimationFrame.bind(window)
      : (cb) => setTimeout(cb, 0);

  scheduleReady(() => {
    brand.classList.add("is-ready");
  });

  function onScroll() {
    if (window.scrollY > 30 && !hasCollapsed) {
      collapseBrand();
    }
  }

  function collapseBrand() {
    if (hasCollapsed) return;
    hasCollapsed = true;

    clearTimeout(timer);
    window.removeEventListener("scroll", onScroll);

    syncBrandWidth();
    brand.classList.add("animating");
    brand.classList.add("collapsed");

    setTimeout(() => {
      brand.classList.remove("animating");
    }, 950);
  }

  // Allow the visitor to view the brand for a moment, then absorb it into the logo
  timer = setTimeout(collapseBrand, 1350);

  // If user scrolls before timer fires, collapse immediately once past threshold
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initSearch() {
  const openBtn = document.getElementById("search-open");
  const dialog = document.getElementById("search-dialog");
  const form = document.getElementById("search-form");
  const input = document.getElementById("search-input");
  const clearBtn = document.getElementById("search-clear");
  const closeBtn = document.getElementById("search-close");
  const resultsEl = document.getElementById("search-results");
  const statusEl = document.getElementById("search-status");
  const categoryButtons = Array.from(
    document.querySelectorAll(".search-categories button[data-search-category]")
  );

  if (
    !openBtn ||
    !dialog ||
    !form ||
    !input ||
    !clearBtn ||
    !closeBtn ||
    !resultsEl ||
    !statusEl
  ) {
    return;
  }

  let currentCategory = "all";
  let activeIndex = -1;
  let renderedLinks = [];
  let indexedArticles = [];
  let indexPromise = null;
  let isIndexing = false;
  let indexError = false;
  let supportsDisplayTransition;

  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) {
      return supportsDisplayTransition;
    }
    if (
      !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
      !document.body
    ) {
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText =
      "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
  }

  async function closeTopLayer(element) {
    if (!element.open || element.hasAttribute("data-closing")) {
      return;
    }

    if (!supportsTopLayerExit()) {
      element.setAttribute("data-closing", "");
      const animations = element.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 350)),
        ]);
      }
      if (!element.hasAttribute("data-closing")) {
        return;
      }
      element.removeAttribute("data-closing");
    }

    element.close();
  }

  dialog.addEventListener("cancel", function (event) {
    event.preventDefault();
    closeTopLayer(dialog);
  });

  dialog.addEventListener("close", function () {
    dialog.removeAttribute("data-closing");
    activeIndex = -1;
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutsideDialog = (event) => {
      const r = dialog.getBoundingClientRect();
      return (
        event.clientX < r.left ||
        event.clientX > r.right ||
        event.clientY < r.top ||
        event.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (event) => {
      pressedOutside = isOutsideDialog(event);
    });
    dialog.addEventListener("pointerup", (event) => {
      if (pressedOutside && isOutsideDialog(event)) {
        closeTopLayer(dialog);
      }
    });
  }

  async function getAllArticleSlugs() {
    if (
      Array.isArray(window.WRAPST_ARTICLES) &&
      window.WRAPST_ARTICLES.length > 0
    ) {
      return window.WRAPST_ARTICLES.slice().reverse();
    }

    const response = await fetch("/sitemap.xml");
    if (!response.ok) {
      throw new Error("Unable to load sitemap.xml");
    }

    const xmlText = await response.text();
    const doc = new DOMParser().parseFromString(xmlText, "application/xml");
    const locs = Array.from(doc.getElementsByTagName("loc"));
    const slugs = [];
    const seen = new Set();

    for (const loc of locs) {
      const match = (loc.textContent || "")
        .trim()
        .match(/\/articles\/([a-z0-9-]+)\/?$/i);
      if (match && !seen.has(match[1])) {
        seen.add(match[1]);
        slugs.push(match[1]);
      }
    }

    return slugs.reverse();
  }

  function buildSearchRecord(article, orderIndex) {
    const textParts = [];
    if (Array.isArray(article.sections)) {
      for (const section of article.sections) {
        if (section.type === "text" && Array.isArray(section.data?.paragraphs)) {
          for (const p of section.data.paragraphs) {
            if (p?.content) {
              textParts.push(p.content);
            }
          }
        } else if (section.type === "quote" && section.data?.content) {
          textParts.push(section.data.content);
        }
      }
    }

    const title = article.title || "";
    const subtitle = article.subtitle || "";
    const category = article.category || "";

    return {
      slug: article.slug,
      url: article.url || `/articles/${article.slug}/`,
      title,
      subtitle,
      category,
      image: article.image || "",
      alt: article.alt || title,
      titleLower: title.toLowerCase(),
      subtitleLower: subtitle.toLowerCase(),
      categoryLower: category.toLowerCase(),
      slugLower: article.slug.toLowerCase(),
      bodyLower: textParts.join(" ").toLowerCase(),
      orderIndex,
    };
  }

  function ensureSearchIndex() {
    if (indexPromise) {
      return indexPromise;
    }

    isIndexing = true;
    indexError = false;
    renderSearchResults();

    indexPromise = (async () => {
      try {
        const slugs = await getAllArticleSlugs();
        const BATCH_SIZE = 10;

        for (let i = 0; i < slugs.length; i += BATCH_SIZE) {
          const batch = slugs.slice(i, i + BATCH_SIZE);
          const loaded = await Promise.all(
            batch.map((slug) => getArticleData(slug))
          );

          for (let j = 0; j < loaded.length; j++) {
            const article = loaded[j];
            if (article) {
              indexedArticles.push(buildSearchRecord(article, i + j));
            }
          }

          if (dialog.open) {
            renderSearchResults();
          }
        }
      } catch (error) {
        console.error("Search index load failed:", error);
        indexError = true;
        indexPromise = null;
      } finally {
        isIndexing = false;
        if (dialog.open) {
          renderSearchResults();
        }
      }
    })();

    return indexPromise;
  }

  function filterAndRankArticles(rawQuery, category) {
    const query = rawQuery.trim().toLowerCase();
    const filtered =
      category === "all"
        ? indexedArticles
        : indexedArticles.filter((item) => item.categoryLower === category);

    if (!query) {
      const limit = category === "all" ? 5 : 12;
      return {
        items: filtered.slice(0, limit),
        total: filtered.length,
        isQuery: false,
      };
    }

    const tokens = query.split(/\s+/).filter(Boolean);
    const scored = [];

    for (const item of filtered) {
      let allMatch = true;
      let score = 0;

      if (item.titleLower.includes(query)) {
        score += 120;
      }

      for (const token of tokens) {
        const inTitle = item.titleLower.includes(token);
        const inCat = item.categoryLower.includes(token);
        const inSub = item.subtitleLower.includes(token);
        const inSlug = item.slugLower.includes(token);
        const inBody = item.bodyLower.includes(token);

        if (!inTitle && !inCat && !inSub && !inSlug && !inBody) {
          allMatch = false;
          break;
        }

        if (inTitle) score += 30;
        if (inCat) score += 20;
        if (inSub) score += 15;
        if (inSlug) score += 10;
        if (inBody) score += 4;
      }

      if (allMatch) {
        scored.push({ item, score });
      }
    }

    scored.sort(
      (a, b) => b.score - a.score || a.item.orderIndex - b.item.orderIndex
    );

    return {
      items: scored.slice(0, 12).map((entry) => entry.item),
      total: scored.length,
      isQuery: true,
    };
  }

  function renderSkeletons(count) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const row = document.createElement("div");
      row.className = "search-skeleton-row";
      row.setAttribute("aria-hidden", "true");

      const left = document.createElement("div");
      left.className = "search-skeleton-left";

      const thumb = document.createElement("div");
      thumb.className = "search-skeleton-thumb search-shimmer";

      const lines = document.createElement("div");
      lines.className = "search-skeleton-lines";

      const title = document.createElement("div");
      title.className = "search-skeleton-title search-shimmer";

      const sub = document.createElement("div");
      sub.className = "search-skeleton-sub search-shimmer";

      const subShort = document.createElement("div");
      subShort.className = "search-skeleton-sub-short search-shimmer";

      lines.append(title, sub, subShort);
      left.append(thumb, lines);

      const cat = document.createElement("div");
      cat.className = "search-skeleton-cat search-shimmer";

      row.append(left, cat);
      frag.appendChild(row);
    }
    return frag;
  }

  function updateActiveResult() {
    renderedLinks.forEach((link, idx) => {
      const isActive = idx === activeIndex;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function renderSearchResults() {
    clearBtn.hidden = input.value.length === 0;
    resultsEl.textContent = "";
    renderedLinks = [];
    activeIndex = -1;

    if (isIndexing && indexedArticles.length === 0) {
      resultsEl.appendChild(renderSkeletons(4));
      statusEl.textContent = "Loading stories...";
      return;
    }

    if (indexError && indexedArticles.length === 0) {
      const empty = document.createElement("div");
      empty.className = "search-empty";

      const msg = document.createElement("p");
      msg.className = "search-empty-title";
      msg.textContent = "Unable to load articles right now.";

      const link = document.createElement("a");
      link.className = "search-empty-link";
      link.href = "/articles/";
      link.textContent = "Browse all articles";

      empty.append(msg, link);
      resultsEl.appendChild(empty);
      statusEl.textContent = "";
      return;
    }

    const { items, total, isQuery } = filterAndRankArticles(
      input.value,
      currentCategory
    );

    if (items.length === 0) {
      const empty = document.createElement("div");
      empty.className = "search-empty";

      const msg = document.createElement("p");
      msg.className = "search-empty-title";
      msg.textContent = isIndexing
        ? "Searching stories..."
        : "No matching articles found.";

      empty.appendChild(msg);

      if (!isIndexing) {
        const link = document.createElement("a");
        link.className = "search-empty-link";
        link.href = "/articles/";
        link.textContent = "Browse all articles";
        empty.appendChild(link);
      }

      resultsEl.appendChild(empty);
      statusEl.textContent = isIndexing ? "Loading index..." : "0 results";
      return;
    }

    if (!isQuery) {
      const label = document.createElement("div");
      label.className = "search-section-label";
      label.textContent =
        currentCategory === "all"
          ? "Latest stories"
          : `Latest in ${items[0].category || currentCategory}`;
      resultsEl.appendChild(label);
    }

    const frag = document.createDocumentFragment();

    for (const item of items) {
      const link = document.createElement("a");
      link.className = "search-result";
      link.href = item.url;

      const left = document.createElement("div");
      left.className = "search-result-left";

      if (item.image) {
        const img = document.createElement("img");
        img.className = "search-result-thumb";
        img.src = `/articles/${item.slug}/${item.image}`;
        img.alt = "";
        img.width = 76;
        img.height = 76;
        img.loading = "lazy";
        img.decoding = "async";
        left.appendChild(img);
      }

      const body = document.createElement("div");
      body.className = "search-result-body";

      const title = document.createElement("span");
      title.className = "search-result-title";
      title.textContent = item.title;

      const subtitle = document.createElement("span");
      subtitle.className = "search-result-subtitle";
      subtitle.textContent = item.subtitle;

      body.append(title, subtitle);
      left.appendChild(body);

      const cat = document.createElement("span");
      cat.className = "search-result-cat";
      cat.textContent = item.category;

      link.append(left, cat);
      frag.appendChild(link);
      renderedLinks.push(link);
    }

    resultsEl.appendChild(frag);

    if (isIndexing) {
      statusEl.textContent = `Searching (${indexedArticles.length} indexed)...`;
    } else if (isQuery) {
      statusEl.textContent =
        total === 1
          ? "1 result"
          : total > items.length
            ? `Showing ${items.length} of ${total} results`
            : `${total} results`;
    } else {
      statusEl.textContent = `${total} stories`;
    }
  }

  function openSearch() {
    const sideMenu = document.getElementById("side-menu");
    if (sideMenu?.classList.contains("open")) {
      sideMenu.classList.remove("open");
      document.getElementById("menu-overlay")?.classList.remove("open");
      sideMenu.inert = true;
      sideMenu.setAttribute("aria-hidden", "true");
      document.getElementById("menu-open")?.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    }

    dialog.removeAttribute("data-closing");
    if (!dialog.open) {
      dialog.showModal();
    }
    ensureSearchIndex();
    renderSearchResults();
    input.focus();
  }

  openBtn.addEventListener("click", openSearch);
  closeBtn.addEventListener("click", function () {
    closeTopLayer(dialog);
  });

  clearBtn.addEventListener("click", function () {
    input.value = "";
    renderSearchResults();
    input.focus();
  });

  input.addEventListener("input", renderSearchResults);

  input.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown" && renderedLinks.length > 0) {
      event.preventDefault();
      activeIndex = (activeIndex + 1) % renderedLinks.length;
      updateActiveResult();
    } else if (event.key === "ArrowUp" && renderedLinks.length > 0) {
      event.preventDefault();
      activeIndex =
        activeIndex <= 0 ? renderedLinks.length - 1 : activeIndex - 1;
      updateActiveResult();
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (event.isComposing || event.keyCode === 229) {
        return;
      }
      const target =
        activeIndex >= 0 ? renderedLinks[activeIndex] : renderedLinks[0];
      if (target) {
        window.location.href = target.href;
      }
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const target =
      activeIndex >= 0 ? renderedLinks[activeIndex] : renderedLinks[0];
    if (target) {
      window.location.href = target.href;
    }
  });

  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      currentCategory = btn.dataset.searchCategory || "all";
      categoryButtons.forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      renderSearchResults();
      input.focus();
    });
  });

  document.addEventListener("keydown", function (event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (dialog.open) {
        closeTopLayer(dialog);
      } else {
        openSearch();
      }
    }
  });
}
