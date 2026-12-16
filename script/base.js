document.addEventListener("DOMContentLoaded", async function () {
  await Promise.all([
    load("/component/navbar.html", "navbar"),
    load("/component/footer.html", "footer"),
  ]);

  initMenu();
  initNavbarAnimation();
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

  let hasCollapsed = false;
  let timer = null;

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

    brand.classList.add("animating");
    brand.classList.add("collapsed");

    setTimeout(() => {
      brand.classList.remove("animating");
    }, 1400);
  }

  // Allow the visitor to view the brand for a moment, then absorb it into the logo
  timer = setTimeout(collapseBrand, 1400);

  // If user scrolls before timer fires, collapse immediately once past threshold
  window.addEventListener("scroll", onScroll, { passive: true });
}
