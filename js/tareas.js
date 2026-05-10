

        // 1. La base del programa: El Array de tareas (FUERA de las funciones)
        let listaTareas = [];

        // 2. Mapeamos los elementos necesarios
        const PANTALLA = document.getElementById("resultado");
        // Cogemos todos los botones para poder deshabilitarlos al final
        const BOTONES = document.querySelectorAll("button");


            function añadirtarea() {
               let tarea = prompt("Introduce una tarea:");
               if (tarea) {
               listaTareas.push(tarea);
               PANTALLA.innerHTML = "Tarea guardada correctamente.";
             }
       }

            function mostrartodaslastareas() {
            if (listaTareas.length === 0) {
                PANTALLA.innerHTML = "No hay tareas en la lista.";
            } else {
                // El enunciado pide mostrar el listado, con join basta
                PANTALLA.innerHTML = "Listado de tareas: " + listaTareas.join(", ");
            }
        }

                function eliminartarea() {
                    if (listaTareas.length > 0) {
                        let borrada = listaTareas.pop();
                        PANTALLA.innerHTML = "Se ha eliminado: " + borrada;
                    } else {
                        alert("No hay tareas para eliminar.");
                    }
         }

                    function salirdelaaplicacion() {
                        // 1. Mostrar la palabra Gracias
                        PANTALLA.innerHTML = "Gracias";

                        // 2. Deshabilitar todos los botones
                        // Buscamos todos los botones que hay en el HTML
                        const BOTONES = document.getElementsByTagName("button");
                        
                        // Los recorremos uno a uno para desactivarlos
                        for (let i = 0; i < BOTONES.length; i++) {
                            BOTONES[i].disabled = true;
                        }
         }

