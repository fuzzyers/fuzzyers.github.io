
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

const imageData = [];
let index = 0;

const previousImageChevron = document.querySelector(".media-previous");
const nextImageChevron = document.querySelector(".media-next");

const loadProjects = async () => {
    const response = await fetch("carousel.json");

    if (!response.ok) {
        console.error("Failed to load carousel.json");
        return;
    }

    const projects = await response.json();
    
    imageData.push(...projects.weatherStation);

    console.log("Loaded projects:", projects.weatherStation);
}

const showImage = (index) => {
    const imageContainer = document.querySelector(".project-visual");
    const imageElement = imageContainer.querySelector("img, video");

    if (imageData.length === 0) {
        console.warn("No image data available.");
        return;
    }

    if (index < 0 || index >= imageData.length) {
        console.warn("Index out of bounds:", index);
        return;
    }

    imageElement.src = imageData[index].src;
    imageElement.alt = imageData[index].alt;
}

previousImageChevron.addEventListener("click", () => {
    index = (index - 1 + imageData.length) % imageData.length;
    showImage(index);
});

nextImageChevron.addEventListener("click", () => {
    index = (index + 1) % imageData.length;
    showImage(index);
});


loadProjects();