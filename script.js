// ================================
// Digital Graphic Design Website
// script.js
// ================================

document.addEventListener("DOMContentLoaded", () => {

    // ==============================
    // Smooth Navigation
    // ==============================

    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // ==============================
    // Welcome Message
    // ==============================

    console.log("Welcome to Creative Digital Graphic Design!");

    // ==============================
    // Active Navigation Link
    // ==============================

    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;

            if (pageYOffset >= sectionTop) {
                current = section.getAttribute("id");
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }

        });

    });

    // ==============================
    // Service Card Animation
    // ==============================

    const cards = document.querySelectorAll("article");

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0px)";

            }

        });

    }, {
        threshold: 0.2
    });

    cards.forEach(card => {

        card.style.opacity = "0";
        card.style.transform = "translateY(50px)";
        card.style.transition = "all 0.7s ease";

        observer.observe(card);

    });

    // ==============================
    // Portfolio Animation
    // ==============================

    const portfolio = document.querySelectorAll("figure");

    portfolio.forEach(item => {

        item.addEventListener("mouseenter", () => {

            item.style.transform = "scale(1.05)";
            item.style.transition = ".4s";

        });

        item.addEventListener("mouseleave", () => {

            item.style.transform = "scale(1)";

        });

    });

    // ==============================
    // Contact Form Validation
    // ==============================

    const form = document.querySelector("form");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const service = document.getElementById("service").value;
            const message = document.getElementById("message").value.trim();

            if (name === "") {
                alert("Please enter your full name.");
                return;
            }

            if (email === "") {
                alert("Please enter your email address.");
                return;
            }

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                alert("Please enter a valid email.");
                return;
            }

            if (message === "") {
                alert("Please enter your message.");
                return;
            }

            alert(
                "Thank you, " +
                name +
                "! Your request for " +
                service +
                " has been received. We'll contact you shortly."
            );

            form.reset();

        });

    }

    // ==============================
    // Dynamic Footer Year
    // ==============================

    const footer = document.querySelector("footer p");

    if (footer) {

        const year = new Date().getFullYear();

        footer.innerHTML =
            `&copy; ${year} Creative Digital Graphic Design. All Rights Reserved.`;

    }

});