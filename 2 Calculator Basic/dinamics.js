/**
 * ==============================================
 * CALCULADORA BÁSICA
 * ==============================================
 * Este script proporciona funcionalidad a una calculadora básica con operaciones
 * de suma, resta, multiplicación y división.
 * 
 * Funcionalidades:
 * - Operaciones aritméticas básicas
 * - Limpiar pantalla
 * - Calcular resultado
 * - Manejo de errores (división por cero, operaciones inválidas)
 */

// Seleccionamos todos los botones de la calculadora
const buttonsElement = document.querySelectorAll('button');
// Seleccionamos el campo donde se muestra el resultado
const inputResultElement = document.getElementById('result');

/**
 * Bucle para agregar eventos click a cada botón
 * Determina la acción a realizar según el botón presionado
 */
for (let index = 0; index < buttonsElement.length; index++) {
    buttonsElement[index].addEventListener('click', 
        () => {
            // Obtener el texto del botón presionado
            const buttonValue = buttonsElement[index].textContent;
            
            // Verificar qué botón fue presionado
            if (buttonValue === 'C') {
                // Botón de limpiar: vaciar el resultado
                clearResult();
            } else if (buttonValue === '=') {
                // Botón de igual: calcular el resultado
                calculateResult();
            } else {
                // Cualquier otro botón: agregar el valor a la expresión
                appendValue(buttonValue);
            }
        }
    )
}

/**
 * Función para limpiar el campo de resultado
 * Se ejecuta cuando se presiona el botón 'C'
 */
function clearResult() {
    inputResultElement.value = '';
}

/**
 * Función para calcular el resultado de la expresión matemática
 * Utiliza eval() para evaluar la expresión y maneja errores
 */
function calculateResult() {
    const resultado = inputResultElement.value;
    
    // Verificar si hay división por cero para evitarla
    if (resultado.includes('/0')) {
        inputResultElement.value = 'Error';
        return;
    }
    
    try {
        // Evaluar la expresión matemática
        let resultadoEval = eval(resultado);
        
        // Verificar si el resultado es infinito o no es un número
        if (!isFinite(resultadoEval)) {
            inputResultElement.value = 'Error';
        } else {
            inputResultElement.value = resultadoEval;
        }
    } catch {
        // Si hay error en la evaluación, mostrar 'Error'
        inputResultElement.value = 'Error';
    }
}

/**
 * Función para agregar el valor del botón presionado al campo de resultado
 * @param {string} buttonValue - El valor del botón presionado
 */
function appendValue(buttonValue) {
    inputResultElement.value += buttonValue;
}
