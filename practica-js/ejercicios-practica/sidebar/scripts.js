const menuBtn = document.querySelector('.menu-btn');
const closeBtn = document.querySelector('.close-btn');
const sidebar = document.querySelector('.sidebar');

menuBtn.addEventListener('click', function() {
    sidebar.classList.add('toggle-sidebar');
});

closeBtn.addEventListener('click', function() {
    sidebar.classList.remove('toggle-sidebar');
});
