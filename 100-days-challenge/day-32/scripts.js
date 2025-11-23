const increment = document.querySelector('.increment');
const decrement = document.querySelector('.decrement');
const numbers = document.querySelector('.numbers');

increment.addEventListener('click', function() {
    numbers.textContent = parseInt(numbers.textContent) + 1;
});

decrement.addEventListener('click', function () {
    numbers.textContent = parseInt(numbers.textContent) - 1;
});

numbers.addEventListener('change', function() {
    document.write('hola')
});