const products = [
  // Laptops
  { id: 1, name: "Asus ZenBook", price: 1200, category: "Laptop", image: "images/ASUS-Zenbook.png", desc:"Lightweight and powerful laptop" },
  { id: 2, name: "Asus VivoBook", price: 1100, category: "Laptop", image: "images/asus_vivobook.png", desc:"Everyday laptop with sleek design" },
  { id: 3, name: "HP Pavilion", price: 1150, category: "Laptop", image: "images/HP-Pavilion.jpg", desc:"Reliable HP notebook" },
  { id: 4, name: "Lenovo ThinkPad", price: 1250, category: "Laptop", image: "images/lenevo_thinkpad.jpg", desc:"Business laptop with durability" },
  { id: 5, name: "Samsung Notebook", price: 1200, category: "Laptop", image: "images/samsung_notebook.png", desc:"Samsung lightweight notebook" },
  { id: 6, name: "MacBook Air", price: 1300, category: "Laptop", image: "images/macbook_air.jpg", desc:"Apple MacBook Air" },
  { id: 7, name: "MacBook Pro", price: 2000, category: "Laptop", image: "images/macbook_pro.jpg", desc:"Apple high-performance laptop" },
  { id: 8, name: "Dell Inspiron", price: 1100, category: "Laptop", image: "images/dell_inspiron.jpg", desc:"Dell Inspiron laptop" },

  // Headphones
  { id: 9, name: "Apple AirPods", price: 150, category: "Headphone", image: "images/apple_airpods.jpg", desc:"Wireless earbuds" },
  { id: 10, name: "Apple AirPods Pro", price: 200, category: "Headphone", image: "images/apple_airpods_pro.jpg", desc:"Noise-cancelling earbuds" },
  { id: 11, name: "Samsung Galaxy Buds", price: 150, category: "Headphone", image: "images/samsung_buds.jpg", desc:"Samsung wireless earbuds" },
  { id: 12, name: "OnePlus Buds", price: 130, category: "Headphone", image: "images/oneplus_buds.jpg", desc:"Affordable wireless earbuds" },
  { id: 13, name: "Xiaomi Earbuds", price: 100, category: "Headphone", image: "images/xiaomi_earbuds.jpg", desc:"Budget-friendly earbuds" },
  { id: 14, name: "Neckband Bluetooth", price: 120, category: "Headphone", image: "images/neckband.jpg", desc:"Neckband style earbuds" },

  // Smartphones
  { id: 15, name: "Samsung S25 Ultra", price: 800, category: "Smartphone", image: "images/samsung_s25_ultra.jpg", desc:"High-end Samsung phone" },
  { id: 16, name: "Samsung S25", price: 700, category: "Smartphone", image: "images/samsung_s25.jpg", desc:"Mid-range Samsung phone" },
  { id: 17, name: "Samsung S25 Plus", price: 750, category: "Smartphone", image: "images/samsung_s25_plus.jpg", desc:"Plus version with bigger screen" },
  { id: 18, name: "Apple iPhone 15 Pro Max", price: 1200, category: "Smartphone", image: "images/iphone_15_pro_max.jpg", desc:"Flagship Apple phone" },
  { id: 19, name: "Apple iPhone 15 Pro", price: 1100, category: "Smartphone", image: "images/iphone_15_pro.jpg", desc:"Pro model iPhone" },
  { id: 20, name: "Apple iPhone 15", price: 1000, category: "Smartphone", image: "images/iphone_15.jpg", desc:"Standard iPhone 15" },

  // Backpacks
  { id: 21, name: "Travel Backpack", price: 60, category: "Backpack", image: "images/travel_backpack.jpg", desc:"Perfect for travel" },
  { id: 22, name: "Laptop Backpack", price: 70, category: "Backpack", image: "images/laptop_backpack.jpg", desc:"Laptop-friendly backpack" },
  { id: 23, name: "School Backpack", price: 50, category: "Backpack", image: "images/school_backpack.jpg", desc:"For students" },
  { id: 24, name: "Casual Backpack", price: 55, category: "Backpack", image: "images/casual_backpack.jpg", desc:"Everyday use backpack" },

  // Smartwatches
  { id: 25, name: "Apple Watch Series 9", price: 100, category: "Smartwatch", image: "images/apple_watch.jpg", desc:"Apple smartwatch" },
  { id: 26, name: "Samsung Galaxy Watch 6", price: 120, category: "Smartwatch", image: "images/samsung_watch.jpg", desc:"Samsung smartwatch" },
  { id: 27, name: "Fitbit Versa 4", price: 90, category: "Smartwatch", image: "images/fitbit_versa.jpg", desc:"Fitbit activity tracker" },
  { id: 28, name: "Garmin Venu 3", price: 110, category: "Smartwatch", image: "images/garmin_venu.jpg", desc:"Garmin smartwatch" },

  // Electronics
  { id: 29, name: "Power Bank 10000mAh", price: 50, category: "Electronics", image: "images/power_bank.jpg", desc:"Portable power bank" },
  { id: 30, name: "Wireless Charger", price: 45, category: "Electronics", image: "images/wireless_charger.jpg", desc:"Qi charger" },
  { id: 31, name: "USB-C Hub", price: 60, category: "Electronics", image: "images/usb_hub.jpg", desc:"Multiport hub" },
  { id: 32, name: "Portable Speaker", price: 80, category: "Electronics", image: "images/portable_speaker.jpg", desc:"Bluetooth speaker" },
  { id: 33, name: "HDMI Cable", price: 20, category: "Electronics", image: "images/hdmi_cable.jpg", desc:"HDMI cable for TV" },
];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

