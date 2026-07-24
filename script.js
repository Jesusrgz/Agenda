//==================================
// BUSCADOR DE CONTACTOS
//==================================

const buscador = document.getElementById("buscar");

buscador.addEventListener("keyup", function () {

    let texto = buscador.value.toLowerCase();

    let tarjetas = document.querySelectorAll(".card");

    tarjetas.forEach(function(card){

        let nombre = card.querySelector("h2").textContent.toLowerCase();

        let puesto = card.querySelector(".puesto").textContent.toLowerCase();

        let telefono = card.querySelector(".telefono").textContent.toLowerCase();

        let correo = card.querySelector(".correo").textContent.toLowerCase();

        if(
            nombre.includes(texto) ||
            puesto.includes(texto) ||
            telefono.includes(texto) ||
            correo.includes(texto)
        ){

            card.style.display = "flex";

        }else{

            card.style.display = "none";

        }

    });

});