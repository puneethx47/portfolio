(() => {
  "use strict";

  const menu = document.querySelector("#nav-menu");
  const menuButton = document.querySelector(".menu-toggle");
  const mobile = matchMedia("(max-width: 940px)");
  const links = [...menu.querySelectorAll("a")];
  const sections = links.map(link => document.querySelector(link.hash));
  const header = document.querySelector(".site-header");

  function setMenu(open) {
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  menuButton.addEventListener("click", () => {
    setMenu(menuButton.getAttribute("aria-expanded") !== "true");
  });
  menu.addEventListener("click", event => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuButton.focus();
    }
  });
  function dismissOutside(event) {
    if (!header.contains(event.target)) setMenu(false);
  }
  document.addEventListener("click", dismissOutside);
  document.addEventListener("focusin", dismissOutside);

  function updatePanels() {
    setMenu(false);
    document.querySelectorAll(".architecture").forEach(panel => {
      panel.open = !mobile.matches;
    });
  }
  updatePanels();
  mobile.addEventListener("change", updatePanels);

  let activeLink;
  let scheduled = false;
  function highlightSection() {
    scheduled = false;
    const marker = Math.max(header.offsetHeight + 24, innerHeight * .29);
    const atBottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const selected = sections.findLastIndex(section => section.getBoundingClientRect().top <= marker);
    const link = atBottom ? links.at(-1) : links[selected];
    if (activeLink === link) return;
    activeLink?.removeAttribute("aria-current");
    link?.setAttribute("aria-current", "location");
    activeLink = link;
  }
  function scheduleHighlight() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(highlightSection);
  }
  window.addEventListener("scroll", scheduleHighlight, { passive: true });
  window.addEventListener("resize", scheduleHighlight);
  window.addEventListener("pageshow", scheduleHighlight);
  highlightSection();

  const more = document.querySelector("#more-projects");
  const toggle = document.querySelector("#more-toggle");
  more.hidden = true;
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    more.hidden = !more.hidden;
    toggle.setAttribute("aria-expanded", String(!more.hidden));
    toggle.firstElementChild.textContent = more.hidden ? "Show more" : "Show less";
    toggle.lastElementChild.textContent = more.hidden ? "+" : "−";
    scheduleHighlight();
  });

  const dialog = document.querySelector("#resume");
  const preview = dialog.querySelector(".preview");
  const zoomIn = dialog.querySelector("[data-zoom-in]");
  const zoomOut = dialog.querySelector("[data-zoom-out]");
  const zoomLabel = dialog.querySelector("output");
  let returnFocus;
  let zoom = 100;

  function applyZoom(value) {
    zoom = Math.max(75, Math.min(250, value));
    preview.style.setProperty("--zoom", zoom + "%");
    zoomLabel.value = zoom + "%";
    zoomOut.disabled = zoom === 75;
    zoomIn.disabled = zoom === 250;
    if (document.activeElement?.disabled) preview.focus();
  }

  document.querySelectorAll("[data-resume-open]").forEach(opener => {
    opener.addEventListener("click", () => {
      returnFocus = menu.contains(opener) && mobile.matches ? menuButton : opener;
      setMenu(false);
      applyZoom(100);
      dialog.showModal();
      preview.scrollTo(0, 0);
    });
  });
  zoomIn.addEventListener("click", () => applyZoom(zoom + 25));
  zoomOut.addEventListener("click", () => applyZoom(zoom - 25));
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    returnFocus?.focus({ preventScroll: true });
  });
  // Native modal semantics handle Escape and make the rest of the page inert.
  dialog.addEventListener("keydown", event => {
    if (event.key !== "Tab") return;
    const first = dialog.querySelector("[data-close]");
    const last = dialog.querySelector("a[download]");
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove("pending");
        observer.unobserve(entry.target);
      }
    });
    // Keep the first screen visible even while the page is initializing.
    document.querySelectorAll("[data-reveal]").forEach(element => {
      if (element.getBoundingClientRect().top < innerHeight) return;
      element.classList.add("pending");
      observer.observe(element);
    });
    reducedMotion.addEventListener("change", () => {
      observer.disconnect();
      document.querySelectorAll(".pending").forEach(element => element.classList.remove("pending"));
    }, { once: true });
  }
})();
