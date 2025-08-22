let currentView = 'grid'; // default view

function setView(view) {
  currentView = view;
  renderProducts(); // re-render products when view changes
}

function renderProducts(category = "All") {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";

  const filtered = category === "All" 
    ? products 
    : products.filter(p => p.category === category);

  filtered.forEach(product => {
    const div = document.createElement("div");

    if(currentView === 'grid') {
      div.className = "bg-white p-4 rounded shadow flex flex-col items-center";
      div.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="h-32 w-full object-contain mb-2">
        <h3 class="text-lg font-semibold text-center">${product.name}</h3>
        <p class="text-gray-500 text-sm text-center mb-1">${product.desc || "No description available"}</p>
        <p class="text-gray-700 font-bold">$${product.price}</p>
        <button class="mt-2 bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                onclick="addToCart(${product.id})">Add to Cart</button>
      `;
    } else if(currentView === 'list') {
      div.className = "bg-white p-4 rounded shadow flex items-center space-x-4 w-full";
      div.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="h-32 w-32 object-contain">
        <div class="flex-1">
          <h3 class="text-lg font-semibold">${product.name}</h3>
          <p class="text-gray-500 text-sm mb-1">${product.desc || "No description available"}</p>
          <p class="text-gray-700 font-bold">$${product.price}</p>
        </div>
        <button class="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                onclick="addToCart(${product.id})">Add to Cart</button>
      `;
    }

    productList.appendChild(div);
  });

  // Adjust container classes
  if(currentView === 'grid') {
    productList.className = "grid grid-cols-3 gap-4"; // grid: 3 per row
  } else {
    productList.className = "flex flex-col gap-4"; // list: one per row
  }
}
