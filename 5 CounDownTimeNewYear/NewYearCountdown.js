/**
 * ==============================================
 * CONTADOR REGRESIVO PARA AÑO NUEVO
 * ==============================================
 * Este script muestra un contador regresivo desde la fecha actual
 * hasta el 1 de enero de 2027, mostrando días, horas, minutos, segundos y milisegundos.
 * 
 * Funcionalidades:
 * - Actualización en tiempo real cada milisegundo
 * - Cálculo preciso de tiempo restante
 * - Visualización de días, horas, minutos, segundos y milisegundos
 */

// Seleccionamos los elementos del DOM para mostrar el tiempo
const dayElement = document.getElementById('day'); // Días restantes
const hourElement = document.getElementById('hour'); // Horas restantes
const minuteElement = document.getElementById('minute'); // Minutos restantes
const secondElement = document.getElementById('second'); // Segundos restantes
const millisecondElement = document.getElementById('millisecond'); // Milisegundos restantes

// Fecha objetivo: 1 de enero de 2027 a las 00:00:00
const newYearDate = new Date("Jan 1, 2027 00:00:00:000").getTime();

// Iniciar el contador regresivo
updateCountdown();

/**
 * Función principal del contador regresivo
 * Calcula y muestra el tiempo restante hasta Año Nuevo
 */
function updateCountdown() {
    // Obtener la fecha y hora actual en milisegundos
    const now = new Date().getTime();
    
    // Calcular la diferencia entre la fecha objetivo y la actual
    const gap = newYearDate - now;

    // Definir constantes de tiempo en milisegundos
    const millisecondsInSecond = 1000;
    const millisecondsInMinute = millisecondsInSecond * 60;
    const millisecondsInHour = millisecondsInMinute * 60;
    const millisecondsInDay = millisecondsInHour * 24;

    // Calcular los días restantes
    const days = Math.floor(gap / millisecondsInDay);
    
    // Calcular las horas restantes (del día actual)
    const hours = Math.floor((gap % millisecondsInDay) / millisecondsInHour);
    
    // Calcular los minutos restantes (de la hora actual)
    const minutes = Math.floor((gap % millisecondsInHour) / millisecondsInMinute);
    
    // Calcular los segundos restantes (del minuto actual)
    const seconds = Math.floor((gap % millisecondsInMinute) / millisecondsInSecond);
    
    // Calcular los milisegundos restantes (del segundo actual)
    const milliseconds = gap % millisecondsInSecond;

    // Actualizar el contenido de los elementos HTML con los valores calculados
    dayElement.innerText = days;
    hourElement.innerText = hours;
    minuteElement.innerText = minutes;
    secondElement.innerText = seconds;
    millisecondElement.innerText = milliseconds;
    
    // Actualizar cada milisegundo para un efecto visual suave
    setTimeout(updateCountdown, 1);
}
