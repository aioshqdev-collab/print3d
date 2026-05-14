/* =========================================
   PRINT#3D TOPBAR SYSTEM
   topbar.js
========================================= */


/* =========================================
   DOM ELEMENTS
========================================= */

const topbarSearch =
  document.getElementById(
    "topbarSearch"
  );

const notificationBtn =
  document.getElementById(
    "notificationBtn"
  );

const notificationDropdown =
  document.getElementById(
    "notificationDropdown"
  );

const profileBtn =
  document.getElementById(
    "profileBtn"
  );

const profileDropdown =
  document.getElementById(
    "profileDropdown"
  );

const themeToggleBtn =
  document.getElementById(
    "themeToggleBtn"
  );

const breadcrumbContainer =
  document.getElementById(
    "breadcrumb"
  );

const currentPageTitle =
  document.getElementById(
    "currentPageTitle"
  );


/* =========================================
   NOTIFICATIONS STATE
========================================= */

let notifications = [

  {
    id: 1,
    title: "New Custom Order",
    message:
      "A new STL order has been received.",
    time: "2 min ago",
    unread: true
  },

  {
    id: 2,
    title: "Print Completed",
    message:
      "Bambu X1 Carbon completed Order #1024.",
    time: "18 min ago",
    unread: true
  },

  {
    id: 3,
    title: "Low Filament Alert",
    message:
      "PLA White spool is running low.",
    time: "1 hour ago",
    unread: false
  }

];


/* =========================================
   INIT
========================================= */

document.addEventListener(

  "DOMContentLoaded",

  () => {

    initializeTopbar();
  }
);


/* =========================================
   INITIALIZE
========================================= */

function initializeTopbar() {

  initializeSearch();

  initializeNotifications();

  initializeProfileMenu();

  initializeThemeToggle();

  initializeBreadcrumbs();

  initializeKeyboardShortcuts();

  renderNotifications();
}


/* =========================================
   SEARCH
========================================= */

function initializeSearch() {

  if (!topbarSearch)
    return;

  topbarSearch.addEventListener(

    "input",

    handleSearch
  );
}


function handleSearch(event) {

  const query =
    event.target.value
      .trim()
      .toLowerCase();

  console.log(
    "Searching:",
    query
  );

  /* 
     Future:
     Global admin search
     Orders
     Customers
     STL files
     Queue
  */
}


/* =========================================
   NOTIFICATIONS
========================================= */

function initializeNotifications() {

  if (!notificationBtn)
    return;

  notificationBtn.addEventListener(

    "click",

    toggleNotifications
  );

  document.addEventListener(

    "click",

    event => {

      if (

        !notificationBtn.contains(
          event.target
        ) &&

        !notificationDropdown?.contains(
          event.target
        )

      ) {

        closeNotifications();
      }
    }
  );
}


function toggleNotifications() {

  if (!notificationDropdown)
    return;

  notificationDropdown.classList.toggle(
    "dropdown-open"
  );
}


function closeNotifications() {

  notificationDropdown?.classList.remove(
    "dropdown-open"
  );
}


/* =========================================
   RENDER NOTIFICATIONS
========================================= */

function renderNotifications() {

  if (!notificationDropdown)
    return;

  const unreadCount =
    notifications.filter(

      n => n.unread
    ).length;

  notificationDropdown.innerHTML = `

    <div class="
      dropdown-header
    ">

      <h3>
        Notifications
      </h3>

      <span class="
        notification-count
      ">

        ${unreadCount}

      </span>

    </div>

    <div class="
      notification-list
    ">

      ${notifications.map(

        notification => `

          <div class="
            notification-item
            ${notification.unread

              ? "unread"

              : ""}
          ">

            <div class="
              notification-content
            ">

              <h4>

                ${notification.title}

              </h4>

              <p>

                ${notification.message}

              </p>

              <small>

                ${notification.time}

              </small>

            </div>

          </div>
        `
      ).join("")}

    </div>

    <div class="
      dropdown-footer
    ">

      <button
        class="table-btn"
        onclick="
          markAllNotificationsRead()
        "
      >

        Mark All Read

      </button>

    </div>
  `;

  updateNotificationBadge();
}


