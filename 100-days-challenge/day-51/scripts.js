let num = 0;
let interval;
let restante = 0;
let timerState = false;
const playIcon = document.querySelector('.play-icon');
const pauseIcon = document.querySelector('.material-icons');
const contador = document.querySelector('.contador');

function padNumber(number, length) {
    return number.toString().padStart(length, '0'); // Agrega ceros a la izquierda hasta alcanzar la longitud deseada
};

function startInterval() {

    interval = setInterval(function () {
        contador.textContent = padNumber(num, 4);
        num++;
    },1000);
    setInterval(function() {
        restante++;
        if (restante === 1000) {
            restante = 0;
        }
    },1);
}

playIcon.addEventListener('click', function() {
    startInterval(); 
    playIcon.classList.toggle('out-animation');
    pauseIcon.classList.toggle('in-animation');
});

pauseIcon.addEventListener('click', function() {
    clearInterval(interval); 
    playIcon.classList.toggle('out-animation');
    pauseIcon.classList.toggle('in-animation');
});
