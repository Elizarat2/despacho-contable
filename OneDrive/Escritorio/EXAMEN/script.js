// Seleccionar elementos del DOM
const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');
const pendingTasksCount = document.getElementById('pendingTasks');
const completedTasksCount = document.getElementById('completedTasks');

// Variables para el contador de tareas
let pendingTasks = 0;
let completedTasks = 0;

// Función para crear una nueva tarea
function createTask(taskText) {
    // Crear elemento de lista
    const li = document.createElement('li');
    
    // Crear checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.addEventListener('change', () => toggleTask(li, checkbox));
    
    // Crear span para el texto
    const span = document.createElement('span');
    span.textContent = taskText;
    
    // Crear botón de eliminar
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Borrar';
    deleteButton.className = 'delete-btn';
    deleteButton.addEventListener('click', () => deleteTask(li));
    
    // Agregar elementos al li
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);
    
    // Agregar li a la lista
    taskList.appendChild(li);
    
    // Actualizar contador de tareas pendientes
    pendingTasks++;
    updateTaskCounters();
}

// Función para alternar el estado de una tarea
function toggleTask(li, checkbox) {
    if (checkbox.checked) {
        li.classList.add('completed');
        pendingTasks--;
        completedTasks++;
    } else {
        li.classList.remove('completed');
        pendingTasks++;
        completedTasks--;
    }
    updateTaskCounters();
}

// Función para eliminar una tarea
function deleteTask(li) {
    if (li.classList.contains('completed')) {
        completedTasks--;
    } else {
        pendingTasks--;
    }
    li.remove();
    updateTaskCounters();
}

// Función para actualizar los contadores
function updateTaskCounters() {
    pendingTasksCount.textContent = pendingTasks;
    completedTasksCount.textContent = completedTasks;
}

// Evento para agregar tarea
addButton.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('Por favor, ingresa una tarea válida.');
        return;
    }
    createTask(taskText);
    taskInput.value = '';
});

// Evento para agregar tarea con Enter
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const taskText = taskInput.value.trim();
        if (taskText === '') {
            alert('Por favor, ingresa una tarea válida.');
            return;
        }
        createTask(taskText);
        taskInput.value = '';
    }
});