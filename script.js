// Ir al login
function irLogin() {
    window.location.href = "login.html";
  }
  
  // Volver al inicio
  function volver() {
    window.location.href = "index.html";
  }
  
  // Login
  function login() {
    const user = document.getElementById("user").value;
    const pass = document.getElementById("pass").value;
    const msg = document.getElementById("msg");
  
    if (user === "admin" && pass === "1234") {
      msg.textContent = "Login correcto ✔";
      msg.style.color = "lime";
  
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    } else {
      msg.textContent = "Usuario o contraseña incorrectos";
      msg.style.color = "red";
    }
  }
  
  // ===============================
  // Mostrar nombre del manga
  // ===============================
  const params = new URLSearchParams(window.location.search);
  const manga = params.get("name");
  
  if (manga && document.getElementById("titulo")) {
    document.getElementById("titulo").textContent =
      manga.replace(/-/g, " ").toUpperCase();
  }
  