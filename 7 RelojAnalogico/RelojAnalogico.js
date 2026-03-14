/**
 * ==============================================
 * RELOJ ANALÓGICO
 * ==============================================
 * Este script crea un reloj analógico funcional que muestra la hora actual
 * con manecillas de horas, minutos y segundos.
 * 
 * Funcionalidades:
 * - Visualización de hora, minuto y segundo
 * - Rotación suave de las manecillas
 * - Actualización en tiempo real cada segundo
 */

// Seleccionamos las manecillas del reloj
const manecillaHora = document.querySelector('.hora'); // Manecilla de las horas
const manecillaMinuto = document.querySelector('.minuto'); // Manecilla de los minutos
const manecillaSegundo = document.querySelector('.segundo'); // Manecilla de los segundos

/**
 * Función para actualizar la posición de las manecillas del reloj
 * Se ejecuta cada segundo para mantener el reloj actualizado
 */
function actualizarReloj() {
    // Obtener la fecha y hora actual
    const fechaActual = new Date();
    
    // Obtener los segundos, minutos y horas actuales
    const segundos = fechaActual.getSeconds();
    const minutos = fechaActual.getMinutes();
    const horas = fechaActual.getHours();
    
    // Calcular los grados de rotación para cada manecilla
    // Manecilla de segundos: 360 grados / 60 segundos = 6 grados por segundo
    const gradosSegundos = (segundos / 60) * 360;
    
    // Manecilla de minutos: 360 grados / 60 minutos + ajuste por segundos
    const gradosMinutos = (minutos / 60) * 360 + (segundos / 60) * 6;
    
    // Manecilla de horas: 360 grados / 12 horas + ajuste por minutos
    const gradosHoras = (horas / 12) * 360 + (minutos / 60) * 30;
    
    // Aplicar la rotación a cada manecilla usando transform CSS
    manecillaSegundo.style.transform = `rotate(${gradosSegundos}deg)`;
    manecillaMinuto.style.transform = `rotate(${gradosMinutos}deg)`;
    manecillaHora.style.transform = `rotate(${gradosHoras}deg)`;
}

// Actualizar el reloj cada segundo (1000 milisegundos)
setInterval(actualizarReloj, 1000);

// Ejecutar una vez al inicio para mostrar la hora inmediatamente
actualizarReloj();
