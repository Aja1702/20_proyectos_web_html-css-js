/**
 * ==============================================
 * CARRUSEL DE IMÁGENES
 * ==============================================
 * Este script proporciona funcionalidad a un carrusel de imágenes automático
 * con navegación manual y pausa al pasar el mouse.
 * 
 * Funcionalidades:
 * - Slides automáticos cada 3 segundos
 * - Navegación con botones anterior/siguiente
 * - Navegación con indicadores (dots)
 * - Pausa al pasar el mouse sobre el carrusel
 * - Reanudación al salir el mouse
 */

// Índice del slide actual
let slideIndex = 1;
// Variable para almacenar el intervalo del auto slide
let slideInterval;
// Tiempo entre cada cambio de slide (3000ms = 3 segundos)
const intervalTime = 3000;

// Inicializar el carrusel mostrando el primer slide
showSlides(slideIndex);
// Iniciar el slide automático
startAutoSlide();

/**
 * Función para mover el carrusel a la siguiente o anterior imagen
 * @param {number} n - Dirección del movimiento (1 = siguiente, -1 = anterior)
 */
function moveSlide(n) {
    showSlides(slideIndex += n);
    resetAutoSlide();
}

/**
 * Función para ir a un slide específico
 * @param {number} n - Número del slide al que ir
 */
function currentSlide(n) {
    showSlides(slideIndex = n);
    resetAutoSlide();
}

/**
 * Función principal para mostrar los slides
 * Controla la visibilidad de las imágenes y los indicadores
 * @param {number} n - Índice del slide a mostrar
 */
function showSlides(n) {
    let i;
    // Obtener todas las imágenes del carrusel
    const slides = document.getElementsByClassName("carousel-slide")[0].getElementsByTagName("img");
    // Obtener todos los indicadores (dots)
    const dots = document.getElementsByClassName("dot");
    
    // Si el índice supera el número de slides, volver al primero
    if (n > slides.length) {
        slideIndex = 1;
    }
    // Si el índice es menor a 1, ir al último slide
    if (n < 1) {
        slideIndex = slides.length;
    }
    
    // Ocultar todas las imágenes
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    
    // Quitar la clase 'active' de todos los dots
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    
    // Mostrar la imagen actual
    slides[slideIndex - 1].style.display = "block";
    // Activar el dot correspondiente
    dots[slideIndex - 1].className += " active";
}

/**
 * Función para iniciar el slide automático
 * Cambia de slide cada intervalTime milisegundos
 */
function startAutoSlide() {
    slideInterval = setInterval(function() {
        moveSlide(1);
    }, intervalTime);
}

/**
 * Función para reiniciar el auto slide
 * Se llama cuando el usuario interactúa manualmente
 */
function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
}

// Evento: pausar cuando el mouse entra en el carrusel
document.querySelector('.carousel-container').addEventListener('mouseenter', function() {
    clearInterval(slideInterval);
});

// Evento: reanudar cuando el mouse sale del carrusel
document.querySelector('.carousel-container').addEventListener('mouseleave', function() {
    startAutoSlide();
});
