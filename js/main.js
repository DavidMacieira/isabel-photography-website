
/* =========================================
   1. SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    observer.observe(element);
});


/* =========================================
   2. PORTFOLIO FILTERS
========================================= */

const filterButtons = document.querySelectorAll(".filter-button");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const selectedFilter = button.dataset.filter;

        // Atualizar botão ativo
        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Filtrar fotografias
        portfolioItems.forEach((item) => {

            const category = item.dataset.category;

            const matches =
                selectedFilter === "todos" ||
                selectedFilter === category;

            item.classList.toggle("hidden", !matches);

        });

    });

});


/* =========================================
   3. LIGHTBOX ELEMENTS
========================================= */

const lightbox = document.querySelector("#lightbox");

const lightboxImage = document.querySelector(".lightbox-image");
const lightboxTitle = document.querySelector(".lightbox-title");
const lightboxCategory = document.querySelector(".lightbox-category");

const closeButton = document.querySelector(".lightbox-close");
const prevButton = document.querySelector(".lightbox-prev");
const nextButton = document.querySelector(".lightbox-next");

let currentImageIndex = 0;
let visibleImages = [];


/* =========================================
   4. GET VISIBLE IMAGES
========================================= */

function updateVisibleImages() {

    visibleImages = Array.from(
        document.querySelectorAll(
            ".portfolio-item:not(.hidden)"
        )
    );

}


/* =========================================
   5. OPEN LIGHTBOX
========================================= */

function openLightbox(index) {

    updateVisibleImages();

    if (visibleImages.length === 0) return;

    currentImageIndex = index;

    showLightboxImage();

    lightbox.showModal();

}


/* =========================================
   6. DISPLAY LIGHTBOX IMAGE
========================================= */

function showLightboxImage() {

    const item = visibleImages[currentImageIndex];

    if (!item) return;

    const trigger = item.querySelector(".image-trigger");

    const image = trigger.querySelector("img");

    const title = item.querySelector(".portfolio-info h3");

    const category = item.querySelector(".portfolio-info span");

    // Atualizar fotografia
    lightboxImage.src = trigger.dataset.full;

    lightboxImage.alt = image.alt;

    // Atualizar informação
    lightboxTitle.textContent = title.textContent;

    lightboxCategory.textContent = category.textContent;

}


/* =========================================
   7. IMAGE CLICK EVENTS
========================================= */

const imageTriggers = document.querySelectorAll(".image-trigger");

imageTriggers.forEach((button) => {

    button.addEventListener("click", () => {

        updateVisibleImages();

        const item = button.closest(".portfolio-item");

        const index = visibleImages.indexOf(item);

        openLightbox(index);

    });

});


/* =========================================
   8. CLOSE LIGHTBOX
========================================= */

closeButton.addEventListener("click", () => {

    lightbox.close();

});


/* Close when clicking outside the image */

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        lightbox.close();

    }

});


/* =========================================
   9. PREVIOUS IMAGE
========================================= */

prevButton.addEventListener("click", () => {

    currentImageIndex--;

    if (currentImageIndex < 0) {

        currentImageIndex = visibleImages.length - 1;

    }

    showLightboxImage();

});


/* =========================================
   10. NEXT IMAGE
========================================= */

nextButton.addEventListener("click", () => {

    currentImageIndex++;

    if (currentImageIndex >= visibleImages.length) {

        currentImageIndex = 0;

    }

    showLightboxImage();

});


/* =========================================
   11. KEYBOARD NAVIGATION
========================================= */

document.addEventListener("keydown", (event) => {

    if (!lightbox.open) return;

    if (event.key === "ArrowRight") {

        nextButton.click();

    }

    if (event.key === "ArrowLeft") {

        prevButton.click();

    }

});



/* ================================
   TESTIMONIALS SLIDER
================================ */

const testimonialSlides = document.querySelectorAll(".testimonial-slide");
const testimonialDots = document.querySelectorAll(".testimonial-dot");

const testimonialCurrent = document.querySelector("#testimonial-current");
const testimonialTotal = document.querySelector("#testimonial-total");

const testimonialPrev = document.querySelector("#testimonial-prev");
const testimonialNext = document.querySelector("#testimonial-next");

let currentTestimonial = 0;

function showTestimonial(index) {
    if (!testimonialSlides.length) return;

    currentTestimonial =
        (index + testimonialSlides.length) % testimonialSlides.length;

    testimonialSlides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentTestimonial);
    });

    testimonialDots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentTestimonial);
    });

    testimonialCurrent.textContent =
        String(currentTestimonial + 1).padStart(2, "0");
}

testimonialDots.forEach((dot) => {
    dot.addEventListener("click", () => {
        showTestimonial(Number(dot.dataset.index));
    });
});

testimonialPrev?.addEventListener("click", () => {
    showTestimonial(currentTestimonial - 1);
});

testimonialNext?.addEventListener("click", () => {
    showTestimonial(currentTestimonial + 1);
});

if (testimonialTotal) {
    testimonialTotal.textContent =
        String(testimonialSlides.length).padStart(2, "0");
}

showTestimonial(0);
