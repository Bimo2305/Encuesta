const btnNo = document.getElementById("btn-no");
const btnSi = document.getElementById("btn-si");

const encuesta = document.getElementById("encuesta");
const imagen = document.getElementById("imagen");

const resultado = document.getElementById("resultado");
const reiniciar = document.getElementById("reiniciar");

let tamaño = 1;

const frases = [
    "No 😒",
    "¿Seguro? 🤔",
    "Ni lo intentes 😂",
    "Casi 😎",
    "Jamás 😏",
    "Más rápido 😜",
    "No podrás 😆"
];

function moverBoton() {

        const distancia = 200;

        const x = Math.random() * distancia - distancia / 2;
        const y = Math.random() * distancia - distancia / 2;

        btnNo.style.position = "relative";
        btnNo.style.left = x + "px";
        btnNo.style.top = y + "px";
 
}

btnNo.addEventListener("mouseover", moverBoton);

btnNo.addEventListener("click", (e) => {
    e.preventDefault();
    moverBoton();
});

btnNo.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moverBoton();
});

btnSi.addEventListener("click", () => {

    encuesta.style.display = "none";

    if (resultado) {
        resultado.style.display = "block";
    }

    if (imagen) {
        imagen.style.display = "block";
    }
});

if (reiniciar) {

    reiniciar.addEventListener("click", () => {

        tamaño = 1;

        btnSi.style.transform = "scale(1)";

        btnNo.style.position = "static";
        btnNo.style.left = "";
        btnNo.style.top = "";

        btnNo.textContent = "No";

        if (resultado) {
            resultado.style.display = "none";
        }

        if (imagen) {
            imagen.style.display = "none";
        }

        encuesta.style.display = "block";
    });

}