document.body.classList.add("is-enhanced");

const root = document.documentElement;
const isEnglish = root.lang.toLowerCase().startsWith("en");
const copy = isEnglish
  ? {
      themeDark: "Dark mode",
      themeLight: "Light mode",
      collapse: "Collapse",
      expand: "Expand",
      emailCopied: "Email copied.",
      emailFailed: "Copy unavailable. Use the email shown nearby.",
    }
  : {
      themeDark: "Mode sombre",
      themeLight: "Mode clair",
      collapse: "Reduire",
      expand: "Developper",
      emailCopied: "Adresse email copisee.",
      emailFailed: "Copie indisponible. Utilisez l'adresse affichee juste a cote.",
    };
const themeToggle = document.querySelector("#theme-toggle");
const printButton = document.querySelector("#print-page");
const copyEmailButton = document.querySelector("#copy-email");
const copyStatus = document.querySelector("#copy-status");
const nav = document.querySelector(".site-nav");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = [...document.querySelectorAll(".nav-list a")];
const collapsibleSections = [...document.querySelectorAll("[data-collapsible-section]")];
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const projectCards = [...document.querySelectorAll(".project-card")];
const projectDetails = [...document.querySelectorAll(".project-details")];

const THEME_KEY = "mae-portfolio-theme";

function setTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  themeToggle.textContent = theme === "dark" ? copy.themeLight : copy.themeDark;
}

function getStoredTheme() {
  try {
    return window.localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

function storeTheme(theme) {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage errors and keep the UI functional.
  }
}

function setSectionState(section, expanded) {
  const button = section.querySelector("[data-section-toggle]");
  const contentId = button.getAttribute("aria-controls");
  const content = document.getElementById(contentId);

  content.hidden = !expanded;
  button.setAttribute("aria-expanded", String(expanded));
  button.textContent = expanded ? copy.collapse : copy.expand;
}

function expandSectionFromHash(hash) {
  if (!hash) {
    return;
  }

  const target = document.querySelector(hash);
  if (!target) {
    return;
  }

  const section = target.matches("[data-collapsible-section]")
    ? target
    : target.closest("[data-collapsible-section]");

  if (section) {
    setSectionState(section, true);
  }
}

function setActiveFilter(filterValue) {
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filterValue;
    button.setAttribute("aria-pressed", String(isActive));
  });

  projectCards.forEach((card) => {
    const categories = (card.dataset.categories || "").split(/\s+/).filter(Boolean);
    const shouldShow = filterValue === "all" || categories.includes(filterValue);
    card.hidden = !shouldShow;
  });
}

function closeMobileNav() {
  nav.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
}

setTheme(
  getStoredTheme() ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
);

themeToggle?.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  storeTheme(nextTheme);
});

navToggle?.addEventListener("click", () => {
  const willOpen = !nav.classList.contains("is-open");
  nav.classList.toggle("is-open", willOpen);
  navToggle.setAttribute("aria-expanded", String(willOpen));
});

collapsibleSections.forEach((section) => {
  setSectionState(section, true);
  const button = section.querySelector("[data-section-toggle]");
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    setSectionState(section, !expanded);
  });
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    expandSectionFromHash(link.getAttribute("href"));
    closeMobileNav();
  });
});

window.addEventListener("hashchange", () => {
  expandSectionFromHash(window.location.hash);
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveFilter(button.dataset.filter);
  });
});

copyEmailButton?.addEventListener("click", async () => {
  const email = "azizessid60@gmail.com";

  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = copy.emailCopied;
  } catch {
    copyStatus.textContent = copy.emailFailed;
  }
});

printButton?.addEventListener("click", () => {
  window.print();
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const id = entry.target.id;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", isCurrent);
        if (isCurrent) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  },
  {
    rootMargin: "-35% 0px -45% 0px",
    threshold: 0.1,
  }
);

document.querySelectorAll("[data-observe]").forEach((section) => {
  sectionObserver.observe(section);
});

window.addEventListener("beforeprint", () => {
  collapsibleSections.forEach((section) => setSectionState(section, true));
  projectDetails.forEach((details) => {
    details.open = true;
  });
});

expandSectionFromHash(window.location.hash);
setActiveFilter("all");
