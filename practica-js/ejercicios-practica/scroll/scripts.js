const date = document.querySelector('.date');
date.innerHTML = new Date().getFullYear();

const btnNavToggle = document.querySelector('.nav-toggle');
const nav =  document.querySelector('nav');
nav.style.height = `10%`;
const linksContainer = document.querySelector('.links-container');
const links = document.querySelector('.links');
const scrollLinks = document.querySelectorAll('.scroll-link');
let scrollY = window.scrollY;
let width = window.innerWidth;
let height = window.innerHeight;
let navbarHeight = nav.getBoundingClientRect().height;
const aboutSection = document.getElementById('about');
const buttonToTop = document.querySelector('.top-link');

const halfOfAbout = (aboutSection.offsetTop + (aboutSection.offsetHeight / 2))/ 3;

btnNavToggle.addEventListener('click', function() {
  showNavBar();
});

window.addEventListener('resize', function() {
  width = this.window.innerWidth;
  height = window.innerHeight;
  if (nav.style.height !== `10%`) {
    nav.style.height = `${(linksContainer.getBoundingClientRect().height)+ (height / 9.6)}px`;
  };
  if(width > 1000) {
    if (scrollY < navbarHeight) {
      scrollLinks.forEach(link => link.classList.remove('dark-links'));
    };
    nav.style.height = `10%`;
  } else {
    scrollLinks.forEach(link => link.classList.add('dark-links'));
  };
});

function showNavBar() {
  if (nav.style.height === '10%') {
    nav.style.height = `${(linksContainer.getBoundingClientRect().height)+ (height / 9.6)}px`;
  } else {
    nav.style.height = `10%`;
  }
};

window.addEventListener('scroll', function() {
  scrollY = this.window.scrollY;
  navbarHeight = nav.getBoundingClientRect().height;
  if(scrollY > navbarHeight) {
    nav.classList.add('fixed-nav');
    if (width > 1000) {
      scrollLinks.forEach(link => link.classList.add('dark-links'));
    };
  } else {
    if (width > 1000) {
      scrollLinks.forEach(link => link.classList.remove('dark-links'));
    };
    nav.classList.remove('fixed-nav');
  };

  if (scrollY > halfOfAbout) {
    buttonToTop.classList.add('toggle-visibility');
  } else {
    buttonToTop.classList.remove('toggle-visibility');
  };
});

scrollLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    // Obtener el id del href
    const id = e.currentTarget.getAttribute('href').slice(1);
    const section = document.getElementById(id);
    
    // Calcular la posición correcta (ajustando la altura del navbar)
    navbarHeight = nav.getBoundingClientRect().height;
    const containerHeight = linksContainer.getBoundingClientRect().height;
    let sectionPosition = section.offsetTop - navbarHeight;
    console.log(nav.style.height);
    
    if (nav.style.height > '10%') {   
      sectionPosition = sectionPosition + containerHeight + 3;
    };
    // Desplazar la página
    window.scrollTo({left: 0, top: sectionPosition});
    nav.style.height = '10%';
  });
});
