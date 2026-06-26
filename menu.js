$(document).ready(function () {

    // Mostrar el saldo almacenado
    let saldo = localStorage.getItem("saldo");

    if (saldo == null) {
        saldo = 250000;
        localStorage.setItem("saldo", saldo);
    }

    $("#saldo").text("$" + saldo);


    // Botón Depositar
    $("#btnDepositar").click(function () {

        $("#mensaje").html(`
            <div class="alert alert-primary">
                Redirigiendo a Depósito...
            </div>
        `);

        setTimeout(function () {
            window.location.href = "deposit.html";
        }, 1500);

    });


    // Botón Enviar Dinero
    $("#btnEnviar").click(function () {

        $("#mensaje").html(`
            <div class="alert alert-warning">
                Redirigiendo a Enviar Dinero...
            </div>
        `);

        setTimeout(function () {
            window.location.href = "sendmoney.html";
        }, 1500);

    });


    // Botón Últimos Movimientos
    $("#btnMovimientos").click(function () {

        $("#mensaje").html(`
            <div class="alert alert-info">
                Redirigiendo a Últimos Movimientos...
            </div>
        `);

        setTimeout(function () {
            window.location.href = "transactions.html";
        }, 1500);

    });

});