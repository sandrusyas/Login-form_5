// Дані адміністратора
const admin = { username: "admin", password: "12345" };

// Просте шифрування base64
function encrypt(text) {
  return btoa(text);
}
function decrypt(text) {
  return atob(text);
}

// Реєстрація користувача
function register() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!username || !password) return alert("Заповніть усі поля!");

  let users = JSON.parse(localStorage.getItem("users")) || [];
  users.push({
    username: encrypt(username),
    password: encrypt(password)
  });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Користувача зареєстровано!");

  // Зберігаємо ім’я для привітання
  localStorage.setItem("currentUser", username);
}

// Вхід користувача або адміністратора
function login() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if (username === admin.username && password === admin.password) {
    window.location.href = "admin.html";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  const found = users.find(u => decrypt(u.username) === username && decrypt(u.password) === password);
  if (found) {
    localStorage.setItem("currentUser", username);
    window.location.href = "user.html";
  } else {
    alert("Невірний логін або пароль!");
  }
}

// Відображення користувачів (адмін)
function showUsers() {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  const table = document.getElementById("userTable");
  table.innerHTML = "";
  users.forEach(u => {
    let row = `<tr><td>${decrypt(u.username)}</td><td>${decrypt(u.password)}</td></tr>`;
    table.innerHTML += row;
  });
}

// Привітання користувача
function showGreeting() {
  const name = localStorage.getItem("currentUser") || "Користувачу";
  document.getElementById("greeting").textContent = `Вітаємо, ${name}! 👋`;
  document.getElementById("question").textContent = "Як Ваші справи сьогодні?";
}
