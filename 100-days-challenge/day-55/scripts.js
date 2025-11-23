const colors = [
    "#4e4cfd", // Inicio de la primera mitad
    "#594cf1",
    "#654ce6",
    "#704cda",
    "#7c4dce",
    "#874dc3",
    "#924db7",
    "#9e4dab", // Color intermedio
    "#a94da0",
    "#b54d94",
    "#c04d88",
    "#cb4d7d",
    "#d74e71",
    "#e24e65",
    "#ee4e5a",
    "#f94e4e"  // Final de la segunda mitad
];
const buttonLeft = document.getElementById('buttonLeft');
const buttonRight = document.getElementById('buttonRight');

const temperature = document.querySelector('.temperature');

const meter = document.querySelector('.meter');

let rotatioLeft = -16.8;
let rotatioRight = 16.8;

function calcularColor(tempAct) {
    for(let i = 0;i < 16;i++) {
        if(tempAct == (i+16)){
            return colors[i-1];
        }
    };
};

buttonLeft.addEventListener('click', function() {
    if (rotatioLeft !== -151.20000000000002 && rotatioLeft !== -151.2) {
        let tempAct = parseInt(temperature.textContent.split('°')[0])-1;
        meter.style.transform = `rotate(${rotatioLeft}deg)`;
        rotatioLeft -= 16.8;
        rotatioRight -= 16.8;
        temperature.textContent = `${tempAct}°`;
        temperature.style.color = `${calcularColor(tempAct)}`;
    };
});

buttonRight.addEventListener('click', function() {
    if (rotatioRight !== 151.20000000000002 && rotatioRight !== 151.2) {
        let tempAct = parseInt(temperature.textContent.split('°')[0])+1;
        meter.style.transform = `rotate(${rotatioRight}deg)`;
        rotatioRight += 16.8;
        rotatioLeft += 16.8;
        temperature.textContent = `${tempAct}°`;
        temperature.style.color = `${calcularColor(tempAct)}`;
    }
});