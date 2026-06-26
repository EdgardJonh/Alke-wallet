$(document).ready(function () {

    let saldo = localStorage.getItem("saldo");

    if (saldo == null) {
        saldo = 250000;
        localStorage.setItem("saldo", saldo);
    }

    $("#saldo").text("$" + saldo);

    $("#btnDepositar").click(function () {

        let monto = Number($("#monto").val());

        if (monto <= 0 || isNaN(monto)) {

            $("#alert-container").html(`
                <div class="alert alert-danger">
                    Ingrese un monto válido.
                </div>
            `);

            return;
        }

        let saldo = Number(localStorage.getItem("saldo"));

        saldo += monto;

        localStorage.setItem("saldo", saldo);

        // Guardar movimiento
        let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

        movimientos.push({
            tipo: "Depósito",
            detalle: "Depósito realizado",
            monto: monto
        });

        localStorage.setItem("movimientos", JSON.stringify(movimientos));

        // Actualizar saldo
        $("#saldo").text("$" + saldo);

        // Leyenda debajo del formulario
        $("#leyendaDeposito").html(`
            <p class="text-success">
                Usted ha depositado <strong>$${monto}</strong>.
            </p>
        `);

        // Alerta Bootstrap
        $("#alert-container").html(`
            <div class="alert alert-success alert-dismissible fade show">
                <strong>¡Éxito!</strong> Depósito realizado correctamente.
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `);

        // Mensaje adicional
        $("#mensaje").html(`
            <div class="alert alert-info">
                Nuevo saldo: <strong>$${saldo}</strong>
            </div>
        `);

        // Limpiar input
        $("#monto").val("");

        // Redirección
        setTimeout(function () {
            window.location.href = "menu.html";
        }, 2000);

    });

});