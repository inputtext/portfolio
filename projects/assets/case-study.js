(() => {
    const themeButton = document.querySelector("[data-case-theme]");
    const themeKey = "piyush-theme";

    function applyTheme(isDark) {
        document.body.classList.toggle("dark", isDark);
        themeButton.setAttribute("aria-pressed", String(isDark));
    }

    function restoreTheme() {
        try {
            applyTheme(localStorage.getItem(themeKey) === "dark");
        } catch {
            // Keep the current theme if the browser blocks storage.
        }
    }

    restoreTheme();
    window.addEventListener("pageshow", restoreTheme);

    themeButton.hidden = false;
    themeButton.addEventListener("click", () => {
        const isDark = !document.body.classList.contains("dark");
        applyTheme(isDark);
        try {
            localStorage.setItem(themeKey, isDark ? "dark" : "light");
        } catch {
            // The selected theme still applies on the current page.
        }
    });

    if (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("case-enter");
            observer.unobserve(entry.target);
        }
    }, { threshold: 0.15 });

    document.querySelectorAll(".case-section h2, .diagram").forEach((element) => observer.observe(element));
})();
