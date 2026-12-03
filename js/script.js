const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const motionLibraries = window.PortfolioMotion;

function initNavigation() {
    const button = document.querySelector(".menu-toggle");
    const links = document.querySelector(".nav-links");
    const mobile = window.matchMedia("(max-width: 760px)");

    function setMenu(open) {
        button.hidden = !mobile.matches;
        links.hidden = mobile.matches && !open;
        button.setAttribute("aria-expanded", String(open));
    }

    button.addEventListener("click", () => setMenu(links.hidden));
    links.addEventListener("click", (event) => {
        if (mobile.matches && event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
            setMenu(false);
            button.focus();
        }
    });
    mobile.addEventListener("change", () => setMenu(false));
    setMenu(false);
}

function initScrollReveal() {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(({ isIntersecting, target }) => {
            if (!isIntersecting) return;
            observer.unobserve(target);
            if (target.matches(":focus-within")) return;

            const distance = reduceMotion.matches ? 0 : 24;
            const duration = reduceMotion.matches ? 0.25 : 0.65;

            if (motionLibraries?.gsap) {
                motionLibraries.gsap.fromTo(target, { opacity: 0.2, y: distance }, {
                    opacity: 1,
                    y: 0,
                    duration,
                    ease: "power3.out",
                    clearProps: "opacity,transform",
                });
                return;
            }

            target.animate?.([
                { opacity: 0.2, transform: `translateY(${distance}px)` },
                { opacity: 1, transform: "none" },
            ], { duration: duration * 1000, easing: "ease-out" });
        });
    }, { threshold: 0.08 });

    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
}

function initSmoothScroll() {
    const Lenis = motionLibraries?.Lenis;
    if (!Lenis) return;

    const wheelInput = window.matchMedia("(any-pointer: fine)");
    let scroller;

    function syncScrollPreference() {
        if (reduceMotion.matches || !wheelInput.matches) {
            scroller?.destroy();
            scroller = undefined;
        } else if (!scroller) {
            scroller = new Lenis({ autoRaf: true, stopInertiaOnNavigate: true });
        }
    }

    reduceMotion.addEventListener("change", syncScrollPreference);
    wheelInput.addEventListener("change", syncScrollPreference);
    document.addEventListener("click", (event) => {
        if (scroller?.isScrolling === "smooth" && event.target.closest('a[href^="#"]')) {
            scroller.scrollTo(window.scrollY, { immediate: true });
        }
    });
    syncScrollPreference();
}

function initProjectFilters() {
    const toolbar = document.querySelector(".project-toolbar");
    const grid = document.querySelector("#project-list");
    const cards = [...grid.querySelectorAll("[data-project]")];
    const buttons = [...toolbar.querySelectorAll("[data-filter]")];
    const count = toolbar.querySelector(".project-count");
    let transition;

    count.textContent = `${cards.length} projects`;
    toolbar.hidden = false;
    toolbar.addEventListener("click", (event) => {
        const button = event.target.closest("[data-filter]");
        if (!button || button.getAttribute("aria-pressed") === "true") return;

        const { filter } = button.dataset;
        buttons.forEach((option) => option.setAttribute("aria-pressed", String(option === button)));
        cards.forEach((card) => {
            card.hidden = filter !== "all" && card.dataset.project !== filter;
        });

        const visibleCount = cards.filter((card) => !card.hidden).length;
        count.textContent = visibleCount === cards.length ? `${visibleCount} projects` : `${visibleCount} of ${cards.length} projects`;
        transition?.cancel();
        if (!reduceMotion.matches && motionLibraries?.animate) {
            transition = motionLibraries.animate(grid, {
                opacity: [0.65, 1],
                transform: ["translateY(5px)", "none"],
            }, { duration: 0.25, ease: "easeOut" });
        }
    });

    window.addEventListener("hashchange", () => {
        const target = document.getElementById(window.location.hash.slice(1));
        if (!target?.matches("[data-project][hidden]")) return;
        toolbar.querySelector('[data-filter="all"]').click();
        target.scrollIntoView();
    });
}

function initProjectPreviews() {
    const dialog = document.querySelector(".image-dialog");
    if (typeof dialog.showModal !== "function") return;

    const title = dialog.querySelector("#preview-title");
    const image = dialog.querySelector(".dialog-image");

    document.querySelectorAll("[data-preview-title]").forEach((link) => {
        link.addEventListener("click", (event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            title.textContent = link.dataset.previewTitle;
            image.src = link.href;
            image.alt = title.textContent;
            dialog.showModal();
        });
    });
}

function initEmailCopy() {
    const button = document.querySelector(".copy-button");
    if (!navigator.clipboard?.writeText) return;

    const email = document.querySelector(".email-link").href.slice("mailto:".length);
    const status = document.querySelector("#copy-status");
    let reset;

    button.hidden = false;
    button.addEventListener("click", async () => {
        window.clearTimeout(reset);
        try {
            await navigator.clipboard.writeText(email);
            button.textContent = "Copied";
            status.textContent = "Email address copied.";
        } catch {
            button.textContent = "Try again";
            status.textContent = "Could not copy the email address.";
        }
        reset = window.setTimeout(() => {
            button.textContent = "Copy";
            status.textContent = "";
        }, 2400);
    });
}

initNavigation();
initSmoothScroll();
initScrollReveal();
initProjectFilters();
initProjectPreviews();
initEmailCopy();
document.querySelector("[data-current-year]").textContent = new Date().getFullYear();
