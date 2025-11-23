const texturas = document.querySelectorAll('.textura');
const zona = document.querySelector('.zona');

zona.addEventListener('dragover', function(e) {
    e.preventDefault();
});

zona.addEventListener('drop', function(e) {
    let textura = e.dataTransfer.getData('textura');
    if (textura == 0) {
        zona.style.background = `url(https://imgs.search.brave.com/FiRljjSUqQfX9aar0GnlQmBSIxGO3x-D6hyekGVnvg8/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAxNy8x/MS8yOS8wOS81NS9i/YWNrZ3JvdW5kLTI5/ODU2NDhfNjQwLmpw/Zw)`;
    } else if (textura == 1) {
        zona.style.background = `url(https://imgs.search.brave.com/GrC-pbmrotA67-ge56hC8jWlzJkMM4DyBCZ5vQuo9Fg/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAxNy8w/OC8xMC8wMi8wNS90/aWxlcy1zaGFwZXMt/MjYxNzExMl82NDAu/anBn)`;
    } else {
        zona.style.background = `url(https://imgs.search.brave.com/djonpNjsSQPq9WMVNxiWUlwyCLMl98lWgPqCkZFL6D4/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAxNi8w/OS8wNS8xOC81NC90/ZXh0dXJlLTE2NDcz/ODBfNjQwLmpwZw)`;
    }
});

texturas.forEach((textura, index) => {
    textura.addEventListener('dragstart', function(e) {
        cambiarTextura(e, index);
    });
});

const cambiarTextura = (e, index) => {
    e.dataTransfer.setData('textura', index);
}