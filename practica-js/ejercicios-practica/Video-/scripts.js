const button = document.querySelector('.toggle-video-btn');
const video = document.querySelector('.video-container');
const preloader = document.querySelector('.preloader');

button.addEventListener('click', function() {
  button.classList.toggle('movement-before');
  if (video.paused) {
    video.play(); // Reanuda el video si está pausado
  } else {
    video.pause(); // Pausa el video si está reproduciéndose
  }
});

window.addEventListener('load', function() {
  preloader.classList.add('hide-preloader');
});