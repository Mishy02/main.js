const loginForm = document.grtElementById("login-form");
const errorModal = document.grtElementById("error-modal");
const closeModal = document.getElementById("close-modal");

const validCredentials = {
    username: "admin",
    password: "password",
};

loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === validCredentials.username && password === validCredentials.password) {
        loginForm.submit();
    } else {
        errorModal.style.display = "block";
    }
});

closeModal.addEventListener("click", function() {
    errorModal.style.display = "none";
});

window.addEventListener("click", function(e) {
    if (e.target === errorModal) {
        errorModal.style.display = "none";
    }
});

const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebar-toggle");

sidebarToggle.addEventListener("click", function() {
    sidebar.classList.toggle("open");
    sidebarToggle.classList.toggle("rotate");
});
