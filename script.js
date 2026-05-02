$(document).ready(function () {

    let tabla = $("#tablaTareas").DataTable({
        language: {
            url: "https://cdn.datatables.net/plug-ins/1.13.6/i18n/es-ES.json"
        }
    });

    $("#agregar").click(function () {
        let tarea = $("#tarea").val();
        let prioridad = $("#prioridad").val();

        if (tarea.trim() === "") {
            alert("Por favor, ingrese el nombre de la tarea.");
            return;
        }

        let prioridadDecorada = "";

        if (prioridad === "Alta") {
            prioridadDecorada = '<span class="badge badge-alta">Alta</span>';
        } else if (prioridad === "Media") {
            prioridadDecorada = '<span class="badge badge-media">Media</span>';
        } else {
            prioridadDecorada = '<span class="badge badge-baja">Baja</span>';
        }

        let botonEliminar = '<button class="btn-eliminar">Eliminar</button>';

        let nuevaFila = tabla.row.add([
            tarea,
            prioridadDecorada,
            botonEliminar
        ]).draw().node();

        $(nuevaFila).hide().fadeIn(600);

        $("#tarea").val("");
    });

    $("#tablaTareas tbody").on("click", ".btn-eliminar", function () {
        let fila = $(this).closest("tr");

        fila.fadeOut(600, function () {
            tabla.row(fila).remove().draw();
        });
    });

    $("#titulo").mouseenter(function () {
        $(this).css("color", "#8a2be2");
    });

    $("#titulo").mouseleave(function () {
        $(this).css("color", "#d63384");
    });

});