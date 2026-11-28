
const slides = document.querySelectorAll(".project-slide");
const dots = document.querySelectorAll(".project-dot");

const previousButton = document.querySelector(".project-prev");
const nextButton = document.querySelector(".project-next");

let currentSlide = 0;

const showSlide = (index) => {
    // Wrap around when reaching either end
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);
        slide.setAttribute("aria-hidden", i !== currentSlide);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);

        if (i === currentSlide) {
            dot.setAttribute("aria-current", "true");
        } else {
            dot.removeAttribute("aria-current");
        }
    });
};

previousButton.addEventListener("click", () => {
    showSlide(currentSlide - 1);
});

nextButton.addEventListener("click", () => {
    showSlide(currentSlide + 1);
});

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showSlide(index);
    });
});

// Initialise carousel
showSlide(0);
