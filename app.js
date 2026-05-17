const app = document.getElementById("app");

function renderHome() {
  app.innerHTML = `
    <h1>Welcome to ShopSmart</h1>
    <p>Your one-stop e-commerce catalog</p>
  `;
}

function renderProducts() {
  app.innerHTML = `
    <h1>Products</h1>
    <div class="grid">
      ${products.map(p => `
        <div class="card">
          <img src="${p.img}" />
          <h3>${p.name}</h3>
          <p>₹${p.price}</p>
          <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      `).join("")}
    </div>
  `;
}

function renderCart() {
  app.innerHTML = `
    <h1>Cart</h1>
    <ul>
      ${cart.map(item => `
        <li>${item.name} - ₹${item.price}</li>
      `).join("")}
    </ul>
  `;
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  alert("Added to cart!");
}