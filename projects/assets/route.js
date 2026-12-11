(() => {
    const layer = document.querySelector(".transition-layer");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const storageKey = "portfolio-case-route";
    let leaving = false;

    try {
        const pending = JSON.parse(sessionStorage.getItem(storageKey));
        sessionStorage.removeItem(storageKey);

        if (!motion.matches && pending?.url === location.href && Date.now() < pending.expires) {
            layer.classList.add("route-arrival");
        }
    } catch {
        // Navigation still works when session storage is unavailable.
    }

    layer.addEventListener("animationend", () => layer.classList.remove("route-arrival"));

    document.addEventListener("click", (event) => {
        if (event.defaultPrevented || event.button !== 0 ||
            event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || motion.matches) {
            return;
        }

        const link = event.target.closest("a[data-case-route]");
        if (!link || link.origin !== location.origin || (link.target && link.target !== "_self")) {
            return;
        }

        event.preventDefault();
        if (leaving) return;
        leaving = true;

        layer.classList.remove("route-arrival", "exit");
        layer.classList.add("enter");

        window.setTimeout(() => {
            try {
                sessionStorage.setItem(storageKey, JSON.stringify({
                    url: link.href,
                    expires: Date.now() + 10000,
                }));
            } catch {
                // The destination can still open without an arrival animation.
            }
            location.assign(link.href);
        }, 650);
    });

    window.addEventListener("pageshow", (event) => {
        if (!event.persisted) return;
        leaving = false;
        layer.classList.remove("enter", "exit", "route-arrival");
    });
})();
