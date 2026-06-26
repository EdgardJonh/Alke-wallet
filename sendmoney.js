$(document).ready(function () {

    //=========================
    // CREAR DATOS INICIALES
    //=========================

    if (localStorage.getItem("saldo") == null) {
        localStorage.setItem("saldo", 250000);
    }

    if (localStorage.getItem("contactos") == null) {
        localStorage.setItem("contactos", JSON.stringify([]));
    }

    // Ocultar botón enviar al iniciar
    $("#btnEnviar").hide();

    // Ocultar formulario al iniciar (si no es modal)
    $("#formContacto").hide();

    //=========================
    // CARGAR CONTACTOS
    //=========================

    function cargarContactos(filtro = "") {

        let contactos = JSON.parse(localStorage.getItem("contactos"));

        $("#contacto").html('<option value="">Seleccione un contacto</option>');

        $.each(contactos, function (index, contacto) {

            if (
                contacto.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
                contacto.alias.toLowerCase().includes(filtro.toLowerCase())
            ) {

                $("#contacto").append(`
                    <option value="${index}">
                        ${contacto.nombre} - ${contacto.alias}
                    </option>
                `);

            }

        });

    }

    cargarContactos();

    //=========================
    // MOSTRAR FORMULARIO
    //=========================

    $("#btnNuevoContacto").click(function () {
        $("#formContacto").slideDown();
    });

    //=========================
    // OCULTAR FORMULARIO
    //=========================

    $("#btnCancelar").click(function () {

        $("#formContacto").slideUp();

        $("#nombre").val("");
        $("#cbu").val("");
        $("#alias").val("");
        $("#banco").val("");

    });

    //=========================
    // GUARDAR CONTACTO
    //=========================

    $("#guardarContacto").click(function () {

        let nombre = $("#nombre").val().trim();
        let cbu = $("#cbu").val().trim();
        let alias = $("#alias").val().trim();
        let banco = $("#banco").val().trim();

        if (nombre == "" || cbu == "" || alias == "" || banco == "") {

            $("#mensaje").html(`
                <div class="alert alert-danger">
                    Complete todos los campos.
                </div>
            `);

            return;

        }

        // Validar CBU (22 dígitos)

        if (!/^\d{22}$/.test(cbu)) {

            $("#mensaje").html(`
                <div class="alert alert-warning">
                    El CBU debe contener exactamente 22 números.
                </div>
            `);

            return;

        }

        let contactos = JSON.parse(localStorage.getItem("contactos"));

        contactos.push({
            nombre,
            cbu,
            alias,
            banco
        });

        localStorage.setItem("contactos", JSON.stringify(contactos));

        cargarContactos();

        $("#mensaje").html(`
            <div class="alert alert-success">
                Contacto agregado correctamente.
            </div>
        `);

        $("#formContacto").slideUp();

        $("input").val("");

    });

    //=========================
    // BUSCADOR
    //=========================

    $("#buscar").keyup(function () {

        let texto = $(this).val();

        cargarContactos(texto);

    });

    //=========================
    // MOSTRAR BOTÓN ENVIAR
    //=========================

    $("#contacto").change(function () {

        if ($(this).val() == "") {

            $("#btnEnviar").fadeOut();

        } else {

            $(this).addClass("border border-success");

            $("#btnEnviar").fadeIn();

        }

    });

    //=========================
    // ENVIAR DINERO
    //=========================

    $("#btnEnviar").click(function () {

        let monto = Number($("#monto").val());

        let saldo = Number(localStorage.getItem("saldo"));

        if ($("#contacto").val() == "") {

            $("#mensaje").html(`
                <div class="alert alert-danger">
                    Seleccione un contacto.
                </div>
            `);

            return;

        }

        if (monto <= 0) {

            $("#mensaje").html(`
                <div class="alert alert-warning">
                    Ingrese un monto válido.
                </div>
            `);

            return;

        }

        if (monto > saldo) {

            $("#mensaje").html(`
                <div class="alert alert-danger">
                    Saldo insuficiente.
                </div>
            `);

            return;

        }

        saldo -= monto;

        localStorage.setItem("saldo", saldo);

        let contactos = JSON.parse(localStorage.getItem("contactos"));

        let contacto = contactos[$("#contacto").val()];

        let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

        movimientos.push({

            tipo: "Transferencia",

            detalle: "Enviado a " + contacto.nombre,

            monto: monto

        });

        localStorage.setItem("movimientos", JSON.stringify(movimientos));

        // Confirmación Bootstrap

        $("#mensaje").html(`
            <div class="alert alert-success mt-3">
                <strong>Transferencia realizada correctamente.</strong><br>
                Se enviaron <strong>$${monto}</strong> a
                <strong>${contacto.nombre}</strong>.
            </div>
        `);

        setTimeout(function () {

            window.location.href = "menu.html";

        }, 2000);

    });

});