/**
 * ========================================
 * SCRIPT - EFECTO DE ONDA (RIPPLE EFFECT)
 * ========================================
 * Este script crea el efecto de onda cuando se hace clic en un botón.
 * La onda se origina en el punto exacto donde se hace clic.
 */

// Seleccionamos todos los elementos con la clase 'btn-onda'
const botones = document.querySelectorAll('.btn-onda');

// Recorremos cada botón y le agregamos el evento de clic
botones.forEach(boton => {
    boton.addEventListener('click', function(e) {
        
        // Obtenemos la posición del clic dentro del botón
        const rect = e.target.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Creamos un nuevo elemento 'span' para la onda
        const onda = document.createElement('span');
        
        // Tamaño de la onda (como una gota)
        const tamaño = Math.max(rect.width, rect.height);
        
        // Posicionamos la onda centrada en el lugar del clic
        // Restamos la mitad del tamaño para centrarlo
        onda.style.width = tamaño + 'px';
        onda.style.height = tamaño + 'px';
        onda.style.left = (x - tamaño / 2) + 'px';
        onda.style.top = (y - tamaño / 2) + 'px';
        
        // Agregamos la clase 'onda' para aplicar los estilos CSS
        onda.classList.add('onda');
        
        // Insertamos la onda dentro del botón
        this.appendChild(onda);
        
        // Eliminamos la onda después de que termine la animación (600ms)
        setTimeout(() => {
            onda.remove();
        }, 600);
    });
});

/**
 * Explicación del efecto:
 * 
 * 1. Cuando el usuario hace clic en el botón, obtenemos las coordenadas
 *    exactas del clic relativas al botón (no a la página).
 * 
 * 2. Creamos un elemento <span> que será la onda/circulo.
 * 
 * 3. Posicionamos ese span en las coordenadas donde se hizo clic.
 * 
 * 4. Agregamos la clase 'onda' que tiene la animación CSS.
 * 
 * 5. La animación CSS hace que el círculo crezca (scale: 0 → 4) 
 *    y se desvanezca (opacity: 1 → 0).
 * 
 * 6. Después de 600ms (duración de la animación), eliminamos 
 *    el elemento span del DOM para limpiar.
 */
