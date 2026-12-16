/**
 * app.js (Day 1 Foundation)
 * Handles client-side view navigation and responsive mobile sidebar drawer.
 */
(function (window, document) {
  "use strict";

  const VIEW_META = {
    dashboard: {
      title: "Dashboard",
      subtitle: "Overview of student records and academic statistics"
    },
    students: {
      title: "Student Management",
      subtitle: "Search, filter, sort, and manage all student records"
    },
    "add-student": {
      title: "Student Registration",
      subtitle: "Add a new student record or update an existing profile"
    },
    departments: {
      title: "Department Management",
      subtitle: "Organize academic departments and monitor enrollment"
    },
    about: {
      title: "About Project",
      subtitle: "Project documentation, objectives, and developer details"
    }
  };

  function openMobileSidebar() {
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    const toggleBtn = document.getElementById("menuToggleBtn");

    if (sidebar) sidebar.classList.add("open");
    if (backdrop) backdrop.classList.add("active");
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
  }

  function closeMobileSidebar() {
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    const toggleBtn = document.getElementById("menuToggleBtn");

    if (sidebar) sidebar.classList.remove("open");
    if (backdrop) backdrop.classList.remove("active");
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
  }

  function navigateTo(viewName) {
    const target = VIEW_META[viewName] ? viewName : "dashboard";

    document.querySelectorAll(".view-section").forEach(function (section) {
      section.classList.toggle("active", section.id === "view-" + target);
    });

    document.querySelectorAll(".nav-link").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.view === target);
    });

    const titleEl = document.getElementById("pageTitle");
    const subtitleEl = document.getElementById("pageSubtitle");
    if (titleEl) titleEl.textContent = VIEW_META[target].title;
    if (subtitleEl) subtitleEl.textContent = VIEW_META[target].subtitle;

    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function init() {
    document.querySelectorAll(".nav-link[data-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        navigateTo(btn.dataset.view);
      });
    });

    const brandLink = document.querySelector(".brand[data-nav]");
    if (brandLink) {
      brandLink.addEventListener("click", function (e) {
        e.preventDefault();
        navigateTo(brandLink.dataset.nav);
      });
    }

    const topbarAddBtn = document.getElementById("topbarAddBtn");
    if (topbarAddBtn) {
      topbarAddBtn.addEventListener("click", function () {
        navigateTo("add-student");
      });
    }

    const menuToggleBtn = document.getElementById("menuToggleBtn");
    const sidebarCloseBtn = document.getElementById("sidebarCloseBtn");
    const sidebarBackdrop = document.getElementById("sidebarBackdrop");

    if (menuToggleBtn) menuToggleBtn.addEventListener("click", openMobileSidebar);
    if (sidebarCloseBtn) sidebarCloseBtn.addEventListener("click", closeMobileSidebar);
    if (sidebarBackdrop) sidebarBackdrop.addEventListener("click", closeMobileSidebar);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeMobileSidebar();
      }
    });

    navigateTo("dashboard");
  }

  document.addEventListener("DOMContentLoaded", init);
})(window, document);
