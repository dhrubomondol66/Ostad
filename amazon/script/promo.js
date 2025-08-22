// Promo code logic
let promoApplied = false; // flag to prevent multiple usage

document.getElementById("apply-promo").addEventListener("click", () => {
  const code = document.getElementById("promo-code").value.trim().toLowerCase();
  const promoMsg = document.getElementById("promo-message");

  if(promoApplied) {
    promoMsg.textContent = "Promo code has already been applied!";
    return;
  }

  let total = 0;
  cart.forEach(item => total += item.price * item.quantity);

  if(code === "ostad10") {
    total *= 0.9;
    promoMsg.textContent = "10% discount applied!";
    promoMsg.classList.remove("text-red-500");
    promoMsg.classList.add("text-green-500");
    promoApplied = true;
  } else if(code === "ostad50") {
    total *= 0.5;
    promoMsg.textContent = "50% discount applied!";
    promoMsg.classList.remove("text-red-500");
    promoMsg.classList.add("text-green-500");
    promoApplied = true;
  } else {
    promoMsg.textContent = "Invalid Promo Code";
    promoMsg.classList.remove("text-red-500");
    promoMsg.classList.add("text-red-500");
    return;
  }

  cartTotal.innerText = total.toFixed(2);
});

// Reset promo if cart changes
function renderCart() {
  cartItems.innerHTML = "";
  promoApplied = false; // reset promo when cart updates
  document.getElementById("promo-message").textContent = "";

  if(cart.length===0) {
    cartItems.innerHTML = `<p class="text-gray-500">Cart is empty</p>`;
    cartTotal.innerText = 0;
    return;
  }

  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
    const div = document.createElement("div");
    div.className = "flex justify-between items-center";
    div.innerHTML = `
      <span>${item.name} (x${item.quantity})</span>
      <div class="flex items-center space-x-2">
        <button class="px-2 bg-gray-300 rounded hover:bg-gray-400" onclick="changeQty(${item.id}, -1)">-</button>
        <button class="px-2 bg-gray-300 rounded hover:bg-gray-400" onclick="changeQty(${item.id}, 1)">+</button>
        <span class="font-semibold">$${item.price*item.quantity}</span>
        <button class="px-2 hover:text-red-600" onclick="deleteItem(${item.id})">🗑️</button>
      </div>
    `;
    cartItems.appendChild(div);
  });
  cartTotal.innerText = total.toFixed(2);
}
