const form =
document.getElementById('registerForm');

const button =
document.querySelector('.register-btn');

/* =========================
   BLOQUEAR NÚMEROS Y SÍMBOLOS
   EN NOMBRE COMPLETO
========================= */

const nombreInput =
document.getElementById('nombre');

nombreInput.addEventListener('input', function () {

    this.value =
    this.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');

});

nombreInput.addEventListener('keypress', function (e) {

    const tecla =
    String.fromCharCode(e.which);

    if (
        !/[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/.test(tecla)
    ) {
        e.preventDefault();
    }

});

/* =========================
   REGISTRO
========================= */

form.addEventListener('submit', function(e){

    e.preventDefault();

    const usuario =
    document.getElementById('usuario').value.trim();

    const nombre =
    document.getElementById('nombre').value.trim();

    const correo =
    document.getElementById('correo').value.trim();

    const password =
    document.getElementById('password').value.trim();

    /* VALIDACIÓN */

    if(
        usuario === "" ||
        nombre === "" ||
        correo === "" ||
        password === ""
    ){

        showError();

        return;
    }

    /* LOADING */

    button.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
        Registrando...
    `;

    button.disabled = true;

    setTimeout(() => {

        button.innerHTML = `
            <i class="fa-solid fa-check"></i>
            Registro Exitoso
        `;

        button.style.background =
        "linear-gradient(135deg,#00b894,#00cec9)";

        createSuccess();

        setTimeout(() => {

            button.innerHTML =
            `<span>Registrarme</span>`;

            button.disabled = false;

            button.style.background = "";

            form.reset();

        }, 2200);

    }, 1800);

});

/* =========================
   ERROR
========================= */

function showError(){

    button.innerHTML = `
        <i class="fa-solid fa-circle-exclamation"></i>
        Completa todos los campos
    `;

    button.style.background =
    "linear-gradient(135deg,#ff4d4d,#ff7675)";

    shakeCard();

    setTimeout(() => {

        button.innerHTML =
        `<span>Registrarme</span>`;

        button.style.background = "";

    }, 2000);

}

/* =========================
   SHAKE
========================= */

function shakeCard(){

    const card =
    document.querySelector('.register-card');

    card.animate([
        { transform:'translateX(0)' },
        { transform:'translateX(-8px)' },
        { transform:'translateX(8px)' },
        { transform:'translateX(-5px)' },
        { transform:'translateX(5px)' },
        { transform:'translateX(0)' }
    ],{
        duration:400
    });

}

/* =========================
   SUCCESS
========================= */

function createSuccess(){

    const card =
    document.querySelector('.register-card');

    card.animate([
        { transform:'scale(1)' },
        { transform:'scale(1.02)' },
        { transform:'scale(1)' }
    ],{
        duration:500
    });

}