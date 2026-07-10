// ============================================================
// Borgohain store — Front-end interactivity
// ============================================================

// Set the current year in the footer automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation toggle.
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

// Close mobile nav automatically when a link is clicked.
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});

// Basic client-side contact form handling (front-end only demo).
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("nameInput").value.trim();
    const email = document.getElementById("emailInput").value.trim();
    const message = document.getElementById("messageInput").value.trim();

    if (!name || !email || !message) {
        formStatus.textContent = "Please fill in all fields.";
        return;
    }

    // In a real deployment, replace this with a fetch() call to your backend.
    formStatus.textContent = `Thanks, ${name}! Your message has been received.`;
    contactForm.reset();
});

// Smooth scrolling for in-page anchor links.
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
            event.preventDefault();
            targetEl.scrollIntoView({ behavior: "smooth" });
        }
    });
});
