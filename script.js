/**
 * Dynamic Toggle Navigation
 * Vanilla JavaScript demonstrating:
 * - Event Listeners (click, scroll, keydown, resize)
 * - DOM Manipulation (classList, attributes, content updates)
 * - Accessible ARIA state synchronization
 * - Theme persistence via localStorage
 */

document.addEventListener("DOMContentLoaded", () => {
  const siteHeader = document.getElementById("siteHeader");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerClose = document.getElementById("drawerClose");
  const openDrawerDemo = document.getElementById("openDrawerDemo");

  const dropdownToggle = document.getElementById("dropdownToggle");
  const dropdownMenu = document.getElementById("dropdownMenu");
  const patternsDropdown = document.getElementById("patternsDropdown");

  const mobileAccordionToggle = document.getElementById("mobileAccordionToggle");
  const mobileSubmenu = document.getElementById("mobileSubmenu");

  const themeToggle = document.getElementById("themeToggle");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const patternTitle = document.getElementById("patternTitle");
  const patternDesc = document.getElementById("patternDesc");
  const patternCode = document.getElementById("patternCode");

  const navLinks = document.querySelectorAll("[data-section]");
  const sections = document.querySelectorAll("main section[id]");

  const contactForm = document.getElementById("contactForm");
  const emailInput = document.getElementById("emailInput");
  const formFeedback = document.getElementById("formFeedback");

  const patternContent = {
    drawer: {
      title: "Slide-Over Drawer",
      desc: "Uses translateX(100%) to translateX(0) on the drawer element so the browser only animates compositor layers at 60fps without triggering layout reflow.",
      code: `.mobile-drawer {
  transform: translateX(100%);
  transition: transform 300ms cubic-bezier(0.16, 1, 0.3, 1);
}
.mobile-drawer.is-open {
  transform: translateX(0);
}`
    },
    dropdown: {
      title: "Animated Dropdown",
      desc: "Pairs opacity and subtle vertical translation with visibility toggling. Clicking outside or pressing Escape automatically closes the menu.",
      code: `.dropdown-menu {
  opacity: 0;
  visibility: hidden;
  transform: translateY(-8px) scale(0.98);
  transition: opacity 180ms ease, transform 200ms ease;
}
.dropdown-menu.is-open {
  opacity: 1;
  visibility: visible;
  transform: translateY(0) scale(1);
}`
    },
    sticky: {
      title: "Sticky Scroll-Spy",
      desc: "Combines a sticky frosted header with IntersectionObserver to detect whichever section is visible and smoothly move the active underline state.",
      code: `const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      setActiveLink(entry.target.id);
    }
  });
}, { rootMargin: "-40% 0px -50% 0px" });`
    }
  };

  /* ---------------- 1. Mobile Drawer Toggle ---------------- */

  let lastFocusedElement = null;

  function openDrawer() {
    lastFocusedElement = document.activeElement;
    drawerBackdrop.hidden = false;
    requestAnimationFrame(() => {
      drawerBackdrop.classList.add("is-open");
      mobileDrawer.classList.add("is-open");
    });
    mobileDrawer.setAttribute("aria-hidden", "false");
    hamburgerBtn.setAttribute("aria-expanded", "true");
    hamburgerBtn.setAttribute("aria-label", "Close navigation menu");
    document.body.classList.add("no-scroll");
    drawerClose.focus();
  }

  function closeDrawer() {
    if (!mobileDrawer.classList.contains("is-open")) return;
    drawerBackdrop.classList.remove("is-open");
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    hamburgerBtn.setAttribute("aria-label", "Open navigation menu");
    document.body.classList.remove("no-scroll");

    window.setTimeout(() => {
      if (!mobileDrawer.classList.contains("is-open")) {
        drawerBackdrop.hidden = true;
      }
    }, 260);

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function toggleDrawer() {
    const isOpen = mobileDrawer.classList.contains("is-open");
    if (isOpen) {
      closeDrawer();
    } else {
      closeDropdown();
      openDrawer();
    }
  }

  hamburgerBtn.addEventListener("click", toggleDrawer);
  drawerClose.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);

  if (openDrawerDemo) {
    openDrawerDemo.addEventListener("click", openDrawer);
  }

  // Close drawer when clicking any link inside it
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeDrawer();
    });
  });

  // Automatically reset drawer when resizing back to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeDrawer();
    }
  });

  /* ---------------- 2. Desktop Dropdown Menu ---------------- */

  function openDropdown() {
    dropdownMenu.classList.add("is-open");
    dropdownToggle.setAttribute("aria-expanded", "true");
  }

  function closeDropdown() {
    dropdownMenu.classList.remove("is-open");
    dropdownToggle.setAttribute("aria-expanded", "false");
  }

  dropdownToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isExpanded = dropdownToggle.getAttribute("aria-expanded") === "true";
    if (isExpanded) {
      closeDropdown();
    } else {
      openDropdown();
    }
  });

  document.addEventListener("click", (event) => {
    if (!patternsDropdown.contains(event.target)) {
      closeDropdown();
    }
  });

  /* ---------------- 3. Mobile Accordion Submenu ---------------- */

  mobileAccordionToggle.addEventListener("click", () => {
    const isExpanded = mobileAccordionToggle.getAttribute("aria-expanded") === "true";
    mobileAccordionToggle.setAttribute("aria-expanded", String(!isExpanded));
    mobileSubmenu.hidden = isExpanded;
  });

  /* ---------------- 4. Keyboard Escape Handler ---------------- */

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDropdown();
      closeDrawer();
    }
  });

  /* ---------------- 5. Sticky Header Shadow & Scroll-Spy ---------------- */

  window.addEventListener("scroll", () => {
    siteHeader.classList.toggle("scrolled", window.scrollY > 12);
  });

  function setActiveLink(sectionId) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("data-section") === sectionId;
      link.classList.toggle("active", isMatch);
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ---------------- 6. Pattern Tabs & Dropdown Links ---------------- */

  function selectPattern(key) {
    const data = patternContent[key];
    if (!data) return;

    patternTitle.textContent = data.title;
    patternDesc.textContent = data.desc;
    patternCode.textContent = data.code;

    tabButtons.forEach((btn) => {
      const isSelected = btn.getAttribute("data-tab") === key;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectPattern(btn.getAttribute("data-tab"));
    });
  });

  document.querySelectorAll("[data-pattern]").forEach((link) => {
    link.addEventListener("click", () => {
      selectPattern(link.getAttribute("data-pattern"));
      closeDropdown();
    });
  });

  /* ---------------- 7. Light / Dark Theme Toggle ---------------- */

  const savedTheme = localStorage.getItem("navkit-theme");
  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.setAttribute("aria-pressed", "true");
  }

  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      themeToggle.setAttribute("aria-pressed", "false");
      localStorage.setItem("navkit-theme", "light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      themeToggle.setAttribute("aria-pressed", "true");
      localStorage.setItem("navkit-theme", "dark");
    }
  });

  /* ---------------- 8. Simple Contact Form Validation ---------------- */

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();
    if (!email || !email.includes("@")) {
      formFeedback.textContent = "Please enter a valid email address.";
      emailInput.focus();
      return;
    }
    formFeedback.textContent = `Thanks! We recorded a test note for ${email}.`;
    contactForm.reset();
  });
});
