const menuItems = [
  { name: "Espresso", price: 18000 },
  { name: "Cappuccino", price: 25000 },
  { name: "Latte", price: 28000 },
  { name: "Americano", price: 22000 },
  { name: "Mocha", price: 30000 },
  { name: "Kopi Susu Gula Aren", price: 27000 }
];

const loginForm = document.getElementById("login-form");
const loginPage = document.getElementById("login-page");
const appPage = document.getElementById("app-page");
const welcomeText = document.getElementById("welcome-text");
const menuList = document.getElementById("menu-list");
const cartList = document.getElementById("cart-list");
const totalPrice = document.getElementById("total-price");

let cart = [];
loginForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("username").value;

  if (username.trim() !== "") {
    loginPage.classList.add("hidden");
    appPage.classList.remove("hidden");
    welcomeText.textContent = `Selamat datang, ${username}!`;
    displayMenu();
  }
});

function displayMenu() {
  menuItems.forEach(item => {
    const menuCard = document.createElement("div");
    menuCard.classList.add("menu-item");

    menuCard.innerHTML = `
      <h3>${item.name}</h3>
      <p>Rp ${item.price.toLocaleString("id-ID")}</p>
      <button onclick="addToCart('${item.name}', ${item.price})">Pesan</button>
    `;
     menuList.appendChild(menuCard);
  });
}

function addToCart(name, price) {
  cart.push({ name, price });
  updateCart();
}

function updateCart() {
  cartList.innerHTML = "";
  let total = 0;
   cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - Rp ${item.price.toLocaleString("id-ID")}`;
    cartList.appendChild(li);
    total += item.price;
  });

  totalPrice.textContent = total.toLocaleString("id-ID");
}