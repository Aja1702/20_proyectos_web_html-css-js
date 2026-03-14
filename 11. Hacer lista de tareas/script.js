/**
 * ==============================================
 * LISTA DE TAREAS (TO-DO LIST)
 * ==============================================
 * Este script permite crear, modificar y eliminar tareas.
 * Las tareas se almacenan en localStorage para persistir entre sesiones.
 * 
 * Funcionalidades:
 * - Agregar nuevas tareas
 * - Modificar tareas existentes
 * - Eliminar tareas
 * - Persistencia de datos en localStorage
 */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    // Seleccionar los elementos del DOM
    const taskInput = document.getElementById('taskInput'); // Campo de entrada de tarea
    const addBtn = document.getElementById('addBtn'); // Botón para agregar tarea
    const taskList = document.getElementById('taskList'); // Lista de tareas
    
    // Cargar tareas desde localStorage o inicializar como array vacío
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    
    /**
     * Función para guardar las tareas en localStorage
     * Convierte el array de tareas a JSON y lo guarda
     */
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    
    /**
     * Función para renderizar las tareas en la lista
     * Crea los elementos HTML para cada tarea
     */
    function renderTasks() {
        // Limpiar la lista actual
        taskList.innerHTML = '';
        
        // Si no hay tareas, mostrar mensaje
        if (tasks.length === 0) {
            taskList.innerHTML = '<li class="empty-message">No hay tareas aún. ¡Agrega una!</li>';
            return;
        }
        
        // Crear elemento para cada tarea
        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = 'task-item';
            li.innerHTML = `
                <span class="task-text" id="task-text-${index}">${task}</span>
                <div class="button-group" id="buttons-${index}">
                    <button class="modify-btn" onclick="modifyTask(${index})">Modificar</button>
                    <button class="delete-btn" onclick="deleteTask(${index})">Eliminar</button>
                </div>
            `;
            taskList.appendChild(li);
        });
    }
    
    /**
     * Función para agregar una nueva tarea
     * Obtiene el texto del input y lo agrega al array de tareas
     */
    function addTask() {
        const taskText = taskInput.value.trim();
        
        // Validar que no esté vacío
        if (taskText === '') {
            alert('Por favor, escribe una tarea');
            return;
        }
        
        // Agregar tarea al array
        tasks.push(taskText);
        
        // Guardar y renderizar
        saveTasks();
        renderTasks();
        
        // Limpiar el input
        taskInput.value = '';
    }
    
    // Evento: clic en el botón de agregar
    addBtn.addEventListener('click', addTask);
    
    // Evento: presionar Enter en el input
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
    
    /**
     * Función para modificar una tarea
     * Cambia el modo de visualización a modo edición
     * @param {number} index - Índice de la tarea a modificar
     */
    window.modifyTask = function(index) {
        const taskText = document.getElementById(`task-text-${index}`);
        const buttons = document.getElementById(`buttons-${index}`);
        const currentText = tasks[index];
        
        // Cambiar a modo edición con un input
        taskText.innerHTML = `<input type="text" id="edit-input-${index}" value="${currentText}" class="task-text editing">`;
        taskText.classList.add('editing');
        
        // Cambiar botones a Guardar y Cancelar
        buttons.innerHTML = `
            <button class="save-btn" onclick="saveTask(${index})">Guardar</button>
            <button class="cancel-btn" onclick="cancelEdit(${index})">Cancelar</button>
        `;
    };
    
    /**
     * Función para guardar los cambios de una tarea editada
     * @param {number} index - Índice de la tarea a guardar
     */
    window.saveTask = function(index) {
        const editInput = document.getElementById(`edit-input-${index}`);
        const newText = editInput.value.trim();
        
        // Validar que no esté vacío
        if (newText === '') {
            alert('La tarea no puede estar vacía');
            return;
        }
        
        // Actualizar la tarea
        tasks[index] = newText;
        
        // Guardar y renderizar
        saveTasks();
        renderTasks();
    };
    
    /**
     * Función para cancelar la edición de una tarea
     * Vuelve al modo de visualización sin guardar cambios
     * @param {number} index - Índice de la tarea
     */
    window.cancelEdit = function(index) {
        renderTasks();
    };
    
    /**
     * Función para eliminar una tarea
     * Solicita confirmación antes de eliminar
     * @param {number} index - Índice de la tarea a eliminar
     */
    window.deleteTask = function(index) {
        if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
            // Eliminar la tarea del array
            tasks.splice(index, 1);
            
            // Guardar y renderizar
            saveTasks();
            renderTasks();
        }
    };
    
    // Renderizar las tareas iniciales al cargar la página
    renderTasks();
});
