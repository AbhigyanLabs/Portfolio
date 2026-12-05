const root = document.documentElement;
const siteNav = document.getElementById("siteNav");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

function setTheme(theme) {
    const isDark = theme === "dark";
    root.classList.toggle("dark", isDark);
    themeIcon.textContent = isDark ? "☀" : "☾";
    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
    );
    try {
        localStorage.setItem("theme", theme);
    } catch (error) {
        // Theme still works for the current page if storage is unavailable.
    }
}

function toggleTheme() {
    setTheme(root.classList.contains("dark") ? "light" : "dark");
}

function openMenu() {
    mobileMenu.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation menu");
}

function closeMenu() {
    mobileMenu.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

themeToggle.addEventListener("click", toggleTheme);
menuToggle.addEventListener("click", () => {
    mobileMenu.classList.contains("is-open") ? closeMenu() : openMenu();
});

mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
});

document.addEventListener("click", (event) => {
    if (!mobileMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        closeMenu();
    }
});

window.addEventListener("scroll", () => {
    siteNav.classList.toggle("scrolled", window.scrollY > 12);
}, { passive: true });

let savedTheme = "light";
try {
    savedTheme = localStorage.getItem("theme") || "light";
} catch (error) {
    savedTheme = "light";
}

if (!localStorage.getItem?.("theme") && window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
    savedTheme = "dark";
}
setTheme(savedTheme);
