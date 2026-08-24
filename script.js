const form = document.getElementById("customRequestForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    formMessage.textContent =
        `Thanks, ${name}! Your custom request has been received. Will will get back to you soon!`;

    form.reset();

    formMessage.style.display = "block";
});


// Add a subtle scroll effect to the navigation bar

window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 5px 25px rgba(0,0,0,0.4)";
    } else {
        navbar.style.boxShadow = "none";
    }
});