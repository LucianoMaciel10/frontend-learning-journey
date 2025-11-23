let menu = document.getElementById('menuButton');

let navBar = document.getElementById('navBar');

let serchButton = document.getElementById('searchButton');

let notificationsMenu = document.getElementById('notificationsMenu')

menu.addEventListener('click', function() {
    notificationsMenu.classList.toggle('move-left');
    navBar.classList.toggle('move-right');
});

let searchBar = document.getElementById('searchBar');

let titleNotifications = document.getElementById('titleNotifications')

serchButton.addEventListener('click', function() {
    searchBar.classList.toggle('show-search-bar');
    menu.classList.toggle('show');
    titleNotifications.classList.toggle('show');
});