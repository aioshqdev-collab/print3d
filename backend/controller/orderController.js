const Order =
  require("../models/Order");

const Product =
  require("../models/Product");

exports.createOrder =
  async (req, res) => {

    try {

      /* =========================
         Save Order
      ========================= */

      const order =
        new Order(req.body);

      const savedOrder =
        await order.save();

      /* =========================
         Update Product Stock
         ONLY for normal products
      ========================= */

      if (
        req.body.items &&
        req.body.items.length > 0
      ) {

        for (
          let item of req.body.items
        ) {

          if (item.productId) {

            await Product.findByIdAndUpdate(

              item.productId,

              {

                $inc: {

                  stock:
                    -item.quantity
                }
              }
            );
          }
        }
      }

      /* =========================
         Success
      ========================= */

      res.json({

        success: true,

        order: savedOrder
      });

    } catch (error) {

      console.error(
        "Create Order Error:",
        error
      );

      res.status(500).json({

        success: false,

        message:
          "Failed to create order"
      });
    }
  };