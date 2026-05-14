const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  // ==========================
  // ORDER META
  // ==========================
  orderId: {
    type: String,
    unique: true
  },

  orderType: {
    type: String,
    enum: ["store", "custom"],
    default: "store"
  },



  // ==========================
  // CUSTOMER INFO
  // ==========================
  customer: {

    name: String,

    phone: String,

    email: String,

    address: String,

    pincode: String,
  },



  // ==========================
  // STORE PRODUCTS
  // ==========================
  items: [
    {
      productId: String,

      name: String,

      quantity: Number,

      price: Number,

      image: String,

      custom: Boolean,

      details: {

        modelName: String,

        filament: String,

        size: String,
      }
    }
  ],



  // ==========================
  // CUSTOM 3D PRINT ORDER
  // ==========================
  customOrder: {

    stlFileId: {

      type: mongoose.Schema.Types.ObjectId,

      ref: 'STLFile'
    },

    fileUrl: String,

    originalFileName: String,



    // ==========================
    // PRINT SETTINGS
    // ==========================
    material: {
      type: String,
      default: "PLA"
    },

    color: {
      type: String,
      default: "Black"
    },

    quantity: {
      type: Number,
      default: 1
    },

    quality: {

      type: String,

      default: 'Standard'
    },



    // ==========================
    // MODEL DIMENSIONS
    // ==========================
    dimensions: {

      width: Number,

      height: Number,

      depth: Number
    },



    // ==========================
    // SLICING DATA
    // ==========================
    estimatedPrintTime: String,

    estimatedWeight: Number,

    nozzleSize: {
      type: String,
      default: "0.4mm"
    },

    layerHeight: {
      type: String,
      default: "0.2mm"
    },

    infill: {
      type: String,
      default: "20%"
    },

    supports: {
      type: Boolean,
      default: false
    },



    // ==========================
    // ADVANCED PRINT SETTINGS
    // ==========================
    printSettings: {

      orientation: String,

      adhesionType: String,

      supportType: String,

      slicerNotes: String,

      printerProfile: String
    },



    // ==========================
    // PRICING
    // ==========================
    price: Number
  },



  // ==========================
  // SHIPPING
  // ==========================
  shippingInfo: {

    shipping: {
      type: Number,
      default: 0
    },

    eta: {
      type: String,
      default: "3-5 business days"
    },

    trackingNumber: String,

    courier: String
  },



  // ==========================
  // PAYMENT
  // ==========================
  totalAmount: Number,

  paymentStatus: {

    type: String,

    enum: [
      "Pending",
      "Paid",
      "Failed",
      "Refunded"
    ],

    default: "Pending"
  },

  /* ==========================
   ARCHIVE
========================== */

isArchived: {

  type: Boolean,

  default: false
},

  razorpayOrderId: String,

  razorpayPaymentId: String,



  // ==========================
  // PRODUCTION PIPELINE
  // ==========================
  productionStatus: {

    type: String,

    enum: [

      "Pending",

      "Processing",

      "Queued",

      "Printing",

      "Post-Processing",

      "Quality Check",

      "Completed",

      "Shipped",

      "Cancelled"
    ],

    default: "Pending"
  },



  // ==========================
  // PRODUCTION MANAGEMENT
  // ==========================
  assignedPrinter: {

    type: String,

    default: null
  },

  assignedOperator: {

    type: String,

    default: null
  },

  priorityLevel: {

    type: String,

    enum: [
      "Low",
      "Normal",
      "High",
      "Urgent"
    ],

    default: "Normal"
  },



  // ==========================
  // ADMIN NOTES
  // ==========================
  adminNotes: [

    {
      note: String,

      createdBy: String,

      createdAt: {
        type: Date,
        default: Date.now
      }
    }
  ],



  // ==========================
  // PRODUCTION TIMESTAMPS
  // ==========================
  productionStartedAt: Date,

  productionCompletedAt: Date,

  shippedAt: Date,



  // ==========================
  // INTERNAL FLAGS
  // ==========================
  isCustomOrder: {
    type: Boolean,
    default: false
  },

  isArchived: {
    type: Boolean,
    default: false
  }

}, { timestamps: true });



// ==========================
// INDEXING
// ==========================
orderSchema.index({ orderId: 1 });

orderSchema.index({ productionStatus: 1 });

orderSchema.index({ paymentStatus: 1 });

orderSchema.index({ createdAt: -1 });

orderSchema.index({ "customer.email": 1 });



module.exports =
  mongoose.models.Order ||
  mongoose.model("Order", orderSchema);