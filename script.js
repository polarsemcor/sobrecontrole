// Encolher o header ao rolar
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    if (window.scrollY > 60) {
        header.classList.add("shrink");
    } else {
        header.classList.remove("shrink");
    }
});

// Menu mobile toggle
document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("menu-toggle");
    const navbar = document.getElementById("navbar");

    if (toggle && navbar) {
        toggle.addEventListener("click", () => {
            navbar.classList.toggle("active");
        });
    }
});