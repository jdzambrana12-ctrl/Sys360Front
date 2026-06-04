document.addEventListener("DOMContentLoaded", () => {

    const actions = document.querySelectorAll(".action");

    actions.forEach(btn => {

        btn.addEventListener("click", () => {

            btn.style.transform = "scale(.98)";

            setTimeout(() => {
                btn.style.transform = "scale(1)";
            },150);

        });

    });

});