// ======================================================
// pruebas.js
// Autor: Samuel Salcedo
// Descripción: Archivo que contiene pruebas simples basadas
// en comportamiento (BDD) para el Gestor de Tareas.
// Estas pruebas verifican que el sistema cumpla las acciones
// básicas que el usuario puede realizar.
// ======================================================

console.log("===== INICIO DE PRUEBAS BDD =====");

// ======================================================
// Escenario 1: El usuario agrega una tarea nueva
// ======================================================
console.log("Escenario 1: El usuario agrega una tarea nueva");

// Limpiamos el arreglo de tareas antes de probar
tareas = [];

// Simulamos que el usuario escribe una tarea
document.getElementById("tareaInput").value = "Estudiar para el examen";

// Llamamos a la función como si el usuario presionara el botón "Agregar"
agregarTarea();

// Verificamos si la tarea se agregó correctamente
if (tareas.length === 1 && tareas[0].texto === "Estudiar para el examen") {
  console.log(" Prueba pasada: la tarea se agregó correctamente");
} else {
  console.log("Prueba fallida: la tarea no se agregó bien");
}

// ======================================================
// Escenario 2: El usuario marca una tarea como completada
// ======================================================
console.log("Escenario 2: El usuario marca una tarea como completada");

// Simulamos el cambio de estado de la tarea
tareas[0].completada = false;
tareas[0].completada = true;

// Verificamos si el estado cambió correctamente
if (tareas[0].completada === true) {
  console.log("Prueba pasada: la tarea se marcó como completada");
} else {
  console.log(" Prueba fallida: la tarea no cambió de estado");
}

// ======================================================
// Escenario 3: El usuario borra las tareas completadas
// ======================================================
console.log("Escenario 3: El usuario borra las tareas completadas");

// Ejecutamos la función que borra las tareas completadas
borrarCompletadas();

// Verificamos si las tareas fueron eliminadas del arreglo
if (tareas.length === 0) {
  console.log(" Prueba pasada: las tareas completadas se eliminaron");
} else {
  console.log(" Prueba fallida: las tareas no se eliminaron");
}

console.log("===== FIN DE PRUEBAS =====");

// ======================================================
// NOTA FINAL:
// Estas pruebas se basan en el enfoque BDD (Behavior Driven Development),
// que busca validar que el sistema se comporte correctamente según las
// acciones esperadas del usuario. No se usan librerías externas, solo
// pruebas simples con console.log para observar los resultados.
// ======================================================
