const mongoose =
  require("mongoose");

const printerSchema =
  new mongoose.Schema({

    name: String,

    model: String,

    nozzleSize: String,

    buildVolume: String,

    status: {

      type: String,

      enum: [

        "Idle",

        "Printing",

        "Offline",

        "Maintenance"
      ],

      default: "Idle"
    },

    currentOrder: {

      type:
        mongoose.Schema.Types.ObjectId,

      ref: "Order"
    },

    utilization: {

      type: Number,

      default: 0
    }
  },

  { timestamps: true }
);

module.exports =
  mongoose.model(
    "Printer",
    printerSchema
  );