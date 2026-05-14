/* =========================================
   PRINT#3D UI SYSTEM
   ui.js
========================================= */


/* =========================================
   GLOBAL UI MANAGER
========================================= */

const UI = {

  /* =========================
     INIT
  ========================= */

  init() {

    this.initializeSidebar();

    this.initializeDropdowns();

    this.initializeModals();

    this.initializeTooltips();

    this.initializeTheme();

    this.initializeSearch();

    this.initializeAutoResize();

    this.initializePageLoader();

    console.log(
      "UI Initialized"
    );
  },


  /* =========================
     SIDEBAR
  ========================= */

  initializeSidebar() {

    const sidebarToggle =
      document.getElementById(
        "sidebarToggle"
      );

    const sidebar =
      document.querySelector(
        ".sidebar"
      );

    if (!sidebarToggle ||
        !sidebar) return;

    sidebarToggle.addEventListener(

      "click",

      () => {

        sidebar.classList.toggle(
          "sidebar-open"
        );
      }
    );
  },


  /* =========================
     DROPDOWNS
  ========================= */

  initializeDropdowns() {

    const dropdowns =
      document.querySelectorAll(
        ".dropdown"
      );

    dropdowns.forEach(dropdown => {

      const trigger =
        dropdown.querySelector(
          ".dropdown-trigger"
        );

      const menu =
        dropdown.querySelector(
          ".dropdown-menu"
        );

      if (!trigger || !menu)
        return;

      trigger.addEventListener(

        "click",

        e => {

          e.stopPropagation();

          closeAllDropdowns();

          dropdown.classList.toggle(
            "dropdown-open"
          );
        }
      );
    });

    document.addEventListener(

      "click",

      closeAllDropdowns
    );

    function closeAllDropdowns() {

      dropdowns.forEach(dropdown => {

        dropdown.classList.remove(
          "dropdown-open"
        );
      });
    }
  },


  /* =========================
     MODALS
  ========================= */

  initializeModals() {

    const modalTriggers =
      document.querySelectorAll(
        "[data-modal]"
      );

    modalTriggers.forEach(trigger => {

      trigger.addEventListener(

        "click",

        () => {

          const modalId =
            trigger.dataset.modal;

          UI.openModal(modalId);
        }
      );
    });

    document.addEventListener(

      "click",

      e => {

        if (
          e.target.classList.contains(
            "modal-overlay"
          )
        ) {

          UI.closeAllModals();
        }
      }
    );
  },


  /* =========================
     OPEN MODAL
  ========================= */

  openModal(modalId) {

    const modal =
      document.getElementById(
        modalId
      );

    if (!modal) return;

    modal.classList.add(
      "modal-open"
    );

    document.body.style.overflow =
      "hidden";
  },


  /* =========================
     CLOSE MODAL
  ========================= */

  closeModal(modalId) {

    const modal =
      document.getElementById(
        modalId
      );

    if (!modal) return;

    modal.classList.remove(
      "modal-open"
    );

    document.body.style.overflow =
      "";
  },


  /* =========================
     CLOSE ALL MODALS
  ========================= */

  closeAllModals() {

    const modals =
      document.querySelectorAll(
        ".modal-overlay"
      );

    modals.forEach(modal => {

      modal.classList.remove(
        "modal-open"
      );
    });

    document.body.style.overflow =
      "";
  },


  /* =========================
     TOOLTIPS
  ========================= */

  initializeTooltips() {

    const tooltips =
      document.querySelectorAll(
        "[data-tooltip]"
      );

    tooltips.forEach(item => {

      item.addEventListener(

        "mouseenter",

        () => {

          const text =
            item.dataset.tooltip;

          const tooltip =
            document.createElement(
              "div"
            );

          tooltip.className =
            "custom-tooltip";

          tooltip.innerText =
            text;

          document.body.appendChild(
            tooltip
          );

          const rect =
            item.getBoundingClientRect();

          tooltip.style.top =
            `${rect.top - 40}px`;

          tooltip.style.left =
            `${rect.left}px`;

          item.tooltipElement =
            tooltip;
        }
      );

      item.addEventListener(

        "mouseleave",

        () => {

          if (
            item.tooltipElement
          ) {

            item.tooltipElement.remove();
          }
        }
      );
    });
  },


  /* =========================
     THEME
  ========================= */

  initializeTheme() {

    const savedTheme =
      localStorage.getItem(
        "admin-theme"
      );

    if (savedTheme) {

      document.body.setAttribute(

        "data-theme",

        savedTheme
      );
    }
  },


  /* =========================
     TOGGLE THEME
  ========================= */

  toggleTheme() {

    const current =
      document.body.getAttribute(
        "data-theme"
      );

    const nextTheme =

      current === "light"

        ? "dark"

        : "light";

    document.body.setAttribute(

      "data-theme",

      nextTheme
    );

    localStorage.setItem(

      "admin-theme",

      nextTheme
    );
  },


  /* =========================
     SEARCH
  ========================= */

  initializeSearch() {

    const searchInputs =
      document.querySelectorAll(
        ".live-search"
      );

    searchInputs.forEach(input => {

      input.addEventListener(

        "focus",

        () => {

          input.parentElement.classList.add(
            "search-focus"
          );
        }
      );

      input.addEventListener(

        "blur",

        () => {

          input.parentElement.classList.remove(
            "search-focus"
          );
        }
      );
    });
  },


  /* =========================
     AUTO RESIZE TEXTAREA
  ========================= */

  initializeAutoResize() {

    const textareas =
      document.querySelectorAll(
        ".auto-resize"
      );

    textareas.forEach(textarea => {

      textarea.addEventListener(

        "input",

        () => {

          textarea.style.height =
            "auto";

          textarea.style.height =
            textarea.scrollHeight +
            "px";
        }
      );
    });
  },


  /* =========================
     PAGE LOADER
  ========================= */

  initializePageLoader() {

    window.addEventListener(

      "load",

      () => {

        const loader =
          document.getElementById(
            "pageLoader"
          );

        if (!loader) return;

        loader.classList.add(
          "loader-hidden"
        );

        setTimeout(() => {

          loader.remove();

        }, 400);
      }
    );
  }
};


