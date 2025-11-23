let stateRadios = [true, false, false];
const whiteCircle = document.getElementById('whiteCircle');
const containerFondos = document.getElementById('containerFondos');

const radios = [
    document.getElementById('radio-1'),
    document.getElementById('radio-2'),
    document.getElementById('radio-3')
];

const circles = ['first-circle', 'second-circle', 'third-circle'];
const backgrounds = ['first-background', 'second-background', 'third-background'];

function handleRadioClick(index) {
    for (let i = 0; i < radios.length; i++) {
        if (i === index) {
            radios[i].style.cursor = 'auto';
            stateRadios[i] = true;
            whiteCircle.classList.add(circles[i]);
            containerFondos.classList.add(backgrounds[i]);
        } else {
            if (stateRadios[i]) {
                radios[i].style.cursor = 'pointer';
                whiteCircle.classList.remove(circles[i]);
                containerFondos.classList.remove(backgrounds[i]);
            }
            stateRadios[i] = false;
        }
    }
}

radios.forEach((radio, index) => {
    radio.addEventListener('click', () => handleRadioClick(index));
});
