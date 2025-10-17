const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (!currentUser || currentUser.role !== "admin") {
  alert("Không có quyền truy cập!");
  window.location.href = "login.html";
}

let users = JSON.parse(localStorage.getItem("users")) || [
  { name: "Quản trị viên", email: "admin@example.com", role: "admin" },
  { name: "Người dùng", email: "user@example.com", role: "user" }
];

let products = JSON.parse(localStorage.getItem("products")) || [];

const renderUsers = () => {
  const table = document.getElementById("userTable");
  table.innerHTML = users.map((u, i) => `
    <tr>
      <td>${u.name}</td><td>${u.email}</td><td>${u.role}</td>
      <td class="actions"><button onclick="deleteUser(${i})">Xóa</button></td>
    </tr>
  `).join("");
  localStorage.setItem("users", JSON.stringify(users));
};

const renderProducts = () => {
  const table = document.getElementById("productTable");
  table.innerHTML = products.map((p, i) => `
    <tr>
      <td>${p.name}</td>
      <td>${p.price.toLocaleString()}₫</td>
      <td>${p.desc}</td>
      <td><img src="${p.img}" width="50"></td>
      <td class="actions"><button onclick="deleteProduct(${i})">Xóa</button></td>
    </tr>
  `).join("");
  localStorage.setItem("products", JSON.stringify(products));
};

document.getElementById("addUserBtn").addEventListener("click", () => {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const role = roleSelect.value;
  if (name && email) {
    users.push({ name, email, role });
    renderUsers();
  }
});

document.getElementById("addProductBtn").addEventListener("click", () => {
  const name = pname.value.trim();
  const price = +pprice.value;
  const desc = pdesc.value.trim();
  const img = pimg.value.trim() || "https://via.placeholder.com/200";
  if (name && price) {
    products.push({ name, price, desc, img });
    renderProducts();
  }
});

window.deleteUser = (i) => { users.splice(i, 1); renderUsers(); };
window.deleteProduct = (i) => { products.splice(i, 1); renderProducts(); };

document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
});

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const roleSelect = document.getElementById("role");

renderUsers();
renderProducts();
