/**
 * ==============================================
 * CONVERSOR DE MONEDAS
 * ==============================================
 * Este script permite convertir entre diferentes monedas utilizando
 * la API de ExchangeRate-API.
 * 
 * Funcionalidades:
 * - Conversión en tiempo real entre múltiples monedas
 * - Actualización automática al cambiar monedas o cantidades
 * - Visualización de la tasa de cambio actual
 */

// Seleccionamos los elementos del DOM
const currencyFirst = document.getElementById('currency-first'); // Primer selector de moneda
const worthFirst = document.getElementById('worth-first'); // Campo de cantidad para la primera moneda
const currencySecond = document.getElementById('currency-second'); // Segundo selector de moneda
const worthSecond = document.getElementById('worth-second'); // Campo de cantidad para la segunda moneda
const exchangerateRate = document.getElementById('exchange-rate'); // Elemento para mostrar la tasa de cambio

// Llamar a la función para actualizar la tasa de conversión al cargar la página
updateConversionRate();

/**
 * Función para actualizar la conversión de moneda
 * Realiza una petición a la API y actualiza los valores en pantalla
 */
function updateConversionRate() {
    // Realizar petición a la API de ExchangeRate
    fetch(`https://v6.exchangerate-api.com/v6/82cf18c5e16b9b7c20c2180f/latest/${currencyFirst.value}`)
    .then((response) => response.json()) // Convertir la respuesta a JSON
    .then((data) => {
        // Obtener la tasa de conversión para la segunda moneda
        const rate = data.conversion_rates[currencySecond.value];
        
        // Actualizar el texto con la tasa de cambio actual
        exchangerateRate.innerText = `1 ${currencyFirst.value} = ${rate} ${currencySecond.value}`;
        
        // Actualizar la cantidad convertida en la segunda moneda
        worthSecond.value = (worthFirst.value * rate).toFixed(2);
    }); 
}

// Evento: cuando se cambia la primera moneda
currencyFirst.addEventListener('change', updateConversionRate);

// Evento: cuando se cambia la segunda moneda
currencySecond.addEventListener('change', updateConversionRate);

// Evento: cuando se escribe en el campo de la primera moneda
worthFirst.addEventListener('input', updateConversionRate);

// Evento: cuando se escribe en el campo de la segunda moneda
worthSecond.addEventListener('input', updateConversionRate);

