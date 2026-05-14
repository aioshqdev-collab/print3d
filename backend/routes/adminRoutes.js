const express =
  require("express");

const router =
  express.Router();

const {

  getAllOrders,

  getDashboardStats,

  getSingleOrder,

  archiveOrder

} = require(
  "../controller/adminController"
);

const adminController = require("../controller/adminController");

/* =========================================
   GET ORDERS
========================================= */


router.get(

  "/orders/:id",

  getSingleOrder
);

router.patch(

  "/orders/:id/archive",

  archiveOrder
);


router.get(
  "/orders",
  getAllOrders
);

router.get(

  "/stats",

  getDashboardStats
);


router.get("/queue", adminController.getProductionQueue);

router.patch("/order/:id/status", adminController.updateOrderStatus);

router.patch("/order/:id/archive", adminController.archiveOrder);

module.exports =
  router;