const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = navMenu ? navMenu.querySelectorAll("a") : [];

// =========================
// MOBILE MENU TOGGLE
// =========================
if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");

    // icon change
    if (navMenu.classList.contains("open")) {
      menuToggle.textContent = "✕";
    } else {
      menuToggle.textContent = "☰";
    }
  });
}

// =========================
// CLOSE MENU AFTER CLICKING A NAV LINK (MOBILE)
// =========================
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 820 && navMenu && menuToggle) {
      navMenu.classList.remove("open");
      menuToggle.textContent = "☰";
    }
  });
});

// =========================
// OPTIONAL: CLOSE MENU IF SCREEN RESIZES TO DESKTOP
// =========================
window.addEventListener("resize", () => {
  if (window.innerWidth > 820 && navMenu && menuToggle) {
    navMenu.classList.remove("open");
    menuToggle.textContent = "☰";
  }
});
