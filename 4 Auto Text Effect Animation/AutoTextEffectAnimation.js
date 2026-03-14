/**
 * ==============================================
 * EFECTO DE TEXTO AUTOMÁTICO (TYPEWRITER)
 * ==============================================
 * Este script crea un efecto de escritura automática (typewriter)
 * que muestra diferentes textos de manera secuencial.
 * 
 * Funcionalidades:
 * - Efecto de escritura progresiva
 * - Transición suave entre diferentes textos
 * - Ciclo infinito de textos
 */

// Seleccionamos el contenedor donde se mostrará el texto
const containerTextElement = document.querySelector('.container');

// Array de textos que se mostrarán secuencialmente
const careers = ["a developer", "a designer", "a dj", "a content creator"];

// Índice actual del array de textos
let careersIndex = 0;

// Índice del carácter actual que se está mostrando
let charIndex = 0;

/**
 * Función principal para el efecto de escritura automática
 * Incrementa los caracteres progresivamente y cambia de texto cuando termina
 */
function autoTextEffect() { 
    // Incrementar el índice de caracteres
    charIndex++; 
    
    // Construir el texto con los caracteres visibles hasta charIndex
    containerTextElement.innerHTML = 
    '<h1>Hello, im ' + careers[careersIndex].slice(0, charIndex) + '</h1>'; 
    
    // Verificar si hemos terminado de escribir el texto actual
    if(charIndex === careers[careersIndex].length) { 
        // Pasar al siguiente texto
        careersIndex++; 
        // Reiniciar el índice de caracteres
        charIndex = 0; 
    }
    
    // Verificar si hemos pasado todos los textos
    if(careersIndex === careers.length) { 
        // Reiniciar el índice del array para empezar de nuevo
        careersIndex = 0;
    }
    
    // Llamar a la función nuevamente después de 200ms
    setTimeout(autoTextEffect, 200);
}

// Iniciar el efecto al cargar la página
autoTextEffect();
