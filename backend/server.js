const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const orderRoutes = require("./routes/orderRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

const app = express();


const adminRoutes =
  require("./routes/adminRoutes");



// ======================
// WEBHOOK RAW BODY
// IMPORTANT:
// Razorpay webhook signature
// needs raw body
// ======================

app.use(cors());




app.use(

  "/api/admin",

  adminRoutes
);

app.use(
  "/api/payment/webhook",
  express.raw({ type: "application/json" })
);


app.use(
  '/api/stl',
  require('./routes/stlRoutes')
);


app.use(
  '/uploads',
  express.static('uploads')
);

// NORMAL JSON
app.use(express.json());

const path =
  require("path");

app.use(

  "/uploads",

  express.static(

    path.join(
      __dirname,
      "uploads"
    )
  )
);


//app.use('/api/stl', require('./routes/stlRoutes'));

app.use(cors());

// ROUTES
app.use("/api/payment", paymentRoutes);

app.use(
  "/api/orders",
  orderRoutes
);

// ======================
// MONGODB
// ======================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log(
      "MongoDB Connected:",
      mongoose.connection.host
    );
  })
  .catch((err) => {
    console.log(err);
  });

// ======================
// SERVER
// ======================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});