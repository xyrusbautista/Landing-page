const slides = document.querySelectorAll(".image-carrousel-slide");
const dots = document.querySelectorAll(".image-carrousel-dot");
const previousImage = document.getElementById("previousImage");
const nextImage = document.getElementById("nextImage");
const carousel = document.querySelector(".image-carrousel");

let currentImage = 0;
let carouselTimer;

function showSlide(index) {
    if (!slides.length) return;

    currentImage = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
        slide.classList.toggle("active", slideIndex === currentImage);
    });

    dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === currentImage);
        dot.setAttribute("aria-current", dotIndex === currentImage ? "true" : "false");
    });
}

function restartCarouselTimer() {
    window.clearInterval(carouselTimer);
    carouselTimer = window.setInterval(() => {
        showSlide(currentImage + 1);
    }, 5000);
}

if (slides.length) {
    showSlide(0);

    if (previousImage) {
        previousImage.addEventListener("click", () => {
            showSlide(currentImage - 1);
            restartCarouselTimer();
        });
    }

    if (nextImage) {
        nextImage.addEventListener("click", () => {
            showSlide(currentImage + 1);
            restartCarouselTimer();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
            restartCarouselTimer();
        });
    });

    restartCarouselTimer();

    if (carousel) {
        carousel.addEventListener("mouseenter", () => window.clearInterval(carouselTimer));
        carousel.addEventListener("mouseleave", restartCarouselTimer);
    }

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            window.clearInterval(carouselTimer);
        } else {
            restartCarouselTimer();
        }
    });
}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-controls", "navLinks");

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.focus();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        contactForm.reset();
    });
}

const skillCards = document.querySelectorAll(".skill-card");

skillCards.forEach((card) => {
    const level = card.dataset.level || "0";
    card.style.setProperty("--skill-level", `${level}%`);

    card.addEventListener("click", () => {
        const isActive = card.classList.toggle("active");
        card.setAttribute("aria-pressed", String(isActive));
    });
});