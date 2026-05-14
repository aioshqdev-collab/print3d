const form =
  document.getElementById(
    'custom-form'
  );

/* =========================
   Price Calculation
========================= */

function calculatePrice() {

  const material =
    document.getElementById(
      'filament'
    ).value;

  let basePrice = 150;

  /* =========================
     Material Pricing
  ========================= */

  if (material === 'PETG') {

    basePrice += 80;
  }

  if (material === 'TPU') {

    basePrice += 120;
  }

  /* =========================
     Dimension Pricing
  ========================= */

  const dimensions =
    window.modelDimensions;

  if (dimensions) {

    const volumeFactor =

      Number(dimensions.width) +

      Number(dimensions.height) +

      Number(dimensions.depth);

    basePrice +=
      volumeFactor * 2;
  }

  const total =
    Math.round(basePrice);

  document.getElementById(
    'price'
  ).textContent = total;

  return total;
}

/* =========================
   Auto Recalculate
========================= */

document
.getElementById('filament')
.addEventListener(
  'change',
  calculatePrice
);

document
.getElementById('size')
.addEventListener(
  'change',
  calculatePrice
);

/* =========================
   Submit Order
========================= */

document
.getElementById(
  'customCheckoutBtn'
)
.addEventListener(
  'click',
  async (e) => {

    e.preventDefault();

    try {

      /* =========================
         DEBUG
      ========================= */

      console.log(
        'Checkout STL:',
        window.uploadedSTLData
      );

      console.log(
        'Upload Status:',
        window.stlUploadComplete
      );

      console.log(
        'Dimensions:',
        window.modelDimensions
      );

      /* =========================
         Validate STL Upload
      ========================= */

      if (
        window.stlUploadComplete !== true
      ) {

        alert(
          'Please wait for STL upload to finish'
        );

        return;
      }

      if (
        !window.uploadedSTLData
      ) {

        alert(
          'Please upload STL first'
        );

        return;
      }

      /* =========================
         Calculate Price
      ========================= */

      const price =
        calculatePrice();

      /* =========================
         Create Order Object
      ========================= */

      const orderData = {

        customer: {

          name:
            'Custom User',

          phone:
            '9999999999',

          email:
            'customer@test.com',

          address:
            'Kerala',

          pincode:
            '682001'
        },

        items: [],

        customOrder: {

          stlFileId:
            window.uploadedSTLData._id,

          fileUrl:
            window.uploadedSTLData.filePath,

          originalFileName:
            window.uploadedSTLData.originalName,

          material:
            document.getElementById(
              'filament'
            ).value,

          color:
            document.getElementById(
              'color'
            ).value,

          quantity: 1,

          quality:

            document.getElementById(
              'quick'
            ).checked

            ? 'Draft'

            : 'Standard',

          dimensions:
            window.modelDimensions,

          price
        },

        orderStatus:
          'Pending',

        paymentStatus:
          'Pending',

        totalAmount:
          price
      };

      console.log(
        'Sending Order:',
        orderData
      );

      

      /* =========================
         Success
      ========================= */

      /*alert(
  'Custom Order Created!'
      );*/

      /* =========================
        Save Order For Checkout
      ========================= */

      localStorage.setItem(

      'latestCustomOrder',

      JSON.stringify(orderData)
    );

      /* =========================
        Redirect
      ========================= */

      window.location.href =
        './checkout.html';

    } catch (error) {

      console.error(
        'Order Error:',
        error
      );

      alert(
        'Failed to create order'
      );
    }
  }
);