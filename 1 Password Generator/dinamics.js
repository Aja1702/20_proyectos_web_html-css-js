/**
 * ==============================================
 * GENERADOR DE CONTRASEÑAS ALEATORIAS
 * ==============================================
 * Este script genera contraseñas aleatorias seguras de 20 caracteres
 * que incluyen letras mayúsculas, minúsculas, números y símbolos especiales.
 * 
 * Funcionalidades:
 * - Generación de contraseñas aleatorias
 * - Copiado al portapapeles con un clic
 * - Alerta visual de copia exitosa
 */

// Seleccionamos los elementos del DOM
const btnElement = document.querySelector('.btn'); // Botón para generar nueva contraseña
const inputElement = document.querySelector('#input'); // Campo de entrada para mostrar la contraseña
const copyIconElement = document.querySelector('.fa-copy'); // Icono para copiar la contraseña
const alertContainerElement = document.querySelector('.alert-container'); // Contenedor de la alerta

/**
 * Evento: cuando se hace clic en el botón de generar contraseña
 * Llama a la función createPassword()
 */
btnElement.addEventListener('click', 
    () => {
        createPassword();
    }
);

/**
 * Función para generar una contraseña aleatoria segura
 * Genera una contraseña de 20 caracteres con diferentes tipos de caracteres
 */
function createPassword() {
    // Caracteres permitidos en la contraseña
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+[]{}|;:,.<>?'; 
    const passwordLength = 20;
    let password = ''; // Inicializa la cadena de contraseña vacía

    // Bucle para generar cada carácter de la contraseña
    for (let index = 0; index < passwordLength; index++) {
        // Generar un índice aleatorio basado en la longitud de caracteres
        const randomIndex = Math.floor(Math.random() * characters.length);
        // Agregar el carácter aleatorio a la contraseña
        password += characters.substring(randomIndex, randomIndex + 1);
    }

    // Mostrar la contraseña generada en el campo de entrada
    inputElement.value = password;
    // Actualizar el texto de la alerta
    alertContainerElement.innerText = password + ' Copiada!';
}

/**
 * Evento: cuando se hace clic en el icono de copiar
 * Copia la contraseña al portapapeles y muestra una alerta
 */
copyIconElement.addEventListener('click',
    () => {
        copyPassword();
        // Si hay una contraseña generada, mostrar la alerta
        if(inputElement.value) {
            // Mostrar alerta quitando la clase 'active'
            alertContainerElement.classList.remove('active');
            // Después de 2 segundos, ocultar la alerta agregando la clase 'active'
            setTimeout(
                () => {
                    alertContainerElement.classList.add('active');
                }, 
                2000
            );
        }
    }
);

/**
 * Función para copiar la contraseña al portapapeles
 * Utiliza la API Clipboard para copiar el texto
 */
function copyPassword() {
    // Seleccionar el texto en el campo de entrada
    inputElement.select();
    // Para dispositivos móviles, asegurar que todo el texto esté seleccionado
    inputElement.setSelectionRange(0, 99999);  
    // Copiar el texto al portapapeles usando la API del navegador
    navigator.clipboard.writeText(inputElement.value);
}
