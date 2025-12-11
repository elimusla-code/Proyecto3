// Seleccionar elementos del DOM
const listaTareas = document.getElementById('lista-tareas');
const formTarea = document.getElementById('form-tarea');
const inputTitulo = document.getElementById('titulo');
const inputCompletada = document.getElementById('completada');
const divLoading = document.getElementById('loading');
const divMensaje = document.getElementById('mensaje');

// URL base de la API
const API_URL = 'https://jsonplaceholder.typicode.com/todos';

// Función para mostrar mensajes en pantalla
function mostrarMensaje(texto, tipo = '') {
  divMensaje.textContent = texto;
  divMensaje.className = 'mensaje'; // resetea clases

  if (tipo === 'error') {
    divMensaje.classList.add('error');
  } else if (tipo === 'exito') {
    divMensaje.classList.add('exito');
  }

  if (texto) {
    setTimeout(() => {
      divMensaje.textContent = '';
      divMensaje.className = 'mensaje';
    }, 3000);
  }
}

// Función que crea el <li> de cada tarea
function crearElementoTarea(tarea) {
  const li = document.createElement('li');
  li.classList.add('tarea');
  li.classList.add(tarea.completed ? 'completada' : 'pendiente');

  const spanTitulo = document.createElement('span');
  spanTitulo.textContent = tarea.title;

  const spanEstado = document.createElement('span');
  spanEstado.textContent = tarea.completed ? '✅ Completada' : '⬜ Pendiente';

  li.appendChild(spanTitulo);
  li.appendChild(spanEstado);

  return li;
}

// Cargar tareas iniciales desde la API
async function cargarTareas() {
  try {
    console.log('Iniciando carga de tareas...');
    divLoading.style.display = 'block';
    divLoading.textContent = 'Cargando tareas...';

    const response = await fetch(`${API_URL}?_limit=10`);
    console.log('Respuesta de la API:', response);

    if (!response.ok) {
      throw new Error('Error en la respuesta: ' + response.status);
    }

    const tareas = await response.json();
    console.log('Tareas obtenidas:', tareas);

    listaTareas.innerHTML = '';

    tareas.forEach((tarea) => {
      const li = crearElementoTarea(tarea);
      listaTareas.appendChild(li);
    });
  } catch (error) {
    console.error('Error al cargar las tareas:', error);
    mostrarMensaje('Error al cargar las tareas: ' + error.message, 'error');
  } finally {
    // Este finally SIEMPRE se ejecuta, haya error o no
    divLoading.style.display = 'none';
  }
}

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM listo, llamando a cargarTareas()');
  cargarTareas();
});

// Manejo del envío del formulario
formTarea.addEventListener('submit', async (e) => {
  e.preventDefault();

  const titulo = inputTitulo.value.trim();
  const completada = inputCompletada.checked;

  if (titulo.length < 3) {
    mostrarMensaje('El título debe tener al menos 3 caracteres', 'error');
    return;
  }

  const nuevaTarea = {
    title: titulo,
    completed: completada,
    userId: 1,
  };

  try {
    console.log('Enviando nueva tarea a la API...', nuevaTarea);

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(nuevaTarea),
    });

    if (!response.ok) {
      throw new Error('Error al crear la tarea: ' + response.status);
    }

    const resultado = await response.json();
    console.log('Tarea creada (simulada):', resultado);

    const li = crearElementoTarea(resultado);
    listaTareas.insertBefore(li, listaTareas.firstChild);

    inputTitulo.value = '';
    inputCompletada.checked = false;

    mostrarMensaje('Tarea agregada correctamente (simulada)', 'exito');
  } catch (error) {
    console.error('Error al agregar la tarea:', error);
    mostrarMensaje('Error al agregar la tarea: ' + error.message, 'error');
  }
});

