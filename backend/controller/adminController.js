const Order =
  require("../models/Order");

exports.getDashboardStats =
async (req, res) => {

  try {

    const totalOrders =
      await Order.countDocuments();

    const pendingOrders =
      await Order.countDocuments({

        "production.status":
          "Pending"
      });

    const printingOrders =
      await Order.countDocuments({

        "production.status":
          "Printing"
      });

    const completedOrders =
      await Order.countDocuments({

        "production.status":
          "Completed"
      });

    const revenue =
      await Order.aggregate([

        {

          $match: {

            paymentStatus:
              "Paid"
          }
        },

        {

          $group: {

            _id: null,

            total: {

              $sum:
                "$totalAmount"
            }
          }
        }
      ]);

    res.json({

      success: true,

      stats: {

        totalOrders,

        pendingOrders,

        printingOrders,

        completedOrders,

        revenue:
          revenue[0]?.total || 0
      }
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({

      success: false,

      message:
        "Dashboard stats failed"
    });
  }
};


/* =========================================
   GET SINGLE ORDER
========================================= */

exports.getSingleOrder =
async (req, res) => {

  try {

    const order =
      await Order.findById(

        req.params.id
      );

    if (!order) {

      return res.status(404)
      .json({

        success: false,

        message:
          "Order not found"
      });
    }

    res.json({

      success: true,

      order
    });

  } catch (error) {

    console.error(

      "Get Single Order Error:",

      error
    );

    res.status(500).json({

      success: false,

      message:
        "Failed to fetch order"
    });
  }
};



/* =========================================
   ARCHIVE ORDER
========================================= */

exports.archiveOrder =
async (req, res) => {

  try {

    const order =
      await Order.findByIdAndUpdate(

        req.params.id,

        {

          isArchived: true
        },

        {

          new: true
        }
      );

    res.json({

      success: true,

      order
    });

  } catch (error) {

    console.error(
      "Archive Order Error:",
      error
    );

    res.status(500).json({

      success: false
    });
  }
};


/* =========================================
   GET ALL ORDERS
========================================= */

exports.getAllOrders = async (req, res) => {

  try {

    const orders = await Order.find({
      isArchived: false
    })

    .sort({
      createdAt: -1
    });

    res.json({
      success: true,
      orders
    });

  } catch (error) {

    console.log("Get Orders Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch orders"
    });
  }
};

/* =========================================
   DASHBOARD STATS
========================================= */

exports.getDashboardStats =
async (req, res) => {

  try {

    /* =========================
       TOTAL ORDERS
    ========================= */

    const totalOrders =
      await Order.countDocuments();



    /* =========================
       PENDING
    ========================= */

    const pendingOrders =
      await Order.countDocuments({

        productionStatus:
          "Pending"
      });



    /* =========================
       PRINTING
    ========================= */

    const printingOrders =
      await Order.countDocuments({

        productionStatus:
          "Printing"
      });



    /* =========================
       COMPLETED
    ========================= */

    const completedOrders =
      await Order.countDocuments({

        productionStatus:
          "Completed"
      });



    /* =========================
       REVENUE
    ========================= */

    const revenueData =
      await Order.aggregate([

        {

          $match: {

            paymentStatus:
              "Paid"
          }
        },

        {

          $group: {

            _id: null,

            totalRevenue: {

              $sum:
                "$totalAmount"
            }
          }
        }
      ]);



    const totalRevenue =

      revenueData[0]
        ?.totalRevenue || 0;



    /* =========================
       RESPONSE
    ========================= */

    res.json({

      success: true,

      stats: {

        totalOrders,

        pendingOrders,

        printingOrders,

        completedOrders,

        totalRevenue
      }
    });

  } catch (error) {

    console.error(

      "Dashboard Stats Error:",

      error
    );

    res.status(500).json({

      success: false,

      message:
        "Failed to load dashboard stats"
    });
  }
};


exports.getProductionQueue = async (req, res) => {
  try {

    const queue = await Order.find({
      isArchived: false,
      orderStatus: { $in: ["Pending", "Printing"] }
    })
    .sort({ createdAt: 1 })
    .lean();

    res.json({
      success: true,
      queue
    });

  } catch (error) {

    console.log("Queue Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to load production queue"
    });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {

    const { id } = req.params;
    const { status } = req.body;

    const updated = await Order.findByIdAndUpdate(
      id,
      { orderStatus: status },
      { new: true }
    );

    res.json({
      success: true,
      order: updated
    });

  } catch (error) {

    res.status(500).json({
      success: false
    });
  }
};

exports.archiveOrder = async (req, res) => {
  try {

    const { id } = req.params;

    const order = await Order.findByIdAndUpdate(
      id,
      { isArchived: true },
      { new: true }
    );

    res.json({
      success: true,
      order
    });

  } catch (error) {

    res.status(500).json({
      success: false
    });
  }
};