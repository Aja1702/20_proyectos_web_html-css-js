/**
 * ==============================================
 * GENERADOR DE FOTOS DE ANIME
 * ==============================================
 * Este script permite generar imágenes aleatorias de personajes anime
 * utilizando la API de Nekos.best.
 * 
 * Funcionalidades:
 * - Generación de imágenes aleatorias de anime
 * - Indicador de carga mientras se obtiene la imagen
 * - Manejo de errores automático
 */

// Seleccionamos los elementos del DOM
const generateBtn = document.getElementById('generateBtn'); // Botón para generar imagen
const animeImage = document.getElementById('animeImage'); // Elemento img para mostrar el anime
const loading = document.getElementById('loading'); // Indicador de carga

/**
 * Función asíncrona para obtener y mostrar una imagen de anime aleatoria
 * Utiliza la API de Nekos.best para obtener las imágenes
 */
async function fetchAnimeImage() {
	try {
		// Desactivar el botón durante la carga
		generateBtn.disabled = true;
		generateBtn.textContent = 'Generando...';
		
		// Ocultar la imagen actual y mostrar el indicador de carga
		animeImage.classList.remove('visible');
		loading.classList.add('visible');

		// Realizar la petición a la API de Nekos
		const response = await fetch('https://nekos.best/api/v2/waifu');
		
		// Verificar si la respuesta es exitosa
		if (!response.ok) {
			throw new Error('Error al obtener la imagen');
		}
		
		// Convertir la respuesta a JSON
		const data = await response.json();
		
		// Establecer la URL de la imagen en el elemento img
		// La API devuelve un array de resultados, usamos el primero
		animeImage.src = data.results[0].url;
		
		// Evento: cuando la imagen termina de cargar
		animeImage.onload = () => {
			// Ocultar indicador de carga
			loading.classList.remove('visible');
			// Mostrar la imagen con transición
			animeImage.classList.add('visible');
			// Reactivar el botón
			generateBtn.disabled = false;
			generateBtn.textContent = 'Generar Imagen Anime';
		};
		
		// Evento: si ocurre un error al cargar la imagen
		animeImage.onerror = () => {
			loading.classList.remove('visible');
			generateBtn.disabled = false;
			generateBtn.textContent = 'Generar Imagen Anime';
			alert('Error al cargar la imagen. Intenta de nuevo.');
		};
		
	} catch (error) {
		// Manejo de errores general
		console.error('Error:', error);
		loading.classList.remove('visible');
		generateBtn.disabled = false;
		generateBtn.textContent = 'Generar Imagen Anime';
		alert('Error al obtener la imagen. Intenta de nuevo.');
	}
}

// Evento: cuando se hace clic en el botón de generar
generateBtn.addEventListener('click', fetchAnimeImage);

// Generar una imagen automáticamente al cargar la página
fetchAnimeImage();
