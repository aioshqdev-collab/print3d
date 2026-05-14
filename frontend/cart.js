// ==========================
// LOAD CART
// ==========================
let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
} catch (e) {
  cart = [];
}

// ==========================
// RENDER CART
// ==========================
function renderCart() {
  const container = document.getElementById("cart-items");
  const totalBox = document.getElementById("cart-total");

  if (!container || !totalBox) return;

  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = "<p class='empty-cart'>Your cart is empty</p>";
    totalBox.innerHTML = "";
    return;
  }

  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <img src="${item.image}">
      
      <div class="cart-details">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
      </div>

      <div class="cart-controls">
        <button onclick="changeQty('${item.id}', -1)">-</button>
        <span>${item.quantity}</span>
        <button onclick="changeQty('${item.id}', 1)">+</button>
      </div>

      <button class="remove-btn" onclick="animateRemove(this, '${item.id}')">
        Remove
      </button>
    `;

    container.appendChild(div);
  });

  totalBox.innerHTML = `Total: ₹${total}`;
}

// ==========================
// CHANGE QUANTITY
// ==========================
function changeQty(id, delta) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += delta;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  saveCart();
  renderCart();
}

// ==========================
// REMOVE WITH ANIMATION
// ==========================
function animateRemove(button, id) {
  const item = button.closest(".cart-item");

  if (item) {
    item.classList.add("removing");
  }

  setTimeout(() => {
    removeItem(id);
  }, 300);
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
}

// ==========================
// SAVE CART
// ==========================
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ==========================
// NAVIGATION
// ==========================
function goToCheckout() {
  window.location.href = "checkout.html";
}

// ==========================
// INIT (only after DOM loads)
// ==========================
document.addEventListener("DOMContentLoaded", renderCart);