const addButton = document.querySelector('.add-btn');

const dots = document.querySelectorAll('.dot');

/* =========================
   ANIMACION BOTON
========================= */

addButton.addEventListener('click', () => {

    // EFECTO ESCALA
    addButton.style.transform = "scale(0.92)";

    setTimeout(() => {

        addButton.style.transform = "scale(1)";

    }, 120);

    // ALERTA
    alert("Nueva sucursal creada");

});

/* =========================
   EFECTO DOTS
========================= */

let current = 0;

setInterval(() => {

    dots[current].classList.remove('active');

    current++;

    if(current >= dots.length){

        current = 0;
    }

    dots[current].classList.add('active');

}, 2000);

/* =========================
   EFECTO HOVER DINAMICO
========================= */

addButton.addEventListener('mousemove', (e) => {

    const rect = addButton.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    addButton.style.background = `
    radial-gradient(
    circle at ${x}px ${y}px,
    #ffffff,
    #edf5ff
    )`;

});

addButton.addEventListener('mouseleave', () => {

    addButton.style.background = `
    linear-gradient(
    145deg,
    #ffffff,
    #edf5ff
    )`;

});