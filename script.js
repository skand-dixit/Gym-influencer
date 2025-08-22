document.addEventListener("DOMContentLoaded", function () {
    // IntersectionObserver for Revealing Sections on Scroll
    const sections = document.querySelectorAll("#features,  #reviews, #faq, #contact");

    const observerOptions = {
        root: null, // relative to the viewport
        threshold: 0.1 // Trigger the animation when 10% of the section is visible
    };

    const revealSection = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the fade-in class when the section comes into view
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target); // Stop observing once it's revealed
            }
        });
    };

    const observer = new IntersectionObserver(revealSection, observerOptions);

    // Observe each section
    sections.forEach(section => {
        observer.observe(section);
    });

    // FAQ Dropdown Toggle
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {
        const header = item.querySelector("h4"); // Changed to match the header tag in your HTML
        header.addEventListener("click", function () {
            // Close all other FAQ items
            faqItems.forEach((faq) => {
                if (faq !== item) {
                    faq.classList.remove("active");
                }
            });
            // Toggle active class for the clicked FAQ item
            item.classList.toggle("active");
        });
    });

    // Menu Toggle for Mobile
    const menuIcon = document.querySelector(".menu-icon");
    const navLinks = document.querySelector("nav ul");

    menuIcon.addEventListener("click", function () {
        menuIcon.classList.toggle("active");
        navLinks.classList.toggle("active");
    });

    // Banner Slider
    let currentSlide = 0;
    const slides = document.querySelectorAll(".slide");
    const totalSlides = slides.length;

    function changeSlide() {
        slides[currentSlide].classList.remove("active");
        currentSlide = (currentSlide + 1) % totalSlides;
        slides[currentSlide].classList.add("active");
    }

    // Initialize first slide as active and set interval for slider
    if (slides.length > 0) { // Check if there are slides to avoid errors
        slides[currentSlide].classList.add("active");
        setInterval(changeSlide, 3000);
    }

    // Form Validation
    const form = document.querySelector("form");
    if (form) {
        form.addEventListener("submit", function (event) {
            const inputs = form.querySelectorAll("input, textarea");
            let isValid = true;

            inputs.forEach((input) => {
                if (input.value.trim() === "") {
                    isValid = false;
                    input.style.borderColor = "red";
                } else {
                    input.style.borderColor = "";
                }
            });

            if (!isValid) {
                event.preventDefault();
                alert("Please fill in all the required fields.");
            }
        });
    }

    // Smooth Scroll for Anchor Links
    const anchorLinks = document.querySelectorAll("a[href^='#']");
    anchorLinks.forEach((link) => {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        });
    });

    // Fix Layout on Load
    window.addEventListener("load", function () {
        const cards = document.querySelectorAll(".card");
        cards.forEach((card) => {
            card.style.willChange = "transform";
            card.style.transform = "none"; // Ensure no transform conflicts
        });

        // Force a recalculation of layout after a brief delay
        setTimeout(() => {
            document.body.offsetHeight; // Trigger reflow
        }, 50);
    });

    // Slider Navigation Buttons (Next/Prev)
    const sliderButtons = document.querySelectorAll(".slider-button");
    sliderButtons.forEach((button) => {
        button.addEventListener("click", function () {
            const direction = this.dataset.direction;
            slides[currentSlide].classList.remove("active");

            if (direction === "next") {
                currentSlide = (currentSlide + 1) % totalSlides;
            } else if (direction === "prev") {
                currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            }

            slides[currentSlide].classList.add("active");
        });
    });
});
