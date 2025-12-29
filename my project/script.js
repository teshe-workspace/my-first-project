// Add a simple animation when scrolling
document.addEventListener("DOMContentLoaded", function() {
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);

    // This targets all cards and progress bars for a slight reveal effect
    const elements = document.querySelectorAll('.card, .progress');
    elements.forEach(el => observer.observe(el));
});

// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('shadow-lg');
    } else {
        nav.classList.remove('shadow-lg');
    }
});