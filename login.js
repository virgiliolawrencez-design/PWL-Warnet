function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    // cek sederhana
    if (user === "admin" && pass === "12345") {
        window.location.href = "afa.html"; 
    } else {
        alert("Username atau Password salah!");
    }
}

function togglePassword() {
    const passwordField = document.getElementById("password");
    const toggleBtn = document.querySelector(".toggle-password");

    if (passwordField.type === "password") {
        passwordField.type = "text";
        toggleBtn.textContent = "🙂"; // ubah ikon
    } else {
        passwordField.type = "password";
        toggleBtn.textContent = "😌";
    }
}