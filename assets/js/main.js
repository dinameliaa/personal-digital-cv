/**
 * Personal Digital CV — Interactive Vanilla JavaScript (ES6+)
 * Zero external dependencies, accessible, and ready for static Vercel deployment.
 */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initScrollSpy();
  initScrollReveal();
  initFilterGroup("[data-project-filter]", "[data-project-category]", "projectFilter", "projectCategory");
  initProjectModal();
  initCertificateModal();
  initCopyEmail();
  initContactForm();
  updateFooterYear();
});

let toastTimer = null;

/**
 * Display subtle floating toast notification
 */
function showToast(message) {
  const toastEl = document.getElementById("toastNotification");
  if (!toastEl || !message) return;

  toastEl.textContent = message;
  toastEl.classList.add("is-visible");

  if (toastTimer) {
    window.clearTimeout(toastTimer);
  }
  toastTimer = window.setTimeout(() => {
    toastEl.classList.remove("is-visible");
  }, 3200);
}

/**
 * 1. Responsive Mobile Navigation Drawer
 */
function initMobileNav() {
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  if (!navToggle || !primaryNav) return;

  const setNavOpen = (isOpen) => {
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
    primaryNav.classList.toggle("is-open", isOpen);
  };

  navToggle.addEventListener("click", () => {
    const currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
    setNavOpen(!currentlyOpen);
  });

  primaryNav.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => setNavOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      setNavOpen(false);
      navToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      primaryNav.classList.contains("is-open") &&
      !primaryNav.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      setNavOpen(false);
    }
  });
}

/**
 * 2. Scroll Spy: Auto-highlight active section in Navbar
 */
function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) return;

  const linkMap = new Map();
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      linkMap.set(href.slice(1), link);
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeLink = linkMap.get(entry.target.id);
        if (!activeLink) return;

        navLinks.forEach((item) => item.classList.remove("is-active"));
        activeLink.classList.add("is-active");
      });
    },
    {
      rootMargin: "-28% 0px -56% 0px",
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/**
 * 3. Smooth Scroll Reveal via IntersectionObserver
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -36px 0px",
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

/**
 * 4. Reusable Filter Tabs (Skills & Projects)
 */
function initFilterGroup(buttonSelector, itemSelector, filterDatasetKey, categoryDatasetKey) {
  const filterButtons = document.querySelectorAll(buttonSelector);
  const items = document.querySelectorAll(itemSelector);
  if (!filterButtons.length || !items.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset[filterDatasetKey];

      filterButtons.forEach((btn) => {
        const isCurrent = btn === button;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-selected", String(isCurrent));
      });

      items.forEach((item) => {
        const matches = selected === "all" || item.dataset[categoryDatasetKey] === selected;
        item.classList.toggle("is-hidden", !matches);
      });
    });
  });
}

/**
 * Helper to open/close native <dialog> safely
 */
function wireDialogClose(dialogEl, closeButtons) {
  const closeDialog = () => {
    if (typeof dialogEl.close === "function" && dialogEl.open) {
      dialogEl.close();
    } else {
      dialogEl.removeAttribute("open");
    }
  };

  closeButtons.forEach((btn) => btn?.addEventListener("click", closeDialog));

  dialogEl.addEventListener("click", (event) => {
    if (event.target === dialogEl) {
      closeDialog();
    }
  });
}

function openDialog(dialogEl) {
  if (typeof dialogEl.showModal === "function") {
    dialogEl.showModal();
  } else {
    dialogEl.setAttribute("open", "true");
  }
}

/**
 * 5. Project Detail Modal / Lightbox
 */
