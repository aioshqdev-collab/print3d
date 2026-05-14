/* =========================================
   PRINT#3D ADMIN DASHBOARD
========================================= */


/* =========================================
   LOAD DASHBOARD STATS
========================================= */

async function loadDashboardStats() {

  try {

    const response =
      await fetch(

        "http://localhost:5000/api/admin/stats"
      );

    const data =
      await response.json();

    const stats =
      data.stats;



    /* =========================
       TOTAL ORDERS
    ========================= */

    document.getElementById(
      "totalOrders"
    ).innerText =

      stats.totalOrders || 0;



    /* =========================
       PENDING
    ========================= */

    document.getElementById(
      "pendingOrders"
    ).innerText =

      stats.pendingOrders || 0;



    /* =========================
       PRINTING
    ========================= */

    document.getElementById(
      "printingOrders"
    ).innerText =

      stats.printingOrders || 0;



    /* =========================
       COMPLETED
    ========================= */

    document.getElementById(
      "completedOrders"
    ).innerText =

      stats.completedOrders || 0;



    /* =========================
       REVENUE
    ========================= */

    document.getElementById(
      "totalRevenue"
    ).innerText =

      `₹${stats.totalRevenue || 0}`;

  } catch (error) {

    console.error(

      "Dashboard Error:",

      error
    );
  }
}


/* ========================================= LOAD RECENT ORDERS ========================================= */

async function loadRecentOrders() {

  try {

    const container =
      document.getElementById("recent-orders");

    container.innerHTML = "Loading...";

    const response =
      await fetch(
        "http://localhost:5000/api/admin/orders"
      );

    const data =
      await response.json();

    const orders =
      (data.orders || []).slice(0, 5);

    renderRecentOrders(orders);

  } catch (error) {

    console.error("Recent Orders Error:", error);
  }
}

/* =========================================
   RENDER RECENT ORDERS
========================================= */

function renderRecentOrders(orders) {

  const container =
    document.getElementById(
      "recentOrdersList"
    );

  if (!container)
    return;

  container.innerHTML = "";



  orders.forEach(order => {

    container.innerHTML += `

      <div class="order-item">

        <!-- LEFT -->
        <div class="order-left">

          <h4>

            #${order._id.slice(-6)}

          </h4>

          <p>

            ${order.customer?.name || "Customer"}

          </p>

          <small>

            ${order.customOrder?.material || "PLA"}
            -
            ${order.customOrder?.color || "Black"}

          </small>

        </div>



        <!-- MIDDLE -->
        <div class="order-middle">

          <span class="
            badge
            paid
          ">

            ${order.paymentStatus}

          </span>

          <span class="
            badge
            ${getStatusClass(
              order.productionStatus
            )}
          ">

            ${order.productionStatus}

          </span>

        </div>



        <!-- RIGHT -->
        <div class="order-right">

          <a

            href="
              ./order-detail.html?id=${order._id}
            "

            class="secondary-btn"
          >

            View

          </a>

        </div>

      </div>
    `;
  });
}


/* =========================================
   STATUS CLASS
========================================= */

function getStatusClass(status) {

  switch (status) {

    case "Completed":
      return "completed";

    case "Printing":
      return "printing";

    case "Cancelled":
      return "cancelled";

    case "Shipped":
      return "shipped";

    case "Pending":
      return "pending";

    default:
      return "processing";
  }
}


/* =========================================
   INIT
========================================= */

document.addEventListener(

  "DOMContentLoaded",

  () => {

    loadDashboardStats();
    loadRecentOrders();
  }
);