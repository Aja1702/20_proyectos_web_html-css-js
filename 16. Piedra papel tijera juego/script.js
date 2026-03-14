/**
 * ==============================================
 * JUEGO: PIEDRA, PAPEL O TIJERA
 * ==============================================
 * Este script permite jugar piedra, papel o tijera contra la computadora.
 * El primero en llegar a 5 puntos gana el juego.
 */

// Opciones disponibles en el juego
const choices = ['piedra', 'papel', 'tijera'];

// Iconos para cada opción
const choiceIcons = {
    piedra: '🪨',
    papel: '📄',
    tijera: '✂️'
};

// Nombres de las opciones para mostrar en mensajes
const choiceNames = {
    piedra: 'Piedra',
    papel: 'Papel',
    tijera: 'Tijera'
};

// Variables para controlar el puntaje
let playerScore = 0;
let machineScore = 0;
const winningScore = 5; // Puntuación necesaria para ganar
let gameActive = true; // Controla si el juego está activo

// Seleccionamos los elementos del DOM
const playerScoreEl = document.getElementById('player-score');
const machineScoreEl = document.getElementById('machine-score');
const resultMessageEl = document.getElementById('result-message');
const playerMoveIconEl = document.getElementById('player-move-icon');
const machineMoveIconEl = document.getElementById('machine-move-icon');
const choiceBtns = document.querySelectorAll('.choice-btn');
const resetBtn = document.getElementById('reset-btn');

/**
 * Función para obtener la elección de la máquina
 * Selecciona una opción aleatoria del array choices
 */
function getMachineChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

/**
 * Función para determinar el ganador de una ronda
 * @param {string} playerChoice - Elección del jugador
 * @param {string} machineChoice - Elección de la máquina
 * @returns {string} 'win', 'lose' o 'draw'
 */
function determineWinner(playerChoice, machineChoice) {
    // Si son iguales, es un empate
    if (playerChoice === machineChoice) {
        return 'draw';
    }
    
    // Verificar si el jugador gana
    if (
        (playerChoice === 'piedra' && machineChoice === 'tijera') ||
        (playerChoice === 'papel' && machineChoice === 'piedra') ||
        (playerChoice === 'tijera' && machineChoice === 'papel')
    ) {
        return 'win';
    }
    
    // Si no gana ni empata, pierde
    return 'lose';
}

/**
 * Función para actualizar la interfaz después de cada ronda
 * Muestra los iconos y el mensaje del resultado
 */
function updateUI(result, playerChoice, machineChoice) {
    // Mostrar los iconos de las elecciones
    playerMoveIconEl.textContent = choiceIcons[playerChoice];
    machineMoveIconEl.textContent = choiceIcons[machineChoice];
    
    // Agregar animación
    playerMoveIconEl.classList.add('animate');
    machineMoveIconEl.classList.add('animate');
    
    // Quitar animación después de 500ms
    setTimeout(() => {
        playerMoveIconEl.classList.remove('animate');
        machineMoveIconEl.classList.remove('animate');
    }, 500);
    
    // Limpiar clases anteriores
    resultMessageEl.classList.remove('win', 'lose', 'draw', 'game-over');
    
    // Mostrar mensaje según el resultado
    if (result === 'win') {
        resultMessageEl.textContent = `¡Ganaste! ${choiceNames[playerChoice]} vence a ${choiceNames[machineChoice]}`;
        resultMessageEl.classList.add('win');
    } else if (result === 'lose') {
        resultMessageEl.textContent = `¡Perdiste! ${choiceNames[machineChoice]} vence a ${choiceNames[playerChoice]}`;
        resultMessageEl.classList.add('lose');
    } else {
        resultMessageEl.textContent = `¡Empate! Ambos eligieron ${choiceNames[playerChoice]}`;
        resultMessageEl.classList.add('draw');
    }
}

/**
 * Función para verificar si el juego ha terminado
 * Comprueba si algún jugador llegó a la puntuación ganadora
 */
function checkGameOver() {
    if (playerScore >= winningScore || machineScore >= winningScore) {
        gameActive = false;
        
        // Mostrar mensaje según el ganador
        if (playerScore >= winningScore) {
            resultMessageEl.textContent = '🎉 ¡FELICIDADES! ¡Ganaste el juego! 🎉';
        } else {
            resultMessageEl.textContent = '💀 ¡La máquina ganó el juego! 💀';
        }
        
        resultMessageEl.classList.add('game-over');
        
        // Deshabilitar los botones de elección
        choiceBtns.forEach(btn => btn.disabled = true);
    }
}

/**
 * Función principal para jugar una ronda
 * @param {string} playerChoice - La elección del jugador
 */
function playGame(playerChoice) {
    // Si el juego no está activo, no hacer nada
    if (!gameActive) return;
    
    // Obtener elección de la máquina
    const machineChoice = getMachineChoice();
    
    // Determinar el resultado
    const result = determineWinner(playerChoice, machineChoice);
    
    // Actualizar puntuación
    if (result === 'win') {
        playerScore++;
        playerScoreEl.textContent = playerScore;
    } else if (result === 'lose') {
        machineScore++;
        machineScoreEl.textContent = machineScore;
    }
    
    // Actualizar la interfaz
    updateUI(result, playerChoice, machineChoice);
    
    // Verificar si alguien ganó el juego
    checkGameOver();
}

/**
 * Función para reiniciar el juego
 * Restablece todos los valores a su estado inicial
 */
function resetGame() {
    // Reiniciar puntuación
    playerScore = 0;
    machineScore = 0;
    gameActive = true;
    
    // Actualizar display de puntuación
    playerScoreEl.textContent = '0';
    machineScoreEl.textContent = '0';
    
    // Reiniciar iconos
    playerMoveIconEl.textContent = '❓';
    machineMoveIconEl.textContent = '❓';
    
    // Reiniciar mensaje
    resultMessageEl.textContent = '¡Elige tu movimiento para comenzar!';
    resultMessageEl.classList.remove('win', 'lose', 'draw', 'game-over');
    
    // Habilitar botones de elección
    choiceBtns.forEach(btn => btn.disabled = false);
}

// Agregar evento clic a cada botón de elección
choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const choice = btn.getAttribute('data-choice');
        playGame(choice);
    });
});

// Agregar evento clic al botón de reinicio
resetBtn.addEventListener('click', resetGame);
