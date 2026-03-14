/**
 * ==============================================
 * MODAL CON FONDO DESENFOCADO
 * ==============================================
 * Este script maneja la apertura y cierre de una ventana modal (emergente)
 * con un efecto de fondo desenfocado (blur).
 * 
 * Funcionalidades:
 * - Abrir/cerrar modal con botones
 * - Cerrar modal al hacer clic en el overlay
 * - Cerrar modal con la tecla Escape
 * - Previene el scroll del fondo cuando el modal está abierto
 */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
	// Seleccionar los elementos del DOM
	const openModalBtn = document.getElementById('openModal'); // Botón para abrir el modal
	const closeModalBtn = document.getElementById('closeModalBtn'); // Botón para cerrar
	const closeModalX = document.getElementById('closeModal'); // Icono X para cerrar
	const modal = document.getElementById('modal'); // El modal en sí
	const modalOverlay = document.getElementById('modalOverlay'); // El fondo del modal

	/**
	 * Función para abrir el modal
	 * Añade las clases 'active' y previene el scroll del fondo
	 */
	function openModal() {
		modal.classList.add('active');
		modalOverlay.classList.add('active');
		// Prevenir el scroll del fondo mientras el modal está abierto
		document.body.style.overflow = 'hidden';
	}

	/**
	 * Función para cerrar el modal
	 * Remueve las clases 'active' y restaura el scroll del fondo
	 */
	function closeModal() {
		modal.classList.remove('active');
		modalOverlay.classList.remove('active');
		// Restaurar el scroll del fondo
		document.body.style.overflow = '';
	}

	// Evento: clic en el botón de abrir modal
	openModalBtn.addEventListener('click', openModal);
	
	// Evento: clic en el botón de cerrar
	closeModalBtn.addEventListener('click', closeModal);
	
	// Evento: clic en el icono X para cerrar
	closeModalX.addEventListener('click', closeModal);

	// Evento: clic en el overlay (fondo) para cerrar el modal
	modalOverlay.addEventListener('click', closeModal);

	// Evento: tecla Escape para cerrar el modal
	document.addEventListener('keydown', function(e) {
		if (e.key === 'Escape' && modal.classList.contains('active')) {
			closeModal();
		}
	});
});
