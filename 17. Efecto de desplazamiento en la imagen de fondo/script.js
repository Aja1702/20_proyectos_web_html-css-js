/**
 * ==============================================
 * EFECTO PARALLAX EN IMAGEN DE FONDO
 * ==============================================
 * Este script crea un efecto de parallax en una imagen de fondo,
 * haciendo que se desplace a diferente velocidad que el contenido.
 * 
 * Funcionalidades:
 * - Efecto parallax suave con el scroll
 * - Optimización con requestAnimationFrame
 * - Actualización al redimensionar la ventana
 */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Seleccionar la imagen de fondo
    const bgImage = document.getElementById('bgImage');
    
    // Velocidad del efecto parallax (0.5 = la mitad de la velocidad del scroll)
    const speed = 0.5;
    
    /**
     * Función para actualizar la posición de la imagen de fondo
     * Calcula el desplazamiento basado en la posición del scroll
     */
    function updateParallax() {
        // Obtener la posición actual del scroll
        const scrollPosition = window.pageYOffset;
        
        // Calcular el movimiento de la imagen basándonos en la posición del scroll
        const translateY = scrollPosition * speed;
        
        // Aplicar la transformación CSS
        bgImage.style.transform = `translateY(${translateY}px)`;
    }
    
    // Variable para controlar el throttling del evento scroll
    let isScrolling = false;
    
    // Evento de scroll con optimización de rendimiento
    // Usa requestAnimationFrame para evitar demasiadas actualizaciones
    window.addEventListener('scroll', function() {
        if (!isScrolling) {
            window.requestAnimationFrame(function() {
                updateParallax();
                isScrolling = false;
            });
            isScrolling = true;
        }
    });
    
    // Actualizar el parallax cuando cambia el tamaño de la ventana
    window.addEventListener('resize', function() {
        updateParallax();
    });
    
    // Ejecutar una vez al inicio para establecer la posición inicial
    updateParallax();
});
