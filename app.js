//Elementos
const taskForm = document.querySelector('#task-form');
const taskInput = document.querySelector('#task-input');
const taskList = document.querySelector('#task-list');
const emptyMsg = document.querySelector('#empty-msg');
const searchInput = document.querySelector('#search-input'); // Seleccionamos el buscador

// Estado de la lista
let tasks = JSON.parse(localStorage.getItem('tareas-tp1-v2')) || [];

//Mostrar las tareas
const renderTasks = (filter = "") => {
    taskList.innerHTML = '';

    // Se filtran las tareas
    const filteredTasks = tasks.filter(t => t.texto.toLowerCase().includes(filter.toLowerCase()));

    if (filteredTasks.length === 0) {
        emptyMsg.style.display = 'block';
    } else {
        emptyMsg.style.display = 'none';
    }

    // Recorremos las tareas filtradas
    filteredTasks.forEach((task) => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center border-start-0 border-end-0 border-top-0';

        const span = document.createElement('span');
        span.textContent = task.texto;
        span.style.cursor = 'pointer';

        // Marcar como completada
        if (task.completada) {
            span.classList.add('text-decoration-line-through', 'text-muted');
        }

        // EVENTO Click para alternar completado
        span.addEventListener('click', () => {
            task.completada = !task.completada;
            saveAndRender();
        });

        const btnDelete = document.createElement('button');
        btnDelete.className = 'btn-delete';
        btnDelete.innerHTML = '<i class="bi bi-trash-fill"></i>';

        // EVENTO Click para eliminar
        btnDelete.addEventListener('click', () => {
            // Buscamos el índice real en el array original para borrar
            const indexOriginal = tasks.indexOf(task);
            tasks.splice(indexOriginal, 1);
            saveAndRender();
        });

        li.appendChild(span);
        li.appendChild(btnDelete);
        taskList.appendChild(li);
    });
};

//Función auxiliar para Guardar + Renderizar
const saveAndRender = () => {
    localStorage.setItem('tareas-tp1-v2', JSON.stringify(tasks));
    renderTasks(searchInput.value);
};

// Evento para agregar tareas
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();

    if (text !== '') {
        //Evitar Duplicados
        const yaExiste = tasks.some(t => t.texto.toLowerCase() === text.toLowerCase());

        if (yaExiste) {
            alert('Esta tarea ya está en la lista');
            return;
        }

        tasks.push({ texto: text, completada: false });
        taskInput.value = '';
        saveAndRender();
    }
});

//Buscador
searchInput.addEventListener('input', (e) => {
    renderTasks(e.target.value);
});

// Carga inicial
renderTasks();
console.log("Objetos, Completado, Duplicados y Buscador.");
