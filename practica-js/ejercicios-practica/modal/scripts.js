const openMoldalBtn = document.querySelector('.open-modal-btn');
const closeMoldalBtn = document.querySelector('.close-modal-btn');
const modal = document.querySelector('.modal-container');

openMoldalBtn.addEventListener('click', function() {
  modal.classList.add('toggle-visibility');
}); 

closeMoldalBtn.addEventListener('click', function() {
  modal.classList.remove('toggle-visibility');
}); 