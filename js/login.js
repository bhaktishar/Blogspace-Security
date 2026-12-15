const loginForm = document.getElementById('loginForm');

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email === "test@gmail.com" && password === "password123") {
        window.location.href = "blogs.html";
    }

    else {
        alert("Invalid email or password!")
    }
});