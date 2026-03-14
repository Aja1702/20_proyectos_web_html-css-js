/**
 * ==============================================
 * INTERRUPTOR DE MODO OSCURO (DARK MODE)
 * ==============================================
 * Este script permite alternar entre el modo claro y oscuro de la página.
 * La preferencia del usuario se guarda en localStorage para persistir entre sesiones.
 * 
 * Funcionalidades:
 * - Alternar entre modo claro y oscuro
 * - Persistencia de la preferencia del usuario
 * - Cambio de etiqueta según el modo actual
 */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    // Seleccionar los elementos del DOM
    const toggleSwitch = document.getElementById('darkModeToggle'); // Interruptor de cambio de tema
    const toggleLabel = document.getElementById('toggleLabel'); // Etiqueta que muestra el modo actual
    
    // Verificar si hay una preferencia de tema guardada
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        // Aplicar el tema guardado
        document.documentElement.setAttribute('data-theme', savedTheme);
        if (savedTheme === 'dark') {
            // Si era oscuro, activar el interruptor y cambiar la etiqueta
            toggleSwitch.classList.add('active');
            toggleLabel.textContent = 'Modo Oscuro';
        }
    }
    
    // Evento: cuando se hace clic en el interruptor
    toggleSwitch.addEventListener('click', () => {
        // Alternar la clase 'active' del interruptor
        toggleSwitch.classList.toggle('active');
        
        // Obtener el tema actual y determinar el nuevo tema
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Aplicar el nuevo tema al documento
        document.documentElement.setAttribute('data-theme', newTheme);
        
        // Guardar la preferencia en localStorage
        localStorage.setItem('theme', newTheme);
        
        // Actualizar el texto de la etiqueta según el modo
        toggleLabel.textContent = newTheme === 'dark' ? 'Modo Oscuro' : 'Modo Claro';
    });
});
