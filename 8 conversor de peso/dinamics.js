/**
 * ==============================================
 * CONVERSOR DE PESO (LIBRAS A KILOGRAMOS)
 * ==============================================
 * Este script permite convertir entre libras y kilogramos.
 */

// Seleccionamos los elementos del DOM
const weightFirst = document.getElementById('weight-first'); // Campo de entrada para libras
const weightSecond = document.getElementById('weight-second'); // Campo de entrada para kilogramos
const conversionRateDisplay = document.getElementById('conversion-rate'); // Display de la tasa de conversión

// Constante de conversión: 1 libra = 0.453592 kilogramos
const LBS_TO_KG = 0.453592;

/**
 * Función para actualizar la conversión cuando se ingresa un valor en libras
 * Convierte el valor de libras a kilogramos
 */
function updateConversionFromLbs() {
    const lbs = weightFirst.value;
    
    // Si el campo está vacío, limpiar el otro campo
    if (lbs === '') {
        weightSecond.value = '';
        conversionRateDisplay.innerText = '1 lb = 0.453592 kg';
        return;
    }
    
    // Convertir libras a kilogramos
    const kg = (lbs * LBS_TO_KG).toFixed(4);
    weightSecond.value = kg;
    conversionRateDisplay.innerText = `${lbs} lb = ${kg} kg`;
}

/**
 * Función para actualizar la conversión cuando se ingresa un valor en kilogramos
 * Convierte el valor de kilogramos a libras
 */
function updateConversionFromKg() {
    const kg = weightSecond.value;
    
    // Si el campo está vacío, limpiar el otro campo
    if (kg === '') {
        weightFirst.value = '';
        conversionRateDisplay.innerText = '1 lb = 0.453592 kg';
        return;
    }
    
    // Convertir kilogramos a libras
    const lbs = (kg / LBS_TO_KG).toFixed(4);
    weightFirst.value = lbs;
    conversionRateDisplay.innerText = `${kg} kg = ${lbs} lb`;
}

// Evento: cuando el usuario escribe en el campo de libras
weightFirst.addEventListener('input', updateConversionFromLbs);

// Evento: cuando el usuario escribe en el campo de kilogramos
weightSecond.addEventListener('input', updateConversionFromKg);
