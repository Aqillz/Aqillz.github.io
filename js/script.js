const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
    if (!("IntersectionObserver" in window) || !("animate" in Element.prototype)) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(({ isIntersecting, target }) => {
            if (!isIntersecting) return;
            observer.unobserve(target);
            if (target.matches(":focus-within")) return;

            const keyframes = reduceMotion.matches
                ? [{ opacity: 0.2 }, { opacity: 1 }]
                : [{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }];
            target.animate(keyframes, {
                duration: reduceMotion.matches ? 250 : 650,
                easing: "cubic-bezier(0.2, 0.7, 0.3, 1)",
            });
        });
    }, { threshold: 0.08 });

    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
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
initScrollReveal();
initProjectPreviews();
initEmailCopy();
document.querySelector("[data-current-year]").textContent = new Date().getFullYear();