/* =========================================
   MARK ALL READ
========================================= */

function markAllNotificationsRead() {

  notifications =
    notifications.map(notification => ({

      ...notification,

      unread: false
    }));

  renderNotifications();

  showToast(
    "Notifications marked as read"
  );
}


/* =========================================
   BADGE
========================================= */

function updateNotificationBadge() {

  const badge =
    document.getElementById(
      "notificationBadge"
    );

  if (!badge)
    return;

  const unread =
    notifications.filter(

      n => n.unread
    ).length;

  badge.innerText =
    unread;

  badge.style.display =

    unread > 0

      ? "flex"

      : "none";
}


/* =========================================
   PROFILE MENU
========================================= */

function initializeProfileMenu() {

  if (!profileBtn)
    return;

  profileBtn.addEventListener(

    "click",

    toggleProfileMenu
  );

  document.addEventListener(

    "click",

    event => {

      if (

        !profileBtn.contains(
          event.target
        ) &&

        !profileDropdown?.contains(
          event.target
        )

      ) {

        closeProfileMenu();
      }
    }
  );
}


function toggleProfileMenu() {

  profileDropdown?.classList.toggle(
    "dropdown-open"
  );
}


function closeProfileMenu() {

  profileDropdown?.classList.remove(
    "dropdown-open"
  );
}


/* =========================================
   THEME TOGGLE
========================================= */

function initializeThemeToggle() {

  if (!themeToggleBtn)
    return;

  themeToggleBtn.addEventListener(

    "click",

    toggleTheme
  );

  restoreTheme();
}


function toggleTheme() {

  const body =
    document.body;

  const currentTheme =
    body.dataset.theme || "dark";

  const nextTheme =

    currentTheme === "dark"

      ? "light"

      : "dark";

  body.dataset.theme =
    nextTheme;

  localStorage.setItem(

    "print3d-theme",

    nextTheme
  );

  updateThemeIcon(nextTheme);

  showToast(
    `${capitalize(nextTheme)} mode enabled`
  );
}


function restoreTheme() {

  const savedTheme =
    localStorage.getItem(
      "print3d-theme"
    ) || "dark";

  document.body.dataset.theme =
    savedTheme;

  updateThemeIcon(savedTheme);
}


function updateThemeIcon(theme) {

  if (!themeToggleBtn)
    return;

  themeToggleBtn.innerHTML =

    theme === "dark"

      ? "🌙"

      : "☀️";
}


/* =========================================
   BREADCRUMBS
========================================= */

function initializeBreadcrumbs() {

  if (!breadcrumbContainer)
    return;

  const page =
    window.location.pathname
      .split("/")
      .pop()
      .replace(".html", "");

  const pageTitle =
    formatPageTitle(page);

  if (currentPageTitle) {

    currentPageTitle.innerText =
      pageTitle;
  }

  breadcrumbContainer.innerHTML = `

    <a href="./index.html">

      Dashboard

    </a>

    <span>
      /
    </span>

    <span>

      ${pageTitle}

    </span>
  `;
}


function formatPageTitle(page) {

  switch (page) {

    case "orders":
      return "Orders";

    case "queue":
      return "Production Queue";

    case "stl-files":
      return "STL Files";

    case "order-detail":
      return "Order Details";

    default:
      return "Dashboard";
  }
}


/* =========================================
   SHORTCUTS
========================================= */

function initializeKeyboardShortcuts() {

  document.addEventListener(

    "keydown",

    event => {

      /* Ctrl + K */

      if (

        event.ctrlKey &&

        event.key.toLowerCase() === "k"

      ) {

        event.preventDefault();

        topbarSearch?.focus();
      }

      /* N */

      if (

        event.key.toLowerCase() === "n" &&

        !event.ctrlKey &&

        document.activeElement.tagName !==
        "INPUT"

      ) {

        toggleNotifications();
      }
    }
  );
}


/* =========================================
   HELPERS
========================================= */

function capitalize(text) {

  return (
    text.charAt(0)
      .toUpperCase() +

    text.slice(1)
  );
}


/* =========================================
   PUBLIC METHODS
========================================= */

window.Topbar = {

  notifications,

  renderNotifications,

  toggleNotifications,

  toggleTheme
};