const hud = document.createElement("div");
document.body.appendChild(hud);
hud.className = "hud";

const btnIniciar = document.createElement("input");
hud.appendChild(btnIniciar);
btnIniciar.value = "Iniciar";
btnIniciar.type = "button";
btnIniciar.style.cursor = "pointer";

const btnPausar = document.createElement("input");
hud.appendChild(btnPausar);
btnPausar.value = "Pausar";
btnPausar.type = "button";
btnPausar.style.cursor = "pointer";

const btnReiniciar = document.createElement("input");
hud.appendChild(btnReiniciar);
btnReiniciar.value = "Reiniciar";
btnReiniciar.type = "button";
btnReiniciar.style.cursor = "pointer";

let puntos = document.createElement("p");
hud.appendChild(puntos);
puntos.className = "puntos";
puntos.innerHTML = "Puntos: 0";

const juego = document.createElement("div");
document.body.appendChild(juego);
juego.className = "juego";

let sprite1 = document.createElement("div");
sprite1.className = "sprite1";
sprite1.style.top = Math.floor(Math.random()*250) + 'px';
sprite1.style.left = Math.floor(Math.random()*350) + 'px';

let sprite2 = document.createElement("div");
sprite2.className = "sprite2";
sprite2.style.top = Math.floor(Math.random()*250) + 'px';
sprite2.style.left = Math.floor(Math.random()*350) + 'px';

let sprite3 = document.createElement("div");
sprite3.className = "sprite3";
sprite3.style.top = Math.floor(Math.random()*250) + 'px';
sprite3.style.left = Math.floor(Math.random()*350) + 'px';

let timeout1, timeout2, timeout3;
let interval1, interval2, interval3;

function iniciar() {
    timeout1 = setTimeout(() => {
        juego.appendChild(sprite1);
    }, 1000)
    timeout2 = setTimeout(() => {
        juego.appendChild(sprite2);
    }, 3000)
    timeout3 = setTimeout(() => {
        juego.appendChild(sprite3);
    }, 5000)
    interval1 = setInterval(() => {
        sprite1.style.top = Math.floor(Math.random()*250) + 'px';
        sprite1.style.left = Math.floor(Math.random()*350) + 'px';
    }, 1500)
    interval2 = setInterval(() => {
        sprite2.style.top = Math.floor(Math.random()*250) + 'px';
        sprite2.style.left = Math.floor(Math.random()*350) + 'px';
    }, 1000)
    interval3 = setInterval(() => {
        sprite3.style.top = Math.floor(Math.random()*250) + 'px';
        sprite3.style.left = Math.floor(Math.random()*350) + 'px';
    }, 500)
}

btnIniciar.addEventListener('click', iniciar);

let puntuacion = 0;

function matarSprite1() {
    juego.removeChild(sprite1);
    puntuacion++;
    puntos.innerHTML = "Puntos: " + puntuacion;
}

sprite1.addEventListener('click', matarSprite1);

function matarSprite2() {
    juego.removeChild(sprite2);
    puntuacion += 2;
    puntos.innerHTML = "Puntos: " + puntuacion;
}

sprite2.addEventListener('click', matarSprite2);

function matarSprite3() {
    juego.removeChild(sprite3);
    puntuacion += 3;
    puntos.innerHTML = "Puntos: " + puntuacion;
}

sprite3.addEventListener('click', matarSprite3);

function pausar() {
    clearTimeout(timeout1);
    clearTimeout(timeout2);
    clearTimeout(timeout3);
    clearInterval(interval1);
    clearInterval(interval2);
    clearInterval(interval3);
}

btnPausar.addEventListener('click', pausar);

function reiniciar() {
    pausar();
    puntuacion = 0;
    puntos.innerHTML = "Puntos: " + puntuacion;
    if (juego.contains(sprite1)) {
        juego.removeChild(sprite1);
    } if (juego.contains(sprite2)) {
        juego.removeChild(sprite2);
    } if (juego.contains(sprite3)) {
        juego.removeChild(sprite3);
    }
    iniciar();
}

btnReiniciar.addEventListener('click', reiniciar);