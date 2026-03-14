/**
 * ==============================================
 * GENERADOR DE FOTOS ALEATORIAS
 * ==============================================
 * Este script permite generar un grupo de fotos aleatorias utilizando
 * la API de Picsum Photos.
 * 
 * Funcionalidades:
 * - Generación de 9 fotos aleatorias únicas
 * - Indicador de carga mientras se cargan las imágenes
 * - Manejo de errores automático
 * - Carga automática al iniciar la página
 */

// Seleccionar los elementos del DOM
const generateBtn = document.getElementById('generateBtn'); // Botón para generar nuevas fotos
const photoGrid = document.getElementById('photoGrid'); // Contenedor de la cuadrícula de fotos
const loading = document.getElementById('loading'); // Indicador de carga
const photoCards = document.querySelectorAll('.photo-card img'); // Todas las imágenes de las tarjetas

/**
 * Función para generar un número aleatorio único
 * Genera un ID entre 1 y 1000 para la API de Picsum
 * @returns {number} Un número aleatorio entre 1 y 1000
 */
function getRandomId() {
	return Math.floor(Math.random() * 1000) + 1;
}

/**
 * Función para obtener URLs únicas de fotos
 * Asegura que no haya fotos duplicadas en la selección
 * @param {number} count - Cantidad de URLs a generar
 * @returns {Array} Array de URLs únicas de fotos
 */
function getUniquePhotoUrls(count) {
	const urls = [];
	const usedIds = new Set(); // Set para rastrear IDs usados
	
	// Generar URLs hasta tener la cantidad requerida
	while (urls.length < count) {
		const id = getRandomId();
		if (!usedIds.has(id)) {
			usedIds.add(id);
			// Usar la API de Picsum con tamaño fijo de 400x400
			urls.push(`https://picsum.photos/id/${id}/400/400`);
		}
	}
	
	return urls;
}

/**
 * Función asíncrona para cargar las fotos aleatorias
 * Maneja todo el proceso de carga y muestra indicadores de progreso
 */
async function fetchRandomPhotos() {
	try {
		// Desactivar el botón durante la carga
		generateBtn.disabled = true;
		generateBtn.textContent = '⏳ Cargando...';
		
		// Ocultar las fotos actuales
		photoCards.forEach(img => {
			img.classList.remove('loaded');
			img.src = '';
		});
		
		// Mostrar el indicador de carga
		loading.classList.add('visible');
		
		// Obtener URLs únicas de fotos (9 fotos)
		const urls = getUniquePhotoUrls(9);
		
		// Cargar cada imagen y crear promesas
		const loadPromises = urls.map((url, index) => {
			return new Promise((resolve) => {
				const img = photoCards[index];
				
				// Cuando la imagen carga exitosamente
				img.onload = () => {
					img.classList.add('loaded');
					resolve();
				};
				
				// Si hay error al cargar, usar URL de respaldo
				img.onerror = () => {
					const backupUrl = `https://picsum.photos/400/400?random=${Math.random()}`;
					img.src = backupUrl;
					img.onload = () => {
						img.classList.add('loaded');
						resolve();
					};
					img.onerror = resolve;
				};
				
				// Iniciar la carga de la imagen
				img.src = url;
			});
		});
		
		// Esperar a que todas las imágenes hayan terminado de cargar
		await Promise.all(loadPromises);
		
	} catch (error) {
		// Manejo de errores
		console.error('Error:', error);
		alert('Error al cargar las fotos. Intenta de nuevo.');
	} finally {
		// Reactivar el botón y ocultar el indicador de carga
		loading.classList.remove('visible');
		generateBtn.disabled = false;
		generateBtn.textContent = '🔄 Generar Nuevas Fotos';
	}
}

// Evento: clic en el botón de generar
generateBtn.addEventListener('click', fetchRandomPhotos);

// Cargar fotos automáticamente al iniciar la página
fetchRandomPhotos();
