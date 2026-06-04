const form = document.getElementById('loginForm');

const button = document.querySelector('.login-btn');

const userInput =
document.querySelector('input[type="text"]');

const passInput =
document.querySelector('input[type="password"]');

/* =========================
   SOLO LETRAS EN USUARIO
========================= */



/* =========================
   EFECTO INPUTS
========================= */

[userInput, passInput].forEach(input => {

    input.addEventListener('focus', () => {

        input.parentElement.style.transform =
        "translateY(-2px)";

    });

    input.addEventListener('blur', () => {

        input.parentElement.style.transform =
        "translateY(0px)";

    });

});

/* =========================
   SUBMIT LOGIN
========================= */

form.addEventListener('submit', function(e){

    e.preventDefault();

    const usuario = userInput.value.trim();

    const password = passInput.value.trim();

    /* VALIDACIÓN */

    if(usuario === "" || password === ""){

        shakeCard();

        showButtonError();

        return;
    }

    /* EFECTO LOADING */

    button.innerHTML = `
        <i class="fa-solid fa-spinner fa-spin"></i>
        Ingresando...
    `;

    button.disabled = true;

    button.style.opacity = "0.85";

    /* SIMULACIÓN LOGIN */

    setTimeout(() => {

        button.innerHTML = `
            <i class="fa-solid fa-check"></i>
            Bienvenido
        `;

        button.style.background =
        "linear-gradient(135deg,#00b894,#00cec9)";

        createSuccessEffect();

        setTimeout(() => {

            button.innerHTML = `
                <span>Iniciar Sesión</span>
            `;

            button.disabled = false;

            button.style.opacity = "1";

            button.style.background = "";

        }, 1800);

    }, 1800);

});

/* =========================
   SHAKE CARD
========================= */

function shakeCard(){

    const card =
    document.querySelector('.login-card');

    card.animate([
        { transform: 'translateX(0)' },
        { transform: 'translateX(-8px)' },
        { transform: 'translateX(8px)' },
        { transform: 'translateX(-5px)' },
        { transform: 'translateX(5px)' },
        { transform: 'translateX(0)' }
    ],{
        duration:400
    });

}

/* =========================
   BOTÓN ERROR
========================= */

function showButtonError(){

    button.innerHTML = `
        <i class="fa-solid fa-circle-exclamation"></i>
        Completa los campos
    `;

    button.style.background =
    "linear-gradient(135deg,#ff4d4d,#ff7675)";

    setTimeout(() => {

        button.innerHTML =
        `<span>Iniciar Sesión</span>`;

        button.style.background = "";

    }, 1800);

}

/* =========================
   EFECTO SUCCESS
========================= */

function createSuccessEffect(){

    const card =
    document.querySelector('.login-card');

    card.animate([
        {
            transform:'scale(1)'
        },
        {
            transform:'scale(1.02)'
        },
        {
            transform:'scale(1)'
        }
    ],{
        duration:500
    });

}

/* =========================
   EFECTO PARALLAX SUAVE
========================= */

document.addEventListener('mousemove', (e) => {

    const logo =
    document.querySelector('.logo');

    const x =
    (window.innerWidth / 2 - e.pageX) / 40;

    const y =
    (window.innerHeight / 2 - e.pageY) / 40;

    logo.style.transform =
    `translate(${x}px, ${y}px)`;

});