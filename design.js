const topBtn = document.getElementById("topBtn")

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});





const contactForm = document.getElementById("contact-form");
const successMessage = document.getElementById("success-message");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill out all fields.");
        return
    }

    successMessage.textContent = "Thank you for contacting us! We will get back to you soon.";

    contactForm.reset();
});






const quoteBtn = document.getElementById("quoteBtn");

quoteBtn.addEventListener("click", function(event) {
    event.preventDefault();

    alert("Thank you for your interest! Please fill out the contact form below for a free quote.")
});