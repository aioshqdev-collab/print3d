/* =========================================
   GET ORDER ID
========================================= */

const params =
  new URLSearchParams(
    window.location.search
  );

const orderId =
  params.get("id");

console.log(
  "ORDER ID:",
  orderId
);


/* =========================================
   LOAD ORDER
========================================= */

async function loadOrder() {

  try {

    const response =
      await fetch(

        `http://localhost:5000/api/admin/orders/${orderId}`
      );

    const data =
      await response.json();

    console.log(
      "ORDER DATA:",
      data
    );

    if (!data.success) {

      alert(
        "Order not found"
      );

      return;
    }

    renderOrder(data.order);

  } catch (error) {

    console.error(
      "LOAD ORDER ERROR:",
      error
    );
  }
}



/* =========================================
   RENDER ORDER
========================================= */

function renderOrder(order) {

  /* =========================
     CUSTOMER
  ========================= */

  document.getElementById(
    "customerInfo"
  ).innerHTML = `

    <p>
      <strong>Name:</strong>
      ${order.customer?.name || "N/A"}
    </p>

    <p>
      <strong>Email:</strong>
      ${order.customer?.email || "N/A"}
    </p>

    <p>
      <strong>Phone:</strong>
      ${order.customer?.phone || "N/A"}
    </p>

    <p>
      <strong>Address:</strong>
      ${order.customer?.address || "N/A"}
    </p>

    <p>
      <strong>Pincode:</strong>
      ${order.customer?.pincode || "N/A"}
    </p>
  `;



  /* =========================
     MANUFACTURING
  ========================= */

  document.getElementById(
    "manufacturingInfo"
  ).innerHTML = `

    <p>
      <strong>Material:</strong>
      ${order.customOrder?.material || "N/A"}
    </p>

    <p>
      <strong>Color:</strong>
      ${order.customOrder?.color || "N/A"}
    </p>

    <p>
      <strong>Quality:</strong>
      ${order.customOrder?.quality || "N/A"}
    </p>

    <p>
      <strong>Quantity:</strong>
      ${order.customOrder?.quantity || 1}
    </p>

    <p>
      <strong>Total:</strong>
      ₹${order.totalAmount || 0}
    </p>

    <p>
      <strong>Payment:</strong>
      ${order.paymentStatus || "Pending"}
    </p>
  `;



/* =========================
   STL INFO
========================= */

const stlFileUrl =
  order.customOrder?.fileUrl;

document.getElementById(
  "stlInfo"
).innerHTML = `

  <p>
    <strong>File:</strong>
    ${order.customOrder?.originalFileName || "N/A"}
  </p>

  <p>
    <strong>Dimensions:</strong>

    ${
      order.customOrder?.dimensions
        ?

      `
        ${order.customOrder.dimensions.width} ×
        ${order.customOrder.dimensions.height} ×
        ${order.customOrder.dimensions.depth} mm
      `

        :

      "N/A"
    }
  </p>

  ${
    stlFileUrl

      ?

      `

      <a

        href="
          http://localhost:5000/${stlFileUrl.replace(/^\/+/, '')}
        "

        download
      >

        Download STL

      </a>
      `

      :

      `

      <p style="color:#f87171;">
        STL file unavailable
      </p>
      `
  }
`;



  /* =========================
     STATUS
  ========================= */

  document.getElementById(
    "statusInfo"
  ).innerHTML = `

    <p>
      <strong>Production Status:</strong>

      <span class="
        status-badge
        status-${order.productionStatus?.toLowerCase()}
      ">

        ${order.productionStatus}

      </span>
    </p>

    <p>
      <strong>Created:</strong>

      ${new Date(
        order.createdAt
      ).toLocaleString()}
    </p>

    <p>
      <strong>Updated:</strong>

      ${new Date(
        order.updatedAt
      ).toLocaleString()}
    </p>
  `;
}



/* =========================================
   INIT
========================================= */

loadOrder();


/* =========================================
   ARCHIVE ORDER
========================================= */

document
.getElementById(
  "archiveBtn"
)
.addEventListener(
  "click",

  async () => {

    const confirmArchive =
      confirm(

        "Archive this order?"
      );

    if (!confirmArchive)
      return;

    try {

      const response =
        await fetch(

          `http://localhost:5000/api/admin/orders/${orderId}/archive`,

          {

            method: "PATCH"
          }
        );

      const data =
        await response.json();

      if (data.success) {

        alert(
          "Order archived"
        );

        window.location.href =
          "./orders.html";
      }

    } catch (error) {

      console.error(
        "Archive Error:",
        error
      );
    }
  }
);