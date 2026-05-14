/* =========================================
   PRINT#3D SIDEBAR SYSTEM
   sidebar.js
========================================= */


/* =========================================
   DOM ELEMENTS
========================================= */

const sidebar =
  document.getElementById(
    "adminSidebar"
  );

const sidebarToggle =
  document.getElementById(
    "sidebarToggle"
  );

const sidebarOverlay =
  document.getElementById(
    "sidebarOverlay"
  );

const sidebarLinks =
  document.querySelectorAll(
    ".sidebar-link"
  );

const sidebarDropdowns =
  document.querySelectorAll(
    ".sidebar-dropdown"
  );

const mobileBreakpoint = 1024;


/* =========================================
   INIT
========================================= */

document.addEventListener(

  "DOMContentLoaded",

  () => {

    initializeSidebar();
  }
);


/* =========================================
   INITIALIZE SIDEBAR
========================================= */

function initializeSidebar() {

  initializeToggle();

  initializeOverlay();

  initializeDropdowns();

  initializeActiveLinks();

  initializeResponsiveSidebar();

  initializeKeyboardShortcuts();

  initializeHoverEffects();

  restoreSidebarState();
}


/* =========================================
   SIDEBAR TOGGLE
========================================= */

function initializeToggle() {

  if (!sidebarToggle)
    return;

  sidebarToggle.addEventListener(

    "click",

    toggleSidebar
  );
}


/* =========================================
   TOGGLE SIDEBAR
========================================= */

function toggleSidebar() {

  if (!sidebar)
    return;

  sidebar.classList.toggle(
    "sidebar-open"
  );

  if (window.innerWidth <
      mobileBreakpoint) {

    sidebarOverlay?.classList.toggle(
      "active"
    );
  }

  saveSidebarState();
}


/* =========================================
   OPEN SIDEBAR
========================================= */

function openSidebar() {

  if (!sidebar)
    return;

  sidebar.classList.add(
    "sidebar-open"
  );

  sidebarOverlay?.classList.add(
    "active"
  );

  saveSidebarState();
}


/* =========================================
   CLOSE SIDEBAR
========================================= */

function closeSidebar() {

  if (!sidebar)
    return;

  sidebar.classList.remove(
    "sidebar-open"
  );

  sidebarOverlay?.classList.remove(
    "active"
  );

  saveSidebarState();
}


/* =========================================
   OVERLAY
========================================= */

function initializeOverlay() {

  if (!sidebarOverlay)
    return;

  sidebarOverlay.addEventListener(

    "click",

    closeSidebar
  );
}


/* =========================================
   DROPDOWNS
========================================= */

function initializeDropdowns() {

  sidebarDropdowns.forEach(dropdown => {

    const trigger =
      dropdown.querySelector(
        ".dropdown-toggle"
      );

    if (!trigger)
      return;

    trigger.addEventListener(

      "click",

      () => {

        dropdown.classList.toggle(
          "dropdown-open"
        );

        saveSidebarState();
      }
    );
  });
}


/* =========================================
   ACTIVE LINKS
========================================= */

function initializeActiveLinks() {

  const currentPage =
    window.location.pathname
      .split("/")
      .pop();

  sidebarLinks.forEach(link => {

    const href =
      link.getAttribute("href");

    if (!href)
      return;

    if (
      href.includes(currentPage)
    ) {

      link.classList.add(
        "active"
      );
    }

    link.addEventListener(

      "click",

      () => {

        sidebarLinks.forEach(item => {

          item.classList.remove(
            "active"
          );
        });

        link.classList.add(
          "active"
        );

        if (
          window.innerWidth <
          mobileBreakpoint
        ) {

          closeSidebar();
        }
      }
    );
  });
}


/* =========================================
   RESPONSIVE
========================================= */

function initializeResponsiveSidebar() {

  window.addEventListener(

    "resize",

    handleResponsiveSidebar
  );

  handleResponsiveSidebar();
}


function handleResponsiveSidebar() {

  if (!sidebar)
    return;

  if (
    window.innerWidth <
    mobileBreakpoint
  ) {

    sidebar.classList.remove(
      "sidebar-desktop"
    );

    closeSidebar();

  } else {

    sidebar.classList.add(
      "sidebar-desktop"
    );

    openSidebar();
  }
}


/* =========================================
   KEYBOARD SHORTCUTS
========================================= */

function initializeKeyboardShortcuts() {

  document.addEventListener(

    "keydown",

    event => {

      /* Ctrl + B */

      if (

        event.ctrlKey &&

        event.key.toLowerCase() === "b"

      ) {

        event.preventDefault();

        toggleSidebar();
      }

      /* ESC */

      if (

        event.key === "Escape" &&

        sidebar?.classList.contains(
          "sidebar-open"
        )

      ) {

        closeSidebar();
      }
    }
  );
}


/* =========================================
   HOVER EFFECTS
========================================= */

function initializeHoverEffects() {

  sidebarLinks.forEach(link => {

    link.addEventListener(

      "mouseenter",

      () => {

        link.classList.add(
          "hovered"
        );
      }
    );

    link.addEventListener(

      "mouseleave",

      () => {

        link.classList.remove(
          "hovered"
        );
      }
    );
  });
}


/* =========================================
   SAVE STATE
========================================= */

function saveSidebarState() {

  if (!sidebar)
    return;

  const sidebarState = {

    open:
      sidebar.classList.contains(
        "sidebar-open"
      ),

    dropdowns:
      [...sidebarDropdowns].map(

        dropdown => (

          dropdown.classList.contains(
            "dropdown-open"
          )
        )
      )
  };

  localStorage.setItem(

    "print3d-sidebar-state",

    JSON.stringify(sidebarState)
  );
}


/* =========================================
   RESTORE STATE
========================================= */

function restoreSidebarState() {

  const savedState =
    localStorage.getItem(
      "print3d-sidebar-state"
    );

  if (!savedState)
    return;

  try {

    const parsed =
      JSON.parse(savedState);

    if (

      parsed.open &&

      window.innerWidth >=
      mobileBreakpoint

    ) {

      openSidebar();
    }

    if (
      parsed.dropdowns
    ) {

      sidebarDropdowns.forEach(

        (dropdown, index) => {

          if (
            parsed.dropdowns[index]
          ) {

            dropdown.classList.add(
              "dropdown-open"
            );
          }
        }
      );
    }

  } catch (error) {

    console.error(

      "Sidebar Restore Error:",

      error
    );
  }
}


/* =========================================
   COLLAPSE MODE
========================================= */

function toggleCollapseMode() {

  if (!sidebar)
    return;

  sidebar.classList.toggle(
    "sidebar-collapsed"
  );

  localStorage.setItem(

    "sidebar-collapsed",

    sidebar.classList.contains(
      "sidebar-collapsed"
    )
  );
}


/* =========================================
   RESTORE COLLAPSE MODE
========================================= */

(function restoreCollapseMode() {

  const collapsed =
    localStorage.getItem(
      "sidebar-collapsed"
    );

  if (
    collapsed === "true"
  ) {

    sidebar?.classList.add(
      "sidebar-collapsed"
    );
  }

})();


/* =========================================
   PUBLIC METHODS
========================================= */

window.Sidebar = {

  open: openSidebar,

  close: closeSidebar,

  toggle: toggleSidebar,

  collapse: toggleCollapseMode
};