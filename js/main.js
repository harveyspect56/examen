document.addEventListener("DOMContentLoaded", () => {

    // =============================
    // CARGAR HEADER
    // =============================
    fetch("components/header.html")
        .then(res => res.text())
        .then(data => {
            document.getElementById("header").innerHTML = data;
        });

    // =============================
    // CARGAR FOOTER
    // =============================
    fetch("components/footer.html")
        .then(res => res.text())
        .then(data => {
            document.getElementById("footer").innerHTML = data;
        });

    // =============================
    // ANIMACIONES PROFESIONALES
    // =============================
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, {
        threshold: 0.2
    });

    const elements = document.querySelectorAll(".fade-up");
    elements.forEach(el => observer.observe(el));

    // ===== CARRUSEL =====
const track = document.querySelector(".carousel-track");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;

nextBtn.addEventListener("click", () => {
    index++;
    if (index > 2) index = 0;
    track.style.transform = `translateX(-${index * 100}%)`;
});

prevBtn.addEventListener("click", () => {
    index--;
    if (index < 0) index = 2;
    track.style.transform = `translateX(-${index * 100}%)`;
});

});