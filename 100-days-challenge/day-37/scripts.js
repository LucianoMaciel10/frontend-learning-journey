const avengers = document.querySelectorAll('.img');
const [ironman, thor, spiderman] = avengers;

avengers.forEach((avenger, index) => {
    avenger.addEventListener('click', function () {
        if (!avenger.classList.contains('position-1')) {
            if (index === 1 && ironman.classList.contains('position-1')) {
                ironman.classList.remove('position-1');
                ironman.classList.add('back', 'position-3');
                spiderman.classList.remove('position-3', 'position-3-invert');
                spiderman.classList.add('position-2');
                avenger.classList.remove('back', 'position-2', 'position-2-invert');
                avenger.classList.add('position-1');
            } else if (index === 2 && thor.classList.contains('position-1')) {
                thor.classList.remove('position-1');
                thor.classList.add('back', 'position-3');
                ironman.classList.remove('position-3', 'position-3-invert');
                ironman.classList.add('position-2');
                avenger.classList.remove('back', 'position-2', 'position-2-invert');
                avenger.classList.add('position-1');
            } else if (index === 0 && spiderman.classList.contains('position-1')) {
                spiderman.classList.remove('position-1');
                spiderman.classList.add('back', 'position-3');
                thor.classList.remove('position-3', 'position-3-invert');
                thor.classList.add('position-2');
                avenger.classList.remove('back', 'position-2', 'position-2-invert');
                avenger.classList.add('position-1');
            } else if (index === 0 && (spiderman.classList.contains('position-2') || spiderman.classList.contains('position-2-invert'))) {
                thor.classList.remove('position-1');
                thor.classList.add('back', 'position-2-invert');
                spiderman.classList.remove('position-2', 'position-2-invert');
                spiderman.classList.add('position-3-invert');
                avenger.classList.remove('back', 'position-3', 'position-3-invert');
                avenger.classList.add('position-1');
            } else if (index === 1 && (ironman.classList.contains('position-2') || ironman.classList.contains('position-2-invert'))) {
                spiderman.classList.remove('position-1');
                spiderman.classList.add('back', 'position-2-invert');
                ironman.classList.remove('position-2', 'position-2-invert');
                ironman.classList.add('position-3-invert');
                avenger.classList.remove('back', 'position-3', 'position-3-invert');
                avenger.classList.add('position-1');
            } else if (index === 2 && (thor.classList.contains('position-2') || thor.classList.contains('position-2-invert'))) {
                ironman.classList.remove('position-1');
                ironman.classList.add('back', 'position-2-invert');
                thor.classList.remove('position-2', 'position-2-invert');
                thor.classList.add('position-3-invert');
                avenger.classList.remove('back', 'position-3', 'position-3-invert');
                avenger.classList.add('position-1');
            }
        }
    });
});
