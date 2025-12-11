# Gestor de Tareas Simple

Aplicación web básica que muestra una lista de tareas y permite agregar nuevas tareas usando la API pública JSONPlaceholder.

## Cómo usar el proyecto

1. Clona o descarga este repositorio.
2. Abre el archivo `index.html` en el navegador.
3. Al cargar la página se muestran 10 tareas iniciales.
4. Usa el formulario para agregar una nueva tarea.

## Funcionalidades

- Carga de 10 tareas iniciales desde la API (`GET /todos?_limit=10`).
- Formulario con validación para agregar nuevas tareas (`POST /todos`).
- Diferencia visual entre tareas completadas y pendientes.
- Mensajes de error y de éxito.
- Indicador de carga mientras se obtienen las tareas.
