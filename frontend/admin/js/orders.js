/* =========================================
   PRINT#3D ORDERS PAGE
========================================= */


const ordersTableBody =
  document.getElementById(
    "ordersTableBody"
  );


/* =========================================
   LOAD ORDERS
========================================= */

async function loadOrders() {

  try {

    const response =
      await fetch(

        "http://localhost:5000/api/admin/orders"
      );

    const data =
      await response.json();

    const orders =
      data.orders;

    renderOrders(orders);

  } catch (error) {

    console.error(
      "Load Orders Error:",
      error
    );
  }
}


/* =========================================
   RENDER ORDERS
========================================= */

function renderOrders(orders) {

  if (!ordersTableBody)
    return;

  ordersTableBody.innerHTML = "";

  orders.forEach(order => {

    ordersTableBody.innerHTML += `

      <tr>

        <!-- ORDER ID -->
        <td>

          #${order._id.slice(-6)}

        </td>


        <!-- CUSTOMER -->
        <td>

          ${order.customer?.name || "N/A"}

        </td>


        <!-- MATERIAL -->
        <td>

          ${order.customOrder?.material || "N/A"}

        </td>


        <!-- COLOR -->
        <td>

          ${order.customOrder?.color || "N/A"}

        </td>


        <!-- AMOUNT -->
        <td>

          ₹${order.totalAmount || 0}

        </td>


        <!-- STATUS -->
        <td>

          <span class="
            badge
            ${getStatusClass(
              order.productionStatus
            )}
          ">

            ${order.productionStatus}

          </span>

        </td>


        <!-- DATE -->
        <td>

          ${formatDate(
            order.createdAt
          )}

        </td>


        <!-- ACTION -->
        <td>

          <a

            href="
              order-detail.html?id=${order._id}
            "

            class="table-btn"
          >

            View

          </a>

        </td>

      </tr>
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
   FORMAT DATE
========================================= */

function formatDate(dateString) {

  const date =
    new Date(dateString);

  return date.toLocaleDateString(

    "en-IN",

    {

      day: "numeric",

      month: "short",

      year: "numeric"
    }
  );
}


/* =========================================
   INIT
========================================= */

document.addEventListener(

  "DOMContentLoaded",

  () => {

    loadOrders();
  }
);