/**
 * ==============================================
 * CALCULADORA DE ÍNDICE DE MASA CORPORAL (IMC)
 * ==============================================
 * Este script calcula el IMC (Índice de Masa Corporal) de una persona
 * basándose en su peso y altura, y clasifica el resultado según la OMS.
 * 
 * Categorías IMC:
 * - Bajo peso: < 18.5
 * - Peso normal: 18.5 - 24.9
 * - Sobrepeso: 25 - 29.9
 * - Obesidad grado 1: 30 - 34.9
 * - Obesidad grado 2: 35 - 39.9
 * - Obesidad grado 3: >= 40
 */

// Seleccionamos los elementos del DOM
const btnElement = document.getElementById("btn"); // Botón para calcular el IMC
const resultElement = document.getElementById("result"); // Campo para mostrar el resultado numérico
const condicionPeso = document.getElementById("CondicionPeso"); // Elemento para mostrar la clasificación

/**
 * Función principal para calcular el IMC
 * Obtiene los valores de peso y altura, calcula el IMC y muestra el resultado
 */
function calcularIMC() {
    // Obtener el peso del usuario (en kg)
    const pesoElement = document.getElementById("peso").value;
    
    // Obtener la altura del usuario (en cm) y convertir a metros
    const alturaElement = document.getElementById("altura").value / 100;

    // Calcular el IMC usando la fórmula: peso / altura²
    const valorImc = pesoElement / (alturaElement * alturaElement);

    // Mostrar el resultado con 2 decimales
    resultElement.value = valorImc.toFixed(2);

    // Clasificar el IMC según la Organización Mundial de la Salud (OMS)
    if (valorImc < 18.5) {
        condicionPeso.innerText = "Bajo peso";
    } else if (valorImc >= 18.5 && valorImc < 24.9) {
        condicionPeso.innerText = "Peso normal";
    } else if (valorImc >= 25 && valorImc < 29.9) {
        condicionPeso.innerText = "Sobrepeso";
    } else if (valorImc >= 30 && valorImc < 34.9) {
        condicionPeso.innerText = "Obesidad grado 1";
    } else if (valorImc >= 35 && valorImc < 39.9) {
        condicionPeso.innerText = "Obesidad grado 2";
    } else {
        condicionPeso.innerText = "Obesidad grado 3";
    }
}

// Agregar evento clic al botón de calcular
btnElement.addEventListener("click", calcularIMC);
