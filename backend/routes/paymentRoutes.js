const express = require("express");

const router = express.Router();

const Razorpay = require("razorpay");

const crypto = require("crypto");

const Order = require("../models/Order");

const sendOrderEmail = require("../utils/sendEmail");

const {
  getDeliveryEstimate
} = require("../utils/shipping");


// ==========================
// RAZORPAY INSTANCE
// ==========================
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});




// ==========================
// SHIPPING ESTIMATE API
// ==========================
router.get(
  "/shipping/:pincode",
  async (req, res) => {

    try {

      const pin =
        req.params.pincode;

      // Kerala only
      const isKerala =
        /^(67\d{4}|68\d{4}|69\d{4})$/
        .test(pin);

      if (!isKerala) {

        return res.status(400).json({

          success: false,

          message:
            "Currently delivery is available only within Kerala"
        });
      }

      // Blocked areas
      const blockedPincodes = [

        "685509",

        "670704",

        "679334"
      ];

      if (
        blockedPincodes.includes(pin)
      ) {

        return res.status(400).json({

          success: false,

          message:
            "Delivery unavailable in this area"
        });
      }

      // Shipping calculation
      const shippingInfo =
        getDeliveryEstimate(pin);

      res.json({

        success: true,

        shippingInfo
      });

    } catch (err) {

      console.log(err);

      res.status(500).json({

        success: false,

        message: "Failed to calculate shipping"
      });
    }
  }
);





// ==========================
// CREATE ORDER
// ==========================
router.post("/create-order", async (req, res) => {

  try {

    const {
      amount,
      customer,
      items
    } = req.body;

    console.log(
      "Create Order Request:",
      req.body
    );



    // ==========================
    // VALIDATE AMOUNT
    // ==========================
    if (!amount) {

      return res.status(400).json({

        success: false,

        message: "Amount is required"
      });
    }



    // ==========================
    // VALIDATE CUSTOMER
    // ==========================
    if (!customer) {

      return res.status(400).json({

        success: false,

        message: "Customer details missing"
      });
    }



    // ==========================
    // VALIDATE PINCODE
    // ==========================
    const pin =
      customer?.pincode;

    if (!pin) {

      return res.status(400).json({

        success: false,

        message: "Pincode is required"
      });
    }



    // ==========================
    // KERALA ONLY
    // ==========================
    const isKerala =
      /^(67\d{4}|68\d{4}|69\d{4})$/
      .test(pin);

    if (!isKerala) {

      return res.status(400).json({

        success: false,

        message:
          "Currently delivery is available only within Kerala"
      });
    }



    // ==========================
    // BLOCK REMOTE AREAS
    // ==========================
    const blockedPincodes = [

      "685509",

      "670704",

      "679334"
    ];

    if (
      blockedPincodes.includes(pin)
    ) {

      return res.status(400).json({

        success: false,

        message:
          "Delivery unavailable in this area"
      });
    }



    // ==========================
    // SHIPPING CALCULATION
    // ==========================
    const shippingInfo =
      getDeliveryEstimate(pin);

    console.log(
      "Shipping Info:",
      shippingInfo
    );



    // ==========================
    // FINAL AMOUNT
    // ==========================
    const shippingCharge =
      shippingInfo.shipping || 0;

    const finalAmount =
      Number(amount) + shippingCharge;

    console.log(
      "Final Amount:",
      finalAmount
    );



    // ==========================
    // CREATE RAZORPAY ORDER
    // ==========================
    const options = {

      amount:
        finalAmount * 100,

      currency: "INR",

      receipt:
        "receipt_" + Date.now(),

      notes: {

        customerName:
          customer.name || "",

        customerPhone:
          customer.phone || "",

        customerPincode:
          customer.pincode || "",

        eta:
          shippingInfo.eta || ""
      }
    };



    const order =
      await razorpay.orders.create(
        options
      );

    console.log(
      "Razorpay Order Created:",
      order.id
    );



    // ==========================
    // RESPONSE
    // ==========================
    res.json({

      success: true,

      order,

      shippingInfo,

      finalAmount
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      success: false,

      message:
        err.message ||
        "Failed to create order"
    });
  }
});




// ==========================
// VERIFY PAYMENT
// ==========================
router.post("/verify", async (req, res) => {

  try {

    const {

      razorpay_order_id,

      razorpay_payment_id,

      razorpay_signature,

      customer,

      items,

      totalAmount,

      

    } = req.body;



    console.log(
      "Verify Request:",
      req.body
    );



    // ==========================
    // VALIDATE REQUIRED DATA
    // ==========================
    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {

      return res.status(400).json({

        success: false,

        message:
          "Missing payment details"
      });
    }



    // ==========================
    // CREATE SIGNATURE
    // ==========================
    const body =
      razorpay_order_id +
      "|" +
      razorpay_payment_id;



    const expectedSignature =
      crypto
        .createHmac(
          "sha256",
          process.env.RAZORPAY_SECRET
        )
        .update(body.toString())
        .digest("hex");



    // ==========================
    // VERIFY SIGNATURE
    // ==========================
    if (
      expectedSignature !==
      razorpay_signature
    ) {

      return res.status(400).json({

        success: false,

        message:
          "Invalid signature"
      });
    }

    const shippingInfo =
    getDeliveryEstimate(
      customer.pincode
    );

    // ==========================
    // SAVE ORDER
    // ==========================
    const order = new Order({

  customer,

  items,

  customOrder:

  items.find(
    item => item.custom
  )?.customOrder || {},

  totalAmount:
    totalAmount +
    (shippingInfo?.shipping || 0),

  shippingInfo,

  paymentStatus: "Paid",

  razorpayOrderId:
    razorpay_order_id,

  razorpayPaymentId:
    razorpay_payment_id,

  orderStatus: "Pending"
});



    await order.save();



    console.log(
      "Order Saved:",
      order._id
    );



    // ==========================
    // SEND EMAIL
    // ==========================
    await sendOrderEmail({

  to: customer.email,

  customerName: customer.name,

  orderId: order._id,

  amount: totalAmount,

  eta: shippingInfo.eta,

  shipping: shippingInfo.shipping
});



    // ==========================
    // RESPONSE
    // ==========================
    res.json({

      success: true,

      message:
        "Payment verified successfully",

      orderId:
        order._id
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({

      success: false,

      message:
        "Verification failed"
    });
  }
});




// ==========================
// RAZORPAY WEBHOOK
// ==========================
router.post("/webhook", async (req, res) => {

  try {

    const webhookSecret =
      process.env.RAZORPAY_WEBHOOK_SECRET;

    const signature =
      req.headers["x-razorpay-signature"];

    const body = req.body;

    const expectedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(body)
      .digest("hex");

    if (expectedSignature !== signature) {

      console.log("Invalid Webhook Signature");

      return res
        .status(400)
        .json({ success: false });
    }

    const event = JSON.parse(body.toString());

    console.log(
      "Webhook Event:",
      event.event
    );

    if (event.event === "payment.captured") {

      const payment =
        event.payload.payment.entity;

      console.log(
        "Payment Captured:",
        payment.id
      );
    }

    if (event.event === "payment.failed") {

      const payment =
        event.payload.payment.entity;

      console.log(
        "Payment Failed:",
        payment.id
      );
    }

    res.status(200).json({
      success: true
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false
    });
  }
});




module.exports = router;