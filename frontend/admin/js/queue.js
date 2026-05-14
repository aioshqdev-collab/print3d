async function loadQueue() {

  try {

    const res = await fetch(
      "http://localhost:5000/api/admin/queue"
    );

    const data = await res.json();

    const container =
      document.getElementById("queueList");

    container.innerHTML = "";

    if (!data.orders.length) {
      container.innerHTML = "<p>No active production orders</p>";
      return;
    }

    data.orders.forEach(order => {

      container.innerHTML += `
        <div class="queue-item">

          <h4>Order #${order._id}</h4>

          <p>
            ${order.customOrder?.originalFileName || "Custom Print"}
          </p>

          <p>
            Material: ${order.customOrder?.material || "-"}
          </p>

          <p>
            Status: ${order.productionStatus}
          </p>

          <a href="./order-detail.html?id=${order._id}">
            View
          </a>

        </div>
      `;
    });

  } catch (err) {
    console.error("Queue Load Error:", err);
  }
}

loadQueue();