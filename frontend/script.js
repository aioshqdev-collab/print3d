// ==========================
// CART STATE
// ==========================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ==========================
// SAVE CART
// ==========================
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function goToCart() {
  window.location.href = "cart.html";
}


// Fetch products from backend
async function loadProducts() {
  const res = await fetch("http://localhost:5000/api/products");
  const products = await res.json();

  const grid = document.getElementById("product-grid");
  grid.innerHTML = "";

  products.forEach(p => {
    grid.innerHTML += `
      <div class="product-card">
        <img src="${p.image}">
        <div class="product-info">
          <span>${p.name}</span>
          <span>₹${p.price}</span>
        </div>

        <p>Stock: ${p.stock}</p>

        <button 
          class="add-to-cart-btn"
          ${p.stock === 0 ? "disabled" : ""}
          onclick='addToCart({
            id: "${p._id}",
            name: "${p.name}",
            price: ${p.price},
            image: "${p.image}",
            quantity: 1
          })'>
          ${p.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    `;
  });
}

document.addEventListener("DOMContentLoaded", loadProducts);

// ==========================
// UPDATE CART COUNT (ICON)
// ==========================
function updateCartCount() {
  const cartCount = document.querySelector(".cart-count");

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  cartCount.textContent = totalItems;
}

// ==========================
// ADD TO CART
// ==========================
function addToCart(product) {
  const existingItem = cart.find(item => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push(product);
  }

  saveCart();
  updateCartCount();

  // Smooth feedback instead of alert
  showToast(`${product.name} added to cart`);
}

// ==========================
// TOAST NOTIFICATION
// ==========================
function showToast(message) {
  let toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

// ==========================
// INIT ADD TO CART BUTTONS
// ==========================
function setupAddToCartButtons() {
  const buttons = document.querySelectorAll(".add-to-cart-btn");

  buttons.forEach(button => {
    button.addEventListener("click", (e) => {
      const card = e.target.closest(".product-card");

      const product = {
        id: card.dataset.id,
        name: card.dataset.name,
        price: parseFloat(card.dataset.price),
        image: card.dataset.image,
        quantity: 1
      };

      addToCart(product);
    });
  });
}

// ==========================
// INIT
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  setupAddToCartButtons();
  updateCartCount();
});