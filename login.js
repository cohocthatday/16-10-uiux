// login.js
const accounts = [
  { email: "admin@example.com", password: "123456", role: "admin", name: "Quản trị viên" },
  { email: "user@example.com", password: "123456", role: "user", name: "Người dùng" }
];

document.getElementById("loginBtn").addEventListener("click", () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const error = document.getElementById("error");

  const user = accounts.find(acc => acc.email === email && acc.password === password);

  if (user) {
    // Lưu user đăng nhập vào localStorage
    localStorage.setItem("currentUser", JSON.stringify({
      email: user.email,
      role: user.role,
      name: user.name
    }));

    // Chuyển hướng theo quyền
    if (user.role === "admin") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "home.html";
    }
  } else {
    error.textContent = "Sai email hoặc mật khẩu!";
  }
});
