/* =========================================
   PRINT#3D API SERVICE
   api.js
========================================= */


/* =========================================
   CONFIG
========================================= */

const API = {

  BASE_URL:
    "http://localhost:5000/api"
};


/* =========================================
   GENERIC FETCH WRAPPER
========================================= */

async function apiRequest(

  endpoint,

  options = {}

) {

  try {

    const response = await fetch(

      `${API.BASE_URL}${endpoint}`,

      {

        headers: {

          "Content-Type":
            "application/json",

          ...options.headers
        },

        ...options
      }
    );

    const data =
      await response.json();

    if (!response.ok) {

      throw new Error(

        data.message ||

        "API Request Failed"
      );
    }

    return data;

  } catch (error) {

    console.error(

      "API ERROR:",

      error.message
    );

    throw error;
  }
}


/* =========================================
   ORDERS API
========================================= */

const OrdersAPI = {

  /* =========================
     GET ALL ORDERS
  ========================= */

  async getAllOrders() {

    return await apiRequest(
      "/orders"
    );
  },


  /* =========================
     GET SINGLE ORDER
  ========================= */

  async getOrderById(orderId) {

    return await apiRequest(
      `/orders/${orderId}`
    );
  },


  /* =========================
     UPDATE ORDER STATUS
  ========================= */

  async updateOrderStatus(

    orderId,

    orderStatus

  ) {

    return await apiRequest(

      `/orders/${orderId}/status`,

      {

        method: "PUT",

        body: JSON.stringify({

          orderStatus
        })
      }
    );
  },


  /* =========================
     UPDATE PAYMENT STATUS
  ========================= */

  async updatePaymentStatus(

    orderId,

    paymentStatus

  ) {

    return await apiRequest(

      `/orders/${orderId}/payment-status`,

      {

        method: "PUT",

        body: JSON.stringify({

          paymentStatus
        })
      }
    );
  },


  /* =========================
     UPDATE ADMIN NOTES
  ========================= */

  async updateAdminNotes(

    orderId,

    adminNotes

  ) {

    return await apiRequest(

      `/orders/${orderId}/notes`,

      {

        method: "PUT",

        body: JSON.stringify({

          adminNotes
        })
      }
    );
  },


  /* =========================
     DELETE ORDER
  ========================= */

  async deleteOrder(orderId) {

    return await apiRequest(

      `/orders/${orderId}`,

      {

        method: "DELETE"
      }
    );
  }
};


/* =========================================
   STL FILES API
========================================= */

const STLAPI = {

  /* =========================
     GET ALL STL FILES
  ========================= */

  async getAllFiles() {

    return await apiRequest(
      "/stl"
    );
  },


  /* =========================
     GET STL FILE BY ID
  ========================= */

  async getFileById(fileId) {

    return await apiRequest(
      `/stl/${fileId}`
    );
  },


  /* =========================
     DELETE STL FILE
  ========================= */

  async deleteFile(fileId) {

    return await apiRequest(

      `/stl/${fileId}`,

      {

        method: "DELETE"
      }
    );
  },


  /* =========================
     DOWNLOAD STL FILE
  ========================= */

  downloadFile(fileUrl) {

    window.open(fileUrl, "_blank");
  }
};


/* =========================================
   DASHBOARD API
========================================= */

const DashboardAPI = {

  /* =========================
     DASHBOARD STATS
  ========================= */

  async getDashboardStats() {

    return await apiRequest(
      "/admin/dashboard"
    );
  },


  /* =========================
     RECENT ACTIVITY
  ========================= */

  async getRecentActivity() {

    return await apiRequest(
      "/admin/activity"
    );
  },


  /* =========================
     PRODUCTION QUEUE
  ========================= */

  async getProductionQueue() {

    return await apiRequest(
      "/admin/queue"
    );
  }
};


/* =========================================
   CUSTOMERS API
========================================= */

const CustomersAPI = {

  /* =========================
     GET ALL CUSTOMERS
  ========================= */

  async getAllCustomers() {

    return await apiRequest(
      "/customers"
    );
  },


  /* =========================
     GET CUSTOMER ORDERS
  ========================= */

  async getCustomerOrders(

    customerId

  ) {

    return await apiRequest(

      `/customers/${customerId}/orders`
    );
  }
};


/* =========================================
   ANALYTICS API
========================================= */

const AnalyticsAPI = {

  /* =========================
     SALES ANALYTICS
  ========================= */

  async getSalesAnalytics() {

    return await apiRequest(
      "/analytics/sales"
    );
  },


  /* =========================
     PRINT ANALYTICS
  ========================= */

  async getPrintAnalytics() {

    return await apiRequest(
      "/analytics/prints"
    );
  }
};


/* =========================================
   HELPERS
========================================= */


/* =========================
   FORMAT CURRENCY
========================= */

function formatCurrency(amount) {

  return new Intl.NumberFormat(

    "en-IN",

    {

      style: "currency",

      currency: "INR"
    }

  ).format(amount || 0);
}


/* =========================
   FORMAT DATE
========================= */

function formatDate(dateString) {

  if (!dateString)
    return "N/A";

  return new Date(

    dateString

  ).toLocaleDateString(

    "en-IN",

    {

      day: "numeric",

      month: "short",

      year: "numeric"
    }
  );
}


/* =========================
   FORMAT DATETIME
========================= */

function formatDateTime(dateString) {

  if (!dateString)
    return "N/A";

  return new Date(

    dateString

  ).toLocaleString(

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


/* =========================
   GET STATUS BADGE CLASS
========================= */

function getStatusBadgeClass(

  status

) {

  switch (status) {

    case "Completed":
      return "completed";

    case "Printing":
      return "printing";

    case "Cancelled":
      return "cancelled";

    case "Pending":
      return "pending";

    case "Shipped":
      return "paid";

    default:
      return "pending";
  }
}


/* =========================================
   EXPORT GLOBALS
========================================= */

window.API = API;

window.OrdersAPI =
  OrdersAPI;

window.STLAPI =
  STLAPI;

window.DashboardAPI =
  DashboardAPI;

window.CustomersAPI =
  CustomersAPI;

window.AnalyticsAPI =
  AnalyticsAPI;

window.formatCurrency =
  formatCurrency;

window.formatDate =
  formatDate;

window.formatDateTime =
  formatDateTime;

window.getStatusBadgeClass =
  getStatusBadgeClass;