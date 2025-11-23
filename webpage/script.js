document.addEventListener('DOMContentLoaded', function() {
    // Obtener referencia al checkbox del menú
    const openMenuCheckbox = document.getElementById('open-menu');

    // Obtener todos los enlaces dentro del menú de navegación
    const navLinks = document.querySelectorAll('.header__nav-item a');

    // Agregar un evento de clic a cada enlace
    navLinks.forEach(function(navLink) {
        navLink.addEventListener('click', function() {
        // Cerrar el menú desplegable (desmarcar el checkbox)
        openMenuCheckbox.checked = false;
        });
    });
});
