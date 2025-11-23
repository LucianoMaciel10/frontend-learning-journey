const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const container = document.querySelector('.movement-container');

// prevBtn.addEventListener('click', function() {
//     if (container.classList.contains('first-item')) {
//         container.classList.remove('first-item');
//         container.classList.add('fourth-item');
//     } else if (container.classList.contains('second-item')) {
//         container.classList.remove('second-item');
//         container.classList.add('first-item');
//     } else if (container.classList.contains('third-item')) {
//         container.classList.remove('third-item');
//         container.classList.add('second-item');
//     } else {
//         container.classList.remove('fourth-item');
//         container.classList.add('third-item');
//     }
// });

// nextBtn.addEventListener('click', function() {
//     if (container.classList.contains('first-item')) {
//         container.classList.remove('first-item');
//         container.classList.add('second-item');
//     } else if (container.classList.contains('second-item')) {
//         container.classList.remove('second-item');
//         container.classList.add('third-item');
//     } else if (container.classList.contains('third-item')) {
//         container.classList.remove('third-item');
//         container.classList.add('fourth-item');
//     } else {
//         container.classList.remove('fourth-item');
//         container.classList.add('first-item');
//     }
// }); 

prevBtn.addEventListener('click', function() {
    if (container.classList.contains('second-item')) {
        container.classList.remove('second-item');
        container.classList.add('first-item');
        prevBtn.style.visibility = 'hidden';
    } else if (container.classList.contains('third-item')) {
        container.classList.remove('third-item');
        container.classList.add('second-item');
    } else if (container.classList.contains('fourth-item')) {
        container.classList.remove('fourth-item');
        container.classList.add('third-item');
        nextBtn.style.visibility = 'visible';
    }
});

nextBtn.addEventListener('click', function() {
    if (container.classList.contains('first-item')) {
        container.classList.remove('first-item');
        container.classList.add('second-item');
        prevBtn.style.visibility = 'visible';
    } else if (container.classList.contains('second-item')) {
        container.classList.remove('second-item');
        container.classList.add('third-item');
    } else if (container.classList.contains('third-item')) {
        nextBtn.style.visibility = 'hidden';
        container.classList.remove('third-item');
        container.classList.add('fourth-item');
    };
}); 
