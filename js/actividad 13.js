// Actividad: Contador de Likes

// PASO 1: Variables

let likes = 0;
let likePulsado = false;

// Constantes (no se modifican)
const boton = document.getElementById("like-btn");
const contador = document.getElementById("contador");

// PASO 2: Primera función: vamos a dar o quitar un like

function darLike() {

// Comprobar si el usuario ya ha pulsado el botón
if (likePulsado === false) {

    // Sumar un like
    likes = likes + 1;

    // Indicar que ya hemos dado like
    likePulsado = true;

    // Cambiar el color del corazón
    boton.classList.add("activo");

} else {

    // Restar un like
    likes = likes - 1;

    // Indicar que hemos quitado el like
    likePulsado = false;

    // Quitar el color del corazón
    boton.classList.remove("activo");
}

// Actualizar el contador en la página
contador.textContent = likes;

}

// PASO 3: Detectar cuando pulsamos el botón

boton.addEventListener("click", darLike);
