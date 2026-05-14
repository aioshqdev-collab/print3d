const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({

  service: "gmail",

  auth: {

    user: process.env.EMAIL_USER,

    pass: process.env.EMAIL_PASS
  }
});

const sendOrderEmail = async ({

  to,

  customerName,

  orderId,

  amount,

  eta,

  shipping

}) => {

  const mailOptions = {

    from: process.env.EMAIL_USER,

    to,

    subject: "Print#3D Order Confirmation",

    html: `
      <div style="
        font-family: Arial;
        padding: 20px;
      ">

        <h2>
          Order Confirmed ✅
        </h2>

        <p>
          Hello ${customerName},
        </p>

        <p>
          Your payment was successful
          and your order has been placed.
        </p>

        <hr>

        <h3>Order Details</h3>

        <p>
          <strong>Order ID:</strong>
          ${orderId}
        </p>

        <p>
          <strong>Amount Paid:</strong>
          ₹${amount}
        </p>

        <p>
          <strong>Estimated Delivery:</strong>
          ${eta}
        </p>

        <p>
          <strong>Shipping Charge:</strong>
          ₹${shipping}
        </p>

        <hr>

        <p>
          Orders are dispatched from
          <strong>
            Tripunithura, Ernakulam
          </strong>.
        </p>

        <p>
          Thank you for choosing
          <strong>Print#3D</strong>.
        </p>

      </div>
    `
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendOrderEmail;