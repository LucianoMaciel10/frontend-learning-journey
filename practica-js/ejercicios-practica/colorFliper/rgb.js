"use strict";

const btn = document.getElementById('btn');
const color = document.querySelector('.color');
const main = document.querySelector('main');

btn.addEventListener('click', function() {
    let firstPart;
    let secondPart;
    let thirdPart;
    for(let i = 0; i < 3; i++) {
        if (i == 0) {
            firstPart = getRandomNumber();
        } else if (i == 1) {
            secondPart = getRandomNumber();
        } else {
            thirdPart = getRandomNumber();
        }
    }
    color.textContent = `Rgb(${firstPart},${secondPart},${thirdPart})`;
    main.style.backgroundColor = `Rgb(${firstPart},${secondPart},${thirdPart})`;
});

const getRandomNumber = () => {
    let randomNumber = Math.floor(Math.random()*256);
    if (randomNumber < 10) {
        return `00${randomNumber}`;
    } else if (randomNumber < 100) {
        return `0${randomNumber}`;
    }
    return randomNumber;
};