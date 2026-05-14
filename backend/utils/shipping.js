// ==========================
// SHIPPING ESTIMATION
// ==========================

function getDeliveryEstimate(pincode) {

  // Ernakulam
  if (/^68(2|3)\d{3}$/.test(pincode)) {
    return {
      eta: "1-2 Days",
      shipping: 60,
      zone: "Ernakulam"
    };
  }

  // Central Kerala
  if (/^68[0-1]\d{3}$/.test(pincode)) {
    return {
      eta: "2-3 Days",
      shipping: 80,
      zone: "Central Kerala"
    };
  }

  // South Kerala
  if (/^69\d{4}$/.test(pincode)) {
    return {
      eta: "3-4 Days",
      shipping: 100,
      zone: "South Kerala"
    };
  }

  // North Kerala
  if (/^67\d{4}$/.test(pincode)) {
    return {
      eta: "4-5 Days",
      shipping: 120,
      zone: "North Kerala"
    };
  }

  // Default
  return {
    eta: "5-7 Days",
    shipping: 150,
    zone: "Other"
  };
}

module.exports = {
  getDeliveryEstimate
};