const listItems = document.querySelectorAll('.list-item');
const mainContent = document.getElementById('main-content');

const grayLines =   '<div class="lines">' + 
                        '<div class="gray-line gray-line-1"></div>' +
                        '<div class="gray-line gray-line-2"></div>' +
                        '<div class="gray-line gray-line-3"></div>' +
                        '<div class="gray-line gray-line-4"></div>' +
                        '<div class="gray-line gray-line-5"></div>' +
                        '<div class="gray-line gray-line-6"></div>' +
                        '<div class="gray-line gray-line-7"></div>' +
                        '<div class="gray-line gray-line-8"></div>' +
                        '<div class="gray-line gray-line-9"></div>' +
                        '<div class="gray-line gray-line-10"></div>' +
                    '</div>';

const dashboard = '<h1>Dashboard</h1>' + grayLines;
const comments = '<h1>Comments</h1>' + grayLines;
const notifications = '<h1>Notifications</h1>' + grayLines;
const settings = '<h1>Settings</h1>' + grayLines;

function calcularMain(index) {
    switch (index) {
        case 0:
            return dashboard;
        case 1:
            return comments;
        case 2:
            return notifications;
        case 3:
            return settings;
        default:
            return '';
    }
}

function handleTransitionEnd() {
    // Cambiar el contenido de mainContent
    mainContent.innerHTML = calcularMain(currentIndex);
    
    // Limpiar las clases de transición y volver a añadir 'content-in'
    mainContent.classList.remove('content-out');
    mainContent.classList.remove('content-in');
    mainContent.classList.add('content-in');
}

let currentIndex = 0;

listItems.forEach((listItem, index) => {
    listItem.addEventListener('click', function() {
        // Remover la clase 'list-item-clicked' de todos los elementos
        listItems.forEach(item => item.classList.remove('list-item-clicked'));

        // Agregar la clase solo al elemento clicado
        this.classList.add('list-item-clicked');
        
        if (currentIndex !== index) {
            // Aplicar la clase de transición de salida
            mainContent.classList.remove('content-in');
            mainContent.classList.add('content-out');

            // Esperar a que la transición de salida termine antes de cambiar el contenido
            mainContent.addEventListener('transitionend', handleTransitionEnd, { once: true });
        
            // Actualizar el índice actual
            currentIndex = index;
        }
    });
});

// Inicializar el contenido y el estado de los elementos
mainContent.innerHTML = dashboard;
listItems[0].classList.add('list-item-clicked');
