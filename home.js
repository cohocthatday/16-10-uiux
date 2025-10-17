// home.js

// Lấy người dùng đang đăng nhập
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

// Nếu chưa đăng nhập → quay về login
if (!currentUser) {
  alert("Bạn cần đăng nhập!");
  window.location.href = "login.html";
}

// Nếu là admin → tự động chuyển về trang quản trị
else if (currentUser.role === "admin") {
  alert("Tài khoản admin không thể truy cập trang người dùng!");
  window.location.href = "admin.html";
}

// Tạo dữ liệu sản phẩm mặc định nếu chưa có
const defaultProducts = [
  { name: "iPhone 15", price: 25000000, desc: "Điện thoại cao cấp", img: "https://via.placeholder.com/200" },
  { name: "MacBook Air", price: 32000000, desc: "Laptop mỏng nhẹ", img: "https://via.placeholder.com/200" },
];
const products = JSON.parse(localStorage.getItem("products")) || defaultProducts;
localStorage.setItem("products", JSON.stringify(products));

// Render danh sách sản phẩm
const list = document.getElementById("productList");
if (list) {
  list.innerHTML = products.map(p => `
    <div class="card">
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <p><b>${p.price.toLocaleString()}₫</b></p>
    </div>
  `).join("");
}

// Nút đăng xuất
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
});
