const { Given, When, Then } = require('@cucumber/cucumber');
const assert = require('assert');
const { JSDOM } = require('jsdom');

// Variables globales para simular el navegador
let dom;
let document;
let window;
let alertMessage;

// Importamos las funciones desde app.js
let appModule;

/*
GIVEN - Configuración inicial
*/

Given('que el sistema está limpio', function () {
  // Creamos un DOM virtual con nuestro HTML
  dom = new JSDOM(`
    <!DOCTYPE html>
    <html>
      <body>
        <input type="text" id="tareaInput" />
        <ul id="listaTareas"></ul>
      </body>
    </html>
  `);

  document = dom.window.document;
  window = dom.window;

  // Hacemos document y window globales para que app.js pueda usarlos
  global.document = document;
  global.window = window;

  // Simulamos la función alert
  alertMessage = null;
  global.alert = function(msg) {
    alertMessage = msg;
  };

  // Limpiamos el cache de require para que app.js se cargue de nuevo
  delete require.cache[require.resolve('../../app.js')];

  // Importamos app.js (ahora con el DOM configurado)
  appModule = require('../../app.js');

  // Inicializamos el arreglo de tareas vacío
  appModule.setTareas([]);
});

Given('que tengo la tarea {string} en la lista', function (textoTarea) {
  // Si no existe el módulo, lo inicializamos
  if (!appModule) {
    dom = new JSDOM(`
      <!DOCTYPE html>
      <html>
        <body>
          <input type="text" id="tareaInput" />
          <ul id="listaTareas"></ul>
        </body>
      </html>
    `);
    document = dom.window.document;
    global.document = document;
    global.window = dom.window;
    global.alert = function(msg) { alertMessage = msg; };

    delete require.cache[require.resolve('../../app.js')];
    appModule = require('../../app.js');
  }

  // IMPORTANTE: Siempre limpiamos el arreglo antes de agregar tareas
  appModule.setTareas([]);

  // Agregamos una tarea directamente al arreglo
  const tareas = appModule.getTareas();
  tareas.push({ texto: textoTarea, completada: false });
});

Given('que tengo las siguientes tareas:', function (dataTable) {
  // Si no existe el módulo, lo inicializamos
  if (!appModule) {
    dom = new JSDOM(`
      <!DOCTYPE html>
      <html>
        <body>
          <input type="text" id="tareaInput" />
          <ul id="listaTareas"></ul>
        </body>
      </html>
    `);
    document = dom.window.document;
    global.document = document;
    global.window = dom.window;
    global.alert = function(msg) { alertMessage = msg; };

    delete require.cache[require.resolve('../../app.js')];
    appModule = require('../../app.js');
  }

  // IMPORTANTE: Siempre limpiamos el arreglo antes de agregar tareas
  appModule.setTareas([]);

  // dataTable contiene las tareas de la tabla en el .feature
  const rows = dataTable.raw();
  const tareas = appModule.getTareas();

  rows.forEach(row => {
    tareas.push({ texto: row[0], completada: false });
  });
});

Given('marco como completada la tarea {string}', function (textoTarea) {
  // Buscamos la tarea y la marcamos como completada
  const tareas = appModule.getTareas();
  const tarea = tareas.find(t => t.texto === textoTarea);
  if (tarea) {
    tarea.completada = true;
  }
});

/*
WHEN - Acciones del usuario
*/

When('escribo {string} en el campo de tarea', function (texto) {
  // Simulamos que el usuario escribe en el input
  document.getElementById('tareaInput').value = texto;
});

When('no escribo nada en el campo de tarea', function () {
  // Dejamos el input vacío
  document.getElementById('tareaInput').value = '';
});

When('presiono el botón agregar', function () {
  // Limpiamos alertas previas y ejecutamos la función
  alertMessage = null;
  appModule.agregarTarea();
});

When('marco la tarea como completada', function () {
  // Marcamos la primera tarea como completada
  const tareas = appModule.getTareas();
  if (tareas.length > 0) {
    tareas[0].completada = true;
  }
});

When('elimino la tarea {string}', function (textoTarea) {
  // Buscamos y eliminamos la tarea
  const tareas = appModule.getTareas();
  const index = tareas.findIndex(t => t.texto === textoTarea);
  if (index !== -1) {
    tareas.splice(index, 1);
  }
});

When('borro las tareas completadas', function () {
  // Ejecutamos la función borrarCompletadas
  appModule.borrarCompletadas();
});

When('filtro por tareas pendientes', function () {
  // Ejecutamos la función mostrarPendientes
  appModule.mostrarPendientes();

  // Contamos cuántas tareas se muestran en el DOM
  const lista = document.getElementById('listaTareas');
  this.tareasVisibles = lista.children.length;
});

/*
THEN - Verificaciones
*/

Then('la tarea {string} debe aparecer en la lista', function (textoTarea) {
  // Verificamos que la tarea existe en el arreglo
  const tareas = appModule.getTareas();
  const existe = tareas.some(t => t.texto === textoTarea);
  assert.strictEqual(existe, true, `La tarea "${textoTarea}" no está en la lista`);
});

Then('el total de tareas debe ser {int}', function (cantidad) {
  // Verificamos el número de tareas
  const tareas = appModule.getTareas();
  assert.strictEqual(tareas.length, cantidad, `Se esperaban ${cantidad} tareas pero hay ${tareas.length}`);
});

Then('debo ver una alerta con el mensaje {string}', function (mensaje) {
  // Verificamos que se mostró la alerta correcta
  assert.strictEqual(alertMessage, mensaje, `Se esperaba el mensaje "${mensaje}" pero se recibió "${alertMessage}"`);
});

Then('la tarea {string} debe estar marcada como completada', function (textoTarea) {
  // Buscamos la tarea y verificamos que esté completada
  const tareas = appModule.getTareas();
  const tarea = tareas.find(t => t.texto === textoTarea);
  assert.ok(tarea, `No se encontró la tarea "${textoTarea}"`);
  assert.strictEqual(tarea.completada, true, `La tarea "${textoTarea}" no está completada`);
});

Then('la tarea {string} no debe estar en la lista', function (textoTarea) {
  // Verificamos que la tarea NO existe
  const tareas = appModule.getTareas();
  const existe = tareas.some(t => t.texto === textoTarea);
  assert.strictEqual(existe, false, `La tarea "${textoTarea}" todavía está en la lista`);
});

Then('solo debe quedar la tarea {string}', function (textoTarea) {
  // Verificamos que solo queda una tarea específica
  const tareas = appModule.getTareas();
  assert.strictEqual(tareas.length, 1, `Debería quedar 1 tarea pero hay ${tareas.length}`);
  assert.strictEqual(tareas[0].texto, textoTarea, `La tarea que quedó no es "${textoTarea}"`);
});

Then('solo debo ver {int} tarea en la lista', function (cantidad) {
  // Verificamos cuántas tareas pendientes se muestran
  assert.strictEqual(this.tareasVisibles, cantidad, `Se esperaban ${cantidad} tareas visibles pero hay ${this.tareasVisibles}`);
});

Then('la tarea mostrada debe ser {string}', function (textoTarea) {
  // Verificamos que la tarea pendiente es la correcta
  const tareas = appModule.getTareas();
  const tareasPendientes = tareas.filter(t => !t.completada);
  assert.strictEqual(tareasPendientes.length, 1, 'Debería haber 1 tarea pendiente');
  assert.strictEqual(tareasPendientes[0].texto, textoTarea, `La tarea pendiente no es "${textoTarea}"`);
});
