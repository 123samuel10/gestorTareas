# Gestor de Tareas con BDD

Un gestor de tareas simple implementado con **Behavior-Driven Development (BDD)** usando Gherkin y Cucumber.js.

## ¿Qué es BDD?

BDD (Desarrollo Guiado por Comportamiento) es una metodología que permite escribir pruebas en lenguaje natural que cualquier persona puede entender, incluso si no sabe programar.

## Estructura del Proyecto

```
gestorTareas/
├── features/                     # Carpeta principal de BDD
│   ├── gestorTareas.feature     # Escenarios en lenguaje Gherkin
│   └── step_definitions/         # Implementación de los pasos
│       └── tareas.steps.js      # Código que ejecuta cada paso
├── app.js                        # Lógica de la aplicación
├── index.html                    # Interfaz web
├── cucumber.js                   # Configuración de Cucumber
└── package.json                  # Dependencias del proyecto
```

## Instalación

1. Instala las dependencias:
```bash
npm install
```

## Ejecutar las Pruebas BDD

Para ejecutar todas las pruebas:
```bash
npm test
```

Verás en la consola cómo se ejecutan todos los escenarios escritos en lenguaje natural.

## Entendiendo Gherkin

El archivo [gestorTareas.feature](features/gestorTareas.feature) contiene escenarios escritos en **Gherkin**, un lenguaje que cualquiera puede leer:

### Palabras clave:

- **Característica**: Describe la funcionalidad general
- **Escenario**: Un caso de prueba específico
- **Dado** (Given): Estado inicial del sistema
- **Cuando** (When): Acción que realiza el usuario
- **Entonces** (Then): Resultado esperado

### Ejemplo de Escenario:

```gherkin
Escenario: Agregar una nueva tarea
  Dado que el sistema está limpio
  Cuando escribo "Estudiar para el examen" en el campo de tarea
  Y presiono el botón agregar
  Entonces la tarea "Estudiar para el examen" debe aparecer en la lista
  Y el total de tareas debe ser 1
```

Este escenario se lee como una historia y cualquier persona puede entenderlo sin saber programar.

## Cómo Funciona

1. **Escribes un escenario** en lenguaje natural en el archivo `.feature`
2. **Cucumber lee el escenario** y busca la implementación de cada paso
3. **Los step definitions** (`tareas.steps.js`) contienen el código que ejecuta cada paso
4. **Se ejecutan las pruebas** y Cucumber te dice si pasaron o fallaron

## Ejemplo de Paso Implementado

En el archivo `.feature`:
```gherkin
Cuando escribo "Estudiar para el examen" en el campo de tarea
```

En `tareas.steps.js`:
```javascript
When('escribo {string} en el campo de tarea', function (texto) {
  document.getElementById('tareaInput').value = texto;
});
```

## Ventajas de BDD

- ✅ Las pruebas son **legibles para todos** (desarrolladores, testers, clientes)
- ✅ Documenta el **comportamiento esperado** del sistema
- ✅ Sirve como **documentación viva** del proyecto
- ✅ Facilita la **comunicación** entre el equipo
- ✅ Las pruebas describen **qué hace el sistema**, no cómo lo hace

## Escenarios Implementados

1. ✅ Agregar una nueva tarea
2. ✅ Validar campo vacío
3. ✅ Marcar tarea como completada
4. ✅ Eliminar una tarea específica
5. ✅ Borrar todas las tareas completadas
6. ✅ Mostrar solo tareas pendientes

## Agregar Nuevos Escenarios

1. Abre [gestorTareas.feature](features/gestorTareas.feature)
2. Escribe un nuevo escenario usando Gherkin
3. Ejecuta `npm test`
4. Si hay pasos sin implementar, Cucumber te dirá cuáles
5. Implementa los pasos faltantes en `tareas.steps.js`

## Recursos

- [Documentación de Cucumber.js](https://cucumber.io/docs/cucumber/)
- [Guía de Gherkin](https://cucumber.io/docs/gherkin/)
- [Tutorial de BDD](https://cucumber.io/docs/bdd/)

---

**Autor**: Samuel
**Metodología**: Behavior-Driven Development (BDD)
