/**
 * ==============================================
 * VIDEO DE FONDO
 * ==============================================
 * Este script maneja un video que se reproduce como fondo de la página,
 * con un efecto parallax opcional al hacer scroll.
 * 
 * Funcionalidades:
 * - Reproducción automática del video
 * - Efecto parallax al hacer scroll
 * - Manejo de errores de reproducción automática
 */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Seleccionar el elemento de video
    const video = document.getElementById('background-video');
    
    // Intentar reproducir el video automáticamente
    // Algunos navegadores bloquean la reproducción automática
    video.play().catch(function(error) {
        console.log('El video no se pudo reproducir automáticamente:', error);
    });
    
    // Efecto parallax al hacer scroll
    // El video se mueve a mitad de velocidad que el scroll
    window.addEventListener('scroll', function() {
        // Obtener la posición actual del scroll
        const scrollPosition = window.pageYOffset;
        
        // Aplicar transformación con efecto parallax
        video.style.transform = 'translate(-50%, -50%) translateY(' + (scrollPosition * 0.5) + 'px)';
    });
});
