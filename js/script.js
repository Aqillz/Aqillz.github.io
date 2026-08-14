/* =========================================================
   DANIAL AQIL PORTFOLIO - PREMIUM LOGIC
   MAIN JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    initScrollReveal();
    initMobileMenu();
    setCurrentYear();
    initScrollSpy();
    initStrictOneByOneSliders();
    initLightbox();
});

/* =========================================================
   LIGHTBOX (IMAGE ZOOM) LOGIC
   ========================================================= */
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.lightbox-close');
    const images = document.querySelectorAll('.premium-img-frame img');

    if(!lightbox || !lightboxImg) return;

    images.forEach(img => {
        img.parentElement.addEventListener('click', () => {
            lightbox.classList.add('active');
            lightboxImg.src = img.src;
        });
    });

    closeBtn.addEventListener('click', () => lightbox.classList.remove('active'));
    lightbox.addEventListener('click', (e) => {
        if(e.target === lightbox) lightbox.classList.remove('active');
    });
}

/* =========================================================
   STRICT "ONE-BY-ONE" SLIDER LOGIC
   ========================================================= */
function initStrictOneByOneSliders() {
    const trackContainers = document.querySelectorAll('.category-header');
    const tracks = document.querySelectorAll('.horizontal-track');

    trackContainers.forEach((header, index) => {
        const prevBtn = header.querySelector('.prev-btn');
        const nextBtn = header.querySelector('.next-btn');
        const track = tracks[index];
        
        if(!track || !prevBtn || !nextBtn) return;

        const panels = track.querySelectorAll('.project-panel');
        let currentIndex = 0;

        const updateSliderPosition = () => {
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
        };

        nextBtn.addEventListener('click', () => {
            if (currentIndex < panels.length - 1) {
                currentIndex++;
            } else {
                currentIndex = 0; // Loop back to start
            }
            updateSliderPosition();
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                currentIndex = panels.length - 1; // Loop back to end
            }
            updateSliderPosition();
        });
    });
}

/* =========================================================
   SCROLL SPY (ACTIVE NAV LINKS)
   ========================================================= */
function initScrollSpy() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links .nav-item");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= (sectionTop - 250)) { 
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });
    });
}

/* =========================================================
   SCROLL REVEAL ANIMATIONS
   ========================================================= */
function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("visible");
            observer.unobserve(entry.target); 
        });
    }, { threshold: 0.1 });

    elements.forEach((element) => observer.observe(element));
}

/* =========================================================
   MOBILE MENU TOGGLE
   ========================================================= */
function initMobileMenu() {
    const button = document.querySelector(".menu-toggle");
    const navLinksContainer = document.querySelector(".nav-links");

    if (!button || !navLinksContainer) return;

    button.addEventListener("click", () => {
        button.classList.toggle("active");
        navLinksContainer.classList.toggle("mobile-active");
        if (button.classList.contains("active")) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    });

    const links = navLinksContainer.querySelectorAll("a");
    links.forEach((link) => {
        link.addEventListener("click", () => {
            button.classList.remove("active");
            navLinksContainer.classList.remove("mobile-active");
            document.body.style.overflow = "";
        });
    });
}

/* =========================================================
   CURRENT YEAR FOR FOOTER
   ========================================================= */
function setCurrentYear() {
    const year = new Date().getFullYear();
    document.querySelectorAll("[data-current-year]").forEach((element) => {
        element.textContent = year;
    });
}