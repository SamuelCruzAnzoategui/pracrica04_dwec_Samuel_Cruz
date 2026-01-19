let padre = document.getElementById("padre");

let hijo1 = document.createElement("div");
let hijo2 = document.createElement("div");
let hijo3 = document.createElement("div");
let hijo4 = document.createElement("div");
let hijo5 = document.createElement("div");

hijo1.className = "uno";
hijo2.className = "uno";
hijo3.className = "uno";
hijo4.className = "uno";
hijo5.className = "uno";

padre.appendChild(hijo1);
padre.appendChild(hijo2);
padre.appendChild(hijo3);
padre.appendChild(hijo4);
padre.appendChild(hijo5);

hijo1.style.top = Math.floor(Math.random()*480) + 'px';
hijo1.style.left = Math.floor(Math.random()*850) + 'px';
hijo2.style.top = Math.floor(Math.random()*480) + 'px';
hijo2.style.left = Math.floor(Math.random()*850) + 'px';
hijo3.style.top = Math.floor(Math.random()*480) + 'px';
hijo3.style.left = Math.floor(Math.random()*850) + 'px';
hijo4.style.top = Math.floor(Math.random()*480) + 'px';
hijo4.style.left = Math.floor(Math.random()*850) + 'px';
hijo5.style.top = Math.floor(Math.random()*480) + 'px';
hijo5.style.left = Math.floor(Math.random()*850) + 'px';

function eliminar() {
    padre.removeChild(hijo1);
    padre.removeChild(hijo2);
    padre.removeChild(hijo3);
    padre.removeChild(hijo4);
    padre.removeChild(hijo5);
}

const botonEliminar = document.getElementById("eliminar");
botonEliminar.addEventListener("click", eliminar);

function crear() {
    padre.appendChild(hijo1);
    padre.appendChild(hijo2);
    padre.appendChild(hijo3);
    padre.appendChild(hijo4);
    padre.appendChild(hijo5);
}

const botonCrear = document.getElementById("crear");
botonCrear.addEventListener("click", crear);