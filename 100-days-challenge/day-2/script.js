const iconBar = document.querySelector(".icon-bar");
const barraArriba = document.querySelector(".barra-arriba");
const barraAbajo = document.querySelector(".barra-abajo");
const barraMedio = document.querySelector(".barra-medio");

let iconBarState = false;

iconBar.addEventListener('click', () => {
    if (!iconBarState) {
        // Estado inicial: realizar primera animación
        barraArriba.classList.add('barra-arriba-movimiento');
        barraAbajo.classList.add('barra-abajo-movimiento');
        barraMedio.classList.add('barra-medio-animation');

        setTimeout(() => {
            barraArriba.classList.add('barra-arriba-rotacion');
            barraAbajo.classList.add('barra-abajo-rotacion');
        }, 350);
    } else {
        // Estado alternativo: revertir animación
        barraArriba.classList.remove('barra-arriba-rotacion');
        barraAbajo.classList.remove('barra-abajo-rotacion');

        setTimeout(() => {
            barraMedio.classList.remove('barra-medio-animation');
            barraArriba.classList.remove('barra-arriba-movimiento');
            barraAbajo.classList.remove('barra-abajo-movimiento');
        }, 350);
    }
    
    iconBarState = !iconBarState; // Alternar el estado
});
