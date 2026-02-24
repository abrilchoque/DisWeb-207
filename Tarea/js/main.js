document.addEventListener("DOMContentLoaded", () => {
    console.log("Sitio cargado correctamente");

    // Animación al hacer scroll
    window.addEventListener("scroll", () => {
        const perfil = document.querySelector(".perfil");
        const position = perfil.getBoundingClientRect().top;
        const screen = window.innerHeight;

        if (position < screen - 100) {
            perfil.style.opacity = 1;
            perfil.style.transform = "translateY(0)";
        }
    });
});