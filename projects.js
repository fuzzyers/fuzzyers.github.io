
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
let indexWeather = 0;
let indexDroid = 0;
let indexCabinet = 0;

const previousImageChevronWeather = document.querySelector(".media-previous-weather");
const nextImageChevronWeather = document.querySelector(".media-next-weather");
const previousImageChevronDroid = document.querySelector(".media-previous-droid");
const nextImageChevronDroid = document.querySelector(".media-next-droid");
const previousImageChevronCabinet = document.querySelector(".media-previous-cabinet");
const nextImageChevronCabinet = document.querySelector(".media-next-cabinet");

const loadProjects = async () => {
    const response = await fetch("carousel.json");

    if (!response.ok) {
        console.error("Failed to load carousel.json");
        return;
    }

    const projects = await response.json();
    
    imageData.push([projects.weatherStation, projects.droid, projects.cabinet]);

    console.log("Image data loaded:", imageData[0]);
}

const showImage = (index, imageDataIndex) => {
    const imageContainer = document.querySelectorAll(".project-visual");
    const imageElement = imageContainer[imageDataIndex].querySelector("img, video");

    if (imageData[0][imageDataIndex].length === 0) {
        console.warn("No image data available.");
        return;
    }

    if (index < 0 || index >= imageData[0][imageDataIndex].length) {
        console.warn("Index out of bounds:", index);
        return;
    }

    console.log(imageContainer)
    imageElement.src = imageData[0][imageDataIndex][index].src;
    imageElement.alt = imageData[0][imageDataIndex][index].alt;
}

previousImageChevronWeather.addEventListener("click", () => {
    indexWeather = (indexWeather - 1 + imageData[0][0].length) % imageData[0][0].length;
    showImage(indexWeather, 0);
});

nextImageChevronWeather.addEventListener("click", () => {
    indexWeather = (indexWeather + 1) % imageData[0][0].length;
    showImage(indexWeather, 0);
});

previousImageChevronDroid.addEventListener("click", () => {
    indexDroid = (indexDroid - 1 + imageData[0][1].length) % imageData[0][1].length;
    showImage(indexDroid, 1);
});

nextImageChevronDroid.addEventListener("click", () => {
    indexDroid = (indexDroid + 1) % imageData[0][1].length;
    showImage(indexDroid, 1);
});

previousImageChevronCabinet.addEventListener("click", () => {
    indexCabinet = (indexCabinet - 1 + imageData[0][2].length) % imageData[0][2].length;
    showImage(indexCabinet, 2);
});

nextImageChevronCabinet.addEventListener("click", () => {
    indexCabinet = (indexCabinet + 1) % imageData[0][2].length;
    showImage(indexCabinet, 2);
});


loadProjects();

const exploreButton = document.querySelector("#explore-work");
const projectsSection = document.querySelector("#projects");

exploreButton.addEventListener("click", () => {
    projectsSection.scrollIntoView({
        behavior: "smooth"
    });
});

const getEstimateButton = document.querySelector("#get-estimate")

getEstimateButton.addEventListener("click", () => {
    window.location.href="/estimate.html"
})


const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// Close menu when a navigation link is selected
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});
