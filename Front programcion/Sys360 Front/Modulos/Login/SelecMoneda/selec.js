const continueBtn =
document.querySelector('.continue-btn');

const monedas =
document.querySelectorAll('input[name="moneda"]');

continueBtn.addEventListener('click', () => {

    let monedaSeleccionada = "";

    monedas.forEach((moneda) => {

        if(moneda.checked){

            if(moneda.parentElement.innerText.includes("Córdoba")){

                monedaSeleccionada = "Córdobas (C$)";

            }else{

                monedaSeleccionada = "Dólares ($)";
            }
        }
    });

    // EFECTO BOTÓN
    continueBtn.innerHTML = "Procesando...";

    continueBtn.style.opacity = ".8";

    setTimeout(() => {

        alert(
        "Has seleccionado pagar en " +
        monedaSeleccionada
        );

        continueBtn.innerHTML = "Continuar";

        continueBtn.style.opacity = "1";

    }, 1200);

});