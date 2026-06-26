$(document).ready(function () {

    // Obtener movimientos desde LocalStorage
    let listaTransacciones = JSON.parse(localStorage.getItem("movimientos")) || [];

    //=========================
    // Mostrar movimientos
    //=========================

    function mostrarUltimosMovimientos(filtro = "Todos") {

        $("#listaMovimientos").html("");

        if (listaTransacciones.length == 0) {

            $("#listaMovimientos").html(`
                <li class="list-group-item text-center">
                    No existen movimientos registrados.
                </li>
            `);

            return;
        }

        let encontrados = false;

        $.each(listaTransacciones, function (index, movimiento) {

            if (filtro == "Todos" || movimiento.tipo == filtro) {

                encontrados = true;

                let color = movimiento.tipo == "Depósito"
                    ? "text-success"
                    : "text-danger";

                let signo = movimiento.tipo == "Depósito"
                    ? "+"
                    : "-";

                $("#listaMovimientos").append(`
                    <li class="list-group-item d-flex justify-content-between align-items-center">

                        <div>
                            <strong>${getTipoTransaccion(movimiento.tipo)}</strong><br>
                            <small>${movimiento.detalle}</small>
                        </div>

                        <span class="${color}">
                            ${signo}$${movimiento.monto}
                        </span>

                    </li>
                `);

            }

        });

        if (!encontrados) {

            $("#listaMovimientos").html(`
                <li class="list-group-item text-center">
                    No existen movimientos para este filtro.
                </li>
            `);

        }

    }

    //=========================
    // Nombre legible
    //=========================

    function getTipoTransaccion(tipo) {

        switch (tipo) {

            case "Depósito":
                return "Depósito";

            case "Transferencia":
                return "Transferencia";

            case "Compra":
                return "Compra";

            default:
                return tipo;

        }

    }

    //=========================
    // Mostrar todos al cargar
    //=========================

    mostrarUltimosMovimientos();

    //=========================
    // Filtro
    //=========================

    $("#filtro").change(function () {

        let filtro = $(this).val();

        mostrarUltimosMovimientos(filtro);

    });

    //=========================
    // Volver
    //=========================

    $("#volver").click(function () {

        window.location.href = "menu.html";

    });

});