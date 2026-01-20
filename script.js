const products = [
  { id: 1, name: "Laptop", price: 50000, category: "electronics", image: "https://th.bing.com/th/id/OIP.-7I1S54uC6PY72njLZ6b8wHaEK?w=269&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
  { id: 2, name: "Phone", price: 80000, category: "electronics", image: "https://th.bing.com/th/id/OIP.0tO75yPRmivfuDgfICJGewHaEU?w=305&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
  { id: 3, name: "Headphones", price: 3000, category: "accessories", image: "https://th.bing.com/th/id/OIP.AJiBRvNDWY38FE0Grnw99QHaE8?w=256&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" },
  { id: 4, name: "Smartwatch", price: 8000, category: "accessories", image: "https://th.bing.com/th/id/OIP.iA691_dV8-V1XAzRzg3mjQHaEK?w=288&h=150&c=6&o=7&dpr=1.3&pid=1.7&rm=3" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderProducts(list = products) {
  const container = document.getElementById("product-list");
  container.innerHTML = "";
  list.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    container.appendChild(div);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  updateCart();
}

function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  document.getElementById("cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function showCart() {
  document.getElementById("cart").classList.remove("hidden");
  const items = document.getElementById("cart-items");
  items.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
    const li = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML = `
      ${item.name} - ₹${item.price * item.quantity}
      <div>
        <button onclick="changeQuantity(${item.id}, -1)">-</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${item.id}, 1)">+</button>
        <button onclick="removeFromCart(${item.id})">❌</button>
      </div>
    `;
    items.appendChild(li);
  });
  document.getElementById("cart-total").textContent = total;
}

function hideCart() {
  document.getElementById("cart").classList.add("hidden");
}

function changeQuantity(id, delta) {
  const item = cart.find(p => p.id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter(p => p.id !== id);
  updateCart();
  showCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
  showCart();
}

function checkout() {
  alert("Checkout successful! (Demo only)");
  cart = [];
  updateCart();
  hideCart();
}

function filterProducts() {
  const query = document.getElementById("search").value.toLowerCase();
  const category = document.getElementById("category").value;
  const maxPrice = document.getElementById("priceRange").value;
  document.getElementById("priceLabel").textContent = `Max: ₹${maxPrice}`;

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query) &&
    (category === "" || p.category === category) &&
    p.price <= maxPrice
  );
  renderProducts(filtered);
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

// Initial render
renderProducts();
updateCart();