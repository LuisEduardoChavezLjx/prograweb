// ============================================
// Manipulación del DOM
// Agregar y eliminar elementos de una lista dinámica
// ============================================

// Seleccionar los elementos importantes del DOM
const input = document.getElementById('nuevoElemento');
const botonAgregar = document.getElementById('agregarBtn');
const lista = document.getElementById('lista');

// Función para agregar un nuevo elemento a la lista
function agregarElemento() {
  const texto = input.value.trim(); // Obtiene el valor del input y elimina espacios innecesarios

  if (texto !== '') {
    // Crear un nuevo elemento 'li' y darle la clase de estilo
    const li = document.createElement('li');
    li.classList.add('elemento');

    // Creamos el texto y lo agregamos dentro del li
    const textoNodo = document.createTextNode(texto);
    li.appendChild(textoNodo);

    // Crear el botón de eliminar
    const botonEliminar = document.createElement('button');
    botonEliminar.classList.add('btn', 'btn-sm', 'btn-danger');
    botonEliminar.textContent = 'Eliminar';

    // Al hacer clic en "Eliminar", removemos el li del DOM
    botonEliminar.addEventListener('click', function () {
      li.remove();
    });

    // Añadir el botón al li
    li.appendChild(botonEliminar);

    // Agregar el li completo a la lista
    lista.appendChild(li);

    // Limpiar el campo de texto para el siguiente elemento
    input.value = '';
  } else {
    alert('Escribe algo para agregar a la lista.');
  }
}

// Asignar la función al botón de agregar
botonAgregar.addEventListener('click', agregarElemento);