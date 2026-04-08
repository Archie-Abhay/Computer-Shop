// Sticky Navbar
window.addEventListener("scroll", function() {
    let nav = document.querySelector("nav");
    nav.classList.toggle("sticky", window.scrollY > 0);
});

// Simple Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "1s ease-out";
    observer.observe(card);
});

window.addEventListener("scroll", function() {
    const nav = document.querySelector("nav");
    // Toggle sticky class after scrolling 20px
    if (window.scrollY > 20) {
        nav.classList.add("sticky");
    } else {
        nav.classList.remove("sticky");
    }
});