let cart = [];
let view = "grid";//it's show product in grid default

// Render products
function renderProducts(category = "All") {
  productList.innerHTML = "";
  const filtered = category === "All" ? products : products.filter(p => p.category === category);

  filtered.forEach(product => {
    const div = document.createElement("div");
    div.className = view === "grid"
      ? "bg-white p-4 rounded shadow flex flex-col items-center"
      : "bg-white p-4 rounded shadow flex flex-row items-center space-x-4";

    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="${view==='grid' ? 'h-32 w-full object-contain mb-2' : 'h-24 w-24 object-contain'}">
      <div class="flex flex-col ${view==='list' ? 'flex-1' : ''} items-center ${view==='list' ? 'text-left' : ''}">
        <h3 class="text-lg font-semibold text-center">${product.name}</h3>
        <p class="text-gray-500 text-sm text-center mb-1">${product.desc || "No description available"}</p>
        <p class="text-gray-700 font-bold">$${product.price}</p>
        <button class="mt-2 bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
    productList.appendChild(div);
  });

  // Adjust grid columns for responsive
  if(view==='grid') {
    productList.className = "grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-4";
  } else {
    productList.className = "flex flex-col gap-2";
  }
}

// Add to cart
function addToCart(id) {
  const item = cart.find(p => p.id === id);
  if(item) item.quantity++;
  else {
    const product = products.find(p => p.id === id);
    cart.push({...product, quantity: 1});
  }
  renderCart();
}

// Render cart
function renderCart() {
  cartItems.innerHTML = "";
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
  cartTotal.innerText = total;
}

// Change quantity
function changeQty(id, change) {
  const item = cart.find(p => p.id===id);
  if(item) {
    item.quantity += change;
    if(item.quantity <= 0) deleteItem(id);
    renderCart();
  }
}

// Delete item
function deleteItem(id) {
  cart = cart.filter(p => p.id!==id);
  renderCart();
}

// Clear cart
function clearCart() {
  cart = [];
  renderCart();
}

// Checkout
document.getElementById("checkout-btn").addEventListener("click", ()=>{
  if(cart.length===0) alert("Your cart is empty!");
  else {
    alert("Thank you for your purchase!");
    clearCart();
  }
});

// Toggle Grid/List view
function setView(v){
  view = v;
  renderProducts();
}

// Initial render
renderProducts();
