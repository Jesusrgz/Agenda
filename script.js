/*=============================
 BUSCADOR
==============================*/

function buscarContacto() {

    let filtro = document
        .getElementById("buscar")
        .value
        .toUpperCase();

    let tarjetas = document.querySelectorAll(".card");

    tarjetas.forEach(card => {

        let texto = card.innerText.toUpperCase();

        if (texto.indexOf(filtro) > -1) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

}



/*=============================
 GENERAR VCF
==============================*/

function guardarContacto(nombre, puesto, telefono, correo) {

    let vcf =

`BEGIN:VCARD
VERSION:3.0
FN:${nombre}
ORG:${puesto}
TEL;TYPE=CELL:${telefono}
EMAIL:${correo}
END:VCARD`;

    let archivo = new Blob([vcf], {
        type: "text/vcard"
    });

    let enlace = document.createElement("a");

    enlace.href = URL.createObjectURL(archivo);

    enlace.download = nombre + ".vcf";

    document.body.appendChild(enlace);

    enlace.click();

    document.body.removeChild(enlace);

}



/*=============================
 DESCARGAR TODOS
==============================*/

function descargarTodos() {

    let tarjetas = document.querySelectorAll(".card");

    let contenido = "";

    tarjetas.forEach(card => {

        let nombre =
            card.querySelector("h2").innerText;

        let puesto =
            card.querySelector(".puesto").innerText;

        let telefono =
            card.querySelector(".telefono").innerText;

        let correo =
            card.querySelector(".correo").innerText;

        contenido +=

`BEGIN:VCARD
VERSION:3.0
FN:${nombre}
ORG:${puesto}
TEL;TYPE=CELL:${telefono}
EMAIL:${correo}
END:VCARD
`;

    });

    let archivo = new Blob([contenido], {
        type: "text/vcard"
    });

    let enlace = document.createElement("a");

    enlace.href = URL.createObjectURL(archivo);

    enlace.download = "Directorio.vcf";

    document.body.appendChild(enlace);

    enlace.click();

    document.body.removeChild(enlace);

}