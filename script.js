// 1. Dark / Light Mode Toggle
const themeToggleBtn = document.getElementById("theme-toggle");

const updateThemeLabel = () => {
    const isLight = document.body.classList.contains("light-mode");
    themeToggleBtn.textContent = isLight ? "Mode Gelap" : "Mode Terang";
};

themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    updateThemeLabel();
});

updateThemeLabel();

// 2. Form Handling (tanpa reload & tanpa alert)
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("nama");
const confirmationEl = document.getElementById("form-confirmation");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const namaUser = nameInput.value.trim();
    if (!namaUser) {
        return;
    }

    confirmationEl.textContent = `Halo ${namaUser}, pesan Anda berhasil terkirim!`;
    contactForm.reset();
});

// 3. Smooth Scroll untuk link navigasi internal
const navLinks = document.querySelectorAll('.nav-links a[href^="#"], .logo-badge[href^="#"]');

navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            event.preventDefault();
            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});