/* =========================================
   TOAST SYSTEM
========================================= */

function showToast(

  message,

  type = "success"

) {

  const toast =
    document.createElement("div");

  toast.className =

    `admin-toast ${type}`;

  toast.innerHTML = `

    <div class="toast-content">

      <span>

        ${message}

      </span>

    </div>
  `;

  document.body.appendChild(
    toast
  );

  setTimeout(() => {

    toast.classList.add(
      "show"
    );

  }, 50);

  setTimeout(() => {

    toast.classList.remove(
      "show"
    );

    setTimeout(() => {

      toast.remove();

    }, 300);

  }, 3500);
}


/* =========================================
   CONFIRM DIALOG
========================================= */

function showConfirmDialog({

  title = "Confirm",

  message = "Are you sure?",

  confirmText = "Confirm",

  cancelText = "Cancel",

  onConfirm = null

}) {

  const modal =
    document.createElement("div");

  modal.className =
    "modal-overlay modal-open";

  modal.innerHTML = `

    <div class="confirm-modal">

      <h3>
        ${title}
      </h3>

      <p>
        ${message}
      </p>

      <div class="
        confirm-actions
      ">

        <button
          class="secondary-btn"
          id="cancelConfirm"
        >
          ${cancelText}
        </button>

        <button
          class="primary-btn"
          id="confirmAction"
        >
          ${confirmText}
        </button>

      </div>

    </div>
  `;

  document.body.appendChild(
    modal
  );

  document.getElementById(
    "cancelConfirm"
  ).onclick = () => {

    modal.remove();
  };

  document.getElementById(
    "confirmAction"
  ).onclick = () => {

    if (onConfirm)
      onConfirm();

    modal.remove();
  };
}


/* =========================================
   LOADER
========================================= */

function showLoader() {

  let loader =
    document.getElementById(
      "globalLoader"
    );

  if (loader) return;

  loader =
    document.createElement("div");

  loader.id =
    "globalLoader";

  loader.innerHTML = `

    <div class="loader-spinner"></div>
  `;

  document.body.appendChild(
    loader
  );
}


function hideLoader() {

  const loader =
    document.getElementById(
      "globalLoader"
    );

  if (loader) {

    loader.remove();
  }
}


/* =========================================
   FORMATTERS
========================================= */

function formatCurrency(amount) {

  return new Intl.NumberFormat(

    "en-IN",

    {

      style: "currency",

      currency: "INR"
    }

  ).format(amount || 0);
}


function formatDate(date) {

  if (!date)
    return "N/A";

  return new Date(date)
    .toLocaleDateString(

      "en-IN",

      {

        day: "numeric",

        month: "short",

        year: "numeric"
      }
    );
}


function formatDateTime(date) {

  if (!date)
    return "N/A";

  return new Date(date)
    .toLocaleString(

      "en-IN",

      {

        day: "numeric",

        month: "short",

        year: "numeric",

        hour: "2-digit",

        minute: "2-digit"
      }
    );
}


/* =========================================
   STATUS BADGE
========================================= */

function getStatusBadge(status) {

  const badgeClass =
    getStatusBadgeClass(status);

  return `

    <span class="
      badge
      ${badgeClass}
    ">

      ${status}

    </span>
  `;
}


function getStatusBadgeClass(status) {

  switch (status) {

    case "Completed":
      return "completed";

    case "Printing":
      return "printing";

    case "Cancelled":
      return "cancelled";

    case "Shipped":
      return "paid";

    case "Pending":
      return "pending";

    default:
      return "pending";
  }
}


/* =========================================
   TABLE EMPTY STATE
========================================= */

function renderEmptyState(

  container,

  title,

  message

) {

  if (!container) return;

  container.innerHTML = `

    <div class="empty-state">

      <h3>
        ${title}
      </h3>

      <p>
        ${message}
      </p>

    </div>
  `;
}


/* =========================================
   DOWNLOAD FILE
========================================= */

function downloadFile(url) {

  const link =
    document.createElement("a");

  link.href = url;

  link.download = "";

  document.body.appendChild(
    link
  );

  link.click();

  link.remove();
}


/* =========================================
   GLOBALS
========================================= */

window.UI = UI;

window.showToast =
  showToast;

window.showLoader =
  showLoader;

window.hideLoader =
  hideLoader;

window.showConfirmDialog =
  showConfirmDialog;

window.formatCurrency =
  formatCurrency;

window.formatDate =
  formatDate;

window.formatDateTime =
  formatDateTime;

window.getStatusBadge =
  getStatusBadge;

window.getStatusBadgeClass =
  getStatusBadgeClass;

window.renderEmptyState =
  renderEmptyState;

window.downloadFile =
  downloadFile;


/* =========================================
   AUTO INIT
========================================= */

document.addEventListener(

  "DOMContentLoaded",

  () => {

    UI.init();
  }
);