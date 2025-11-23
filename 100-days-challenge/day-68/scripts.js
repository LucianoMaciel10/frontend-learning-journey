const mic = document.querySelector('.material-icons');
const circles = document.querySelector('.circles-container');
const circle = document.querySelector('circle');

circle.addEventListener('click', function() {
    mic.classList.toggle('desaparecer');
    this.classList.toggle('spinning-circle');
    circles.classList.remove('show-circles');
});

mic.addEventListener('animationend', function() {
    circles.classList.add('show-circles');
});