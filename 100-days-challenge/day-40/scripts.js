const listContainer = document.querySelector('.lines-container');
const arrayA = document.querySelectorAll('a');
const list = document.querySelector('.list');

const line1 = document.querySelector('.line-1');
const line2 = document.querySelector('.line-2');

let listContainerState = false;

listContainer.addEventListener('click', function() {
    this.classList.toggle('cursor');
    if (listContainerState === false) {
        line1.classList.remove('line-1-animation-out');
        line2.classList.remove('line-2-animation-out');
        line1.classList.add('line-1-animation-in');
        line2.classList.add('line-2-animation-in');
        setTimeout(function() {
            arrayA.forEach(a => {
                a.classList.remove('opacity-out');
                a.classList.add('opacity-in');
            });
        },500);
        listContainerState = true;
    } else {
        line1.classList.remove('line-1-animation-in');
        line2.classList.remove('line-2-animation-in');
        line1.classList.add('line-1-animation-out');
        line2.classList.add('line-2-animation-out');
        arrayA.forEach(a => {
            a.classList.remove('opacity-in');
            a.classList.add('opacity-out');
        });
        listContainerState = false;
    };
});