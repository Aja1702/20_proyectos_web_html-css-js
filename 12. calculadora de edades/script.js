document.addEventListener('DOMContentLoaded', () => {
    const dayInput = document.getElementById('day');
    const monthInput = document.getElementById('month');
    const yearInput = document.getElementById('year');
    const calculateBtn = document.getElementById('calculateBtn');
    const resultContainer = document.getElementById('result');
    
    // Función para validar la fecha
    function isValidDate(day, month, year) {
        const date = new Date(year, month - 1, day);
        return (
            date.getFullYear() === year &&
            date.getMonth() === month - 1 &&
            date.getDate() === day
        );
    }
    
    // Función para calcular la edad
    function calculateAge() {
        // Obtener valores输入
        const day = parseInt(dayInput.value);
        const month = parseInt(monthInput.value);
        const year = parseInt(yearInput.value);
        
        // Validar que los campos no estén vacíos
        if (!day || !month || !year) {
            showError('Por favor, completa todos los campos');
            return;
        }
        
        // Validar el rango de los valores
        if (day < 1 || day > 31) {
            showError('El día debe estar entre 1 y 31');
            return;
        }
        
        if (month < 1 || month > 12) {
            showError('El mes debe estar entre 1 y 12');
            return;
        }
        
        if (year < 1900 || year > 2099) {
            showError('El año debe estar entre 1900 y 2099');
            return;
        }
        
        // Validar la fecha
        if (!isValidDate(day, month, year)) {
            showError('La fecha ingresada no es válida');
            return;
        }
        
        // Crear la fecha de nacimiento
        const birthDate = new Date(year, month - 1, day);
        const now = new Date();
        
        // Validar que la fecha no sea futura
        if (birthDate > now) {
            showError('La fecha de nacimiento no puede ser futura');
            return;
        }
        
        // Calcular la diferencia en milisegundos
        const diffMs = now - birthDate;
        
        // Calcular cada unidad de tiempo
        const seconds = Math.floor(diffMs / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        
        // Calcular años, meses y días
        let years = now.getFullYear() - birthDate.getFullYear();
        let months = now.getMonth() - birthDate.getMonth();
        let remainingDays = now.getDate() - birthDate.getDate();
        
        if (remainingDays < 0) {
            months--;
            const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            remainingDays += prevMonth.getDate();
        }
        
        if (months < 0) {
            years--;
            months += 12;
        }
        
        // Mostrar resultados
        displayResults(years, months, remainingDays, hours, minutes, seconds);
    }
    
    // Función para mostrar errores
    function showError(message) {
        resultContainer.innerHTML = `<div class="error-message">${message}</div>`;
        resultContainer.classList.add('show');
    }
    
    // Función para mostrar los resultados
    function displayResults(years, months, days, hours, minutes, seconds) {
        document.getElementById('years').textContent = years;
        document.getElementById('months').textContent = months;
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
        
        resultContainer.classList.add('show');
    }
    
    // Evento clic en el botón calcular
    calculateBtn.addEventListener('click', calculateAge);
    
    // Evento Enter en los campos de entrada
    [dayInput, monthInput, yearInput].forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                calculateAge();
            }
        });
    });
});
