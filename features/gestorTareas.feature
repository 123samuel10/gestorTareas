# language: es
Característica: Gestor de Tareas
  Como usuario del sistema
  Quiero gestionar mis tareas
  Para organizar mis actividades diarias

  Escenario: Agregar una nueva tarea
    Dado que el sistema está limpio
    Cuando escribo "Estudiar para el examen" en el campo de tarea
    Y presiono el botón agregar
    Entonces la tarea "Estudiar para el examen" debe aparecer en la lista
    Y el total de tareas debe ser 1

  Escenario: Agregar una tarea vacía
    Dado que el sistema está limpio
    Cuando no escribo nada en el campo de tarea
    Y presiono el botón agregar
    Entonces debo ver una alerta con el mensaje "Por favor escribe una tarea"
    Y el total de tareas debe ser 0

  Escenario: Marcar una tarea como completada
    Dado que tengo la tarea "Hacer la compra" en la lista
    Cuando marco la tarea como completada
    Entonces la tarea "Hacer la compra" debe estar marcada como completada

  Escenario: Eliminar una tarea específica
    Dado que tengo las siguientes tareas:
      | Estudiar JavaScript |
      | Hacer ejercicio     |
      | Leer un libro       |
    Cuando elimino la tarea "Hacer ejercicio"
    Entonces el total de tareas debe ser 2
    Y la tarea "Hacer ejercicio" no debe estar en la lista

  Escenario: Borrar todas las tareas completadas
    Dado que tengo las siguientes tareas:
      | Estudiar JavaScript |
      | Hacer ejercicio     |
      | Leer un libro       |
    Y marco como completada la tarea "Hacer ejercicio"
    Y marco como completada la tarea "Leer un libro"
    Cuando borro las tareas completadas
    Entonces el total de tareas debe ser 1
    Y solo debe quedar la tarea "Estudiar JavaScript"

  Escenario: Mostrar solo tareas pendientes
    Dado que tengo las siguientes tareas:
      | Estudiar JavaScript |
      | Hacer ejercicio     |
    Y marco como completada la tarea "Hacer ejercicio"
    Cuando filtro por tareas pendientes
    Entonces solo debo ver 1 tarea en la lista
    Y la tarea mostrada debe ser "Estudiar JavaScript"