function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const projectCards = document.querySelectorAll(".project-card");
  if (!modal || !projectCards.length) return;

  const categoryEl = document.getElementById("projectModalCategory");
  const imageEl = document.getElementById("projectModalImage");
  const titleEl = document.getElementById("projectModalTitle");
  const roleEl = document.getElementById("projectModalRole");
  const summaryEl = document.getElementById("projectModalSummary");
  const resultEl = document.getElementById("projectModalResult");
  const toolsEl = document.getElementById("projectModalTools");

  wireDialogClose(modal, [
    document.getElementById("closeProjectModal"),
    document.getElementById("closeProjectModalSecondary"),
  ]);

  const showProjectDetail = (card) => {
    const title = card.dataset.projTitle || "Detail Proyek";
    const imageSrc = card.dataset.projImage || "assets/images/project-iot.jpeg";
    const toolsRaw = card.dataset.projTools || "";

    categoryEl.textContent = card.dataset.projCategoryLabel || "Proyek";
    titleEl.textContent = title;
    roleEl.textContent = card.dataset.projRole || "";
    summaryEl.textContent = card.dataset.projSummary || "";
    resultEl.textContent = card.dataset.projResult || "";
    imageEl.src = imageSrc;
    imageEl.alt = `Dokumentasi proyek ${title}`;

    toolsEl.innerHTML = "";
    toolsRaw
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
      .forEach((toolName) => {
        const li = document.createElement("li");
        li.className = "tag";
        li.textContent = toolName;
        toolsEl.appendChild(li);
      });

    openDialog(modal);
  };

  projectCards.forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      showProjectDetail(card);
    });
  });
}

/**
 * 6. Certificate Detail Modal
 */
function initCertificateModal() {
  const modal = document.getElementById("certModal");
  const certCards = document.querySelectorAll(".cert-card");
  if (!modal || !certCards.length) return;

  const imageEl = document.getElementById("certModalImage");
  const titleEl = document.getElementById("certModalTitle");
  const issuerEl = document.getElementById("certModalIssuer");
  const descEl = document.getElementById("certModalDesc");

  wireDialogClose(modal, [
    document.getElementById("closeCertModal"),
    document.getElementById("closeCertModalSecondary"),
  ]);

  const showCertificateDetail = (triggerBtn) => {
    if (!triggerBtn) return;
    const title = triggerBtn.dataset.certTitle || "Detail Sertifikat";
    imageEl.src = triggerBtn.dataset.certImage || "assets/images/sertifikat-srwe.png";
    imageEl.alt = `Pratinjau sertifikat ${title}`;
    titleEl.textContent = title;
    issuerEl.textContent = triggerBtn.dataset.certIssuer || "";
    descEl.textContent = triggerBtn.dataset.certDesc || "";
    openDialog(modal);
  };

  certCards.forEach((card) => {
    const previewBtn = card.querySelector(".cert-preview-btn");
    card.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      showCertificateDetail(previewBtn);
    });
  });
}

/**
 * 7. One-Click Email Copy + Toast Notification
 */
function initCopyEmail() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailEl = document.getElementById("emailAddress");
  if (!copyBtn || !emailEl) return;

  copyBtn.addEventListener("click", async () => {
    const emailText = emailEl.textContent.trim();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(emailText);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = emailText;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "absolute";
        tempInput.style.left = "-9999px";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      showToast(`Email "${emailText}" disalin ke clipboard.`);
    } catch {
      showToast(`Silakan salin manual: ${emailText}`);
    }
  });
}

/**
 * 8. Static Contact Form -> Opens Gmail Compose in New Tab
 */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  const targetEmailEl = document.getElementById("emailAddress");
  if (!form || !statusEl || !targetEmailEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const senderEmail = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !senderEmail || !subject || !message) {
      statusEl.textContent = "Mohon lengkapi semua kolom terlebih dahulu.";
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(senderEmail)) {
      statusEl.textContent = "Format email pengirim kurang valid.";
      form.email.focus();
      return;
    }

    const recipient = targetEmailEl.textContent.trim();
    const bodyLines = [
      `Nama Pengirim: ${name}`,
      `Email Pengirim: ${senderEmail}`,
      "",
      message,
    ].join("\n");

    const gmailUrl =
      `https://mail.google.com/mail/?view=cm` +
      `&to=${encodeURIComponent(recipient)}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(bodyLines)}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    statusEl.textContent = "Pesan siap dikirim melalui tab Gmail yang baru dibuka.";
    showToast("Halaman tulis pesan Gmail dibuka di tab baru.");
  });
}

/**
 * 9. Dynamic Copyright Year
 */
function updateFooterYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
