const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");
const newsletterForm = document.querySelector(".newsletter-form");
const formMessage = document.querySelector(".form-message");
const themeButton = document.querySelector(".theme-toggle");
const favoriteCounter = document.querySelector(".favorite-counter b");

const products = document.querySelectorAll(".product");
const filterButtons = document.querySelectorAll(".filter-button");
const favoriteButtons = document.querySelectorAll(".favorite-button");
const shopButtons = document.querySelectorAll(".shop-button");

const galleryImage = document.querySelector(".gallery-image");
const galleryPrev = document.querySelector(".gallery-prev");
const galleryNext = document.querySelector(".gallery-next");
const galleryDots = document.querySelectorAll(".gallery-dots button");

const testimonialText = document.querySelector(".testimonial-text");
const testimonialAuthor = document.querySelector(".testimonial-author");
const testimonialDots = document.querySelectorAll(".testimonial-dots button");

const zoomPhotos = document.querySelectorAll(".zoom-photo");
const imageModal = document.querySelector(".image-modal");
const modalImage = document.querySelector(".modal-image");
const modalClose = document.querySelector(".modal-close");

const productModal = document.querySelector(".product-modal");
const productModalTitle = document.querySelector(".product-modal-title");
const productModalPrice = document.querySelector(".product-modal-price");
const productModalClose = document.querySelector(".product-modal-close");
const sendRequestButton = document.querySelector(".send-request-button");
const requestList = document.querySelector(".request-list");
const backToTop = document.querySelector(".back-to-top");

let currentProduct = null;
let favoriteCount = 0;
let galleryIndex = 0;
let testimonialIndex = 0;
const requestItems = [];

const gallerySlides = [
    {
        src: "assets/images/gallery/social-gallery.png",
        alt: "Woodendot pieces inside customer homes"
    },
    {
        src: "assets/images/gallery/interior-collage.png",
        alt: "Woodendot interior collage"
    },
    {
        src: "assets/images/products/batea-table.png",
        alt: "Batea table in a bright living room"
    }
];

const testimonials = [
    {
        text: "\"The item from Woodendot has displayed utmost professionalism from order to delivery and customer support. We placed an order to the UK and would definitely recommend friends to order from Woodendot!\"",
        author: "R. Aroca, United Kingdom"
    },
    {
        text: "\"Beautiful quality and very calm design. The piece fits perfectly in our bedroom and the delivery was simple.\"",
        author: "M. Larsen, Denmark"
    },
    {
        text: "\"The furniture feels thoughtful, light and practical. It made our small apartment look much warmer.\"",
        author: "S. Vidal, Spain"
    }
];

if (menuButton && header) {
    menuButton.addEventListener("click", () => {
        const isOpen = header.classList.toggle("is-open");
        document.body.classList.toggle("no-scroll", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            header.classList.remove("is-open");
            document.body.classList.remove("no-scroll");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        filterButtons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");

        products.forEach((product) => {
            const showProduct = filter === "all" || product.dataset.category === filter;
            product.classList.toggle("is-hidden", !showProduct);
        });
    });
});

favoriteButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const isActive = button.classList.toggle("is-active");
        button.textContent = isActive ? "\u2665" : "\u2661";
        favoriteCount += isActive ? 1 : -1;

        if (favoriteCounter) {
            favoriteCounter.textContent = favoriteCount;
        }
    });
});

function openProductModal(product) {
    if (!productModal || !productModalTitle || !productModalPrice) {
        return;
    }

    currentProduct = {
        name: product.dataset.name,
        price: product.dataset.price
    };

    productModalTitle.textContent = currentProduct.name;
    productModalPrice.textContent = currentProduct.price;
    productModal.classList.add("is-open");
    productModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
}

function closeProductModal() {
    if (!productModal) {
        return;
    }

    productModal.classList.remove("is-open");
    productModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
}

shopButtons.forEach((button) => {
    button.addEventListener("click", () => {
        openProductModal(button.closest(".product"));
    });
});

if (productModalClose) {
    productModalClose.addEventListener("click", closeProductModal);
}

if (productModal) {
    productModal.addEventListener("click", (event) => {
        if (event.target === productModal) {
            closeProductModal();
        }
    });
}

function showRequestList() {
    if (!requestList) {
        return;
    }

    requestList.innerHTML = "";

    if (requestItems.length === 0) {
        requestList.innerHTML = "<li>No products yet</li>";
        return;
    }

    requestItems.forEach((item) => {
        const listItem = document.createElement("li");
        listItem.textContent = `${item.name} - ${item.price}`;
        requestList.appendChild(listItem);
    });
}

if (sendRequestButton) {
    sendRequestButton.addEventListener("click", () => {
        if (currentProduct) {
            requestItems.push(currentProduct);
            showRequestList();
            closeProductModal();
        }
    });
}

function showGallerySlide(index) {
    if (!galleryImage) {
        return;
    }

    galleryIndex = (index + gallerySlides.length) % gallerySlides.length;
    galleryImage.src = gallerySlides[galleryIndex].src;
    galleryImage.alt = gallerySlides[galleryIndex].alt;

    galleryDots.forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === galleryIndex);
    });
}

if (galleryPrev && galleryNext) {
    galleryPrev.addEventListener("click", () => showGallerySlide(galleryIndex - 1));
    galleryNext.addEventListener("click", () => showGallerySlide(galleryIndex + 1));
}

galleryDots.forEach((dot, index) => {
    dot.addEventListener("click", () => showGallerySlide(index));
});

function showTestimonial(index) {
    if (!testimonialText || !testimonialAuthor) {
        return;
    }

    testimonialIndex = (index + testimonials.length) % testimonials.length;
    testimonialText.textContent = testimonials[testimonialIndex].text;
    testimonialAuthor.textContent = testimonials[testimonialIndex].author;

    testimonialDots.forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === testimonialIndex);
    });
}

testimonialDots.forEach((dot, index) => {
    dot.addEventListener("click", () => showTestimonial(index));
});

if (newsletterForm && formMessage) {
    newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const emailInput = newsletterForm.querySelector("input");
        const email = emailInput.value.trim();
        const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!emailIsValid) {
            formMessage.textContent = "Please enter a correct email.";
            return;
        }

        formMessage.textContent = "Thank you! You are subscribed.";
        newsletterForm.reset();
    });
}

if (themeButton) {
    themeButton.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        themeButton.textContent = document.body.classList.contains("dark-theme") ? "Light" : "Dark";
    });
}

if (imageModal && modalImage && modalClose) {
    zoomPhotos.forEach((photo) => {
        photo.addEventListener("click", () => {
            modalImage.src = photo.src;
            modalImage.alt = photo.alt;
            imageModal.classList.add("is-open");
            imageModal.setAttribute("aria-hidden", "false");
            document.body.classList.add("no-scroll");
        });
    });

    function closeImage() {
        imageModal.classList.remove("is-open");
        imageModal.setAttribute("aria-hidden", "true");
        modalImage.src = "";
        document.body.classList.remove("no-scroll");
    }

    modalClose.addEventListener("click", closeImage);

    imageModal.addEventListener("click", (event) => {
        if (event.target === imageModal) {
            closeImage();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeImage();
            closeProductModal();
        }
    });
}

if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.classList.toggle("is-visible", window.scrollY > 500);
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

const animatedItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    animatedItems.forEach((item) => observer.observe(item));
} else {
    animatedItems.forEach((item) => item.classList.add("is-visible"));
}
