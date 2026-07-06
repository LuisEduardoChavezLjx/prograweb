
const inputNuevaTarea = document.getElementById('nuevaTarea');
const botonAgregar = document.getElementById('agregarBtn');
const listaTareas = document.getElementById('listaTareas');

const CLAVE_STORAGE = 'tareas';

const manejarTareas = (() => {
  let tareas = JSON.parse(localStorage.getItem(CLAVE_STORAGE)) || [];
  const guardarEnStorage = () => {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(tareas));
  };

  const agregarTarea = (texto) => {
    tareas.push({ texto });
    guardarEnStorage();
  };
  const obtenerTareas = () => tareas;

  const eliminarTarea = (indice) => {
    tareas.splice(indice, 1);
    guardarEnStorage();
  };

  return {
    agregarTarea,
    obtenerTareas,
    eliminarTarea
  };

})();

const renderizarTareas = () => {
  listaTareas.innerHTML = '';

  const tareas = manejarTareas.obtenerTareas();

  tareas.forEach((tarea, indice) => {
    const li = document.createElement('li');
    li.classList.add('tarea-item');

    const textoSpan = document.createElement('span');
    textoSpan.textContent = tarea.texto;

    const botonEliminar = document.createElement('button');
    botonEliminar.classList.add('btn', 'btn-sm', 'btn-danger');
    botonEliminar.textContent = 'Eliminar';

    botonEliminar.addEventListener('click', () => {
      Swal.fire({
        title: '¿Eliminar esta tarea?',
        text: tarea.texto,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
      }).then((resultado) => {
        if (resultado.isConfirmed) {
          manejarTareas.eliminarTarea(indice);
          renderizarTareas();
          Swal.fire('Eliminada', 'La tarea fue eliminada.', 'success');
        }
      });
    });

    li.appendChild(textoSpan);
    li.appendChild(botonEliminar);
    listaTareas.appendChild(li);
  });
};


botonAgregar.addEventListener('click', () => {
  const texto = inputNuevaTarea.value.trim();

  if (texto === '') {
    Swal.fire({
      icon: 'error',
      title: 'Campo vacío',
      text: 'Escribe una tarea antes de agregarla.'
    });
    return;
  }

  manejarTareas.agregarTarea(texto);
  renderizarTareas();
  inputNuevaTarea.value = '';
});


renderizarTareas();