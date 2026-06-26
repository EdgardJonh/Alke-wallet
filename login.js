$(document).ready(function () {

    $("#loginForm").submit(function (event) {

        event.preventDefault();

        // Obtener valores con jQuery
        let email = $("#email").val();
        let password = $("#password").val();

        if (email === "admin@wallet.cl" && password === "1234") {

            $("#mensaje").html(`
                <div class="alert alert-success alert-dismissible fade show">
                    Inicio de sesión exitoso.
                    <button class="btn-close" data-bs-dismiss="alert"></button>
                </div>
            `);

            setTimeout(function () {

                window.location.href = "menu.html";

            },1500);

        } else {

            $("#mensaje").html(`
                <div class="alert alert-danger alert-dismissible fade show">
                    Email o contraseña incorrectos.
                    <button class="btn-close" data-bs-dismiss="alert"></button>
                </div>
            `);

        }

    });

});