
// GESTOR DE TAREAS 


// Arreglo donde se guardarán todas las tareas creadas
let tareas = [];

// ======================================================
// FUNCIÓN: agregarTarea()
// Descripción: Toma el texto que el usuario escribió en 
// el input y lo guarda como una nueva tarea dentro del arreglo.
// Si el campo está vacío, muestra una alerta.
// ======================================================
function agregarTarea() {
  let texto = document.getElementById("tareaInput").value;

  if (texto === "") {
    // Si no se escribe nada, avisamos al usuario
    alert("Por favor escribe una tarea");
  } else {
    // Creamos un objeto que representa la tarea
    let tarea = {
      texto: texto,
      completada: false // Por defecto la tarea no está completada
    };
    // Agregamos la tarea al arreglo
    tareas.push(tarea);
    // Limpiamos el campo del input
    document.getElementById("tareaInput").value = "";
    // Mostramos todas las tareas actualizadas
    mostrarTodas();
  }
}

// ======================================================
// FUNCIÓN: mostrarTodas()
// Descripción: Muestra en pantalla todas las tareas, 
// tanto las completadas como las pendientes.
// ======================================================
function mostrarTodas() {
  let lista = document.getElementById("listaTareas");
  lista.innerHTML = ""; // Limpiamos la lista antes de mostrar

  for (let i = 0; i < tareas.length; i++) {
    let li = document.createElement("li");
    li.textContent = tareas[i].texto;

    // Si la tarea está completada, le agregamos una clase especial
    if (tareas[i].completada) {
      li.classList.add("completada");
    }

    // ----------------------------------------------
    // Botón para marcar o desmarcar como completada
    let btnCompletar = document.createElement("button");
    btnCompletar.textContent = "✔";
    btnCompletar.onclick = function() {
      // Cambiamos el estado de completada a lo contrario
      tareas[i].completada = !tareas[i].completada;
      mostrarTodas(); // Actualizamos la lista
    };

    // ----------------------------------------------
    // Botón para eliminar una tarea específica
    let btnEliminar = document.createElement("button");
    btnEliminar.textContent = "🗑";
    btnEliminar.onclick = function() {
      // Quitamos la tarea del arreglo
      tareas.splice(i, 1);
      mostrarTodas(); // Actualizamos la lista
    };

    // Agregamos los botones al elemento <li>
    li.appendChild(btnCompletar);
    li.appendChild(btnEliminar);
    lista.appendChild(li);
  }
}

// ======================================================
// FUNCIÓN: mostrarPendientes()
// Descripción: Muestra solo las tareas que aún no 
// se han completado.
// ======================================================
function mostrarPendientes() {
  let lista = document.getElementById("listaTareas");
  lista.innerHTML = ""; // Limpiamos la lista

  for (let i = 0; i < tareas.length; i++) {
    if (!tareas[i].completada) {
      let li = document.createElement("li");
      li.textContent = tareas[i].texto;

      // Botón para marcar como completada
      let btnCompletar = document.createElement("button");
      btnCompletar.textContent = "✔";
      btnCompletar.onclick = function() {
        tareas[i].completada = true;
        mostrarPendientes(); // Actualizamos la vista de pendientes
      };

      li.appendChild(btnCompletar);
      lista.appendChild(li);
    }
  }
}

// ======================================================
// FUNCIÓN: borrarCompletadas()
// Descripción: Elimina todas las tareas que ya estén 
// marcadas como completadas.
// ======================================================
function borrarCompletadas() {
  // Filtramos las tareas que aún no se han completado
  // Usamos splice para modificar el arreglo en su lugar
  for (let i = tareas.length - 1; i >= 0; i--) {
    if (tareas[i].completada) {
      tareas.splice(i, 1);
    }
  }
  mostrarTodas(); // Volvemos a mostrar la lista
}

// ======================================================
// EXPORTACIÓN PARA NODE.JS (usado en las pruebas BDD)
// ======================================================
// Esta parte permite que las funciones se puedan importar
// en Node.js para las pruebas, pero no afecta el funcionamiento
// en el navegador.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    agregarTarea,
    mostrarTodas,
    mostrarPendientes,
    borrarCompletadas,
    getTareas: () => tareas,
    setTareas: (nuevasTareas) => { tareas = nuevasTareas; }
  };
}

// ======================================================
// NOTA:
// Este código fue desarrollado aplicando un enfoque de
// BDD (Behavior-Driven Development), realizando pruebas
// con Cucumber.js usando escenarios en lenguaje Gherkin.
// ======================================================
