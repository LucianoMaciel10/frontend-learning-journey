const celdas = document.querySelectorAll('.celda');

celdas.forEach(celda => {
    celda.addEventListener('click', function() {
        this.classList.toggle('cliked-celda');
    });
});